///|
test "a town is recognized without its suffix when a road of its own follows" {
  inspect(
    parsed("江苏省苏州市昆山市花桥光明路777号"),
    content=(
      #|江苏省苏州市昆山市花桥镇 | 光明路777号
    ),
  )
  inspect(
    parsed("昆山花桥 光明路777号"),
    content=(
      #|江苏省苏州市昆山市花桥镇 |  光明路777号
    ),
  )
  // 东莞 has no districts; its towns hang directly below the city.
  inspect(
    parsed("东莞长安振安路5号"),
    content=(
      #|广东省东莞市长安镇 | 振安路5号
    ),
  )
  inspect(
    parsed("北京市朝阳区望京阜通东大街6号"),
    content=(
      #|北京市朝阳区望京街道 | 阜通东大街6号
    ),
  )
}

///|
test "the mention keeps what was written" {
  let address = @towns.parse("昆山市花桥光明路777号")
  json_inspect(address.mentions.map(m => m.text), content=[
    "昆山市", "花桥",
  ])
}

///|
test "a short town name that is part of a road name is left alone" {
  inspect(
    parsed("北京市海淀区中关村大街27号"),
    content=(
      #|北京市海淀区 | 中关村大街27号
    ),
  )
  inspect(
    parsed("北京市海淀区中关村南大街5号"),
    content=(
      #|北京市海淀区 | 中关村南大街5号
    ),
  )
  inspect(
    parsed("北京市海淀区中关村东路1号"),
    content=(
      #|北京市海淀区 | 中关村东路1号
    ),
  )
  inspect(
    parsed("北京市海淀区中关村北二街2号"),
    content=(
      #|北京市海淀区 | 中关村北二街2号
    ),
  )
  inspect(
    parsed("北京市东城区朝阳门内南小街1号"),
    content=(
      #|北京市东城区 | 朝阳门内南小街1号
    ),
  )
  inspect(
    parsed("东莞市虎门大道100号"),
    content=(
      #|广东省东莞市 | 虎门大道100号
    ),
  )
}

///|
test "a short town name before a building is left alone" {
  inspect(
    parsed("北京市朝阳区望京SOHO塔1"),
    content=(
      #|北京市朝阳区 | 望京SOHO塔1
    ),
  )
  inspect(
    parsed("北京市海淀区中关村软件园"),
    content=(
      #|北京市海淀区 | 中关村软件园
    ),
  )
  inspect(
    parsed("昆山市花桥"),
    content=(
      #|江苏省苏州市昆山市 | 花桥
    ),
  )
}

///|
test "a short town name only counts directly after its county or city" {
  inspect(
    parsed("江苏省花桥光明路777号"),
    content=(
      #|江苏省 | 花桥光明路777号
    ),
  )
  inspect(
    parsed("昆山市某某花桥光明路777号"),
    content=(
      #|江苏省苏州市昆山市 | 某某花桥光明路777号
    ),
  )
}

///|
test "a subdistrict named after a street has no short form" {
  // 明德南街 is a street; the subdistrict is named after it.
  inspect(
    parsed("张家口市桥西区明德南街光明路1号"),
    content=(
      #|河北省张家口市桥西区 | 明德南街光明路1号
    ),
  )
}

///|
test "a town written with the suffix of another kind is still found" {
  // 花桥镇 written as a subdistrict, 粤海街道 written as a town.
  inspect(
    parsed("昆山市花桥街道光明路777号"),
    content=(
      #|江苏省苏州市昆山市花桥镇 | 光明路777号
    ),
  )
  inspect(
    parsed("深圳市南山区粤海镇科技园"),
    content=(
      #|广东省深圳市南山区粤海街道 | 科技园
    ),
  )
}

///|
test "towns of an ethnic group keep their full names" {
  inspect(
    parsed("北京市朝阳区常营回族光明路1号"),
    content=(
      #|北京市朝阳区 | 常营回族光明路1号
    ),
  )
}

///|
test "a town named like its district is the district" {
  // 福田街道 is one of ten subdistricts of 福田区.
  inspect(
    parsed("深圳市福田益田路新世界中心47楼"),
    content=(
      #|广东省深圳市 | 福田益田路新世界中心47楼
    ),
  )
}

///|
test "a longer place name is not cut at a town name" {
  // 龙潭寺 and 东湖渠 are places; 龙潭街道 and 东湖街道 exist too.
  inspect(
    parsed("成都市成华区龙潭寺华冠路35号"),
    content=(
      #|四川省成都市成华区 | 龙潭寺华冠路35号
    ),
  )
  inspect(
    parsed("北京市朝阳区东湖渠屏翠西路8号"),
    content=(
      #|北京市朝阳区 | 东湖渠屏翠西路8号
    ),
  )
  inspect(
    parsed("北京市西城区德胜门外大街125号"),
    content=(
      #|北京市西城区 | 德胜门外大街125号
    ),
  )
  inspect(
    parsed("江西省上饶市玉山县怀玉山大道591号"),
    content=(
      #|江西省上饶市玉山县 | 怀玉山大道591号
    ),
  )
}

///|
test "a town under another name does not hide a town of that name" {
  // 渝北区 was divided; only one of its parts has a 龙溪街道.
  inspect(
    parsed("重庆市渝北区龙溪街道嘉州路99号"),
    content=(
      #|重庆市两江新区龙溪街道 | 嘉州路99号
    ),
  )
}

///|
test "a stem that is a district of the same city means the district" {
  // 白云街道 lies in 越秀区; 朝阳乡 in 德惠市.
  inspect(
    parsed("广州白云黄石东路1号"),
    content=(
      #|广东省广州市 | 白云黄石东路1号
    ),
  )
  inspect(
    parsed("长春朝阳人民大街1号"),
    content=(
      #|吉林省长春市 | 朝阳人民大街1号
    ),
  )
  inspect(
    parsed("沈阳市和平镇文化路1号"),
    content=(
      #|辽宁省沈阳市 | 和平镇文化路1号
    ),
  )
}

///|
test "a short town name does not choose between same-named districts" {
  // 长春's 朝阳区 has a 南湖街道, but most addresses mean 北京's.
  inspect(
    parsed("朝阳区南湖光明路1号"),
    content=(
      #|北京市朝阳区 | 南湖光明路1号
    ),
  )
  // The full name does.
  inspect(
    parsed("朝阳区南湖街道光明路1号"),
    content=(
      #|吉林省长春市朝阳区南湖街道 | 光明路1号
    ),
  )
}

///|
test "names are not cut in the middle" {
  inspect(
    parsed("北京市西城区德胜门西滨河路3号"),
    content=(
      #|北京市西城区 | 德胜门西滨河路3号
    ),
  )
  inspect(
    parsed("滨州市中医院路5号"),
    content=(
      #|山东省滨州市 | 中医院路5号
    ),
  )
  inspect(
    parsed("广州市人民医院路1号"),
    content=(
      #|广东省广州市 | 人民医院路1号
    ),
  )
}

///|
test "a street named after the place keeps its name" {
  inspect(
    parsed("北京市海淀区中关村创业大街6号"),
    content=(
      #|北京市海淀区 | 中关村创业大街6号
    ),
  )
  inspect(
    parsed("北京市朝阳区三里屯酒吧街"),
    content=(
      #|北京市朝阳区 | 三里屯酒吧街
    ),
  )
  inspect(
    parsed("重庆市渝中区解放碑步行街"),
    content=(
      #|重庆市渝中区 | 解放碑步行街
    ),
  )
  inspect(
    parsed("昆山市花桥人行道"),
    content=(
      #|江苏省苏州市昆山市 | 花桥人行道
    ),
  )
}

///|
test "a county read by its short name is not ambiguous with its town" {
  // 恭城镇 is the seat of 恭城瑶族自治县.
  let address = @towns.parse("桂林市恭城拥军路12号")
  inspect(
    address.format(),
    content="广西壮族自治区桂林市恭城瑶族自治县拥军路12号",
  )
  inspect(address.is_ambiguous(), content="false")
  inspect(
    @towns.parse("哈尔滨市尚志文化路3号").is_ambiguous(),
    content="false",
  )
}
