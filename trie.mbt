///|
/// One way a name can resolve: the region in force it denotes, how far the
/// name can be trusted, and, for a retired name, what it used to be.
priv struct NameEntry {
  region : Region
  trust : Trust
  former : FormerName?
  /// For a retired region that was divided: the regions sharing its area.
  parts : Array[Region]
}

///|
/// A character trie over every known name.
priv struct TrieNode {
  children : Map[Char, TrieNode]
  entries : Array[NameEntry]
}

///|
fn TrieNode::new() -> TrieNode {
  { children: Map([]), entries: [], }
}

///|
fn TrieNode::insert(self : TrieNode, name : String, entry : NameEntry) -> Unit {
  let node = for c in name; node = self {
    continue node.children.get_or_init(c, TrieNode::new)
  } nobreak {
    node
  }
  node.entries.push(entry)
}

///|
/// The trie holding the official name and every alias of every region in
/// force, and the names of retired records pointing at what replaced them.
let name_trie : TrieNode = {
  let root = TrieNode::new()
  for region in registry.regions {
    for known in aliases_of(region) {
      root.insert(known.text, {
        region,
        trust: known.trust,
        former: None,
        parts: [],
      })
    }
  }
  for record in retired_records.filter(r => r.names_a_place()) {
    for known in aliases_of_former(record.former) {
      root.insert(known.text, {
        region: record.target,
        trust: known.trust,
        former: Some(record.former),
        parts: record.parts,
      })
    }
  }
  root
}

///|
/// A name found in text: the index just past its last character, and what it
/// may denote.
priv struct NameMatch {
  end : Int32
  entries : Array[NameEntry]
}

///|
/// Every name that starts at `chars[start]`, longest first.
fn TrieNode::matches_at(
  self : TrieNode,
  chars : Array[Char],
  start : Int32,
) -> Array[NameMatch] {
  let found : Array[NameMatch] = []
  for i = start, node = self; i < chars.length(); {
    match node.children.get(chars[i]) {
      None => break
      Some(next) => {
        if !next.entries.is_empty() {
          found.push({ end: i + 1, entries: next.entries, })
        }
        continue i + 1, next
      }
    }
  }
  found.rev()
}

///|
/// All regions in force that the exact name or alias `name` can denote,
/// including through a retired name, most significant level first and then
/// by adcode.
///
/// ```mbt check
/// test {
///   let names = @cnaddr.search("鼓楼区").map(r => r.full_name())
///   json_inspect(names, content=[
///     "江苏省南京市鼓楼区", "江苏省徐州市鼓楼区", "福建省福州市鼓楼区",
///     "河南省开封市鼓楼区",
///   ])
/// }
/// ```
pub fn search(name : StringView) -> Array[Region] {
  let chars = name.iter().collect()
  let regions : Array[Region] = []
  for found in name_trie.matches_at(chars, 0) {
    if found.end != chars.length() {
      continue
    }
    for entry in found.entries {
      if !regions.any(r => r.adcode == entry.region.adcode) {
        regions.push(entry.region)
      }
    }
  }
  // Adcodes all have six digits, so string order is numeric order.
  regions.sort_by_key(r => (r.level, r.adcode))
  regions
}
