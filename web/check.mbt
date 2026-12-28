///|
/// The batch that `check` read last, kept for the courier's table.
let last_check : Ref[@cnaddr.Batch?] = Ref(None)

///|
/// What the user decided about the provinces, by the name of the
/// province.
let last_rules : Ref[Map[String, @cnaddr.Rule]] = Ref(Map([]))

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
/// Reads the rules as the page sends them: one per line, the name of a
/// province, an equals sign, and the label of a rule.
fn read_rules(text : String) -> Map[String, @cnaddr.Rule] {
  let rules : Map[String, @cnaddr.Rule] = Map([])
  for line in text.split("\n") {
    if line.split_once("=") is Some((province, label)) &&
      @cnaddr.Rule::from_label(label) is Some(rule) {
      rules[province.to_owned()] = rule
    }
  }
  rules
}

///|
/// What separates the notes of one holding as the page sends them.
const NOTE_GAP : String = "\u{1f}"

///|
/// Reads what the lines hold as the page sends it: one line per holding,
/// with tabs between the number of the line, the number of orders, the
/// names of the other people with 、 between them, and the notes with a
/// unit separator between them.
fn read_holdings(text : String) -> Map[Int32, @cnaddr.Holding] {
  let held : Map[Int32, @cnaddr.Holding] = Map([])
  let list = (joined : StringView, gap : String) => {
    joined
    .split(gap)
    .map(item => item.to_owned())
    .filter(item => item != "")
    .collect()
  }
  for line in text.split("\n") {
    guard line.split("\t").collect() is [number, count, names, notes] else {
      continue
    }
    let at = @string.parse_int(number) catch { _ => continue }
    let copies = @string.parse_int(count) catch { _ => 1 }
    held[at] = {
      copies,
      names: list(names, "、"),
      notes: list(notes, NOTE_GAP),
    }
  }
  held
}

///|
/// The rule that applies to where the entry goes, if any. An ambiguity
/// the user waved through no longer holds the rule back.
fn rule_of(entry : @cnaddr.Entry) -> @cnaddr.Rule? {
  let settled = last_waived.val.contains("有歧义|\{entry.text}")
  entry.rule(last_rules.val, settled~)
}

///|
/// The labels of everything to settle about the entry: its issues, then
/// the rule for its province.
fn labels_of(entry : @cnaddr.Entry) -> Array[String] {
  let labels = entry.issues.map(issue => issue.label())
  if rule_of(entry) is Some(rule) {
    labels.push(rule.label())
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
/// Puts lines of the batch that `check` read last into one parcel and
/// returns what becomes of them as JSON text: the line the parcel goes
/// under, the lines that go into it, and what the kept line holds from
/// now on. `lines` are the numbers of the lines with commas between
/// them, `held` is read by `read_holdings`, and `as_one` says the lines
/// are one order entered more than once. Numbers that are not lines of
/// the batch are passed over; `"null"` when none is.
#export_name("merge")
pub fn merge(lines : String, held : String, as_one : Bool) -> String {
  guard last_check.val is Some(batch) else { return "null" }
  let wanted : Set[Int32] = Set([])
  for number in lines.split(",") {
    wanted.insert(@string.parse_int(number) catch { _ => continue })
  }
  let holdings = read_holdings(held)
  let group = batch.entries.filter(entry => wanted.contains(entry.line))
  let merged = @cnaddr.merge_parcels(
    group,
    held=entry => holdings.get(entry.line).unwrap_or(@cnaddr.Holding::single()),
    as_one~,
  )
  guard merged is Some(merged) else { return "null" }
  let result : Json = {
    "keeper": merged.keeper.line,
    "dropped": ToJson::to_json(merged.dropped.map(entry => entry.line)),
    "holding": ToJson::to_json(merged.holding),
  }
  result.stringify()
}

///|
/// The table for the courier of the batch that `check` read last, as the
/// bytes of a file. `kind` is `"xlsx"` for a spreadsheet of the plain
/// table, `"kuaidi100"` for a spreadsheet in the layout of kuaidi100's
/// template, and `"csv"` for CSV text with a byte order mark, which makes
/// spreadsheet programs read it as UTF-8. `waived` and `held` are as in
/// `check` and `merge`. Empty when nothing was read or the kind is
/// unknown.
///
/// What was waved through is left out of the notes. A parcel let through
/// against a rule is no longer marked; one that needs an extra fee stays
/// marked, to charge by.
#export_name("table")
pub fn table(kind : String, waived : String, held : String) -> Bytes {
  guard last_check.val is Some(batch) else { return b"" }
  let keys = read_keys(waived)
  last_waived.val = keys
  let holdings = read_holdings(held)
  let holding = (entry : @cnaddr.Entry) => {
    holdings.get(entry.line).unwrap_or(@cnaddr.Holding::single())
  }
  let waived = (entry : @cnaddr.Entry, issue : @cnaddr.Issue) => {
    keys.contains("\{issue.label()}|\{entry.text}")
  }
  let copies = (entry : @cnaddr.Entry) => holding(entry).copies
  let notes = (entry : @cnaddr.Entry) => {
    let notes = holding(entry).remarks(recipient=entry.contact.name)
    match rule_of(entry) {
      Some(rule) if rule is ExtraFee ||
        !keys.contains("\{rule.label()}|\{entry.text}") =>
        notes.push(rule.label())
      _ => ()
    }
    notes
  }
  match kind {
    "xlsx" => batch.to_xlsx(waived~, copies~, notes~)
    "kuaidi100" => batch.to_xlsx(kuaidi100=true, waived~, copies~, notes~)
    "csv" =>
      @utf8.encode(batch.to_shipping_csv(waived~, copies~, notes~), bom=true)
    _ => b""
  }
}
