///|
/// One line with everything `parse_contact` found: name, phones, postcode
/// and the normalized address.
fn contact_of(text : String) -> String {
  let contact = @cnaddr.parse_contact(text)
  let phones = if contact.phones.is_empty() {
    "-"
  } else {
    contact.phones.join("/")
  }
  [
    contact.name.unwrap_or("-"),
    phones,
    contact.postcode.unwrap_or("-"),
    contact.address.format(),
  ].join(" | ")
}

///|
test "name, phone and address in any order" {
  inspect(
    contact_of("张三 13800138000 浙江省杭州市西湖区文三路1号"),
    content="张三 | 13800138000 | - | 浙江省杭州市西湖区文三路1号",
  )
  inspect(
    contact_of("浙江省杭州市西湖区文三路1号 张三 13800138000"),
    content="张三 | 13800138000 | - | 浙江省杭州市西湖区文三路1号",
  )
  inspect(
    contact_of(
      "13800138000，浙江省杭州市西湖区文三路1号，张三",
    ),
    content="张三 | 13800138000 | - | 浙江省杭州市西湖区文三路1号",
  )
}

///|
test "the phone separates a name written without spaces" {
  inspect(
    contact_of("张三13800138000浙江省杭州市西湖区文三路1号"),
    content="张三 | 13800138000 | - | 浙江省杭州市西湖区文三路1号",
  )
  inspect(
    contact_of("浙江省杭州市西湖区文三路1号13800138000张三"),
    content="张三 | 13800138000 | - | 浙江省杭州市西湖区文三路1号",
  )
}

///|
test "labelled fields" {
  inspect(
    contact_of(
      "收货人: 李雷\n手机号码: 138-0013-8000\n所在地区: 广东省深圳市南山区\n详细地址: 科技园南区1栋",
    ),
    content="李雷 | 13800138000 | - | 广东省深圳市南山区科技园南区1栋",
  )
  inspect(
    contact_of(
      "姓名：欧阳娜娜 电话：+86 139 1234 5678 地址：北京市朝阳区建国路88号 邮编：100022",
    ),
    content="欧阳娜娜 | 13912345678 | 100022 | 北京市朝阳区建国路88号",
  )
}

///|
test "a labelled name need not look like one" {
  inspect(
    contact_of(
      "收件人：阿凡提 电话：13800138000 地址：新疆喀什市人民东路1号",
    ),
    content="阿凡提 | 13800138000 | - | 新疆维吾尔自治区喀什地区喀什市人民东路1号",
  )
  inspect(
    contact_of(
      "联系人：小王 13800138000 上海市徐汇区虹漕路461号",
    ),
    content="小王 | 13800138000 | - | 上海市徐汇区虹漕路461号",
  )
}

///|
test "mobile numbers in their usual spellings" {
  let phones = (text : String) => @cnaddr.parse_contact(text).phones
  json_inspect(phones("138 0013 8000"), content=["13800138000"])
  json_inspect(phones("138-0013-8000"), content=["13800138000"])
  json_inspect(phones("+8613800138000"), content=["13800138000"])
  json_inspect(phones("0086-13800138000"), content=["13800138000"])
  json_inspect(phones("１３８００１３８０００"), content=[
    "13800138000",
  ])
  json_inspect(phones("13800138000-1234"), content=["13800138000-1234"])
  json_inspect(phones("13800138000转5678"), content=["13800138000-5678"])
}

///|
test "landlines, and more than one number" {
  let phones = (text : String) => @cnaddr.parse_contact(text).phones
  json_inspect(phones("0571-88888888"), content=["0571-88888888"])
  json_inspect(phones("(010)66668888"), content=["010-66668888"])
  json_inspect(phones("010 66668888"), content=["010-66668888"])
  json_inspect(phones("057188888888"), content=["0571-88888888"])
  json_inspect(phones("张三 13800138000 0571-88888888"), content=[
    "13800138000", "0571-88888888",
  ])
}

///|
test "digits that are not a phone number" {
  let phones = (text : String) => @cnaddr.parse_contact(text).phones
  // An identity number, an order number and a number that is too short.
  json_inspect(phones("330106199001011234"), content=[])
  json_inspect(phones("订单2026122713800138000"), content=[])
  json_inspect(phones("1380013800"), content=[])
  // 12 does not start a mobile number.
  json_inspect(phones("12800138000"), content=[])
  inspect(
    contact_of("浙江省杭州市西湖区文三路138号1380室"),
    content="- | - | - | 浙江省杭州市西湖区文三路138号1380室",
  )
}

///|
test "a postcode stands alone or follows its label" {
  inspect(
    contact_of(
      "浙江省杭州市西湖区文三路1号 310012 张三 13800138000",
    ),
    content="张三 | 13800138000 | 310012 | 浙江省杭州市西湖区文三路1号",
  )
  inspect(
    contact_of("邮政编码310012 浙江省杭州市西湖区文三路1号"),
    content="- | - | 310012 | 浙江省杭州市西湖区文三路1号",
  )
  inspect(
    contact_of("地址：浙江省杭州市西湖区文三路1号 310012"),
    content="- | - | 310012 | 浙江省杭州市西湖区文三路1号",
  )
  // Six digits inside the address stay in the address.
  inspect(
    contact_of("浙江省杭州市西湖区文三路310012号"),
    content="- | - | - | 浙江省杭州市西湖区文三路310012号",
  )
}

///|
test "a part of the address is not taken for a name" {
  // 文, 石, 万, 高 and 华 are all family names.
  inspect(
    contact_of("浙江省 杭州市 西湖区 文三路 13800138000"),
    content="- | 13800138000 | - | 浙江省杭州市西湖区文三路",
  )
  inspect(
    contact_of("石家庄 裕华区 槐安东路1号 13800138000"),
    content="- | 13800138000 | - | 河北省石家庄市裕华区槐安东路1号",
  )
  inspect(
    contact_of("北京市朝阳区建国路88号 万达广场 13800138000"),
    content="- | 13800138000 | - | 北京市朝阳区建国路88号万达广场",
  )
  inspect(
    contact_of("苏州 姑苏区 人民路1号 13800138000"),
    content="- | 13800138000 | - | 江苏省苏州市姑苏区人民路1号",
  )
}

///|
test "a name that is also a place name" {
  // 安阳 is a city in 河南, which 北京市朝阳区 does not lie in.
  inspect(
    contact_of("安阳 13800138000 北京市朝阳区建国路88号"),
    content="安阳 | 13800138000 | - | 北京市朝阳区建国路88号",
  )
  // Alone, it is the only address there is.
  inspect(
    contact_of("安阳 13800138000"),
    content="- | 13800138000 | - | 河南省安阳市",
  )
  // 江苏 is where the rest of the address lies, so it belongs to it.
  inspect(
    contact_of("江苏 南京市江宁区天元东路1号 13800138000"),
    content="- | 13800138000 | - | 江苏省南京市江宁区天元东路1号",
  )
}

///|
test "courtesy titles and the word 收" {
  inspect(
    contact_of("王先生 13800138000 上海市徐汇区虹漕路461号"),
    content="王先生 | 13800138000 | - | 上海市徐汇区虹漕路461号",
  )
  inspect(
    contact_of("上海市徐汇区虹漕路461号 陈女士收 13800138000"),
    content="陈女士 | 13800138000 | - | 上海市徐汇区虹漕路461号",
  )
  inspect(
    contact_of(
      "上海市徐汇区虹漕路461号 司马相如（收） 13800138000",
    ),
    content="司马相如 | 13800138000 | - | 上海市徐汇区虹漕路461号",
  )
}

///|
test "names with a middle dot" {
  inspect(
    contact_of(
      "买买提·艾力 13800138000 新疆乌鲁木齐市天山区解放北路1号",
    ),
    content="买买提·艾力 | 13800138000 | - | 新疆维吾尔自治区乌鲁木齐市天山区解放北路1号",
  )
}

///|
test "a first part that is no known family name is not taken for a name" {
  // 蘑 is no family name, so nothing says that 蘑菇 is a person. Like any
  // text in front of the first place name, it is left out of the address.
  let contact = @cnaddr.parse_contact(
    "蘑菇 13800138000 上海市徐汇区虹漕路461号",
  )
  debug_inspect(contact.name, content="None")
  inspect(contact.address.format(), content="上海市徐汇区虹漕路461号")
  // With a label there is no doubt.
  let labelled = @cnaddr.parse_contact(
    "收货人蘑菇 13800138000 上海市徐汇区虹漕路461号",
  )
  debug_inspect(labelled.name, content="Some(\"蘑菇\")")
}

///|
test "parts of the detail are joined without losing their boundaries" {
  let detail = (text : String) => @cnaddr.parse_contact(text).address.detail
  inspect(
    detail("上海市徐汇区 虹漕路461号 58号楼 5楼"),
    content="虹漕路461号58号楼5楼",
  )
  // Two numbers or two Latin words keep a space between them.
  inspect(
    detail("上海市徐汇区 虹漕路 461 58"),
    content="虹漕路461 58",
  )
  inspect(
    detail("上海市徐汇区 Grand Gateway 3F"),
    content="Grand Gateway 3F",
  )
}

///|
test "an address alone, and nothing at all" {
  inspect(
    contact_of("浙江省杭州市西湖区文三路1号"),
    content="- | - | - | 浙江省杭州市西湖区文三路1号",
  )
  inspect(contact_of(""), content="- | - | - | ")
  inspect(contact_of("  \n "), content="- | - | - | ")
  inspect(contact_of("13800138000"), content="- | 13800138000 | - | ")
  inspect(contact_of("张三"), content="张三 | - | - | ")
}

///|
test "hints and a gazetteer are passed on to the address" {
  let contact = @cnaddr.parse_contact(
    "张三 13800138000 朝阳区建国路88号",
    hints={ "朝阳区": "220104" },
  )
  inspect(
    contact.address.format(),
    content="吉林省长春市朝阳区建国路88号",
  )
  debug_inspect(contact.phone(), content="Some(\"13800138000\")")
}

///|
test "the first mobile number is the one to call" {
  let contact = @cnaddr.parse_contact("0571-88888888 13800138000 张三")
  debug_inspect(contact.phone(), content="Some(\"13800138000\")")
  let landline_only = @cnaddr.parse_contact("0571-88888888 张三")
  debug_inspect(landline_only.phone(), content="Some(\"0571-88888888\")")
  debug_inspect(@cnaddr.parse_contact("张三").phone(), content="None")
}

///|
test "brackets and slashes between the parts" {
  inspect(
    contact_of(
      "【收件人】张三【电话】13800138000【地址】浙江省杭州市西湖区文三路1号",
    ),
    content="张三 | 13800138000 | - | 浙江省杭州市西湖区文三路1号",
  )
  inspect(
    contact_of("张三/13800138000/浙江省杭州市西湖区文三路1号"),
    content="张三 | 13800138000 | - | 浙江省杭州市西湖区文三路1号",
  )
  // A slash or hyphen inside the address is part of it.
  inspect(
    contact_of("浙江省杭州市西湖区文三路1-3号2/F 张三"),
    content="张三 | - | - | 浙江省杭州市西湖区文三路1-3号2/F",
  )
}
