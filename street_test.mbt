///|
fn region_of(text : String) -> String {
  @cnaddr.parse(text).region().map(r => r.full_name()).unwrap_or("-")
}

///|
test "a short city name followed by a street suffix is a street" {
  inspect(
    region_of("南京西路1266号恒隆二期"),
    content=(
      #|-
    ),
  )
  inspect(
    region_of("中山北路3185号1501室"),
    content=(
      #|-
    ),
  )
  inspect(
    region_of("广州大道北197号"),
    content=(
      #|-
    ),
  )
  inspect(
    region_of("广安大街15号"),
    content=(
      #|-
    ),
  )
  inspect(
    region_of("温州路6号"),
    content=(
      #|-
    ),
  )
  inspect(
    region_of("解放道12号"),
    content=(
      #|-
    ),
  )
}

///|
test "numbered streets are assumed only when no parent region is known" {
  inspect(
    region_of("凤城五路未央路"),
    content=(
      #|-
    ),
  )
  inspect(
    region_of("南京12路"),
    content=(
      #|-
    ),
  )
  inspect(
    region_of("南京１２路"),
    content=(
      #|-
    ),
  )
  // Below 江苏, 常州 is the city and 五一路 the street.
  inspect(
    region_of("江苏常州五一路258号"),
    content=(
      #|江苏省常州市
    ),
  )
}

///|
test "official names and non-street continuations still count" {
  inspect(
    region_of("南京市中山北路"),
    content=(
      #|江苏省南京市
    ),
  )
  inspect(
    region_of("南京鼓楼区"),
    content=(
      #|江苏省南京市鼓楼区
    ),
  )
  // 道滘 is a town, so this 道 does not end a street name.
  inspect(
    region_of("东莞道滘镇昌平第二工业区"),
    content=(
      #|广东省东莞市
    ),
  )
  // 永康街 is a street in 金华; 永康市 is not meant.
  inspect(
    region_of("金华市永康街999号"),
    content=(
      #|浙江省金华市
    ),
  )
}

///|
test "a name that can be cut two ways takes the cut that continues" {
  inspect(
    region_of("青岛市南区香港中路52号"),
    content=(
      #|山东省青岛市市南区
    ),
  )
  inspect(
    region_of("青岛市北区重庆南路251号"),
    content=(
      #|山东省青岛市市北区
    ),
  )
  inspect(
    region_of("淮安市市辖区"),
    content=(
      #|江苏省淮安市市辖区
    ),
  )
}
