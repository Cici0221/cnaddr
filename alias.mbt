///|
/// A name under which a region may appear in text.
///
/// A weak name is only trusted when a parent region has already been
/// recognized. "大理" after "云南" means 大理白族自治州; "大理" inside "大理石" on
/// its own means nothing.
priv struct Alias {
  text : String
  weak : Bool
  /// A short form with the administrative suffix removed, such as "南京"
  /// for 南京市. Short forms are also what streets are named after.
  short : Bool
}

///|
/// Province-level names whose short form is not just the name minus a suffix.
let special_province_aliases : Map[String, String] = {
  "内蒙古自治区": "内蒙古",
  "广西壮族自治区": "广西",
  "西藏自治区": "西藏",
  "新疆维吾尔自治区": "新疆",
  "宁夏回族自治区": "宁夏",
}

///|
/// Ethnic group names as they appear inside division names, longest first so
/// that "蒙古族" is tried before "蒙古". "各族" covers 隆林各族自治县.
let ethnic_names : Array[String] = {
  let names = "蒙古|回|藏|维吾尔|苗|彝|壮|布依|朝鲜|满|侗|瑶|白|土家|哈尼|哈萨克|傣|黎|傈僳|佤|畲|拉祜|水|东乡|纳西|景颇|柯尔克孜|土|达斡尔|仫佬|羌|布朗|撒拉|毛南|仡佬|锡伯|阿昌|普米|塔吉克|怒|乌孜别克|俄罗斯|鄂温克|德昂|保安|裕固|京|塔塔尔|独龙|鄂伦春|赫哲|门巴|珞巴|基诺|高山"
  let out : Array[String] = ["各族"]
  for name in names.split("|") {
    out.push("\{name}族")
    // Only multi-character names appear without 族, as in 伊犁哈萨克自治州.
    if name.length() > 1 {
      out.push(name.to_owned())
    }
  }
  out.sort_by_key(name => -name.length())
  out
}

///|
/// Removes ethnic group names from the end of `name` until none is left.
/// "黔南布依族苗族" becomes "黔南".
fn strip_ethnic_names(name : StringView) -> StringView {
  for rest = name {
    match ethnic_names.iter().filter_map(e => rest.strip_suffix(e)).head() {
      Some(shorter) => continue shorter
      None => break rest
    }
  }
}

///|
/// An official name, or a short form that still ends in 州, 县 or 旗.
fn strong(text : StringView) -> Alias {
  { text: text.to_owned(), weak: false, short: false, }
}

///|
/// A name that only counts below an already recognized region.
fn weak(text : StringView) -> Alias {
  { text: text.to_owned(), weak: true, short: true, }
}

///|
/// A suffix-free short form that counts anywhere except in a street name.
fn short(text : StringView) -> Alias {
  { text: text.to_owned(), weak: false, short: true, }
}

///|
/// Names that are shared by many unrelated places and say nothing alone.
const GENERIC_NAMES : String = "城区|郊区|矿区"

///|
/// Short forms of county-level cities that are also ordinary words, common
/// street names or mountains. They are still recognized below a province or
/// city, as in "福建南安".
const EVERYDAY_WORDS : String =
  #|东方|合作|大理|东兴|大安|永安|新民|新乐|永康|福安|高安|高平|开平|安宁|文山|江山|灯塔|磐石|龙泉|龙井|龙口|石狮|长乐|明光|文昌|凤城|海城|兴城|南安|北安|宁安|天门|玉门|津市|界首|赤壁|沙河|三河|临江|东港|平湖|庐山|韶山|峨眉山|武夷山|井冈山|五指山

///|
fn is_everyday_word(name : StringView) -> Bool {
  EVERYDAY_WORDS.split("|").any(n => n == name)
}

///|
fn is_generic_name(name : String) -> Bool {
  GENERIC_NAMES.split("|").any(n => n == name)
}

///|
/// Every name a region can be recognized by, the official name first.
fn aliases_of(region : Region) -> Array[Alias] {
  let name = region.name
  if region.is_placeholder() || is_generic_name(name) || name == "市辖区" {
    return [weak(name)]
  }
  let out = [strong(name)]
  match region.level {
    Province =>
      match special_province_aliases.get(name) {
        Some(bare) => out.push(short(bare))
        None =>
          for suffix in ["特别行政区", "自治区", "省", "市"] {
            if name.strip_suffix(suffix) is Some(bare) {
              out.push(short(bare))
              break
            }
          }
      }
    City =>
      if name.strip_suffix("自治州") is Some(rest) {
        let base = strip_ethnic_names(rest)
        if base.length() >= 2 {
          out.push(strong("\{base}州"))
          out.push(weak(base))
        }
      } else if name.strip_suffix("市") is Some(bare) {
        out.push(short(bare))
      } else if name.strip_suffix("地区") is Some(bare) {
        out.push(weak(bare))
      } else if name.strip_suffix("盟") is Some(bare) {
        out.push(weak(bare))
      }
    County =>
      if name.strip_suffix("自治县") is Some(rest) {
        let base = strip_ethnic_names(rest)
        if base.length() >= 2 {
          out.push(strong("\{base}县"))
          out.push(weak(base))
        }
      } else if name.strip_suffix("自治旗") is Some(rest) {
        let base = strip_ethnic_names(rest)
        if base.length() >= 2 {
          out.push(strong("\{base}旗"))
        }
      } else if name.strip_suffix("市") is Some(bare) && bare.length() >= 2 {
        // County-level cities such as 昆山市 are often written without 市.
        // A few of those short forms are everyday words and need context.
        if is_everyday_word(bare) {
          out.push(weak(bare))
        } else {
          out.push(short(bare))
        }
      }
  }
  out
}
