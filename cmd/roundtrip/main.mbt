///|
/// How a parsed address relates to the region the text was written for.
#derive(Eq, Hash, Compare)
enum Outcome {
  /// The expected region.
  Exact
  /// Another region with the same name, with the expected one listed among
  /// the alternatives.
  Listed
  /// A region above the expected one.
  Shallower
  /// Some other region.
  Wrong
  /// Nothing.
  Missed
}

///|
fn classify(address : @cnaddr.Address, expected : @cnaddr.Region) -> Outcome {
  match address.region() {
    None => Missed
    Some(found) =>
      if found.adcode == expected.adcode {
        Exact
      } else if address.alternatives.any(r => r.adcode == expected.adcode) {
        Listed
      } else if expected.belongs_to(found) {
        Shallower
      } else {
        Wrong
      }
  }
}

///|
/// Results for one way of writing addresses.
struct Tally {
  style : String
  counts : Map[Outcome, Int32]
  failures : Array[String]
}

///|
fn Tally::new(style : String) -> Tally {
  { style, counts: Map([]), failures: [], }
}

///|
fn Tally::record(
  self : Tally,
  text : String,
  expected : @cnaddr.Region,
  address : @cnaddr.Address,
) -> Unit {
  let outcome = classify(address, expected)
  self.counts[outcome] = self.counts.get_or_default(outcome, 0) + 1
  let describe = () => {
    let got = address.region().map(r => r.full_name()).unwrap_or("-")
    "\{text}  expected \{expected.full_name()}, got \{got}"
  }
  // A wrong answer is worse than none, so those are listed first.
  if outcome is Wrong {
    self.failures.insert(0, describe())
  } else if !(outcome is (Exact | Listed)) && self.failures.length() < 400 {
    self.failures.push(describe())
  }
}

///|
fn Tally::count(self : Tally, outcome : Outcome) -> Int32 {
  self.counts.get_or_default(outcome, 0)
}

///|
fn Tally::total(self : Tally) -> Int32 {
  self.counts.values().fold(init=0, (sum, n) => sum + n)
}

///|
/// The share of texts that came back as the expected region or listed it.
fn Tally::recovered(self : Tally) -> Double {
  let total = self.total()
  if total == 0 {
    return 100.0
  }
  (self.count(Exact) + self.count(Listed)).to_double() *
  100.0 /
  total.to_double()
}

///|
/// A province or city name as people shorten it: without 省, 市 or the
/// 自治区 wording. Written here independently of the library's own rules.
fn shortened(name : String) -> String {
  let endings = [
    "维吾尔自治区", "壮族自治区", "回族自治区", "特别行政区",
    "自治区", "省", "市",
  ]
  for ending in endings {
    if name.strip_suffix(ending) is Some(rest) && rest.length() >= 2 {
      return rest.to_owned()
    }
  }
  name
}

///|
const STREET : String = "人民路1号"

///|
/// A town name without its suffix, and the suffix. Written here
/// independently of the library's own rules.
fn bare_town(name : String) -> (String, String)? {
  for suffix in ["街道", "镇", "乡"] {
    if name.strip_suffix(suffix) is Some(bare) && bare.length() >= 2 {
      return Some((bare.to_owned(), suffix))
    }
  }
  None
}

///|
/// Every county in force with the province and, where there is one, the city
/// above it.
fn counties() -> Array[(@cnaddr.Region, @cnaddr.Region?, @cnaddr.Region)] {
  let out : Array[(@cnaddr.Region, @cnaddr.Region?, @cnaddr.Region)] = []
  for province in @cnaddr.provinces() {
    for child in province.children() {
      match child.level {
        County => out.push((province, None, child))
        _ =>
          for county in child.children() {
            out.push((province, Some(child), county))
          }
      }
    }
  }
  out
}

///|
fn level_is_province(adcode : String) -> Bool {
  adcode.has_suffix("0000")
}

///|
fn name_of(region : @cnaddr.Region?) -> String {
  region.map(r => r.name).unwrap_or("")
}

///|
/// Runs every writing style over every county in force, every retired
/// record and every town, and prints how many came back as themselves.
///
/// usage: moon run cmd/roundtrip --release -- [failures-per-style] [min-percent]
///
/// Each text is built from the names in the data, so the expected answer is
/// known by construction. `Listed` means the name is shared by several
/// regions and the expected one is among the alternatives. Exits with an
/// error when any style marked as required falls below the minimum.
fn main {
  let options = @env.args()[1:]
  let shown = match options {
    [count, ..] => @string.parse_int(count)
    _ => 0
  }
  let minimum = match options {
    [_, percent, ..] => @string.parse_double(percent)
    _ => 0.0
  }
  let full = Tally::new("省+市+区县 全称")
  let short_upper = Tally::new("省、市用简称")
  let no_province = Tally::new("省略省")
  let no_city = Tally::new("省略市")
  let alone = Tally::new("只写区县")
  let spaced = Tally::new("各级之间有空格")
  let prefixed = Tally::new("前面有其他文字")
  let cities = Tally::new("只写市（全称）")
  let short_cities = Tally::new("只写市（简称）")
  let retired = Tally::new("省+已撤销的旧名")
  let town_full = Tally::new("省+市+区县+乡镇")
  let town_county = Tally::new("区县（或市）+乡镇")
  let town_short = Tally::new("区县（或市）+乡镇简称")
  let town_other = Tally::new("区县（或市）+乡镇换后缀")
  let town_variants = (parent : String, town : @cnaddr.Region) => {
    guard bare_town(town.name) is Some((bare, suffix)) else { return }
    let text = "\{parent}\{bare}\{STREET}"
    town_short.record(text, town, @towns.parse(text))
    let other = if suffix == "街道" { "镇" } else { "街道" }
    let text = "\{parent}\{bare}\{other}\{STREET}"
    town_other.record(text, town, @towns.parse(text))
  }
  let all = counties()
  for entry in all {
    let (province, city, county) = entry
    let (p, c, a) = (province.name, name_of(city), county.name)
    let check = (tally : Tally, text : String) => {
      tally.record(text, county, @cnaddr.parse(text))
    }
    check(full, "\{p}\{c}\{a}\{STREET}")
    check(short_upper, "\{shortened(p)}\{shortened(c)}\{a}\{STREET}")
    check(no_province, "\{c}\{a}\{STREET}")
    check(no_city, "\{p}\{a}\{STREET}")
    check(alone, "\{a}\{STREET}")
    check(spaced, "\{p} \{c} \{a} \{STREET}")
    check(prefixed, "收货地址：\{p}\{c}\{a}\{STREET}")
    for town in @towns.towns_of(county) {
      let text = "\{p}\{c}\{a}\{town.name}\{STREET}"
      town_full.record(text, town, @towns.parse(text))
      let text = "\{a}\{town.name}\{STREET}"
      town_county.record(text, town, @towns.parse(text))
      town_variants(a, town)
    }
  }
  for province in @cnaddr.provinces() {
    for city in province.children().filter(r => r.level is City) {
      let text = "\{city.name}\{STREET}"
      cities.record(text, city, @cnaddr.parse(text))
      let text = "\{shortened(city.name)}高新区科技园"
      short_cities.record(text, city, @cnaddr.parse(text))
      // A few cities have no districts; their towns hang directly below.
      for town in @towns.towns_of(city) {
        let text = "\{province.name}\{city.name}\{town.name}\{STREET}"
        town_full.record(text, town, @towns.parse(text))
        let text = "\{city.name}\{town.name}\{STREET}"
        town_county.record(text, town, @towns.parse(text))
        town_variants(city.name, town)
      }
    }
  }
  for former in @cnaddr.former_records() {
    // An old address names the province of its time, which the first two
    // digits of the old code tell. The expected answer is the one region
    // this name of the code resolves to today.
    guard @cnaddr.lookup(former.adcode[0:2]) is Some(then) &&
      former.today() is Some(today) else {
      continue
    }
    let text = if level_is_province(former.adcode) {
      "\{former.name}\{STREET}"
    } else {
      "\{then.name}\{former.name}\{STREET}"
    }
    retired.record(text, today, @cnaddr.parse(text))
  }
  let required = [
    full, short_upper, no_province, no_city, spaced, prefixed, cities, town_full,
  ]
  let optional = [
    alone, short_cities, retired, town_county, town_short, town_other,
  ]
  println(
    "写法\t总数\t认对\t列为候选\t只认到上级\t认错\t没认出\t认回率",
  )
  for tally in [..required, ..optional] {
    let cells = [
      tally.style,
      tally.total().to_string(),
      tally.count(Exact).to_string(),
      tally.count(Listed).to_string(),
      tally.count(Shallower).to_string(),
      tally.count(Wrong).to_string(),
      tally.count(Missed).to_string(),
      "\{tally.recovered()}%",
    ]
    println(cells.join("\t"))
  }
  for tally in [..required, ..optional] {
    if shown > 0 && !tally.failures.is_empty() {
      println("\n\{tally.style}:")
      for failure in tally.failures[0:shown] {
        println("  \{failure}")
      }
    }
  }
  for tally in required {
    if tally.recovered() < minimum {
      fail("\{tally.style}: \{tally.recovered()}% is below \{minimum}%")
    }
  }
}
