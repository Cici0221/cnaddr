///|
/// Reads an archive back the way an unzip program does, from the
/// directory at its end, and returns each path with its text. Checks the
/// sizes and the checksum of every file on the way.
fn unzip(bytes : Bytes) -> Array[(String, String)] raise {
  let u16 = (at : Int32) => bytes[at].to_int() | (bytes[at + 1].to_int() << 8)
  let u32 = (at : Int32) => u16(at) | (u16(at + 2) << 16)
  let end = bytes.length() - 22
  assert_eq(u32(end), 0x06054B50)
  let count = u16(end + 10)
  let mut at = u32(end + 16)
  let out : Array[(String, String)] = []
  for _ in 0..<count {
    assert_eq(u32(at), 0x02014B50)
    let crc = u32(at + 16)
    let size = u32(at + 24)
    let path_length = u16(at + 28)
    let entry_at = u32(at + 42)
    let path = @utf8.decode(bytes[at + 46:at + 46 + path_length])
    // The local header repeats the directory entry.
    assert_eq(u32(entry_at), 0x04034B50)
    assert_eq(u32(entry_at + 14), crc)
    assert_eq(u32(entry_at + 18), size)
    assert_eq(u16(entry_at + 26), path_length)
    let start = entry_at + 30 + path_length
    let data = bytes[start:start + size].to_owned()
    assert_eq(@xlsx.checksum(data).reinterpret_as_int(), crc)
    out.push((path, @utf8.decode(data)))
    at += 46 + path_length
  }
  assert_eq(at, end)
  out
}

///|
test "the checksum is the CRC-32 of zip archives" {
  // The check value every description of CRC-32 gives.
  inspect(@xlsx.checksum(b"123456789"), content="3421780262")
  inspect(@xlsx.checksum(b""), content="0")
}

///|
test "a workbook is a zip archive of the parts a spreadsheet looks for" {
  let bytes = @xlsx.write([
    @xlsx.Sheet::of_text("发货表", [
      ["收件人", "电话"],
      ["张三", "013800138000"],
    ]),
  ])
  let files = unzip(bytes)
  json_inspect(files.map(file => file.0), content=[
    "[Content_Types].xml", "_rels/.rels", "xl/workbook.xml", "xl/_rels/workbook.xml.rels",
    "xl/worksheets/sheet1.xml",
  ])
  inspect(
    files[4].1,
    content=(
      #|<?xml version="1.0" encoding="UTF-8" standalone="yes"?><worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"><sheetData><row r="1"><c r="A1" t="inlineStr"><is><t xml:space="preserve">收件人</t></is></c><c r="B1" t="inlineStr"><is><t xml:space="preserve">电话</t></is></c></row><row r="2"><c r="A2" t="inlineStr"><is><t xml:space="preserve">张三</t></is></c><c r="B2" t="inlineStr"><is><t xml:space="preserve">013800138000</t></is></c></row></sheetData></worksheet>
    ),
  )
  inspect(
    files[2].1.contains(
      "<sheet name=\"发货表\" sheetId=\"1\" r:id=\"rId1\"/>",
    ),
    content="true",
  )
}

///|
test "the same sheets give the same bytes" {
  let sheets = [@xlsx.Sheet::of_text("a", [["x"]])]
  inspect(@xlsx.write(sheets) == @xlsx.write(sheets), content="true")
}

///|
test "text is escaped, cleaned and cut" {
  let cell = (text : String) => {
    let files = unzip(@xlsx.write([@xlsx.Sheet::of_text("s", [[text]])]))
    files[4].1
  }
  inspect(
    cell("A&B <1> \"q\"").contains(">A&amp;B &lt;1&gt; &quot;q&quot;<"),
    content="true",
  )
  // A control character and U+FFFE cannot stand in XML.
  inspect(cell("a\u{01}b\u{FFFE}c").contains(">abc<"), content="true")
  inspect(cell("=1+1").contains("t=\"inlineStr\""), content="true")
  let long = String::make(40000, 'x')
  inspect(cell(long).contains(String::make(32767, 'x') + "<"), content="true")
  inspect(cell(long).contains(String::make(32768, 'x')), content="false")
  // The limit counts UTF-16 units: 20,000 of these would be 40,000.
  let faces = cell(String::make(20000, '😀'))
  inspect(faces.contains(String::make(16383, '😀') + "<"), content="true")
  inspect(faces.contains(String::make(16384, '😀')), content="false")
  // An empty cell is not written at all.
  inspect(cell("").contains("<c "), content="false")
}

///|
test "a column of counts becomes numbers below its header" {
  let sheet = @xlsx.Sheet::of_text("s", [
    ["份数", "名"],
    ["2", "a"],
    ["两", "b"],
    ["0012", "c"],
  ]).with_numbers(0)
  let xml = unzip(@xlsx.write([sheet]))[4].1
  inspect(xml.contains("<c r=\"A2\"><v>2</v></c>"), content="true")
  inspect(xml.contains("<c r=\"A4\"><v>12</v></c>"), content="true")
  // The header and what is not a number stay text.
  inspect(xml.contains("<c r=\"A1\" t=\"inlineStr\">"), content="true")
  inspect(xml.contains("<c r=\"A3\" t=\"inlineStr\">"), content="true")
  inspect(xml.contains("<c r=\"B2\" t=\"inlineStr\">"), content="true")
}

///|
test "columns beyond Z, and marks below the rows" {
  let wide : Array[String] = Array::makei(28, i => "c\{i}")
  let sheet = @xlsx.Sheet::new(
    "s",
    [wide.map(text => @xlsx.Cell::Text(text))],
    marks=[("X6", Text("mark")), ("AB9", Number(7))],
  )
  let xml = unzip(@xlsx.write([sheet]))[4].1
  inspect(xml.contains("<c r=\"Z1\""), content="true")
  inspect(xml.contains("<c r=\"AA1\""), content="true")
  inspect(xml.contains("<c r=\"AB1\""), content="true")
  inspect(
    xml.contains("<row r=\"6\"><c r=\"X6\" t=\"inlineStr\">"),
    content="true",
  )
  inspect(
    xml.contains("<row r=\"9\"><c r=\"AB9\"><v>7</v></c></row>"),
    content="true",
  )
}

///|
test "several sheets are listed in order" {
  let files = unzip(
    @xlsx.write([
      @xlsx.Sheet::of_text("Sheet1", [["a"]]),
      @xlsx.Sheet::of_text("Sheet2", []),
      @xlsx.Sheet::new("Sheet3", [], marks=[("X6", Text("KD100FORSENT"))]),
    ]),
  )
  inspect(files.length(), content="7")
  inspect(files[6].0, content="xl/worksheets/sheet3.xml")
  inspect(files[5].1.contains("<sheetData></sheetData>"), content="true")
  inspect(
    files[3].1.contains("Target=\"worksheets/sheet3.xml\""),
    content="true",
  )
}

///|
test "what cannot be written is refused" {
  let fails = (sheets : Array[@xlsx.Sheet]) => {
    try {
      let _ = @xlsx.write(sheets)
      "written"
    } catch {
      @xlsx.NoSheets => "no sheets"
      @xlsx.BadSheetName(name~) => "bad name \{name}"
      @xlsx.BadMark(reference~) => "bad mark \{reference}"
      @xlsx.TooManySheets(count~) => "too many sheets \{count}"
    }
  }
  let named = (name : String) => @xlsx.Sheet::of_text(name, [["a"]])
  inspect(fails([]), content="no sheets")
  inspect(fails([named("")]), content="bad name ")
  inspect(fails([named("a/b")]), content="bad name a/b")
  inspect(
    fails([named(String::make(32, 'n'))]).has_prefix("bad name"),
    content="true",
  )
  inspect(fails([named("x"), named("x")]), content="bad name x")
  let marked = (reference : String) => {
    @xlsx.Sheet::new("s", [[Text("a")], [Text("b")]], marks=[
      (reference, Text("m")),
    ])
  }
  // Inside the rows, not a reference, and a row of zero.
  inspect(fails([marked("A2")]), content="bad mark A2")
  inspect(fails([marked("6X")]), content="bad mark 6X")
  inspect(fails([marked("A0")]), content="bad mark A0")
  inspect(fails([marked("A3")]), content="written")
  // Leading zeros, and beyond the last column and row.
  inspect(fails([marked("X0006")]), content="bad mark X0006")
  inspect(fails([marked("XFE9")]), content="bad mark XFE9")
  inspect(fails([marked("XFD9")]), content="written")
  inspect(fails([marked("A1048577")]), content="bad mark A1048577")
  // Names that differ only in case, apostrophes at the ends, control characters.
  inspect(fails([named("Sheet1"), named("sheet1")]), content="bad name sheet1")
  inspect(fails([named("'a'")]), content="bad name 'a'")
  inspect(fails([named("a\u{01}b")]).has_prefix("bad name"), content="true")
  // Sixteen characters outside the basic plane are 32 UTF-16 units.
  inspect(
    fails([named(String::make(16, '😀'))]).has_prefix("bad name"),
    content="true",
  )
  inspect(fails([named("it's")]), content="written")
}
