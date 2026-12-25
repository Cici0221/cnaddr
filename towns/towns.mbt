///|
/// Every town in the table, as places a gazetteer can take.
fn all_places() -> Array[@cnaddr.Place] {
  let places : Array[@cnaddr.Place] = []
  for line in towns_table.split("\n") {
    guard line.split_once(":") is Some((county, towns)) else { continue }
    for town in towns.split(",") {
      // Three digits of the town's own code, then its name.
      if town.length() > 3 {
        places.push({
          adcode: "\{county}\{town[0:3]}",
          name: town[3:].to_owned(),
        })
      }
    }
  }
  places
}

///|
let with_towns : @cnaddr.Gazetteer = @cnaddr.Gazetteer::standard().with_places(
  all_places(),
) catch {
  // The table is generated and checked against the divisions in force, so
  // this only happens if the two were generated from different data.
  error => abort("towns table does not match the divisions: \{Repr(error)}")
}

///|
/// The gazetteer of provinces, cities, counties and 38,785 townships,
/// towns and subdistricts (乡、镇、街道).
///
/// Pass it to `@cnaddr.parse` and `@cnaddr.extract`, or use the functions of
/// this package, which do that.
pub fn gazetteer() -> @cnaddr.Gazetteer {
  with_towns
}

///|
/// `@cnaddr.parse` with towns: also recognizes the town that follows a
/// county, and returns what comes after it as the detail.
///
/// ```mbt check
/// test {
///   let address = @towns.parse("北京市海淀区中关村街道丹棱街5号")
///   guard address.town is Some(town) else { fail("no town") }
///   inspect(town.name, content="中关村街道")
///   inspect(
///     town.adcode,
///     content=(
///       #|110108011
///     ),
///   )
///   inspect(address.detail, content="丹棱街5号")
/// }
/// ```
pub fn parse(
  text : StringView,
  hints~ : Map[String, String] = Map([]),
) -> @cnaddr.Address {
  @cnaddr.parse(text, hints~, gazetteer=with_towns)
}

///|
/// `@cnaddr.extract` with towns.
pub fn extract(
  text : StringView,
  hints~ : Map[String, String] = Map([]),
) -> Array[@cnaddr.Address] {
  @cnaddr.extract(text, hints~, gazetteer=with_towns)
}

///|
/// Finds a town by its nine-digit code, or a province, city or county by
/// its code as `@cnaddr.lookup` does.
pub fn lookup(adcode : StringView) -> @cnaddr.Region? {
  with_towns.lookup(adcode)
}

///|
/// The towns of a county, or of a city that has no districts, ordered by
/// code.
pub fn towns_of(region : @cnaddr.Region) -> Array[@cnaddr.Region] {
  with_towns.places_in(region)
}
