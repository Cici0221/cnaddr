///|
test "a door number in 号 inside a building is the room" {
  inspect(
    parts_of("阳光小区12栋1单元3楼302号"),
    content=(
      #|点=阳光小区 栋=12栋 单元=1单元 层=3楼 室=302号
    ),
  )
  inspect(
    parts_of("阳光小区3号楼2单元501号"),
    content=(
      #|点=阳光小区 栋=3号楼 单元=2单元 室=501号
    ),
  )
  inspect(
    parts_of("天府大道北段环球中心7栋1单元14楼1428号"),
    content=(
      #|路=天府大道北段 点=环球中心 栋=7栋 单元=1单元 层=14楼 室=1428号
    ),
  )
  inspect(
    parts_of("鱼池子85号"),
    content=(
      #|号=85号 余=鱼池子
    ),
  )
  inspect(
    parts_of("解放路123弄5号"),
    content=(
      #|路=解放路 号=123弄5号
    ),
  )
}

///|
test "a township named after a road" {
  inspect(
    parts_of("学院路街道成府路28号"),
    content=(
      #|镇=学院路街道 路=成府路 号=28号
    ),
  )
  inspect(
    parts_of("南京西路街道威海路500号"),
    content=(
      #|镇=南京西路街道 路=威海路 号=500号
    ),
  )
  inspect(
    parts_of("新街口街道珠江路88号"),
    content=(
      #|镇=新街口街道 路=珠江路 号=88号
    ),
  )
  inspect(
    parts_of("五一路社区人民路12号"),
    content=(
      #|村=五一路社区 路=人民路 号=12号
    ),
  )
}

///|
test "口 after a road may begin the next name" {
  inspect(
    parts_of("天河路口腔医院3楼"),
    content=(
      #|路=天河路 点=口腔医院 层=3楼
    ),
  )
  inspect(
    parts_of("建设路口岸大厦5楼"),
    content=(
      #|路=建设路 点=口岸大厦 层=5楼
    ),
  )
  inspect(
    parts_of("滨和路口中赢国际大厦"),
    content=(
      #|路=滨和路口 点=中赢国际大厦
    ),
  )
  inspect(
    parts_of("长江路与黄河路交口东方大厦5楼"),
    content=(
      #|路=长江路与黄河路交口 点=东方大厦 层=5楼
    ),
  )
}

///|
test "a second address does not fill the first" {
  inspect(
    parts_of(
      "新泺大街1768号2层/西安市高新六路38号腾飞创新中心",
    ),
    content=(
      #|路=新泺大街 号=1768号 点=腾飞创新中心 层=2层 余=西安市高新六路38号
    ),
  )
  inspect(
    parts_of("文三路1号2层 学院路38号"),
    content=(
      #|路=文三路 号=1号 层=2层 余=学院路38号
    ),
  )
}

///|
test "ranges of floors and rooms" {
  inspect(
    parts_of("万达广场5-6F"),
    content=(
      #|点=万达广场 层=5-6F
    ),
  )
  inspect(
    parts_of("雨润国际广场8-13F"),
    content=(
      #|点=雨润国际广场 层=8-13F
    ),
  )
  inspect(
    parts_of("万达广场12楼03-05"),
    content=(
      #|点=万达广场 层=12楼 室=03-05
    ),
  )
  inspect(
    parts_of("2层201-1"),
    content=(
      #|层=2层 室=201-1
    ),
  )
  inspect(
    parts_of("地王大厦2513-15"),
    content=(
      #|点=地王大厦 室=2513-15
    ),
  )
  inspect(
    parts_of("阳光小区3-501室"),
    content=(
      #|点=阳光小区 栋=3 室=501室
    ),
  )
  inspect(
    parts_of("24号楼204～206室"),
    content=(
      #|栋=24号楼 室=204~206室
    ),
  )
  inspect(
    parts_of("1号楼3、4层"),
    content=(
      #|栋=1号楼 层=4层 余=3
    ),
  )
  inspect(
    parts_of("卓越世纪中心4号楼1009、1010"),
    content=(
      #|点=卓越世纪中心 栋=4号楼 室=1009 余=1010
    ),
  )
}

///|
test "floors below ground written with F" {
  inspect(
    parts_of("文三路1号-1F"),
    content=(
      #|路=文三路 号=1号 层=-1F
    ),
  )
  inspect(
    parts_of("万达广场负1F"),
    content=(
      #|点=万达广场 层=负1F
    ),
  )
  inspect(
    parts_of("万达广场B1F"),
    content=(
      #|点=万达广场 层=B1F
    ),
  )
}

///|
test "a suite on a floor of a tower" {
  inspect(
    parts_of("万达广场45楼4501单元"),
    content=(
      #|点=万达广场 单元=4501单元 层=45楼
    ),
  )
  inspect(
    parts_of("富力盈通13楼1303单元"),
    content=(
      #|点=富力盈通 单元=1303单元 层=13楼
    ),
  )
  inspect(
    parts_of("阳光小区5楼2单元301"),
    content=(
      #|点=阳光小区 栋=5楼 单元=2单元 室=301
    ),
  )
}

///|
test "towers and buildings with Latin names" {
  inspect(
    parts_of("望京SOHO T3 B座1208"),
    content=(
      #|点=望京SOHO 栋=T3 室=1208 余=B座
    ),
  )
  inspect(
    parts_of("西环广场T2 1201"),
    content=(
      #|点=西环广场 栋=T2 室=1201
    ),
  )
  inspect(
    parts_of("三里屯SOHO5号楼"),
    content=(
      #|点=三里屯SOHO 栋=5号楼
    ),
  )
  inspect(
    parts_of("万科星火ONLINE7栋"),
    content=(
      #|点=万科星火ONLINE 栋=7栋
    ),
  )
  inspect(
    parts_of("23楼D室"),
    content=(
      #|层=23楼 室=D室
    ),
  )
  inspect(
    parts_of("B塔6楼"),
    content=(
      #|栋=B塔 层=6楼
    ),
  )
}

///|
test "named buildings with a number" {
  inspect(
    parts_of("5号宿舍楼302"),
    content=(
      #|栋=5号宿舍楼 室=302
    ),
  )
  inspect(
    parts_of("2号教学楼3楼"),
    content=(
      #|栋=2号教学楼 层=3楼
    ),
  )
  inspect(
    parts_of("6号公寓楼302"),
    content=(
      #|栋=6号公寓楼 室=302
    ),
  )
  inspect(
    parts_of("1号商务楼801"),
    content=(
      #|栋=1号商务楼 室=801
    ),
  )
  inspect(
    parts_of("悦享中心B塔楼10层"),
    content=(
      #|点=悦享中心 栋=B塔楼 层=10层
    ),
  )
}

///|
test "words that only look like a township or a road" {
  inspect(
    parts_of("新华镇镇中路5号"),
    content=(
      #|镇=新华镇 路=镇中路 号=5号
    ),
  )
  inspect(
    parts_of("北京城乡贸易中心5楼"),
    content=(
      #|点=北京城乡贸易中心 层=5楼
    ),
  )
  inspect(
    parts_of("梦想小镇3栋"),
    content=(
      #|点=梦想小镇 栋=3栋
    ),
  )
  inspect(
    parts_of("龙湖时代天街2号楼501"),
    content=(
      #|点=龙湖时代天街 栋=2号楼 室=501
    ),
  )
  inspect(
    parts_of("西二环38号"),
    content=(
      #|路=西二环 号=38号
    ),
  )
  inspect(
    parts_of("东三环中路1号"),
    content=(
      #|路=东三环中路 号=1号
    ),
  )
  inspect(
    parts_of("文三路1.5公里"),
    content=(
      #|路=文三路 余=1 5公里
    ),
  )
}

///|
test "more numerals and brackets" {
  inspect(
    parts_of("人民路一〇一号"),
    content=(
      #|路=人民路 号=一〇一号
    ),
  )
  inspect(
    parts_of("二〇三室"),
    content=(
      #|室=二〇三室
    ),
  )
  inspect(
    parts_of("文三路1号(A(B)C)5楼"),
    content=(
      #|路=文三路 号=1号 层=5楼 余=(A(B)C)
    ),
  )
  inspect(
    parts_of("人民广场西安大路339号恒隆5楼"),
    content=(
      #|区=人民广场 路=西安大路 号=339号 点=恒隆 层=5楼
    ),
  )
}

///|
test "long runs of numbers are read in one pass" {
  // Each of these once made the reader call itself for every repeat.
  for piece in ["1楼", "1附", "一", "abc1-1", "(", "号"] {
    let detail = @cnaddr.parse_detail(piece.repeat(20000))
    assert_true(detail.rest.length() >= 0)
  }
}
