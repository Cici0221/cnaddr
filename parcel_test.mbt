///|
fn details(lines : Array[String]) -> @cnaddr.Batch {
  @cnaddr.Batch::read(lines, contacts=true)
}

///|
let place : String = "杭州市西湖区文三路1号"

///|
test "the parcel goes under the first entry with a name" {
  let batch = details([
    "13800138000 \{place}",
    "张三 13800138000 \{place}",
    "李四 13800138000 \{place}",
  ])
  guard @cnaddr.merge_parcels(batch.entries) is Some(merged) else {
    fail("empty")
  }
  inspect(merged.keeper.line, content="2")
  json_inspect(merged.dropped.map(entry => entry.line), content=[1, 3])
  json_inspect(merged.holding, content={
    "copies": 3,
    "names": ["李四"],
    "notes": [],
  })
  // Without any name it is the first.
  let nameless = details(["13800138000 \{place}", "138-0013-8000 \{place}"])
  inspect(
    @cnaddr.merge_parcels(nameless.entries).map(m => m.keeper.line).unwrap_or(0),
    content="1",
  )
  inspect(@cnaddr.merge_parcels([]) is None, content="true")
}

///|
test "nothing the other lines say is lost" {
  let batch = details([
    "张三 13800138000 \{place}",
    "放门卫 张三 13800138000 13900139000 \{place}",
    "急件 张三 13800138000 \{place}",
  ])
  guard @cnaddr.merge_parcels(batch.entries) is Some(merged) else {
    fail("empty")
  }
  json_inspect(merged.holding, content={
    "copies": 3,
    "names": [],
    "notes": ["放门卫", "另一个电话13900139000", "急件"],
  })
  // The same order entered twice is still one order.
  guard @cnaddr.merge_parcels(batch.entries, as_one=true) is Some(once) else {
    fail("empty")
  }
  inspect(once.holding.copies, content="1")
  json_inspect(once.holding.notes, content=[
    "放门卫", "另一个电话13900139000", "急件",
  ])
}

///|
test "a line that already holds a parcel brings it along" {
  let batch = details([
    "张三 13800138000 \{place}",
    "张三 138-0013-8000 \{place}",
  ])
  let held = (entry : @cnaddr.Entry) => {
    if entry.line == 2 {
      @cnaddr.Holding::{
        copies: 2,
        names: ["李四", "张三"],
        notes: ["放门卫"],
      }
    } else {
      @cnaddr.Holding::single()
    }
  }
  guard @cnaddr.merge_parcels(batch.entries, held~) is Some(merged) else {
    fail("empty")
  }
  // 张三 is the recipient and not listed as being in their own parcel.
  json_inspect(merged.holding, content={
    "copies": 3,
    "names": ["李四"],
    "notes": ["放门卫"],
  })
}

///|
test "the notes name the others, not the recipient" {
  let holding = @cnaddr.Holding::{
    copies: 2,
    names: ["李四", "王五"],
    notes: ["放门卫"],
  }
  json_inspect(holding.remarks(recipient=Some("张三")), content=[
    "含李四、王五的", "放门卫",
  ])
  // The recipient was corrected to 李四 after the orders were put together.
  json_inspect(holding.remarks(recipient=Some("李四")), content=[
    "含王五的", "放门卫",
  ])
  json_inspect(@cnaddr.Holding::single().remarks(recipient=None), content=[])
  inspect(@cnaddr.Holding::single().is_single(), content="true")
  inspect(holding.is_single(), content="false")
}

///|
test "a rule for a province waits until the province is known" {
  let rules : Map[String, @cnaddr.Rule] = {
    "西藏自治区": NoDelivery,
    "新疆维吾尔自治区": ExtraFee,
  }
  let batch = details([
    "张三 13800138000 新疆喀什地区疏勒县泰山路7号",
    "李四 13900139000 城关区中山路1号",
    "王五 13700137000 \{place}",
    "放门口",
  ])
  let rule = (line : Int32, settled : Bool) => {
    batch.entries[line - 1]
    .rule(rules, settled~)
    .map(r => r.label())
    .unwrap_or("-")
  }
  inspect(rule(1, false), content="要补运费")
  // 城关区 is first read as 拉萨's, but may be 兰州's.
  inspect(rule(2, false), content="-")
  inspect(rule(2, true), content="不发货地区")
  inspect(rule(3, false), content="-")
  inspect(rule(4, true), content="-")
  inspect(
    @cnaddr.Rule::from_label("要补运费") == Some(ExtraFee),
    content="true",
  )
  inspect(@cnaddr.Rule::from_label("别的") is None, content="true")
}

///|
test "the layout of the kuaidi100 template" {
  let batch = details([
    "张三 13800138000 北京市朝阳区建国路89号",
    "放门卫 李四 010-88886666 湖北省仙桃市沔阳大道1号",
    "王五 13700137000 \{place}",
  ])
  inspect(@cnaddr.Batch::kuaidi100_header().length(), content="10")
  json_inspect(
    batch.kuaidi100_rows(copies=entry => if entry.line == 3 { 2 } else { 1 }),
    content=[
      [
        "张三", "13800138000", "", "北京市朝阳区建国路89号", "", "",
        "", "", "", "",
      ],
      [
        "李四", "010-88886666", "", "湖北省仙桃市沔阳大道1号", "", "",
        "放门卫", "", "", "",
      ],
      [
        "王五", "13700137000", "", "浙江省杭州市西湖区文三路1号",
        "", "", "2份", "", "", "",
      ],
    ],
  )
}

///|
test "what the kept line says itself is not carried in again" {
  // Lines 2 and 3 were put together first, and line 2 held the note of
  // line 3. Then line 1, which says the same, became the keeper.
  let batch = details([
    "放门卫 张三 13800138000 13900139000 \{place}",
    "张三 13800138000 \{place}",
  ])
  let held = (entry : @cnaddr.Entry) => {
    if entry.line == 2 {
      @cnaddr.Holding::{
        copies: 2,
        names: [],
        notes: ["放门卫", "另一个电话13900139000", "急件"],
      }
    } else {
      @cnaddr.Holding::single()
    }
  }
  guard @cnaddr.merge_parcels(batch.entries, held~) is Some(merged) else {
    fail("empty")
  }
  inspect(merged.keeper.line, content="1")
  json_inspect(merged.holding, content={
    "copies": 3,
    "names": [],
    "notes": ["急件"],
  })
}

///|
test "the spreadsheets for the courier" {
  let batch = details([
    "张三 13800138000 \{place}",
    "李四 13900139000 \{place}9",
  ])
  let plain = batch.to_xlsx(copies=entry => if entry.line == 1 { 2 } else { 1 })
  let template = batch.to_xlsx(kuaidi100=true)
  // Both are zip archives, and the template has three sheets to one.
  inspect(
    plain[0].to_int() == 'P'.to_int() && template[0].to_int() == 'P'.to_int(),
    content="true",
  )
  let text = (bytes : Bytes) => @utf8.decode_lossy(bytes)
  inspect(text(plain).contains("<c r=\"G2\"><v>2</v></c>"), content="true")
  inspect(text(plain).contains("xl/worksheets/sheet2.xml"), content="false")
  inspect(text(template).contains("xl/worksheets/sheet3.xml"), content="true")
  inspect(text(template).contains("KD100FORSENT"), content="true")
  inspect(text(template).contains("收件人地址"), content="true")
}
