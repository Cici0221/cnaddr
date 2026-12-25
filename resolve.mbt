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
/// Decides what the name behind `entries` means.
///
/// Inside a context the name must denote something strictly below the
/// context region. Without one, weak names are rejected. Among the remaining
/// candidates the highest level wins, then the hinted adcode, then the
/// meaning that is most common in real addresses, then the smallest adcode.
fn choose(
  entries : Array[NameEntry],
  context : Region?,
  hint : String?,
) -> Choice? {
  let candidates = match context {
    Some(parent) =>
      entries.filter_map(e => {
        if e.region.level > parent.level && e.region.belongs_to(parent) {
          Some(e.region)
        } else {
          None
        }
      })
    None => entries.filter_map(e => if e.weak { None } else { Some(e.region) })
  }
  guard candidates.iter().map(r => r.level).minimum() is Some(top) else {
    return None
  }
  let same_level = candidates.filter(r => r.level == top)
  same_level.sort_by_key(r => (prior_rank(r), r.adcode))
  let hinted = match hint {
    Some(code) => same_level.search_by(r => r.adcode == code)
    None => None
  }
  let chosen = same_level[hinted.unwrap_or(0)]
  Some({
    region: chosen,
    alternatives: same_level.filter(r => r.adcode != chosen.adcode),
  })
}

///|
/// The address being assembled while scanning.
priv struct Draft {
  mut region : Region?
  mut alternatives : Array[Region]
  mentions : Array[Mention]
}

///|
fn Draft::new() -> Draft {
  { region: None, alternatives: [], mentions: [], }
}

///|
fn Draft::finish(self : Draft, detail : String) -> Address {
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
    detail,
    mentions: self.mentions,
    alternatives: self.alternatives,
  }
}

///|
/// Whether the characters from `start` read like the rest of a street name:
/// an optional direction, an optional number, then 路, 街, 巷 or 大道.
/// "南京" in "南京西路" names a street in 上海, not the city.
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
      Some(
        '0'..<='9'
        | '一'
        | '二'
        | '三'
        | '四'
        | '五'
        | '六'
        | '七'
        | '八'
        | '九'
        | '十',
      ) if numbered => continue i + 1
      _ => break i
    }
  }
  match (chars.get(after_number), chars.get(after_number + 1)) {
    (Some('路' | '街' | '巷'), _) => true
    (Some('大'), Some('道' | '街')) => true
    // A bare 道 ends a street name only when no place name follows it:
    // "解放道12号" is a street, "东莞道滘镇" is 东莞 and the town 道滘.
    (Some('道'), None) => true
    (Some('道'), Some(next)) => next.to_int() < 0x4E00
    _ => false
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
  name_trie
  .matches_at(source.chars, start)
  .filter_map(m => {
    let street = continues_as_street(
      source.chars,
      m.end,
      numbered=context is None,
    )
    let entries = if street {
      m.entries.filter(e => !e.short)
    } else {
      m.entries
    }
    let hint = match hints.get(source.slice(start, m.end)) {
      Some(code) => normalize_adcode(code)
      None => None
    }
    choose(entries, context, hint).map(choice => { end: m.end, choice, })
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
/// Skips the punctuation people put between the parts of an address.
fn skip_separators(chars : Array[Char], start : Int32) -> Int32 {
  for i = start {
    match chars.get(i) {
      Some(' ' | '\t' | ',' | '，' | '、' | '-' | '/' | '·' | '　') =>
        continue i + 1
      _ => break i
    }
  }
}

///|
/// Scans `text` once and assembles addresses.
///
/// With `multiple = false` a name that does not fit the current address is
/// skipped and scanning stops at the first county. With `multiple = true`
/// such a name starts a new address, and so does the name after a county.
///
/// The detail of a single address starts after the leading run of adjacent
/// names. A deeper name found further on still refines the region, but the
/// text in between stays in the detail so nothing is lost.
fn scan(
  text : StringView,
  hints : Map[String, String],
  multiple~ : Bool,
) -> Array[Address] {
  let source = Source::new(text)
  let chars = source.chars
  let results : Array[Address] = []
  let mut draft = Draft::new()
  let mut run_end = 0
  let mut i = 0
  while i < chars.length() {
    let mut reading = best_reading(source, i, draft.region, hints)
    if reading is None && multiple && draft.region is Some(_) {
      reading = best_reading(source, i, None, hints)
      if reading is Some(_) {
        results.push(draft.finish(""))
        draft = Draft::new()
      }
    }
    guard reading is Some({ end, choice, }) else {
      i += 1
      continue
    }
    if draft.mentions.is_empty() || skip_separators(chars, run_end) == i {
      run_end = end
    }
    draft.mentions.push({
      region: choice.region,
      text: source.slice(i, end),
      start: source.offsets[i],
      end: source.offsets[end],
    })
    draft.region = Some(choice.region)
    draft.alternatives = choice.alternatives
    i = end
    if choice.region.level is County {
      if multiple {
        results.push(draft.finish(""))
        draft = Draft::new()
      } else {
        break
      }
    }
  }
  if multiple {
    if draft.region is Some(_) {
      results.push(draft.finish(""))
    }
  } else {
    results.push(draft.finish(source.slice(run_end, chars.length())))
  }
  results
}

///|
/// Recognizes the province, city and county that one address string starts
/// with, and returns the rest as `detail`.
///
/// Missing levels are filled in from the division code, and short forms such
/// as "江苏" or "淮安" are understood. `hints` maps a name to the adcode to
/// prefer when that name is ambiguous and the text gives no context.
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
  scan(text, hints, multiple=false)[0]
}

///|
/// Finds every address mentioned in a longer piece of text.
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
  scan(text, hints, multiple=true)
}
