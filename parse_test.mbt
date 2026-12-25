///|
/// One row of expectations, in the column order of the cpca test suite:
/// province, city, county, detail, adcode.
fn row(address : @cnaddr.Address) -> Array[String] {
  let name = (r : @cnaddr.Region?) => r.map(x => x.name).unwrap_or("-")
  [
    name(address.province),
    name(address.city),
    name(address.county),
    address.detail,
    address.adcode().unwrap_or("-"),
  ]
}

///|
test "parse reproduces the cpca transform cases" {
  json_inspect(row(@cnaddr.parse("徐汇区虹漕路461号58号楼5楼")), content=[
    "上海市", "市辖区", "徐汇区", "虹漕路461号58号楼5楼", "310104",
  ])
  json_inspect(row(@cnaddr.parse("泉州市洛江区万安塘西工业区")), content=[
    "福建省", "泉州市", "洛江区", "万安塘西工业区", "350504",
  ])
  json_inspect(row(@cnaddr.parse("福建省鼓楼区鼓楼医院")), content=[
    "福建省", "福州市", "鼓楼区", "鼓楼医院", "350102",
  ])
  json_inspect(row(@cnaddr.parse("天津市")), content=[
    "天津市", "-", "-", "", "120000",
  ])
  json_inspect(
    row(
      @cnaddr.parse("我家的地址是江苏淮安清江浦区人民路111号"),
    ),
    content=[
      "江苏省", "淮安市", "清江浦区", "人民路111号", "320812",
    ],
  )
  json_inspect(
    row(
      @cnaddr.parse("我家的地址是江苏淮安清江浦区上海路111号"),
    ),
    content=[
      "江苏省", "淮安市", "清江浦区", "上海路111号", "320812",
    ],
  )
  json_inspect(
    row(@cnaddr.parse("上海市浦东新区东明路街道三林路15号")),
    content=[
      "上海市", "市辖区", "浦东新区", "东明路街道三林路15号",
      "310115",
    ],
  )
  json_inspect(
    row(
      @cnaddr.parse(
        "贵州省黔南布依族苗族自治州长顺县长寨街道和平中路28号",
      ),
    ),
    content=[
      "贵州省", "黔南布依族苗族自治州", "长顺县", "长寨街道和平中路28号",
      "522729",
    ],
  )
  json_inspect(row(@cnaddr.parse("宁夏")), content=[
    "宁夏回族自治区", "-", "-", "", "640000",
  ])
  json_inspect(row(@cnaddr.parse("淮安市市辖区")), content=[
    "江苏省", "淮安市", "市辖区", "", "320801",
  ])
}

///|
test "parse reports where each name was found" {
  let address = @cnaddr.parse(
    "我家的地址是江苏淮安清江浦区人民路111号",
  )
  json_inspect(address.mentions.map(m => (m.text, m.start, m.end)), content=[
    ["江苏", 6, 8],
    ["淮安", 8, 10],
    ["清江浦区", 10, 14],
  ])
}

///|
test "hints settle an ambiguous name only when the text gives no context" {
  let hints = { "朝阳区": "110105" }
  json_inspect(
    row(@cnaddr.parse("朝阳区汉庭酒店大山子店", hints~)),
    content=[
      "北京市", "市辖区", "朝阳区", "汉庭酒店大山子店", "110105",
    ],
  )
  json_inspect(row(@cnaddr.parse("吉林省朝阳区不知道店", hints~)), content=[
    "吉林省", "长春市", "朝阳区", "不知道店", "220104",
  ])
}

///|
test "input without any region name comes back as detail" {
  let address = @cnaddr.parse("不知道在哪里")
  assert_true(address.is_empty())
  inspect(
    address.detail,
    content=(
      #|不知道在哪里
    ),
  )
  assert_true(@cnaddr.parse("").is_empty())
}
