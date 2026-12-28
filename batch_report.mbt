///|
/// Where one warehouse would be closest to everyone in a batch.
#derive(Debug, Eq, ToJson)
pub struct Hub {
  /// The city, among those the batch has addresses in, with the smallest
  /// total distance to all addresses. For 北京 and the like this is the
  /// province-level region, and for a city that answers straight to its
  /// province, such as 仙桃市, the county-level one.
  city : Region
  /// The point the distances are measured from.
  at : Point
  /// Mean straight-line distance from the city to an address, in
  /// kilometres.
  mean_km : Double
  /// The entry farthest from the city, and how far it is.
  farthest : Entry
  farthest_km : Double
  /// How many entries could be placed on the map and were counted.
  placed : Int32
}

///|
/// The city an address is in; for the districts of 北京 and the like,
/// which have no city, the province.
fn city_of(address : Address) -> Region? {
  match address {
    { city: Some(city), .. } => Some(city)
    { province: Some(province), .. } if is_municipality(province) =>
      Some(province)
    // 仙桃市, 济源市 and the like answer straight to their province.
    { county: Some(county), .. } => Some(county)
    _ => None
  }
}

///|
/// 北京, 天津, 上海 and 重庆, and 香港 and 澳门: provinces that are one city.
fn is_municipality(province : Region) -> Bool {
  province.adcode
  is ("110000" | "120000" | "310000" | "500000" | "810000" | "820000")
}

///|
/// The city that one warehouse would best stand in. Distances are
/// straight lines between the representative points of regions, not road
/// distances, so this is a first estimate and no logistics plan.
///
/// ```mbt check
/// test {
///   let batch = @cnaddr.Batch::read([
///     "杭州市西湖区文三路1号", "杭州市滨江区江南大道2号", "上海市徐汇区虹漕路3号",
///     "乌鲁木齐市天山区解放北路4号",
///   ])
///   guard batch.hub() is Some(hub) else { fail("no hub") }
///   inspect(hub.city.name, content="杭州市")
///   inspect(hub.farthest.line, content="4")
/// }
/// ```
pub fn Batch::hub(self : Batch) -> Hub? {
  // Addresses in one region share a point, so they are counted together.
  let points : Map[String, ((Double, Double), Int32)] = Map([])
  let candidates : Map[String, (Region, (Double, Double))] = Map([])
  let placed : Array[(Entry, (Double, Double))] = []
  for entry in self.entries {
    let address = entry.contact.address
    guard address.region() is Some(region) else { continue }
    // An address that names only a province says too little about where
    // it is to be counted.
    if region.level is Province && !is_municipality(region) {
      continue
    }
    guard region.placed_at() is Some(point) else { continue }
    placed.push((entry, point))
    let seen = points.get(region.adcode).map(pair => pair.1).unwrap_or(0)
    points[region.adcode] = (point, seen + 1)
    if city_of(address) is Some(city) && city.placed_at() is Some(at) {
      candidates[city.adcode] = (city, at)
    }
  }
  let mut best : (Region, (Double, Double), Double)? = None
  for candidate in candidates.values() {
    let (city, at) = candidate
    let mut total = 0.0
    for pair in points.values() {
      total += great_circle_km(at, pair.0) * pair.1.to_double()
    }
    if best is Some((_, _, least)) && least <= total {
      continue
    }
    best = Some((city, at, total))
  }
  guard best is Some((city, at, total)) else { return None }
  let mut farthest = placed[0].0
  let mut farthest_km = 0.0
  for pair in placed {
    let km = great_circle_km(at, pair.1)
    if km > farthest_km {
      farthest = pair.0
      farthest_km = km
    }
  }
  Some({
    city,
    at: { longitude: at.0, latitude: at.1, },
    mean_km: total / placed.length().to_double(),
    farthest,
    farthest_km,
    placed: placed.length(),
  })
}

///|
/// The issue in a few Chinese words, as the table and the reports show it.
pub fn Issue::label(self : Issue) -> String {
  match self {
    Unrecognized => "未识别"
    Ambiguous => "有歧义"
    FormerName => "旧地名"
    NoCounty => "缺区县"
    NoDetail => "缺详细地址"
    NoName => "缺姓名"
    NoPhone => "缺电话"
    BadPhone => "电话可疑"
    StrayNumber => "有没用上的数字"
  }
}

///|
/// One field of a CSV row, quoted when it has a comma, a quote or a line
/// break in it.
///
/// A field that begins with `=`, `+`, `-` or `@` would be run as a formula
/// by a spreadsheet, whatever the quoting, so it is given a leading
/// apostrophe, which spreadsheets take as "this is text".
fn csv_field(text : String) -> String {
  let text = match text.get_char(0) {
    Some('=' | '+' | '-' | '@' | '\t' | '\r') => "'\{text}"
    _ => text
  }
  if text.iter().any(c => c is (',' | '"' | '\n' | '\r')) {
    let escaped = text.replace_all(old="\"", new="\"\"")
    "\"\{escaped}\""
  } else {
    text
  }
}

///|
/// Rows of text as CSV: fields with a comma, a quote or a line break are
/// quoted, rows end with a line feed, and a field that begins with `=`,
/// `+`, `-` or `@` gets a leading apostrophe, so that a spreadsheet does
/// not run it as a formula.
///
/// ```mbt check
/// test {
///   inspect(
///     @cnaddr.csv_text([["名", "备注"], ["张三", "=1+1"], ["李,四", ""]]),
///     content=(
///       #|名,备注
///       #|张三,'=1+1
///       #|"李,四",
///       #|
///     ),
///   )
/// }
/// ```
pub fn csv_text(rows : Array[Array[String]]) -> String {
  let out = StringBuilder()
  for row in rows {
    out.write_string(row.map(csv_field).join(","))
    out.write_char('\n')
  }
  out.to_string()
}

///|
const CSV_HEADER : String = "行号,原文,姓名,电话,邮编,省,市,区县,乡镇街道,区划代码,详细地址,道路,门牌号,小区或楼宇,楼栋,单元,楼层,房间,问题"

///|
/// The batch as a CSV table, one row per entry under a header row: the
/// original line, the regions and their code, the detail taken apart, and
/// the issues. Rows end with a line feed. Fields that a spreadsheet would
/// take for a formula, such as a detail of "-1楼", begin with an
/// apostrophe.
pub fn Batch::to_csv(self : Batch) -> String {
  let out = StringBuilder()
  out.write_string(CSV_HEADER)
  out.write_char('\n')
  let name = (region : Region?) => region.map(r => r.name).unwrap_or("")
  let text = (value : String?) => value.unwrap_or("")
  for entry in self.entries {
    let contact = entry.contact
    let address = contact.address
    let parts = address.structure()
    let row = [
      entry.line.to_string(),
      entry.text,
      text(contact.name),
      contact.phones.join(" "),
      text(contact.postcode),
      name(address.province),
      name(address.city),
      name(address.county),
      name(address.town),
      text(address.adcode()),
      address.detail,
      text(parts.road),
      text(parts.number),
      text(parts.premise),
      text(parts.building),
      text(parts.unit),
      text(parts.floor),
      text(parts.room),
      entry.issues.map(issue => issue.label()).join(" "),
    ]
    out.write_string(row.map(csv_field).join(","))
    out.write_char('\n')
  }
  out.to_string()
}
