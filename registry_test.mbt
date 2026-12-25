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
test "full_name skips the placeholder level under a municipality" {
  guard @cnaddr.lookup("110105") is Some(chaoyang) else {
    fail("朝阳区 missing")
  }
  inspect(chaoyang.full_name(), content="北京市朝阳区")
  guard @cnaddr.lookup("469005") is Some(wenchang) else {
    fail("文昌市 missing")
  }
  inspect(wenchang.full_name(), content="海南省文昌市")
}

///|
test "coordinates are present for real places and absent for placeholders" {
  guard @cnaddr.lookup("11") is Some(beijing) else { fail("北京市 missing") }
  assert_true(beijing.longitude is Some(_))
  guard @cnaddr.lookup("130101") is Some(placeholder) else {
    fail("130101 missing")
  }
  assert_true(placeholder.longitude is None)
}
