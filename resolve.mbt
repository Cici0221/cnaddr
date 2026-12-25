///|
/// The input as characters, with the UTF-16 offset of each character so that
/// reported positions can be used to slice the original string.
priv struct Source {
  chars : Array[Char]
  offsets : Array[Int32]
}

///|
fn Source::new(text : StringView) -> Source {
  let chars : Array[Char] = []
  let offsets : Array[Int32] = [0]
  for c in text {
    chars.push(c)
    offsets.push(offsets[offsets.length() - 1] + c.utf16_len())
  }
  { chars, offsets, }
}

///|
fn Source::slice(self : Source, start : Int32, end : Int32) -> String {
  String::from_iter(self.chars[start:end].iter())
}

///|
/// The region a name denotes in the current context, with the other regions
/// it could equally denote.
priv struct Choice {
  region : Region
  alternatives : Array[Region]
}

///|
/// Decides what a name means, given the regions it may denote.
///
/// Below a context region the candidates are the ones strictly inside it;
/// the caller has already dropped names that cannot be trusted here. A hinted
/// adcode wins if it is among the candidates and settles the question, so no
/// alternatives are reported. Otherwise the highest level wins, then the
/// meaning that is most common in real addresses, then the smallest adcode,
/// and every other candidate is reported as an alternative.
fn choose(
  regions : Array[Region],
  context : Region?,
  hint : String?,
) -> Choice? {
  let candidates = match context {
    Some(parent) =>
      regions.filter(r => r.level > parent.level && r.belongs_to(parent))
    None => regions
  }
  if hint is Some(code) &&
    candidates.search_by(r => r.adcode == code) is Some(i) {
    return Some({ region: candidates[i], alternatives: [], })
  }
  candidates.sort_by_key(r => (r.level, prior_rank(r), r.adcode))
  match candidates {
    [] => None
    [chosen, .. others] =>
      Some({ region: chosen, alternatives: others.to_owned(), })
  }
}

///|
/// The address being assembled while scanning.
priv struct Draft {
  mut region : Region?
  mut alternatives : Array[Region]
  mentions : Array[Mention]
  /// Text that stood between two names of the same address, as "湖南路1号"
  /// does in "南京市湖南路1号鼓楼区". It is kept as the start of the detail.
  skipped : StringBuilder
}

///|
fn Draft::new() -> Draft {
  { region: None, alternatives: [], mentions: [], skipped: StringBuilder(), }
}

///|
/// Builds the result. `rest` is the text after the last name.
fn Draft::finish(self : Draft, rest : String, with_detail~ : Bool) -> Address {
  let (province, city, county) = match self.region.map(r => r.path()) {
    Some([p, c, a, ..]) => (Some(p), Some(c), Some(a))
    Some([p, c]) => (Some(p), Some(c), None)
    Some([p]) => (Some(p), None, None)
    _ => (None, None, None)
  }
  {
    province,
    city,
    county,
    detail: if with_detail {
      "\{self.skipped}\{rest}"
    } else {
      ""
    },
    mentions: self.mentions,
    alternatives: self.alternatives,
  }
}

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
/// Whether a name with this trust counts at `start..end`.
fn is_trusted(
  trust : Trust,
  chars : Array[Char],
  start : Int32,
  end : Int32,
  context : Region?,
) -> Bool {
  let street = () => continues_as_street(chars, end, numbered=context is None)
  match trust {
    Always => true
    Short => !street()
    Context => context is Some(_) && !street()
    Boundary => context is Some(_) || start == 0 || !is_han(chars[start - 1])
  }
}

///|
/// A name accepted at some position: where it ends and what it means there.
priv struct Reading {
  end : Int32
  choice : Choice
}

///|
/// Every acceptable reading of the names starting at `start`, longest first.
fn readings_at(
  source : Source,
  start : Int32,
  context : Region?,
  hints : Map[String, String],
) -> Array[Reading] {
  let chars = source.chars
  name_trie
  .matches_at(chars, start)
  .filter_map(m => {
    let regions = m.entries.filter_map(e => {
      if is_trusted(e.trust, chars, start, m.end, context) {
        Some(e.region)
      } else {
        None
      }
    })
    let hint = match hints.get(source.slice(start, m.end)) {
      Some(code) => normalize_adcode(code)
      None => None
    }
    choose(regions, context, hint).map(choice => { end: m.end, choice, })
  })
}

///|
/// Picks one reading. When the text can be cut two ways, as in "青岛市南区"
/// (青岛市 + 南区, or 青岛 + 市南区), the cut whose next name fits is preferred.
fn best_reading(
  source : Source,
  start : Int32,
  context : Region?,
  hints : Map[String, String],
) -> Reading? {
  let readings = readings_at(source, start, context, hints)
  let continues = (r : Reading) => {
    !(r.choice.region.level is County) &&
    !readings_at(source, r.end, Some(r.choice.region), hints).is_empty()
  }
  match readings.search_by(continues) {
    Some(i) => Some(readings[i])
    None => readings.get(0)
  }
}

///|
/// Where a repeated mention of the current region or one of its ancestors
/// ends, as in the second 江苏省 of "江苏省江苏省南京市". Such a name adds
/// nothing but still belongs to the administrative part of the address.
fn repeated_name_end(
  source : Source,
  start : Int32,
  current : Region,
) -> Int32? {
  name_trie
  .matches_at(source.chars, start)
  .iter()
  .filter(m => m.entries.any(e => current.belongs_to(e.region)))
  .map(m => m.end)
  .head()
}

///|
/// Skips the white space and punctuation people put between the parts of an
/// address.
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
      _ => break i
    }
  }
}

///|
fn Draft::accept(
  self : Draft,
  source : Source,
  start : Int32,
  reading : Reading,
) -> Unit {
  self.mentions.push({
    region: reading.choice.region,
    text: source.slice(start, reading.end),
    start: source.offsets[start],
    end: source.offsets[reading.end],
  })
  self.region = Some(reading.choice.region)
  self.alternatives = reading.choice.alternatives
}

///|
/// How many characters may stand between two names of one address.
const MAX_GAP : Int32 = 8

///|
/// The nearest name within `MAX_GAP` characters after `start` that lies
/// strictly below `current`, with the index where it starts.
fn reading_after_gap(
  source : Source,
  start : Int32,
  current : Region,
  hints : Map[String, String],
) -> (Int32, Reading)? {
  let last = (start + MAX_GAP).min(source.chars.length() - 1)
  for i in (start + 1)..<=last {
    if best_reading(source, i, Some(current), hints) is Some(reading) {
      return Some((i, reading))
    }
  }
  None
}

///|
/// Reads the names that continue the draft from `start`: names strictly
/// below the current region, repeats of it, separators, and names that
/// follow after a short gap. Returns the index just past the last of them.
fn Draft::read_run(
  self : Draft,
  source : Source,
  start : Int32,
  hints : Map[String, String],
) -> Int32 {
  for end = start {
    guard self.region is Some(current) && !(current.level is County) else {
      break end
    }
    let next = skip_separators(source.chars, end)
    if best_reading(source, next, Some(current), hints) is Some(reading) {
      self.accept(source, next, reading)
      continue reading.end
    }
    if repeated_name_end(source, next, current) is Some(repeat_end) {
      continue repeat_end
    }
    match reading_after_gap(source, end, current, hints) {
      Some((at, reading)) => {
        self.skipped.write_string(source.slice(end, at))
        self.accept(source, at, reading)
        continue reading.end
      }
      None => break end
    }
  }
}

///|
/// The first address in `source` at or after `from`, and the index just past
/// its last name.
fn next_address(
  source : Source,
  from : Int32,
  hints : Map[String, String],
) -> (Draft, Int32)? {
  for i in from..<source.chars.length() {
    guard best_reading(source, i, None, hints) is Some(reading) else {
      continue
    }
    let draft = Draft::new()
    draft.accept(source, i, reading)
    return Some((draft, draft.read_run(source, reading.end, hints)))
  }
  None
}

///|
/// Recognizes the administrative part of one address.
///
/// The first province, city or county name in `text` starts the address,
/// and the names that follow it, directly or within a few characters, refine
/// it. Missing levels are filled in from the division code, and short forms
/// such as "江苏" or "淮安" are understood.
///
/// `detail` is everything after the first name except the names themselves,
/// so "南京市湖南路1号鼓楼区" has the detail "湖南路1号". Text before the first
/// name is not part of the result; `mentions[0].start` tells where it ends.
/// Names further on in the text stay in `detail`; use `extract` for those.
///
/// `hints` maps a name to the adcode it should mean, for names that several
/// regions share. A hint is used whenever its adcode is possible where the
/// name stands; hints with malformed or impossible codes are ignored.
///
/// ```mbt check
/// test {
///   let address = @cnaddr.parse(
///     "我家的地址是江苏淮安清江浦区人民路111号",
///   )
///   inspect(
///     address.format(),
///     content="江苏省淮安市清江浦区人民路111号",
///   )
///   debug_inspect(address.adcode(), content="Some(\"320812\")")
///   inspect(address.detail, content="人民路111号")
/// }
/// ```
pub fn parse(
  text : StringView,
  hints~ : Map[String, String] = Map([]),
) -> Address {
  let source = Source::new(text)
  match next_address(source, 0, hints) {
    Some((draft, end)) =>
      draft.finish(source.slice(end, source.chars.length()), with_detail=true)
    None => Draft::new().finish(text.to_owned(), with_detail=true)
  }
}

///|
/// Finds every address mentioned in a longer piece of text.
///
/// Each result is one group of names that belong together. `detail` is
/// always empty here; `mentions` tells where the names stand. `hints` works
/// as in `parse`.
///
/// ```mbt check
/// test {
///   let found = @cnaddr.extract(
///     "你家在吉林省朝阳区，而我家在北京市朝阳区，太远了",
///   )
///   json_inspect(found.map(a => a.format()), content=[
///     "吉林省长春市朝阳区", "北京市朝阳区",
///   ])
/// }
/// ```
pub fn extract(
  text : StringView,
  hints~ : Map[String, String] = Map([]),
) -> Array[Address] {
  let source = Source::new(text)
  let results : Array[Address] = []
  for from = 0 {
    match next_address(source, from, hints) {
      Some((draft, end)) => {
        results.push(draft.finish("", with_detail=false))
        continue end
      }
      None => break
    }
  }
  results
}
