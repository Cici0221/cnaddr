///|
/// One scan: the input as characters, with the UTF-16 offset of each
/// character so that reported positions can be used to slice the original
/// string, together with the caller's hints and gazetteer.
priv struct Source {
  chars : Array[Char]
  offsets : Array[Int32]
  hints : Map[String, String]
  gazetteer : Gazetteer
}

///|
fn Source::new(
  text : StringView,
  hints : Map[String, String],
  gazetteer : Gazetteer,
) -> Source {
  let chars : Array[Char] = []
  let offsets : Array[Int32] = [0]
  for c in text {
    chars.push(c)
    offsets.push(offsets[offsets.length() - 1] + c.utf16_len())
  }
  { chars, offsets, hints, gazetteer, }
}

///|
/// Whether nothing more specific than `region` can follow in this scan.
fn Source::is_deepest(self : Source, region : Region) -> Bool {
  match region.level {
    Town => true
    County => !self.gazetteer.has_places
    Province | City => false
  }
}

///|
fn Source::slice(self : Source, start : Int32, end : Int32) -> String {
  String::from_iter(self.chars[start:end].iter())
}

///|
/// One thing a name may mean: a region in force, reached either by one of
/// its own names or by a retired name.
priv struct Candidate {
  region : Region
  former : FormerName?
  /// For a retired region that was divided: the regions sharing its area.
  parts : Array[Region]
}

///|
/// The level the name itself had. 万县市 was a prefecture although what
/// stands for it today, 重庆市, is a province.
fn Candidate::named_level(self : Candidate) -> Level {
  match self.former {
    Some(former) => level_of_adcode(former.adcode)
    None => self.region.level
  }
}

///|
/// Whether the candidate can follow `parent` in an address.
///
/// A name in force must lie strictly below `parent`. A retired name may
/// instead have had a code below `parent`: "四川省开县" still finds 开县
/// although the county has been part of 重庆 since 1997. In that case the
/// address moves to wherever the name belongs today, as long as that is not
/// `parent` itself or something above it.
fn Candidate::can_follow(self : Candidate, parent : Region) -> Bool {
  if self.region.level > parent.level && self.region.belongs_to(parent) {
    return true
  }
  guard self.former is Some(former) else { return false }
  self.named_level() > parent.level &&
  former.adcode.has_prefix(significant_digits(parent.adcode)) &&
  !parent.belongs_to(self.region)
}

///|
/// The region a name denotes in the current context, with the other regions
/// it could equally denote.
priv struct Choice {
  region : Region
  former : FormerName?
  /// For a retired region that was divided: the regions sharing its area.
  parts : Array[Region]
  /// What else the name could mean here, best first.
  others : Array[Candidate]
}

///|
/// The regions to report as alternatives: the parts of a divided region,
/// then the other meanings of the name. A retired meaning that merely
/// contains the chosen region, as the old prefecture 巢湖市 contains today's
/// county-level 巢湖市, is not a different place and is left out.
fn Choice::alternatives(self : Choice) -> Array[Region] {
  let found = self.parts.copy()
  for other in self.others {
    let contains_choice = other.former is Some(_) &&
      self.region.belongs_to(other.region)
    if !contains_choice && !found.any(r => r.adcode == other.region.adcode) {
      found.push(other.region)
    }
  }
  found
}

///|
/// Keeps one candidate per region: a current name over a retired one, and
/// among retired names the one used most recently.
fn one_per_region(candidates : Array[Candidate]) -> Array[Candidate] {
  let kept : Array[Candidate] = []
  for candidate in candidates {
    match kept.search_by(k => k.region.adcode == candidate.region.adcode) {
      None => kept.push(candidate)
      Some(i) =>
        match (kept[i].former, candidate.former) {
          (Some(_), None) => kept[i] = candidate
          (Some(old), Some(new)) if new.until > old.until => kept[i] = candidate
          _ => ()
        }
    }
  }
  kept
}

///|
/// Drops town-level candidates that the context cannot tell apart.
///
/// Thousands of towns share names such as 城关镇. Directly below its county
/// a town name is unique, so it is kept. Below a city or province it is kept
/// only when a single town there has the name.
fn unambiguous_places(
  candidates : Array[Candidate],
  context : Region?,
) -> Array[Candidate] {
  let is_direct = (c : Candidate) => {
    c.region.parent().map(p => p.adcode) == context.map(p => p.adcode)
  }
  let towns = candidates.filter(c => c.region.level is Town)
  if towns.length() <= 1 || towns.all(is_direct) {
    candidates
  } else {
    candidates.filter(c => !(c.region.level is Town))
  }
}

///|
/// Decides what a name means, given what it may denote.
///
/// Below a context region the candidates are the ones strictly inside it;
/// the caller has already dropped names that cannot be trusted here. A hinted
/// adcode wins if it is among the candidates and settles the question, so no
/// alternatives are reported. Otherwise a name in force wins over a retired
/// one, then the name of the highest level, then the meaning that is most common in real
/// addresses, then the smallest adcode, and every other candidate is
/// reported as an alternative.
fn choose(
  candidates : Array[Candidate],
  context : Region?,
  hint : String?,
) -> Choice? {
  let possible = one_per_region(
    match context {
      Some(parent) => candidates.filter(c => c.can_follow(parent))
      None => candidates
    },
  )
  if hint is Some(code) &&
    possible.search_by(c => c.region.adcode == code) is Some(i) {
    return Some({
      region: possible[i].region,
      former: possible[i].former,
      parts: [],
      others: [],
    })
  }
  let possible = unambiguous_places(possible, context)
  possible.sort_by_key(c => {
    (
      c.former is Some(_),
      c.named_level(),
      prior_rank(c.region),
      c.region.adcode,
    )
  })
  match possible {
    [] => None
    [chosen, .. others] =>
      Some({
        region: chosen.region,
        former: chosen.former,
        parts: chosen.parts,
        others: others.to_owned(),
      })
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
  let path = self.region.map(r => r.path()).unwrap_or([])
  let at = (level : Level) => path.iter().filter(r => r.level == level).head()
  {
    province: at(Province),
    city: at(City),
    county: at(County),
    town: at(Town),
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
  after_gap~ : Bool,
) -> Bool {
  let street = () => continues_as_street(chars, end, numbered=context is None)
  match trust {
    Always => true
    Short => !street()
    Context => context is Some(_) && !street()
    Adjacent => context is Some(_) && !after_gap
    Boundary => {
      let at_boundary = start == 0 || !is_han(chars[start - 1])
      at_boundary || (context is Some(_) && !after_gap)
    }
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
/// `after_gap` tells that other text stands between the context and `start`.
fn readings_at(
  source : Source,
  start : Int32,
  context : Region?,
  after_gap~ : Bool = false,
) -> Array[Reading] {
  let chars = source.chars
  source.gazetteer
  .matches_at(chars, start)
  .filter_map(m => {
    let candidates = m.entries.filter_map(e => {
      if is_trusted(e.trust, chars, start, m.end, context, after_gap~) {
        Some(Candidate::{ region: e.region, former: e.former, parts: e.parts, })
      } else {
        None
      }
    })
    let hint = match source.hints.get(source.slice(start, m.end)) {
      Some(code) => normalize_hint(code)
      None => None
    }
    choose(candidates, context, hint).map(choice => { end: m.end, choice, })
  })
}

///|
/// Whether some name directly after `end` can follow `region`.
fn continues(source : Source, end : Int32, region : Region) -> Bool {
  !source.is_deepest(region) &&
  !readings_at(source, skip_separators(source.chars, end), Some(region)).is_empty()
}

///|
/// When a name has several meanings and the next name only fits one of the
/// others, that one is meant: in "桥西区明德南街街道" the district is the 桥西区
/// that has a 明德南街街道, whichever 桥西区 would be the default.
fn Reading::prefer_continuing(self : Reading, source : Source) -> Reading {
  let choice = self.choice
  if choice.others.is_empty() || continues(source, self.end, choice.region) {
    return self
  }
  guard choice.others.search_by(c => {
      c.named_level() == level_of_choice(choice) &&
      continues(source, self.end, c.region)
    })
    is Some(i) else {
    return self
  }
  let better = choice.others[i]
  let rest = choice.others.filter(c => c.region.adcode != better.region.adcode)
  {
    end: self.end,
    choice: {
      region: better.region,
      former: better.former,
      parts: better.parts,
      others: [
        { region: choice.region, former: choice.former, parts: choice.parts, },
        ..rest,
      ],
    },
  }
}

///|
fn level_of_choice(choice : Choice) -> Level {
  Candidate::{
    region: choice.region,
    former: choice.former,
    parts: choice.parts,
  }.named_level()
}

///|
/// Picks one reading. When the text can be cut two ways, as in "青岛市南区"
/// (青岛市 + 南区, or 青岛 + 市南区), the cut whose next name fits is preferred.
/// `after_gap` tells that other text stands between the context and `start`.
fn best_reading(
  source : Source,
  start : Int32,
  context : Region?,
  after_gap~ : Bool = false,
) -> Reading? {
  let readings = readings_at(source, start, context, after_gap~).map(r => {
    r.prefer_continuing(source)
  })
  match readings.search_by(r => continues(source, r.end, r.choice.region)) {
    Some(i) => Some(readings[i])
    None => readings.get(0)
  }
}

///|
/// A name that adds nothing to the address so far.
priv struct Repeat {
  end : Int32
  /// Set when the name is a retired one.
  former : FormerName?
  /// For a retired region that was divided: the regions sharing its area.
  parts : Array[Region]
}

///|
/// Finds a name at `start` that only says again where the address already
/// is: the current region or one above it, as the second 江苏省 of
/// "江苏省江苏省南京市", or a retired name that stands for it, as 邯郸县 does
/// after 邯郸市.
///
/// An official name always counts. A short form is also what streets and
/// institutions are named after ("南京市江苏路", "武汉市湖北大学"), so it only
/// counts when another name of the address follows it.
fn repeated_name(source : Source, start : Int32, current : Region) -> Repeat? {
  for found in name_trie.matches_at(source.chars, start) {
    for entry in found.entries {
      if !current.belongs_to(entry.region) {
        continue
      }
      let leads_on = () => {
        let next = skip_separators(source.chars, found.end)
        best_reading(source, next, Some(current)) is Some(_) ||
        repeated_name(source, next, current) is Some(_)
      }
      if entry.trust is Always || leads_on() {
        let parts = if entry.region.adcode == current.adcode {
          entry.parts
        } else {
          []
        }
        return Some({ end: found.end, former: entry.former, parts, })
      }
    }
  }
  None
}

///|
/// Finds a retired prefecture name at `start` that the address passes
/// through on its way down: in "安徽省巢湖市庐江县" the 巢湖市 is the prefecture
/// that 庐江县 belonged to until 2011, not today's county-level 巢湖市.
///
/// It counts when its old code lay below `current`, or it stands for
/// `current` or a region above it today, and a name that can follow
/// `current` comes directly after it.
fn former_prefecture(
  source : Source,
  start : Int32,
  current : Region,
) -> Repeat? {
  for found in name_trie.matches_at(source.chars, start) {
    for entry in found.entries {
      guard entry.former is Some(former) &&
        level_of_adcode(former.adcode) is City else {
        continue
      }
      let was_below = former.adcode.has_prefix(
        significant_digits(current.adcode),
      )
      let next = skip_separators(source.chars, found.end)
      if (was_below || current.belongs_to(entry.region)) &&
        best_reading(source, next, Some(current)) is Some(_) {
        return Some({ end: found.end, former: Some(former), parts: [], })
      }
    }
  }
  None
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
    former: reading.choice.former,
  })
  self.region = Some(reading.choice.region)
  self.alternatives = reading.choice.alternatives()
}

///|
/// How many characters may stand between two names of one address.
const MAX_GAP : Int32 = 8

///|
/// The end of an official name in force, written at `at`, of `current` or
/// of a region above it.
fn current_name_end(source : Source, at : Int32, current : Region) -> Int32? {
  for found in name_trie.matches_at(source.chars, at) {
    for entry in found.entries {
      if entry.former is None &&
        entry.trust is Always &&
        current.belongs_to(entry.region) {
        return Some(found.end)
      }
    }
  }
  None
}

///|
/// The nearest name within `MAX_GAP` characters after `start` that can
/// follow `current`, with the index where it starts. The search stops at a
/// name that belongs to a different address.
fn reading_after_gap(
  source : Source,
  start : Int32,
  current : Region,
) -> (Int32, Reading)? {
  let last = (start + MAX_GAP).min(source.chars.length() - 1)
  let mut i = start + 1
  while i <= last {
    // The address said again further on, as a company name often does
    // ("惠州市龙华镇沙迳惠州市骏力实业"), is not a step down, even when a
    // county once had the same name as its city.
    if current_name_end(source, i, current) is Some(end) {
      // What follows the repeat at once is read as if nothing had
      // separated it: 大理白族自治州某某大理白族自治州大理市.
      let next = skip_separators(source.chars, end)
      if best_reading(source, next, Some(current)) is Some(reading) {
        return Some((next, reading))
      }
      i = end
      continue
    }
    if best_reading(source, i, Some(current), after_gap=true) is Some(reading) {
      return Some((i, reading))
    }
    // A name that stands on its own and means some other place starts
    // another address; nothing beyond it belongs to this one. A name for
    // the current region or one above it, as in "鼓楼区（原下关区）", does not.
    if best_reading(source, i, None) is Some(other) &&
      !current.belongs_to(other.choice.region) {
      return None
    }
    i += 1
  }
  None
}

///|
/// Reads the names that continue the draft from `start`: names below the
/// current region, repeats of it, retired prefectures on the way down,
/// separators, and names that follow after a short gap. Returns the index
/// just past the last of them.
fn Draft::read_run(self : Draft, source : Source, start : Int32) -> Int32 {
  for end = start {
    guard self.region is Some(current) else { break end }
    let next = skip_separators(source.chars, end)
    // 惠州市惠州市惠城区: the city said twice, not the county-level 惠州市
    // of before 1988.
    if current_name_end(source, next, current) is Some(repeated) {
      continue repeated
    }
    if !source.is_deepest(current) {
      if former_prefecture(source, next, current) is Some(passed) {
        self.note_repeat(source, next, passed, current)
        continue passed.end
      }
      if best_reading(source, next, Some(current)) is Some(reading) {
        self.accept(source, next, reading)
        continue reading.end
      }
    }
    if repeated_name(source, next, current) is Some(repeat) {
      self.note_repeat(source, next, repeat, current)
      continue repeat.end
    }
    if source.is_deepest(current) {
      break end
    }
    match reading_after_gap(source, end, current) {
      Some((at, reading)) => {
        self.skipped.write_string(source.slice(end, at))
        self.accept(source, at, reading)
        continue reading.end
      }
      None => break skip_filler_word(source.chars, end)
    }
  }
}

///|
/// Records a name that did not move the address. A retired name is kept as
/// a mention so that the result shows it was used; the parts of a divided
/// region become the alternatives.
fn Draft::note_repeat(
  self : Draft,
  source : Source,
  start : Int32,
  repeat : Repeat,
  current : Region,
) -> Unit {
  if !repeat.parts.is_empty() {
    self.alternatives = repeat.parts
  }
  if repeat.former is Some(_) {
    self.mentions.push({
      region: current,
      text: source.slice(start, repeat.end),
      start: source.offsets[start],
      end: source.offsets[repeat.end],
      former: repeat.former,
    })
  }
}

///|
/// The first address in `source` at or after `from`, and the index just past
/// its last name.
fn next_address(source : Source, from : Int32) -> (Draft, Int32)? {
  for i in from..<source.chars.length() {
    let usual = best_reading(source, i, None)
    // The retired reading only matters when it leads somewhere else than
    // the usual one: 重庆市 was once a prefecture of 四川, but it is 重庆市.
    let first = match (leading_prefecture(source, i), usual) {
      (Some(old), Some(now)) if old.choice.region.adcode !=
        now.choice.region.adcode => Some(old)
      (Some(old), None) => Some(old)
      _ => usual
    }
    guard first is Some(reading) else { continue }
    let draft = Draft::new()
    draft.accept(source, i, reading)
    return Some((draft, draft.read_run(source, reading.end)))
  }
  None
}

///|
/// Reads a retired prefecture name that opens an address and is followed
/// by one of its former counties, as in "巢湖市庐江县": the address then
/// starts from what the prefecture stands for today, so that the county is
/// found below it instead of stopping at a same-named region in force.
fn leading_prefecture(source : Source, start : Int32) -> Reading? {
  let chars = source.chars
  for found in name_trie.matches_at(chars, start) {
    for entry in found.entries {
      guard entry.former is Some(former) &&
        level_of_adcode(former.adcode) is City &&
        is_trusted(entry.trust, chars, start, found.end, None, after_gap=false) else {
        continue
      }
      let next = skip_separators(chars, found.end)
      if best_reading(source, next, Some(entry.region)) is Some(_) {
        return Some({
          end: found.end,
          choice: {
            region: entry.region,
            former: Some(former),
            parts: [],
            others: [],
          },
        })
      }
    }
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
/// `gazetteer` decides which names are known. The standard one stops at
/// counties; one with more places, such as the towns of the `towns`
/// package, also fills `town`.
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
  gazetteer~ : Gazetteer = Gazetteer::standard(),
) -> Address {
  let source = Source::new(text, hints, gazetteer)
  match next_address(source, 0) {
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
  gazetteer~ : Gazetteer = Gazetteer::standard(),
) -> Array[Address] {
  let source = Source::new(text, hints, gazetteer)
  let results : Array[Address] = []
  for from = 0 {
    match next_address(source, from) {
      Some((draft, end)) => {
        results.push(draft.finish("", with_detail=false))
        continue end
      }
      None => break
    }
  }
  results
}
