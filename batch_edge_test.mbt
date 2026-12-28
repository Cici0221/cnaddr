///|
/// The line numbers of each group of `same_place`.
fn groups_of(lines : Array[String], contacts~ : Bool = false) -> String {
  let batch = @cnaddr.Batch::read(lines, contacts~)
  let groups = batch.same_place().map(group => group.map(entry => entry.line))
  ToJson::to_json(groups).stringify()
}

///|
test "punctuation between numbers keeps addresses apart" {
  inspect(
    groups_of([
      "杭州市西湖区文三路1-2号", "杭州市西湖区文三路12号",
    ]),
    content="[]",
  )
  inspect(
    groups_of([
      "上海市徐汇区虹漕路461号1-101", "上海市徐汇区虹漕路461号11-01",
    ]),
    content="[]",
  )
  inspect(
    groups_of([
      "杭州市西湖区文三路1号3.5楼", "杭州市西湖区文三路1号35楼",
    ]),
    content="[]",
  )
  // Spaces and full-width forms still make no difference.
  inspect(
    groups_of([
      "杭州市西湖区文三路 1 号 A座", "杭州西湖区文三路１号Ａ座",
    ]),
    content="[[1,2]]",
  )
  inspect(
    groups_of([
      "杭州市西湖区文三路1—2号", "杭州西湖区文三路1-2号",
    ]),
    content="[[1,2]]",
  )
}

///|
test "what cannot be compared is left out" {
  // A building written before the region names is not in the detail.
  inspect(
    groups_of([
      "3号楼 杭州市西湖区文三路", "5号楼 杭州市西湖区文三路",
    ]),
    content="[]",
  )
  // A label before the address does no harm.
  inspect(
    groups_of([
      "总部：杭州市西湖区文三路1号", "浙江杭州西湖区文三路1号",
    ]),
    content="[[1,2]]",
  )
  // 鼓楼区 alone could be in several cities.
  inspect(
    groups_of(["鼓楼区中山路1号", "南京市鼓楼区中山路1号"]),
    content="[]",
  )
}

///|
test "the same address beside different names is no different spelling" {
  inspect(
    groups_of(
      [
        "张三 13800138000 杭州市西湖区文三路1号", "李四 13900139000 杭州市西湖区文三路1号",
      ],
      contacts=true,
    ),
    content="[]",
  )
  inspect(
    groups_of(
      [
        "张三 13800138000 杭州市西湖区文三路1号", "李四 13900139000 浙江杭州西湖区文三路1号",
      ],
      contacts=true,
    ),
    content="[[1,2]]",
  )
}

///|
test "cities without counties are complete addresses" {
  let batch = @cnaddr.Batch::read([
    "广东省东莞市长安镇振安路1号", "东莞长安镇振安路 1 号",
    "广东省深圳市科技路1号",
  ])
  json_inspect(batch.with_issue(NoCounty).map(entry => entry.line), content=[3])
  inspect(batch.same_place().length(), content="1")
}

///|
test "cities straight under a province can hold the warehouse" {
  let lines : Array[String] = []
  for i in 1..<=20 {
    lines.push("湖北省仙桃市仙桃大道\{i}号")
  }
  lines.push("乌鲁木齐市天山区解放路1号")
  let batch = @cnaddr.Batch::read(lines)
  guard batch.hub() is Some(hub) else { fail("no hub") }
  inspect(hub.city.name, content="仙桃市")
  inspect(batch.tally(City)[0].0.name, content="仙桃市")
  // 香港 is a city in the count by city.
  let hongkong = @cnaddr.Batch::read([
    "香港特别行政区中西区皇后大道中1号",
  ])
  inspect(hongkong.tally(City).length(), content="1")
  inspect(hongkong.hub() is Some(_), content="true")
}

///|
test "an address that names only a province is not placed" {
  let batch = @cnaddr.Batch::read(["杭州市西湖区文三路1号", "新疆"])
  guard batch.hub() is Some(hub) else { fail("no hub") }
  inspect(hub.placed, content="1")
  // Only 西湖区 is left, a few kilometres from the point of 杭州市.
  assert_true(hub.farthest_km < 20.0)
}

///|
/// The phones `shared_phones` reports, each with its line numbers.
fn shared_of(lines : Array[String]) -> String {
  let batch = @cnaddr.Batch::read(lines, contacts=true)
  let found = batch
    .shared_phones()
    .map(pair => (pair.0, pair.1.map(entry => entry.line)))
  ToJson::to_json(found).stringify()
}

///|
test "phones shared between places and names" {
  // Two cities, though neither line names a county.
  inspect(
    shared_of([
      "张三 13800138000 深圳市科技路1号", "张三 13800138000 哈尔滨市中央大街8号",
    ]),
    content="[[\"13800138000\",[1,2]]]",
  )
  // A missing name is not a different name.
  inspect(
    shared_of([
      "张三 13800138000 杭州市西湖区文三路1号", "13800138000 杭州市西湖区文三路1号",
    ]),
    content="[]",
  )
  inspect(
    shared_of([
      "张三 13800138000 杭州市西湖区文三路1号", "李四 13800138000 杭州市西湖区文三路1号",
    ]),
    content="[[\"13800138000\",[1,2]]]",
  )
  // The same number twice on one line is one entry.
  inspect(
    shared_of(["张三 13800138000 13800138000 杭州市西湖区文三路1号"]),
    content="[]",
  )
}

///|
test "one phone on very many lines is read in one pass" {
  let lines : Array[String] = []
  for i in 1..<=30000 {
    lines.push("13800138000 杭州市西湖区文三路\{i}号")
  }
  let batch = @cnaddr.Batch::read(lines, contacts=true)
  inspect(batch.shared_phones()[0].1.length(), content="30000")
}

///|
test "a table cell cannot be run as a formula" {
  let batch = @cnaddr.Batch::read([
    "杭州市西湖区=HYPERLINK(\"http://x\",\"a\")", "@SUM(1)", "杭州市西湖区文三路1号-1楼",
  ])
  let rows = batch.to_csv().split("\n").map(row => row.to_owned()).collect()
  assert_true(rows[1].contains(",\"'=HYPERLINK("))
  assert_true(rows[2].has_prefix("2,'@SUM(1),"))
  // A detail that is plain text stays as it is.
  assert_true(rows[3].contains(",文三路1号-1楼,"))
  inspect(
    @cnaddr.Batch::read(["杭州市西湖区-1楼"])
    .to_csv()
    .contains(",'-1楼,"),
    content="true",
  )
}

///|
test "invisible characters are not part of a line" {
  let batch = @cnaddr.Batch::read([
    "\u{feff}杭州市西湖区文三路1号", "\u{200b}", "杭州市西湖区文三路1号",
  ])
  inspect(batch.entries.length(), content="2")
  inspect(batch.repeats(), content="1")
  inspect(batch.same_place().length(), content="0")
  inspect(batch.count(Unrecognized), content="0")
}

///|
test "names after a repeated prefecture are still read" {
  let region = (text : String) => @cnaddr.parse(text).format()
  inspect(
    region(
      "大理白族自治州某某大理白族自治州大理市人民路1号",
    ),
    content=(
      #|云南省大理白族自治州大理市某某大理白族自治州人民路1号
    ),
  )
  inspect(
    region("黄山市某某黄山市歙县人民路1号"),
    content=(
      #|安徽省黄山市歙县某某黄山市人民路1号
    ),
  )
  inspect(
    region("吉林省吉林市船营区人民路1号"),
    content=(
      #|吉林省吉林市船营区人民路1号
    ),
  )
  inspect(
    region("承德市承德县人民路1号"),
    content=(
      #|河北省承德市承德县人民路1号
    ),
  )
  inspect(
    region("重庆市重庆市渝中区人民路1号"),
    content=(
      #|重庆市渝中区人民路1号
    ),
  )
}

///|
test "every kind of issue has a label" {
  json_inspect(@cnaddr.Issue::all().map(issue => issue.label()), content=[
    "未识别", "有歧义", "旧地名", "缺区县", "缺详细地址", "缺姓名",
    "缺电话", "电话可疑", "有没用上的数字",
  ])
}
