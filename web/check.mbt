///|
/// The batch that `check` read last, kept for the courier's table.
let last_check : Ref[@cnaddr.Batch?] = Ref(None)

///|
/// What the user decided about the provinces: the name of a province and
/// the label of the rule for it.
let last_rules : Ref[Map[String, String]] = Ref(Map([]))

///|
/// What the user said needs no change: a label, a bar and the text of
/// the entry.
let last_waived : Ref[Set[String]] = Ref(Set([]))

///|
fn read_keys(text : String) -> Set[String] {
  let keys : Set[String] = Set([])
  for key in text.split("\n") {
    keys.insert(key.to_owned())
  }
  keys
}

///|
/// The labels of the two rules a province can have.
const BLOCKED : String = "不发货地区"

///|
const EXTRA_FEE : String = "要补运费"

///|
/// Reads the rules as the page sends them: one per line, the name of a
/// province, an equals sign, and one of the two labels.
fn read_rules(text : String) -> Map[String, String] {
  let rules : Map[String, String] = Map([])
  for line in text.split("\n") {
    if line.split_once("=") is Some((province, label)) &&
      (label == BLOCKED || label == EXTRA_FEE) {
      rules[province.to_owned()] = label.to_owned()
    }
  }
  rules
}

///|
/// The rule that applies to where the entry goes, if any.
fn rule_of(entry : @cnaddr.Entry) -> String? {
  let address = entry.contact.address
  // While the name could be a district of several provinces, the
  // province is a guess; the rule waits until the person has said which,
  // or has said that the guess will do.
  if address.is_ambiguous() &&
    !last_waived.val.contains("有歧义|\{entry.text}") {
    return None
  }
  match address.province {
    Some(province) => last_rules.val.get(province.name)
    None => None
  }
}

///|
/// The labels of everything to settle about the entry: its issues, then
/// the rule for its province.
fn labels_of(entry : @cnaddr.Entry) -> Array[String] {
  let labels = entry.issues.map(issue => issue.label())
  if rule_of(entry) is Some(label) {
    labels.push(label)
  }
  labels
}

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
    "issues": ToJson::to_json(labels_of(entry)),
    "choices": ToJson::to_json(choices),
    "modern": batch.modern(entry).map(fix => fix.line).unwrap_or(""),
    "leftover": entry.leftover(),
    "phones": ToJson::to_json(contact.phones),
  }
}

///|
/// Reads one parcel per line and returns what has to be settled before
/// shipping, as JSON text for the demo page: every entry with an issue
/// or under a rule, the groups that look like one parcel entered twice,
/// and how many entries go to each province. `rules` is read by
/// `read_rules`, and `waived` lists what the user said needs no change,
/// one per line.
#export_name("check")
pub fn check(
  text : String,
  with_towns : Bool,
  contacts : Bool,
  rules : String,
  waived : String,
) -> String {
  let gazetteer = if with_towns {
    @towns.gazetteer()
  } else {
    @cnaddr.Gazetteer::standard()
  }
  let lines : Array[String] = text.split("\n").map(l => l.to_owned()).collect()
  let batch = @cnaddr.Batch::read(lines, contacts~, gazetteer~)
  last_check.val = Some(batch)
  last_rules.val = read_rules(rules)
  last_waived.val = read_keys(waived)
  let todo : Array[Json] = batch.entries
    .filter(entry => !labels_of(entry).is_empty())
    .map(entry => todo_json(batch, entry))
  let duplicates : Array[Json] = batch
    .duplicates()
    .map(group => ToJson::to_json(group.map(entry => todo_json(batch, entry))))
  let result : Json = {
    "total": batch.entries.length(),
    "todo": ToJson::to_json(todo),
    "duplicates": ToJson::to_json(duplicates),
    "provinces": counts_json(
      batch.tally(Province).map(pair => (pair.0.name, pair.1)),
    ),
  }
  result.stringify()
}

///|
/// The batch that `check` read last, as the rows of the table for the
/// courier under their header, as JSON text.
///
/// `waived` is as in `check`. `copies` lists the parcels that hold
/// several orders, one per line: the number, a tab and the number of the
/// entry's line. `extras` lists what else the page wants in a row's
/// notes, one per line: the number of the line, a tab, the names of the
/// other people whose orders are in the parcel with 、 between them, a
/// tab, and any other words.
#export_name("shipping_rows")
pub fn shipping_rows(
  waived : String,
  copies : String,
  extras : String,
) -> String {
  guard last_check.val is Some(batch) else { return "[]" }
  let keys = read_keys(waived)
  last_waived.val = keys
  let counts : Map[Int32, Int32] = Map([])
  for line in copies.split("\n") {
    guard line.split_once("\t") is Some((count, number)) else { continue }
    let at = @string.parse_int(number) catch { _ => continue }
    counts[at] = @string.parse_int(count) catch { _ => 1 }
  }
  let words : Map[Int32, (Array[String], String)] = Map([])
  for line in extras.split("\n") {
    guard line.split_once("\t") is Some((number, rest)) &&
      rest.split_once("\t") is Some((names, text)) else {
      continue
    }
    let at = @string.parse_int(number) catch { _ => continue }
    words[at] = (
      names
      .split("、")
      .map(name => name.to_owned())
      .filter(name => name != "")
      .collect(),
      text.to_owned(),
    )
  }
  // Whose orders share the parcel, without the recipient, who may have
  // been corrected since the orders were put together.
  let shared = (entry : @cnaddr.Entry) => {
    guard words.get(entry.line) is Some((names, text)) else { return [] }
    let others = names.filter(name => Some(name) != entry.contact.name)
    let notes : Array[String] = []
    if !others.is_empty() {
      notes.push("含\{others.join("、")}的")
    }
    if text != "" {
      notes.push(text)
    }
    notes
  }
  let rows = batch.shipping_rows(
    waived=(entry, issue) => keys.contains("\{issue.label()}|\{entry.text}"),
    copies=entry => counts.get(entry.line).unwrap_or(1),
    // A parcel let through against the rule is no longer marked; one
    // that needs an extra fee stays marked, to charge by.
    notes=entry => {
      let notes = shared(entry)
      match rule_of(entry) {
        Some(label) if label == EXTRA_FEE ||
          !keys.contains("\{label}|\{entry.text}") => notes.push(label)
        _ => ()
      }
      notes
    },
  )
  ToJson::to_json([@cnaddr.Batch::shipping_header(), ..rows]).stringify()
}
