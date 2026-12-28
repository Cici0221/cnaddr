///|
/// What the body of a number is written with.
#derive(Eq)
priv enum Digits {
  /// 12, 12-3, A12, 3A
  Arabic
  /// A, B
  Letters
  /// 三, 十二
  Chinese
}

///|
/// The end of a run of ASCII letters and digits starting at `at`, with
/// hyphens kept when `joined` is set and digits stand on both sides.
fn alnum_end(
  chars : Array[Char],
  at : Int32,
  joined~ : Bool,
  limit~ : Int32 = 1 << 30,
) -> Int32 {
  let n = if chars.length() - at > limit { at + limit } else { chars.length() }
  let mut i = at
  while i < n {
    let c = chars[i]
    if is_ascii_digit(c) || is_ascii_letter(c) {
      i += 1
    } else if joined &&
      c is ('-' | '~' | '.') &&
      i > at &&
      is_ascii_digit(chars[i - 1]) &&
      i + 1 < n &&
      is_ascii_digit(chars[i + 1]) {
      i += 1
    } else {
      break
    }
  }
  i
}

///|
/// No number in an address is this long. Longer runs of digits are left
/// alone, which also keeps reading them from taking quadratic time.
const LONGEST_NUMBER : Int32 = 24

///|
/// The body of a number starting at `at`: its end and what it is written
/// with. Letters alone count only when there are one or two of them, so
/// that the A of A座 is a number and SOHO is not.
fn number_body_at(chars : Array[Char], at : Int32) -> (Int32, Digits)? {
  let n = chars.length()
  if at >= n {
    return None
  }
  let c = chars[at]
  if is_ascii_digit(c) || is_ascii_letter(c) {
    let end = alnum_end(chars, at, joined=true, limit=LONGEST_NUMBER)
    if end - at >= LONGEST_NUMBER {
      return None
    }
    let has_digit = chars[at:end].iter().any(is_ascii_digit)
    if has_digit {
      let letters = chars[at:end].iter().filter(is_ascii_letter).count()
      return if letters <= 2 { Some((end, Arabic)) } else { None }
    }
    return if end - at <= 2 { Some((end, Letters)) } else { None }
  }
  if is_numeral(c) {
    let mut end = at
    while end < n && end - at < LONGEST_NUMBER && is_numeral(chars[end]) {
      end += 1
    }
    return if end - at < LONGEST_NUMBER { Some((end, Chinese)) } else { None }
  }
  None
}

///|
/// Whether the counting word may follow a number written this way. Only
/// Arabic numbers take every word: "两房" and "百户" are not rooms, and a
/// letter makes a building, an area or a unit but no house number.
fn accepts(word : Array[Char], digits : Digits) -> Bool {
  match digits {
    Arabic => true
    Letters =>
      word
      is (['栋']
      | ['幢']
      | ['座']
      | ['区']
      | ['单', '元']
      | ['楼']
      | ['层']
      | ['塔']
      | ['塔', '楼']
      | ['期']
      | ['室']
      | ['房']
      | ['户'])
    Chinese =>
      !(word is (['房'] | ['户'] | ['门'] | ['巷'] | ['#'] | ['#', '楼']))
  }
}

///|
/// Whether a unit is named from `at` on, as in the "2单元" of "5楼2单元".
fn unit_follows(chars : Array[Char], at : Int32) -> Bool {
  guard number_body_at(chars, at) is Some((end, Arabic | Chinese)) else {
    return false
  }
  // 45楼4501单元 is a suite on the 45th floor of a tower.
  end - at <= 2 &&
  (word_at(chars, end, ['单', '元']) || word_at(chars, end, ['门']))
}

///|
/// A number with its counting word at `at`, such as 461号, 58号楼, A座,
/// 三单元, 甲6号, 第3栋, 附2号, -1楼 or 地下一层: the field it belongs to
/// and where it ends.
fn counted_at(
  chars : Array[Char],
  at : Int32,
  deep~ : Bool = true,
) -> (Slot, Int32)? {
  let n = chars.length()
  if at >= n {
    return None
  }
  // What may stand before the number, and whether it makes a floor below
  // ground.
  let (body_start, underground) = match chars[at] {
    '甲' | '乙' | '丙' | '丁' | '附' | '特' | '第' => (at + 1, false)
    '负' | '-' => (at + 1, true)
    '地' if at + 1 < n && chars[at + 1] == '下' => (at + 2, true)
    _ => (at, false)
  }
  // 25F is a floor, though F could be part of a room number elsewhere;
  // so are -1F, 负1F and B1F.
  if (body_start == at || underground) &&
    floor_with_letter_at(chars, body_start) is Some(end) {
    return Some((Floor, end))
  }
  guard number_body_at(chars, body_start) is Some((body_end, digits)) else {
    return None
  }
  if body_start > at && digits == Letters {
    return None
  }
  if chars[at] == '-' && digits != Arabic {
    return None
  }
  // 2附1号 is one house number.
  if deep &&
    digits == Arabic &&
    !underground &&
    body_end < n &&
    chars[body_end] == '附' &&
    counted_at(chars, body_end, deep=false) is Some((Number, end)) {
    return Some((Number, end))
  }
  for pair in counting_words {
    let (word, slot) = pair
    if !word_at(chars, body_end, word) || !accepts(word, digits) {
      continue
    }
    let end = body_end + word.length()
    if underground {
      return if slot == Floor { Some((Floor, end)) } else { None }
    }
    if word is (['号'] | ['#']) &&
      end < n &&
      (
        AFTER_NUMBER_NAME.contains_char(chars[end]) ||
        word_at(chars, end, ['地', '块']) ||
        word_at(chars, end, ['大', '街']) ||
        word_at(chars, end, ['大', '道']) ||
        word_at(chars, end, ['码', '头'])
      ) {
      return None
    }
    if word is ['门'] && end < n && is_han(chars[end]) {
      return None
    }
    // 5楼2单元 names building 5; 5楼 alone is the fifth floor.
    // So does 103楼7层, where the floor follows.
    if word is ['楼'] &&
      (
        digits == Letters ||
        unit_follows(chars, end) ||
        (deep && counted_at(chars, end, deep=false) is Some((Floor, _)))
      ) {
      return Some((Building, end))
    }
    return Some((slot, end))
  }
  None
}

///|
/// Digits followed by F, as in 25F, when nothing else is glued on.
fn floor_with_letter_at(chars : Array[Char], at : Int32) -> Int32? {
  let n = chars.length()
  // B1F is the first floor below ground.
  let first = if at + 1 < n &&
    chars[at] is ('B' | 'b') &&
    is_ascii_digit(chars[at + 1]) {
    at + 1
  } else {
    at
  }
  let mut end = first
  while end < n && is_ascii_digit(chars[end]) {
    end += 1
  }
  // 8-13F is a range of floors.
  if end > first &&
    end + 1 < n &&
    chars[end] is ('-' | '~') &&
    is_ascii_digit(chars[end + 1]) {
    end += 1
    while end < n && is_ascii_digit(chars[end]) {
      end += 1
    }
  }
  if end == first || end >= n || !(chars[end] is ('F' | 'f')) {
    return None
  }
  let after = end + 1
  if after < n &&
    (
      is_ascii_digit(chars[after]) ||
      is_ascii_letter(chars[after]) ||
      chars[after] == '-'
    ) {
    return None
  }
  Some(after)
}

///|
/// A building named by where it stands: 南楼, 东座, 北塔, 主楼, 裙楼.
fn wing_at(chars : Array[Char], at : Int32) -> Int32? {
  if at + 1 >= chars.length() {
    return None
  }
  let named = is_direction(chars[at]) || chars[at] is ('主' | '裙' | '副')
  if named &&
    chars[at + 1] is ('座' | '楼' | '塔') &&
    name_stops_at(chars, at + 2) {
    Some(at + 2)
  } else {
    None
  }
}

///|
/// A number without a counting word at `at`, such as the 1728 of "B座1728"
/// or 3-2-501: its end. It must be followed by the end of the text or by
/// a gap, so that the 798 of 798艺术区 stays part of the name.
fn bare_number_at(chars : Array[Char], at : Int32) -> Int32? {
  guard number_body_at(chars, at) is Some((end, Arabic)) else { return None }
  let n = chars.length()
  if end >= n || chars[end] == '(' {
    return Some(end)
  }
  // In 3、4层 the 3 is a floor like the 4, not a room.
  if chars[end] == '、' && counted_at(chars, end + 1, deep=false) is Some(_) {
    return None
  }
  if is_detail_gap(chars[end]) {
    Some(end)
  } else {
    None
  }
}

///|
/// Whether the letters and digits at `at` begin a road name, as the 2 of
/// 科园2路 does.
fn names_a_road(chars : Array[Char], at : Int32) -> Bool {
  let end = alnum_end(chars, at, joined=false)
  ending_at(chars, end) is Some({ slot: Road, .. })
}

///|
/// Whether a name can stop before `at`: at the end, at a gap, or where a
/// number or a bracket begins.
fn name_stops_at(chars : Array[Char], at : Int32) -> Bool {
  if at >= chars.length() {
    return true
  }
  let c = chars[at]
  is_detail_gap(c) ||
  c is ('(' | '-' | '#') ||
  counted_at(chars, at) is Some(_) ||
  ((is_ascii_digit(c) || is_ascii_letter(c)) && !names_a_road(chars, at)) ||
  (is_direction(c) && at + 1 < chars.length() && chars[at + 1] == '区')
}
