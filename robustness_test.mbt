///|
fn parsed(text : String) -> String {
  let address = @cnaddr.parse(text)
  let region = address.region().map(r => r.full_name()).unwrap_or("-")
  "\{region} | \{address.detail}"
}

///|
test "ordinary words that contain place names are left alone" {
  inspect(
    parsed("三明治店"),
    content=(
      #|- | 三明治店
    ),
  )
  inspect(
    parsed("日照充足"),
    content=(
      #|- | 日照充足
    ),
  )
  inspect(
    parsed("第四会议室"),
    content=(
      #|- | 第四会议室
    ),
  )
  inspect(
    parsed("软件园东区12号"),
    content=(
      #|- | 软件园东区12号
    ),
  )
  inspect(
    parsed("上海市中山公园"),
    content=(
      #|上海市 | 中山公园
    ),
  )
}

///|
test "two-character county names need a word boundary or a parent" {
  inspect(
    parsed("乡镇和县政府"),
    content=(
      #|- | 乡镇和县政府
    ),
  )
  inspect(
    parsed("创新县域经济"),
    content=(
      #|- | 创新县域经济
    ),
  )
  inspect(
    parsed("和县历阳镇"),
    content=(
      #|安徽省马鞍山市和县 | 历阳镇
    ),
  )
  inspect(
    parsed("地址：和县历阳镇"),
    content=(
      #|安徽省马鞍山市和县 | 历阳镇
    ),
  )
  inspect(
    parsed("安徽和县历阳镇"),
    content=(
      #|安徽省马鞍山市和县 | 历阳镇
    ),
  )
}

///|
test "bookkeeping words are not place names" {
  // Older tables had an entry literally named 县 under 重庆, which matched
  // inside every county name. The word still must not match anything.
  inspect(
    parsed("重庆市各区县渝中区"),
    content=(
      #|重庆市渝中区 | 各区县
    ),
  )
  inspect(
    parsed("重庆市璧山区"),
    content=(
      #|重庆市璧山区 | 
    ),
  )
  inspect(
    parsed("省直辖县级行政区划"),
    content=(
      #|- | 省直辖县级行政区划
    ),
  )
}

///|
test "repeated and out-of-order names do not duplicate text" {
  inspect(
    parsed("江苏省江苏省南京市鼓楼区湖南路1号"),
    content=(
      #|江苏省南京市鼓楼区 | 湖南路1号
    ),
  )
  inspect(
    parsed("南京市湖南路1号鼓楼区"),
    content=(
      #|江苏省南京市鼓楼区 | 湖南路1号
    ),
  )
  inspect(
    @cnaddr.parse("南京市湖南路1号鼓楼区").format(),
    content=(
      #|江苏省南京市鼓楼区湖南路1号
    ),
  )
  inspect(
    parsed("北京公司地址：西城区德胜门外大街"),
    content=(
      #|北京市西城区 | 公司地址：德胜门外大街
    ),
  )
}

///|
test "separators between names are skipped, far-away names are not joined" {
  inspect(
    parsed("广东省 深圳市 南山区 科技园"),
    content=(
      #|广东省深圳市南山区 |  科技园
    ),
  )
  inspect(
    parsed("江苏省，南京市\n鼓楼区湖南路"),
    content=(
      #|江苏省南京市鼓楼区 | 湖南路
    ),
  )
  inspect(
    parsed("浙江人这次要到很远的北京西城区出差"),
    content=(
      #|浙江省 | 人这次要到很远的北京西城区出差
    ),
  )
}

///|
test "text before the first name is not part of the detail" {
  let text = "收件人张三，江苏省南京市鼓楼区湖南路1号"
  let address = @cnaddr.parse(text)
  inspect(
    address.detail,
    content=(
      #|湖南路1号
    ),
  )
  inspect(
    text[:address.mentions[0].start],
    content=(
      #|收件人张三，
    ),
  )
}

///|
test "hints work across levels and settle the ambiguity" {
  let plain = @cnaddr.parse("吉林")
  inspect(
    plain.adcode().unwrap_or("-"),
    content=(
      #|220000
    ),
  )
  json_inspect(plain.alternatives.map(r => r.name), content=["吉林市"])
  let hinted = @cnaddr.parse("吉林", hints={ "吉林": "220200" })
  inspect(
    hinted.adcode().unwrap_or("-"),
    content=(
      #|220200
    ),
  )
  assert_false(hinted.is_ambiguous())
  // A hint is used wherever its adcode is possible, also below a province.
  let in_context = @cnaddr.parse("江苏省鼓楼区", hints={
    "鼓楼区": "320302",
  })
  inspect(
    in_context.adcode().unwrap_or("-"),
    content=(
      #|320302
    ),
  )
}

///|
test "hints that are malformed or impossible are ignored" {
  let malformed = @cnaddr.parse("朝阳区", hints={ "朝阳区": "not-a-code" })
  inspect(
    malformed.adcode().unwrap_or("-"),
    content=(
      #|110105
    ),
  )
  let impossible = @cnaddr.parse("朝阳区", hints={ "朝阳区": "440305" })
  inspect(
    impossible.adcode().unwrap_or("-"),
    content=(
      #|110105
    ),
  )
}

///|
test "unusual input does not break scanning" {
  assert_true(@cnaddr.parse("   ").is_empty())
  assert_true(@cnaddr.parse("😀🎉").is_empty())
  inspect(
    parsed("😀北京市😀朝阳区"),
    content=(
      #|北京市朝阳区 | 😀
    ),
  )
  inspect(
    parsed("北京"),
    content=(
      #|北京市 | 
    ),
  )
  inspect(
    parsed("住在北京"),
    content=(
      #|北京市 | 
    ),
  )
  assert_true(@cnaddr.extract("   ").is_empty())
}

///|
test "extract keeps separate places apart" {
  let names = (text : String) => @cnaddr.extract(text).map(a => a.format())
  json_inspect(names("上海市中山公园"), content=["上海市"])
  json_inspect(names("浙江人到北京西城区出差"), content=[
    "浙江省", "北京市西城区",
  ])
  json_inspect(names("从广东深圳寄到福建省福州市鼓楼区"), content=[
    "广东省深圳市", "福建省福州市鼓楼区",
  ])
}

///|
test "generic district names only count directly after their city" {
  inspect(
    parsed("阳泉市城区南大街"),
    content=(
      #|山西省阳泉市城区 | 南大街
    ),
  )
  // 唐山 once had a district simply called 新区; "高新区" is not it.
  inspect(
    parsed("唐山高新区科技园"),
    content=(
      #|河北省唐山市 | 高新区科技园
    ),
  )
  inspect(
    parsed("阳泉市经济技术开发区城区"),
    content=(
      #|山西省阳泉市 | 经济技术开发区城区
    ),
  )
}

///|
test "a street or institution named after the province or city stays in the detail" {
  inspect(
    parsed("南京市江苏路12号"),
    content=(
      #|江苏省南京市 | 江苏路12号
    ),
  )
  inspect(
    parsed("上海市上海路5号"),
    content=(
      #|上海市 | 上海路5号
    ),
  )
  inspect(
    parsed("武汉市湖北大学"),
    content=(
      #|湖北省武汉市 | 湖北大学
    ),
  )
  inspect(
    parsed("南京市鼓楼区江苏路12号"),
    content=(
      #|江苏省南京市鼓楼区 | 江苏路12号
    ),
  )
  // A repeated short form is dropped only when the address goes on after it.
  inspect(
    parsed("江苏南京江苏南京鼓楼区湖南路"),
    content=(
      #|江苏省南京市鼓楼区 | 湖南路
    ),
  )
}

///|
test "a repeated county does not stay in the detail" {
  inspect(
    parsed("南京市鼓楼区鼓楼区湖南路"),
    content=(
      #|江苏省南京市鼓楼区 | 湖南路
    ),
  )
  inspect(
    parsed("南京市鼓楼区，鼓楼区湖南路"),
    content=(
      #|江苏省南京市鼓楼区 | 湖南路
    ),
  )
}

///|
test "a two-character county after a gap still needs a word boundary" {
  inspect(
    parsed("马鞍山市政府和县政府"),
    content=(
      #|安徽省马鞍山市 | 政府和县政府
    ),
  )
  inspect(
    parsed("马鞍山市和县历阳镇"),
    content=(
      #|安徽省马鞍山市和县 | 历阳镇
    ),
  )
  inspect(
    parsed("马鞍山市下辖的 和县历阳镇"),
    content=(
      #|安徽省马鞍山市和县 | 下辖的 历阳镇
    ),
  )
}

///|
test "an autonomous region written as a province is understood" {
  inspect(
    parsed("广西省南宁市青秀区"),
    content=(
      #|广西壮族自治区南宁市青秀区 | 
    ),
  )
  inspect(
    parsed("新疆省乌鲁木齐市"),
    content=(
      #|新疆维吾尔自治区乌鲁木齐市 | 
    ),
  )
}
