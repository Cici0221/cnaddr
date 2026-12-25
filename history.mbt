///|
/// A retired name and code, and what covers its area today.
priv struct Retired {
  former : FormerName
  /// The region in force to report for it.
  target : Region
  /// When the area was divided, the regions that share it; `target` is then
  /// the city above them.
  parts : Array[Region]
}

///|
/// Every retired record that can be placed, in the order of the data file.
let retired_records : Array[Retired] = {
  let out : Array[Retired] = []
  for line in history_table.split("\n") {
    guard Array::from_iter(line.split(","))
      is [code, name, from, until, target, others] else {
      continue
    }
    guard lookup(target) is Some(region) else { continue }
    let years = Some((@string.parse_int(from), @string.parse_int(until))) catch {
      _ => None
    }
    guard years is Some((from, until)) else { continue }
    out.push({
      former: { name: name.to_owned(), adcode: code.to_owned(), from, until, },
      target: region,
      parts: others.split(";").filter_map(part => lookup(part)).collect(),
    })
  }
  out
}

///|
/// Whether the retired name can stand for a place in an address.
///
/// A divided region is reported as the region directly above its parts: the
/// city for 邯郸县, the municipality for 渝北区. When the parts ended up in
/// different cities, only the province is above them all, and reading the
/// name as that province would say nothing useful, so the name is not
/// matched. Its code still resolves through `successors`.
fn Retired::names_a_place(self : Retired) -> Bool {
  self.parts.all(part => {
    part.parent().map(p => p.adcode) == Some(self.target.adcode)
  })
}

///|
/// Every retired name and code on record, in the order of the data file.
///
/// ```mbt check
/// test {
///   let all = @cnaddr.former_records()
///   inspect(all.length(), content="3539")
///   assert_true(all.all(f => !@cnaddr.successors(f.adcode).is_empty()))
/// }
/// ```
pub fn former_records() -> Array[FormerName] {
  retired_records.map(record => record.former)
}

///|
/// Positions in `retired_records` by retired code. A code can have had
/// several names, so there may be more than one.
let retired_by_code : Map[String, Array[Int32]] = {
  let out : Map[String, Array[Int32]] = Map([])
  for i, record in retired_records {
    out.get_or_init(record.former.adcode, () => []).push(i)
  }
  out
}

///|
/// The regions in force that cover the area a code stands for.
///
/// For a code in force this is the region itself. For a retired code, such
/// as the first six digits of an older identity card number, it is what the
/// area belongs to today: one region when it was renamed or merged, several
/// when it was divided. Unknown codes give an empty array.
///
/// ```mbt check
/// test {
///   // 开县 became 开州区 in 2016.
///   json_inspect(@cnaddr.successors("500234").map(r => r.full_name()), content=[
///     "重庆市开州区",
///   ])
///   // 邯郸县 was divided between two districts of 邯郸市.
///   json_inspect(@cnaddr.successors("130421").map(r => r.name), content=[
///     "邯山区", "丛台区",
///   ])
/// }
/// ```
pub fn successors(adcode : StringView) -> Array[Region] {
  guard normalize_adcode(adcode) is Some(code) else { return [] }
  if lookup(code) is Some(region) {
    return [region]
  }
  let found : Array[Region] = []
  for i in retired_by_code.get_or_default(code, []) {
    let record = retired_records[i]
    let regions = if record.parts.is_empty() {
      [record.target]
    } else {
      record.parts
    }
    for region in regions {
      if !found.any(r => r.adcode == region.adcode) {
        found.push(region)
      }
    }
  }
  found
}

///|
/// The retired names and codes whose whole area is part of this region
/// today, oldest first: its own earlier names, and regions merged into it,
/// as 闸北区 was into 静安区. Divided regions are not listed.
///
/// ```mbt check
/// test {
///   guard @cnaddr.lookup("350112") is Some(changle) else {
///     fail("350112 should exist")
///   }
///   json_inspect(changle.former_names().map(f => (f.name, f.from, f.until)), content=[
///     ["长乐县", 1981, 1983],
///     ["长乐县", 1983, 1994],
///     ["长乐市", 1994, 2017],
///   ])
/// }
/// ```
pub fn Region::former_names(self : Region) -> Array[FormerName] {
  let found = retired_records.filter_map(record => {
    if record.target.adcode == self.adcode && record.parts.is_empty() {
      Some(record.former)
    } else {
      None
    }
  })
  found.sort_by_key(f => (f.from, f.until))
  found
}

///|
/// The one region in force to report for this retired name.
///
/// Unlike `resolve_code`, this tells apart the different names a reused
/// code had: 132201 was 邢台市 until 1983 and 南宫市 from 1986.
///
/// ```mbt check
/// test {
///   let today = (name : String) => {
///     @cnaddr.former_records()
///     .filter(f => f.adcode == "132201" && f.name == name)
///     .map(f => f.today().map(r => r.name).unwrap_or("-"))
///   }
///   json_inspect(today("邢台市"), content=["邢台市"])
///   json_inspect(today("南宫市"), content=["南宫市"])
/// }
/// ```
pub fn FormerName::today(self : FormerName) -> Region? {
  retired_by_code
  .get_or_default(self.adcode, [])
  .map(i => retired_records[i])
  .search_by(record => record.former == self)
  .map(i => retired_records[retired_by_code[self.adcode][i]].target)
}

///|
/// The one region in force to report for a code.
///
/// For a code in force this is the region itself. For a retired code it is
/// what took its place; when the area was divided, it is the region directly
/// above all the parts, and `successors` lists the parts. When a code was
/// reused over the years, its most recent meaning is taken.
///
/// ```mbt check
/// test {
///   let name = (code : String) => {
///     @cnaddr.resolve_code(code).map(r => r.full_name()).unwrap_or("-")
///   }
///   inspect(name("310108"), content="上海市静安区") // 闸北区, merged in 2015
///   inspect(name("130421"), content="河北省邯郸市") // 邯郸县, divided in 2016
///   inspect(name("320106"), content="江苏省南京市鼓楼区")
///   inspect(name("999999"), content="-")
/// }
/// ```
pub fn resolve_code(adcode : StringView) -> Region? {
  guard normalize_adcode(adcode) is Some(code) else { return None }
  if lookup(code) is Some(region) {
    return Some(region)
  }
  let records = retired_by_code
    .get_or_default(code, [])
    .map(i => retired_records[i])
  records.sort_by_key(record => -record.former.until)
  records.get(0).map(record => record.target)
}
