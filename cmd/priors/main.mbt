///|
/// Counts, for every district name shared by several regions, how often
/// each of them was meant in a file of addresses. Prints the contents of
/// `data/name_priors.csv`.
///
/// usage: moon run cmd/priors --release -- <addresses.txt>
///
/// The file has one address per line; a tab and anything after it is
/// ignored, so `testdata/cpca_reference.tsv` can be read with its adcode
/// column first. Only a name that directly follows another recognized name
/// is counted: there the meaning comes from the text, not from the default
/// that these counts decide.
fn main {
  guard @env.args() is [_, path, ..] else {
    println("usage: priors <addresses.txt>")
    return
  }
  let counts : Map[String, Map[String, Int32]] = Map([])
  for line in @fs.read_lines(path) {
    let text = match line.split_once("\t") {
      Some((_, rest)) => rest.to_owned()
      None => line
    }
    guard @cnaddr.parse(text).mentions is [.., previous, last] else { continue }
    let shared = @cnaddr.search(last.text).filter(r => r.name == last.text)
    let counted = last.region.level is County &&
      last.former is None &&
      previous.end == last.start &&
      shared.length() > 1
    if counted {
      let by_code = counts.get_or_init(last.text, () => Map([]))
      by_code[last.region.adcode] = by_code.get_or_default(
          last.region.adcode,
          0,
        ) +
        1
    }
  }
  println("name,adcode,count")
  let names = counts.keys().collect()
  // Every row is `name,adcode,count`; names of one length sort together.
  names.sort_by_key(name => (name.length(), name))
  for name in names {
    let rows = counts[name].to_array()
    rows.sort_by_key(row => (-row.1, row.0))
    for row in rows {
      println("\{name},\{row.0},\{row.1}")
    }
  }
}
