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
/// smallest adcode.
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
  same_level.sort_by_key(r => r.adcode)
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
/// Scans `text` once and assembles addresses.
///
/// With `multiple = false` a name that does not fit the current address is
/// skipped and scanning stops at the first county. With `multiple = true`
/// such a name starts a new address, and so does the name after a county.
fn scan(
  text : StringView,
  hints : Map[String, String],
  multiple~ : Bool,
) -> Array[Address] {
  let source = Source::new(text)
  let results : Array[Address] = []
  let mut draft = Draft::new()
  let mut detail_start = 0
  let mut i = 0
  while i < source.chars.length() {
    let matches = name_trie.matches_at(source.chars, i)
    let hint_for = (m : NameMatch) => {
      match hints.get(source.slice(i, m.end)) {
        Some(code) => normalize_adcode(code)
        None => None
      }
    }
    let mut accepted : (NameMatch, Choice)? = matches
      .iter()
      .filter_map(m => {
        choose(m.entries, draft.region, hint_for(m)).map(c => (m, c))
      })
      .head()
    if accepted is None && multiple && draft.region is Some(_) {
      accepted = matches
        .iter()
        .filter_map(m => choose(m.entries, None, hint_for(m)).map(c => (m, c)))
        .head()
      if accepted is Some(_) {
        results.push(draft.finish(""))
        draft = Draft::new()
      }
    }
    guard accepted is Some((found, choice)) else {
      i += 1
      continue
    }
    draft.mentions.push({
      region: choice.region,
      text: source.slice(i, found.end),
      start: source.offsets[i],
      end: source.offsets[found.end],
    })
    draft.region = Some(choice.region)
    draft.alternatives = choice.alternatives
    i = found.end
    detail_start = found.end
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
    results.push(
      draft.finish(source.slice(detail_start, source.chars.length())),
    )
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
