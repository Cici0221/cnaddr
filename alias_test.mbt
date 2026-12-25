///|
fn adcode_of(text : String) -> String {
  @cnaddr.parse(text).adcode().unwrap_or("-")
}

///|
test "autonomous prefectures are recognized by their everyday names" {
  inspect(
    adcode_of("贵州黔南州长顺县"),
    content=(
      #|522729
    ),
  )
  inspect(
    adcode_of("云南大理"),
    content=(
      #|532900
    ),
  )
  inspect(
    adcode_of("延边州珲春市"),
    content=(
      #|222404
    ),
  )
  inspect(
    adcode_of("新疆伊犁州"),
    content=(
      #|654000
    ),
  )
}

///|
test "weak names need a parent region before they count" {
  // 大理, 东方 and 阿里 are ordinary words on their own.
  inspect(
    adcode_of("大理石台面"),
    content=(
      #|-
    ),
  )
  inspect(
    adcode_of("东方明珠"),
    content=(
      #|-
    ),
  )
  inspect(
    adcode_of("阿里巴巴园区"),
    content=(
      #|-
    ),
  )
  inspect(
    adcode_of("海南东方"),
    content=(
      #|469007
    ),
  )
  inspect(
    adcode_of("西藏阿里"),
    content=(
      #|542500
    ),
  )
  inspect(
    adcode_of("江苏昆山花桥镇"),
    content=(
      #|320583
    ),
  )
}

///|
test "autonomous counties can be written without the ethnic group names" {
  inspect(
    adcode_of("湖北长阳县"),
    content=(
      #|420528
    ),
  )
  inspect(
    adcode_of("湖北宜昌长阳"),
    content=(
      #|420528
    ),
  )
  inspect(
    adcode_of("长阳土家族自治县"),
    content=(
      #|420528
    ),
  )
}

///|
test "a short name prefers the larger region unless context says otherwise" {
  inspect(
    adcode_of("吉林"),
    content=(
      #|220000
    ),
  )
  inspect(
    adcode_of("吉林吉林"),
    content=(
      #|220200
    ),
  )
  inspect(
    adcode_of("海南"),
    content=(
      #|460000
    ),
  )
  inspect(
    adcode_of("青海海南州"),
    content=(
      #|632500
    ),
  )
  inspect(
    adcode_of("青海海南"),
    content=(
      #|632500
    ),
  )
}

///|
test "the longest name wins when several start at the same place" {
  // 河北区 is a district of 天津, not the province 河北.
  inspect(
    adcode_of("天津市河北区"),
    content=(
      #|120105
    ),
  )
  inspect(
    adcode_of("河北区王串场"),
    content=(
      #|120105
    ),
  )
  inspect(
    adcode_of("河北石家庄"),
    content=(
      #|130100
    ),
  )
}

///|
test "generic district names only count inside a city" {
  inspect(
    adcode_of("我在城区上班"),
    content=(
      #|-
    ),
  )
  inspect(
    adcode_of("阳泉市城区"),
    content=(
      #|140302
    ),
  )
  inspect(
    adcode_of("市辖区"),
    content=(
      #|-
    ),
  )
}

///|
test "ambiguous names list the alternatives" {
  let address = @cnaddr.parse("鼓楼区湖南路")
  assert_true(address.is_ambiguous())
  json_inspect(address.alternatives.map(r => r.full_name()), content=[
    "福建省福州市鼓楼区", "江苏省徐州市鼓楼区", "河南省开封市鼓楼区",
  ])
  assert_false(@cnaddr.parse("南京鼓楼区湖南路").is_ambiguous())
}

///|
test "search lists every meaning of a name" {
  json_inspect(@cnaddr.search("吉林").map(r => r.name), content=[
    "吉林省", "吉林市",
  ])
  json_inspect(@cnaddr.search("不存在的地方").map(r => r.name), content=[])
}

///|
test "a district name shared by several cities defaults to its usual meaning" {
  inspect(
    adcode_of("南山区科技园深南花园"),
    content=(
      #|440305
    ),
  )
  inspect(
    adcode_of("朝阳区建国路89号"),
    content=(
      #|110105
    ),
  )
  inspect(
    adcode_of("白云区机场路"),
    content=(
      #|440111
    ),
  )
  // Context still overrides the default.
  inspect(
    adcode_of("鹤岗市南山区"),
    content=(
      #|230404
    ),
  )
  inspect(
    adcode_of("贵阳白云区"),
    content=(
      #|520113
    ),
  )
}
