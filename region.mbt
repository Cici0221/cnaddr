///|
/// Administrative level of a region, from the largest unit to the smallest.
#derive(Debug, Eq, Compare, Hash, ToJson)
pub(all) enum Level {
  /// 省、自治区、直辖市、特别行政区
  Province
  /// 地级市、地区、自治州、盟
  City
  /// 区、县、县级市、旗
  County
  /// 乡、镇、街道 and other places below a county. The standard gazetteer
  /// has none; they come from a `Gazetteer` with added places.
  Town
}

///|
/// One administrative division of China that is in force today: a province,
/// city or county, or a place below a county added to a `Gazetteer`.
#derive(Debug, Eq, ToJson)
pub struct Region {
  /// Six-digit division code (GB/T 2260), e.g. `"320106"`. A town has the
  /// nine-digit statistical code, whose first six digits are its county.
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
/// A name and code that a division used to have, such as 开县 (500234) for
/// what has been 开州区 since 2016.
#derive(Debug, Eq, ToJson)
pub struct FormerName {
  name : String
  /// The six-digit code in use together with that name.
  adcode : String
  /// First year the name was in use. The records start in 1981.
  from : Int32
  /// First year the name was no longer in use.
  until : Int32
}

///|
/// Level implied by a code: nine digits is a town; of the six-digit codes
/// `xx0000` is a province, `xxxx00` a city, and anything else a county.
fn level_of_adcode(adcode : StringView) -> Level {
  if adcode.length() > 6 {
    Town
  } else if adcode.has_suffix("0000") {
    Province
  } else if adcode.has_suffix("00") {
    City
  } else {
    County
  }
}

///|
/// The leading digits of a code that identify the region itself: "32" for
/// 320000, "3201" for 320100, all digits for a county or town.
fn significant_digits(adcode : String) -> StringView {
  match level_of_adcode(adcode) {
    Province => adcode[0:2]
    City => adcode[0:4]
    County | Town => adcode[:]
  }
}
