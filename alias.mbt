///|
/// How far a name can be trusted to mean a region when it appears in text.
priv enum Trust {
  /// An official name such as 南京市, or a short form that still ends in an
  /// administrative suffix, such as 黔南州 or 长阳县.
  Always
  /// A form with the suffix removed, such as 南京. Streets are named after
  /// these, so "南京西路" is not 南京.
  Short
  /// A two-character county name such as 和县. In the middle of running text
  /// the same two characters are usually something else ("乡镇和县政府"), so it
  /// must not directly follow another Chinese character.
  Boundary
  /// A form that is also an ordinary word, such as 大理 or 东方. It only
  /// counts below a region that has already been recognized, as in "云南大理".
  Context
  /// A name so generic that many cities have one, such as 城区 or 新区. It
  /// only counts directly after the city it belongs to, as in "阳泉市城区";
  /// a few characters on, the "新区" of "唐山高新区" is part of another word.
  Adjacent
  /// A town without its suffix, such as 花桥 for 花桥镇. Estates, roads and
  /// companies carry such names too, so it only counts directly after a
  /// city or county and before a road, village or community with a name of
  /// its own, as in "昆山市花桥光明路". It never decides which of several
  /// same-named districts is meant.
  Leading
}

///|
/// A name under which a region may appear in text.
priv struct Alias {
  text : String
  trust : Trust
}

///|
/// Province-level names whose short form also drops an ethnic group name.
let special_province_aliases : Map[String, String] = {
  "广西壮族自治区": "广西",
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
fn Alias::new(text : StringView, trust : Trust) -> Alias {
  { text: text.to_owned(), trust, }
}

///|
/// Names that are shared by many unrelated places and say nothing alone.
const GENERIC_NAMES : String = "城区|郊区|矿区|东区|西区|市区|新区"

///|
/// Short forms of cities that are also ordinary words, parts of ordinary
/// words, common street names or mountains: 三明 in 三明治, 日照 in 日照充足,
/// 中山 in 中山公园. They are still recognized below a province or city, as in
/// "福建南安", and under their full names.
const EVERYDAY_WORDS : String =
  #|东方|合作|大理|东兴|大安|永安|新民|新乐|永康|福安|高安|高平|开平|安宁|文山|江山|灯塔|磐石|龙泉|龙井|龙口|石狮|长乐|明光|文昌|凤城|海城|兴城|南安|北安|宁安|天门|玉门|津市|界首|赤壁|沙河|三河|临江|东港|平湖|四会|庐山|韶山|峨眉山|武夷山|井冈山|五指山|三明|日照|白银|黄山|大同|安康|来宾|朝阳|白山|白城|黑河|海东|山南|清远|北海|丽水|金昌|平凉|四平|通化|保山|安顺|中山

///|
fn is_everyday_word(name : StringView) -> Bool {
  EVERYDAY_WORDS.split("|").any(n => n == name)
}

///|
fn is_generic_name(name : String) -> Bool {
  GENERIC_NAMES.split("|").any(n => n == name)
}

///|
/// The trust to place in a city name once its 市 has been removed.
fn short_form_trust(bare : StringView) -> Trust {
  if is_everyday_word(bare) {
    Context
  } else {
    Short
  }
}

///|
/// Every name a region can be recognized by, the official name first.
fn aliases_of(region : Region) -> Array[Alias] {
  let name = region.name
  if is_generic_name(name) {
    return [Alias::new(name, Adjacent)]
  }
  if region.level is County && name.length() == 2 {
    return [Alias::new(name, Boundary)]
  }
  let out = [Alias::new(name, Always)]
  match region.level {
    Province => {
      let bare = match special_province_aliases.get(name) {
        Some(bare) => Some(bare)
        None =>
          ["特别行政区", "自治区", "省", "市"]
          .iter()
          .filter_map(suffix => name.strip_suffix(suffix))
          .head()
          .map(rest => rest.to_owned())
      }
      if bare is Some(bare) {
        out.push(Alias::new(bare, Short))
        // People often write an autonomous region as if it were a province.
        if name.has_suffix("自治区") {
          out.push(Alias::new("\{bare}省", Always))
        }
      }
    }
    City =>
      if name.strip_suffix("自治州") is Some(rest) {
        let base = strip_ethnic_names(rest)
        if base.length() >= 2 {
          out.push(Alias::new("\{base}州", Always))
          out.push(Alias::new(base, Context))
        }
      } else if name.strip_suffix("市") is Some(bare) {
        out.push(Alias::new(bare, short_form_trust(bare)))
      } else if name.strip_suffix("地区") is Some(bare) {
        out.push(Alias::new(bare, Context))
      } else if name.strip_suffix("盟") is Some(bare) {
        out.push(Alias::new(bare, Context))
      }
    County =>
      if name.strip_suffix("自治县") is Some(rest) {
        let base = strip_ethnic_names(rest)
        if base.length() >= 2 {
          out.push(Alias::new("\{base}县", Always))
          out.push(Alias::new(base, Context))
        }
      } else if name.strip_suffix("自治旗") is Some(rest) {
        let base = strip_ethnic_names(rest)
        if base.length() >= 2 {
          out.push(Alias::new("\{base}旗", Always))
        }
      } else if name.strip_suffix("市") is Some(bare) && bare.length() >= 2 {
        // County-level cities such as 昆山市 are often written without 市.
        out.push(Alias::new(bare, short_form_trust(bare)))
      }
    // Places below a county are added with their own names only.
    Town => ()
  }
  out
}

///|
/// The names a retired record can be recognized by. A former name gets the
/// same treatment as a current one of its level, except that only
/// prefecture-level cities also get a short form: "襄樊" for 襄樊市.
fn aliases_of_former(former : FormerName) -> Array[Alias] {
  let name = former.name
  if is_generic_name(name) {
    return [Alias::new(name, Adjacent)]
  }
  let level = level_of_adcode(former.adcode)
  if level is County && name.length() == 2 {
    return [Alias::new(name, Boundary)]
  }
  let out = [Alias::new(name, Always)]
  if level is City &&
    name.strip_suffix("市") is Some(bare) &&
    bare.length() >= 2 {
    out.push(Alias::new(bare, short_form_trust(bare)))
  }
  out
}
