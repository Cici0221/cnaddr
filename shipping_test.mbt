///|
let parcels : Array[String] = [
  "张三 13800138000 浙江省杭州市西湖区文三路1号", "李四，杭州市西湖区文三路2号",
  "13900139000 杭州市西湖区文三路3号", "王五 1380013800 杭州市西湖区文三路4号",
  "赵六 13700137000 朝阳区建国路89号", "钱七 13600136000 重庆市开县人民路1号",
  "张三 138-0013-8000 杭州西湖区文三路 1 号", "孙八 13500135000 杭州市西湖区文三路1号",
]

///|
fn lines_with(batch : @cnaddr.Batch, issue : @cnaddr.Issue) -> Array[Int32] {
  batch.with_issue(issue).map(entry => entry.line)
}

///|
test "missing names and phones are issues of delivery details only" {
  let batch = @cnaddr.Batch::read(parcels, contacts=true)
  json_inspect(lines_with(batch, NoName), content=[3])
  json_inspect(lines_with(batch, NoPhone), content=[2])
  json_inspect(lines_with(batch, BadPhone), content=[4])
  let plain = @cnaddr.Batch::read(parcels)
  inspect(
    plain.count(NoName) + plain.count(NoPhone) + plain.count(BadPhone),
    content="0",
  )
}

///|
test "a house number is not a bad phone" {
  let batch = @cnaddr.Batch::read(
    [
      "李四 杭州市西湖区文三路2号1单元301", "李四 杭州市西湖区文三路2号 邮编310012",
    ],
    contacts=true,
  )
  inspect(batch.count(BadPhone), content="0")
  inspect(batch.count(NoPhone), content="2")
}

///|
test "the same parcel twice" {
  let batch = @cnaddr.Batch::read(parcels, contacts=true)
  // The same person at the same place, written differently. 孙八 lives
  // there too and is someone else.
  json_inspect(
    batch.duplicates().map(group => group.map(entry => entry.line)),
    content=[[1, 7]],
  )
  let none = @cnaddr.Batch::read(
    ["张三 13800138000", "张三 13800138000 到付"],
    contacts=true,
  )
  inspect(none.duplicates().length(), content="0")
}

///|
test "addresses alone are the same parcel when they are the same place" {
  let batch = @cnaddr.Batch::read([
    "杭州市西湖区文三路1号", "浙江杭州西湖区文三路1号", "杭州市西湖区文三路2号",
  ])
  json_inspect(
    batch.duplicates().map(group => group.map(entry => entry.line)),
    content=[[1, 2]],
  )
}

///|
fn one(
  line : String,
  contacts~ : Bool = true,
) -> (@cnaddr.Batch, @cnaddr.Entry) {
  let batch = @cnaddr.Batch::read([line], contacts~)
  (batch, batch.entries[0])
}

///|
fn first_choice(text : String, contacts~ : Bool = true) -> String {
  let (batch, entry) = one(text, contacts~)
  batch.choices(entry).get(0).map(fix => fix.line).unwrap_or("-")
}

///|
test "an ambiguous entry offers every reading, and each settles it" {
  let batch = @cnaddr.Batch::read(parcels, contacts=true)
  let entry = batch.with_issue(Ambiguous)[0]
  let choices = batch.choices(entry)
  inspect(
    choices[0].line,
    content="赵六 13700137000 北京市朝阳区建国路89号",
  )
  inspect(choices.length() > 1, content="true")
  for fix in choices {
    let again = @cnaddr.Batch::read([fix.line], contacts=true).entries[0]
    json_inspect(again.issues, content=[])
    inspect(
      again.contact.address.adcode() == Some(fix.region.adcode),
      content="true",
    )
    inspect(again.contact.name.unwrap_or("-"), content="赵六")
  }
  inspect(batch.choices(batch.entries[0]).length(), content="0")
}

///|
test "a fix changes the place names and nothing else" {
  // A name the parser does not take for one, a note, a broken phone, a
  // building written first: all stay where they are.
  inspect(
    first_choice("小明 13800138000 朝阳区建国路89号"),
    content="小明 13800138000 北京市朝阳区建国路89号",
  )
  inspect(
    first_choice("张三 1380013800 朝阳区建国路89号"),
    content="张三 1380013800 北京市朝阳区建国路89号",
  )
  inspect(
    first_choice("3号楼2单元 朝阳区建国路89号 张三 13800138000"),
    content="3号楼2单元 北京市朝阳区建国路89号 张三 13800138000",
  )
  inspect(
    first_choice(
      "收货人：小明 电话：010-88886666转12 地址：朝阳区建国路89号",
    ),
    content="收货人：小明 电话：010-88886666转12 地址：北京市朝阳区建国路89号",
  )
  // Read as addresses alone, the name and the phone are still there.
  inspect(
    first_choice("张三 13800138000 朝阳区建国路89号", contacts=false),
    content="张三 13800138000 北京市朝阳区建国路89号",
  )
}

///|
test "an old name is rewritten as today's" {
  let modern = (text : String) => {
    let (batch, entry) = one(text)
    batch.modern(entry).map(fix => fix.line).unwrap_or("-")
  }
  inspect(
    modern("急件！钱七 13600136000 重庆市开县人民路1号"),
    content="急件！钱七 13600136000 重庆市开州区人民路1号",
  )
  inspect(
    modern("张三 13800138000 浙江省杭州市西湖区文三路1号"),
    content="-",
  )
}

///|
test "a fix that would change nothing is not offered" {
  // Every choice and every modern line reads back as what it says.
  let texts = [
    "廊坊市广阳区", "河北省廊坊地区", "新疆塔城县新华路1号",
    "鼓楼区湖南路1号", "江干区九堡九盛路9号", "井陉矿区建设路1号",
  ]
  for text in texts {
    let (batch, entry) = one(text, contacts=false)
    for fix in batch.choices(entry) {
      let again = @cnaddr.Batch::read([fix.line]).entries[0]
      inspect(again.issues.contains(Ambiguous), content="false")
      inspect(fix.line != text, content="true")
    }
    if batch.modern(entry) is Some(fix) {
      let again = @cnaddr.Batch::read([fix.line]).entries[0]
      inspect(again.issues.contains(FormerName), content="false")
    }
  }
}

///|
test "a phone under its label is still checked" {
  let issues = (text : String) => one(text).1.issues.map(issue => issue.label())
  json_inspect(
    issues(
      "收货人：张三 电话：1380013800 地址：杭州市西湖区文三路1号",
    ),
    content=["电话可疑"],
  )
  json_inspect(issues("张三 138-0013-800 杭州市西湖区文三路1号"), content=[
    "电话可疑",
  ])
  json_inspect(issues("张三 010-88886666 杭州市西湖区文三路1号"), content=[])
  json_inspect(
    issues("张三 +86 13800138000 杭州市西湖区文三路1号"),
    content=[],
  )
  // Codes are not phone numbers gone wrong.
  json_inspect(
    issues("张三 13800138000 杭州市西湖区文三路1号 SF1380013800123"),
    content=[],
  )
}

///|
test "digits that went nowhere are pointed out" {
  let issues = (text : String) => one(text).1.issues.map(issue => issue.label())
  json_inspect(
    issues("张三 13800138000 3号楼 杭州市西湖区文三路1号"),
    content=["有没用上的数字"],
  )
  json_inspect(
    issues(
      "张三 13800138000 杭州市西湖区文三路1号3号楼2单元501 310012",
    ),
    content=[],
  )
}

///|
test "parcels to different townships or buildings are not the same" {
  let groups = (lines : Array[String], gazetteer : @cnaddr.Gazetteer) => {
    @cnaddr.Batch::read(lines, contacts=true, gazetteer~).duplicates().length()
  }
  let towns = @cnaddr.Gazetteer::standard().with_places([
    { adcode: "441900003", name: "长安镇", },
    { adcode: "441900004", name: "虎门镇", },
  ]) catch {
    _ => fail("places")
  }
  inspect(
    groups(
      [
        "张三 13800138000 东莞市长安镇振安路5号", "张三 13800138000 东莞市虎门镇振安路5号",
      ],
      towns,
    ),
    content="0",
  )
  inspect(
    groups(
      [
        "张三 13800138000 3号楼 杭州市西湖区文三路1号", "张三 13800138000 5号楼 杭州市西湖区文三路1号",
      ],
      @cnaddr.Gazetteer::standard(),
    ),
    content="0",
  )
  // No name and no phone: nothing says it is the same person.
  inspect(
    groups(
      ["杭州市西湖区文三路1号", "浙江杭州西湖区文三路1号"],
      @cnaddr.Gazetteer::standard(),
    ),
    content="0",
  )
}

///|
test "the table for the courier" {
  let batch = @cnaddr.Batch::read(
    [
      "张三 13800138000 浙江省杭州市西湖区文三路1号", "李四 010-88886666 北京市海淀区中关村大街27号",
      "王五 13900139000 湖北省仙桃市沔阳大道1号", "赵六 13700137000 东莞市长安镇振安路5号",
      "放门口",
    ],
    contacts=true,
    gazetteer=@cnaddr.Gazetteer::standard(),
  )
  inspect(
    batch.to_shipping_csv(),
    content=(
      #|收件人,电话,省,市,区县,详细地址,份数,备注,原文
      #|张三,13800138000,浙江省,杭州市,西湖区,文三路1号,1,,张三 13800138000 浙江省杭州市西湖区文三路1号
      #|李四,010-88886666,北京市,北京市,海淀区,中关村大街27号,1,,李四 010-88886666 北京市海淀区中关村大街27号
      #|王五,13900139000,湖北省,仙桃市,仙桃市,沔阳大道1号,1,,王五 13900139000 湖北省仙桃市沔阳大道1号
      #|赵六,13700137000,广东省,东莞市,,长安镇振安路5号,1,,赵六 13700137000 东莞市长安镇振安路5号
      #|,,,,,放门口,1,未识别 缺姓名 缺电话,放门口
      #|
    ),
  )
}

///|
test "what was waved through stays out of the notes" {
  let batch = @cnaddr.Batch::read(["张三 朝阳区"], contacts=true)
  let waived = (_ : @cnaddr.Entry, issue : @cnaddr.Issue) => {
    issue is (NoPhone | NoDetail)
  }
  inspect(
    batch.to_shipping_csv(waived~),
    content=(
      #|收件人,电话,省,市,区县,详细地址,份数,备注,原文
      #|张三,,北京市,北京市,朝阳区,,1,有歧义,张三 朝阳区
      #|
    ),
  )
}

///|
test "several orders in one parcel, and notes of the caller's own" {
  let batch = @cnaddr.Batch::read(
    [
      "张三 13800138000 新疆喀什地区疏勒县泰山路7号", "李四 13900139000 杭州市西湖区文三路1号",
    ],
    contacts=true,
  )
  let rows = batch.shipping_rows(
    copies=entry => if entry.line == 1 { 3 } else { 1 },
    notes=entry => if entry.line == 1 { ["要补运费"] } else { [] },
  )
  json_inspect(rows.map(row => row[6:8].to_owned()), content=[
    ["3", "要补运费"],
    ["1", ""],
  ])
  inspect(
    @cnaddr.Batch::shipping_header().length() == rows[0].length(),
    content="true",
  )
}

///|
fn left(text : String, contacts~ : Bool) -> String {
  one(text, contacts~).1.leftover()
}

///|
test "what stands before the address goes into the notes" {
  inspect(
    left(
      "放门卫 李四 13900139000 浙江省杭州市西湖区文三路2号",
      contacts=true,
    ),
    content="放门卫",
  )
  inspect(
    left(
      "阳光花园3号楼 张三 138 0013 8000 杭州市西湖区文三路1号",
      contacts=true,
    ),
    content="阳光花园3号楼",
  )
  // Names, labels, phone numbers and the postcode are in their own columns.
  inspect(
    left(
      "收货人：陈晓燕 电话：13612345678 地址：广东省深圳市南山区科技园",
      contacts=true,
    ),
    content="",
  )
  inspect(
    left(
      "李梅，139-1234-5678，310012，上海市徐汇区虹漕路461号",
      contacts=true,
    ),
    content="",
  )
  inspect(
    left(
      "张三 +86 13800138000 杭州市西湖区文三路1号",
      contacts=true,
    ),
    content="",
  )
  // After the address everything is the detail.
  inspect(
    left(
      "杭州市西湖区文三路1号 放门卫 张三 13800138000",
      contacts=true,
    ),
    content="",
  )
  inspect(left("放门口", contacts=true), content="")
  inspect(
    left("急件 朝阳区建国路89号", contacts=false),
    content="急件",
  )
  let batch = @cnaddr.Batch::read(
    ["放门卫 李四 13900139000 浙江省杭州市西湖区文三路2号"],
    contacts=true,
  )
  inspect(batch.shipping_rows()[0][7], content="放门卫")
}

///|
test "names and phones written without spaces stay out of the notes" {
  let a = "杭州市西湖区文三路2号"
  let lines = [
    "张三13800138000 \{a}",
    "收货人张三 13800138000 \{a}",
    "收货人张三电话13800138000地址\{a}",
    "电话13800138000 张三 \{a}",
    "张三-13800138000-\{a}",
    "张三 +8613800138000 \{a}",
    "张三 0571-88888888转123 \{a}",
    "邮编310012 张三 13800138000 \{a}",
  ]
  json_inspect(lines.map(line => left(line, contacts=true)), content=[
    "", "", "", "", "", "", "", "",
  ])
  // A building that happens to be digits of the phone number is kept.
  inspect(left("1-1 张三 13911112222 \{a}", contacts=true), content="1-1")
  // A name that contains a place name does not end the search early.
  inspect(
    left(
      "张杭州 13800138000 放门卫 杭州西湖区文三路2号",
      contacts=true,
    ),
    content="放门卫",
  )
}

///|
test "numbers that cannot be called are suspicious" {
  let issues = (text : String) => one(text).1.issues.map(issue => issue.label())
  let a = "杭州市西湖区文三路2号"
  for
    number in [
      "+86 1380013800", "12800138000", "13800138000000000", "0571-888888",
    ] {
    json_inspect(
      issues("收货人：张三 电话：\{number} 地址：\{a}"),
      content=["电话可疑"],
    )
  }
  for number in ["13800138000", "0571-88888888", "4008001234", "95588"] {
    json_inspect(
      issues("收货人：张三 电话：\{number} 地址：\{a}"),
      content=[],
    )
  }
}

///|
test "parcels to different buildings written first are not the same" {
  let a = "杭州市西湖区文三路1号"
  let groups = (lines : Array[String], contacts : Bool) => {
    @cnaddr.Batch::read(lines, contacts~).duplicates().length()
  }
  inspect(
    groups(
      ["张三 13800138000 12号楼 \{a}", "张三 13800138000 21号楼 \{a}"],
      true,
    ),
    content="0",
  )
  inspect(
    groups(
      ["张三 13800138000 A座 \{a}", "张三 13800138000 B座 \{a}"],
      true,
    ),
    content="0",
  )
  inspect(
    groups(["A座 \{a}", "B座 \{a}", "三号楼 \{a}"], false),
    content="0",
  )
  inspect(groups(["A座 \{a}", "a座 \{a}"], false), content="1")
}

///|
test "a place name in a note does not start the address" {
  let read = (text : String) => {
    let contact = @cnaddr.parse_contact(text)
    "\{contact.before} | \{contact.address.format()}"
  }
  inspect(
    read("重庆火锅底料 张三 13800138000 重庆市开县建国路89号"),
    content="重庆火锅底料 | 重庆市开州区建国路89号",
  )
  inspect(
    read("开县客户 张三 13800138000 开县建国路89号"),
    content="开县客户 | 重庆市开州区建国路89号",
  )
  // An address in two parts stays one address.
  inspect(
    read("南京市湖南路1号 张三 13800138000 鼓楼区"),
    content=" | 江苏省南京市鼓楼区湖南路1号",
  )
  inspect(
    read(
      "所在地区：广东省深圳市南山区 收货人：李雷 详细地址：科技园南区1栋",
    ),
    content=" | 广东省深圳市南山区科技园南区1栋",
  )
  // Of two addresses in one text the first is still the one that is read.
  inspect(
    read(
      "山东省青岛市东海西路17号海信大厦22楼；广东省佛山市顺德区容港路8号",
    ),
    content=" | 山东省青岛市东海西路17号海信大厦22楼广东省佛山市顺德区容港路8号",
  )
  // Now that the address is read right, the old name can be replaced.
  let (batch, entry) = one(
    "重庆火锅底料 张三 13800138000 重庆市开县建国路89号",
  )
  inspect(
    batch.modern(entry).map(fix => fix.line).unwrap_or("-"),
    content="重庆火锅底料 张三 13800138000 重庆市开州区建国路89号",
  )
}

///|
test "a note before the address does not make it another parcel" {
  let a = "杭州市西湖区文三路1号"
  let groups = (lines : Array[String]) => {
    @cnaddr.Batch::read(lines, contacts=true).duplicates().length()
  }
  inspect(
    groups(["张三 13800138000 \{a}", "放门卫 张三 13800138000 \{a}"]),
    content="1",
  )
  inspect(
    groups([
      "急件 张三 13800138000 \{a}",
      "放门卫 张三 13800138000 \{a}",
    ]),
    content="1",
  )
  inspect(
    groups(["张三 13800138000 \{a}", "三号楼 张三 13800138000 \{a}"]),
    content="0",
  )
}

///|
test "an address written in parts is not cut at a later part" {
  let read = (text : String) => {
    let contact = @cnaddr.parse_contact("张三 13800138000 \{text}")
    "\{contact.before} | \{contact.address.format()}"
  }
  inspect(
    read("上海市 淮海中路333号瑞安广场2509室"),
    content=" | 上海市淮海中路333号瑞安广场2509室",
  )
  inspect(
    read("徐州市 新城区 元和路1号"),
    content=" | 江苏省徐州市新城区元和路1号",
  )
  inspect(
    read("东莞市 东城区 科技园8号"),
    content=" | 广东省东莞市东城区科技园8号",
  )
  inspect(
    read("昆山市 前进路 昆山市政府"),
    content=" | 江苏省苏州市昆山市前进路昆山市政府",
  )
  inspect(
    read("北京 北京市 朝阳区 建国路89号"),
    content=" | 北京市朝阳区建国路89号",
  )
  inspect(
    read("广东 深圳 南山区 科技园"),
    content=" | 广东省深圳市南山区科技园",
  )
}

///|
test "service numbers with an extension, and list numbers" {
  let issues = (text : String) => one(text).1.issues.map(issue => issue.label())
  let a = "杭州市西湖区文三路2号"
  json_inspect(
    issues("收货人：张三 电话：400-888-8888转1 地址：\{a}"),
    content=[],
  )
  json_inspect(issues("张三 008613800138000 \{a}"), content=[])
  let (_, entry) = one("3、张三 13800138000 \{a}")
  inspect(entry.contact.name.unwrap_or("-"), content="张三")
  inspect(entry.leftover(), content="")
  inspect(
    one("1.5米长的货 张三 13800138000 \{a}").1.text.has_prefix("1.5"),
    content="true",
  )
}

///|
test "a fix finds the address behind a note with the same name" {
  let (batch, entry) = one(
    "开县客户 张三 13800138000 开县建国路89号",
  )
  inspect(
    batch.modern(entry).map(fix => fix.line).unwrap_or("-"),
    content="开县客户 张三 13800138000 重庆市开州区建国路89号",
  )
  let (batch, entry) = one(
    "朝阳区客户 张三 13800138000 朝阳区建国路89号",
  )
  inspect(
    batch.choices(entry).get(0).map(fix => fix.line).unwrap_or("-"),
    // 朝阳区 is written out in full, so the note is read as where the
    // address begins, and the city is put there.
    content="北京市朝阳区客户 张三 13800138000 朝阳区建国路89号",
  )
}

///|
test "only words to the courier are ignored when comparing parcels" {
  let a = "杭州市西湖区文三路1号"
  let groups = (first : String, second : String) => {
    @cnaddr.Batch::read(
      ["\{first} 张三 13800138000 \{a}", "\{second} 张三 13800138000 \{a}"],
      contacts=true,
    )
    .duplicates()
    .length()
  }
  inspect(groups("放门卫", "急件"), content="1")
  inspect(groups("送货上楼", "放快递柜"), content="1")
  inspect(groups("东门", "西门"), content="0")
  inspect(groups("财务部", "人事部"), content="0")
  inspect(groups("苹果", "香蕉"), content="0")
}

///|
test "longer remarks, remarks with a count, and a wrong second number" {
  let read = (text : String) => {
    let contact = @cnaddr.parse_contact(text)
    "\{contact.before} | \{contact.address.format()}"
  }
  inspect(
    read(
      "新疆大枣2箱 张三 13800138000 新疆乌鲁木齐市天山区解放路1号",
    ),
    content="新疆大枣2箱 | 新疆维吾尔自治区乌鲁木齐市天山区解放路1号",
  )
  inspect(
    read(
      "上海分公司同事代收的包裹 张三 13800138000 北京市朝阳区建国路89号",
    ),
    content="上海分公司同事代收的包裹 | 北京市朝阳区建国路89号",
  )
  // A part with a house number is an address, not a remark.
  inspect(
    read(
      "上海市淮海中路333号 张三 13800138000 北京市朝阳区建国路89号",
    ),
    content=" | 上海市淮海中路333号北京市朝阳区建国路89号",
  )
  let issues = (text : String) => one(text).1.issues.map(issue => issue.label())
  json_inspect(
    issues("张三 杭州市西湖区文三路1号 13800138000/139001390"),
    content=["电话可疑"],
  )
  json_inspect(
    issues("张三 13800138000 杭州市西湖区文三路1号1单元1301"),
    content=[],
  )
}

///|
test "today's name of an old prefecture is not ambiguous" {
  inspect(
    @cnaddr.parse("河北省廊坊市广阳路1号").is_ambiguous(),
    content="false",
  )
  let (batch, entry) = one(
    "张三 13800138000 河北省廊坊地区广阳路1号",
  )
  inspect(
    batch.modern(entry).map(fix => fix.line).unwrap_or("-"),
    content="张三 13800138000 河北省廊坊市广阳路1号",
  )
}

///|
test "the first of two addresses is the one that is read" {
  let read = (text : String) => {
    let contact = @cnaddr.parse_contact(text)
    contact.address.region().map(r => r.full_name()).unwrap_or("-")
  }
  let t = "张三 13800138000"
  inspect(
    read(
      "昆山市花桥国际商务中心 \{t} 上海市徐汇区虹漕路461号",
    ),
    content="江苏省苏州市昆山市",
  )
  inspect(
    read(
      "浦东新区陆家嘴环球金融中心 \{t} 北京市朝阳区建国路89号",
    ),
    content="上海市浦东新区",
  )
  inspect(
    read(
      "江阴市人民医院住院部 \{t} 江苏省南京市鼓楼区湖南路1号",
    ),
    content="江苏省无锡市江阴市",
  )
  inspect(
    read("四川省成都市 \{t} 北京市朝阳区建国路89号"),
    content="四川省成都市",
  )
  inspect(
    read(
      "苏州高新区苏高新软件园 \{t} 浙江杭州西湖区西溪路525号",
    ),
    content="江苏省苏州市",
  )
  // Goods named after a place are remarks.
  for
    goods in [
      "新疆果园直发", "云南古镇鲜花饼", "杭州楼外楼醋鱼", "五常大米10kg",
    ] {
    inspect(
      read("\{goods} \{t} 江苏省南京市鼓楼区湖南路1号"),
      content="江苏省南京市鼓楼区",
    )
  }
}

///|
test "room numbers and order numbers are not second phone numbers" {
  let issues = (text : String) => one(text).1.issues.map(issue => issue.label())
  let a = "张三 13800138000 杭州市西湖区文三路1号"
  for
    tail in [
      "16-2-1601-02", "1501-1502-1503室", "18栋1801-1802-1803", "订单号1712345678901",
      "微信1390013900",
    ] {
    json_inspect(issues("\{a}\{tail}"), content=[])
  }
  json_inspect(
    issues(
      "新疆大枣2箱 张三 13800138000 新疆乌鲁木齐市天山区解放路1号",
    ),
    content=[],
  )
  json_inspect(
    issues("3号楼 张三 13800138000 杭州市西湖区文三路1号"),
    content=["有没用上的数字"],
  )
}

///|
test "old texts keep their old meanings, and 伊犁 its two prefectures" {
  let address = @cnaddr.parse("江苏省淮阴市淮安市镇淮楼路1号")
  json_inspect(address.alternatives.map(r => r.name), content=["淮安区"])
  let address = @cnaddr.parse(
    "新疆伊犁哈萨克自治州塔城地区乌苏市1号",
  )
  inspect(
    address.format(),
    content="新疆维吾尔自治区塔城地区乌苏市1号",
  )
}
