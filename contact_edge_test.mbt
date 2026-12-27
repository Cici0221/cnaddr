///|
/// Name, phones, postcode and the detail of an address in 杭州市西湖区,
/// which every text here uses.
fn fields_of(text : String) -> String {
  let contact = @cnaddr.parse_contact(text)
  let phones = if contact.phones.is_empty() {
    "-"
  } else {
    contact.phones.join("/")
  }
  let place = contact.address.region().map(r => r.name).unwrap_or("-")
  [
    contact.name.unwrap_or("-"),
    phones,
    contact.postcode.unwrap_or("-"),
    place,
    contact.address.detail,
  ].join(" | ")
}

///|
test "a phone ends what a name label covers" {
  inspect(
    fields_of(
      "收货人：13800138000 浙江省杭州市西湖区文三路1号",
    ),
    content="- | 13800138000 | - | 西湖区 | 文三路1号",
  )
}

///|
test "a house number ending in 86 is no country code" {
  inspect(
    fields_of("张三 浙江省杭州市西湖区文三路86 13800138000"),
    content="张三 | 13800138000 | - | 西湖区 | 文三路86",
  )
  inspect(
    fields_of("张三 浙江省杭州市西湖区文三路0086 13900139000"),
    content="张三 | 13900139000 | - | 西湖区 | 文三路0086",
  )
  // At the start of a part it is one.
  inspect(
    fields_of("张三 86 13800138000 浙江省杭州市西湖区文三路1号"),
    content="张三 | 13800138000 | - | 西湖区 | 文三路1号",
  )
}

///|
test "a second number is not an extension of the first" {
  inspect(
    fields_of(
      "张三 13800138000-0571-88888888 浙江省杭州市西湖区文三路1号",
    ),
    content="张三 | 13800138000/0571-88888888 | - | 西湖区 | 文三路1号",
  )
  inspect(
    fields_of(
      "张三 13800138000-139-0013-9000 浙江省杭州市西湖区文三路1号",
    ),
    content="张三 | 13800138000/13900139000 | - | 西湖区 | 文三路1号",
  )
  // Nor is a room number written onto the phone number.
  inspect(
    fields_of("浙江省杭州市西湖区文三路1号 13800138000-302室"),
    content="- | 13800138000 | - | 西湖区 | 文三路1号302室",
  )
}

///|
test "house numbers keep their signs and brackets" {
  inspect(
    fields_of("张三 13800138000 浙江省杭州市西湖区文三路3#"),
    content="张三 | 13800138000 | - | 西湖区 | 文三路3#",
  )
  inspect(
    fields_of("张三 13800138000 浙江省杭州市西湖区文三路12(3)号"),
    content="张三 | 13800138000 | - | 西湖区 | 文三路12(3)号",
  )
  // Full-width characters in the address stay as written.
  inspect(
    fields_of(
      "张三 13800138000 浙江省杭州市西湖区文三路１２（３）号",
    ),
    content="张三 | 13800138000 | - | 西湖区 | 文三路１２（３）号",
  )
  inspect(
    fields_of("浙江省杭州市西湖区文三路1号 张三(13800138000)"),
    content="张三 | 13800138000 | - | 西湖区 | 文三路1号",
  )
}

///|
test "a city after its province is not a name" {
  let place = (text : String) => {
    let contact = @cnaddr.parse_contact(text)
    "\{contact.name.unwrap_or("-")} | \{contact.address.format()}"
  }
  inspect(place("浙江 温州 13800138000"), content="- | 浙江省温州市")
  inspect(place("江苏 常州 13800138000"), content="- | 江苏省常州市")
  inspect(
    place("内蒙古 包头 13800138000"),
    content="- | 内蒙古自治区包头市",
  )
}

///|
test "a word in front of a label goes with the label" {
  inspect(
    fields_of(
      "单位地址：浙江省杭州市西湖区文三路1号 联系电话：13800138000 张三",
    ),
    content="张三 | 13800138000 | - | 西湖区 | 文三路1号",
  )
  inspect(
    fields_of(
      "安装地址：浙江省杭州市西湖区文三路1号 13800138000",
    ),
    content="- | 13800138000 | - | 西湖区 | 文三路1号",
  )
  // A name in front of a label is still a name.
  inspect(
    fields_of(
      "张三 电话：13800138000 地址：浙江省杭州市西湖区文三路1号",
    ),
    content="张三 | 13800138000 | - | 西湖区 | 文三路1号",
  )
}

///|
test "spaces and marks that cannot be seen" {
  inspect(
    fields_of(
      "张三\u{00a0}13800138000\u{00a0}浙江省杭州市西湖区文三路1号",
    ),
    content="张三 | 13800138000 | - | 西湖区 | 文三路1号",
  )
  inspect(
    fields_of(
      "\u{feff}张三\u{200b} 13800138000 浙江省杭州市西湖区文三路1号",
    ),
    content="张三 | 13800138000 | - | 西湖区 | 文三路1号",
  )
  inspect(
    fields_of(
      "张三 \u{202d}138\u{00a0}0013\u{00a0}8000\u{202c} 浙江省杭州市西湖区文三路1号",
    ),
    content="张三 | 13800138000 | - | 西湖区 | 文三路1号",
  )
}

///|
test "labelled names of more than one word" {
  inspect(
    fields_of(
      "收货人：John Smith 电话：13800138000 地址：浙江省杭州市西湖区文三路1号",
    ),
    content="John Smith | 13800138000 | - | 西湖区 | 文三路1号",
  )
  inspect(
    fields_of(
      "收货人：张 三 电话：13800138000 地址：浙江省杭州市西湖区文三路1号",
    ),
    content="张三 | 13800138000 | - | 西湖区 | 文三路1号",
  )
  inspect(
    fields_of(
      "收货人张三电话13800138000地址浙江省杭州市西湖区文三路1号",
    ),
    content="张三 | 13800138000 | - | 西湖区 | 文三路1号",
  )
  inspect(
    fields_of(
      "收货人信息：张三 13800138000 浙江省杭州市西湖区文三路1号",
    ),
    content="张三 | 13800138000 | - | 西湖区 | 文三路1号",
  )
}

///|
test "other numbers under a phone label, and service numbers" {
  inspect(
    fields_of(
      "张三 电话：400-123-4567 浙江省杭州市西湖区文三路1号",
    ),
    content="张三 | 4001234567 | - | 西湖区 | 文三路1号",
  )
  inspect(
    fields_of(
      "浙江省杭州市西湖区文三路1号 张三 电话：400-123-4567",
    ),
    content="张三 | 4001234567 | - | 西湖区 | 文三路1号",
  )
  inspect(
    fields_of(
      "浙江省杭州市西湖区文三路1号 张三 电话：95588-1",
    ),
    content="张三 | 95588-1 | - | 西湖区 | 文三路1号",
  )
}

///|
test "more spellings of a landline" {
  let phones = (text : String) => @cnaddr.parse_contact(text).phones
  json_inspect(phones("(0571) 88888888"), content=["0571-88888888"])
  json_inspect(phones("(+86)13800138000"), content=["13800138000"])
  json_inspect(phones("0571-88888888-8001"), content=["0571-88888888-8001"])
  json_inspect(phones("+86-571-88888888"), content=["0571-88888888"])
  json_inspect(phones("+86 10 66668888"), content=["010-66668888"])
  json_inspect(phones("0571 8888 8888"), content=["0571-88888888"])
  json_inspect(phones("010-6666-8888"), content=["010-66668888"])
  json_inspect(phones("021-1234567"), content=["021-1234567"])
  // No area code begins with 00.
  json_inspect(phones("0012345678"), content=[])
  inspect(
    fields_of("浙江省杭州市西湖区文三路1号 张三 (0571) 88888888"),
    content="张三 | 0571-88888888 | - | 西湖区 | 文三路1号",
  )
}

///|
test "a road that begins with the word for phone" {
  let detail = (text : String) => @cnaddr.parse_contact(text).address.detail
  inspect(
    detail("张三 13800138000 上海市徐汇区 电话局路1号"),
    content="电话局路1号",
  )
  inspect(
    detail("张三 13800138000 上海市徐汇区 手机城3楼"),
    content="手机城3楼",
  )
}

///|
test "a postcode written onto what follows its label" {
  inspect(
    fields_of("邮编：310012浙江省杭州市西湖区文三路1号 张三"),
    content="张三 | - | 310012 | 西湖区 | 文三路1号",
  )
  // Of two candidates the later one is the postcode.
  inspect(
    fields_of("浙江省杭州市西湖区文三路1号 123456 310012"),
    content="- | - | 310012 | 西湖区 | 文三路1号123456",
  )
}

///|
test "a name after a labelled address" {
  inspect(
    fields_of(
      "地址：浙江省杭州市西湖区文三路1号 张三 13800138000",
    ),
    content="张三 | 13800138000 | - | 西湖区 | 文三路1号",
  )
}

///|
test "a label with nothing useful after it" {
  inspect(
    fields_of("电话：无 张三 浙江省杭州市西湖区文三路1号"),
    content="张三 | - | - | 西湖区 | 文三路1号",
  )
  inspect(
    fields_of("邮编：无 张三 浙江省杭州市西湖区文三路1号"),
    content="张三 | - | - | 西湖区 | 文三路1号",
  )
}

///|
test "parcel words are not names" {
  inspect(
    fields_of("浙江省杭州市西湖区文三路1号 13800138000 易碎"),
    content="- | 13800138000 | - | 西湖区 | 文三路1号易碎",
  )
  inspect(
    fields_of(
      "张三 13800138000 浙江省杭州市西湖区文三路1号 包邮",
    ),
    content="张三 | 13800138000 | - | 西湖区 | 文三路1号包邮",
  )
}

///|
test "input that says nothing" {
  inspect(fields_of("，，；；//--"), content="- | - | - | - | ")
  inspect(fields_of("收货人："), content="- | - | - | - | ")
  inspect(fields_of("电话：地址：邮编："), content="- | - | - | - | ")
  inspect(
    fields_of("😀 13800138000 𠮷野家"),
    content="- | 13800138000 | - | - | 😀𠮷野家",
  )
}

///|
test "an address under a name label is not the name" {
  inspect(
    fields_of(
      "收货人：浙江省杭州市西湖区文三路1号 张三 13800138000",
    ),
    content="张三 | 13800138000 | - | 西湖区 | 文三路1号",
  )
  inspect(
    fields_of(
      "收货人： 浙江省杭州市西湖区 文三路1号 13800138000",
    ),
    content="- | 13800138000 | - | 西湖区 | 文三路1号",
  )
}

///|
test "a short name after a phone or postcode label is kept" {
  inspect(
    fields_of(
      "浙江省杭州市西湖区文三路1号 电话：李四 13800138000",
    ),
    content="李四 | 13800138000 | - | 西湖区 | 文三路1号",
  )
  inspect(
    fields_of(
      "姓名电话：张三 13800138000 浙江省杭州市西湖区文三路1号",
    ),
    content="张三 | 13800138000 | - | 西湖区 | 文三路1号",
  )
  inspect(
    fields_of("邮编： 张三 浙江省杭州市西湖区文三路1号"),
    content="张三 | - | - | 西湖区 | 文三路1号",
  )
  inspect(
    fields_of("浙江省杭州市西湖区文三路1号 电话：3楼"),
    content="- | - | - | 西湖区 | 文三路1号3楼",
  )
}

///|
test "house and room numbers that look like phone numbers" {
  inspect(
    fields_of("张三 浙江省杭州市西湖区文三路400-1234567号"),
    content="张三 | - | - | 西湖区 | 文三路400-1234567号",
  )
  inspect(
    fields_of("张三 浙江省杭州市西湖区文三路8001234567室"),
    content="张三 | - | - | 西湖区 | 文三路8001234567室",
  )
  inspect(
    fields_of("张三 浙江省杭州市西湖区文三路0571-8888888号"),
    content="张三 | - | - | 西湖区 | 文三路0571-8888888号",
  )
  inspect(
    fields_of("张三 浙江省杭州市西湖区文三路021-1234-5678室"),
    content="张三 | - | - | 西湖区 | 文三路021-1234-5678室",
  )
}

///|
test "86 written straight onto a mobile number" {
  inspect(
    fields_of("浙江省杭州市西湖区文三路1号 张三8613800138000"),
    content="张三 | 13800138000 | - | 西湖区 | 文三路1号",
  )
  inspect(
    fields_of("张三008613800138000 浙江省杭州市西湖区文三路1号"),
    content="张三 | 13800138000 | - | 西湖区 | 文三路1号",
  )
  inspect(
    fields_of("浙江省杭州市西湖区文三路1号 张三(8613800138000)"),
    content="张三 | 13800138000 | - | 西湖区 | 文三路1号",
  )
  // An order number is no landline.
  inspect(
    fields_of("浙江省杭州市西湖区文三路1号 张三 863456789012"),
    content="- | - | - | 西湖区 | 文三路1号张三863456789012",
  )
}

///|
test "punctuation inside the address stays" {
  inspect(
    fields_of(
      "张三 13800138000 浙江省杭州市西湖区文三路1号 -1楼101",
    ),
    content="张三 | 13800138000 | - | 西湖区 | 文三路1号-1楼101",
  )
  inspect(
    fields_of(
      "张三 13800138000 浙江省杭州市西湖区文三路12号 ~14号",
    ),
    content="张三 | 13800138000 | - | 西湖区 | 文三路12号~14号",
  )
  inspect(
    fields_of(
      "张三 13800138000 浙江省杭州市西湖区文三路1号（ 3楼）",
    ),
    content="张三 | 13800138000 | - | 西湖区 | 文三路1号（3楼）",
  )
  inspect(
    @cnaddr.parse_contact("收货人：J. Smith 电话：13800138000").name.unwrap_or(
      "-",
    ),
    content="J. Smith",
  )
}

///|
test "extensions in more spellings" {
  inspect(
    fields_of(
      "浙江省杭州市西湖区文三路1号 0571-88888888-8001张三",
    ),
    content="张三 | 0571-88888888-8001 | - | 西湖区 | 文三路1号",
  )
  inspect(
    fields_of(
      "浙江省杭州市西湖区文三路1号 张三 (0571-88888888-801)",
    ),
    content="张三 | 0571-88888888-801 | - | 西湖区 | 文三路1号",
  )
  inspect(
    fields_of(
      "浙江省杭州市西湖区文三路1号 张三 0571-88888888-801/13800138000",
    ),
    content="张三 | 0571-88888888-801/13800138000 | - | 西湖区 | 文三路1号",
  )
  inspect(
    fields_of(
      "浙江省杭州市西湖区文三路1号 张三 0571-88888888 转 8001",
    ),
    content="张三 | 0571-88888888-8001 | - | 西湖区 | 文三路1号",
  )
  inspect(
    fields_of(
      "浙江省杭州市西湖区文三路1号 张三 13800138000转 1234",
    ),
    content="张三 | 13800138000-1234 | - | 西湖区 | 文三路1号",
  )
}

///|
test "labelled names written with spaces" {
  let name = (text : String) => {
    let contact = @cnaddr.parse_contact(text)
    "\{contact.name.unwrap_or("-")} | \{contact.address.format()}"
  }
  inspect(
    name("上海市徐汇区虹漕路461号 收货人：司马 相如"),
    content="司马相如 | 上海市徐汇区虹漕路461号",
  )
  inspect(
    name(
      "地址：上海市徐汇区虹漕路461号 收货人：李 小 明 13800138000",
    ),
    content="李小明 | 上海市徐汇区虹漕路461号",
  )
  // A place name begins the address.
  inspect(
    name("收货人：王 北京 朝阳区建国路88号 13800138000"),
    content="王 | 北京市朝阳区建国路88号",
  )
}

///|
test "a given name that ends in 收" {
  inspect(
    fields_of(
      "收货人：刘丰收 13800138000 浙江省杭州市西湖区文三路1号",
    ),
    content="刘丰收 | 13800138000 | - | 西湖区 | 文三路1号",
  )
  inspect(
    fields_of("刘丰收 13800138000 浙江省杭州市西湖区文三路1号"),
    content="刘丰收 | 13800138000 | - | 西湖区 | 文三路1号",
  )
}

///|
test "notes and estate names are not names" {
  inspect(
    fields_of(
      "浙江省杭州市西湖区文三路1号 张三 13800138000 易碎品",
    ),
    content="张三 | 13800138000 | - | 西湖区 | 文三路1号易碎品",
  )
  inspect(
    fields_of(
      "浙江省杭州市西湖区文三路1号 张三 13800138000 谢谢",
    ),
    content="张三 | 13800138000 | - | 西湖区 | 文三路1号谢谢",
  )
  inspect(
    fields_of("浙江省杭州市西湖区文三路 西湖·天地 13800138000"),
    content="- | 13800138000 | - | 西湖区 | 文三路西湖·天地",
  )
}

///|
test "labels written straight onto a name" {
  inspect(
    fields_of("收货人张三地址浙江省杭州市西湖区文三路1号"),
    content="张三 | - | - | 西湖区 | 文三路1号",
  )
  inspect(
    fields_of(
      "收货人张三邮编310012地址浙江省杭州市西湖区文三路1号",
    ),
    content="张三 | - | 310012 | 西湖区 | 文三路1号",
  )
  inspect(
    fields_of(
      "收货人张三，浙江省杭州市西湖区文三路1号邮编310012",
    ),
    content="张三 | - | 310012 | 西湖区 | 文三路1号",
  )
}

///|
test "numbers under a phone label in their normal form" {
  let contact = @cnaddr.parse_contact("张三 电话：138-001-38000")
  json_inspect(contact.phones, content=["13800138000"])
  let two = @cnaddr.parse_contact("张三 电话：10086-12345 13800138000")
  json_inspect(two.phones, content=["10086-12345", "13800138000"])
  debug_inspect(two.phone(), content="Some(\"13800138000\")")
}

///|
test "brackets around country and area codes" {
  let phones = (text : String) => @cnaddr.parse_contact(text).phones
  json_inspect(phones("+86(0571)88888888"), content=["0571-88888888"])
  json_inspect(phones("(0571)-88888888"), content=["0571-88888888"])
  json_inspect(phones("(+86)0571-88888888"), content=["0571-88888888"])
  json_inspect(phones("(86)13800138000"), content=["13800138000"])
  json_inspect(phones("138‑0013‑8000"), content=["13800138000"])
  json_inspect(phones("138–0013–8000"), content=["13800138000"])
}

///|
test "full-width digits and letters keep their spaces" {
  let detail = (text : String) => @cnaddr.parse_contact(text).address.detail
  inspect(
    detail("上海市徐汇区 虹漕路１２ ３４"),
    content="虹漕路１２ ３４",
  )
  inspect(
    detail("上海市徐汇区 Ｔｏｗｅｒ Ａ"),
    content="Ｔｏｗｅｒ Ａ",
  )
  inspect(
    detail("上海市徐汇区 👨‍👩‍👧 家"),
    content="👨‍👩‍👧家",
  )
}
