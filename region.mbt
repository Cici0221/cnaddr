///|
/// Administrative level of a region, from the largest unit to the smallest.
#derive(Debug, Eq, Compare, Hash, ToJson)
pub(all) enum Level {
  /// 省、自治区、直辖市、特别行政区
  Province
  /// 地级市、地区、自治州、盟，以及"市辖区"这类占位的地级单位
  City
  /// 区、县、县级市、旗
  County
}

///|
/// One province-, city- or county-level administrative division of China.
#derive(Debug, Eq, ToJson)
pub struct Region {
  /// Six-digit division code (GB/T 2260 style), e.g. `"320106"`.
  adcode : String
  /// Official full name, e.g. `"鼓楼区"`.
  name : String
  level : Level
  /// Longitude of the region's representative point, when the data has one.
  longitude : Double?
  /// Latitude of the region's representative point, when the data has one.
  latitude : Double?
}

///|
/// Level implied by a six-digit code: `xx0000` is a province, `xxxx00` a city,
/// anything else a county.
fn level_of_adcode(adcode : StringView) -> Level {
  if adcode.has_suffix("0000") {
    Province
  } else if adcode.has_suffix("00") {
    City
  } else {
    County
  }
}

///|
/// Names the statistics bureau uses for a level that has no real government
/// of its own, such as the "city" between 上海市 and 徐汇区.
const PLACEHOLDER_NAMES : String = "市辖区|县|省直辖县级行政区划|自治区直辖县级行政区划"

///|
/// Whether this region is a bookkeeping entry rather than a real place name.
///
/// ```mbt check
/// test {
///   guard @cnaddr.lookup("310100") is Some(shanghai_city) else {
///     fail("310100 should exist")
///   }
///   assert_true(shanghai_city.is_placeholder())
/// }
/// ```
pub fn Region::is_placeholder(self : Region) -> Bool {
  self.level is City && PLACEHOLDER_NAMES.split("|").any(n => n == self.name)
}
