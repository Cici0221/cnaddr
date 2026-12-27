///|
/// The family names of one character that a recipient's name is expected
/// to begin with. These are the common ones; a name beginning with another
/// character is only accepted after a label such as 收货人.
const SINGLE_SURNAMES : String =
  #|王李张刘陈杨黄赵吴周徐孙马朱胡郭何林高罗郑梁谢宋唐许韩冯邓曹彭曾肖田董袁潘于蒋蔡余杜叶程苏魏吕丁任沈
  #|姚卢姜崔钟谭陆汪范金石廖贾夏韦付方白邹孟熊秦邱江尹薛闫段雷侯龙史陶黎贺顾毛郝龚邵万钱严覃武戴莫孔向汤
  #|常温康施文牛樊葛邢安齐易乔伍庞颜倪庄聂章鲁岳翟殷詹申欧耿关兰焦俞左柳甘祝包宁尚符舒阮柯纪梅童凌毕单季
  #|裴霍涂苗谷盛曲翁冉骆蓝游辛靳柴蒙鲍华喻祁蒲房滕屈饶牟艾尤阳穆司卓缪简项芦麦褚娄窦
  #|戚岑宫费卜冷晏席卫米柏宗瞿桂佟臧闵苟邬卞姬仇栾隋刁巫寇桑郎甄丛仲虞敖巩佘查麻
  #|迟邝封谈匡鞠荆郁胥储栗燕楚鄢劳谌奚皮粟冼蔺闻厉伊仝郜阚屠豆朴盖
  #|廉禹祖漆巴丰卿狄索宣扈晁芮阙浦戈鹿薄邸雍辜裘亓修邰赫况宿
  #|逯茹诸慕嵇湛戎茅檀昝尧

///|
/// Family names of two characters.
const DOUBLE_SURNAMES : String =
  #|欧阳|司马|上官|诸葛|东方|皇甫|尉迟|公孙|慕容|令狐|宇文|长孙|司徒|夏侯|轩辕|端木|独孤|南宫|西门|呼延
  #|澹台|公冶|宗政|濮阳|淳于|单于|太叔|申屠|赫连|闻人|万俟|钟离|鲜于|司空|百里|东郭|完颜|拓跋|纳兰|耶律

///|
let single_surnames : Set[Char] = Set::from_iter(
  SINGLE_SURNAMES.iter().filter(c => c != '\n'),
)

///|
let double_surnames : Set[String] = Set::from_iter(
  DOUBLE_SURNAMES
  .split("\n")
  .flat_map(line => line.split("|"))
  .map(name => name.to_owned())
  .filter(name => name != ""),
)

///|
/// Titles that follow a family name or a full name on a parcel.
let courtesy_titles : Array[String] = [
  "先生", "女士", "小姐", "老师", "同学", "师傅", "医生", "经理",
  "总",
]

///|
/// Characters a name does not end with but a part of an address often
/// does: 文三路 and 万达广场 begin with family names too.
const ADDRESS_ENDINGS : String = "省市区县旗镇乡村路街道巷弄里坊号楼室栋幢层座园苑城厦场院组队屯庄湾桥站店部厂港岛寺庙馆校所局处厅铺"

///|
let address_endings : Set[Char] = Set::from_iter(ADDRESS_ENDINGS.iter())

///|
/// The name without a courtesy title, e.g. 王 for 王先生.
fn without_title(chars : ArrayView[Char]) -> ArrayView[Char] {
  for title in courtesy_titles {
    let size = title.length()
    if chars.length() > size &&
      String::from_iter(chars[chars.length() - size:].iter()) == title {
      return chars[:chars.length() - size]
    }
  }
  chars
}

///|
/// Words on a parcel that begin with a family name and are not names,
/// alone or with more after them: 易碎 and 易碎品.
let not_names : Array[String] = [
  "易碎", "包邮", "包裹", "左侧", "左边", "左手", "单位", "单元",
  "安装", "安全", "项目", "文件", "白天", "周末", "周一", "周二",
  "周三", "周四", "周五", "周六", "周日", "万分", "高层", "金额",
  "方便", "常用", "时间", "余额", "代收", "自提", "到付", "顺丰",
  "申通", "圆通", "中通", "韵达", "邮政", "京东", "快递", "物业",
  "保安", "门卫", "前台", "谢谢", "顾客", "万科", "万达", "华润",
  "金地", "龙湖", "东方明珠", "尽快", "麻烦", "请", "勿",
]

///|
/// Whether the characters have the shape of a person's name: a known
/// family name followed by one or two characters, or by a title.
///
/// This says nothing about whether the same characters name a place;
/// `parse_contact` checks that against the rest of the text.
fn looks_like_name(chars : ArrayView[Char]) -> Bool {
  if chars.contains('·') {
    return is_dotted_name(chars)
  }
  if !chars.iter().all(is_han) {
    return false
  }
  let text = String::from_iter(chars.iter())
  if not_names.iter().any(word => text.has_prefix(word)) {
    return false
  }
  let bare = without_title(chars)
  let titled = bare.length() < chars.length()
  let family = if bare.length() >= 2 &&
    double_surnames.contains(String::from_iter(bare[:2].iter())) {
    2
  } else if bare.length() >= 1 && single_surnames.contains(bare[0]) {
    1
  } else {
    return false
  }
  let given = bare.length() - family
  if titled {
    return given <= 2
  }
  given >= 1 && given <= 2 && !address_endings.contains(bare[bare.length() - 1])
}

///|
/// Names written with a middle dot, as many Uyghur, Kazakh and Tibetan
/// names are: 买买提·艾力.
fn is_dotted_name(chars : ArrayView[Char]) -> Bool {
  let parts = String::from_iter(chars.iter()).split("·").to_array()
  parts.length() >= 2 &&
  chars.length() <= 16 &&
  parts.iter().all(part => part.length() >= 1 && part.iter().all(is_han))
}
