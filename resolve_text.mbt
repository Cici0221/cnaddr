///|
fn is_digit(c : Char) -> Bool {
  c is ('0'..<='9' | '０'..<='９')
}

///|
fn is_chinese_numeral(c : Char) -> Bool {
  c
  is ('一'
  | '二'
  | '三'
  | '四'
  | '五'
  | '六'
  | '七'
  | '八'
  | '九'
  | '十')
}

///|
/// Whether `c` is a Chinese character (CJK Unified Ideographs block).
fn is_han(c : Char) -> Bool {
  c is ('\u{4E00}'..<='\u{9FFF}')
}

///|
/// Whether the characters from `start` read like the rest of a street name:
/// an optional direction, an optional number, then 路, 街, 巷, 大道, 大街,
/// or a 道 that no place name follows. "南京" in "南京西路" names a street in
/// 上海, not the city.
///
/// Numbered streets such as "凤城五路" are only assumed when `numbered` is
/// set; below a known parent, "常州五一路" is 常州 followed by 五一路.
fn continues_as_street(
  chars : Array[Char],
  start : Int32,
  numbered~ : Bool,
) -> Bool {
  let after_direction = match chars.get(start) {
    Some('东' | '西' | '南' | '北' | '中') => start + 1
    _ => start
  }
  let after_number = for i = after_direction {
    match chars.get(i) {
      Some(c) if numbered && (is_digit(c) || is_chinese_numeral(c)) =>
        continue i + 1
      _ => break i
    }
  }
  match (chars.get(after_number), chars.get(after_number + 1)) {
    (Some('路' | '街' | '巷'), _) => true
    (Some('大'), Some('道' | '街')) => true
    // "解放道12号" is a street; "东莞道滘镇" is 东莞 and the town 道滘.
    (Some('道'), None) => true
    (Some('道'), Some(next)) => !is_han(next)
    _ => false
  }
}

///|
/// Drops the towns that `text` could only mean under another name when it
/// is the name of some town that can stand here: below 重庆, 龙溪街道 is the
/// subdistrict of that name, not a 龙溪镇 elsewhere in the city written as a
/// subdistrict.
fn own_names_first(
  entries : Array[NameEntry],
  text : String,
  context : Region?,
) -> Array[NameEntry] {
  let is_town = (e : NameEntry) => e.region.level is Town
  let fits = (e : NameEntry) => {
    context is Some(parent) && e.region.belongs_to(parent)
  }
  if entries.any(e => is_town(e) && e.region.name == text && fits(e)) {
    entries.filter(e => !is_town(e) || e.region.name == text)
  } else {
    entries
  }
}

///|
/// Skips what people put between the parts of an address without meaning
/// anything by it: white space, punctuation and the word 市辖区.
fn skip_separators(chars : Array[Char], start : Int32) -> Int32 {
  for i = start {
    match chars.get(i) {
      Some(
        ' '
        | '\t'
        | '\n'
        | '\r'
        | '　'
        | ','
        | '，'
        | '、'
        | '-'
        | '/'
        | '·',
      ) => continue i + 1
      _ => {
        let after_word = skip_filler_word(chars, i)
        if after_word == i {
          break i
        }
        continue after_word
      }
    }
  }
}

///|
/// Skips the bookkeeping word 市辖区, which official tables put between a
/// city and its districts and which names no place.
fn skip_filler_word(chars : Array[Char], start : Int32) -> Int32 {
  if chars.get(start) is Some('市') &&
    chars.get(start + 1) is Some('辖') &&
    chars.get(start + 2) is Some('区') {
    start + 3
  } else {
    start
  }
}
