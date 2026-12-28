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
