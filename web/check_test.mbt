///|
let place : String = "杭州市西湖区文三路1号"

///|
/// What the page sends for one holding.
fn held_line(
  line : Int32,
  copies : Int32,
  names : Array[String],
  notes : Array[String],
) -> String {
  "\{line}\t\{copies}\t\{names.join("、")}\t\{notes.join("\u{1f}")}"
}

///|
/// The labels of what is to settle about one entry of `check`'s result.
fn issues_of(entry : Json) -> Json {
  match entry {
    { "issues": issues, .. } => issues
    _ => Json::null()
  }
}

///|
fn csv(waived : String, held : String) -> String {
  @utf8.decode_lossy(@web.table("csv", waived, held), ignore_bom=true)
}

///|
test "merging on the page, then the table" {
  let text = "张三 13800138000 \{place}\n放门卫 李四 13800138000 13900139000 \{place}\n王五 13700137000 \{place}9"
  let _ = @web.check(text, false, true, "", "")
  let merged = @json.parse(@web.merge("1,2", "", false))
  json_inspect(merged, content={
    "keeper": 1,
    "dropped": [2],
    "holding": {
      "copies": 2,
      "names": ["李四"],
      "notes": ["放门卫", "另一个电话13900139000"],
    },
  })
  // The page blanks the dropped line and reads the text again.
  let _ = @web.check(
    "张三 13800138000 \{place}\n\n王五 13700137000 \{place}9",
    false,
    true,
    "",
    "",
  )
  let held = held_line(1, 2, ["李四"], [
    "放门卫", "另一个电话13900139000",
  ])
  inspect(
    csv("", held),
    content=(
      #|收件人,电话,省,市,区县,详细地址,份数,备注,原文
      #|张三,13800138000,浙江省,杭州市,西湖区,文三路1号,2,含李四的 放门卫 另一个电话13900139000,张三 13800138000 杭州市西湖区文三路1号
      #|王五,13700137000,浙江省,杭州市,西湖区,文三路1号9,1,,王五 13700137000 杭州市西湖区文三路1号9
      #|
    ),
  )
}

///|
test "lines that are not in the batch are passed over" {
  let _ = @web.check("张三 13800138000 \{place}", false, true, "", "")
  inspect(@web.merge("7,9", "", false), content="null")
  inspect(
    @web.merge("1,9,x", "", false).contains("\"dropped\":[]"),
    content="true",
  )
}

///|
test "holdings the page sends wrongly are skipped" {
  let _ = @web.check("张三 13800138000 \{place}", false, true, "", "")
  // Too few fields, a line that is not a number, a count that is not one.
  let held = "1\t2\n" + "x\t2\t\t\n" + held_line(1, 3, [], [])
  inspect(csv("", held).contains(",3,,张三"), content="true")
  inspect(csv("", "1\t多\t\t").contains(",1,,张三"), content="true")
}

///|
test "rules and what was waved through reach the table" {
  let text = "张三 13800138000 新疆喀什地区疏勒县泰山路7号\n李四 13900139000 城关区中山路1号"
  let rules = "新疆维吾尔自治区=要补运费\n西藏自治区=不发货地区\n浙江省=别的"
  let found = @json.parse(@web.check(text, false, true, rules, ""))
  guard found is { "todo": Array(todo), .. } else { fail("no todo") }
  json_inspect(todo.map(issues_of), content=[["要补运费"], ["有歧义"]])
  // Once the ambiguity is waved through, the rule for the guess applies.
  let waived = "有歧义|李四 13900139000 城关区中山路1号"
  let again = @json.parse(@web.check(text, false, true, rules, waived))
  guard again is { "todo": Array(todo), .. } else { fail("no todo") }
  json_inspect(issues_of(todo[1]), content=["有歧义", "不发货地区"])
  // Let through against the rule, the parcel is no longer marked; the
  // extra fee stays, to charge by.
  let all = waived +
    "\n不发货地区|李四 13900139000 城关区中山路1号\n要补运费|张三 13800138000 新疆喀什地区疏勒县泰山路7号"
  let table = csv(all, "")
  inspect(table.contains("泰山路7号,1,要补运费,"), content="true")
  inspect(table.contains("不发货地区"), content="false")
}

///|
test "the three kinds of file, and none for an unknown kind" {
  let _ = @web.check("张三 13800138000 \{place}", false, true, "", "")
  let starts = (kind : String) => {
    let bytes = @web.table(kind, "", "")
    if bytes.length() < 3 {
      "empty"
    } else {
      "\{bytes[0].to_int()} \{bytes[1].to_int()} \{bytes[2].to_int()}"
    }
  }
  // P K, P K, and the byte order mark.
  inspect(starts("xlsx"), content="80 75 3")
  inspect(starts("kuaidi100"), content="80 75 3")
  inspect(starts("csv"), content="239 187 191")
  inspect(starts("pdf"), content="empty")
}
