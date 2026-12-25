///|
/// A name under which a region may appear in text.
///
/// A weak name is only trusted when a parent region has already been
/// recognized. "大理" after "云南" means 大理白族自治州; "大理" inside "大理石" on
/// its own means nothing.
priv struct Alias {
  text : String
  weak : Bool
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
fn strong(text : StringView) -> Alias {
  { text: text.to_owned(), weak: false, }
}

///|
fn weak(text : StringView) -> Alias {
  { text: text.to_owned(), weak: true, }
}

///|
/// Names that are shared by many unrelated places and say nothing alone.
const GENERIC_NAMES : String = "城区|郊区|矿区"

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
        Some(short) => out.push(strong(short))
        None =>
          for suffix in ["特别行政区", "自治区", "省", "市"] {
            if name.strip_suffix(suffix) is Some(short) {
              out.push(strong(short))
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
      } else if name.strip_suffix("市") is Some(short) {
        out.push(strong(short))
      } else if name.strip_suffix("地区") is Some(short) {
        out.push(weak(short))
      } else if name.strip_suffix("盟") is Some(short) {
        out.push(weak(short))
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
      } else if name.strip_suffix("市") is Some(short) && short.length() >= 2 {
        // County-level cities such as 昆山市 are often written without 市,
        // but names like 东方 are also ordinary words, so require context.
        out.push(weak(short))
      }
  }
  out
}
