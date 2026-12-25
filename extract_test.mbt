///|
/// Province, city and county names plus the adcode, for compact snapshots.
fn summary(address : @cnaddr.Address) -> String {
  let name = (r : @cnaddr.Region?) => r.map(x => x.name).unwrap_or("-")
  let adcode = address.adcode().unwrap_or("-")
  "\{name(address.province)}/\{name(address.city)}/\{name(address.county)} \{adcode}"
}

///|
test "extract reproduces the cpca transform_text_with_addrs cases" {
  json_inspect(
    @cnaddr.extract(
      "你家在吉林省朝阳区，而我家在北京市朝阳区，太远了",
    ).map(summary),
    content=[
      "吉林省/长春市/朝阳区 220104", "北京市/市辖区/朝阳区 110105",
    ],
  )
  json_inspect(
    @cnaddr.extract("吉林省北京市鼓楼区", hints={
      "鼓楼区": "320106",
    }).map(summary),
    content=[
      "吉林省/-/- 220000", "北京市/-/- 110000", "江苏省/南京市/鼓楼区 320106",
    ],
  )
  json_inspect(@cnaddr.extract("天津市").map(summary), content=[
    "天津市/-/- 120000",
  ])
  json_inspect(
    @cnaddr.extract(
      "分店位于徐汇区虹漕路461号58号楼5楼和泉州市洛江区万安塘西工业区以及南京鼓楼区",
    ).map(summary),
    content=[
      "上海市/市辖区/徐汇区 310104", "福建省/泉州市/洛江区 350504",
      "江苏省/南京市/鼓楼区 320106",
    ],
  )
}

///|
test "extract returns nothing for text without region names" {
  assert_true(@cnaddr.extract("今天天气不错").is_empty())
  assert_true(@cnaddr.extract("").is_empty())
}

///|
test "extract reports positions as UTF-16 offsets into the input" {
  let text = "😀你家在吉林省朝阳区"
  let found = @cnaddr.extract(text)
  let spans = found[0].mentions.map(m => text[m.start:m.end].to_owned())
  json_inspect(spans, content=["吉林省", "朝阳区"])
}
