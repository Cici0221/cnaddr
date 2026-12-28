# cnaddr

从中文文本里认出省、市、区县，并给出行政区划代码。纯 MoonBit 实现，没有外部依赖。

```
"我家的地址是江苏淮安清江浦区人民路111号"
  → 江苏省 / 淮安市 / 清江浦区   adcode 320812   详细地址 "人民路111号"
```

它解决的是这样一类问题：手里有一批地址、招标公告、企业名录或物流单，文字里只写了"河源市教育局"或"鼓楼区湖南路 1 号"，需要知道它属于哪个省、哪个市，才能按地区筛选、统计或补全。

- 区划数据是 2025 年的国家代码表，共 3212 个省、市、区县；另有一个可选的子包，带 38,785 个乡镇街道。
- 认得 1981 年以来撤销和改名的 3539 条旧地名、旧代码记录："重庆市开县""上海闸北区""湖北襄樊"会对应到今天的开州区、静安区、襄阳市。
- 能把粘贴进来的一整段收货信息拆成姓名、电话、邮编和地址。
- 功能上对标 Python 的 [cpca](https://github.com/DQinYuan/chinese_province_city_area_mapper)，并在它经常出错的几个地方重新做了设计，见[与 cpca 的差异](#与-cpca-的差异)。

**在线试用：<https://cici0221.github.io/cnaddr/>**（在浏览器里运行，不上传内容）

## 这个库做什么

核心只有一件事：**从一段中文里认出它说的是哪个省、哪个市、哪个区县**，给出今天的行政区划代码。其余的功能都搭在这件事上面，用不到可以不看。

| 层 | 做什么 | 入口 |
|---|---|---|
| 核心 | 认出省、市、区县、乡镇；处理重名、简称、旧地名 | `parse`、`extract`、`lookup` |
| 读懂一行 | 把收货信息拆成姓名、电话、地址；把详细地址拆成路、门牌、楼栋 | `parse_contact`、`parse_detail` |
| 读懂一批 | 找出有问题的行、重复的单、同一地址的不同写法 | `Batch` |
| 交出去 | 整理成发货表，写成 CSV 或 Excel | `shipping_rows`、子包 `xlsx` |

每个设计决定为什么这样定，写在[设计说明](docs/DESIGN.md)里；每个版本改了什么，见[更新日志](CHANGELOG.md)。

## 安装

```
moon add Cici0221/cnaddr
```

在 `moon.pkg` 里引入：

```
import {
  "Cici0221/cnaddr",
}
```

## 核心：认出地址

### 解析一条地址

`parse` 认出开头的省市区，剩下的部分放进 `detail`。缺失的层级会根据区划代码补全。

```mbt check
///|
test "parse fills in the levels the text leaves out" {
  let address = @cnaddr.parse("徐汇区虹漕路461号58号楼5楼")
  inspect(
    address.format(),
    content="上海市徐汇区虹漕路461号58号楼5楼",
  )
  debug_inspect(address.adcode(), content="Some(\"310104\")")
  inspect(address.detail, content="虹漕路461号58号楼5楼")
  guard address.province is Some(province) else { fail("no province") }
  inspect(province.name, content="上海市")
}
```

简称也能识别：`江苏`、`淮安`、`黔南州`、`长阳县`（长阳土家族自治县）。

```mbt check
///|
test "short forms are understood" {
  inspect(
    @cnaddr.parse("贵州黔南州长顺县长寨街道").format(),
    content="贵州省黔南布依族苗族自治州长顺县长寨街道",
  )
  inspect(
    @cnaddr.parse("湖北宜昌长阳县龙舟大道").format(),
    content="湖北省宜昌市长阳土家族自治县龙舟大道",
  )
}
```

### 从长文本里找出所有地址

```mbt check
///|
test "extract finds every address in a longer text" {
  let text = "分店位于徐汇区虹漕路461号和泉州市洛江区万安塘西工业区以及南京鼓楼区"
  let found = @cnaddr.extract(text)
  json_inspect(found.map(a => a.format()), content=[
    "上海市徐汇区", "福建省泉州市洛江区", "江苏省南京市鼓楼区",
  ])
  // Each mention records where it was found, as UTF-16 offsets.
  let first = found[0].mentions[0]
  inspect(text[first.start:first.end], content="徐汇区")
}
```

### 重名的区

全国有 26 个区名被不止一个城市使用（朝阳区、南山区、鼓楼区……）。前面有省或市时，按上下文确定；没有时，取真实地址里最常见的那个，并把其他可能列在 `alternatives` 里。调用方可以用 `hints` 指定。

```mbt check
///|
test "ambiguous district names" {
  // Context decides.
  inspect(
    @cnaddr.parse("吉林省朝阳区").format(),
    content="吉林省长春市朝阳区",
  )
  // No context: the usual meaning, with the others listed.
  let address = @cnaddr.parse("朝阳区建国路89号")
  inspect(address.format(), content="北京市朝阳区建国路89号")
  assert_true(address.is_ambiguous())
  json_inspect(address.alternatives.map(r => r.full_name()), content=[
    "吉林省长春市朝阳区",
  ])
  // The caller knows better.
  let hinted = @cnaddr.parse("朝阳区建国路89号", hints={
    "朝阳区": "220104",
  })
  inspect(hinted.format(), content="吉林省长春市朝阳区建国路89号")
}
```

### 旧地名和旧代码

区划每年都在调整。旧合同、旧档案、身份证号的前六位，用的都是当年的名称和代码。`parse` 遇到已撤销的名称时给出今天的区划，并在 `mentions` 里记下原文用的是哪个旧名。

```mbt check
///|
test "retired names and codes" {
  let address = @cnaddr.parse("重庆市开县人民路1号")
  inspect(address.format(), content="重庆市开州区人民路1号")
  assert_true(address.uses_former_name())
  // 开县 belonged to 四川 until 1997; an address from then still resolves.
  inspect(
    @cnaddr.parse("四川省万县市开县").format(),
    content="重庆市开州区",
  )
  // The first six digits of an identity card number are the code of the
  // time. 310108 was 闸北区, merged into 静安区 in 2015.
  json_inspect(@cnaddr.successors("310108").map(r => r.full_name()), content=[
    "上海市静安区",
  ])
  // 邯郸县 was divided between two districts in 2016.
  json_inspect(@cnaddr.successors("130421").map(r => r.name), content=[
    "邯山区", "丛台区",
  ])
  guard @cnaddr.lookup("500154") is Some(kaizhou) else { fail("no region") }
  json_inspect(kaizhou.former_names().map(f => (f.name, f.adcode, f.until)), content=[
    ["开县", "512222", 1992],
    ["开县", "511221", 1997],
    ["开县", "500234", 2016],
  ])
}
```

被拆分的旧区划（如邯郸县）在地址里只能认到它上一级的邯郸市，`alternatives` 会列出今天分属的各区。旧地址里常见的"地级市＋县"写法也能处理：巢湖在 2011 年前是地级市，"安徽省巢湖市庐江县"会认到今天合肥市的庐江县，而不是停在今天县级的巢湖市。

### 乡镇街道

默认只认到区县，这样核心包保持小巧。需要乡镇一级时引入子包 `Cici0221/cnaddr/towns`：

```
import {
  "Cici0221/cnaddr",
  "Cici0221/cnaddr/towns",
}
```

```mbt nocheck
///|
test "towns" {
  let address = @towns.parse("北京市海淀区中关村街道丹棱街5号")
  guard address.town is Some(town) else { fail("no town") }
  inspect(town.name, content="中关村街道")
  inspect(address.adcode().unwrap_or("-"), content="110108011")
  inspect(address.detail, content="丹棱街5号")
  // A town name that is unique within the city is found without its county.
  inspect(
    @towns.parse("苏州市花桥镇光明路").format(),
    content="江苏省苏州市昆山市花桥镇光明路",
  )
}
```

全国有 82 个"城关镇"、几十个"太平镇"。所以乡镇名只在它所属的区县之后才算数；跟在市或省后面时，只有该范围内独此一个才算。单独出现的乡镇名不识别。

人们写乡镇时常常不写全，也常常写错后缀，这两种写法都认：

```mbt nocheck
///|
test "towns as people write them" {
  // 花桥镇 without 镇: counts because a road with a name of its own follows.
  let address = @towns.parse("昆山市花桥光明路777号")
  inspect(
    address.format(),
    content="江苏省苏州市昆山市花桥镇光明路777号",
  )
  // 西丽 has been a subdistrict for years; old addresses still say 镇.
  inspect(
    @towns.parse("深圳市南山区西丽镇官龙村").format(),
    content="广东省深圳市南山区西丽街道官龙村",
  )
  // 中关村大街 is a street, 望京SOHO a building: nothing is cut off.
  inspect(
    @towns.parse("北京市海淀区中关村大街27号").detail,
    content="中关村大街27号",
  )
  inspect(
    @towns.parse("北京市朝阳区望京SOHO塔1").detail,
    content="望京SOHO塔1",
  )
}
```

去掉后缀的简称同时也是路名、楼盘名、商圈名的开头，所以规则定得很保守，宁可不认，也不把"望京SOHO"切成"SOHO"：

- 简称必须紧跟在区县或市后面，而且后面要紧接一条有自己名字的路、巷、村或社区。"自己的名字"指去掉方位和数字后正好两个字："光明路""建湘南路"算，"中山路""东风路"只剩一个字，不算。
- 以它命名的路不算："中关村大街""中关村南大街""德胜门外大街""三里屯酒吧街""解放碑步行街"。
- 后面是楼盘、园区、商场时不算。
- 和同一个市里某个区县同名的乡镇没有简称："深圳福田益田路"说的是福田区，"广州白云黄石东路"说的是白云区，而不是越秀区的白云街道。
- 简称不用来在同名的区之间做选择："朝阳区南湖光明路"仍然是北京的朝阳区，写全"南湖街道"才会认到长春。

子包做的事只是往识别器里加地名。你也可以加自己的：开发区、园区、商圈，只要给一个九位代码（前六位是所在区县）和名称。

```mbt check
///|
test "adding your own places" {
  let gazetteer = @cnaddr.Gazetteer::standard().with_places([
    { adcode: "110108900", name: "中关村软件园", },
  ])
  let address = @cnaddr.parse(
    "北京市海淀区中关村软件园二期8号楼",
    gazetteer~,
  )
  guard address.town is Some(park) else { fail("no place") }
  inspect(park.name, content="中关村软件园")
  inspect(address.detail, content="二期8号楼")
}
```

### 查区划代码

```mbt check
///|
test "look up regions by code or name" {
  guard @cnaddr.lookup("320106") is Some(gulou) else { fail("no region") }
  inspect(gulou.full_name(), content="江苏省南京市鼓楼区")
  json_inspect(gulou.path().map(r => r.adcode), content=[
    "320000", "320100", "320106",
  ])
  guard @cnaddr.lookup("32") is Some(jiangsu) else { fail("no region") }
  inspect(jiangsu.children().length(), content="13")
  json_inspect(@cnaddr.search("吉林").map(r => r.name), content=[
    "吉林省", "吉林市",
  ])
}
```

## 在核心之上

下面这些都以 `parse` 的结果为基础。

### 拆分收货信息

`parse_contact` 处理的是用户粘贴进来的一整段收货信息：姓名、电话、邮编、地址的先后顺序不限，可以带"收货人""电话""地址"这样的标签，也可以不带。

```mbt check
///|
test "split pasted delivery details" {
  let contact = @cnaddr.parse_contact(
    "张三 138-0013-8000 浙江省杭州市西湖区文三路1号 310012",
  )
  debug_inspect(contact.name, content="Some(\"张三\")")
  json_inspect(contact.phones, content=["13800138000"])
  debug_inspect(contact.postcode, content="Some(\"310012\")")
  inspect(
    contact.address.format(),
    content="浙江省杭州市西湖区文三路1号",
  )
  // 带标签、分行写的也一样。
  let labelled = @cnaddr.parse_contact(
    "收货人：李雷\n手机号码：+86 139 1234 5678\n所在地区：广东省深圳市南山区\n详细地址：科技园南区1栋",
  )
  debug_inspect(labelled.name, content="Some(\"李雷\")")
  debug_inspect(labelled.phone(), content="Some(\"13912345678\")")
  inspect(
    labelled.address.format(),
    content="广东省深圳市南山区科技园南区1栋",
  )
}
```

几条判断规则：

- **电话**：手机号是 13 到 19 开头的 11 位数字，可以带 +86、空格或连字符；座机要有区号，统一写成 `0571-88888888`；也认 400、800 号码和"转 1234"这样的分机。夹在更长数字串里的（身份证号、订单号）不算；"文三路86"里的 86 也不会被当成国家代码。
- **姓名**：有"收货人""姓名"等标签时，标签后面那一段就是姓名（写成地址的除外）。没有标签时，只有位于开头、结尾或紧挨着电话，以常见姓氏开头、长度像人名、且不以"路""号""广场"的"场"这类字结尾的一段才算；"易碎""包邮"这类备注不算；拿不准就留在地址里。
- **姓名和地名撞车**：`安阳 13800138000 北京市朝阳区…` 里的"安阳"是姓名，因为朝阳区不在安阳市；`江苏 南京市江宁区…` 里的"江苏"是地址的一部分。
- **邮编**：单独成段的六位数字，或"邮编"标签后面的六位数字。
- **地址原样保留**：全角字符、圆括号、`#`、"-1 楼"的负号都不改动，只去掉各段之间的分隔符（空格、逗号、分号、换行、方括号）。"文三路 400-1234567 号"这种后面跟着"号""室""楼"的数字是门牌，不当电话。

### 拆开详细地址

`detail` 是省市区之后剩下的那一段。`parse_detail`（或 `Address::structure()`）把它再拆成道路、门牌号、小区或楼宇、楼栋、单元、楼层、房间：

```mbt check
///|
test "take the detail apart" {
  let address = @cnaddr.parse(
    "北京市海淀区北四环西路66号中国技术交易大厦B座1728",
  )
  let detail = address.structure()
  debug_inspect(detail.road, content="Some(\"北四环西路\")")
  debug_inspect(detail.number, content="Some(\"66号\")")
  debug_inspect(detail.premise, content="Some(\"中国技术交易大厦\")")
  debug_inspect(detail.building, content="Some(\"B座\")")
  debug_inspect(detail.room, content="Some(\"1728\")")
  // 没有省市区的一段文字也可以直接拆。
  let home = @cnaddr.parse_detail("阳光小区3-2-501")
  debug_inspect(home.premise, content="Some(\"阳光小区\")")
  debug_inspect(home.building, content="Some(\"3\")")
  debug_inspect(home.unit, content="Some(\"2\")")
  debug_inspect(home.room, content="Some(\"501\")")
}
```

`Detail` 一共十一个字段：

| 字段 | 内容 | 例子 |
|---|---|---|
| `township` | 详细地址里还带着的街道、镇、乡 | 新华镇、大浪街道 |
| `village` | 村或社区，连同后面的组、队 | 李家村3组 |
| `area` | 开发区、新区、工业园区这类片区 | 高新区、珠江新城 |
| `road` | 道路，连同路段和方位 | 天府大道北段、文三路与学院路交叉口 |
| `number` | 门牌号 | 461号、123弄5号、27号院、甲6号 |
| `premise` | 小区、大厦、学校等有名字的地点 | 恒隆二期、翠苑东区 |
| `building` | 楼栋 | 58号楼、3栋、A座、南楼 |
| `unit` | 单元 | 2单元 |
| `floor` | 楼层 | 5楼、-1层、25F |
| `room` | 房间 | 1501室、901-904 |
| `rest` | 没有归类的文字，各段之间用空格隔开 | (近学院路) |

几条判断规则：

- **照原样写**：每个字段都是原文里的那几个字，`58号楼` 不会改成 `58`。只有 `3-2-501` 这种没有量词的写法才只留数字。全角字母和数字转成半角。
- **不丢字也不重复**：原文里的每个汉字、字母、数字都恰好落在一个字段里，认不出的进 `rest`。同一个字段出现第二次（"文三路1号学院路2号"）时，后一次进 `rest`。
- **名字里的数字不拆**：八一路、经十路、科园2路、地铁3号线、798艺术区里的数字都是名字的一部分。
- **"楼"是楼栋还是楼层**：`5楼` 是楼层；后面跟着单元或楼层的（`5楼2单元`、`103楼7层`）是楼栋；`A楼`、`南楼`、`8号写字楼` 是楼栋。
- **两个词尾连着时取长的**：`金街广场` 是广场，`世纪公园路` 是路，`文三路大厦` 是大厦；`人民路花园小区` 则是人民路上的花园小区。
- **路前面的地标让位**：`人民广场西安大路339号安华大厦` 里，`premise` 是安华大厦，人民广场归到 `area`。
- **没有词尾的名字**：只有紧接着楼栋、楼层或房间时才当作地点（`东方通信5楼`），否则留在 `rest`，不去猜。
- **楼里的"号"是房间**：`阳光小区3号楼2单元501号` 的 501号 是房间，不是门牌号。
- **范围不拆开**：`8-13F` 是楼层，`1401-1405`、`12楼03-05` 是房间；`3-2-501`、`5-302` 这种前面数字很短的才拆成楼栋、单元和房间。

拿测试数据里的 16,937 条真实地址（多数是公司地址）跑过一遍：没有一条丢字或重复；13,881 条（82.0%）全部文字都归进了某个字段，其余的有一部分留在 `rest`。这个数字只说明"归了类"，不等于"归对了"，这批地址没有人工标注的答案可以对照。

### 一次看一堆地址

单看一条地址，人自己就看得懂。`Batch` 处理的是几千上万条放在一起的情况：读进来之后可以统计、互相比较、挑出要人来看的。

```mbt check
///|
test "read many addresses at once" {
  let batch = @cnaddr.Batch::read([
    "浙江省杭州市西湖区文三路1号", "杭州西湖区文三路 1 号",
    "重庆市开县人民路1号", "重庆开州区人民路1号", "朝阳区建国路89号",
    "上海市卢湾区淮海中路1号", "放门口谢谢",
  ])
  // 每条地址有哪些地方要留意。
  inspect(batch.count(Unrecognized), content="1")
  inspect(batch.count(Ambiguous), content="1")
  inspect(batch.count(FormerName), content="2")
  // 写法不同、其实是同一个地方的：第 1、2 行，第 3、4 行。
  json_inspect(
    batch.same_place().map(group => group.map(entry => entry.line)),
    content=[[1, 2], [3, 4]],
  )
  // 还在用的旧地名，按用的条数排。
  json_inspect(batch.former_names().map(pair => pair.0.name), content=[
    "开县", "卢湾区",
  ])
  // 按省、市、区县或大区统计。
  inspect(batch.tally(City)[0].0.name, content="杭州市")
  inspect(batch.zones()[0].0, content="华东")
}
```

`Batch` 能回答的问题：

| 方法 | 回答什么 |
|---|---|
| `count(issue)`、`with_issue(issue)`、`clean()` | 有多少条认不出、有歧义、用了旧地名、没写到区县、没有详细地址；分别是哪些 |
| `same_place()` | 哪些行写法不同，指的却是同一个地方 |
| `repeats()` | 有多少行和前面一字不差 |
| `former_names()` | 还在用哪些已经撤销的地名，各有多少条 |
| `shared_phones()` | 哪些电话出现在不同的地址或姓名下（需要 `contacts=true`） |
| `tally(level)`、`zones()` | 各省、市、区县有多少条；华东、华南等大区各有多少条 |
| `hub()` | 只设一个仓库的话，放在哪个城市到所有地址的总距离最短，平均多远，最远的一条在哪 |
| `to_csv()` | 整理成一张表：省、市、区县、代码、道路、门牌号、楼栋、房间各占一列 |

几点说明：

- **"同一个地方"怎么判断**：区县相同，并且详细地址去掉空格、标点、全半角差别之后一字不差。所以"开县人民路1号"和"开州区人民路 1 号"算同一处，"文三路1号"和"文三路一号"不算。只认到省或市的地址不参与比较。
- **距离是直线距离**：`Region::distance_to` 按两个区划中心点之间的大圆距离算，单位公里，不是实际路程；任何一方没有自己的中心点（乡镇、2025 年新设的区）时返回 `None`。`hub()` 把这类区划放在它的上一级来估算，只写到省的地址不计入，所以它只是一个粗略的估计。中心点沿用 cpca 的表，原表没有注明坐标系。
- **"同一个地方"不比较拿不准的**：有歧义的地址（单写"鼓楼区"）、地名前面还写着楼号的地址不参与；同一个区县里两个乡镇的同名道路算两处。
- **导出的表格防公式**：以 `=`、`+`、`-`、`@` 开头的格子前面会加一个 `'`，免得被电子表格当成公式执行。
- **北京、上海、天津、重庆**没有"市"这一级，按市统计时它们自己算一个城市。

拿测试数据里的 16,937 条真实地址试：命令行 0.16 秒读完，找出 47 组写法不同的同一地址；用得最多的旧地名是江干区（2021 年撤销），有 100 条。

### 发货前检查

把一批收货信息当作一张待办清单来处理：哪几行寄不出去、哪几行像是同一单录了两次，能替人改的直接给出改好的那一行。[在线演示](https://cici0221.github.io/cnaddr/#orders)就是用这几个函数做的。

```mbt check
///|
test "checking parcels before shipping" {
  let batch = @cnaddr.Batch::read(
    [
      "张三 13800138000 朝阳区建国路89号", "李四 1390013900 重庆市开县人民路1号",
      "张三 138-0013-8000 北京朝阳区建国路 89 号",
    ],
    contacts=true,
  )
  // 朝阳区 is ambiguous; each reading comes with the line that settles it.
  let choices = batch.choices(batch.entries[0])
  inspect(
    choices[0].line,
    content="张三 13800138000 北京市朝阳区建国路89号",
  )
  inspect(choices[1].region.full_name(), content="吉林省长春市朝阳区")
  // A phone number with a digit missing, and a name retired in 2016.
  json_inspect(batch.entries[1].issues.map(issue => issue.label()), content=[
    "旧地名", "电话可疑",
  ])
  guard batch.modern(batch.entries[1]) is Some(fix) else { fail("no fix") }
  inspect(fix.line, content="李四 1390013900 重庆市开州区人民路1号")
}
```

| | |
|---|---|
| `Issue` 新增的四种 | `NoName` 缺姓名、`NoPhone` 缺电话、`BadPhone` 电话位数不对、`StrayNumber` 有数字没归到电话、邮编或地址里（多半是写在城市前面的楼号） |
| `choices(entry)` | 有歧义的那一行可能指的每个地方，各带一行改好的原文 |
| `modern(entry)` | 用了旧地名的那一行换成今天写法后的原文 |
| `duplicates()` | 像是同一单录了两次的行：同一个电话（没有电话时看姓名）、同一个地址，写法不同也算 |
| `Entry::leftover()` | 写在地址前面、哪一列都放不下的话（"放门卫"、写在城市前面的楼号），发货表里放进备注 |
| `shipping_rows(waived?, copies?, notes?)` | 发货表的各行：收件人、电话、省、市、区县、详细地址、份数、备注、原文；`copies` 给出合并了几单，`notes` 往备注里加调用方自己的话 |
| `to_shipping_csv(...)` | 同样的内容，带表头的 CSV 文本 |

合并包裹（`merge_parcels`）、按省设规则（`Entry::rule`）、写 Excel（子包 `xlsx`）也都在库里，演示页只负责显示和记住用户点了什么。按快递100 公开模板排列的那份表格没有实际上传验证过。

`choices` 和 `modern` 给出的那一行只替换地名，其余文字原样保留；每一行都重新读过一遍，确认姓名、电话没变，问题确实消失，才会给出。做不到的就不给，由人来改。

### 写出 Excel 文件

快递的批量下单页大多只收 .xlsx。子包 `Cici0221/cnaddr/xlsx` 不依赖任何表格软件，把几行文字直接写成一个 .xlsx 文件：

```mbt nocheck
///|
test "writing a spreadsheet" {
  let batch = @cnaddr.Batch::read(
    ["张三 13800138000 浙江省杭州市西湖区文三路1号"],
    contacts=true,
  )
  let rows = [@cnaddr.Batch::shipping_header(), ..batch.shipping_rows()]
  // 份数 is the seventh column; below the header it is written as numbers.
  let sheet = @xlsx.Sheet::of_text("发货表", rows).with_numbers(6)
  let bytes : Bytes = @xlsx.write([sheet])
  // A zip archive begins with the letters PK.
  inspect(bytes[0].to_int() == 'P'.to_int(), content="true")
}
```

.xlsx 文件是一个压缩包，里面装着几份 XML。压缩包的格式和 CRC-32 校验是这个子包自己写的，文件不压缩，所以同样的内容永远得到同样的字节。单元格默认都是文字：电话号码开头的 0 不会丢，"=1+1" 也不会被当成公式执行。写出来的文件用 openpyxl 和 Numbers 打开核对过，没有在 Windows 的 Excel 上试过。

## 命令行

```
$ moon run cmd/main -- "广东省深圳市南山区科技园" "鼓楼区湖南路1号"
广东省	深圳市	南山区	440305	科技园
江苏省	南京市	鼓楼区	320106	湖南路1号

$ moon run cmd/main -- --extract "你家在吉林省朝阳区，而我家在北京市朝阳区"
$ moon run cmd/main -- --json "南京鼓楼区湖南路"
$ moon run cmd/main -- --file addresses.txt

$ moon run cmd/main -- --contact "张三 13800138000 浙江省杭州市西湖区文三路1号"
张三	13800138000	-	浙江省	杭州市	西湖区	330106	文三路1号

$ moon run cmd/main -- --report --file addresses.txt    # 一份文字报告
$ moon run cmd/main -- --csv --file addresses.txt       # 整理成表格
$ moon run cmd/main -- --xlsx 发货表.xlsx --contact --towns --file orders.txt   # 写成 Excel 发货表
$ moon run cmd/main -- --xlsx k.xlsx --kuaidi100 --contact --file orders.txt    # 快递100 模板的列

$ moon run cmd/main -- --structure "徐汇区虹漕路461号58号楼5楼"
上海市	-	徐汇区	310104	虹漕路461号58号楼5楼	-	-	-	虹漕路	461号	-	58号楼	-	5楼	-	-
```

## API 一览

| 函数 | 作用 |
|---|---|
| `parse(text, hints?)` | 解析一条地址，返回 `Address` |
| `extract(text, hints?)` | 找出文本里的所有地址，返回 `Array[Address]` |
| `parse_contact(text, hints?)` | 把收货信息拆成姓名、电话、邮编和地址，返回 `Contact` |
| `parse_detail(text)`、`Address::structure()` | 把详细地址拆成道路、门牌号、楼栋、房间等，返回 `Detail` |
| `Batch::read(lines, contacts?, hints?)` | 一次读入多条地址，返回可以统计和比较的 `Batch` |
| `Batch::choices / modern / duplicates / shipping_rows / to_shipping_csv` | 发货前检查：给出改好的行、找出重复的单、导出发货表 |
| `merge_parcels`、`Holding` | 把几行合成一个包裹，别的行写的姓名、备注、电话都带过来 |
| `Rule`、`Entry::rule` | 按省设"要补运费""不发货地区" |
| `Batch::kuaidi100_rows`、`csv_text` | 快递100 模板的列；把几行文字写成 CSV |
| `@xlsx.write / Sheet / Cell` | 子包：写 .xlsx 文件 |
| `Region::distance_to / location / zone` | 两个区划之间的直线距离、中心点、所属大区 |
| `lookup(adcode)` | 按 2、4、6 或 12 位代码查现行的 `Region` |
| `search(name)` | 一个名称、简称或旧名可能指的所有现行 `Region` |
| `successors(adcode)` | 一个代码（含已撤销的）今天对应的区划，被拆分时有多个 |
| `resolve_code(adcode)` | 一个代码今天应归到的那一个区划 |
| `provinces()` | 全部省级区划 |
| `Gazetteer::standard / with_places / lookup / places_in` | 识别器认得的地名集合；可以加入区县以下的地名 |
| `@towns.parse / extract / lookup / towns_of / gazetteer` | 子包：带乡镇街道的识别 |
| `Region::parent / children / path / full_name / belongs_to / former_names` | 上下级关系和曾用名 |
| `former_records()`、`FormerName::today` | 全部旧名记录，以及某条旧名今天应归到的区划 |
| `Address::region / adcode / format / is_empty / is_ambiguous / uses_former_name` | 结果的常用读法 |

`Address` 的字段：`province`、`city`、`county`、`town`（只在用了带乡镇的识别器时有值）、`detail`、`mentions`（每个被识别的名称、位置，以及用到的旧名）、`alternatives`。直辖市的区和省直辖的县级市没有"市"这一级，`city` 为空。

`Contact` 的字段：`name`、`phones`（按出现顺序的全部号码）、`postcode`、`address`；`Contact::phone()` 给出首选号码，优先手机号。

## 准确性

真实地址没有现成可信的标注，所以这里用两种互补的办法，各有各的局限。

另外，库里的每一条规则都有对应的测试：`moon test` 在 wasm、wasm-gc、js、native 四种编译目标上运行，覆盖库代码 97% 的行（`tools/coverage.sh`，持续集成里低于 95% 会报错）。覆盖率只说明代码被执行过，不说明结果对，所以下面两种办法才是准确性的依据。

**认回测试：答案由构造保证。** `cmd/roundtrip` 拿数据表里的每个现行区县（2845 个）、每条旧地名记录（3539 条）、每个乡镇（38,785 个），按常见写法拼成地址，再看能不能认回它自己。写法的生成规则写在测试程序里，不调用库里的简称规则。

<!-- roundtrip:start -->
| 写法 | 总数 | 认对 | 列为候选 | 只认到上级 | 认错 | 没认出 | 认回率 |
|---|---:|---:|---:|---:|---:|---:|---:|
| 省+市+区县 全称 | 2845 | 2845 | 0 | 0 | 0 | 0 | 100.00% |
| 省、市用简称 | 2845 | 2845 | 0 | 0 | 0 | 0 | 100.00% |
| 省略省 | 2845 | 2845 | 0 | 0 | 0 | 0 | 100.00% |
| 省略市 | 2845 | 2837 | 8 | 0 | 0 | 0 | 100.00% |
| 各级之间有空格 | 2845 | 2845 | 0 | 0 | 0 | 0 | 100.00% |
| 前面有其他文字 | 2845 | 2845 | 0 | 0 | 0 | 0 | 100.00% |
| 只写市（全称） | 333 | 333 | 0 | 0 | 0 | 0 | 100.00% |
| 省+市+区县+乡镇 | 38785 | 38785 | 0 | 0 | 0 | 0 | 100.00% |
| 只写区县 | 2845 | 2804 | 32 | 0 | 0 | 9 | 99.68% |
| 只写市（简称） | 333 | 309 | 1 | 0 | 0 | 23 | 93.09% |
| 省+已撤销的旧名 | 3539 | 3342 | 103 | 85 | 9 | 0 | 97.34% |
| 区县（或市）+乡镇 | 38785 | 38709 | 0 | 0 | 7 | 69 | 99.80% |
| 区县（或市）+乡镇简称 | 38492 | 34851 | 0 | 3203 | 369 | 69 | 90.54% |
| 区县（或市）+乡镇换后缀 | 38492 | 35716 | 0 | 2597 | 110 | 69 | 92.79% |
<!-- roundtrip:end -->

"列为候选"指名称被几个区共用、默认选了另一个，但正确答案在 `alternatives` 里。前八种写法要求全部认回，持续集成会检查；后六种的缺口来自有意的设计：

- "只写区县"没认出的 9 条是"城区""郊区""矿区"这类到处都有的名字，单独出现不识别。
- "只写市（简称）"没认出的是"三明""日照""黄山"这类也是普通词的简称，前面要有省，或者写全称。
- "区县（或市）+乡镇"没认出的同样出在"城区""郊区""矿区"开头；认错的 7 条是文字本身就分不清的，例如鞍山和四平都有"铁东区解放街道"。
- "乡镇简称"（"昆山市花桥人民路1号"）只认到上级的 3203 条，是按规则没有简称的乡镇。认错的 369 条几乎都出在区县这一级：简称不参与同名区的选择，"城关区张掖人民路"默认是拉萨的城关区，而出题时想的是兰州的；这和"只写区县"是同一个问题。
- "乡镇换后缀"（把"镇"写成"街道"或反过来）认错的 110 条里，多数是同一个区县里本来就同时有"某某镇"和"某某街道"，换了后缀正好是另一个的正式名称，其余同上。
- "省+已撤销的旧名"只认到上级的 85 条，是和今天的地级市同名的旧县级市：1989 年前廊坊地区下面有一个县级的廊坊市，今天是安次区。"河北省廊坊市人民路"按今天的廊坊市来认，不再把安次区列为候选，否则每一条写"廊坊市"的地址都会被报成有歧义（真实地址里这样被误报的有 104 条）。只有前面还写着旧名时（"廊坊地区廊坊市"），才把旧的含义列出来。
- "省+已撤销的旧名"认错的 9 条，多数是数据表把一个旧地区归到了省，而识别时按名称认到了更具体的市（如"淮阴地区"认成淮安市）；这是数据表推断偏保守，不是识别出错，但按构造的答案算作不符。

这个测试只能说明"按规范写法写的地址都认得"，说明不了面对真实世界里各种不规范写法时的表现。

**与 cpca 对比：真实地址，但没有标准答案。** 见下一节。

## 与 cpca 的差异

`cmd/compare` 把 cnaddr 和 cpca 0.5.5 在同一批地址上的结果逐条对比。数据是 cpca 仓库自带的 `tests/addr.csv`，去重后 16,937 条真实企业地址。cpca 用的是旧区划表，对比前先把它给出的代码换算成今天的区划：

```
$ moon run cmd/compare --release -- testdata/cpca_reference.tsv
addresses: 16937
same adcode: 16089 (94.99%)

only the reference finds a region: 270
cnaddr is more specific: 191
different place: 322
only cnaddr finds a region: 41
the reference is more specific: 24
```

852 条不一致主要来自下面这些有意的设计。这个归类是抽样阅读后得出的，没有逐条核对，也没有独立的标准答案；其中既有 cnaddr 更准的，也有 cpca 更准的。

**旧地名。** 这批地址里有两百多条写的是已撤销的区，如闸北区、萝岗区、卢湾区。cpca 的数据表里没有它们，只能认到市，或者完全认不出；cnaddr 给出静安区、黄埔区。"cnaddr 更细"的 191 条和"只有 cnaddr 认出"的 41 条大多是这种情况。

**路名不当作城市。** cpca 把"南京西路 1266 号""中山北路 3185 号""延安西路 895 号"分别判给南京市、中山市、延安市。cnaddr 规定：去掉"省/市"后缀的简称，如果后面跟着"路、街、巷、大道、大街"（中间可以有方位词和序号），就是路名。"只有 cpca 认出"的 270 条里，抽样看到的大多属于这一类。

**也是普通词的简称需要上下文。** "大理""东方""三明""日照""中山"既是地名，也出现在"大理石""东方广场""三明治""日照充足""中山公园"里。cnaddr 对这类简称要求前面已经认出上级区划（"云南大理""广东中山"），或者写全称（"中山市"）。代价是"中山火炬开发区""龙口经济开发区"这样单独出现的简称认不出来。这份名单是人工挑的，见 `alias.mbt` 里的 `EVERYDAY_WORDS`。

**两个字的县名要在词的开头。** "和县""新县"单独出现在"乡镇和县政府""创新县域"里不算；出现在开头、标点之后或上级区划之后才算。

**重名的区在证据充分时按实际使用频率取默认值。** cpca 取数据表里先出现的那个，于是"朝阳区建国路"被判给长春，"西湖区文二路"被判给南昌。cnaddr 统计了同一批地址里由上下文确定的次数（朝阳区：北京 821 次，长春 3 次），领先者出现不少于 10 次且不少于第二名的 5 倍时才作为默认，否则按代码顺序；其他候选始终列在 `alternatives` 里。详见 [`data/README.md`](data/README.md)。

**自治州、自治县的日常叫法。** "长阳县""黔南州""凉山州"在 cpca 里认不出来，cnaddr 会从全称里去掉民族名称生成这些简称。

**两种切法取能继续往下认的那种。** "青岛市南区"可以切成"青岛市＋南区"或"青岛＋市南区"，cnaddr 选后者，因为它能认到区。

**一条地址是一组挨着的地名。** `parse` 从第一个地名开始，往后接受紧挨着的、或隔了不超过 8 个字的下级地名；再远的不算同一条地址。cpca 不限距离，所以对"A 地址……；B 地址……"这种一行写了多处的文本，它会把后面的区拼到前面的市上。"cpca 更细"的 27 条多数是这种情况。

**详细地址不重复、不丢中间的字。** `detail` 是第一个地名之后、去掉各个地名本身的全部文字。"南京市湖南路1号鼓楼区"得到鼓楼区和"湖南路1号"；重复写的地名（"江苏省江苏省南京市"）会去掉。以上级地名命名的路和机构不算重复："南京市江苏路12号"的详细地址是"江苏路12号"，"武汉市湖北大学"是"湖北大学"。第一个地名之前的文字不在结果里，位置可以从 `mentions[0].start` 得到。

## 已知限制

- 乡镇街道要用子包；不含村和社区，乡镇没有历史变更记录。乡镇的简称（"花桥"）只在后面紧跟一条有自己名字的路时才认，所以"昆山市花桥国际商务城""昆山市花桥中山路"都认不到乡镇；民族乡（常营回族乡）、以道路命名的街道（明德南街街道）、和本市某个区县同名的乡镇没有简称。简称后面的路名如果恰好是另一个地名的后半截（规则里只排除了"寺、渠、门、桥"等十几个字），仍可能认错。
- 旧地名的记录从 1981 年开始。3612 条已撤销或变更的记录里，3539 条收进了数据表，其余 73 条只是辖区调整，代码和名称都没变。地级行政区的去向原始数据里没有，是按名称（承德地区→承德市）和它下属各县的去向推出来的，个别会不准，例如淮阴地区只归到了江苏省。
- 被拆分的旧区划（342 条）只能认到各部分共同的上一级；其中 3 条分到了不同的市，只能归到省，这 3 个旧名在地址里不识别，但代码仍可用 `successors` 查询。
- 经纬度沿用 cpca 的旧表，只有代码和名称都没变的 3069 个区划有，2025 年新设的没有。
- 路名、普通词和地名的区分靠规则和人工名单，会有漏判和误判。
- 重名区的默认值来自一批较早的企业地址，偏向商业活动多的城市，也反映不了之后新设的区。
- `parse_contact` 靠规则判断，已知认不好的情况：没有任何间隔、紧贴在地址后面的姓名（"…文三路1号张三"）；没有标签时不在常见姓氏表里的姓名和昵称；一段文字里只取一个姓名；带间隔号的姓名（"买买提·艾力"）没有标签时只在最前面才认；"电话1""Tel"这类标签写法不认；以"地址""邮编"开头的楼名会被当成标签；备注词的名单是人工列的，不在名单里的短词可能被当成姓名。地址里各识别出的名称的位置，是相对于拼接后的地址文字，不是相对于原文。
- `parse_detail` 靠词尾和量词判断，已知认不好的情况：一段文字里写了两个地址时只拆第一个，第二个留在 `rest`；没有词尾的地点名单独出现时不认（"文三路1号东方通信"）；两个楼栋中间有空格时后一个留在 `rest`（"T3 B座"）；名字本身以"村""苑""城"等字结尾又紧跟别的名字时可能切错位置；繁体字的"號""樓"不认；片区和地标都放在 `area` 里，不再细分。
- 写在地址前面的备注里带地名时（"重庆火锅底料 张三 138… 重庆市开县建国路89号""新疆大枣2箱 …"），要同时满足几条才会被当成备注：不超过 16 个字、没有门牌号、不是以写全了的地名开头（"昆山市…""朝阳区…"算地址的开头）、后面不接路名和楼名，而且真正的地址以省、市或写全了"市""县"的名称开头。不满足的仍按一整段地址来读。反过来，一行里写了两个地址、而第一个只写了简称又没有门牌（"深圳宝安 张三 138… 北京市朝阳区…"）时，会读成后一个。
- 发货前检查：`duplicates` 把乡镇写了和没写的两行当成两处，认不出"一号"和"1号"；没有标签时，"电话可疑"只认像手机号而位数不对的数字，中间有空格的（"138 0013 800"）只报"缺电话"；写在第一个地名前面的文字（"3号楼 杭州市…""放门卫"）不在详细地址里，会放进发货表的备注，两行只差一句写给快递员的话（放门卫、急件、送货上楼等二十来个说法）时仍算同一单，差别是别的字就不算。地址后面跟着的第二个号码写错时，只有前后用空格、斜杠或逗号隔开才报"电话可疑"，和地址连着写的认不出。香港、澳门的地址即使写了区也会报"缺区县"。发货表的列顺序是通用的，没有对着哪一家快递的模板做过。
- `Batch` 只读 UTF-8 文本（网页会自动识别 GBK），不解析 CSV 的引号和列；每行只读一条地址；一行里写了两个地址时只取第一个。`same_place` 只比较字面，认不出"一号"和"1号"、"大厦"和"大楼"这类同义写法。只用了一次的旧地名有可能是误读（"番禺市桥"里的市桥是镇名），`former_names` 排在前面的才可靠。
- `extract` 不给出详细地址，`detail` 恒为空。
- 写错或不可能成立的 `hints` 会被忽略，不报错。
- 位置以 UTF-16 码元为单位，可以直接用来切原字符串。

## 开发

```
moon check --deny-warn
moon test --target all                                                # 四种编译目标
tools/coverage.sh 95                                                  # 测试覆盖率，低于 95% 报错
moonx tools/gen_data.mbtx                                             # 由 data/ 重新生成数据表
moon run cmd/compare --release -- testdata/cpca_reference.tsv 5 94    # 与 cpca 对比，低于 94% 报错
moon run cmd/priors --release -- testdata/cpca_reference.tsv          # 重新统计重名区的使用次数
moon run cmd/roundtrip --release -- 10 100                            # 认回测试，必测写法低于 100% 报错
moon build --target js --release web && cp _build/js/release/build/web/web.js docs/cnaddr.js   # 更新演示页用的模块
```

## 来源与许可

- 乡镇街道名称来自 [xiangyuecn/AreaCity-JsSpider-StatsGov](https://github.com/xiangyuecn/AreaCity-JsSpider-StatsGov)（MIT License）2026 年 4 月采集的数据。
- 现行区划代码和 1981 年以来的变更记录来自 [yescallop/areacodes](https://github.com/yescallop/areacodes)（CC0 1.0），其原始来源是民政部和国家地名信息库公布的数据。
- 算法思路和测试用例参考 [cpca](https://github.com/DQinYuan/chinese_province_city_area_mapper)（MIT License，Copyright (c) 2018 QinYuan Du）。实现为重新设计，没有逐行翻译。经纬度和 `testdata/cpca_reference.tsv` 里的地址也取自 cpca 仓库。
- 各数据文件的来历见 [`data/README.md`](data/README.md)，许可声明见 [`NOTICE`](NOTICE)。
- 本项目以 Apache-2.0 发布。
- 开发过程使用了 AI 编程工具辅助编写代码、测试和文档。
