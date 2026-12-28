///|
/// What a block of delivery details says: who receives, how to reach them
/// and where.
#derive(Debug, Eq, ToJson)
pub struct Contact {
  /// The recipient, when a part of the text is labelled as the name or
  /// has the shape of one.
  name : String?
  /// Every phone number that was recognized, in the order written. A
  /// mobile number is eleven digits and a landline is written 0571-88888888,
  /// whatever the spelling in the text; an extension follows a hyphen.
  phones : Array[String]
  /// A six-digit postal code that stands alone or follows its label.
  postcode : String?
  /// Everything else, read as an address. The positions in its `mentions`
  /// count within the address parts joined together, not within the text
  /// that was passed in.
  address : Address
  /// What the address parts say before the first place name, as "放门卫"
  /// in "放门卫 杭州市西湖区文三路1号". It is not part of the address's
  /// `detail`. Empty when no place name was recognized.
  before : String
}

///|
/// The number to call: the first mobile number, or else the first number.
pub fn Contact::phone(self : Contact) -> String? {
  match self.phones.iter().find_first(is_mobile) {
    Some(mobile) => Some(mobile)
    None => self.phones.get(0)
  }
}

///|
/// One part of the text that is neither a label nor a phone number, with
/// the label it stood under.
priv struct Part {
  chars : Array[Char]
  field : Field?
}

///|
fn Part::matched(self : Part) -> Array[Char] {
  self.chars.map(to_half_width)
}

///|
/// Whether a part can be a postcode: six digits and nothing more.
fn Part::is_postcode(self : Part) -> Bool {
  let chars = self.matched()
  chars.length() == 6 && chars.iter().all(c => c is ('0'..<='9'))
}

///|
fn is_latin_word(chars : Array[Char]) -> Bool {
  chars.iter().all(c => c is ('a'..<='z' | 'A'..<='Z' | '.' | '-' | '\''))
}

///|
/// Whether the text names a division with its kind spelled out, as
/// 上海市徐汇区 does and the personal name 安阳 does not.
fn names_a_division(chars : Array[Char]) -> Bool {
  parse(String::from_iter(chars.iter())).mentions
  .iter()
  .any(mention => {
    mention.text.to_array().last()
    is Some('省' | '市' | '区' | '县' | '旗' | '盟' | '州')
  })
}

///|
/// Whether text under a name label can be a name at all. An address or a
/// number that ended up there is read as ordinary text instead.
fn can_be_name(chars : Array[Char]) -> Bool {
  let limit = if is_latin_word(chars) { 30 } else { 12 }
  chars.length() <= limit &&
  !chars.iter().any(c => to_half_width(c) is ('0'..<='9')) &&
  !names_a_division(chars)
}

///|
/// Whether `next` continues the labelled name `name`: a second Latin word
/// as in John Smith, or the rest of a Chinese name written with spaces,
/// as in 张 三, 李 小 明 and 欧阳 娜娜. A place name does not continue
/// a name: in 王 北京 朝阳区 the address has begun.
fn continues_name(name : Array[Char], next : Array[Char]) -> Bool {
  if is_latin_word(name) && is_latin_word(next) {
    return name.iter().filter(c => c == ' ').count() < 2
  }
  guard name.iter().all(is_han) && next.iter().all(is_han) else { return false }
  let double = name.length() >= 2 &&
    double_surnames.contains(String::from_iter(name[:2].iter()))
  let family = if double { 2 } else { 1 }
  name.length() + next.length() <= family + 2 &&
  search(String::from_iter(next.iter())).is_empty()
}

///|
/// Words written where a number was expected that say there is none.
let no_value : Set[String] = Set::from_array([
  "无", "暂无", "没有", "空", "同上", "保密", "/", "-",
])

///|
/// The tokens grouped into phone numbers and parts.
priv struct Sorted {
  phones : Array[String]
  parts : Array[Part]
  /// Whether the last part is a labelled name that the next text may
  /// still continue.
  mut name_open : Bool
  /// Positions of the parts that stand right beside a phone number.
  by_phone : Array[Int32]
}

///|
/// Files one piece of text under the label in force.
fn Sorted::add_text(self : Sorted, chars : Array[Char], field : Field?) -> Unit {
  let free = { chars, field: None, }
  // A word such as 无 where a number was expected says nothing.
  let is_filler = no_value.contains(String::from_iter(chars.iter()))
  match field {
    Some(NameField) =>
      if can_be_name(chars) {
        self.parts.push({ chars, field, })
        self.name_open = true
      } else {
        self.parts.push(free)
      }
    Some(PhoneField) => {
      let matched = chars.map(to_half_width)
      if is_number_like(matched) {
        // A mobile number in a spelling of its own, such as 138-001-38000.
        let digits = digits_between(matched, 0, matched.length())
        let number = if is_mobile(digits) {
          digits
        } else {
          String::from_iter(matched.iter())
        }
        self.phones.push(number)
      } else if !is_filler {
        self.parts.push(free)
      }
    }
    Some(PostcodeField) => {
      let matched = chars.map(to_half_width)
      if digits_at(matched, 0, 6) is Some(_) && !digit_at(matched, 6) {
        self.parts.push({ chars: chars[:6].to_owned(), field, })
        if chars.length() > 6 {
          self.parts.push({ chars: chars[6:].to_owned(), field: None, })
        }
      } else if !is_filler {
        self.parts.push(free)
      }
    }
    Some(AddressField) | None => self.parts.push({ chars, field, })
  }
}

///|
/// Groups the tokens into phone numbers and labelled parts. A name, phone
/// or postcode label covers what directly follows it; an address label
/// covers every part up to the next label.
fn sort_tokens(tokens : Array[Token]) -> Sorted {
  let sorted : Sorted = {
    phones: [],
    parts: [],
    name_open: false,
    by_phone: [],
  }
  let mut field : Field? = None
  // Whether the token before this one was a part, or a phone number.
  let mut after_part = false
  let mut after_phone = false
  for token in tokens {
    match token {
      Label(next) => {
        field = Some(next)
        sorted.name_open = false
        after_part = false
        after_phone = false
      }
      Phone(number) => {
        if after_part {
          sorted.by_phone.push(sorted.parts.length() - 1)
        }
        after_part = false
        after_phone = true
        sorted.phones.push(number)
        sorted.name_open = false
        if !(field is Some(AddressField)) {
          field = None
        }
      }
      // What is left of 张三收 when 收 stands apart.
      Text(['收']) => ()
      Text(chars) => {
        let last = sorted.parts.length() - 1
        if sorted.name_open && continues_name(sorted.parts[last].chars, chars) {
          let name = sorted.parts[last].chars
          let gap = if is_latin_word(name) { [' '] } else { [] }
          sorted.parts[last] = {
            chars: [..name, ..gap, ..chars],
            field: Some(NameField),
          }
          continue
        }
        sorted.name_open = false
        let before = sorted.parts.length()
        sorted.add_text(chars, field)
        after_part = sorted.parts.length() > before
        if after_part && after_phone {
          sorted.by_phone.push(before)
        }
        after_phone = false
        if !(field is Some(AddressField)) {
          field = None
        }
      }
    }
  }
  sorted
}

///|
/// The name as written, without the 收 that senders put after it. Given
/// names that end in 收, as 丰收 does, keep it.
fn trim_name(chars : Array[Char]) -> ArrayView[Char] {
  let size = chars.length()
  let signed = size > 2 && chars[size - 1] == '收' && chars[size - 2] != '丰'
  if signed {
    chars[:size - 1]
  } else {
    chars[:]
  }
}

///|
fn is_ascii_word(c : Char) -> Bool {
  to_half_width(c) is ('0'..<='9' | 'a'..<='z' | 'A'..<='Z')
}

///|
/// Joins the parts of an address. Two parts that would run together as
/// one number or one Latin word keep a space between them.
fn join_parts(parts : Array[Array[Char]]) -> String {
  let out = StringBuilder()
  let mut last : Char? = None
  for part in parts {
    if last is Some(before) && is_ascii_word(before) && is_ascii_word(part[0]) {
      out.write_char(' ')
    }
    for c in part {
      out.write_char(c)
    }
    last = Some(part[part.length() - 1])
  }
  out.to_string()
}

///|
/// Whether `candidate`, which has the shape of a name, should instead be
/// kept as part of the address: it is also a place name, and the rest of
/// the address names no place, or one that contains it or lies in it.
/// 温州 after 浙江 is the city, and so is 江苏 before 南京市.
fn is_place_of(candidate : String, rest : Address) -> Bool {
  let meanings = search(candidate)
  guard !meanings.is_empty() else { return false }
  guard rest.region() is Some(region) else { return true }
  meanings
  .iter()
  .any(meaning => region.belongs_to(meaning) || meaning.belongs_to(region))
}

///|
/// The position of the part that is the recipient's name: the one under
/// a name label, or else the first part, the last part or a part beside
/// a phone number that has the shape of a name.
fn name_position(
  sorted : Sorted,
  hints : Map[String, String],
  gazetteer : Gazetteer,
) -> Int32? {
  let parts = sorted.parts
  for i, part in parts {
    if part.field is Some(NameField) {
      return Some(i)
    }
  }
  let open : Array[Int32] = []
  for i, part in parts {
    if part.field is (None | Some(AddressField)) && !part.is_postcode() {
      open.push(i)
    }
  }
  guard open.length() > 0 else { return None }
  let candidates = [open[0], open[open.length() - 1]]
  for i in sorted.by_phone {
    if open.contains(i) {
      candidates.push(i)
    }
  }
  for i in candidates {
    let name = trim_name(parts[i].chars)
    guard looks_like_name(name) else { continue }
    // 万科·金色家园 has the shape of 买买提·艾力; only in front of
    // everything else is such a part taken for the name.
    guard !name.contains('·') || i == 0 else { continue }
    let others = open.filter(j => j != i).map(j => parts[j].chars)
    let rest = parse(join_parts(others), hints~, gazetteer~)
    if !is_place_of(String::from_iter(name.iter()), rest) {
      return Some(i)
    }
  }
  None
}

///|
/// The position of the postcode: the part under a postcode label, or else
/// the last part that is six digits and nothing more.
fn postcode_position(parts : Array[Part], name : Int32?) -> Int32? {
  for i, part in parts {
    if part.field is Some(PostcodeField) {
      return Some(i)
    }
  }
  for back in 0..<parts.length() {
    let i = parts.length() - 1 - back
    let part = parts[i]
    if Some(i) != name &&
      part.field is (None | Some(AddressField)) &&
      part.is_postcode() {
      return Some(i)
    }
  }
  None
}

///|
/// Splits pasted delivery details into the recipient's name, the phone
/// numbers, the postcode and the address.
///
/// The parts may come in any order, with or without labels such as
/// 收货人 and 地址, separated by spaces, commas or line breaks. A phone
/// number also separates what stands on either side of it. `hints` and
/// `gazetteer` are used for the address as in `parse`.
///
/// Without a label, a part is taken for the name only when it stands
/// first or last, begins with a common family name and does not read as
/// part of the address; when in doubt it stays in the address. The
/// address is kept as written: only the separators between its parts are
/// removed.
///
/// ```mbt check
/// test {
///   let contact = @cnaddr.parse_contact(
///     "张三 138-0013-8000 浙江省杭州市西湖区文三路1号",
///   )
///   debug_inspect(contact.name, content="Some(\"张三\")")
///   debug_inspect(contact.phone(), content="Some(\"13800138000\")")
///   inspect(
///     contact.address.format(),
///     content="浙江省杭州市西湖区文三路1号",
///   )
/// }
/// ```
pub fn parse_contact(
  text : StringView,
  hints~ : Map[String, String] = Map([]),
  gazetteer~ : Gazetteer = Gazetteer::standard(),
) -> Contact {
  let sorted = sort_tokens(scan_tokens(text))
  let { phones, parts, .. } = sorted
  let name_at = name_position(sorted, hints, gazetteer)
  let postcode_at = postcode_position(parts, name_at)
  let address_parts : Array[Array[Char]] = []
  for i, part in parts {
    if Some(i) != name_at && Some(i) != postcode_at {
      address_parts.push(part.chars)
    }
  }
  let written = join_parts(address_parts)
  let address = parse(written, hints~, gazetteer~)
  {
    name: name_at.map(i => String::from_iter(trim_name(parts[i].chars).iter())),
    phones,
    postcode: postcode_at.map(i => String::from_iter(parts[i].matched().iter())),
    before: text_before(written, address),
    address,
  }
}

///|
/// What `written` says before the first name that `address` found in it.
fn text_before(written : String, address : Address) -> String {
  match address.mentions {
    [first, ..] =>
      written.clamped_view(start=0, end=first.start).trim().to_owned()
    [] => ""
  }
}
