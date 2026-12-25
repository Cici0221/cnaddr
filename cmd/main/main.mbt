///|
const USAGE : String =
  #|cnaddr: recognize the province, city and county in Chinese addresses
  #|
  #|usage:
  #|  cnaddr [--extract] [--json] <text>...
  #|  cnaddr [--extract] [--json] --file <path>
  #|
  #|Each result is one tab-separated line:
  #|  province  city  county  adcode  detail
  #|A missing level is printed as "-".
  #|
  #|options:
  #|  --extract   find every address in each text instead of one per text
  #|  --json      print each result as one JSON object with all fields
  #|  --file      read one text per line from a file
  #|

///|
/// One tab-separated output line for an address.
fn render(address : @cnaddr.Address) -> String {
  let name = (r : @cnaddr.Region?) => r.map(x => x.name).unwrap_or("-")
  let columns = [
    name(address.province),
    name(address.city),
    name(address.county),
    address.adcode().unwrap_or("-"),
    address.detail,
  ]
  columns.join("\t")
}

///|
fn main {
  let mut extract = false
  let mut json = false
  let mut file : String? = None
  let texts : Array[String] = []
  for remaining = @env.args()[1:] {
    match remaining {
      [] => break
      ["--help" | "-h", ..] => {
        println(USAGE)
        return
      }
      ["--extract", .. rest] => {
        extract = true
        continue rest
      }
      ["--json", .. rest] => {
        json = true
        continue rest
      }
      ["--file", path, .. rest] => {
        file = Some(path)
        continue rest
      }
      ["--file"] => fail("--file needs a path\n\n\{USAGE}")
      [flag, ..] if flag.has_prefix("--") =>
        fail("unknown option \{flag}\n\n\{USAGE}")
      [text, .. rest] => {
        texts.push(text)
        continue rest
      }
    }
  }
  if file is Some(path) {
    texts.push_iter(@fs.read_lines(path).iter())
  }
  if texts.is_empty() {
    println(USAGE)
    return
  }
  let show = (address : @cnaddr.Address) => {
    if json {
      println(ToJson::to_json(address).stringify())
    } else {
      println(render(address))
    }
  }
  for text in texts {
    if extract {
      @cnaddr.extract(text).each(show)
    } else {
      show(@cnaddr.parse(text))
    }
  }
}
