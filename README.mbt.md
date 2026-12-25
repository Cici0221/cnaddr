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
same adcode: 16368 (96.64%)

only the reference finds a region: 243
different place: 312
cnaddr is more specific: 12
the reference is more specific: 2
```

569 条不一致来自下面这些有意的设计。这些类别是抽样人工阅读后归纳的，没有逐条核对，也没有独立的标准答案。

**路名不当作城市。** cpca 把"南京西路 1266 号""中山北路 3185 号""延安西路 895 号"分别判给南京市、中山市、延安市。cnaddr 规定：去掉"省/市"后缀的简称，如果后面跟着"路、街、巷、大道"（中间可以有方位词和序号），就是路名。上面 243 条"只有 cpca 认出"的差异里，绝大多数属于这一类。

**有歧义的简称需要上下文。** "大理""东方""阿里"既是地名也是普通词。cnaddr 把这类名称标为弱名称：前面已经认出上级区划时才算数（"云南大理""海南东方"），单独出现不算（"大理石""东方广场"）。代价是"龙口经济开发区"这样单独出现的写法认不出来。

**重名的区按实际使用频率取默认值。** cpca 取数据表里先出现的那个，于是"朝阳区建国路"被判给长春，"西湖区文二路"被判给南昌。cnaddr 的默认顺序来自同一批地址里由上下文确定的次数（朝阳区：北京 842 次，长春 3 次），并始终在 `alternatives` 里给出其他候选。详见 [`data/README.md`](data/README.md)。

**自治州、自治县的日常叫法。** "长阳县""黔南州""凉山州"在 cpca 里认不出来，cnaddr 会从全称里去掉民族名称生成这些简称。

**两种切法取能继续往下认的那种。** "青岛市南区"可以切成"青岛市＋南区"或"青岛＋市南区"，cnaddr 选后者，因为它能认到区。

**详细地址不丢字。** `detail` 从开头连续的地名之后开始。后文再出现更细的地名时仍会用来细化结果，但中间的文字保留在 `detail` 里。

## 已知限制

- 只到区县一级，不含乡镇街道。
- 区划数据沿用 cpca 的数据文件，之后的区划调整尚未更新。
- 没有上下文时，路名和地名的区分靠规则，会有漏判和误判，例如"东莞道滘镇"靠专门的判断才没被当成"东莞道"。
- 重名区的默认顺序来自企业地址，偏向商业活动多的城市。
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
