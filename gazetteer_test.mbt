///|
test "places are validated when they are added" {
  let add = (place : @cnaddr.Place) => {
    try @cnaddr.Gazetteer::standard().with_places([place]) catch {
      error => Some(error)
    } noraise {
      _ => None
    }
  }
  debug_inspect(
    add({ adcode: "320106001", name: "宁海路街道", }),
    content=(
      #|None
    ),
  )
  debug_inspect(
    add({ adcode: "32010600", name: "宁海路街道", }),
    content=(
      #|Some(MalformedCode(adcode="32010600"))
    ),
  )
  debug_inspect(
    add({ adcode: "32010600x", name: "宁海路街道", }),
    content=(
      #|Some(MalformedCode(adcode="32010600x"))
    ),
  )
  debug_inspect(
    add({ adcode: "999999001", name: "不存在", }),
    content=(
      #|Some(UnknownParent(adcode="999999001"))
    ),
  )
  debug_inspect(
    add({ adcode: "320106001", name: "", }),
    content=(
      #|Some(EmptyName(adcode="320106001"))
    ),
  )
}

///|
test "adding places returns a new gazetteer and leaves the old one alone" {
  let standard = @cnaddr.Gazetteer::standard()
  let extended = standard.with_places([
    { adcode: "320106001", name: "宁海路街道", },
    { adcode: "320106002", name: "华侨路街道", },
  ])
  guard @cnaddr.lookup("320106") is Some(gulou) else {
    fail("鼓楼区 missing")
  }
  inspect(
    standard.places_in(gulou).length(),
    content=(
      #|0
    ),
  )
  json_inspect(extended.places_in(gulou).map(r => r.name), content=[
    "宁海路街道", "华侨路街道",
  ])
  assert_true(standard.lookup("320106001") is None)
  assert_true(extended.lookup("320106001") is Some({ level: Town, .. }))
  assert_true(extended.lookup("320106") is Some({ name: "鼓楼区", .. }))
  // Adding to an extended gazetteer keeps what it already had.
  let more = extended.with_places([
    { adcode: "320106003", name: "湖南路街道", },
  ])
  inspect(
    more.places_in(gulou).length(),
    content=(
      #|3
    ),
  )
}

///|
test "an added place only counts below the region it lies in" {
  let gazetteer = @cnaddr.Gazetteer::standard().with_places([
    { adcode: "320106001", name: "宁海路街道", },
  ])
  let region = (text : String) => {
    @cnaddr.parse(text, gazetteer~)
    .region()
    .map(r => r.full_name())
    .unwrap_or("-")
  }
  inspect(
    region("南京市鼓楼区宁海路街道西康路"),
    content=(
      #|江苏省南京市鼓楼区宁海路街道
    ),
  )
  inspect(
    region("宁海路街道西康路"),
    content=(
      #|-
    ),
  )
  inspect(
    region("福州市鼓楼区宁海路街道"),
    content=(
      #|福建省福州市鼓楼区
    ),
  )
}

///|
test "a hint can name a place by its nine-digit code" {
  let gazetteer = @cnaddr.Gazetteer::standard().with_places([
    { adcode: "320106901", name: "创业园", },
    { adcode: "320102901", name: "创业园", },
  ])
  let town = (hints : Map[String, String]) => {
    @cnaddr.parse("南京市创业园8号楼", gazetteer~, hints~)
    .adcode()
    .unwrap_or("-")
  }
  // Two places in the city share the name, so neither is taken by default.
  inspect(
    town(Map([])),
    content=(
      #|320100
    ),
  )
  inspect(
    town({ "创业园": "320102901" }),
    content=(
      #|320102901
    ),
  )
  inspect(
    town({ "创业园": "320106901" }),
    content=(
      #|320106901
    ),
  )
}
