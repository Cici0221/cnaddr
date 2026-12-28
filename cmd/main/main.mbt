///|
const USAGE : String =
  #|cnaddr: recognize the province, city and county in Chinese addresses
  #|
  #|usage:
  #|  cnaddr [--extract] [--towns] [--json] <text>...
  #|  cnaddr [--extract] [--towns] [--json] --file <path>
  #|  cnaddr --contact [--towns] [--json] <text>... | --file <path>
  #|  cnaddr --structure [--contact] [--towns] [--json] <text>... | --file <path>
  #|  cnaddr --report [--contact] [--towns] --file <path>
  #|  cnaddr --csv [--contact] [--towns] --file <path>
  #|  cnaddr --xlsx <out.xlsx> [--kuaidi100] [--contact] [--towns] --file <path>
  #|
  #|Each result is one tab-separated line:
  #|  province  city  county  [town]  adcode  detail
  #|A missing level is printed as "-". The town column is only printed
  #|with --towns.
  #|
  #|With --contact the name and the phone numbers come first:
  #|  name  phones  postcode  province  city  county  [town]  adcode  detail
  #|
  #|With --structure the detail is followed by its parts:
  #|  ...  detail  township  village  area  road  number  premise  building
  #|  unit  floor  room  rest
  #|
  #|options:
  #|  --extract   find every address in each text instead of one per text
  #|  --contact   split delivery details into name, phones, postcode, address
  #|  --structure take the detail apart into road, house number, building...
  #|  --report    read all texts as one batch and print what stands out:
  #|              issues, duplicates, where the addresses are
  #|  --csv       print the batch as a CSV table, one row per text
  #|  --xlsx      write the batch as a spreadsheet for the courier:
  #|              recipient, phone, province, city, county, address, notes;
  #|              the texts are read as with --contact
  #|  --kuaidi100 with --xlsx: use the columns of kuaidi100.com's template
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
/// The parts of the detail as tab-separated columns.
fn render_structure(detail : @cnaddr.Detail) -> String {
  let column = (value : String?) => value.unwrap_or("-")
  [
    column(detail.township),
    column(detail.village),
    column(detail.area),
    column(detail.road),
    column(detail.number),
    column(detail.premise),
    column(detail.building),
    column(detail.unit),
    column(detail.floor),
    column(detail.room),
    if detail.rest == "" {
      "-"
    } else {
      detail.rest
    },
  ].join("\t")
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
  let mut structure = false
  let mut report = false
  let mut csv = false
  let mut xlsx : String? = None
  let mut kuaidi100 = false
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
      ["--report", .. rest] => {
        report = true
        continue rest
      }
      ["--csv", .. rest] => {
        csv = true
        continue rest
      }
      ["--xlsx", path, ..] if path.has_prefix("--") =>
        fail("--xlsx needs a path, not \{path}\n\n\{USAGE}")
      ["--xlsx", path, .. rest] => {
        xlsx = Some(path)
        continue rest
      }
      ["--xlsx"] => fail("--xlsx needs a path\n\n\{USAGE}")
      ["--kuaidi100", .. rest] => {
        kuaidi100 = true
        continue rest
      }
      ["--structure", .. rest] => {
        structure = true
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
  if extract && structure {
    fail("--extract finds no detail for --structure to take apart\n\n\{USAGE}")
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
  if kuaidi100 && xlsx is None {
    fail("--kuaidi100 goes with --xlsx\n\n\{USAGE}")
  }
  if report || csv || xlsx is Some(_) {
    let kinds = [report, csv, xlsx is Some(_)].filter(on => on).length()
    if extract || json || structure || kinds > 1 {
      fail(
        "--report, --csv and --xlsx are used alone or with --contact and --towns\n\n\{USAGE}",
      )
    }
    if xlsx is Some(path) && file == Some(path) {
      fail("--xlsx would overwrite the file it reads: \{path}")
    }
    // The courier's table has a recipient and a phone column, so its
    // lines are always read as delivery details.
    let contacts = contact || xlsx is Some(_)
    let batch = @cnaddr.Batch::read(texts, contacts~, gazetteer~)
    if xlsx is Some(path) {
      @fs.write_binary(path, batch.to_xlsx(kuaidi100~))
      println("\{batch.entries.length()} rows written to \{path}")
      return
    }
    println(
      if csv {
        batch.to_csv().trim_end(chars="\n").to_owned()
      } else {
        render_report(batch)
      },
    )
    return
  }
  // With --structure, the parts of the detail follow each result.
  let print_with_parts = (
    line : String,
    value : Json,
    address : @cnaddr.Address,
  ) => {
    if json && structure {
      let both : Json = {
        "result": value,
        "structure": ToJson::to_json(address.structure()),
      }
      println(both.stringify())
    } else if json {
      println(value.stringify())
    } else if structure {
      println("\{line}\t\{render_structure(address.structure())}")
    } else {
      println(line)
    }
  }
  let show = (address : @cnaddr.Address) => {
    print_with_parts(
      render(address, with_town~),
      ToJson::to_json(address),
      address,
    )
  }
  for text in texts {
    if contact {
      let found = @cnaddr.parse_contact(text, gazetteer~)
      print_with_parts(
        render_contact(found, with_town~),
        ToJson::to_json(found),
        found.address,
      )
    } else if extract {
      @cnaddr.extract(text, gazetteer~).each(show)
    } else {
      show(@cnaddr.parse(text, gazetteer~))
    }
  }
}
