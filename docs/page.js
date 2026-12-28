import { parse, parse_contact, successors, report, csv, outline, check, shipping_rows } from "./cnaddr.js";
import { workbook, worksheet } from "./xlsx.js";
import { $, el, svg, number, share } from "./dom.js";

const examples = [
  ["旧地名", "重庆市开县人民路1号", ""],
  ["省略省市", "徐汇区虹漕路461号58号楼5楼", ""],
  ["简称", "我家的地址是江苏淮安清江浦区人民路111号", ""],
  ["重名的区", "朝阳区建国路89号", ""],
  ["路名不是城市", "静安寺南京西路1717号", ""],
  ["乡镇定区县", "桥西区明德南街街道人民路1号", ""],
  ["跨省的旧地址", "四川省万县市开县汉丰镇", ""],
  ["拆开详细地址", "北京市海淀区北四环西路66号中国技术交易大厦B座1728", ""],
  ["多个地址", "从杭州市西湖区转塘街道寄到成都市武侯区桂溪街道，再转上海闸北区", "every"],
  ["收货信息", "张三 138-0013-8000 浙江省杭州市西湖区文三路1号 310012", "contact"],
  ["带标签的收货信息", "收货人：李雷\n手机号码：13912345678\n所在地区：广东省深圳市南山区\n详细地址：科技园南区1栋", "contact"],
];

const levels = [["province", "省"], ["city", "市"], ["county", "区县"], ["town", "乡镇"]];


// Positions are UTF-16 offsets, which is how JavaScript indexes strings.
function highlighted(text, mentions) {
  const out = el("span");
  let at = 0;
  for (const mention of mentions) {
    out.append(text.slice(at, mention.start), el("mark", {}, text.slice(mention.start, mention.end)));
    at = mention.end;
  }
  out.append(text.slice(at));
  return out;
}

// `text` is the text the mentions point into; null when it is not known.
function card(text, address, contact = null) {
  const people = el("dl", {});
  if (contact) {
    if (contact.name) people.append(el("dt", {}, "姓名"), el("dd", {}, contact.name));
    if (contact.phones.length) people.append(el("dt", {}, "电话"), el("dd", {}, contact.phones.join("、")));
    if (contact.postcode) people.append(el("dt", {}, "邮编"), el("dd", {}, contact.postcode));
  }
  if (!address.region) {
    const empty = el("div", { class: "card empty" });
    if (people.children.length) empty.append(people);
    empty.append("没有认出地名。");
    return empty;
  }
  const path = el("div", { class: "path" });
  for (const [key, label] of levels) {
    if (!address[key]) continue;
    if (path.children.length) path.append(el("span", { class: "sep" }, "›"));
    path.append(el("span", {}, el("small", {}, label), address[key].name));
  }
  const facts = people;
  facts.append(el("dt", {}, "区划代码"), el("dd", {}, el("code", {}, address.region.adcode)));
  if (text !== null) {
    facts.append(el("dt", {}, "原文"), el("dd", {}, highlighted(text, address.mentions)));
  }
  if (address.detail) {
    facts.append(el("dt", {}, "详细地址"), el("dd", {}, address.detail));
  }
  if (address.structure.some((part) => part.label !== "未归类")) {
    const parts = el("dd", { class: "parts" });
    for (const part of address.structure) {
      parts.append(el("span", {}, el("small", {}, part.label), part.text));
    }
    facts.append(el("dt", {}, "拆开来看"), parts);
  }
  const box = el("div", { class: "card" }, path, facts);
  for (const mention of address.mentions) {
    if (!mention.former) continue;
    const former = mention.former;
    box.append(el("div", { class: "note" },
      `"${former.name}"是 ${former.from}–${former.until} 年的名称（代码 ${former.adcode}），按今天的区划给出结果。`));
  }
  if (address.alternatives.length) {
    const names = address.alternatives.map((r) => r.full_name).join("、");
    box.append(el("div", { class: "note" }, `这个名称也可能指：${names}。`));
  }
  return box;
}

function run() {
  const text = $("text").value;
  const results = $("results");
  results.replaceChildren();
  if (!text.trim()) return;
  if ($("contact").checked) {
    const contact = JSON.parse(parse_contact(text, $("towns").checked));
    results.append(card(null, contact.address, contact));
    return;
  }
  const found = JSON.parse(parse(text, $("towns").checked, $("every").checked));
  if (!found.length) {
    results.append(el("div", { class: "card empty" }, "没有认出地名。"));
    return;
  }
  for (const address of found) results.append(card(text, address));
}

function lookupCode() {
  const code = $("code").value.trim();
  const target = $("code-result");
  target.replaceChildren();
  if (!/^\d{6}$/.test(code)) return;
  const regions = JSON.parse(successors(code));
  if (!regions.length) {
    target.append(el("div", { class: "card empty" }, "没有这个代码的记录。"));
    return;
  }
  const still = regions.length === 1 && regions[0].adcode === code;
  const list = regions.map((r) => `${r.full_name}（${r.adcode}）`).join("、");
  target.append(el("div", { class: "card" },
    still ? `现行代码：${list}` : `已撤销。今天对应：${list}`));
}

// ---- Many addresses at once ----


// Longitude 73–135.5 and latitude 17.5–54 cover the country; at these
// latitudes a degree of longitude is about four fifths of one of latitude.
const MAP = { west: 73, east: 135.5, south: 17.5, north: 54, width: 800, height: 584 };
const mapX = (lng) => (lng - MAP.west) / (MAP.east - MAP.west) * MAP.width;
const mapY = (lat) => (MAP.north - lat) / (MAP.north - MAP.south) * MAP.height;
let land = null;

function drawMap(points, hub) {
  land ??= JSON.parse(outline());
  const root = svg("svg", { class: "map", viewBox: `0 0 ${MAP.width} ${MAP.height}`, role: "img",
    "aria-label": "地址在全国的分布，每个圆点是一个区县，越大地址越多" });
  for (let i = 0; i < land.length; i += 2) {
    root.append(svg("circle", { class: "land", cx: mapX(land[i]), cy: mapY(land[i + 1]), r: 1.3 }));
  }
  // Largest first, so that small dots stay on top and can be pointed at.
  for (const point of [...points].sort((a, b) => b.count - a.count)) {
    const dot = svg("circle", { class: "spot", cx: mapX(point.lng), cy: mapY(point.lat),
      r: Math.min(2.5 + Math.sqrt(point.count) * 1.1, 22) });
    dot.append(svg("title", {}, `${point.name}：${number(point.count)} 条`));
    root.append(dot);
  }
  if (hub) {
    const x = mapX(hub.lng), y = mapY(hub.lat);
    root.append(svg("circle", { class: "hub", cx: x, cy: y, r: 9 }),
      svg("text", { x: x + 14, y: y + 5 }, `仓库放这里：${hub.city}`));
  }
  return root;
}

function bars(rows, total) {
  const box = el("div", { class: "bars" });
  const most = Math.max(...rows.map((row) => row.count), 1);
  for (const row of rows) {
    const bar = el("div", { class: "bar", style: `width:${row.count * 100 / most}%` });
    box.append(el("div", {}, row.name), el("div", { class: "track", title: `${row.name}：${number(row.count)} 条` }, bar),
      el("div", { class: "value" }, `${number(row.count)} · ${share(row.count, total)}`));
  }
  return box;
}

function rowsTable(rows) {
  const table = el("table", { class: "rows" },
    el("tr", {}, el("th", {}, "行"), el("th", {}, "原文"), el("th", {}, "认出的地址")));
  for (const row of rows) {
    table.append(el("tr", {}, el("td", {}, String(row.line)), el("td", {}, row.text), el("td", {}, row.result || "—")));
  }
  return table;
}

function showReport(data, seconds) {
  const target = $("report");
  target.replaceChildren();
  if (!data.total) {
    target.append(el("div", { class: "card empty" }, "没有读到地址。每行写一条。"));
    return;
  }
  target.append(el("div", { class: "headline" }, `${number(data.total)} 条地址，${seconds.toFixed(2)} 秒看完`,
    el("small", {}, `其中 ${number(data.clean)} 条（${share(data.clean, data.total)}）没有需要留意的地方。全程在本机浏览器里，没有上传。`)));

  // Each tile opens the rows behind its number.
  const detail = el("div", {});
  const tiles = el("div", { class: "tiles" });
  const explain = {
    "未识别": "没有认出任何省市区。",
    "有歧义": "这个名称不止一个地方在用，比如好几个城市都有朝阳区，需要人来确认。",
    "旧地名": "写的是已经撤销或改名的地名，结果按今天的区划给出。",
    "缺区县": "只认到省或市，没有写到区县。",
    "缺详细地址": "只有省市区，后面没有路名和门牌。",
  };
  const tile = (count, label, open) => {
    const button = el("button", { type: "button", "aria-pressed": "false" }, el("b", {}, number(count)), el("span", {}, label));
    button.disabled = !count;
    button.addEventListener("click", () => {
      const pressed = button.getAttribute("aria-pressed") === "true";
      for (const other of tiles.children) other.setAttribute("aria-pressed", "false");
      detail.replaceChildren();
      if (pressed) return;
      button.setAttribute("aria-pressed", "true");
      detail.append(open());
    });
    tiles.append(button);
  };
  const listCard = (title, note, shown, count, body) => el("div", { class: "card" },
    el("strong", {}, title), el("div", { class: "empty" }, note + (count > shown ? ` 下面列出前 ${shown} 条，完整结果在下载的表格里。` : "")), body);
  for (const issue of data.issues) {
    tile(issue.count, issue.label, () => listCard(`${issue.label} · ${number(issue.count)} 条`,
      explain[issue.label], issue.rows.length, issue.count, rowsTable(issue.rows)));
  }
  const groupsCard = (title, note, groups, count, heading) => {
    const body = el("div", {});
    for (const group of groups) {
      const box = el("div", { class: "group" });
      if (heading) box.append(el("div", { class: "mono" }, heading(group)));
      box.append(rowsTable(group.rows ?? group));
      body.append(box);
    }
    return listCard(title, note, groups.length, count, body);
  };
  tile(data.same_place.count, "同一地址的不同写法", () => groupsCard(`同一地址的不同写法 · ${number(data.same_place.count)} 组`,
    "下面每一组指的是同一个地方，只是写法不同：有的省略了省市，有的用了旧地名，有的多了空格。",
    data.same_place.groups, data.same_place.count));
  if (data.shared_phones.count) {
    tile(data.shared_phones.count, "一个电话多个地址或姓名", () => groupsCard(`一个电话多个地址或姓名 · ${number(data.shared_phones.count)} 个号码`,
      "同一个号码出现在不同的地址或不同的姓名下。", data.shared_phones.groups, data.shared_phones.count, (group) => group.phone));
  }
  if (data.repeats) tile(data.repeats, "一字不差的重复行", () => el("div", { class: "card empty" }, "这些行和前面的某一行完全相同。"));
  target.append(tiles, detail);

  const findings = el("div", { class: "card" }, el("strong", {}, "值得知道的"));
  if (data.former.length) {
    const top = data.former[0];
    const others = data.former.slice(1).map((f) => `${f.name}（${f.until} 年，${f.count} 条）`).join("、");
    findings.append(el("p", { class: "finding" },
      `还有人在写“${top.name}”：这个名称 ${top.until} 年就停用了${top.today ? `，今天对应${top.today}` : ""}，这批地址里有 ${number(top.count)} 条在用。`,
      el("small", {}, others ? `其次是：${others}。` : "")));
  }
  if (data.hub) {
    findings.append(el("p", { class: "finding" },
      `如果只设一个仓库，放在${data.hub.city}离大家最近：到各个地址的平均直线距离约 ${number(Math.round(data.hub.mean_km))} 公里。`,
      el("small", {}, `按区县中心点之间的直线距离估算，不是实际路程；只统计了能定位的 ${number(data.hub.placed)} 条。`)));
    findings.append(el("p", { class: "finding" }, `离它最远的一条有 ${number(Math.round(data.hub.farthest_km))} 公里。`,
      el("small", {}, `第 ${data.hub.farthest.line} 行：${data.hub.farthest.text}`)));
  }
  if (findings.children.length > 1) target.append(findings);

  if (data.points.length) {
    target.append(el("div", { class: "card" }, el("strong", {}, "它们在哪里"),
      el("div", { class: "empty" }, "每个圆点是一个区县，越大地址越多；把鼠标停在圆点上看数字。灰色小点是全国的区县。"),
      drawMap(data.points, data.hub)));
  }
  if (data.zones.length) target.append(el("div", { class: "card" }, el("strong", {}, "按大区"), bars(data.zones, data.total)));
  if (data.cities.length) target.append(el("div", { class: "card" }, el("strong", {}, "最多的城市"), bars(data.cities, data.total)));

  const download = el("button", { type: "button", class: "primary" }, "下载整理好的表格（CSV）");
  download.addEventListener("click", () => {
    saveFile(csv(), "cnaddr.csv");
  });
  target.append(el("div", { class: "actions" }, download,
    el("span", { class: "empty" }, "每行一条：省、市、区县、代码、道路、门牌号、楼栋、房间各占一列。")));
}

function fail(message, target = "report") {
  $(target).replaceChildren(el("div", { class: "card empty" }, message));
}

// ---- Checking parcels before they are shipped ----

// The lines being worked on, blank where one was removed so that the
// others keep their numbers, and what the user said needs no change.
const parcels = { lines: [], accepted: new Set(), all: false, copies: new Map(), shared: new Map(), rules: new Map(), showRules: false };
const SHOWN = 20;
// What each issue asks of the person, in plain words.
const asks = {
  "未识别": "这一行没看出是哪里的地址",
  "电话可疑": "这个电话好像少了或多了一位",
  "缺电话": "这一行没找到电话",
  "缺姓名": "这一行没找到收件人姓名",
  "有没用上的数字": "这一行还有数字没用上",
  "有歧义": "好几个城市都有这个区，是哪一个？",
  "缺区县": "只写到了市，没写是哪个区县",
  "缺详细地址": "没有路名和门牌号",
  "旧地名": "用的是已经撤销的旧地名",
  "不发货地区": "这一单寄往你设成不发货的省",
  "要补运费": "这一单寄往你设成要补运费的省",
};

const kinds = [
  ["不发货地区", "按你定的规则，这个省不发货。删掉这一单，或者这一单破例照发。", "stop"],
  ["未识别", "没有认出省市区，快递单上会缺地区。补上省市区，或者删掉不是地址的行。", "stop"],
  ["电话可疑", "有一串像手机号的数字，但位数不对，多半是少抄或多抄了一位。", "stop"],
  ["缺电话", "没有找到电话，快递员联系不上收件人。", "stop"],
  ["缺姓名", "没有找到收件人姓名。", "stop"],
  ["有没用上的数字", "这一行还有数字没归到电话、邮编或地址里，可能是写在城市前面的楼号、订单号，或者第二个写错的电话。写在地址前面的会放进发货表的备注，不在“详细地址”里；楼号最好挪到地址后面。", "check"],
  ["有歧义", "这个名称不止一个地方在用，比如好几个城市都有鼓楼区。点一下是哪一个。", "check"],
  ["缺区县", "只认到省或市，没有写到区县，分拣时容易走错。", "check"],
  ["缺详细地址", "只有省市区，后面没有路名和门牌，送不到门口。", "check"],
  ["旧地名", "写的是已经撤销或改名的地名，可以一键换成今天的写法。", "tidy"],
  ["要补运费", "按你定的规则，这个省要补运费。发货表的备注里会一直写着“要补运费”，方便你按它收钱。", "check"],
];
const keyOf = (label, text) => `${label}|${text}`;
// The answer holds for these lines while they name the same person and place.
// And only for what they say now: lines edited into another parcel are asked about again.
const groupKey = (group) => "同一单|" + [...group].sort((a, b) => a.line - b.line)
  .map((entry) => `${entry.line}:${entry.phone}:${entry.result}`).join(",");

function button(label, action, kind = "") {
  const node = el("button", { type: "button", class: kind }, label);
  node.addEventListener("click", action);
  return node;
}

function setLine(line, text) {
  // A parcel that holds several orders is counted by its line, which
  // stays the same however the text is corrected; only removing it ends it.
  if (!text) {
    parcels.copies.delete(line);
    parcels.shared.delete(line);
  }
  parcels.lines[line - 1] = text;
  showTodo();
}

// ---- Files to download ----

function download(blob, name) {
  const link = el("a", { href: URL.createObjectURL(blob), download: name });
  link.click();
  URL.revokeObjectURL(link.href);
}

// The rows for the courier, the header first, as the user left them.
function shippingRows() {
  const copies = [...parcels.copies].map(([line, count]) => `${count}\t${line}`).join("\n");
  const extras = [...parcels.shared].map(([line, { names, notes }]) => `${line}\t${names.join("、")}\t${notes.join(" ")}`).join("\n");
  return JSON.parse(shipping_rows([...parcels.accepted].join("\n"), copies, extras));
}

const exportsOffered = [
  ["下载 Excel 表格", "发货表.xlsx", () => workbook([["发货表", worksheet(shippingRows(), {}, [6])]])],
  // The columns of the template that kuaidi100.com publishes for its
  // batch page (importSentDemo.xlsx, 2026-05-25), which also carries a
  // mark on its third sheet.
  ["快递100 批量寄件模板", "快递100批量寄件.xlsx", () => {
    const [, ...rows] = shippingRows();
    const out = [["收件人姓名", "收件人电话", "收件人公司名称", "收件人地址", "物品名称", "快递公司", "备注", "运费（元）", "重量（KG）", "保价金额"]];
    for (const [name, phone, province, city, county, detail, copies, note] of rows) {
      const address = province + (city === province ? "" : city) + (county === city ? "" : county) + detail;
      out.push([name, phone, "", address, "", "", [copies === "1" ? "" : `${copies}份`, note].filter(Boolean).join(" "), "", "", ""]);
    }
    return workbook([["Sheet1", worksheet(out)], ["Sheet2", worksheet([])], ["Sheet3", worksheet([], { X6: "KD100FORSENT" })]]);
  }],
  ["CSV", "发货表.csv", () => new Blob(["\ufeff", shippingRows().map((row) => row.map(csvField).join(",")).join("\n") + "\n"], { type: "text/csv;charset=utf-8" })],
];
// A field that begins like a formula is given an apostrophe, as the
// library does for its own tables.
const csvField = (text) => {
  const safe = /^[=+\-@\t\r]/.test(text) ? "'" + text : text;
  return /[",\n\r]/.test(safe) ? `"${safe.replaceAll('"', '""')}"` : safe;
};

// ---- Rules about where parcels go ----

const RULES_KEY = "cnaddr.rules";
const REMOTE = ["新疆维吾尔自治区", "西藏自治区", "青海省", "甘肃省", "宁夏回族自治区", "内蒙古自治区", "海南省"];
function loadRules() {
  try {
    const saved = Object.entries(JSON.parse(localStorage.getItem(RULES_KEY) ?? "{}") ?? {});
    return new Map(saved.filter(([, label]) => label === "要补运费" || label === "不发货地区"));
  } catch (error) {
    return new Map();
  }
}
function setRule(province, label) {
  if (label) parcels.rules.set(province, label); else parcels.rules.delete(province);
  try { localStorage.setItem(RULES_KEY, JSON.stringify(Object.fromEntries(parcels.rules))); } catch (error) { /* private mode */ }
  showTodo();
}

function rulesPanel(provinces) {
  const box = el("div", { class: "rules" },
    el("div", { class: "empty" }, "哪些省要补运费、哪些省不发货，由你来定。这批地址去了下面这些省；规则只记在这台电脑的浏览器里。"));
  const preset = REMOTE.filter((name) => provinces.some((p) => p.name === name) && !parcels.rules.has(name));
  if (preset.length) {
    box.append(el("div", { class: "actions" }, button(`把常说的偏远省份（${preset.map(shortName).join("、")}）设成要补运费`, () => {
      for (const name of preset) parcels.rules.set(name, "要补运费");
      setRule(preset[0], "要补运费");
    })));
  }
  const list = el("div", { class: "rule-list" });
  for (const { name, count } of provinces) {
    const row = el("div", { class: "rule" }, el("span", {}, shortName(name), el("small", {}, ` ${number(count)} 条`)));
    const current = parcels.rules.get(name) ?? "";
    const group = el("span", { class: "seg", role: "group", "aria-label": name });
    for (const [label, value] of [["正常发", ""], ["补运费", "要补运费"], ["不发", "不发货地区"]]) {
      const option = button(label, () => setRule(name, value), current === value ? "on" : "");
      option.setAttribute("aria-pressed", String(current === value));
      group.append(option);
    }
    row.append(group);
    list.append(row);
  }
  box.append(list);
  return box;
}
const shortName = (name) => name.replace(/(维吾尔|壮族|回族)?自治区$|特别行政区$|省$|市$/, "");

function saveFile(text, name) {
  // The byte order mark makes Excel read the file as UTF-8.
  const blob = new Blob(["\ufeff", text], { type: "text/csv;charset=utf-8" });
  const link = el("a", { href: URL.createObjectURL(blob), download: name });
  link.click();
  URL.revokeObjectURL(link.href);
}

const lineNo = (line) => "#" + String(line).padStart(2, "0");
const sectionHead = (label, count, unit, note) => el("div", { class: "sec-head" },
  el("span", { class: "tag" }, label), el("span", { class: "tally" }, number(count), el("small", {}, unit)),
  el("div", { class: "empty" }, note));

const ruleLabels = ["不发货地区", "要补运费"];

// The issues of an entry that the user has not waved through.
const openIssues = (entry) => entry.issues.filter((label) => !parcels.accepted.has(keyOf(label, entry.text)));

// An entry is listed once, under the first of its issues; the others
// are named beside it.
function todoItem(entry, label) {
  const issues = openIssues(entry);
  const box = el("div", { class: "item" }, el("span", { class: "no", title: `第 ${entry.line} 行` }, lineNo(entry.line)),
    el("div", { class: "said" }, entry.text));
  if (entry.result) box.append(el("div", { class: "read" }, entry.result));
  const merged = parcels.copies.get(entry.line) ?? 1;
  if (merged > 1) box.append(el("div", { class: "also" }, `这一行是合并的 ${merged} 份，删掉会一起删。`));
  const also = issues.filter((other) => other !== label);
  if (also.length) box.append(el("div", { class: "also" }, `同时：${also.join("、")}`));
  const actions = el("div", { class: "actions" });
  if (issues.includes("有歧义")) {
    for (const choice of entry.choices) actions.append(button(`是${choice.name}`, () => setLine(entry.line, choice.line)));
  }
  if (issues.includes("旧地名") && entry.modern) {
    actions.append(button("换成今天的写法", () => setLine(entry.line, entry.modern)));
  }
  actions.append(button("自己改", () => {
    const input = el("input", { type: "text", "aria-label": `第 ${entry.line} 行` });
    input.value = entry.text;
    const save = () => setLine(entry.line, input.value.trim());
    input.addEventListener("keydown", (event) => { if (event.key === "Enter") save(); });
    actions.replaceChildren(button("保存", save, "primary"), button("取消", showTodo, "quiet"));
    box.insertBefore(input, actions);
    input.focus();
  }));
  actions.append(
    button(label === "不发货地区" ? "这一单照发" : label === "要补运费" ? "知道了" : "不用改", () => {
      // A rule is answered on its own; the other issues of the row are still asked about.
      const answered = ruleLabels.includes(label) ? [label] : issues.filter((issue) => !ruleLabels.includes(issue));
      for (const issue of answered) parcels.accepted.add(keyOf(issue, entry.text));
      showTodo();
    }, "quiet"),
    button("删掉这条", () => setLine(entry.line, ""), "quiet"));
  box.append(actions);
  return box;
}

function todoSection(label, note, severity, entries) {
  const section = el("div", { class: `card sev-${severity}` }, sectionHead(label, entries.length, "条", note));
  const bulk = el("div", { class: "bulk actions" });
  const modern = entries.filter((entry) => entry.modern);
  if (label === "旧地名" && modern.length > 1) {
    bulk.append(button(`${number(modern.length)} 条全部换成今天的写法`, () => {
      for (const entry of modern) parcels.lines[entry.line - 1] = entry.modern;
      showTodo();
    }));
  }
  if (entries.length > 1) {
    bulk.append(button(`这 ${number(entries.length)} 条的“${label}”都不用改`, () => {
      for (const entry of entries) parcels.accepted.add(keyOf(label, entry.text));
      showTodo();
    }));
  }
  if (bulk.children.length) section.append(bulk);
  for (const entry of entries.slice(0, SHOWN)) section.append(todoItem(entry, label));
  if (entries.length > SHOWN) {
    section.append(el("div", { class: "item empty" }, `还有 ${number(entries.length - SHOWN)} 条，处理完上面的会接着出现。`));
  }
  return section;
}

// One question on the screen at a time.
function focusCard(ask, why, body) {
  return el("div", { class: "card focus" }, el("h3", { class: "ask" }, ask), el("p", { class: "why" }, why), body);
}

// How many orders the entries of a group stand for together.
const copiesOf = (group) => group.reduce((sum, entry) => sum + (parcels.copies.get(entry.line) ?? 1), 0);

function duplicateItem(group) {
  const box = el("div", { class: "item" });
  for (const entry of group) {
    box.append(el("div", { class: "said" }, el("span", { class: "no" }, lineNo(entry.line)), entry.text));
  }
  // Several people behind one phone and one address are not one order
  // entered twice; they can still share a parcel, and the table then
  // says whose orders are in it.
  const sharedOf = (entry) => parcels.shared.get(entry.line) ?? { names: [], notes: [] };
  const names = [...new Set(group.flatMap((entry) => [entry.name, ...sharedOf(entry).names]).filter(Boolean))];
  const several = names.length > 1;
  // The parcel goes under the first line that names a recipient.
  const keeper = group.find((entry) => entry.name) ?? group[0];
  const dropped = group.filter((entry) => entry !== keeper);
  const holdsMore = group.some((entry) => (parcels.copies.get(entry.line) ?? 1) > 1 || parcels.shared.has(entry.line));
  const remove = (entry) => {
    parcels.copies.delete(entry.line);
    parcels.shared.delete(entry.line);
    parcels.lines[entry.line - 1] = "";
  };
  // Whatever the lines that go said and the kept line does not say is
  // carried over: other people, words before the address, other phones.
  const fold = (total) => {
    const kept = sharedOf(keeper);
    const others = new Set(kept.names);
    const notes = new Set(kept.notes);
    for (const entry of dropped) {
      const had = sharedOf(entry);
      for (const name of [entry.name, ...had.names]) if (name && name !== keeper.name) others.add(name);
      for (const note of [entry.leftover, ...had.notes]) if (note && note !== keeper.leftover) notes.add(note);
      for (const phone of entry.phones) if (!keeper.phones.includes(phone)) notes.add(`另一个电话${phone}`);
      remove(entry);
    }
    if (total > 1) parcels.copies.set(keeper.line, total); else parcels.copies.delete(keeper.line);
    if (others.size || notes.size) parcels.shared.set(keeper.line, { names: [...others], notes: [...notes] });
    showTodo();
  };
  const merge = () => fold(copiesOf(group));
  for (const entry of group) {
    const count = parcels.copies.get(entry.line) ?? 1;
    const had = sharedOf(entry);
    if (count > 1) box.append(el("div", { class: "also" }, `${lineNo(entry.line)} 已经是合并的 ${count} 份${had.names.length ? `，含${had.names.join("、")}的` : ""}。`));
  }
  if (several) {
    box.append(el("div", { class: "also" }, `名字不一样：${names.join("、")}。合成一个包裹的话，收件人写${keeper.name || names[0]}，备注里注明含另外几位的。`));
  }
  box.append(el("div", { class: "actions" },
    button(`合成一个包裹（${copiesOf(group)} 份）`, merge),
    // Keeping one line throws the others away, which is only right when they say the same.
    ...(several || holdsMore ? [] : [button("是重复，只留一条", () => fold(1))]),
    button(several ? "分开发" : "不是，都要发", () => { parcels.accepted.add(groupKey(group)); showTodo(); }, "quiet")));
  return box;
}

function duplicateSection(groups) {
  const section = el("div", { class: "card sev-dup" }, sectionHead("像是同一单录了两次", groups.length, "组",
    $("batch-contacts").checked
      ? "同一个电话（没有电话时看姓名）、同一个地址出现了不止一次，写法不同也算。确认是重复就只留一条，确实要发两份就都留着。"
      : "同一个地址出现了不止一次，写法不同也算。确认是重复就只留一条，确实要发两份就都留着。"));
  for (const group of groups.slice(0, SHOWN)) section.append(duplicateItem(group));
  if (groups.length > SHOWN) {
    section.append(el("div", { class: "item empty" }, `还有 ${number(groups.length - SHOWN)} 组，处理完上面的会接着出现。`));
  }
  return section;
}

function showTodo() {
  const target = $("todo");
  let data;
  try {
    const text = parcels.lines.join("\n");
    // Writing a long text into the box is slow, so it waits for a pause.
    clearTimeout(parcels.writing);
    parcels.writing = setTimeout(() => { if (parcels.lines.length) $("batch").value = text; }, 300);
    const rules = [...parcels.rules].map(([province, label]) => `${province}=${label}`).join("\n");
    data = JSON.parse(check(text, $("batch-towns").checked, $("batch-contacts").checked, rules, [...parcels.accepted].join("\n")));
  } catch (error) {
    fail("这批内容没有处理成功。如果特别多，可以分几次试。", "todo");
    return;
  }
  target.replaceChildren();
  if (!data.total) {
    $("loaded").hidden = true;
    $("status").replaceChildren();
    target.append(el("div", { class: "guide" }, "没有读到内容。每行写一条收货信息。"));
    return;
  }
  const order = kinds.map(([label]) => label);
  for (const entry of data.todo) entry.issues.sort((a, b) => order.indexOf(a) - order.indexOf(b));
  const sections = [];
  const open = new Set();
  let first = null;
  for (const [label, note, severity] of kinds) {
    const entries = data.todo.filter((entry) => openIssues(entry)[0] === label);
    for (const entry of entries) open.add(entry.line);
    if (!entries.length) continue;
    first ??= () => focusCard(asks[label], note, todoItem(entries[0], label));
    sections.push(todoSection(label, note, severity, entries));
  }
  const groups = data.duplicates.filter((group) => !parcels.accepted.has(groupKey(group)));
  for (const group of groups) for (const entry of group) open.add(entry.line);
  if (groups.length) {
    const names = new Set(groups[0].flatMap((entry) => [entry.name, ...(parcels.shared.get(entry.line)?.names ?? [])]).filter(Boolean));
    first = () => names.size > 1
      ? focusCard("这几位用同一个电话和地址，一起发吗？", "要一起发就合成一个包裹，各发各的就分开。", duplicateItem(groups[0]))
      : focusCard("这几条像是同一单，录了两次？",
        "电话和地址都一样。同一个人下了两单就合成一个包裹，录重了就只留一条。", duplicateItem(groups[0]));
    sections.unshift(duplicateSection(groups));
  }

  const left = open.size;
  const ready = data.total - left;
  const save = (kind, which = 0) => {
    const [label, name, make] = exportsOffered[which];
    return button(which ? label : (kind === "quiet" ? "下载发货表" : label), () => download(make(), name), kind);
  };
  $("main").classList.add("working");
  $("loaded").hidden = false;
  $("loaded-text").textContent = `读入了 ${number(data.total)} 条`;
  const count = el("div", { class: left ? "count" : "count done" }, el("b", {}, number(left)),
    el("span", {}, left ? "条要你看一眼" : "条待处理", el("small", {}, `共 ${number(data.total)} 条，${number(ready)} 条没问题`)));
  if (!left) count.append(el("div", { class: "stamp" }, "都处理好了"));
  const progress = el("div", { class: "progress", role: "progressbar", "aria-valuemin": "0",
    "aria-valuemax": String(data.total), "aria-valuenow": String(ready) },
    el("div", { style: `flex-grow:${ready}` }), el("div", { style: `flex-grow:${left}` }));
  const status = [count, progress];
  if (left) {
    status.push(el("div", { class: "actions" },
      button(parcels.all ? "一条一条来" : "全部列出来", () => { parcels.all = !parcels.all; showTodo(); }, "quiet"),
      button(parcels.showRules ? "收起运费规则" : "偏远和不发货地区", () => { parcels.showRules = !parcels.showRules; showTodo(); }, "quiet"),
      save("quiet")));
  } else {
    status.push(el("div", { class: "actions" },
      button(parcels.showRules ? "收起运费规则" : "偏远和不发货地区", () => { parcels.showRules = !parcels.showRules; showTodo(); }, "quiet")));
  }
  if (parcels.showRules) status.push(rulesPanel(data.provinces));
  $("status").replaceChildren(...status);
  if (!left) {
    target.append(el("div", { class: "card finish" }, el("h3", {}, "可以发货了"),
      el("p", {}, "表格里收件人、电话、省、市、区县、详细地址、份数各占一列，最后一列是原文，方便核对。"),
      el("div", { class: "actions" }, save("primary", 0), save("", 1), save("quiet", 2)),
      el("p", { class: "fine" }, "“快递100 批量寄件模板”是照快递100 官网公开的模板排的列。它的批量寄件页要登录后才收文件，所以我们没有实际传过；页面上写着只要表里有收件人地址、姓名、联系方式就能导入。写在地址前面的话（比如“放门卫”）在两份表格里都放进了备注。")));
  } else if (parcels.all) {
    target.append(...sections);
  } else {
    target.append(first());
  }
}

// What is in the box no longer matches the list: the list goes, so that
// no button can put the old lines back over what was typed.
function forgetParcels(note = "") {
  clearTimeout(parcels.writing);
  parcels.lines = [];
  parcels.accepted = new Set();
  parcels.copies = new Map();
  parcels.shared = new Map();
  $("main").classList.remove("working");
  $("loaded").hidden = true;
  $("status").replaceChildren();
  $("todo").replaceChildren(...(note ? [el("div", { class: "guide" }, note)] : []));
}

function startCheck() {
  clearTimeout(parcels.writing);
  parcels.original = $("batch").value;
  parcels.copies = new Map();
  parcels.shared = new Map();
  parcels.rules = loadRules();
  // A spreadsheet row arrives with tabs between its cells, and files
  // from old systems end their lines with a lone carriage return.
  parcels.lines = $("batch").value.replaceAll("\t", " ").replace(/\r\n?/g, "\n").split("\n");
  parcels.accepted = new Set();
  showTodo();
}

async function loadOrders() {
  const from = $("orders-sample");
  from.disabled = true;
  try {
    const response = await fetch("./orders.txt");
    if (!response.ok) throw new Error(String(response.status));
    $("batch").value = await response.text();
    $("batch-contacts").checked = true;
    $("batch-towns").checked = true;
    startCheck();
  } catch (error) {
    fail("示例没有取到，请稍后再试。", "todo");
  } finally {
    from.disabled = false;
  }
}

function runBatch() {
  try {
    // A spreadsheet row arrives with tabs between its cells, and files
    // from old systems end their lines with a lone carriage return.
    const text = $("batch").value.replaceAll("\t", " ").replace(/\r\n?/g, "\n");
    const started = performance.now();
    const data = JSON.parse(report(text, $("batch-towns").checked, $("batch-contacts").checked));
    showReport(data, (performance.now() - started) / 1000);
  } catch (error) {
    fail("这批地址没有处理成功。如果内容特别多，可以分几次试。");
  }
}

async function loadSample() {
  const button = $("batch-sample");
  button.disabled = true;
  try {
    const response = await fetch("./sample.txt");
    if (!response.ok) throw new Error(String(response.status));
    forgetParcels();
    $("batch").value = await response.text();
    $("batch-contacts").checked = false;
    $("extras").open = true;
    $("more").open = true;
    runBatch();
  } catch (error) {
    fail("示例数据没有取到，请稍后再试。");
  } finally {
    button.disabled = false;
  }
}

// Spreadsheets in Chinese Windows often save text as GBK rather than UTF-8.
function decode(bytes) {
  try {
    return new TextDecoder("utf-8", { fatal: true }).decode(bytes);
  } catch (error) {
    return new TextDecoder("gb18030").decode(bytes);
  }
}

async function readFile(file) {
  if (!file) return;
  try {
    $("batch").value = decode(await file.arrayBuffer());
    startCheck();
  } catch (error) {
    fail("这个文件读不出来。请换成每行一条的文本文件。", "todo");
  }
}

$("batch-run").addEventListener("click", startCheck);
$("orders-sample").addEventListener("click", loadOrders);
$("report-run").addEventListener("click", runBatch);
$("batch-sample").addEventListener("click", loadSample);
// Switching an option reads the same lines again.
for (const id of ["batch-contacts", "batch-towns"]) {
  $(id).addEventListener("input", () => { if (parcels.lines.length) showTodo(); });
}
// Starting over gives back what was pasted, not what is left of it
// after lines were merged or removed.
$("again").addEventListener("click", () => {
  const original = parcels.original ?? "";
  forgetParcels();
  $("batch").value = original;
  $("batch").focus();
});
// Pasting is the whole of the first step; no second click is asked for.
$("batch").addEventListener("paste", () => setTimeout(() => { if ($("batch").value.includes("\n")) startCheck(); }, 0));
$("batch").addEventListener("input", () => {
  if (parcels.lines.length) forgetParcels("内容改过了，点“开始检查”重新过一遍。");
});
$("batch-file").addEventListener("change", (event) => {
  readFile(event.target.files[0]);
  // So that choosing the same file again is noticed.
  event.target.value = "";
});
const drop = $("drop");
// Only files are taken over; text dragged into the box is left to the browser.
const carriesFile = (event) => [...event.dataTransfer.types].includes("Files");
drop.addEventListener("dragover", (event) => {
  if (!carriesFile(event)) return;
  event.preventDefault();
  drop.classList.add("over");
});
drop.addEventListener("dragleave", () => drop.classList.remove("over"));
drop.addEventListener("drop", (event) => {
  if (!carriesFile(event)) return;
  event.preventDefault();
  drop.classList.remove("over");
  readFile(event.dataTransfer.files[0]);
});

for (const [label, text, mode] of examples) {
  const button = el("button", { type: "button", title: text }, label);
  button.addEventListener("click", () => {
    $("text").value = text;
    $("every").checked = mode === "every";
    $("contact").checked = mode === "contact";
    run();
  });
  $("examples").append(button);
}
// The two modes exclude each other.
$("every").addEventListener("input", () => { if ($("every").checked) $("contact").checked = false; });
$("contact").addEventListener("input", () => { if ($("contact").checked) $("every").checked = false; });
for (const id of ["text", "towns", "every", "contact"]) $(id).addEventListener("input", run);
$("code").addEventListener("input", lookupCode);
run();
lookupCode();
// A link ending in #orders opens straight into the example parcels, and
// one ending in #sample into the report on the large set of addresses.
if (location.hash === "#orders") loadOrders();
if (location.hash === "#sample") loadSample();
