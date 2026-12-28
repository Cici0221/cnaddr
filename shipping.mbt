///|
/// Whether the issue is about what stands beside the address, not about
/// the address. Only a batch read with `contacts` has such issues.
pub fn Issue::is_about_contact(self : Issue) -> Bool {
  self is (NoName | NoPhone | BadPhone | StrayNumber)
}

///|
/// The shortest and the longest run of digits that looks like a mobile
/// number written with digits missing or digits too many.
const NEARLY_MOBILE_MIN : Int32 = 9

///|
const NEARLY_MOBILE_MAX : Int32 = 13

///|
/// Whether a run of digits begins like a mobile number, is about as long
/// as one and is not one.
fn is_broken_mobile(digits : ArrayView[Char]) -> Bool {
  digits is ['1', '3'..<='9', ..] &&
  digits.length() >= NEARLY_MOBILE_MIN &&
  digits.length() <= NEARLY_MOBILE_MAX &&
  digits.length() != 11
}

///|
/// The fewest and the most digits of a landline number after its area code.
const SUBSCRIBER_MIN : Int32 = 7

///|
const SUBSCRIBER_MAX : Int32 = 8

///|
/// Whether a number that was taken as a phone number is none that can be
/// called. Under the label 电话 anything with digits is kept as written,
/// so "1380013800" and "0571-888888" arrive here too. A mobile number, a
/// landline with seven or eight digits after its area code, a 400 or 800
/// number and a short code of up to six digits are in order.
fn is_suspicious(number : String) -> Bool {
  if is_mobile(number) {
    return false
  }
  let digits : Array[Char] = number.iter().filter(is_ascii_digit).collect()
  match number.split("-").map(part => part.to_owned()).collect() {
    [_] =>
      !(digits.length() <= 6 ||
      (digits is ['4' | '8', '0', '0', ..] && digits.length() == 10))
    [area, subscriber, ..] =>
      !(area.has_prefix("0") &&
      subscriber.length() >= SUBSCRIBER_MIN &&
      subscriber.length() <= SUBSCRIBER_MAX)
    [] => true
  }
}

///|
/// Whether the text has a run of digits that is a mobile number with
/// digits missing or too many: "1380013800" or "138-0013-800". A run that
/// touches a Latin letter is a code of some kind, as in "SF1380013800".
fn has_broken_phone(text : String) -> Bool {
  let chars : Array[Char] = text.iter().map(to_half_width).collect()
  let letter_at = (i : Int32) => {
    chars.get(i).map(is_ascii_letter).unwrap_or(false)
  }
  let mut at = 0
  while at < chars.length() {
    if !is_ascii_digit(chars[at]) {
      at += 1
      continue
    }
    let start = at
    let digits : Array[Char] = []
    while at < chars.length() {
      if is_ascii_digit(chars[at]) {
        digits.push(chars[at])
      } else if !(chars[at] == '-' &&
        chars.get(at + 1).map(is_ascii_digit).unwrap_or(false)) {
        break
      }
      at += 1
    }
    if !letter_at(start - 1) && !letter_at(at) && is_broken_mobile(digits) {
      return true
    }
  }
  false
}

///|
/// The digits of the line that went into neither a phone number, the
/// postcode nor the detail of the address, sorted. A building written
/// before the city leaves its number here, and so does an order number.
fn stray_digits(text : String, contact : Contact) -> String {
  let counts : Array[Int32] = Array::make(10, 0)
  let count = (source : String, step : Int32) => {
    for raw in source {
      let c = to_half_width(raw)
      if is_ascii_digit(c) {
        let digit = c.to_int() - '0'.to_int()
        counts[digit] = counts[digit] + step
      }
    }
  }
  count(text, 1)
  contact.phones.each(phone => count(phone, -1))
  count(contact.postcode.unwrap_or(""), -1)
  count(contact.address.detail, -1)
  let out = StringBuilder()
  for digit in 0..<10 {
    for _ in 0..<counts[digit] {
      out.write_string(digit.to_string())
    }
  }
  // +86 before a mobile number is dropped from its normal form.
  if out.to_string() == "68" {
    ""
  } else {
    out.to_string()
  }
}

///|
/// What is wrong beside the address in delivery details.
fn contact_issues(text : String, contact : Contact) -> Array[Issue] {
  let issues : Array[Issue] = []
  if contact.name is None {
    issues.push(NoName)
  }
  if contact.phones.is_empty() {
    issues.push(if has_broken_phone(text) { BadPhone } else { NoPhone })
  } else if contact.phones.iter().any(is_suspicious) {
    issues.push(BadPhone)
  }
  if !issues.contains(BadPhone) && stray_digits(text, contact) != "" {
    issues.push(StrayNumber)
  }
  issues
}

///|
/// The index at or after `from` where `word` is written, if anywhere.
fn index_of(chars : Array[Char], word : Array[Char], from : Int32) -> Int32? {
  for at in from..<=(chars.length() - word.length()) {
    if word_at(chars, at, word) {
      return Some(at)
    }
  }
  None
}

///|
/// The fewest digits in a row that are a phone number and not a house
/// number.
const PHONE_RUN : Int32 = 7

///|
/// Whether text between two place names holds the recipient's name or a
/// run of digits as long as a phone number.
fn crosses_parts(between : String, contact : Contact) -> Bool {
  if contact.name is Some(name) && between.contains(name) {
    return true
  }
  let mut run = 0
  for c in between {
    run = if is_ascii_digit(to_half_width(c)) { run + 1 } else { 0 }
    if run >= PHONE_RUN {
      return true
    }
  }
  false
}

///|
/// The line of the entry with the names of its address taken out and the
/// full name of `region` put where the first of them stood. Everything
/// else stays as written. `None` when the names cannot be found in the
/// line as they were read.
fn with_region(entry : Entry, region : Region) -> String? {
  let chars = entry.text.to_array()
  let out = StringBuilder()
  let mut at = 0
  let mut placed = false
  for mention in entry.contact.address.mentions {
    let word = mention.text.to_array()
    guard index_of(chars, word, at) is Some(found) else { return None }
    let between = text_of(chars[at:found])
    // The recipient or a phone number between two names means they stand
    // in different parts of the line: the first is in a note, as 重庆 in
    // "重庆火锅底料 张三 13800138000 重庆市开县…", and must stay there.
    if placed && crosses_parts(between, entry.contact) {
      return None
    }
    out.write_string(between)
    if !placed {
      out.write_string(region.full_name())
      placed = true
    }
    at = found + word.length()
  }
  if !placed {
    return None
  }
  out.write_string(text_of(chars[at:]))
  Some(out.to_string())
}

///|
/// A way to settle an entry without typing: the region meant, and the
/// line to put in the place of the entry's.
pub struct Fix {
  region : Region
  line : String
}

///|
/// The line of `entry` rewritten for `region`, when reading it back gives
/// the same recipient, phone numbers and postcode, lies in `region`, and
/// `settled` holds for it.
fn Batch::fix(
  self : Batch,
  entry : Entry,
  region : Region,
  settled : (Entry) -> Bool,
) -> Fix? {
  guard with_region(entry, region) is Some(line) else { return None }
  guard read_entry(entry.line, line, self.contacts, self.hints, self.gazetteer)
    is Some(again) else {
    return None
  }
  let same_people = again.contact.name == entry.contact.name &&
    again.contact.phones == entry.contact.phones &&
    again.contact.postcode == entry.contact.postcode
  let there = match again.contact.address.region() {
    Some(found) => found.belongs_to(region)
    None => false
  }
  // The names moved or changed; what follows them must read as before,
  // or a name was put where a note stood.
  let same_rest = again.contact.address.detail == entry.contact.address.detail &&
    again.contact.before == entry.contact.before
  if line != entry.text && same_people && same_rest && there && settled(again) {
    Some({ region, line, })
  } else {
    None
  }
}

///|
/// The readings of an ambiguous entry: the one that was chosen first,
/// then the others, each with the line that says so in full. Only the
/// names of the address change in that line, and reading it gives that
/// region without ambiguity; a reading for which no such line can be made
/// is left out. Empty when the entry is not ambiguous.
///
/// ```mbt check
/// test {
///   let batch = @cnaddr.Batch::read(["急件 朝阳区建国路89号"])
///   let choices = batch.choices(batch.entries[0])
///   inspect(choices[0].line, content="急件 北京市朝阳区建国路89号")
///   inspect(choices[1].region.full_name(), content="吉林省长春市朝阳区")
/// }
/// ```
pub fn Batch::choices(self : Batch, entry : Entry) -> Array[Fix] {
  let address = entry.contact.address
  guard address.region() is Some(chosen) && address.is_ambiguous() else {
    return []
  }
  [chosen, ..address.alternatives].filter_map(region => {
    self.fix(entry, region, again => !again.issues.contains(Ambiguous))
  })
}

///|
/// The entry's line with today's names, when it was written with a
/// retired one, it is clear which region is meant, and the line reads
/// back without a retired name.
pub fn Batch::modern(self : Batch, entry : Entry) -> Fix? {
  let address = entry.contact.address
  match address.region() {
    Some(region) if address.uses_former_name() && !address.is_ambiguous() =>
      self.fix(entry, region, again => {
        !again.issues.contains(FormerName) && !again.issues.contains(Ambiguous)
      })
    _ => None
  }
}

///|
/// What makes two entries the same parcel: who it goes to, by phone or
/// else by name, and where, down to the township and to what is written
/// before the address, such as a building. `None` when the entry says too
/// little: an address too vague to compare, or delivery details without a
/// name and without a phone.
fn Batch::parcel_key(self : Batch, entry : Entry) -> String? {
  let contact = entry.contact
  let address = contact.address
  guard place_key(address) is Some(_) && address.adcode() is Some(adcode) else {
    return None
  }
  let place = "\{adcode}|\{plain_detail(address.detail)}|\{plain_detail(contact.before)}"
  if self.contacts {
    let who = contact.phone().unwrap_or(contact.name.unwrap_or(""))
    if who == "" {
      None
    } else {
      Some("\{who}|\{place}|\{stray_digits(entry.text, contact)}")
    }
  } else {
    Some(place)
  }
}

///|
/// Groups of entries that look like one parcel entered more than once.
/// In a batch of delivery details: the same phone number, or without one
/// the same name, at the same place, however the address is spelled. In a
/// batch of addresses alone: the same place. In the order of the input.
///
/// A township written in one entry and left out in the other keeps them
/// apart, and so does "一号" against "1号".
///
/// ```mbt check
/// test {
///   let batch = @cnaddr.Batch::read(
///     [
///       "张三 13800138000 杭州市西湖区文三路1号", "李四 13900139000 杭州市西湖区文三路1号",
///       "张三 138-0013-8000 浙江杭州西湖区文三路 1 号",
///     ],
///     contacts=true,
///   )
///   json_inspect(
///     batch.duplicates().map(group => group.map(entry => entry.line)),
///     content=[[1, 3]],
///   )
/// }
/// ```
pub fn Batch::duplicates(self : Batch) -> Array[Array[Entry]] {
  let groups : Map[String, Array[Entry]] = Map([])
  for entry in self.entries {
    if self.parcel_key(entry) is Some(key) {
      match groups.get(key) {
        Some(group) => group.push(entry)
        None => groups[key] = [entry]
      }
    }
  }
  groups.values().filter(group => group.length() > 1).collect()
}

///|
/// The names of the columns of `shipping_rows`.
pub fn Batch::shipping_header() -> Array[String] {
  [
    "收件人", "电话", "省", "市", "区县", "详细地址", "份数", "备注",
    "原文",
  ]
}

///|
/// The city column of a courier's form. A province-level city stands in
/// its own city column, and a county-level city directly below its
/// province in both the city and the county column.
fn shipping_city(address : Address) -> String {
  match address {
    { city: Some(city), .. } => city.name
    { province: Some(province), county: Some(county), .. } =>
      if is_municipality(province) {
        province.name
      } else {
        county.name
      }
    { province: Some(province), .. } if is_municipality(province) =>
      province.name
    _ => ""
  }
}

///|
/// The batch as the rows of the table couriers ask for when many parcels
/// are entered at once: recipient, the number to call, province, city,
/// county and the rest of the address, which begins with the township
/// when one was recognized.
///
/// 份数 is what `copies` says for the entry, for a caller that has put
/// several orders of one person into one parcel. 备注 begins with what
/// the line says before its address that fits no other column (see
/// `Entry::leftover`), then names what is still wrong with the row,
/// except the issues for which `waived` holds, and then whatever `notes`
/// adds. The last column is the line as it was written.
pub fn Batch::shipping_rows(
  self : Batch,
  waived~ : (Entry, Issue) -> Bool = (_, _) => false,
  copies~ : (Entry) -> Int32 = _ => 1,
  notes~ : (Entry) -> Array[String] = _ => [],
) -> Array[Array[String]] {
  let name = (region : Region?) => region.map(r => r.name).unwrap_or("")
  self.entries.map(entry => {
    let contact = entry.contact
    let address = contact.address
    let open = entry.issues
      .filter(issue => !waived(entry, issue))
      .map(issue => issue.label())
    [
      contact.name.unwrap_or(""),
      contact.phone().unwrap_or(""),
      name(address.province),
      shipping_city(address),
      name(address.county),
      "\{name(address.town)}\{address.detail}",
      copies(entry).to_string(),
      [entry.leftover(), ..open, ..notes(entry)]
      .filter(note => note != "")
      .join(" "),
      entry.text,
    ]
  })
}

///|
/// `shipping_rows` under `shipping_header` as CSV text. Rows end with a
/// line feed, and fields are guarded as in `to_csv`.
pub fn Batch::to_shipping_csv(
  self : Batch,
  waived~ : (Entry, Issue) -> Bool = (_, _) => false,
  copies~ : (Entry) -> Int32 = _ => 1,
  notes~ : (Entry) -> Array[String] = _ => [],
) -> String {
  let out = StringBuilder()
  let rows = [
    Batch::shipping_header(),
    ..self.shipping_rows(waived~, copies~, notes~),
  ]
  for row in rows {
    out.write_string(row.map(csv_field).join(","))
    out.write_char('\n')
  }
  out.to_string()
}

///|
/// What the line says before its address that is in no column of the
/// table: "放门卫" in "放门卫 李四 13900139000 杭州市西湖区文三路2号", or a
/// building written before the city. The recipient, the phone numbers
/// and the postcode are not part of it. Empty when there is nothing, and
/// when the address was not recognized.
///
/// ```mbt check
/// test {
///   let batch = @cnaddr.Batch::read(
///     ["3号楼放门卫，李四 139-0013-9000 杭州市西湖区文三路2号"],
///     contacts=true,
///   )
///   inspect(batch.entries[0].leftover(), content="3号楼放门卫")
/// }
/// ```
pub fn Entry::leftover(self : Entry) -> String {
  self.contact.before
}
