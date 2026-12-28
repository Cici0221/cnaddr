///|
/// What one cell of a sheet holds.
#derive(Eq, Debug)
pub(all) enum Cell {
  /// Text, kept as text whatever it looks like: a phone number keeps its
  /// leading zero and "=1+1" is not a formula.
  Text(String)
  /// A whole number, which a spreadsheet can add up.
  Number(Int32)
  /// Nothing.
  Empty
}

///|
/// One sheet of a workbook: rows of cells from the top, and single cells
/// placed by reference.
pub struct Sheet {
  name : String
  rows : Array[Array[Cell]]
  /// Cells outside the rows, as `("X6", Text("…"))`. Some upload pages
  /// look for a mark in a fixed cell.
  marks : Array[(String, Cell)]
}

///|
/// Why a workbook could not be written.
#derive(Eq, Debug)
pub(all) suberror XlsxError {
  /// A workbook needs at least one sheet.
  NoSheets
  /// A sheet name is empty, longer than 31 UTF-16 units, repeated in
  /// any letter case, begins or ends with an apostrophe, or has a control
  /// character or one of `[ ] : * ? / \`.
  BadSheetName(name~ : String)
  /// A mark is not a cell reference such as "X6", lies beyond the last
  /// column (XFD) or row (1048576) of a sheet, or lies inside the rows of
  /// its sheet or not below the mark before it.
  ///
  /// The same is raised for a row with more cells than a sheet has
  /// columns, with the reference of the first cell too many.
  BadMark(reference~ : String)
  /// More sheets than one archive can list.
  TooManySheets(count~ : Int32)
}

///|
/// The most characters a spreadsheet takes in one cell.
const CELL_LIMIT : Int32 = 32767

///|
/// The most UTF-16 units of a sheet name.
const NAME_LIMIT : Int32 = 31

///|
/// The number of columns and of rows in a sheet.
const COLUMNS : Int32 = 16384

///|
const ROWS : Int32 = 1048576

///|
/// The most sheets of a workbook; an archive lists at most 65535 files,
/// and a workbook has four besides its sheets.
const MOST_SHEETS : Int32 = 65000

///|
/// A sheet of the given rows.
pub fn Sheet::new(
  name : String,
  rows : Array[Array[Cell]],
  marks~ : Array[(String, Cell)] = [],
) -> Sheet {
  { name, rows, marks, }
}

///|
/// A sheet whose cells are all text, from rows of strings. Empty strings
/// become empty cells.
pub fn Sheet::of_text(name : String, rows : Array[Array[String]]) -> Sheet {
  let cells = rows.map(row => {
    row.map(text => if text == "" { Empty } else { Text(text) })
  })
  Sheet::new(name, cells)
}

///|
/// The same sheet with the cells of one column, below the first row, as
/// numbers where they are written as whole numbers of up to nine digits.
/// The first row is the header and stays text.
pub fn Sheet::with_numbers(self : Sheet, column : Int32) -> Sheet {
  let rows = self.rows.mapi((r, row) => {
    row.mapi((c, cell) => {
      match cell {
        Text(text) if r > 0 && c == column =>
          match whole_number(text) {
            Some(n) => Number(n)
            None => cell
          }
        _ => cell
      }
    })
  })
  { ..self, rows, }
}

///|
/// The number a text writes, when it is one to nine digits and nothing
/// else.
fn whole_number(text : String) -> Int32? {
  if text.length() == 0 || text.length() > 9 {
    return None
  }
  let mut value = 0
  for c in text {
    guard c is ('0'..<='9') else { return None }
    value = value * 10 + (c.to_int() - '0'.to_int())
  }
  Some(value)
}

///|
/// The letters of a column, counted from 0: A, B, …, Z, AA, AB.
fn column_name(index : Int32) -> String {
  let letter = (n : Int32) => (n + 'A'.to_int()).unsafe_to_char()
  if index < 26 {
    letter(index).to_string()
  } else {
    "\{column_name(index / 26 - 1)}\{letter(index % 26)}"
  }
}

///|
/// The row number of a cell reference such as "X6", when it is one that
/// a sheet has: one to three capital letters up to XFD, then a row from
/// 1 to 1048576 without leading zeros.
fn row_of(reference : String) -> Int32? {
  let chars = reference.to_array()
  let mut at = 0
  let mut column = 0
  while at < chars.length() && chars[at] is ('A'..<='Z') {
    column = column * 26 + (chars[at].to_int() - 'A'.to_int() + 1)
    at += 1
  }
  if at == 0 || at > 3 || column > COLUMNS || at == chars.length() {
    return None
  }
  if chars[at] == '0' {
    return None
  }
  let digits = String::from_iter(chars[at:].iter())
  match whole_number(digits) {
    Some(row) if row > 0 && row <= ROWS => Some(row)
    _ => None
  }
}

///|
/// Text as it may stand in XML: without the characters XML cannot hold,
/// cut at what a cell takes, and with `&`, `<` and `>` written out.
fn xml_text(text : String) -> String {
  let out = StringBuilder()
  let mut count = 0
  for c in text {
    // The limit is in UTF-16 units, as spreadsheets count.
    count += c.utf16_len()
    if count > CELL_LIMIT {
      break
    }
    let code = c.to_int()
    let allowed = code == 0x9 ||
      code == 0xA ||
      code == 0xD ||
      (code >= 0x20 && code != 0xFFFE && code != 0xFFFF)
    if !allowed {
      continue
    }
    match c {
      '&' => out.write_string("&amp;")
      '<' => out.write_string("&lt;")
      '>' => out.write_string("&gt;")
      '"' => out.write_string("&quot;")
      _ => out.write_char(c)
    }
  }
  out.to_string()
}

///|
/// One cell as XML, or nothing for an empty one.
fn cell_xml(reference : String, cell : Cell) -> String {
  match cell {
    Empty => ""
    Number(n) => "<c r=\"\{reference}\"><v>\{n}</v></c>"
    Text(text) =>
      "<c r=\"\{reference}\" t=\"inlineStr\"><is><t xml:space=\"preserve\">\{xml_text(text)}</t></is></c>"
  }
}

///|
const XML_HEAD : String = "<?xml version=\"1.0\" encoding=\"UTF-8\" standalone=\"yes\"?>"

///|
const NS : String = "http://schemas.openxmlformats.org"

///|
/// The XML of one worksheet. Rows are written in order; the marks follow
/// and must lie below the rows, in rising rows.
fn sheet_xml(sheet : Sheet) -> String raise XlsxError {
  let out = StringBuilder()
  out.write_string(
    "\{XML_HEAD}<worksheet xmlns=\"\{NS}/spreadsheetml/2006/main\"><sheetData>",
  )
  if sheet.rows.length() > ROWS {
    raise BadMark(reference="A\{ROWS + 1}")
  }
  for r, row in sheet.rows {
    if row.length() > COLUMNS {
      raise BadMark(reference="\{column_name(COLUMNS)}\{r + 1}")
    }
    out.write_string("<row r=\"\{r + 1}\">")
    for c, cell in row {
      out.write_string(cell_xml("\{column_name(c)}\{r + 1}", cell))
    }
    out.write_string("</row>")
  }
  let mut last = sheet.rows.length()
  for mark in sheet.marks {
    let (reference, cell) = mark
    guard row_of(reference) is Some(row) && row > last else {
      raise BadMark(reference~)
    }
    last = row
    out.write_string("<row r=\"\{row}\">\{cell_xml(reference, cell)}</row>")
  }
  out.write_string("</sheetData></worksheet>")
  out.to_string()
}

///|
/// Checks the names of the sheets as spreadsheets require them.
fn check_names(sheets : Array[Sheet]) -> Unit raise XlsxError {
  let seen : Set[String] = Set([])
  for sheet in sheets {
    let name = sheet.name
    let forbidden = name
      .iter()
      .any(c => {
        c is ('[' | ']' | ':' | '*' | '?' | '/' | '\\') || c.to_int() < 0x20
      })
    // Spreadsheets tell sheet names apart without regard to case.
    let folded = name.to_lower()
    if name == "" ||
      name.length() > NAME_LIMIT ||
      name.has_prefix("'") ||
      name.has_suffix("'") ||
      forbidden ||
      seen.contains(folded) {
      raise BadSheetName(name~)
    }
    seen.insert(folded)
  }
}

///|
/// The parts of the workbook as (path, XML) pairs, in the order they go
/// into the archive.
fn parts(sheets : Array[Sheet]) -> Array[(String, String)] raise XlsxError {
  let overrides = StringBuilder()
  let listed = StringBuilder()
  let relations = StringBuilder()
  for i, sheet in sheets {
    let n = i + 1
    overrides.write_string(
      "<Override PartName=\"/xl/worksheets/sheet\{n}.xml\" ContentType=\"application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml\"/>",
    )
    listed.write_string(
      "<sheet name=\"\{xml_text(sheet.name)}\" sheetId=\"\{n}\" r:id=\"rId\{n}\"/>",
    )
    relations.write_string(
      "<Relationship Id=\"rId\{n}\" Type=\"\{NS}/officeDocument/2006/relationships/worksheet\" Target=\"worksheets/sheet\{n}.xml\"/>",
    )
  }
  let out = [
    (
      "[Content_Types].xml",
      "\{XML_HEAD}<Types xmlns=\"\{NS}/package/2006/content-types\"><Default Extension=\"rels\" ContentType=\"application/vnd.openxmlformats-package.relationships+xml\"/><Default Extension=\"xml\" ContentType=\"application/xml\"/><Override PartName=\"/xl/workbook.xml\" ContentType=\"application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml\"/>\{overrides}</Types>",
    ),
    (
      "_rels/.rels",
      "\{XML_HEAD}<Relationships xmlns=\"\{NS}/package/2006/relationships\"><Relationship Id=\"rId1\" Type=\"\{NS}/officeDocument/2006/relationships/officeDocument\" Target=\"xl/workbook.xml\"/></Relationships>",
    ),
    (
      "xl/workbook.xml",
      "\{XML_HEAD}<workbook xmlns=\"\{NS}/spreadsheetml/2006/main\" xmlns:r=\"\{NS}/officeDocument/2006/relationships\"><sheets>\{listed}</sheets></workbook>",
    ),
    (
      "xl/_rels/workbook.xml.rels",
      "\{XML_HEAD}<Relationships xmlns=\"\{NS}/package/2006/relationships\">\{relations}</Relationships>",
    ),
  ]
  for i, sheet in sheets {
    out.push(("xl/worksheets/sheet\{i + 1}.xml", sheet_xml(sheet)))
  }
  out
}

///|
/// Writes the sheets as an .xlsx file and returns its bytes.
///
/// The file is a zip archive of a few XML parts, with the cells written
/// in place and no styles: every spreadsheet program opens it, and none
/// is needed to make it. The same sheets always give the same bytes.
///
/// ```mbt check
/// test {
///   let sheet = @xlsx.Sheet::of_text("发货表", [
///     ["收件人", "电话"],
///     ["张三", "013800138000"],
///   ])
///   let bytes = @xlsx.write([sheet])
///   // A zip archive begins with the letters PK.
///   inspect(bytes[0].to_int() == 'P'.to_int(), content="true")
/// }
/// ```
pub fn write(sheets : Array[Sheet]) -> Bytes raise XlsxError {
  if sheets.is_empty() {
    raise NoSheets
  }
  if sheets.length() > MOST_SHEETS {
    raise TooManySheets(count=sheets.length())
  }
  check_names(sheets)
  archive(parts(sheets))
}
