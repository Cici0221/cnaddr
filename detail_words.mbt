///|
/// The fields a piece of the detail can be put in.
#derive(Eq)
priv enum Slot {
  Township
  Village
  Area
  Road
  Number
  Premise
  Building
  Unit
  Floor
  Room
  Rest
}

///|
fn Slot::index(self : Slot) -> Int32 {
  match self {
    Township => 0
    Village => 1
    Area => 2
    Road => 3
    Number => 4
    Premise => 5
    Building => 6
    Unit => 7
    Floor => 8
    Room => 9
    Rest => 10
  }
}

///|
/// A word that ends a name, as 路 ends 文三路.
priv struct Ending {
  chars : Array[Char]
  slot : Slot
  /// How many characters of name must come before the word.
  min_stem : Int32
  /// Whether the name must stop right after the word. Set for words that
  /// are also common inside names, so that 城 ends 银泰城 in "银泰城2幢" but
  /// not in "城市花园".
  closed : Bool
}

///|
fn endings(
  words : String,
  slot : Slot,
  min_stem : Int32,
  closed : Bool,
) -> Array[Ending] {
  words
  .split("|")
  .map(word => { chars: word.iter().collect(), slot, min_stem, closed, })
  .collect()
}

///|
const PREMISE_WORDS : String =
  #|小区|花园|花苑|花城|大厦|广场|公寓|家园|新村|新苑|中心|大楼|写字楼|商务楼|综合楼|办公楼|教学楼|宿舍楼|门诊楼|航站楼|科技园|产业园|工业园|创业园|软件园|大酒店|酒店|宾馆|医院|卫生院|学校|大学|学院|中学|小学|幼儿园|公馆|山庄|别墅|名苑|雅苑|名邸|华庭|豪庭|市场|商场|商城|百货|超市|大院|宿舍|公司|银行|营业厅|营业部|驿站|服务站|派出所|政府|委员会|管委会|图书馆|体育馆|博物馆|火车站|汽车站|地铁站|客运站|加油站|研究院|研究所|专卖店|旗舰店|基地|码头|机场|公园|天街

///|
/// Parts of a town that are no administrative region: development zones,
/// new districts, industrial parks.
const AREA_WORDS : String = "工业园区|产业园区|科技园区|商务区|集聚区|保税区|示范区|试验区|度假区|风景区|新区|新城|园区"

///|
const CLOSED_PREMISE_WORDS : String = "城|园|苑|府|庭|湾|坊|轩|阁|居|邸|庄|院|厂|馆|站|店|楼|场|部|所|局|厅|校|寺|庙"

///|
/// Every name ending, longest first, so that 街道 is tried before 街 and
/// 新村 before 村.
let name_endings : Array[Ending] = {
  let all = [
    ..endings("街道", Township, 2, false),
    ..endings("镇|乡", Township, 2, false),
    ..endings("社区", Village, 2, false),
    ..endings("村委会|居委会|村", Village, 2, true),
    ..endings("大道|大街|公路|胡同|路|街|巷", Road, 1, false),
    // 和平里 and 东四十条 are neighbourhoods that take house numbers.
    ..endings("道|里", Road, 2, true),
    ..endings("条", Road, 3, true),
    // Ring roads: 西二环38号.
    ..endings(
      "一环|二环|三环|四环|五环|六环|中环|内环|外环",
      Road,
      0,
      true,
    ),
    ..endings(AREA_WORDS, Area, 1, false),
    // These are also used alone, as in 高新区科学大道169号.
    ..endings("高新区|经开区|开发区|工业区", Area, 0, false),
    ..endings(PREMISE_WORDS, Premise, 1, false),
    ..endings(CLOSED_PREMISE_WORDS, Premise, 2, true),
    // Estates named without a word for what they are: 龙台国际, 新天地.
    ..endings("国际|天地", Premise, 2, true),
  ]
  all.sort_by((a, b) => b.chars.length().compare(a.chars.length()))
  all
}

///|
/// Whether `word` is written at `at`.
fn word_at(chars : Array[Char], at : Int32, word : Array[Char]) -> Bool {
  if at + word.length() > chars.length() {
    return false
  }
  for i in 0..<word.length() {
    if chars[at + i] != word[i] {
      return false
    }
  }
  true
}

///|
/// The longest name ending written at `at`. 城 before 市 is the word 城市,
/// not the end of a name.
fn ending_at(chars : Array[Char], at : Int32) -> Ending? {
  for ending in name_endings {
    if word_at(chars, at, ending.chars) {
      let before = if at > 0 { chars[at - 1] } else { ' ' }
      let after = if at + 1 < chars.length() { chars[at + 1] } else { ' ' }
      let inside_word = match ending.chars {
        ['城'] => after == '市'
        // 城乡贸易中心
        ['乡'] => before == '城'
        // 梦想小镇 is an office park and 景德镇 a city.
        ['镇'] => before is ('小' | '德')
        _ => false
      }
      return if inside_word { None } else { Some(ending) }
    }
  }
  None
}

///|
fn is_ascii_letter(c : Char) -> Bool {
  c is ('a'..<='z' | 'A'..<='Z')
}

///|
fn is_ascii_digit(c : Char) -> Bool {
  c is ('0'..<='9')
}

///|
fn is_numeral(c : Char) -> Bool {
  is_chinese_numeral(c) || c is ('零' | '〇' | '两' | '百' | '廿')
}

///|
fn is_direction(c : Char) -> Bool {
  c is ('东' | '南' | '西' | '北' | '中')
}

///|
/// Characters between two pieces of the detail.
fn is_detail_gap(c : Char) -> Bool {
  is_separator(c) ||
  c is ('、' | '/' | ':' | '.' | '_' | '~' | '*' | '，' | '；')
}

///|
/// What a counting word after a number makes of it: 栋 a building, 单元 a
/// unit, 室 a room. Longest first.
let counting_words : Array[(Array[Char], Slot)] = [
  ("号写字楼", Building),
  ("号厂房", Building),
  ("号宿舍楼", Building),
  ("号教学楼", Building),
  ("号公寓楼", Building),
  ("号办公楼", Building),
  ("号商务楼", Building),
  ("号栋", Building),
  ("号楼", Building),
  ("号院", Number),
  ("号馆", Building),
  ("支弄", Number),
  ("单元", Unit),
  ("#楼", Building),
  ("栋", Building),
  ("幢", Building),
  ("座", Building),
  ("塔楼", Building),
  ("塔", Building),
  ("#", Building),
  ("楼", Floor),
  ("层", Floor),
  ("室", Room),
  ("房", Room),
  ("户", Room),
  ("号", Number),
  ("弄", Number),
  ("巷", Number),
  ("门", Unit),
  ("期", Premise),
  ("区", Premise),
  ("组", Village),
  ("队", Village),
].map(pair => (pair.0.iter().collect(), pair.1))

///|
/// Words that turn "3号" into the start of a name: 3号线 is a metro line and
/// 1号路 a road.
const AFTER_NUMBER_NAME : String = "线路街桥门口店厂库仓"
