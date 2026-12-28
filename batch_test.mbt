///|
let orders : Array[String] = [
  "浙江省杭州市西湖区文三路1号", "杭州西湖区文三路 1 号", "浙江省杭州市西湖区文三路1号",
  "重庆市开县人民路1号", "重庆开州区人民路1号", "朝阳区建国路89号",
  "广东省深圳市", "上海市徐汇区", "放门口谢谢", "", "  ", "新疆喀什地区疏勒县泰山路7号",
]

///|
test "blank lines are skipped and keep their numbers" {
  let batch = @cnaddr.Batch::read(orders)
  inspect(batch.entries.length(), content="10")
  json_inspect(batch.entries.map(entry => entry.line), content=[
    1, 2, 3, 4, 5, 6, 7, 8, 9, 12,
  ])
  inspect(@cnaddr.Batch::read([]).entries.length(), content="0")
}

///|
test "each kind of issue is found" {
  let batch = @cnaddr.Batch::read(orders)
  let lines = (issue : @cnaddr.Issue) => {
    batch.with_issue(issue).map(entry => entry.line)
  }
  json_inspect(lines(Unrecognized), content=[9])
  json_inspect(lines(Ambiguous), content=[6])
  json_inspect(lines(FormerName), content=[4])
  json_inspect(lines(NoCounty), content=[7])
  json_inspect(lines(NoDetail), content=[7, 8])
  inspect(batch.clean().length(), content="5")
  inspect(batch.count(FormerName), content="1")
}

///|
test "one place written in different ways" {
  let batch = @cnaddr.Batch::read(orders)
  json_inspect(
    batch.same_place().map(group => group.map(entry => entry.line)),
    content=[[1, 2, 3], [4, 5]],
  )
  // The third line repeats the first character for character.
  inspect(batch.repeats(), content="1")
  // Lines that are all the same are repeats, not different spellings.
  let same = @cnaddr.Batch::read([
    "杭州市西湖区文三路1号", "杭州市西湖区文三路1号",
  ])
  inspect(same.same_place().length(), content="0")
  inspect(same.repeats(), content="1")
  // Vague addresses are not compared: two orders to 深圳 are not one place.
  let vague = @cnaddr.Batch::read([
    "广东省深圳市", "深圳市", "上海市徐汇区", "徐汇区",
  ])
  inspect(vague.same_place().length(), content="0")
}

///|
test "counts by region and by zone" {
  let batch = @cnaddr.Batch::read(orders)
  let names = (level : @cnaddr.Level) => {
    batch.tally(level).map(pair => "\{pair.0.name}\{pair.1}")
  }
  json_inspect(names(Province), content=[
    "浙江省3", "重庆市2", "北京市1", "广东省1", "上海市1", "新疆维吾尔自治区1",
  ])
  json_inspect(names(City), content=[
    "杭州市3", "重庆市2", "北京市1", "深圳市1", "上海市1", "喀什地区1",
  ])
  json_inspect(names(County), content=[
    "西湖区3", "开州区2", "朝阳区1", "徐汇区1", "疏勒县1",
  ])
  json_inspect(batch.zones().map(pair => "\{pair.0}\{pair.1}"), content=[
    "华东4", "西南2", "华北1", "华南1", "西北1",
  ])
  guard @cnaddr.lookup("65") is Some(xinjiang) else { fail("no region") }
  inspect(xinjiang.zone(), content="西北")
  guard @cnaddr.lookup("810000") is Some(hongkong) else { fail("no region") }
  inspect(hongkong.zone(), content="港澳台")
}

///|
test "the retired names in use" {
  let batch = @cnaddr.Batch::read([
    "重庆市开县人民路1号", "四川省万县市天城区", "杭州市西湖区",
    "重庆开县开县汉丰镇",
  ])
  json_inspect(
    batch.former_names().map(pair => "\{pair.0.name}\{pair.0.until}x\{pair.1}"),
    content=["开县2016x2", "万县市1997x1", "天城区1997x1"],
  )
  inspect(
    @cnaddr.Batch::read(["杭州市西湖区"]).former_names().length(),
    content="0",
  )
}

///|
test "where one warehouse would stand" {
  let batch = @cnaddr.Batch::read(orders)
  guard batch.hub() is Some(hub) else { fail("no hub") }
  inspect(
    hub.city.name,
    content=(
      #|杭州市
    ),
  )
  inspect(
    hub.placed,
    content=(
      #|9
    ),
  )
  inspect(hub.farthest.line, content="12")
  assert_true(hub.farthest_km > 3000.0 && hub.farthest_km < 5000.0)
  assert_true(hub.mean_km > 0.0 && hub.mean_km < hub.farthest_km)
  inspect(
    @cnaddr.Batch::read(["放门口谢谢"]).hub() is None,
    content="true",
  )
}

///|
test "distances between regions" {
  guard @cnaddr.lookup("110000") is Some(beijing) else { fail("no region") }
  guard @cnaddr.lookup("310000") is Some(shanghai) else { fail("no region") }
  let km = beijing.distance_to(shanghai).unwrap_or(0.0)
  // About 1070 km in a straight line.
  assert_true(km > 1000.0 && km < 1150.0)
  inspect(beijing.distance_to(beijing).unwrap_or(-1.0), content="0")
  assert_eq(beijing.distance_to(shanghai), shanghai.distance_to(beijing))
  // 两江新区 has no point of its own, so no distance is claimed for it.
  guard @cnaddr.lookup("500157") is Some(liangjiang) else { fail("no region") }
  inspect(liangjiang.location() is None, content="true")
  inspect(liangjiang.distance_to(beijing) is None, content="true")
}

///|
test "delivery details share phones" {
  let batch = @cnaddr.Batch::read(
    [
      "张三 13800138000 浙江省杭州市西湖区文三路1号", "李四 13800138000 浙江省杭州市西湖区文三路1号",
      "张三 13800138000 上海市徐汇区虹漕路461号", "王五 13900139000 北京市海淀区中关村大街1号",
      "王五 13900139000 北京海淀区中关村大街1号",
    ],
    contacts=true,
  )
  let shared = batch.shared_phones()
  inspect(shared.length(), content="1")
  inspect(shared[0].0, content="13800138000")
  json_inspect(shared[0].1.map(entry => entry.line), content=[1, 2, 3])
  // Without `contacts` no phone numbers are read.
  inspect(@cnaddr.Batch::read(orders).shared_phones().length(), content="0")
}

///|
test "the batch as a table" {
  let batch = @cnaddr.Batch::read(
    [
      "张三 13800138000 徐汇区虹漕路461号58号楼5楼", "他说\"放门口\",谢谢",
    ],
    contacts=true,
  )
  inspect(
    batch.to_csv(),
    content=(
      #|行号,原文,姓名,电话,邮编,省,市,区县,乡镇街道,区划代码,详细地址,道路,门牌号,小区或楼宇,楼栋,单元,楼层,房间,问题
      #|1,张三 13800138000 徐汇区虹漕路461号58号楼5楼,张三,13800138000,,上海市,,徐汇区,,310104,虹漕路461号58号楼5楼,虹漕路,461号,,58号楼,,5楼,,
      #|2,"他说""放门口"",谢谢",,,,,,,,,"他说""放门口""谢谢",,,,,,,,未识别 缺姓名 缺电话
      #|
    ),
  )
}

///|
test "a city said again is not an old county of the same name" {
  let address = @cnaddr.parse(
    "广东省惠州市龙华镇沙迳惠州市骏力创展实业有限公司",
  )
  inspect(
    address.format(),
    content=(
      #|广东省惠州市龙华镇沙迳惠州市骏力创展实业有限公司
    ),
  )
  inspect(address.uses_former_name(), content="false")
  let twice = @cnaddr.parse("惠州市惠州市惠城区文昌一路7号")
  inspect(twice.format(), content="广东省惠州市惠城区文昌一路7号")
  inspect(twice.uses_former_name(), content="false")
  // A name that really is retired still counts when it is said twice.
  inspect(
    @cnaddr.parse("重庆市开县开县人民路1号").uses_former_name(),
    content="true",
  )
}
