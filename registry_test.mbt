///|
test "the table holds every province, city and county in the data file" {
  inspect(@cnaddr.provinces().length(), content="34")
  guard @cnaddr.lookup("32") is Some(jiangsu) else { fail("江苏省 missing") }
  inspect(jiangsu.name, content="江苏省")
  inspect(jiangsu.children().length(), content="13")
}

///|
test "lookup accepts short and padded codes and rejects malformed ones" {
  assert_true(@cnaddr.lookup("3201") is Some({ name: "南京市", .. }))
  assert_true(@cnaddr.lookup("320106000000") is Some({ name: "鼓楼区", .. }))
  assert_true(@cnaddr.lookup("320106000001") is None)
  assert_true(@cnaddr.lookup("32010") is None)
  assert_true(@cnaddr.lookup("32a106") is None)
  assert_true(@cnaddr.lookup("") is None)
}

///|
test "parent, path and belongs_to follow the code hierarchy" {
  guard @cnaddr.lookup("522729") is Some(changshun) else {
    fail("长顺县 missing")
  }
  json_inspect(changshun.path().map(r => r.name), content=[
    "贵州省", "黔南布依族苗族自治州", "长顺县",
  ])
  guard @cnaddr.lookup("52") is Some(guizhou) else { fail("贵州省 missing") }
  guard @cnaddr.lookup("32") is Some(jiangsu) else { fail("江苏省 missing") }
  assert_true(changshun.belongs_to(guizhou))
  assert_false(changshun.belongs_to(jiangsu))
  assert_true(guizhou.parent() is None)
}

///|
test "districts of a municipality hang directly under it" {
  guard @cnaddr.lookup("110105") is Some(chaoyang) else {
    fail("朝阳区 missing")
  }
  inspect(
    chaoyang.full_name(),
    content=(
      #|北京市朝阳区
    ),
  )
  json_inspect(chaoyang.path().map(r => r.name), content=[
    "北京市", "朝阳区",
  ])
  assert_true(@cnaddr.lookup("110100") is None)
  guard @cnaddr.lookup("11") is Some(beijing) else { fail("北京市 missing") }
  inspect(
    beijing.children().length(),
    content=(
      #|16
    ),
  )
}

///|
test "counties that report straight to a province have no city" {
  guard @cnaddr.lookup("429004") is Some(xiantao) else {
    fail("仙桃市 missing")
  }
  inspect(
    xiantao.full_name(),
    content=(
      #|湖北省仙桃市
    ),
  )
  guard @cnaddr.lookup("42") is Some(hubei) else { fail("湖北省 missing") }
  // Cities and the directly administered counties together.
  json_inspect(
    hubei.children().filter(r => r.level is County).map(r => r.name),
    content=["仙桃市", "潜江市", "天门市", "神农架林区"],
  )
}

///|
test "a city without districts has no children" {
  guard @cnaddr.lookup("4419") is Some(dongguan) else {
    fail("东莞市 missing")
  }
  assert_true(dongguan.children().is_empty())
}

///|
test "coordinates are present where the older table had the same region" {
  guard @cnaddr.lookup("11") is Some(beijing) else { fail("北京市 missing") }
  assert_true(beijing.longitude is Some(_))
  // 两江新区 was created in 2025, after that table was made.
  guard @cnaddr.lookup("500157") is Some(liangjiang) else {
    fail("两江新区 missing")
  }
  assert_true(liangjiang.longitude is None)
}
