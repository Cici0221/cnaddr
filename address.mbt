///|
/// Where one region name was found in the input.
#derive(Debug, Eq, ToJson)
pub struct Mention {
  region : Region
  /// The characters that were matched, e.g. `"江苏"` for 江苏省.
  text : String
  /// Offset of the first matched UTF-16 code unit.
  start : Int32
  /// Offset just past the last matched UTF-16 code unit.
  end : Int32
  /// Set when the text used a retired name, such as 开县 for 开州区.
  former : FormerName?
}

///|
/// The administrative part of an address.
#derive(Debug, Eq, ToJson)
pub struct Address {
  province : Region?
  city : Region?
  county : Region?
  /// Only set when the gazetteer in use knows places below counties.
  town : Region?
  /// For `parse`: the text after the first recognized name, without the
  /// names themselves. When nothing is recognized, the whole input.
  /// Always empty for `extract`.
  detail : String
  /// The names that were recognized, in the order they appear.
  mentions : Array[Mention]
  /// Other regions the most specific name could equally denote. Non-empty
  /// means the caller should disambiguate, for example with `hints`.
  alternatives : Array[Region]
}

///|
/// The most specific region that was recognized.
pub fn Address::region(self : Address) -> Region? {
  match self {
    { town: Some(r), .. }
    | { county: Some(r), .. }
    | { city: Some(r), .. }
    | { province: Some(r), .. } => Some(r)
    _ => None
  }
}

///|
/// The division code of the most specific region.
pub fn Address::adcode(self : Address) -> String? {
  self.region().map(r => r.adcode)
}

///|
/// Whether nothing was recognized.
pub fn Address::is_empty(self : Address) -> Bool {
  self.region() is None
}

///|
/// Whether the most specific name had more than one possible meaning.
pub fn Address::is_ambiguous(self : Address) -> Bool {
  !self.alternatives.is_empty()
}

///|
/// The normalized address: the full region name followed by the detail.
///
/// ```mbt check
/// test {
///   let address = @cnaddr.parse("徐汇区虹漕路461号58号楼5楼")
///   inspect(
///     address.format(),
///     content="上海市徐汇区虹漕路461号58号楼5楼",
///   )
/// }
/// ```
pub fn Address::format(self : Address) -> String {
  match self.region() {
    Some(region) => "\{region.full_name()}\{self.detail}"
    None => self.detail
  }
}

///|
/// Whether any part of the address was written with a retired name.
pub fn Address::uses_former_name(self : Address) -> Bool {
  self.mentions.any(m => m.former is Some(_))
}
