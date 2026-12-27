///|
/// What a label such as 收货人 or 地址 says about the text after it.
priv enum Field {
  NameField
  PhoneField
  PostcodeField
  AddressField
}

///|
/// The labels people and shop back ends put in front of each part, longest
/// first so that 手机号码 is not read as 手机 followed by 号码.
let field_labels : Array[(Array[Char], Field)] = {
  let labels : Array[(String, Field)] = [
    ("收货人姓名", NameField),
    ("收件人姓名", NameField),
    ("收货人信息", NameField),
    ("收件人信息", NameField),
    ("收货人", NameField),
    ("收件人", NameField),
    ("联系人", NameField),
    ("姓名", NameField),
    ("联系电话", PhoneField),
    ("联系方式", PhoneField),
    ("手机号码", PhoneField),
    ("电话号码", PhoneField),
    ("手机号", PhoneField),
    ("手机", PhoneField),
    ("电话", PhoneField),
    ("邮政编码", PostcodeField),
    ("邮编", PostcodeField),
    ("收货地址", AddressField),
    ("收件地址", AddressField),
    ("详细地址", AddressField),
    ("所在地区", AddressField),
    ("地址", AddressField),
  ]
  let sorted = labels.map(pair => (pair.0.to_array(), pair.1))
  sorted.sort_by_key(pair => -pair.0.length())
  sorted
}

///|
/// Words that only say which address or phone a label is about, as 单位
/// in 单位地址：. They are dropped together with the label.
let label_qualifiers : Set[String] = Set::from_array([
  "单位", "公司", "家庭", "安装", "项目", "配送", "送货", "邮寄",
  "寄送", "通讯", "办公", "工作", "常用", "默认", "备用", "固定",
  "移动", "本人", "现",
])

///|
/// One piece of the text between separators.
priv enum Token {
  Label(Field)
  Phone(String)
  /// The characters as written.
  Text(Array[Char])
}

///|
/// The character as it is matched: full-width letters, digits and
/// punctuation as their ASCII forms, so that １３８ is read like 138 and
/// ： like a colon; every kind of space as a space and every kind of
/// hyphen as a hyphen.
fn to_half_width(c : Char) -> Char {
  match c {
    '\u{ff01}'..<='\u{ff5e}' => (c.to_int() - 0xfee0).unsafe_to_char()
    '\u{3000}'
    | '\u{00a0}'
    | '\u{2002}'..<='\u{200a}'
    | '\u{202f}'
    | '\u{205f}'
    | '\u{000b}'
    | '\u{000c}' => ' '
    '\u{2010}'..<='\u{2015}' | '\u{2212}' => '-'
    _ => c
  }
}

///|
/// Characters that take no space and carry no meaning here: zero-width
/// spaces, soft hyphens, the byte order mark and the direction marks that
/// phone books wrap around numbers. The zero-width joiner stays, because
/// emoji are built with it.
fn is_invisible(c : Char) -> Bool {
  c
  is ('\u{200b}'
  | '\u{200c}'
  | '\u{200e}'
  | '\u{200f}'
  | '\u{00ad}'
  | '\u{202a}'..<='\u{202e}'
  | '\u{2060}'..<='\u{2069}'
  | '\u{feff}')
}

///|
/// Characters that end one part of the text and begin the next.
fn is_separator(c : Char) -> Bool {
  c
  is (' '
  | '\t'
  | '\n'
  | '\r'
  | ','
  | ';'
  | '|'
  | '。'
  | '['
  | ']'
  | '【'
  | '】'
  | '<'
  | '>')
}

///|
/// Punctuation that may be left between a part and the phone number or
/// label next to it, as in 张三/13800138000/浙江省 or 张三(13800138000).
fn is_loose(c : Char) -> Bool {
  c is ('/' | '-' | ':' | '、' | '.' | '_' | '*' | '~' | '(' | ')')
}

///|
/// The text being scanned: each character as written and as matched.
priv struct Scan {
  raw : Array[Char]
  chars : Array[Char]
}

///|
fn Scan::new(text : StringView) -> Scan {
  let raw : Array[Char] = text.iter().filter(c => !is_invisible(c)).collect()
  { raw, chars: raw.map(to_half_width), }
}

///|
/// The part from `start` to `end` as written. Loose punctuation is taken
/// off only at an end that touches a phone number or a label; anywhere
/// else it belongs to the address, as the minus sign in -1楼 does.
fn Scan::part(
  self : Scan,
  start : Int32,
  end : Int32,
  after_token~ : Bool,
  before_token~ : Bool,
) -> Array[Char] {
  let mut from = start
  let mut to = end
  while after_token && from < to && is_loose(self.chars[from]) {
    from += 1
  }
  while before_token && to > from && is_loose(self.chars[to - 1]) {
    to -= 1
  }
  self.raw[from:to].to_owned()
}

///|
fn skip_spaces(chars : Array[Char], start : Int32) -> Int32 {
  for i = start {
    if chars.get(i) is Some(' ' | '\t') {
      continue i + 1
    }
    break i
  }
}

///|
/// A label starting at `at`, with the colon and spaces after it.
///
/// With a colon a label is taken anywhere. Without one it must begin its
/// part of the text, and a phone label must also be followed by a number,
/// so that 电话局路 and 手机城 stay what they are. Three cases are taken
/// anywhere even without a colon: a phone label in front of a number, a
/// postcode label in front of six digits, and, with `after_name`, an
/// address label that ends a labelled name: 收货人张三地址浙江省.
fn label_at(
  chars : Array[Char],
  at : Int32,
  at_boundary~ : Bool,
  after_name~ : Bool,
) -> (Field, Int32)? {
  for pair in field_labels {
    let (label, field) = pair
    let end = at + label.length()
    if end > chars.length() || chars[at:end] != label[:] {
      continue
    }
    let after_spaces = skip_spaces(chars, end)
    if chars.get(after_spaces) is Some(':') {
      return Some((field, skip_spaces(chars, after_spaces + 1)))
    }
    let accepted = match field {
      PhoneField => phone_at(chars, after_spaces, at_boundary=true) is Some(_)
      PostcodeField =>
        at_boundary ||
        (
          digits_at(chars, after_spaces, 6) is Some(_) &&
          !digit_at(chars, after_spaces + 6)
        )
      AddressField => at_boundary || after_name
      NameField => at_boundary
    }
    return if accepted { Some((field, after_spaces)) } else { None }
  }
  None
}

///|
/// Cuts the text into labels, phone numbers and the parts between them.
fn scan_tokens(text : StringView) -> Array[Token] {
  let scan = Scan::new(text)
  let chars = scan.chars
  let tokens : Array[Token] = []
  // Where the part being read began, whether a phone number or label
  // stands right in front of it, and whether it has any content yet.
  let mut start = 0
  let mut after_token = false
  let mut blank = true
  let flush = (end : Int32, before_token : Bool, before_label : Bool) => {
    let part = scan.part(start, end, after_token~, before_token~)
    let qualifier = before_label &&
      label_qualifiers.contains(String::from_iter(part.iter()))
    if !blank && !part.is_empty() && !qualifier {
      tokens.push(Text(part))
    }
    blank = true
  }
  for i = 0; i < chars.length(); {
    let after_name = tokens.last() is Some(Label(NameField))
    if label_at(chars, i, at_boundary=blank, after_name~) is Some((field, end)) {
      flush(i, true, true)
      tokens.push(Label(field))
      start = end
      after_token = true
      continue end
    }
    if phone_at(chars, i, at_boundary=blank) is Some((number, end)) {
      flush(i, true, false)
      tokens.push(Phone(number))
      start = end
      after_token = true
      continue end
    }
    // （收） after a name.
    if chars[i:] is ['(', '收', ')', ..] {
      flush(i, true, false)
      start = i + 3
      after_token = true
      continue i + 3
    }
    if is_separator(chars[i]) {
      flush(i, false, false)
      start = i + 1
      after_token = false
    } else if !is_loose(chars[i]) {
      blank = false
    }
    continue i + 1
  }
  flush(chars.length(), false, false)
  tokens
}
