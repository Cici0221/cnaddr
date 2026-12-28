///|
/// What the demo page shows for one region.
fn region_json(region : @cnaddr.Region) -> Json {
  {
    "adcode": region.adcode,
    "name": region.name,
    "full_name": region.full_name(),
    "level": region.level,
  }
}

///|
fn optional_region(region : @cnaddr.Region?) -> Json {
  match region {
    Some(r) => region_json(r)
    None => Json::null()
  }
}

///|
/// The parts of the detail that were recognized, in reading order, each
/// with the label the demo page shows for it.
fn structure_json(detail : @cnaddr.Detail) -> Json {
  let parts : Array[Json] = []
  let add = (label : String, value : String?) => {
    if value is Some(text) {
      parts.push({ "label": label, "text": text })
    }
  }
  add("乡镇街道", detail.township)
  add("村或社区", detail.village)
  add("片区", detail.area)
  add("道路", detail.road)
  add("门牌号", detail.number)
  add("小区或楼宇", detail.premise)
  add("楼栋", detail.building)
  add("单元", detail.unit)
  add("楼层", detail.floor)
  add("房间", detail.room)
  if detail.rest != "" {
    add("未归类", Some(detail.rest))
  }
  ToJson::to_json(parts)
}

///|
fn address_json(address : @cnaddr.Address) -> Json {
  let mentions : Array[Json] = address.mentions.map(m => {
    let former : Json = match m.former {
      Some(f) =>
        { "name": f.name, "adcode": f.adcode, "from": f.from, "until": f.until }
      None => Json::null()
    }
    { "text": m.text, "start": m.start, "end": m.end, "former": former }
  })
  let alternatives : Array[Json] = address.alternatives.map(region_json)
  {
    "province": optional_region(address.province),
    "city": optional_region(address.city),
    "county": optional_region(address.county),
    "town": optional_region(address.town),
    "region": optional_region(address.region()),
    "detail": address.detail,
    "structure": structure_json(address.structure()),
    "formatted": address.format(),
    "mentions": mentions,
    "alternatives": alternatives,
  }
}

///|
/// Parses `text` and returns the result as JSON text for the demo page.
///
/// With `every` set, all addresses in the text are returned; otherwise only
/// the first, with its detail. `with_towns` switches on the township data.
/// The result is always a JSON array.
#export_name("parse")
pub fn parse(text : String, with_towns : Bool, every : Bool) -> String {
  let gazetteer = if with_towns {
    @towns.gazetteer()
  } else {
    @cnaddr.Gazetteer::standard()
  }
  let addresses = if every {
    @cnaddr.extract(text, gazetteer~)
  } else {
    [@cnaddr.parse(text, gazetteer~)]
  }
  let items : Array[Json] = addresses.map(address_json)
  ToJson::to_json(items).stringify()
}

///|
/// Splits delivery details into name, phone numbers, postcode and address,
/// and returns them as JSON text for the demo page. The positions in the
/// address's mentions refer to the address part, not to `text`.
#export_name("parse_contact")
pub fn parse_contact(text : String, with_towns : Bool) -> String {
  let gazetteer = if with_towns {
    @towns.gazetteer()
  } else {
    @cnaddr.Gazetteer::standard()
  }
  let contact = @cnaddr.parse_contact(text, gazetteer~)
  let name : Json = match contact.name {
    Some(name) => ToJson::to_json(name)
    None => Json::null()
  }
  let postcode : Json = match contact.postcode {
    Some(postcode) => ToJson::to_json(postcode)
    None => Json::null()
  }
  let result : Json = {
    "name": name,
    "phones": ToJson::to_json(contact.phones),
    "postcode": postcode,
    "address": address_json(contact.address),
  }
  result.stringify()
}

///|
/// What a division code stands for today, as JSON text: an array of the
/// regions in force that cover it, empty for an unknown code.
#export_name("successors")
pub fn successors(adcode : String) -> String {
  let regions : Array[Json] = @cnaddr.successors(adcode).map(region_json)
  ToJson::to_json(regions).stringify()
}

///|
/// The batch read last, kept so that the table can be made from it
/// without reading the text again.
let last_batch : Ref[@cnaddr.Batch?] = Ref(None)

///|
/// How many rows of each list the page is given. The counts are always
/// complete; the lists are for looking at examples.
const LISTED : Int32 = 200

///|
fn entry_json(entry : @cnaddr.Entry) -> Json {
  let address = entry.contact.address
  {
    "line": entry.line,
    "text": entry.text,
    "result": if address.is_empty() {
      ""
    } else {
      address.format()
    },
  }
}

///|
fn listed(entries : Array[@cnaddr.Entry]) -> Json {
  let rows : Array[Json] = entries[:entries.length().min(LISTED)]
    .iter()
    .map(entry_json)
    .collect()
  ToJson::to_json(rows)
}

///|
fn counts_json(rows : Array[(String, Int32)]) -> Json {
  let out : Array[Json] = rows.map(pair => { "name": pair.0, "count": pair.1 })
  ToJson::to_json(out)
}

///|
/// One dot per county for the map: where it is and how many addresses.
fn points_json(batch : @cnaddr.Batch) -> Json {
  let places : Map[String, (@cnaddr.Region, Int32)] = Map([])
  for entry in batch.entries {
    // 东莞市 and the like have no counties and stand for themselves.
    let place = match entry.contact.address {
      { county: Some(county), .. } => Some(county)
      { city: Some(city), .. } if !entry.issues.contains(NoCounty) => Some(city)
      _ => None
    }
    if place is Some(region) {
      let seen = places.get(region.adcode).map(pair => pair.1).unwrap_or(0)
      places[region.adcode] = (region, seen + 1)
    }
  }
  let points : Array[Json] = []
  for pair in places.values() {
    let (region, count) = pair
    // A district newer than the coordinates is drawn at its city.
    let at = for r = Some(region) {
      match r {
        None => break None
        Some(r) =>
          match r.location() {
            Some(point) => break Some(point)
            None => continue r.parent()
          }
      }
    }
    if at is Some(point) {
      points.push({
        "name": region.full_name(),
        "lng": point.longitude,
        "lat": point.latitude,
        "count": count,
      })
    }
  }
  ToJson::to_json(points)
}

///|
/// Reads one address per line and returns the report on them as JSON text
/// for the demo page.
#export_name("report")
pub fn report(text : String, with_towns : Bool, contacts : Bool) -> String {
  let gazetteer = if with_towns {
    @towns.gazetteer()
  } else {
    @cnaddr.Gazetteer::standard()
  }
  let lines : Array[String] = text.split("\n").map(l => l.to_owned()).collect()
  let batch = @cnaddr.Batch::read(lines, contacts~, gazetteer~)
  last_batch.val = Some(batch)
  let kinds = @cnaddr.Issue::all()
  let issues : Array[Json] = kinds.map(issue => {
    let found = batch.with_issue(issue)
    { "label": issue.label(), "count": found.length(), "rows": listed(found) }
  })
  let groups = batch.same_place()
  let same : Array[Json] = groups[:groups.length().min(LISTED)]
    .iter()
    .map(listed)
    .collect()
  let shared = batch.shared_phones()
  let phones : Array[Json] = []
  for pair in shared[:shared.length().min(LISTED)] {
    let group : Json = { "phone": pair.0, "rows": listed(pair.1) }
    phones.push(group)
  }
  let used = batch.former_names()
  let former : Array[Json] = []
  for pair in used[:used.length().min(5)] {
    let row : Json = {
      "name": pair.0.name,
      "until": pair.0.until,
      "count": pair.1,
      "today": pair.0.today().map(r => r.full_name()).unwrap_or(""),
    }
    former.push(row)
  }
  let hub : Json = match batch.hub() {
    Some(hub) => {
      let lng = hub.at.longitude
      let lat = hub.at.latitude
      {
        "city": hub.city.full_name(),
        "lng": lng,
        "lat": lat,
        "mean_km": hub.mean_km,
        "farthest": entry_json(hub.farthest),
        "farthest_km": hub.farthest_km,
        "placed": hub.placed,
      }
    }
    None => Json::null()
  }
  let cities = batch.tally(City)
  let result : Json = {
    "total": batch.entries.length(),
    "clean": batch.clean().length(),
    "issues": ToJson::to_json(issues),
    "repeats": batch.repeats(),
    "same_place": { "count": groups.length(), "groups": ToJson::to_json(same) },
    "shared_phones": {
      "count": shared.length(),
      "groups": ToJson::to_json(phones),
    },
    "former": ToJson::to_json(former),
    "hub": hub,
    "zones": counts_json(batch.zones()),
    "cities": counts_json(
      cities[:cities.length().min(12)]
      .iter()
      .map(pair => (pair.0.full_name(), pair.1))
      .collect(),
    ),
    "points": points_json(batch),
  }
  result.stringify()
}

///|
/// The batch that `report` read last, as a CSV table.
#export_name("csv")
pub fn csv() -> String {
  match last_batch.val {
    Some(batch) => batch.to_csv()
    None => ""
  }
}

///|
/// Longitude and latitude of every county the data has a point for, as a
/// flat JSON array. Drawn as dots they give the outline of the country.
#export_name("outline")
pub fn outline() -> String {
  let flat : Array[Double] = []
  for province in @cnaddr.provinces() {
    for below in province.children() {
      let counties = if below.level is City {
        below.children()
      } else {
        [below]
      }
      for county in counties {
        if county is { longitude: Some(lng), latitude: Some(lat), .. } {
          flat.push(lng)
          flat.push(lat)
        }
      }
    }
  }
  ToJson::to_json(flat).stringify()
}
