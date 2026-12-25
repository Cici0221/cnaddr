///|
/// One way a name can resolve: the region it denotes and whether the name is
/// only trusted in context.
priv struct NameEntry {
  region : Region
  weak : Bool
  short : Bool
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
/// The trie holding the official name and every alias of every region.
let name_trie : TrieNode = {
  let root = TrieNode::new()
  for region in registry.regions {
    for known in aliases_of(region) {
      root.insert(known.text, { region, weak: known.weak, short: known.short, })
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
/// All regions that the exact name or alias `name` can denote, most
/// significant level first and then by adcode.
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
  let regions = name_trie
    .matches_at(chars, 0)
    .filter(m => m.end == chars.length())
    .map(m => m.entries.map(e => e.region))
    .flatten()
  // Adcodes all have six digits, so string order is numeric order.
  regions.sort_by_key(r => (r.level, r.adcode))
  regions
}
