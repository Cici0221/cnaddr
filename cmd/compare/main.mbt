///|
/// How one result differs from the reference.
#derive(Debug, Eq, Hash)
enum Difference {
  OnlyReference
  OnlyOurs
  OursMoreSpecific
  ReferenceMoreSpecific
  DifferentPlace
}

///|
fn Difference::label(self : Difference) -> String {
  match self {
    OnlyReference => "only the reference finds a region"
    OnlyOurs => "only cnaddr finds a region"
    OursMoreSpecific => "cnaddr is more specific"
    ReferenceMoreSpecific => "the reference is more specific"
    DifferentPlace => "different place"
  }
}

///|
/// The significant digits of an adcode: "32" for 320000, "3201" for 320100.
fn significant(adcode : String) -> StringView {
  if adcode.has_suffix("0000") {
    adcode[0:2]
  } else if adcode.has_suffix("00") {
    adcode[0:4]
  } else {
    adcode[:]
  }
}

///|
fn classify(reference : String, ours : String) -> Difference? {
  if reference == ours {
    return None
  }
  if ours == "-" {
    return Some(OnlyReference)
  }
  if reference == "-" {
    return Some(OnlyOurs)
  }
  let (r, o) = (significant(reference), significant(ours))
  if o.length() > r.length() && ours.has_prefix(r) {
    Some(OursMoreSpecific)
  } else if r.length() > o.length() && reference.has_prefix(o) {
    Some(ReferenceMoreSpecific)
  } else {
    Some(DifferentPlace)
  }
}

///|
/// Compares `cnaddr.parse` with recorded reference results.
///
/// usage: moon run cmd/compare -- <reference.tsv> [examples-per-kind] [min-agreement-percent]
///
/// Each line of the reference file is `adcode<TAB>text`, with `-` for "no
/// region". Exits with an error when agreement falls below the minimum.
fn main {
  guard @env.args() is [_, path, .. options] else {
    println(
      "usage: compare <reference.tsv> [examples-per-kind] [min-agreement-percent]",
    )
    return
  }
  let examples = match options {
    [count, ..] => @string.parse_int(count)
    _ => 5
  }
  let minimum = match options {
    [_, percent, ..] => @string.parse_double(percent)
    _ => 0.0
  }
  let shown : Map[Difference, Array[String]] = Map([])
  let counts : Map[Difference, Int32] = Map([])
  let mut total = 0
  let mut agreed = 0
  for line in @fs.read_lines(path) {
    guard line.split_once("\t") is Some((reference, text)) else { continue }
    let reference = reference.to_owned()
    let ours = @cnaddr.parse(text).adcode().unwrap_or("-")
    total += 1
    match classify(reference, ours) {
      None => agreed += 1
      Some(kind) => {
        counts[kind] = counts.get_or_default(kind, 0) + 1
        let list = shown.get_or_init(kind, () => [])
        if list.length() < examples {
          list.push("  \{text}\n    reference \{reference}, cnaddr \{ours}")
        }
      }
    }
  }
  let percent = if total == 0 {
    100.0
  } else {
    agreed.to_double() * 100.0 / total.to_double()
  }
  println("addresses: \{total}")
  println("same adcode: \{agreed} (\{percent}%)")
  for kind, count in counts {
    println("\n\{kind.label()}: \{count}")
    for example in shown.get_or_default(kind, []) {
      println(example)
    }
  }
  if percent < minimum {
    fail("agreement \{percent}% is below the required \{minimum}%")
  }
}
