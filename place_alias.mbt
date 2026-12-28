///|
/// The suffixes of townships, towns and subdistricts.
let place_suffixes : Array[String] = ["街道", "镇", "乡"]

///|
/// The suffixes people write in place of the official one. Towns become
/// subdistricts and the other way round, and addresses lag behind. 乡 is not
/// offered, because "石桥乡村" is 石桥 and the word 乡村.
let written_suffixes : Array[String] = ["街道", "镇"]

///|
/// The name of a township, town or subdistrict without its suffix, when
/// people would write it that way: at least two characters, not an ethnic
/// township (常营回族乡), and not something that reads as a street or a
/// district on its own (明德南街街道, 开发区街道).
fn place_stem(name : String) -> String? {
  let stem = match
    place_suffixes.iter().filter_map(suffix => name.strip_suffix(suffix)).head() {
    Some(stem) => stem.to_owned()
    None => return None
  }
  let chars = stem.to_array()
  if chars.length() < 2 {
    return None
  }
  match chars[chars.length() - 1] {
    '族' | '路' | '街' | '道' | '巷' | '区' | '县' | '市' | '省' =>
      None
    _ => Some(stem)
  }
}

///|
/// A county name without its suffix and without ethnic group names: 福田
/// for 福田区, 恭城 for 恭城瑶族自治县.
fn county_stem(name : String) -> String {
  for suffix in ["自治县", "自治旗"] {
    if name.strip_suffix(suffix) is Some(rest) {
      return strip_ethnic_names(rest).to_owned()
    }
  }
  ["区", "县", "市", "旗"]
  .iter()
  .filter_map(suffix => name.strip_suffix(suffix))
  .head()
  .map(stem => stem.to_owned())
  .unwrap_or(name)
}

///|
/// The counties of one city, or of one province-level city, share the
/// first four digits of their codes.
fn city_key(adcode : String) -> String {
  adcode[0:4].to_owned()
}

///|
/// For every city, the stems of its counties.
let county_stems : Map[String, Set[String]] = {
  let found : Map[String, Set[String]] = Map([])
  for region in registry.regions {
    if region.level is County {
      found
      .get_or_init(city_key(region.adcode), () => Set([]))
      .insert(county_stem(region.name))
    }
  }
  found
}

///|
/// How a town stem relates to the counties of its city.
priv enum Namesake {
  /// No county of the city has the stem.
  Free
  /// The town's own county has it: 福田街道 in 福田区.
  OwnCounty
  /// Another county has it: 白云街道 lies in 越秀区, and 白云区 is next door.
  OtherCounty
}

///|
fn namesake(region : Region, stem : String) -> Namesake {
  let shared = county_stems
    .get(city_key(region.adcode))
    .map(stems => stems.contains(stem))
    .unwrap_or(false)
  if !shared {
    return Free
  }
  match lookup(region.adcode[0:6]) {
    Some(parent) if county_stem(parent.name) == stem => OwnCounty
    _ => OtherCounty
  }
}

///|
/// Another name of an added place.
priv struct PlaceAlias {
  text : String
  region : Region
  trust : Trust
}

///|
/// The name as the places of one parent share it.
fn PlaceAlias::key(self : PlaceAlias) -> String {
  "\{self.region.adcode[0:6]}\{self.text}"
}

///|
/// The other names of one place: the stem alone, and the stem with another
/// suffix.
///
/// A stem that is also a county of the same city means that county:
/// "深圳福田益田路" is 福田区, whose road may lie in any of its subdistricts,
/// and "广州白云黄石东路" is 白云区, not the 白云街道 of 越秀区. A stem that
/// begins with 市 would be read out of "滨州市中医院路".
fn other_names(region : Region) -> Array[PlaceAlias] {
  guard place_stem(region.name) is Some(stem) else { return [] }
  let written : Array[PlaceAlias] = written_suffixes.map(suffix => {
    text: "\{stem}\{suffix}",
    region,
    trust: Context,
  })
  match namesake(region, stem) {
    OtherCounty => []
    OwnCounty => written
    Free =>
      if stem.has_prefix("市") {
        written
      } else {
        [{ text: stem, region, trust: Leading, }, ..written]
      }
  }
}

///|
/// The other names of the added places. A name that two places of one
/// parent would share, or that a place of that parent already has, is left
/// out.
fn place_aliases(places : Map[String, Region]) -> Array[PlaceAlias] {
  let uses : Map[String, Int32] = Map([])
  let proposed : Array[PlaceAlias] = []
  for _, region in places {
    let own = PlaceAlias::{ text: region.name, region, trust: Context, }
    uses[own.key()] = 2
    proposed.append(other_names(region))
  }
  for other in proposed {
    uses[other.key()] = uses.get(other.key()).unwrap_or(0) + 1
  }
  proposed.filter(other => uses.get(other.key()) == Some(1))
}

///|
/// Characters that only place a road relative to something else: in
/// "中关村南大街" and "中关村北二街" the road is named after what stands
/// before them.
fn is_road_filler(c : Char) -> Bool {
  is_chinese_numeral(c) ||
  "东西南北中内外前后上下左右大小横纵环公".contains_char(c)
}

///|
/// How many characters a road name of its own has, besides those that
/// only place it: 光明路, 建湘南路, 阜通东大街. With more, the name more
/// likely continues what stands before it.
const OWN_NAME_LENGTH : Int32 = 2

///|
/// The longest run of characters before a road ending.
const LONGEST_ROAD_STEM : Int32 = 5

///|
/// Whether `c` ends the name of a place that began before it: 龙潭寺,
/// 东湖渠, 海甸岛, 德胜门. The town 龙潭 is not meant there.
fn continues_a_place(c : Char) -> Bool {
  "寺庙渠岛屯堡铺寨坝堤岭沟坡营庄门桥口".contains_char(c)
}

///|
/// Whether `c` closes the name of an estate, a zone or a building, so that
/// what follows it is a second name: 科技园科苑路, 保税区黄槐道, 新城华利路.
fn closes_a_name(c : Char) -> Bool {
  "区园城镇乡县市厦楼场站港湾苑岛号".contains_char(c)
}

///|
/// Two characters that say what kind of street it is instead of naming
/// it: 三里屯酒吧街, 解放碑步行街, 中关村创业大街. The street is named after
/// the place before it. 文化路 is also a road of its own in many towns;
/// missing those is the price.
const STREET_KINDS : String = "步行|商业|酒吧|美食|小吃|服装|文化|创业|金融|医院|度假|人行|滨河|河沿|工业|科技|高速|国道|省道|县道|乡道|公园|机场|学院|大学|中学|小学|建材|家具|电子|汽车|物流"

///|
/// Whether a road, lane, village or community with a name of its own
/// starts at `start`: "光明路", "建湘南路", "李家村", "光明社区". Then what
/// stands before it can be a town written without its suffix.
///
/// The name must have exactly two characters besides directions and
/// numbers. "大街", "南大街" and "北二街" have none, "中山路" and "东风路" only
/// one, and "步行街" says what kind of street it is; a building or an estate
/// ("软件园", "SOHO") says nothing either way.
fn own_name_follows(chars : Array[Char], start : Int32) -> Bool {
  let from = skip_separators(chars, start)
  if chars.get(from) is Some(first) && continues_a_place(first) {
    return false
  }
  for i in from..<chars.length() {
    let c = chars[i]
    if !is_han(c) || closes_a_name(c) || i - from > LONGEST_ROAD_STEM {
      return false
    }
    let ends = c is ('路' | '街' | '巷' | '村' | '道') ||
      (c == '社' && chars.get(i + 1) is Some('区'))
    if ends {
      let own = String::from_iter(
        chars[from:i].iter().filter(c => !is_road_filler(c)),
      )
      return own.length() == OWN_NAME_LENGTH &&
        !STREET_KINDS.split("|").any(kind => kind == own)
    }
  }
  false
}
