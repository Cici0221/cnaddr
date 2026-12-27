///|
const USAGE : String =
  #|cnaddr: recognize the province, city and county in Chinese addresses
  #|
  #|usage:
  #|  cnaddr [--extract] [--towns] [--json] <text>...
  #|  cnaddr [--extract] [--towns] [--json] --file <path>
  #|  cnaddr --contact [--towns] [--json] <text>... | --file <path>
  #|
  #|Each result is one tab-separated line:
  #|  province  city  county  [town]  adcode  detail
  #|A missing level is printed as "-". The town column is only printed
  #|with --towns.
  #|
  #|With --contact the name and the phone numbers come first:
  #|  name  phones  postcode  province  city  county  [town]  adcode  detail
  #|
  #|options:
  #|  --extract   find every address in each text instead of one per text
  #|  --contact   split delivery details into name, phones, postcode, address
  #|  --towns     also recognize townships, towns and subdistricts
  #|  --json      print each result as one JSON object with all fields
  #|  --file      read one text per line from a file
  #|

///|
/// One tab-separated output line for an address.
fn render(address : @cnaddr.Address, with_town~ : Bool) -> String {
  let name = (r : @cnaddr.Region?) => r.map(x => x.name).unwrap_or("-")
  let columns = [
    name(address.province),
    name(address.city),
    name(address.county),
  ]
  if with_town {
    columns.push(name(address.town))
  }
  columns.push(address.adcode().unwrap_or("-"))
  columns.push(address.detail)
  columns.join("\t")
}

///|
/// One tab-separated output line for delivery details.
fn render_contact(contact : @cnaddr.Contact, with_town~ : Bool) -> String {
  let phones = if contact.phones.is_empty() {
    "-"
  } else {
    contact.phones.join(",")
  }
  [
    contact.name.unwrap_or("-"),
    phones,
    contact.postcode.unwrap_or("-"),
    render(contact.address, with_town~),
  ].join("\t")
}

///|
fn main {
  let mut extract = false
  let mut contact = false
  let mut json = false
  let mut with_town = false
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
      ["--contact", .. rest] => {
        contact = true
        continue rest
      }
      ["--towns", .. rest] => {
        with_town = true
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
  if extract && contact {
    fail("--extract and --contact cannot be used together\n\n\{USAGE}")
  }
  if texts.is_empty() {
    println(USAGE)
    return
  }
  let gazetteer = if with_town {
    @towns.gazetteer()
  } else {
    @cnaddr.Gazetteer::standard()
  }
  let show = (address : @cnaddr.Address) => {
    if json {
      println(ToJson::to_json(address).stringify())
    } else {
      println(render(address, with_town~))
    }
  }
  for text in texts {
    if contact {
      let found = @cnaddr.parse_contact(text, gazetteer~)
      if json {
        println(ToJson::to_json(found).stringify())
      } else {
        println(render_contact(found, with_town~))
      }
    } else if extract {
      @cnaddr.extract(text, gazetteer~).each(show)
    } else {
      show(@cnaddr.parse(text, gazetteer~))
    }
  }
}
