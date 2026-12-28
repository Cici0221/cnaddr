///|
/// The batch that `check` read last, kept for the courier's table.
let last_check : Ref[@cnaddr.Batch?] = Ref(None)

///|
/// What the user decided about the provinces: the name of a province and
/// the label of the rule for it.
let last_rules : Ref[Map[String, String]] = Ref(Map([]))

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
  // province is a guess; the rule waits until the person has said which.
  if address.is_ambiguous() {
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
  }
}

///|
/// Reads one parcel per line and returns what has to be settled before
/// shipping, as JSON text for the demo page: every entry with an issue
/// or under a rule, the groups that look like one parcel entered twice,
/// and how many entries go to each province. `rules` is read by
/// `read_rules`.
#export_name("check")
pub fn check(
  text : String,
  with_towns : Bool,
  contacts : Bool,
  rules : String,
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
/// `waived` lists what the user said needs no change, one per line, each
/// a label, a bar and the text of the entry. `copies` lists the parcels
/// that hold several orders, one per line: the number, a tab and the
/// number of the entry's line.
#export_name("shipping_rows")
pub fn shipping_rows(waived : String, copies : String) -> String {
  guard last_check.val is Some(batch) else { return "[]" }
  let keys : Set[String] = Set([])
  for key in waived.split("\n") {
    keys.insert(key.to_owned())
  }
  let counts : Map[Int32, Int32] = Map([])
  for line in copies.split("\n") {
    guard line.split_once("\t") is Some((count, number)) else { continue }
    let at = @string.parse_int(number) catch { _ => continue }
    counts[at] = @string.parse_int(count) catch { _ => 1 }
  }
  let rows = batch.shipping_rows(
    waived=(entry, issue) => keys.contains("\{issue.label()}|\{entry.text}"),
    copies=entry => counts.get(entry.line).unwrap_or(1),
    // A parcel let through against the rule is no longer marked; one
    // that needs an extra fee stays marked, to charge by.
    notes=entry => {
      match rule_of(entry) {
        Some(label) if label == EXTRA_FEE ||
          !keys.contains("\{label}|\{entry.text}") => [label]
        _ => []
      }
    },
  )
  ToJson::to_json([@cnaddr.Batch::shipping_header(), ..rows]).stringify()
}
