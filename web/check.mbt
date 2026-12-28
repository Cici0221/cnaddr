///|
/// The batch that `check` read last, kept for the courier's table.
let last_check : Ref[@cnaddr.Batch?] = Ref(None)

///|
/// One entry with something to settle, and the ways to settle it that
/// need no typing: the readings of an ambiguous name, each as the line it
/// would become, and the line with today's names.
fn todo_json(batch : @cnaddr.Batch, entry : @cnaddr.Entry) -> Json {
  let contact = entry.contact
  let choices : Array[Json] = batch
    .choices(entry)
    .map(fix => { "name": fix.region.full_name(), "line": fix.line })
  {
    "line": entry.line,
    "text": entry.text,
    "name": contact.name.unwrap_or(""),
    "phone": contact.phone().unwrap_or(""),
    "result": if contact.address.is_empty() {
      ""
    } else {
      contact.address.format()
    },
    "issues": ToJson::to_json(entry.issues.map(issue => issue.label())),
    "choices": ToJson::to_json(choices),
    "modern": batch.modern(entry).map(fix => fix.line).unwrap_or(""),
  }
}

///|
/// Reads one parcel per line and returns what has to be settled before
/// shipping, as JSON text for the demo page: every entry with an issue,
/// and the groups that look like one parcel entered twice.
#export_name("check")
pub fn check(text : String, with_towns : Bool, contacts : Bool) -> String {
  let gazetteer = if with_towns {
    @towns.gazetteer()
  } else {
    @cnaddr.Gazetteer::standard()
  }
  let lines : Array[String] = text.split("\n").map(l => l.to_owned()).collect()
  let batch = @cnaddr.Batch::read(lines, contacts~, gazetteer~)
  last_check.val = Some(batch)
  let todo : Array[Json] = batch.entries
    .filter(entry => !entry.issues.is_empty())
    .map(entry => todo_json(batch, entry))
  let duplicates : Array[Json] = batch
    .duplicates()
    .map(group => ToJson::to_json(group.map(entry => todo_json(batch, entry))))
  let result : Json = {
    "total": batch.entries.length(),
    "todo": ToJson::to_json(todo),
    "duplicates": ToJson::to_json(duplicates),
  }
  result.stringify()
}

///|
/// The batch that `check` read last, as the table for the courier.
/// `waived` lists what the user said needs no change, one per line, each
/// the label of an issue, a bar and the text of the entry.
#export_name("shipping_csv")
pub fn shipping_csv(waived : String) -> String {
  guard last_check.val is Some(batch) else { return "" }
  let keys : Set[String] = Set([])
  for key in waived.split("\n") {
    keys.insert(key.to_owned())
  }
  batch.to_shipping_csv(waived=(entry, issue) => {
    keys.contains("\{issue.label()}|\{entry.text}")
  })
}
