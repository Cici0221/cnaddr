///|
/// What a line stands for besides its own order, once other lines have
/// been put into its parcel.
#derive(Debug, Eq, ToJson)
pub(all) struct Holding {
  /// How many orders are in the parcel, this line's own included.
  copies : Int32
  /// The other people whose orders are in it.
  names : Array[String]
  /// What the lines that went said and this line does not: words before
  /// their addresses, further phone numbers.
  notes : Array[String]
}

///|
/// A line that stands for itself alone.
pub fn Holding::single() -> Holding {
  { copies: 1, names: [], notes: [], }
}

///|
/// Whether the line stands for more than itself.
pub fn Holding::is_single(self : Holding) -> Bool {
  self.copies == 1 && self.names.is_empty() && self.notes.is_empty()
}

///|
/// What to write in the notes of the parcel's row: whose orders it
/// contains besides the recipient's, then the other notes. `recipient` is
/// the name on the row now; it may have been corrected since the orders
/// were put together, and nobody is listed as being in their own parcel.
pub fn Holding::remarks(self : Holding, recipient~ : String?) -> Array[String] {
  let others = self.names.filter(name => Some(name) != recipient)
  let out : Array[String] = []
  if !others.is_empty() {
    out.push("含\{others.join("、")}的")
  }
  out.append(self.notes)
  out
}

///|
/// Several entries put into one parcel.
#derive(Debug, Eq)
pub struct Merged {
  /// The entry the parcel goes under.
  keeper : Entry
  /// The entries that go into it and are no longer rows of their own.
  dropped : Array[Entry]
  /// What the keeper stands for from now on.
  holding : Holding
}

///|
/// Adds what is not there yet, keeping the order of first appearance.
fn add_new(list : Array[String], items : Array[String]) -> Unit {
  for item in items {
    if item != "" && !list.contains(item) {
      list.push(item)
    }
  }
}

///|
/// Puts the entries of `group` into one parcel. `None` for an empty
/// group.
///
/// The parcel goes under the first entry that names a recipient, or the
/// first entry when none does. Nothing the other entries say is lost:
/// their recipients, when different, the words before their addresses and
/// their further phone numbers are carried in the holding, together with
/// what those entries already held. `held` tells what each entry holds so
/// far.
///
/// With `as_one`, the entries are the same order entered more than once,
/// and the parcel counts as one order whatever the entries held;
/// otherwise the orders are added up.
///
/// ```mbt check
/// test {
///   let batch = @cnaddr.Batch::read(
///     [
///       "13800138000 杭州市西湖区文三路1号", "张三 13800138000 杭州市西湖区文三路1号",
///       "放门卫 李四 13800138000 13900139000 杭州市西湖区文三路1号",
///     ],
///     contacts=true,
///   )
///   guard @cnaddr.merge_parcels(batch.entries) is Some(merged) else {
///     fail("empty")
///   }
///   inspect(merged.keeper.line, content="2")
///   inspect(merged.holding.copies, content="3")
///   json_inspect(merged.holding.remarks(recipient=Some("张三")), content=[
///     "含李四的", "放门卫", "另一个电话13900139000",
///   ])
/// }
/// ```
pub fn merge_parcels(
  group : Array[Entry],
  held~ : (Entry) -> Holding = _ => Holding::single(),
  as_one~ : Bool = false,
) -> Merged? {
  guard group.length() > 0 else { return None }
  let keeper = group
    .iter()
    .find_first(entry => entry.contact.name is Some(_))
    .unwrap_or(group[0])
  let dropped = group.filter(entry => entry.line != keeper.line)
  let kept = held(keeper)
  let names = kept.names.copy()
  let notes = kept.notes.copy()
  let mut copies = kept.copies
  for entry in dropped {
    let had = held(entry)
    copies += had.copies
    add_new(names, [entry.contact.name.unwrap_or(""), ..had.names])
    if entry.contact.before != keeper.contact.before {
      add_new(notes, [entry.contact.before])
    }
    add_new(
      notes,
      entry.contact.phones
      .filter(phone => !keeper.contact.phones.contains(phone))
      .map(phone => "另一个电话\{phone}"),
    )
    // What the kept line says itself is not carried in from elsewhere.
    add_new(
      notes,
      had.notes.filter(note => {
        note != keeper.contact.before &&
        !keeper.contact.phones.any(phone => note == "另一个电话\{phone}")
      }),
    )
  }
  let others = names.filter(name => Some(name) != keeper.contact.name)
  Some({
    keeper,
    dropped,
    holding: { copies: if as_one { 1 } else { copies }, names: others, notes, },
  })
}

///|
/// What a seller decides about a province.
#derive(Debug, Eq, Hash, ToJson)
pub(all) enum Rule {
  /// Parcels there cost more to send, and the buyer pays the difference.
  ExtraFee
  /// Nothing is sent there.
  NoDelivery
}

///|
/// The rule in a few Chinese words, as the page and the table show it.
pub fn Rule::label(self : Rule) -> String {
  match self {
    ExtraFee => "要补运费"
    NoDelivery => "不发货地区"
  }
}

///|
/// The rule with this label, if it is one.
pub fn Rule::from_label(label : StringView) -> Rule? {
  match label {
    "要补运费" => Some(ExtraFee)
    "不发货地区" => Some(NoDelivery)
    _ => None
  }
}

///|
/// The rule that applies to where the entry goes. `rules` maps the name
/// of a province to the rule for it.
///
/// While the address is ambiguous its province is a guess, and no rule
/// applies: 朝阳区 may be in 北京 or in 吉林. With `settled`, the caller
/// says the guess stands, and the rule for it applies.
pub fn Entry::rule(
  self : Entry,
  rules : Map[String, Rule],
  settled~ : Bool = false,
) -> Rule? {
  let address = self.contact.address
  if address.is_ambiguous() && !settled {
    return None
  }
  match address.province {
    Some(province) => rules.get(province.name)
    None => None
  }
}

///|
/// The names of the columns of `kuaidi100_rows`: those of the template
/// that kuaidi100.com publishes for its batch page (importSentDemo.xlsx,
/// version of 2026-05-25).
pub fn Batch::kuaidi100_header() -> Array[String] {
  [
    "收件人姓名", "收件人电话", "收件人公司名称", "收件人地址",
    "物品名称", "快递公司", "备注", "运费（元）", "重量（KG）",
    "保价金额",
  ]
}

///|
/// The rows of `shipping_rows` in the layout of `kuaidi100_header`: the
/// address in one column, with province, city and county written once
/// each, and the number of orders, when more than one, at the front of
/// the notes. The columns the batch knows nothing about stay empty.
pub fn Batch::kuaidi100_rows(
  self : Batch,
  waived~ : (Entry, Issue) -> Bool = (_, _) => false,
  copies~ : (Entry) -> Int32 = _ => 1,
  notes~ : (Entry) -> Array[String] = _ => [],
) -> Array[Array[String]] {
  self
  .shipping_rows(waived~, copies~, notes~)
  .map(row => {
    guard row is [name, phone, province, city, county, detail, count, note, ..] else {
      return []
    }
    let address = StringBuilder()
    address.write_string(province)
    if city != province {
      address.write_string(city)
    }
    if county != city {
      address.write_string(county)
    }
    address.write_string(detail)
    let remark = [if count == "1" { "" } else { "\{count}份" }, note]
      .filter(text => text != "")
      .join(" ")
    [name, phone, "", address.to_string(), "", "", remark, "", "", ""]
  })
}

///|
/// The column of `shipping_rows` that counts orders.
const COPIES_COLUMN : Int32 = 6

///|
/// The batch as the bytes of an .xlsx file for the courier.
///
/// By default the file has one sheet with `shipping_rows` under
/// `shipping_header`, the counts written as numbers. With `kuaidi100`,
/// it has the columns of `kuaidi100_rows` and the two further sheets of
/// kuaidi100.com's template, the third of which carries the mark its
/// upload page looks for. `waived`, `copies` and `notes` are as in
/// `shipping_rows`.
///
/// ```mbt check
/// test {
///   let batch = @cnaddr.Batch::read(
///     ["张三 13800138000 浙江省杭州市西湖区文三路1号"],
///     contacts=true,
///   )
///   let bytes = batch.to_xlsx()
///   // A zip archive begins with the letters PK.
///   inspect(bytes[0].to_int() == 'P'.to_int(), content="true")
/// }
/// ```
pub fn Batch::to_xlsx(
  self : Batch,
  kuaidi100~ : Bool = false,
  waived~ : (Entry, Issue) -> Bool = (_, _) => false,
  copies~ : (Entry) -> Int32 = _ => 1,
  notes~ : (Entry) -> Array[String] = _ => [],
) -> Bytes {
  let sheets = if kuaidi100 {
    let rows = [
      Batch::kuaidi100_header(),
      ..self.kuaidi100_rows(waived~, copies~, notes~),
    ]
    [
      @xlsx.Sheet::of_text("Sheet1", rows),
      @xlsx.Sheet::of_text("Sheet2", []),
      @xlsx.Sheet::new("Sheet3", [], marks=[("X6", Text("KD100FORSENT"))]),
    ]
  } else {
    let rows = [
      Batch::shipping_header(),
      ..self.shipping_rows(waived~, copies~, notes~),
    ]
    [@xlsx.Sheet::of_text("发货表", rows).with_numbers(COPIES_COLUMN)]
  }
  // The names and marks above are fixed and valid, so writing cannot fail.
  @xlsx.write(sheets) catch {
    _ => b""
  }
}
