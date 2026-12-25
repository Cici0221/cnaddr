///|
/// All regions, sorted by adcode, with an index from adcode to position.
priv struct Registry {
  regions : Array[Region]
  index : Map[String, Int32]
}

///|
let registry : Registry = build_registry(adcodes_table)

///|
fn parse_coordinate(text : StringView) -> Double? {
  if text.length() == 0 {
    return None
  }
  Some(@string.parse_double(text)) catch {
    _ => None
  }
}

///|
/// Builds the registry from rows of `adcode,name,longitude,latitude`.
/// Rows that do not have four columns are skipped.
fn build_registry(table : String) -> Registry {
  let regions : Array[Region] = []
  let index : Map[String, Int32] = Map([])
  for line in table.split("\n") {
    guard Array::from_iter(line.split(",")) is [adcode, name, lng, lat] else {
      continue
    }
    let adcode = adcode.to_owned()
    index[adcode] = regions.length()
    regions.push({
      adcode,
      name: name.to_owned(),
      level: level_of_adcode(adcode),
      longitude: parse_coordinate(lng),
      latitude: parse_coordinate(lat),
    })
  }
  { regions, index, }
}

///|
/// Normalizes a 2-, 4-, 6- or 12-digit code to the six-digit form.
fn normalize_adcode(code : StringView) -> String? {
  if !code.iter().all(c => c is ('0'..<='9')) {
    return None
  }
  match code.length() {
    2 => Some("\{code}0000")
    4 => Some("\{code}00")
    6 => Some(code.to_owned())
    12 =>
      if code.has_suffix("000000") {
        Some(code[0:6].to_owned())
      } else {
        None
      }
    _ => None
  }
}

///|
/// Finds a region by its division code.
///
/// Accepts the six-digit code, the two- or four-digit prefix of a province or
/// city, and the twelve-digit form padded with zeros.
///
/// ```mbt check
/// test {
///   guard @cnaddr.lookup("320106") is Some(gulou) else {
///     fail("320106 should exist")
///   }
///   inspect(gulou.name, content="鼓楼区")
///   assert_true(@cnaddr.lookup("32") is Some({ name: "江苏省", .. }))
///   assert_true(@cnaddr.lookup("999999") is None)
/// }
/// ```
pub fn lookup(adcode : StringView) -> Region? {
  guard normalize_adcode(adcode) is Some(code) else { return None }
  registry.index.get(code).map(i => registry.regions[i])
}

///|
/// All province-level regions, ordered by adcode.
pub fn provinces() -> Array[Region] {
  registry.regions.filter(r => r.level is Province)
}

///|
/// The region one level up, or `None` for a province.
pub fn Region::parent(self : Region) -> Region? {
  match self.level {
    Province => None
    City => lookup(self.adcode[0:2])
    County => lookup(self.adcode[0:4])
  }
}

///|
/// The regions directly below this one, ordered by adcode.
pub fn Region::children(self : Region) -> Array[Region] {
  match self.level {
    County => []
    City =>
      registry.regions.filter(r => {
        r.level is County && r.adcode.has_prefix(self.adcode[0:4])
      })
    Province =>
      registry.regions.filter(r => {
        r.level is City && r.adcode.has_prefix(self.adcode[0:2])
      })
  }
}

///|
/// Whether `self` is `other` or lies inside it.
pub fn Region::belongs_to(self : Region, other : Region) -> Bool {
  match other.level {
    Province => self.adcode.has_prefix(other.adcode[0:2])
    City => self.adcode.has_prefix(other.adcode[0:4])
    County => self.adcode == other.adcode
  }
}

///|
/// The chain from the province down to this region.
pub fn Region::path(self : Region) -> Array[Region] {
  match self.parent() {
    None => [self]
    Some(parent) => [..parent.path(), self]
  }
}

///|
/// The names along `path()` joined together, leaving out placeholder levels.
///
/// ```mbt check
/// test {
///   guard @cnaddr.lookup("310104") is Some(xuhui) else {
///     fail("310104 should exist")
///   }
///   inspect(xuhui.full_name(), content="上海市徐汇区")
/// }
/// ```
pub fn Region::full_name(self : Region) -> String {
  let out = StringBuilder()
  for region in self.path() {
    if !region.is_placeholder() {
      out.write_string(region.name)
    }
  }
  out.to_string()
}
