///|
/// Something about one address that a person may want to look at.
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
  if region.level is (Province | City) {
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
    let text = line.trim().to_owned()
    if text == "" {
      continue
    }
    let contact = if contacts {
      parse_contact(text, hints~, gazetteer~)
    } else {
      {
        name: None,
        phones: [],
        postcode: None,
        address: parse(text, hints~, gazetteer~),
      }
    }
    entries.push({
      line: i + 1,
      text,
      contact,
      issues: issues_of(contact.address),
    })
  }
  { entries, }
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
/// What two spellings of one place have in common: the county and the
/// letters, digits and characters of the detail, without spaces,
/// punctuation or the difference between full and half width. `None` when
/// the address is too vague to compare.
fn place_key(address : Address) -> String? {
  guard address.region() is Some(region) else { return None }
  if region.level is (Province | City) {
    return None
  }
  let county = region.adcode[0:6].to_owned()
  let detail : String = String::from_iter(
    address.detail
    .iter()
    .map(to_half_width)
    .filter(c => is_han(c) || is_ascii_letter(c) || is_ascii_digit(c))
    .map(c => c.to_ascii_lowercase()),
  )
  if detail == "" {
    None
  } else {
    Some("\{county}|\{detail}")
  }
}

///|
/// Groups of entries that name the same place in different words: one
/// writes 开县 and another 开州区, or one leaves out the province. Lines
/// that are the same character for character are not what this looks for;
/// see `repeats`. Largest group first.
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
    if place_key(entry.contact.address) is Some(key) {
      match groups.get(key) {
        Some(group) => group.push(entry)
        None => groups[key] = [entry]
      }
    }
  }
  let found : Array[Array[Entry]] = groups
    .values()
    .filter(group => group.iter().any(entry => entry.text != group[0].text))
    .collect()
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
        Some(group) =>
          if !group.any(other => other.line == entry.line) {
            group.push(entry)
          }
        None => by_phone[phone] = [entry]
      }
    }
  }
  let differs = (group : Array[Entry]) => {
    let first = group[0].contact
    group
    .iter()
    .any(entry => {
      entry.contact.name != first.name ||
      place_key(entry.contact.address) != place_key(first.address)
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
/// The entry written with the name that went out of use the longest ago,
/// with that name.
pub fn Batch::oldest_name(self : Batch) -> (Entry, FormerName)? {
  let mut oldest : (Entry, FormerName)? = None
  for entry in self.entries {
    for mention in entry.contact.address.mentions {
      if mention.former is Some(former) {
        let earlier = match oldest {
          Some((_, known)) => former.until < known.until
          None => true
        }
        if earlier {
          oldest = Some((entry, former))
        }
      }
    }
  }
  oldest
}
