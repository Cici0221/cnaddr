///|
fn digit_at(chars : Array[Char], at : Int32) -> Bool {
  chars.get(at) is Some('0'..<='9')
}

///|
/// Reads exactly `count` digits from `start`, returning the position after
/// them.
fn digits_at(chars : Array[Char], start : Int32, count : Int32) -> Int32? {
  for i in 0..<count {
    if !digit_at(chars, start + i) {
      return None
    }
  }
  Some(start + count)
}

///|
/// Skips one space or hyphen, the separators written inside a number.
fn skip_number_gap(chars : Array[Char], at : Int32) -> Int32 {
  if chars.get(at) is Some(' ' | '-') && digit_at(chars, at + 1) {
    at + 1
  } else {
    at
  }
}

///|
fn digits_between(chars : Array[Char], start : Int32, end : Int32) -> String {
  let out = StringBuilder()
  for c in chars[start:end] {
    if c is ('0'..<='9') {
      out.write_char(c)
    }
  }
  out.to_string()
}

///|
/// The position after a country code at `at`: +86, (+86) or (86)
/// anywhere, and with `bare`, also 0086 and 86. A bare 86 is only a
/// country code at the start of a part, since 文三路86 is a house number.
fn country_code_at(chars : Array[Char], at : Int32, bare~ : Bool) -> Int32? {
  let after = match chars[at:] {
    ['(', '+', '8', '6', ')', ..] => at + 5
    ['(', '8', '6', ')', ..] => at + 4
    ['+', '8', '6', ..] => at + 3
    ['0', '0', '8', '6', ..] if bare => at + 4
    ['8', '6', ..] if bare => at + 2
    _ => return None
  }
  Some(skip_number_gap(chars, after))
}

///|
/// A mobile number written straight onto 86 or 0086, as in
/// 张三8613800138000. This is read anywhere in a part.
fn glued_mobile_at(chars : Array[Char], at : Int32) -> (String, Int32)? {
  match chars[at:] {
    ['0', '0', '8', '6', ..] => mobile_at(chars, at + 4)
    ['8', '6', ..] => mobile_at(chars, at + 2)
    _ => None
  }
}

///|
/// A mobile number starting at `start`: eleven digits beginning with 13 to
/// 19, written together or as 3-4-4.
fn mobile_at(chars : Array[Char], start : Int32) -> (String, Int32)? {
  guard chars.get(start) is Some('1') &&
    chars.get(start + 1) is Some('3'..<='9') else {
    return None
  }
  guard digits_at(chars, start, 3) is Some(first) else { return None }
  guard digits_at(chars, skip_number_gap(chars, first), 4) is Some(second) else {
    return None
  }
  guard digits_at(chars, skip_number_gap(chars, second), 4) is Some(end) else {
    return None
  }
  guard !digit_at(chars, end) else { return None }
  Some((digits_between(chars, start, end), end))
}

///|
/// The subscriber part of a landline number at `start`: eight digits,
/// which may be written 4-4, or seven.
fn subscriber_at(chars : Array[Char], start : Int32) -> Int32? {
  if digits_at(chars, start, 8) is Some(end) && !digit_at(chars, end) {
    return Some(end)
  }
  if digits_at(chars, start, 7) is Some(end) && !digit_at(chars, end) {
    return Some(end)
  }
  if digits_at(chars, start, 4) is Some(half) &&
    chars.get(half) is Some(' ' | '-') &&
    digits_at(chars, half + 1, 4) is Some(end) &&
    !digit_at(chars, end) {
    return Some(end)
  }
  None
}

///|
/// Whether the digits ending at `at` are followed by a word that makes
/// them a house or room number: 文三路400-1234567号.
fn counts_something(chars : Array[Char], at : Int32) -> Bool {
  chars.get(at)
  is Some(
    '号'
    | '室'
    | '栋'
    | '幢'
    | '楼'
    | '层'
    | '座'
    | '弄'
    | '巷'
    | '单'
    | '户'
    | '房'
    | '#',
  )
}

///|
/// A landline number starting at `at`: an area code, then seven or eight
/// digits. Area codes are 010, 02x and four digits from 03xx to 09xx, so
/// a number written without any separator can still be split. The area
/// code may stand in brackets. With `implied_zero`, the leading 0 is left
/// out, as after +86.
fn landline_at(
  chars : Array[Char],
  at : Int32,
  implied_zero~ : Bool = false,
) -> (String, Int32)? {
  let bracketed = chars.get(at) is Some('(')
  let start = if bracketed { at + 1 } else { at }
  let first = if implied_zero {
    start
  } else {
    guard chars.get(start) is Some('0') else { return None }
    start + 1
  }
  let area_digits = match chars.get(first) {
    Some('1' | '2') => 2
    Some('3'..<='9') => 3
    _ => return None
  }
  guard digits_at(chars, first, area_digits) is Some(area_end) else {
    return None
  }
  let after_area = if bracketed {
    guard chars.get(area_end) is Some(')') else { return None }
    if chars.get(area_end + 1) is Some(' ' | '-') {
      area_end + 2
    } else {
      area_end + 1
    }
  } else {
    skip_number_gap(chars, area_end)
  }
  guard subscriber_at(chars, after_area) is Some(end) else { return None }
  guard !counts_something(chars, end) else { return None }
  let area = digits_between(chars, first, area_end)
  let number = digits_between(chars, after_area, end)
  Some(("0\{area}-\{number}", end))
}

///|
/// A service number starting at `at`: 400 or 800 and seven more digits,
/// with hyphens anywhere between them.
fn service_number_at(chars : Array[Char], at : Int32) -> (String, Int32)? {
  guard chars[at:] is ['4' | '8', '0', '0', ..] else { return None }
  let mut count = 3
  let mut end = at + 3
  while count < 10 {
    let next = skip_number_gap(chars, end)
    guard digit_at(chars, next) else { return None }
    end = next + 1
    count += 1
  }
  guard !digit_at(chars, end) && !counts_something(chars, end) else {
    return None
  }
  Some((digits_between(chars, at, end), end))
}

///|
/// The extension after a number that ends at `at`.
///
/// After the word 转, which may have spaces around it, any one to six
/// digits are the extension. After a hyphen it is three or four digits,
/// and what follows must not continue them: in 13800138000-302室 and
/// 13800138000-0571-88888888 the digits begin something else.
fn extension_at(chars : Array[Char], at : Int32) -> (String, Int32)? {
  let word = skip_spaces(chars, at)
  if chars.get(word) is Some('转') {
    let start = skip_spaces(chars, word + 1)
    let end = for i = start {
      if digit_at(chars, i) {
        continue i + 1
      }
      break i
    }
    return if end > start && end - start <= 6 {
      Some((digits_between(chars, start, end), end))
    } else {
      None
    }
  }
  guard chars.get(at) is Some('-') else { return None }
  for count in [4, 3] {
    guard digits_at(chars, at + 1, count) is Some(end) else { continue }
    let free = match chars.get(end) {
      None => true
      Some('0'..<='9' | '-') => false
      Some(_) => !counts_something(chars, end)
    }
    if free {
      return Some((digits_between(chars, at + 1, end), end))
    }
  }
  None
}

///|
/// The number at `at` without its extension. `at_boundary` says whether
/// `at` begins a part of the text.
fn bare_phone_at(
  chars : Array[Char],
  at : Int32,
  at_boundary~ : Bool,
) -> (String, Int32)? {
  if country_code_at(chars, at, bare=at_boundary) is Some(start) {
    if mobile_at(chars, start) is Some(found) {
      return Some(found)
    }
    if landline_at(chars, start) is Some(found) {
      return Some(found)
    }
    // Only a code that is marked as one lets the area code drop its 0;
    // 863456789012 is an order number.
    // What begins like a mobile number is one with a digit missing, not
    // a landline in area 13.
    if chars.get(at) is Some('+' | '(') &&
      !(chars[start:] is ['1', '3'..<='9', ..]) &&
      landline_at(chars, start, implied_zero=true) is Some(found) {
      return Some(found)
    }
  }
  if glued_mobile_at(chars, at) is Some(found) {
    return Some(found)
  }
  if mobile_at(chars, at) is Some(found) {
    return Some(found)
  }
  if landline_at(chars, at) is Some(found) {
    return Some(found)
  }
  service_number_at(chars, at)
}

///|
/// A phone number starting at `at`, which must not be in the middle of a
/// longer run of digits. Returns the number in its normal form and the
/// position after it.
fn phone_at(
  chars : Array[Char],
  at : Int32,
  at_boundary~ : Bool,
) -> (String, Int32)? {
  if at > 0 && digit_at(chars, at - 1) {
    return None
  }
  guard bare_phone_at(chars, at, at_boundary~) is Some((number, end)) else {
    return None
  }
  match extension_at(chars, end) {
    Some((extension, after)) => Some(("\{number}-\{extension}", after))
    None => Some((number, end))
  }
}

///|
/// Whether text standing under a phone label is some other kind of number,
/// such as a short code, to be kept as written.
fn is_number_like(chars : ArrayView[Char]) -> Bool {
  let digits = chars.iter().filter(c => c is ('0'..<='9')).count()
  digits >= 5 &&
  chars.iter().all(c => c is ('0'..<='9' | '-' | '+' | '(' | ')' | '转'))
}

///|
/// Whether a number in its normal form is a mobile number, with or
/// without an extension.
fn is_mobile(number : String) -> Bool {
  let chars = number.to_array()
  chars is ['1', '3'..<='9', ..] &&
  digits_at(chars, 0, 11) is Some(_) &&
  chars.get(11) is (None | Some('-'))
}
