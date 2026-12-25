///|
fn parsed(text : String) -> String {
  let address = @towns.parse(text)
  let region = address.region().map(r => r.full_name()).unwrap_or("-")
  "\{region} | \{address.detail}"
}

///|
test "a town is recognized after its county" {
  inspect(
    parsed("北京市海淀区中关村街道丹棱街5号"),
    content=(
      #|北京市海淀区中关村街道 | 丹棱街5号
    ),
  )
  inspect(
    parsed("江苏省苏州市昆山市花桥镇光明路777号"),
    content=(
      #|江苏省苏州市昆山市花桥镇 | 光明路777号
    ),
  )
  inspect(
    parsed("昆山花桥镇光明路777号"),
    content=(
      #|江苏省苏州市昆山市花桥镇 | 光明路777号
    ),
  )
  inspect(
    parsed("安徽和县历阳镇陋室东街"),
    content=(
      #|安徽省马鞍山市和县历阳镇 | 陋室东街
    ),
  )
}

///|
test "the result carries the nine-digit code and every level" {
  let address = @towns.parse("广东省深圳市南山区粤海街道科技园")
  inspect(
    address.adcode().unwrap_or("-"),
    content=(
      #|440305007
    ),
  )
  let name = (r : @cnaddr.Region?) => r.map(x => x.name).unwrap_or("-")
  json_inspect(
    [
      name(address.province),
      name(address.city),
      name(address.county),
      name(address.town),
    ],
    content=["广东省", "深圳市", "南山区", "粤海街道"],
  )
  guard address.town is Some(town) else { fail("no town") }
  json_inspect(town.path().map(r => r.adcode), content=[
    "440000", "440300", "440305", "440305007",
  ])
}

///|
test "a town name shared within a city needs its county" {
  // 城关镇 exists in dozens of counties.
  inspect(
    parsed("河南省城关镇人民路"),
    content=(
      #|河南省 | 城关镇人民路
    ),
  )
  inspect(
    parsed("河南省新乡市城关镇人民路"),
    content=(
      #|河南省新乡市 | 城关镇人民路
    ),
  )
  inspect(
    parsed("河南省新乡市获嘉县城关镇人民路"),
    content=(
      #|河南省新乡市获嘉县城关镇 | 人民路
    ),
  )
  inspect(
    parsed("城关镇人民路"),
    content=(
      #|- | 城关镇人民路
    ),
  )
}

///|
test "a town name unique within the city is found without the county" {
  inspect(
    parsed("苏州市花桥镇光明路"),
    content=(
      #|江苏省苏州市昆山市花桥镇 | 光明路
    ),
  )
  inspect(
    parsed("北京市中关村街道丹棱街"),
    content=(
      #|北京市海淀区中关村街道 | 丹棱街
    ),
  )
}

///|
test "cities without districts have towns directly below them" {
  inspect(
    parsed("广东省东莞市长安镇振安路"),
    content=(
      #|广东省东莞市长安镇 | 振安路
    ),
  )
  inspect(
    parsed("东莞虎门镇"),
    content=(
      #|广东省东莞市虎门镇 | 
    ),
  )
  guard @cnaddr.lookup("4419") is Some(dongguan) else {
    fail("东莞市 missing")
  }
  inspect(
    @towns.towns_of(dongguan).length(),
    content=(
      #|32
    ),
  )
}

///|
test "a town may follow after a short gap, and not from another address" {
  inspect(
    parsed("南京市鼓楼区（原下关区）宝塔桥街道"),
    content=(
      #|江苏省南京市鼓楼区宝塔桥街道 | （原下关区）
    ),
  )
  inspect(
    parsed(
      "上海市浦东新区某某路100号，另一处在北京市海淀区中关村街道",
    ),
    content=(
      #|上海市浦东新区 | 某某路100号，另一处在北京市海淀区中关村街道
    ),
  )
}

///|
test "extract finds towns too" {
  let found = @towns.extract(
    "从杭州市西湖区转塘街道寄到成都市武侯区桂溪街道",
  )
  json_inspect(found.map(a => a.format()), content=[
    "浙江省杭州市西湖区转塘街道", "四川省成都市武侯区桂溪街道",
  ])
}

///|
test "lookup and towns_of" {
  guard @towns.lookup("110101001") is Some(town) else {
    fail("110101001 missing")
  }
  inspect(
    town.full_name(),
    content=(
      #|北京市东城区东华门街道
    ),
  )
  assert_true(@towns.lookup("110101") is Some({ name: "东城区", .. }))
  assert_true(@towns.lookup("110101999") is None)
  guard @cnaddr.lookup("110101") is Some(dongcheng) else {
    fail("东城区 missing")
  }
  json_inspect(@towns.towns_of(dongcheng).map(r => r.name)[0:3].to_owned(), content=[
    "东华门街道", "景山街道", "交道口街道",
  ])
}

///|
test "the standard gazetteer is unaffected by this package" {
  let address = @cnaddr.parse("北京市海淀区中关村街道丹棱街5号")
  assert_true(address.town is None)
  inspect(
    address.detail,
    content=(
      #|中关村街道丹棱街5号
    ),
  )
  inspect(
    address.adcode().unwrap_or("-"),
    content=(
      #|110108
    ),
  )
}

///|
test "the town tells which of several same-named districts is meant" {
  // 桥西区 exists in 石家庄, 邢台 and 张家口; 明德南街街道 is in 张家口.
  inspect(
    parsed("桥西区明德南街街道人民路1号"),
    content=(
      #|河北省张家口市桥西区明德南街街道 | 人民路1号
    ),
  )
  let address = @towns.parse("桥西区明德南街街道人民路1号")
  json_inspect(address.alternatives.map(r => r.full_name()), content=[])
  // Without a town to go by, the default applies.
  inspect(
    parsed("桥西区人民路1号"),
    content=(
      #|河北省石家庄市桥西区 | 人民路1号
    ),
  )
}
