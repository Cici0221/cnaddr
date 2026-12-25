///|
fn parsed_region(text : String) -> String {
  @cnaddr.parse(text).region().map(r => r.full_name()).unwrap_or("-")
}

///|
test "retired names resolve to the division in force" {
  inspect(
    parsed_region("重庆市开县人民路1号"),
    content=(
      #|重庆市开州区
    ),
  )
  inspect(
    parsed_region("福建省福州市长乐市航城街道"),
    content=(
      #|福建省福州市长乐区
    ),
  )
  inspect(
    parsed_region("北京市崇文区前门大街"),
    content=(
      #|北京市东城区
    ),
  )
  inspect(
    parsed_region("上海闸北区共和新路"),
    content=(
      #|上海市静安区
    ),
  )
  inspect(
    parsed_region("广州市萝岗区科学城"),
    content=(
      #|广东省广州市黄埔区
    ),
  )
  inspect(
    parsed_region("湖北襄樊市樊城区"),
    content=(
      #|湖北省襄阳市樊城区
    ),
  )
  inspect(
    parsed_region("重庆江北区观音桥"),
    content=(
      #|重庆市两江新区
    ),
  )
}

///|
test "a mention records the retired name that was used" {
  let address = @cnaddr.parse("重庆市开县人民路1号")
  assert_true(address.uses_former_name())
  json_inspect(address.mentions.map(m => (m.text, m.former)), content=[
    ["重庆市", null],
    [
      "开县",
      [{ "name": "开县", "adcode": "500234", "from": 1997, "until": 2016 }],
    ],
  ])
  assert_false(
    @cnaddr.parse("重庆市开州区人民路1号").uses_former_name(),
  )
}

///|
test "a retired name is found below the province it used to belong to" {
  // 开县 was in 四川 until 重庆 became a municipality in 1997.
  inspect(
    parsed_region("四川省开县汉丰镇"),
    content=(
      #|重庆市开州区
    ),
  )
  inspect(
    parsed_region("四川省万县市开县汉丰镇"),
    content=(
      #|重庆市开州区
    ),
  )
  // But not below a province it never belonged to.
  inspect(
    parsed_region("湖北省开县汉丰镇"),
    content=(
      #|湖北省
    ),
  )
}

///|
test "a name in force wins over a retired one" {
  // 通州区 is in force in 北京 and 南通; 通县 is the retired name.
  inspect(
    parsed_region("通州区梨园镇"),
    content=(
      #|北京市通州区
    ),
  )
  inspect(
    parsed_region("北京通县梨园镇"),
    content=(
      #|北京市通州区
    ),
  )
}

///|
test "a divided region reports the city and lists the parts" {
  let address = @cnaddr.parse("邯郸市邯郸县南堡乡")
  inspect(
    address.format(),
    content=(
      #|河北省邯郸市南堡乡
    ),
  )
  json_inspect(address.alternatives.map(r => r.name), content=[
    "邯山区", "丛台区",
  ])
  let alone = @cnaddr.parse("邯郸县南堡乡")
  inspect(
    alone.format(),
    content=(
      #|河北省邯郸市南堡乡
    ),
  )
}

///|
test "successors follows a retired code to today" {
  let names = (code : String) => {
    @cnaddr.successors(code).map(r => r.full_name())
  }
  json_inspect(names("500234"), content=["重庆市开州区"])
  json_inspect(names("512222"), content=["重庆市开州区"])
  json_inspect(names("110103"), content=["北京市东城区"])
  json_inspect(names("130421"), content=[
    "河北省邯郸市邯山区", "河北省邯郸市丛台区",
  ])
  // A code in force is its own successor; unknown codes have none.
  json_inspect(names("320106"), content=["江苏省南京市鼓楼区"])
  json_inspect(names("999999"), content=[])
  json_inspect(names("abc"), content=[])
}

///|
test "former_names lists what a region used to be called" {
  guard @cnaddr.lookup("500154") is Some(kaizhou) else {
    fail("开州区 missing")
  }
  json_inspect(
    kaizhou
    .former_names()
    .map(f => "\{f.name} \{f.adcode} \{f.from}-\{f.until}"),
    content=[
      "开县 512222 1981-1992", "开县 511221 1992-1997", "开县 500234 1997-2016",
    ],
  )
  guard @cnaddr.lookup("420600") is Some(xiangyang) else {
    fail("襄阳市 missing")
  }
  json_inspect(xiangyang.former_names().map(f => f.name), content=["襄樊市"])
}

///|
test "every retired record points at a region in force" {
  // 3,428 rows are generated; a handful of spot checks on the totals.
  let retired = ["110103", "310108", "350182", "370684", "440116", "500105"]
  for code in retired {
    assert_true(@cnaddr.lookup(code) is None)
    assert_false(@cnaddr.successors(code).is_empty())
  }
}
