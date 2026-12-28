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
