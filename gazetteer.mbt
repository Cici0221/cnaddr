///|
/// A place below county level to add to a gazetteer.
pub(all) struct Place {
  /// Nine digits: the six-digit code of the county the place is in (or of a
  /// city without districts), then three digits of its own.
  adcode : String
  /// The name as it is written in addresses, e.g. `"东华门街道"`.
  name : String
}

///|
/// Why a place could not be added.
#derive(Debug, Eq)
pub(all) suberror PlaceError {
  /// The code is not nine digits.
  MalformedCode(adcode~ : String)
  /// The first six digits are not a county or city in force.
  UnknownParent(adcode~ : String)
  /// The name is empty.
  EmptyName(adcode~ : String)
}

///|
/// The names that `parse` and `extract` know.
///
/// The standard gazetteer holds every province, city and county in force
/// and the retired names that lead to them. `with_places` returns one that
/// also knows places below counties.
struct Gazetteer {
  /// Names of the added places.
  places : TrieNode
  by_code : Map[String, Region]
  has_places : Bool
}

///|
let standard_gazetteer : Gazetteer = {
  places: TrieNode::new(),
  by_code: Map([]),
  has_places: false,
}

///|
/// The gazetteer of provinces, cities and counties.
pub fn Gazetteer::standard() -> Gazetteer {
  standard_gazetteer
}

///|
/// A gazetteer that also knows `places`, each directly below the county or
/// city its code starts with. The receiver is left unchanged.
///
/// A place name only counts where it follows the region it lies in, so a
/// place never turns unrelated text into an address. It can change how the
/// names around it are read: the place decides which of several same-named
/// districts is meant, and a repeated name before it is no longer left in
/// the detail.
///
/// A place named as a township, town or subdistrict (乡, 镇, 街道) is also
/// found when its suffix is written as 镇 or 街道 instead, and, directly
/// after its county or city and before a road with a name of its own,
/// without the suffix: "昆山市花桥光明路" is 花桥镇.
///
/// ```mbt check
/// test {
///   let gazetteer = @cnaddr.Gazetteer::standard().with_places([
///     { adcode: "320106001", name: "宁海路街道", },
///   ])
///   let address = @cnaddr.parse(
///     "南京市鼓楼区宁海路街道西康路1号",
///     gazetteer~,
///   )
///   guard address.town is Some(town) else { fail("no town") }
///   inspect(town.adcode, content="320106001")
///   inspect(address.detail, content="西康路1号")
/// }
/// ```
pub fn Gazetteer::with_places(
  self : Gazetteer,
  places : Array[Place],
) -> Gazetteer raise PlaceError {
  let by_code = self.by_code.copy()
  for place in places {
    let adcode = place.adcode
    if adcode.length() != 9 || !adcode.iter().all(c => c is ('0'..<='9')) {
      raise MalformedCode(adcode~)
    }
    if lookup(adcode[0:6]) is None {
      raise UnknownParent(adcode~)
    }
    if place.name.length() == 0 {
      raise EmptyName(adcode~)
    }
    by_code[adcode] = {
      adcode,
      name: place.name,
      level: Town,
      longitude: None,
      latitude: None,
    }
  }
  let trie = TrieNode::new()
  for _, region in by_code {
    trie.insert(region.name, {
      region,
      trust: Context,
      former: None,
      parts: [],
    })
  }
  for other in place_aliases(by_code) {
    trie.insert(other.text, {
      region: other.region,
      trust: other.trust,
      former: None,
      parts: [],
    })
  }
  { places: trie, by_code, has_places: !by_code.is_empty(), }
}

///|
/// Finds a region by code: an added place by its nine-digit code, or a
/// province, city or county as `lookup` does.
pub fn Gazetteer::lookup(self : Gazetteer, adcode : StringView) -> Region? {
  match self.by_code.get(adcode.to_owned()) {
    Some(place) => Some(place)
    None => lookup(adcode)
  }
}

///|
/// The added places directly below `region`, ordered by adcode.
pub fn Gazetteer::places_in(self : Gazetteer, region : Region) -> Array[Region] {
  let found = self.by_code
    .values()
    .filter(place => place.adcode[0:6] == region.adcode)
    .collect()
  // Town codes all have nine digits, so string order is numeric order.
  found.sort_by_key(place => place.adcode)
  found
}

///|
/// Every name starting at `chars[start]`, from the standard names and the
/// added places together, longest first.
fn Gazetteer::matches_at(
  self : Gazetteer,
  chars : Array[Char],
  start : Int32,
) -> Array[NameMatch] {
  let found = name_trie.matches_at(chars, start)
  if !self.has_places {
    return found
  }
  for extra in self.places.matches_at(chars, start) {
    match found.search_by(m => m.end == extra.end) {
      Some(i) =>
        found[i] = {
          end: extra.end,
          entries: [..found[i].entries, ..extra.entries],
        }
      None => found.push(extra)
    }
  }
  found.sort_by_key(m => -m.end)
  found
}
