///|
/// Something about one address that a person may want to look at. More
/// kinds may be added later; match with a wildcard arm.
#derive(Debug, Eq, Hash, ToJson)
pub(all) enum Issue {
  /// No region was recognized.
  Unrecognized
  /// The most specific name could mean more than one region.
  Ambiguous
  /// Written with a name that is no longer in use.
  FormerName
  /// Recognized, but only down to a province or a city.
  NoCounty
  /// Nothing follows the region names: no road, no house number.
  NoDetail
  /// Delivery details without a recipient.
  NoName
  /// Delivery details without a phone number.
  NoPhone
  /// Delivery details without a phone number, but with a run of digits
  /// that looks like one written wrongly, or with a number that is too
  /// short or too long for a mobile number.
  BadPhone
  /// Delivery details with digits that went into neither a phone number,
  /// the postcode nor the address: a building written before the city, an
  /// order number, a second phone number with a digit missing.
  StrayNumber
}

///|
/// One line of a batch with what was read from it.
#derive(Debug, Eq, ToJson)
pub struct Entry {
  /// The number of the line in the input, counted from 1.
  line : Int32
  /// The line as written, without the spaces around it.
  text : String
  /// The address, with the name and the phone numbers when the batch was
  /// read as delivery details.
  contact : Contact
  issues : Array[Issue]
}

///|
/// Many addresses read together, so that they can be counted, compared
/// with each other and checked.
pub struct Batch {
  entries : Array[Entry]
  /// Whether the lines were read as delivery details.
  contacts : Bool
  /// What the lines were read with, to read a corrected line the same way.
  priv hints : Map[String, String]
  priv gazetteer : Gazetteer
}

///|
/// Every kind of issue, in the order reports list them. The last four
/// only arise in a batch read with `contacts`.
pub fn Issue::all() -> Array[Issue] {
  [
    Unrecognized,
    Ambiguous,
    FormerName,
    NoCounty,
    NoDetail,
    NoName,
    NoPhone,
    BadPhone,
    StrayNumber,
  ]
}

///|
/// The cities that have no counties below them, such as 东莞市 and 中山市.
/// Looked up once here, because asking a region for its children goes
/// through the whole table.
let cities_without_counties : Set[String] = {
  let with_counties : Set[String] = Set([])
  for region in registry.regions {
    if region.level is County {
      with_counties.insert(region.adcode[0:4].to_owned())
    }
  }
  let found : Set[String] = Set([])
  for region in registry.regions {
    if region.level is City &&
      !with_counties.contains(region.adcode[0:4].to_owned()) {
      found.insert(region.adcode)
    }
  }
  found
}

///|
/// Whether the region is as specific as an address gets before the
/// street: a county or a township, or one of the few cities that have no
/// counties, such as 东莞市.
fn is_local(region : Region) -> Bool {
  match region.level {
    County | Town => true
    City => cities_without_counties.contains(region.adcode)
    Province => false
  }
}

///|
fn issues_of(address : Address) -> Array[Issue] {
  let issues : Array[Issue] = []
  guard address.region() is Some(region) else { return [Unrecognized] }
  if address.is_ambiguous() {
    issues.push(Ambiguous)
  }
  if address.uses_former_name() {
    issues.push(FormerName)
  }
  if !is_local(region) {
    issues.push(NoCounty)
  }
  if address.detail
    .iter()
    .all(c => !is_han(c) && !is_ascii_letter(c) && !is_ascii_digit(c)) {
    issues.push(NoDetail)
  }
  issues
}

///|
/// Reads one address from each line. Blank lines are skipped and keep
/// their line number. With `contacts` set, each line is read as delivery
/// details, with a name and phone numbers beside the address.
///
/// ```mbt check
/// test {
///   let batch = @cnaddr.Batch::read([
///     "杭州市西湖区文三路1号", "", "重庆市开县人民路1号", "到付",
///   ])
///   inspect(batch.entries.length(), content="3")
///   inspect(batch.count(FormerName), content="1")
///   inspect(batch.count(Unrecognized), content="1")
///   inspect(batch.with_issue(Unrecognized)[0].line, content="4")
/// }
/// ```
pub fn Batch::read(
  lines : Array[String],
  contacts~ : Bool = false,
  hints~ : Map[String, String] = Map([]),
  gazetteer~ : Gazetteer = Gazetteer::standard(),
) -> Batch {
  let entries : Array[Entry] = []
  for i, line in lines {
    if read_entry(i + 1, line, contacts, hints, gazetteer) is Some(entry) {
      entries.push(entry)
    }
  }
  { entries, contacts, hints, gazetteer, }
}

///|
/// The line without the number a list gives it, as "3、" or "12." in a
/// list people add their names to. What follows must not be a digit, so
/// that "1.5米" stays.
fn without_numbering(text : String) -> String {
  let chars = text.to_array()
  let mut digits = 0
  while digits < chars.length() && is_ascii_digit(to_half_width(chars[digits])) {
    digits += 1
  }
  if digits == 0 || digits > 3 {
    return text
  }
  match (chars.get(digits), chars.get(digits + 1)) {
    (Some('、' | '.' | '．' | ')' | '）'), Some(next)) if !is_ascii_digit(
        to_half_width(next),
      ) => text_of(chars[digits + 1:]).trim().to_owned()
    _ => text
  }
}

///|
/// Reads one line; `None` for a blank one.
fn read_entry(
  number : Int32,
  line : String,
  contacts : Bool,
  hints : Map[String, String],
  gazetteer : Gazetteer,
) -> Entry? {
  // A byte order mark or a zero-width space is not part of an address.
  let visible = String::from_iter(line.iter().filter(c => !is_invisible(c)))
  let trimmed = visible.trim().to_owned()
  let text = if contacts { without_numbering(trimmed) } else { trimmed }
  if text == "" {
    return None
  }
  let contact = if contacts {
    parse_contact(text, hints~, gazetteer~)
  } else {
    let address = parse(text, hints~, gazetteer~)
    {
      name: None,
      phones: [],
      postcode: None,
      before: text_before(text, address),
      address,
    }
  }
  let issues = issues_of(contact.address)
  if contacts {
    issues.append(contact_issues(text, contact))
  }
  Some({ line: number, text, contact, issues, })
}

///|
/// The entries that have the issue, in the order of the input.
pub fn Batch::with_issue(self : Batch, issue : Issue) -> Array[Entry] {
  self.entries.filter(entry => entry.issues.contains(issue))
}

///|
/// How many entries have the issue.
pub fn Batch::count(self : Batch, issue : Issue) -> Int32 {
  self.with_issue(issue).length()
}

///|
/// The entries with nothing to look at.
pub fn Batch::clean(self : Batch) -> Array[Entry] {
  self.entries.filter(entry => entry.issues.is_empty())
}

///|
/// Counts by key, most frequent first; ties keep the order of first
/// appearance.
fn[K, V] ranked(counts : Map[K, (V, Int32)]) -> Array[(V, Int32)] {
  let rows : Array[(V, Int32)] = counts.values().collect()
  rows.sort_by((a, b) => b.1.compare(a.1))
  rows
}

///|
/// How many addresses lie in each region of the given level, most first.
/// An address counts for the province, the city and the county it is in.
/// 北京, 上海, 天津 and 重庆 have no city level; in the count by city they
/// stand as cities themselves.
///
/// ```mbt check
/// test {
///   let batch = @cnaddr.Batch::read([
///     "杭州市西湖区文三路1号", "宁波市海曙区中山路2号", "成都市武侯区人民南路3号",
///   ])
///   let top = batch.tally(Province)[0]
///   inspect(top.0.name, content="浙江省")
///   inspect(top.1, content="2")
/// }
/// ```
pub fn Batch::tally(self : Batch, level : Level) -> Array[(Region, Int32)] {
  let counts : Map[String, (Region, Int32)] = Map([])
  for entry in self.entries {
    let address = entry.contact.address
    let region = match level {
      Province => address.province
      City => city_of(address)
      County => address.county
      Town => address.town
    }
    if region is Some(region) {
      let seen = counts.get(region.adcode).map(pair => pair.1).unwrap_or(0)
      counts[region.adcode] = (region, seen + 1)
    }
  }
  ranked(counts)
}

///|
/// The seven regions that logistics and sales in China are usually
/// planned by, with the two-digit province codes of each.
let zone_table : Array[(String, Array[String])] = [
  ("华东", ["31", "32", "33", "34", "35", "36", "37"]),
  ("华南", ["44", "45", "46"]),
  ("华北", ["11", "12", "13", "14", "15"]),
  ("华中", ["41", "42", "43"]),
  ("西南", ["50", "51", "52", "53", "54"]),
  ("西北", ["61", "62", "63", "64", "65"]),
  ("东北", ["21", "22", "23"]),
  ("港澳台", ["71", "81", "82"]),
]

///|
/// The name of the zone a province belongs to: 华东, 华南, 华北, 华中,
/// 西南, 西北, 东北 or 港澳台.
pub fn Region::zone(self : Region) -> String {
  let prefix = self.adcode[0:2].to_owned()
  for pair in zone_table {
    if pair.1.contains(prefix) {
      return pair.0
    }
  }
  "其他"
}

///|
/// How many addresses lie in each zone, most first.
pub fn Batch::zones(self : Batch) -> Array[(String, Int32)] {
  let counts : Map[String, (String, Int32)] = Map([])
  for entry in self.entries {
    if entry.contact.address.province is Some(province) {
      let zone = province.zone()
      let seen = counts.get(zone).map(pair => pair.1).unwrap_or(0)
      counts[zone] = (zone, seen + 1)
    }
  }
  ranked(counts)
}

///|
/// The letters, digits and characters of a detail, without spaces or the
/// difference between full and half width. Punctuation goes too, except
/// between two digits or letters, where it keeps 1-2号 apart from 12号.
fn plain_detail(detail : String) -> String {
  let out = StringBuilder()
  let mut kept_last = false
  let mut gap = false
  for raw in detail {
    let c = to_half_width(raw)
    let word = is_ascii_letter(c) || is_ascii_digit(c)
    if is_han(c) || word {
      if gap && kept_last && word {
        out.write_char('-')
      }
      out.write_char(c.to_ascii_lowercase())
      kept_last = word
      gap = false
    } else if c != ' ' {
      gap = true
    }
  }
  out.to_string()
}

///|
/// What two spellings of one place have in common: the county and the
/// detail in plain form. `None` when the address is too vague to compare:
/// no county, no detail, or a name that could be more than one region.
fn place_key(address : Address) -> String? {
  guard address.region() is Some(region) else { return None }
  if !is_local(region) || address.is_ambiguous() {
    return None
  }
  let county = region.adcode[0:6].to_owned()
  let detail = plain_detail(address.detail)
  if detail == "" {
    None
  } else {
    Some("\{county}|\{detail}")
  }
}

///|
/// How the address itself was written: the names as they stand in the
/// text, and the detail. Two entries with the same spelling differ at
/// most in what stands beside the address, such as a name or a phone.
fn spelling(address : Address) -> String {
  let names = address.mentions.map(mention => mention.text).join("|")
  "\{names}|\{address.detail}"
}

///|
/// Whether text that matters stands before the first region name, as the
/// building does in "3号楼 杭州市西湖区文三路". It is not part of `detail`,
/// so two such entries cannot be told apart and are left out.
fn leads_with_number(entry : Entry) -> Bool {
  guard entry.contact.address.mentions is [first, ..] else { return false }
  let before = entry.text.clamped_view(start=0, end=first.start)
  before.iter().any(is_ascii_digit)
}

///|
/// Splits a group whose entries name different townships: the same road
/// and number in two townships of one county are two places. Entries
/// without a township cannot be assigned and are dropped from such a group.
fn by_township(group : Array[Entry]) -> Array[Array[Entry]] {
  let towns : Map[String, Array[Entry]] = Map([])
  for entry in group {
    if entry.contact.address.town is Some(town) {
      match towns.get(town.adcode) {
        Some(same) => same.push(entry)
        None => towns[town.adcode] = [entry]
      }
    }
  }
  if towns.length() <= 1 {
    [group]
  } else {
    towns.values().collect()
  }
}

///|
/// Groups of entries that name the same place in different words: one
/// writes 开县 and another 开州区, or one leaves out the province. Entries
/// whose addresses are written the same are not what this looks for; see
/// `repeats`. Largest group first.
///
/// ```mbt check
/// test {
///   let batch = @cnaddr.Batch::read([
///     "重庆市开县人民路1号", "杭州市西湖区文三路1号", "重庆开州区人民路 1 号",
///   ])
///   let groups = batch.same_place()
///   inspect(groups.length(), content="1")
///   json_inspect(groups[0].map(entry => entry.line), content=[1, 3])
/// }
/// ```
pub fn Batch::same_place(self : Batch) -> Array[Array[Entry]] {
  let groups : Map[String, Array[Entry]] = Map([])
  for entry in self.entries {
    if !self.contacts && leads_with_number(entry) {
      continue
    }
    if place_key(entry.contact.address) is Some(key) {
      match groups.get(key) {
        Some(group) => group.push(entry)
        None => groups[key] = [entry]
      }
    }
  }
  let found : Array[Array[Entry]] = []
  for group in groups.values() {
    for part in by_township(group) {
      let first = spelling(part[0].contact.address)
      if part.iter().any(entry => spelling(entry.contact.address) != first) {
        found.push(part)
      }
    }
  }
  found.sort_by((a, b) => b.length().compare(a.length()))
  found
}

///|
/// How many lines repeat an earlier line character for character.
pub fn Batch::repeats(self : Batch) -> Int32 {
  let seen : Set[String] = Set([])
  let mut repeated = 0
  for entry in self.entries {
    if seen.contains(entry.text) {
      repeated += 1
    } else {
      seen.insert(entry.text)
    }
  }
  repeated
}

///|
/// Phone numbers that come with more than one place or more than one
/// name, each with its entries. Only a batch read with `contacts` has
/// phone numbers. Most entries first.
pub fn Batch::shared_phones(self : Batch) -> Array[(String, Array[Entry])] {
  let by_phone : Map[String, Array[Entry]] = Map([])
  for entry in self.entries {
    for phone in entry.contact.phones {
      match by_phone.get(phone) {
        // Entries come in line order, so a line that has the number
        // twice can only be the last one added.
        Some(group) =>
          if group[group.length() - 1].line != entry.line {
            group.push(entry)
          }
        None => by_phone[phone] = [entry]
      }
    }
  }
  // Where the entry is, as far as it says: also set for an address that
  // names only a city, which `place_key` does not compare.
  let whereabouts = (address : Address) => {
    let code = address.adcode().unwrap_or("")
    "\{code}|\{plain_detail(address.detail)}"
  }
  let differs = (group : Array[Entry]) => {
    let first = group[0].contact
    let named : Array[String] = group.filter_map(entry => entry.contact.name)
    named.iter().any(name => name != named[0]) ||
    group
    .iter()
    .any(entry => {
      whereabouts(entry.contact.address) != whereabouts(first.address)
    })
  }
  let found : Array[(String, Array[Entry])] = by_phone
    .iter()
    .filter(pair => pair.1.length() > 1 && differs(pair.1))
    .collect()
  found.sort_by((a, b) => b.1.length().compare(a.1.length()))
  found
}

///|
/// The retired names the batch is written with, and how many entries use
/// each, most used first. A name used once may be a misreading; the ones
/// at the top are what people really still write.
///
/// ```mbt check
/// test {
///   let batch = @cnaddr.Batch::read([
///     "上海市卢湾区淮海中路1号", "上海卢湾区建国西路2号", "重庆市开县人民路1号",
///   ])
///   let used = batch.former_names()
///   inspect(used[0].0.name, content="卢湾区")
///   inspect(used[0].0.until, content="2011")
///   inspect(used[0].1, content="2")
/// }
/// ```
pub fn Batch::former_names(self : Batch) -> Array[(FormerName, Int32)] {
  let counts : Map[String, (FormerName, Int32)] = Map([])
  for entry in self.entries {
    let seen_here : Set[String] = Set([])
    for mention in entry.contact.address.mentions {
      guard mention.former is Some(former) else { continue }
      let key = "\{former.adcode}|\{former.name}"
      if seen_here.contains(key) {
        continue
      }
      seen_here.insert(key)
      let seen = counts.get(key).map(pair => pair.1).unwrap_or(0)
      counts[key] = (former, seen + 1)
    }
  }
  ranked(counts)
}
