///|
/// For each ambiguous district name, its candidates' adcodes from the most
/// to the least frequently meant. See `data/README.md` for how it is derived.
let name_priors : Map[String, Array[String]] = {
  let priors : Map[String, Array[String]] = Map([])
  for line in name_priors_table.split("\n") {
    guard line.split_once(",") is Some((name, adcode)) else { continue }
    priors.get_or_init(name.to_owned(), () => []).push(adcode.to_owned())
  }
  priors
}

///|
/// Position of `region` among the usual meanings of its name: 0 for the most
/// common one, and a value past every listed position when it is not listed.
fn prior_rank(region : Region) -> Int32 {
  match name_priors.get(region.name) {
    Some(adcodes) => adcodes.search(region.adcode).unwrap_or(adcodes.length())
    None => 0
  }
}
