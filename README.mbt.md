# cnaddr

从中文文本里认出省、市、区县，并给出行政区划代码。纯 MoonBit 实现，没有外部依赖。

```
"我家的地址是江苏淮安清江浦区人民路111号"
  → 江苏省 / 淮安市 / 清江浦区   adcode 320812   详细地址 "人民路111号"
```

它解决的是这样一类问题：手里有一批地址、招标公告、企业名录或物流单，文字里只写了"河源市教育局"或"鼓楼区湖南路 1 号"，需要知道它属于哪个省、哪个市，才能按地区筛选、统计或补全。

功能上对标 Python 的 [cpca](https://github.com/DQinYuan/chinese_province_city_area_mapper)，并在它经常出错的几个地方重新做了设计，见[与 cpca 的差异](#与-cpca-的差异)。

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

## 用法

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

### 命令行

```
$ moon run cmd/main -- "广东省深圳市南山区科技园" "鼓楼区湖南路1号"
广东省	深圳市	南山区	440305	科技园
江苏省	南京市	鼓楼区	320106	湖南路1号

$ moon run cmd/main -- --extract "你家在吉林省朝阳区，而我家在北京市朝阳区"
$ moon run cmd/main -- --json "南京鼓楼区湖南路"
$ moon run cmd/main -- --file addresses.txt
```

## API 一览

| 函数 | 作用 |
|---|---|
| `parse(text, hints?)` | 解析一条地址，返回 `Address` |
| `extract(text, hints?)` | 找出文本里的所有地址，返回 `Array[Address]` |
| `lookup(adcode)` | 按 2、4、6 或 12 位代码查 `Region` |
| `search(name)` | 一个名称或简称可能指的所有 `Region` |
| `provinces()` | 全部省级区划 |
| `Region::parent / children / path / full_name / belongs_to / is_placeholder` | 上下级关系 |
| `Address::region / adcode / format / is_empty / is_ambiguous` | 结果的常用读法 |

`Address` 的字段：`province`、`city`、`county`、`detail`、`mentions`（每个被识别的名称及其位置）、`alternatives`。

## 与 cpca 的差异

`cmd/compare` 把 cnaddr 和 cpca 0.5.5 在同一批地址上的结果逐条对比。数据是 cpca 仓库自带的 `tests/addr.csv`，去重后 16,937 条真实企业地址：

```
$ moon run cmd/compare --release -- testdata/cpca_reference.tsv
addresses: 16937
same adcode: 16311 (96.30%)

only the reference finds a region: 277
different place: 314
the reference is more specific: 23
cnaddr is more specific: 12
```

626 条不一致主要来自下面这些有意的设计。这个归类是抽样阅读后得出的，没有逐条核对，也没有独立的标准答案；其中既有 cnaddr 更准的，也有 cpca 更准的。

**路名不当作城市。** cpca 把"南京西路 1266 号""中山北路 3185 号""延安西路 895 号"分别判给南京市、中山市、延安市。cnaddr 规定：去掉"省/市"后缀的简称，如果后面跟着"路、街、巷、大道、大街"（中间可以有方位词和序号），就是路名。"只有 cpca 认出"的 277 条里，抽样看到的大多属于这一类。

**也是普通词的简称需要上下文。** "大理""东方""三明""日照""中山"既是地名，也出现在"大理石""东方广场""三明治""日照充足""中山公园"里。cnaddr 对这类简称要求前面已经认出上级区划（"云南大理""广东中山"），或者写全称（"中山市"）。代价是"中山火炬开发区""龙口经济开发区"这样单独出现的简称认不出来。这份名单是人工挑的，见 `alias.mbt` 里的 `EVERYDAY_WORDS`。

**两个字的县名要在词的开头。** "和县""新县"单独出现在"乡镇和县政府""创新县域"里不算；出现在开头、标点之后或上级区划之后才算。

**重名的区按实际使用频率取默认值。** cpca 取数据表里先出现的那个，于是"朝阳区建国路"被判给长春，"西湖区文二路"被判给南昌。cnaddr 的默认顺序来自同一批地址里由上下文确定的次数（朝阳区：北京 842 次，长春 3 次），并在 `alternatives` 里给出其他候选。详见 [`data/README.md`](data/README.md)。

**自治州、自治县的日常叫法。** "长阳县""黔南州""凉山州"在 cpca 里认不出来，cnaddr 会从全称里去掉民族名称生成这些简称。

**两种切法取能继续往下认的那种。** "青岛市南区"可以切成"青岛市＋南区"或"青岛＋市南区"，cnaddr 选后者，因为它能认到区。

**一条地址是一组挨着的地名。** `parse` 从第一个地名开始，往后接受紧挨着的、或隔了不超过 8 个字的下级地名；再远的不算同一条地址。cpca 不限距离，所以对"A 地址……；B 地址……"这种一行写了多处的文本，它会把后面的区拼到前面的市上。"cpca 更细"的 23 条多数是这种情况。

**详细地址不重复、不丢中间的字。** `detail` 是第一个地名之后、去掉各个地名本身的全部文字。"南京市湖南路1号鼓楼区"得到鼓楼区和"湖南路1号"。第一个地名之前的文字不在结果里，位置可以从 `mentions[0].start` 得到。

## 已知限制

- 只到区县一级，不含乡镇街道。
- 区划数据沿用 cpca 的数据文件，之后的区划调整尚未更新。例如开县已改为开州区，数据里只有后者。
- 路名、普通词和地名的区分靠规则和人工名单，会有漏判和误判。
- 重名区的默认顺序来自企业地址，偏向商业活动多的城市。
- `city` 可能是"市辖区""省直辖县级行政区划"这类占位层级，可用 `Region::is_placeholder` 判断；`full_name` 和 `format` 会跳过它们。
- `extract` 不给出详细地址，`detail` 恒为空。
- 写错或不可能成立的 `hints` 会被忽略，不报错。
- 位置以 UTF-16 码元为单位，可以直接用来切原字符串。

## 开发

```
moon check --deny-warn
moon test
moonx tools/gen_data.mbtx                                        # 由 data/*.csv 重新生成数据表
moon run cmd/compare --release -- testdata/cpca_reference.tsv 5 96   # 与 cpca 对比，低于 96% 报错
```

## 来源与许可

- 算法思路和测试用例参考 [cpca](https://github.com/DQinYuan/chinese_province_city_area_mapper)（MIT License，Copyright (c) 2018 QinYuan Du）。实现为重新设计，没有逐行翻译。
- `data/adcodes.csv` 和 `testdata/cpca_reference.tsv` 里的地址取自 cpca 仓库，说明见 [`NOTICE`](NOTICE)。
- 本项目以 Apache-2.0 发布。
- 开发过程使用了 AI 编程工具辅助编写代码、测试和文档。
