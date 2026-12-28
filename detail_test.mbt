///|
/// The parts of a detail, each with a one-character label.
fn parts_of(text : String) -> String {
  let detail = @cnaddr.parse_detail(text)
  let out : Array[String] = []
  let add = (label : String, value : String?) => {
    if value is Some(v) {
      out.push("\{label}=\{v}")
    }
  }
  add("镇", detail.township)
  add("村", detail.village)
  add("区", detail.area)
  add("路", detail.road)
  add("号", detail.number)
  add("点", detail.premise)
  add("栋", detail.building)
  add("单元", detail.unit)
  add("层", detail.floor)
  add("室", detail.room)
  if detail.rest != "" {
    out.push("余=\{detail.rest}")
  }
  out.join(" ")
}

///|
test "a road, a house number, a building and a floor" {
  inspect(
    parts_of("虹漕路461号58号楼5楼"),
    content=(
      #|路=虹漕路 号=461号 栋=58号楼 层=5楼
    ),
  )
  inspect(
    parts_of("文三路1号"),
    content=(
      #|路=文三路 号=1号
    ),
  )
  inspect(
    parts_of("中山北路3185号1501室"),
    content=(
      #|路=中山北路 号=3185号 室=1501室
    ),
  )
  inspect(
    parts_of("中关村大街27号院3号楼2单元501"),
    content=(
      #|路=中关村大街 号=27号院 栋=3号楼 单元=2单元 室=501
    ),
  )
}

///|
test "a named place before its building and room" {
  inspect(
    parts_of("北西环西路66号中国技术交易大厦B座1728"),
    content=(
      #|路=北西环西路 号=66号 点=中国技术交易大厦 栋=B座 室=1728
    ),
  )
  inspect(
    parts_of("广州国际采购中心1401"),
    content=(
      #|点=广州国际采购中心 室=1401
    ),
  )
  inspect(
    parts_of("万科城市花园3栋2单元501室"),
    content=(
      #|点=万科城市花园 栋=3栋 单元=2单元 室=501室
    ),
  )
  inspect(
    parts_of("SOHO现代城A座1203"),
    content=(
      #|点=SOHO现代城 栋=A座 室=1203
    ),
  )
  inspect(
    parts_of("龙台国际1610"),
    content=(
      #|点=龙台国际 室=1610
    ),
  )
}

///|
test "a name without an ending is a place only before a building, floor or room" {
  inspect(
    parts_of("文三路1号东方通信5楼"),
    content=(
      #|路=文三路 号=1号 点=东方通信 层=5楼
    ),
  )
  inspect(
    parts_of("文三路1号东方通信"),
    content=(
      #|路=文三路 号=1号 余=东方通信
    ),
  )
  inspect(
    parts_of("请放门口"),
    content=(
      #|余=请放门口
    ),
  )
}

///|
test "the phase and the area of an estate stay with it" {
  inspect(
    parts_of("南京西路1266号恒隆二期"),
    content=(
      #|路=南京西路 号=1266号 点=恒隆二期
    ),
  )
  inspect(
    parts_of("银泰城2期A区3#楼"),
    content=(
      #|点=银泰城2期A区 栋=3#楼
    ),
  )
  inspect(
    parts_of("翠苑东区12幢3单元402"),
    content=(
      #|点=翠苑东区 栋=12幢 单元=3单元 室=402
    ),
  )
  inspect(
    parts_of("阳光花园3区12号楼"),
    content=(
      #|点=阳光花园3区 栋=12号楼
    ),
  )
}

///|
test "a road keeps its section, its direction and its corner" {
  inspect(
    parts_of("天府大道北段1700号环球中心"),
    content=(
      #|路=天府大道北段 号=1700号 点=环球中心
    ),
  )
  inspect(
    parts_of("人民南路二段18号川信大厦8楼"),
    content=(
      #|路=人民南路二段 号=18号 点=川信大厦 层=8楼
    ),
  )
  inspect(
    parts_of("一环路北一段99号"),
    content=(
      #|路=一环路北一段 号=99号
    ),
  )
  inspect(
    parts_of("广州大道北197号"),
    content=(
      #|路=广州大道北 号=197号
    ),
  )
  inspect(
    parts_of("文三路与学院路交叉口"),
    content=(
      #|路=文三路与学院路交叉口
    ),
  )
  inspect(
    parts_of("解放路幸福巷12号"),
    content=(
      #|路=解放路幸福巷 号=12号
    ),
  )
}

///|
test "an ending that another ending follows does not end the name" {
  inspect(
    parts_of("金街广场5楼"),
    content=(
      #|点=金街广场 层=5楼
    ),
  )
  inspect(
    parts_of("世纪公园路12号"),
    content=(
      #|路=世纪公园路 号=12号
    ),
  )
  inspect(
    parts_of("文三路大厦5楼"),
    content=(
      #|点=文三路大厦 层=5楼
    ),
  )
  inspect(
    parts_of("人民路花园小区3栋"),
    content=(
      #|路=人民路 点=花园小区 栋=3栋
    ),
  )
  inspect(
    parts_of("学院路文三大厦"),
    content=(
      #|路=学院路 点=文三大厦
    ),
  )
  inspect(
    parts_of("明德南街街道12号"),
    content=(
      #|镇=明德南街街道 号=12号
    ),
  )
}

///|
test "numbers that are part of a name are left in it" {
  inspect(
    parts_of("八一路12号"),
    content=(
      #|路=八一路 号=12号
    ),
  )
  inspect(
    parts_of("经十路1号"),
    content=(
      #|路=经十路 号=1号
    ),
  )
  inspect(
    parts_of("科园2路10号"),
    content=(
      #|路=科园2路 号=10号
    ),
  )
  inspect(
    parts_of("798艺术区"),
    content=(
      #|余=798艺术区
    ),
  )
  inspect(
    parts_of("地铁3号线龙华站"),
    content=(
      #|点=地铁3号线龙华站
    ),
  )
  inspect(
    parts_of("下沙8号大街19号"),
    content=(
      #|路=下沙8号大街 号=19号
    ),
  )
  inspect(
    parts_of("五一广场"),
    content=(
      #|点=五一广场
    ),
  )
}

///|
test "house numbers with lanes, letters and additions" {
  inspect(
    parts_of("解放路123弄5号302室"),
    content=(
      #|路=解放路 号=123弄5号 室=302室
    ),
  )
  inspect(
    parts_of("朝阳门外大街甲6号万通中心D座"),
    content=(
      #|路=朝阳门外大街 号=甲6号 点=万通中心 栋=D座
    ),
  )
  inspect(
    parts_of("文三路12号之3"),
    content=(
      #|路=文三路 号=12号之3
    ),
  )
  inspect(
    parts_of("文三路12号附3号"),
    content=(
      #|路=文三路 号=12号附3号
    ),
  )
  inspect(
    parts_of("南李路2附1号"),
    content=(
      #|路=南李路 号=2附1号
    ),
  )
  inspect(
    parts_of("株洲路139号甲"),
    content=(
      #|路=株洲路 号=139号甲
    ),
  )
  inspect(
    parts_of("江夏大道特1号"),
    content=(
      #|路=江夏大道 号=特1号
    ),
  )
}

///|
test "a number without a counting word" {
  inspect(
    parts_of("3-2-501"),
    content=(
      #|栋=3 单元=2 室=501
    ),
  )
  inspect(
    parts_of("阳光小区5-302"),
    content=(
      #|点=阳光小区 栋=5 室=302
    ),
  )
  inspect(
    parts_of("阳光小区5栋2-302"),
    content=(
      #|点=阳光小区 栋=5栋 单元=2 室=302
    ),
  )
  inspect(
    parts_of("文三路 123"),
    content=(
      #|路=文三路 号=123
    ),
  )
  inspect(
    parts_of("文三路12-3"),
    content=(
      #|路=文三路 号=12-3
    ),
  )
  inspect(
    parts_of("外经贸大厦901-904"),
    content=(
      #|点=外经贸大厦 室=901-904
    ),
  )
  inspect(
    parts_of("环球广场3310"),
    content=(
      #|点=环球广场 室=3310
    ),
  )
}

///|
test "floors" {
  inspect(
    parts_of("文三路1号-1楼"),
    content=(
      #|路=文三路 号=1号 层=-1楼
    ),
  )
  inspect(
    parts_of("文三路1号地下一层"),
    content=(
      #|路=文三路 号=1号 层=地下一层
    ),
  )
  inspect(
    parts_of("名门世家8号楼25F"),
    content=(
      #|点=名门世家 栋=8号楼 层=25F
    ),
  )
  inspect(
    parts_of("维多利大厦十三层"),
    content=(
      #|点=维多利大厦 层=十三层
    ),
  )
  inspect(
    parts_of("文三路1号负2层"),
    content=(
      #|路=文三路 号=1号 层=负2层
    ),
  )
}

///|
test "which 楼 is a building" {
  inspect(
    parts_of("5楼2单元301"),
    content=(
      #|栋=5楼 单元=2单元 室=301
    ),
  )
  inspect(
    parts_of("电子城103楼7层"),
    content=(
      #|点=电子城 栋=103楼 层=7层
    ),
  )
  inspect(
    parts_of("长江软件园A楼430室"),
    content=(
      #|点=长江软件园 栋=A楼 室=430室
    ),
  )
  inspect(
    parts_of("英蓝大厦南楼3层"),
    content=(
      #|点=英蓝大厦 栋=南楼 层=3层
    ),
  )
  inspect(
    parts_of("万达广场8号写字楼1003室"),
    content=(
      #|点=万达广场 栋=8号写字楼 室=1003室
    ),
  )
  inspect(
    parts_of("5楼501室"),
    content=(
      #|层=5楼 室=501室
    ),
  )
}

///|
test "townships, villages and development zones" {
  inspect(
    parts_of("新华镇人民路12号"),
    content=(
      #|镇=新华镇 路=人民路 号=12号
    ),
  )
  inspect(
    parts_of("李家村3组12号"),
    content=(
      #|村=李家村3组 号=12号
    ),
  )
  inspect(
    parts_of("虎门镇赤岗社区赤岗大道66号"),
    content=(
      #|镇=虎门镇 村=赤岗社区 路=赤岗大道 号=66号
    ),
  )
  inspect(
    parts_of("高新区科学大道169号"),
    content=(
      #|区=高新区 路=科学大道 号=169号
    ),
  )
  inspect(
    parts_of("龙华新区大浪街道华宁路颐丰华大厦13楼"),
    content=(
      #|镇=大浪街道 区=龙华新区 路=华宁路 点=颐丰华大厦 层=13楼
    ),
  )
  inspect(
    parts_of("中关村南大街5号"),
    content=(
      #|路=中关村南大街 号=5号
    ),
  )
}

///|
test "a place named before the road gives way to the one after it" {
  inspect(
    parts_of("人民广场西安大路339号安华大厦15楼"),
    content=(
      #|区=人民广场 路=西安大路 号=339号 点=安华大厦 层=15楼
    ),
  )
  inspect(
    parts_of("珠江新城华夏路16号富力盈凯广场1310室"),
    content=(
      #|区=珠江新城 路=华夏路 号=16号 点=富力盈凯广场 室=1310室
    ),
  )
  inspect(
    parts_of("阳光小区人民路12号"),
    content=(
      #|路=人民路 号=12号 点=阳光小区
    ),
  )
}

///|
test "remarks and gaps" {
  inspect(
    parts_of("文三路1号(近学院路)"),
    content=(
      #|路=文三路 号=1号 余=(近学院路)
    ),
  )
  inspect(
    parts_of("文三路1号（东方通信大厦）5楼"),
    content=(
      #|路=文三路 号=1号 层=5楼 余=(东方通信大厦)
    ),
  )
  inspect(
    parts_of("文三路１号，东方通信大厦，５楼"),
    content=(
      #|路=文三路 号=1号 点=东方通信大厦 层=5楼
    ),
  )
  inspect(
    parts_of("文三路1号 东方通信大厦 A座 1203"),
    content=(
      #|路=文三路 号=1号 点=东方通信大厦 栋=A座 室=1203
    ),
  )
  inspect(parts_of(""))
}

///|
test "what is said twice is kept in rest" {
  inspect(
    parts_of("文三路1号学院路2号"),
    content=(
      #|路=文三路 号=1号 余=学院路2号
    ),
  )
  inspect(
    parts_of("万达广场5楼银泰城"),
    content=(
      #|点=万达广场 层=5楼 余=银泰城
    ),
  )
  inspect(
    parts_of("文三路1号 3栋 5栋"),
    content=(
      #|路=文三路 号=1号 栋=3栋 余=5栋
    ),
  )
}

///|
test "the detail of a parsed address" {
  let address = @cnaddr.parse("上海市徐汇区虹漕路461号58号楼5楼")
  let detail = address.structure()
  inspect(detail.road.unwrap_or("-"), content="虹漕路")
  inspect(detail.building.unwrap_or("-"), content="58号楼")
  inspect(detail.is_empty(), content="false")
  inspect(@cnaddr.parse_detail("请放门口").is_empty(), content="true")
  inspect(@cnaddr.parse_detail("").is_empty(), content="true")
}

///|
/// The letters, digits and Chinese characters of `text`, sorted.
fn signs_of(text : String) -> Array[Char] {
  let signs : Array[Char] = text
    .iter()
    .filter(c => {
      c.is_ascii_digit() ||
      c.is_ascii_alphabetic() ||
      c is ('\u{4e00}'..<='\u{9fff}')
    })
    .collect()
  signs.sort()
  signs
}

///|
test "no character is lost or written twice" {
  let texts = [
    "北西环西路66号中国技术交易大厦B座1728", "人民广场西安大路339号安华大厦15楼",
    "文三路1号学院路2号", "3栋5栋", "金沙江路1340弄57号D区4栋3、4层",
    "3-2-501", "熊岳镇滨城大道南、火山大街东交汇处", "国贸建外SOHO 西区18号楼20层富邦汇融",
    "汉口路300号解放日报大厦19楼/汉口路266号申大厦20楼", "之之之号号号楼楼楼",
    "-1-2-3-4-5-6", "((()", "路路路", "#3#", "甲乙丙丁", "第第3栋", "地下",
    "1234567890123456789012345678901234567890",
  ]
  for text in texts {
    let d = @cnaddr.parse_detail(text)
    let fields = [
      d.township,
      d.village,
      d.area,
      d.road,
      d.number,
      d.premise,
      d.building,
      d.unit,
      d.floor,
      d.room,
    ].map(v => v.unwrap_or(""))
    let joined = fields.join("") + d.rest
    assert_eq(signs_of(joined), signs_of(text))
  }
}
