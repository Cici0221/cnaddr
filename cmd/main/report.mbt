///|
fn percent(part : Int32, whole : Int32) -> String {
  if whole == 0 {
    return "0%"
  }
  let tenths = (part.to_double() * 1000.0 / whole.to_double() + 0.5).to_int()
  "\{tenths / 10}.\{tenths % 10}%"
}

///|
/// The report on a batch as plain text.
fn render_report(batch : @cnaddr.Batch) -> String {
  let total = batch.entries.length()
  let lines : Array[String] = []
  lines.push(
    "共 \{total} 条地址，其中 \{batch.clean().length()} 条没有问题",
  )
  lines.push("")
  lines.push("需要留意的:")
  let issues = @cnaddr.Issue::all()
  for issue in issues {
    if issue.is_about_contact() && !batch.contacts {
      continue
    }
    let count = batch.count(issue)
    lines.push("  \{issue.label()}\t\{count}\t\{percent(count, total)}")
  }
  lines.push("  完全重复的行\t\{batch.repeats()}")
  let groups = batch.same_place()
  lines.push("  同一地址的不同写法\t\{groups.length()} 组")
  for group in groups[:groups.length().min(3)] {
    lines.push("    " + group.map(entry => entry.text).join("  ←→  "))
  }
  let former = batch.former_names()
  if !former.is_empty() {
    let top = former[:former.length().min(5)]
      .iter()
      .map(pair => {
        "\{pair.0.name}（\{pair.0.until} 年停用，\{pair.1} 条）"
      })
      .collect()
    lines.push("  用得最多的旧地名\t" + top.join("、"))
  }
  let shared = batch.shared_phones()
  if !shared.is_empty() {
    lines.push(
      "  一个电话对应多个地址或姓名\t\{shared.length()} 个号码",
    )
  }
  lines.push("")
  lines.push("大区分布:")
  for pair in batch.zones() {
    lines.push("  \{pair.0}\t\{pair.1}\t\{percent(pair.1, total)}")
  }
  lines.push("")
  lines.push("最多的城市:")
  let cities = batch.tally(City)
  for pair in cities[:cities.length().min(10)] {
    lines.push("  \{pair.0.full_name()}\t\{pair.1}\t\{percent(pair.1, total)}")
  }
  if batch.hub() is Some(hub) {
    lines.push("")
    lines.push(
      "如果只设一个仓库: \{hub.city.full_name()}，到各地址的平均直线距离 \{hub.mean_km.to_int()} 公里",
    )
    lines.push(
      "  最远的一条在第 \{hub.farthest.line} 行，\{hub.farthest_km.to_int()} 公里: \{hub.farthest.text}",
    )
  }
  lines.join("\n")
}
