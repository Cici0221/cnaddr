///|
/// Mean radius of the Earth in kilometres.
const EARTH_RADIUS_KM : Double = 6371.0088

///|
fn radians(degrees : Double) -> Double {
  degrees * @math.PI / 180.0
}

///|
/// Great-circle distance in kilometres between two points given as
/// (longitude, latitude) in degrees.
fn great_circle_km(from : (Double, Double), to : (Double, Double)) -> Double {
  let (lng1, lat1) = from
  let (lng2, lat2) = to
  let half_lat = @math.sin(radians(lat2 - lat1) / 2.0)
  let half_lng = @math.sin(radians(lng2 - lng1) / 2.0)
  let h = half_lat * half_lat +
    @math.cos(radians(lat1)) * @math.cos(radians(lat2)) * half_lng * half_lng
  // Rounding can push h a hair above 1 for opposite points.
  let h = if h > 1.0 { 1.0 } else { h }
  2.0 * EARTH_RADIUS_KM * @math.asin(h.sqrt())
}

///|
/// Longitude and latitude of the region's representative point. A region
/// the data has no point for, such as a township or a district set up
/// after the coordinates were collected, is placed at its nearest parent
/// that has one.
pub fn Region::location(self : Region) -> (Double, Double)? {
  for region = Some(self) {
    match region {
      None => break None
      Some({ longitude: Some(lng), latitude: Some(lat), .. }) =>
        break Some((lng, lat))
      Some(r) => continue r.parent()
    }
  }
}

///|
/// Straight-line distance over the Earth's surface between the
/// representative points of two regions, in kilometres. `None` when either
/// cannot be placed.
///
/// ```mbt check
/// test {
///   guard @cnaddr.lookup("330106") is Some(hangzhou) else { fail("no region") }
///   guard @cnaddr.lookup("510107") is Some(chengdu) else { fail("no region") }
///   let km = hangzhou.distance_to(chengdu).unwrap_or(0.0)
///   assert_true(km > 1500.0 && km < 1600.0)
/// }
/// ```
pub fn Region::distance_to(self : Region, other : Region) -> Double? {
  match (self.location(), other.location()) {
    (Some(from), Some(to)) => Some(great_circle_km(from, to))
    _ => None
  }
}
