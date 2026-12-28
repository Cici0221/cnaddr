///|
/// The part of an address below the administrative regions, taken apart.
///
/// Every field holds the text as it was written, so `58号楼` stays `58号楼`.
/// A number without a counting word keeps only its digits: the detail
/// `3-2-501` gives building `3`, unit `2` and room `501`.
#derive(Debug, Eq, ToJson)
pub struct Detail {
  /// 街道, 镇 or 乡, when the detail still starts with one.
  township : String?
  /// 村 or 社区, with a following 组 or 队.
  village : String?
  /// A development zone, new district or industrial park: 高新区, 珠江新城.
  area : String?
  /// The road, with its section: 文三路, 天府大道北段.
  road : String?
  /// The house number on the road: 461号, 123弄5号, 27号院.
  number : String?
  /// A named place: a housing estate, an office tower, a school.
  premise : String?
  /// 58号楼, 3栋, A座.
  building : String?
  /// 2单元.
  unit : String?
  /// 5楼, -1层.
  floor : String?
  /// 1501室, or a bare number at the end such as 1728.
  room : String?
  /// Whatever was not recognized, pieces joined by a space.
  rest : String
}

///|
/// Whether no field was recognized.
pub fn Detail::is_empty(self : Detail) -> Bool {
  self
  is {
    township: None,
    village: None,
    area: None,
    road: None,
    number: None,
    premise: None,
    building: None,
    unit: None,
    floor: None,
    room: None,
    ..
  }
}

///|
/// The fields while the detail is being read.
priv struct Builder {
  /// The pieces of each field, joined when reading is done. Joining on
  /// every addition would copy a long field again and again.
  values : Array[Array[String]]
  /// The field of the piece that ends exactly where reading stands, if
  /// nothing separates the two. Text that follows directly may extend it.
  mut last : Slot?
  /// Set once a road or a house number follows the named place: the place
  /// then only says whereabouts the road is, as 人民广场 does in
  /// "人民广场西安大路339号安华大厦".
  mut premise_leads : Bool
}

///|
fn Builder::new() -> Builder {
  { values: Array::makei(11, _ => []), last: None, premise_leads: false, }
}

///|
fn Builder::has(self : Builder, slot : Slot) -> Bool {
  !self.values[slot.index()].is_empty()
}

///|
fn Builder::append(self : Builder, slot : Slot, text : String) -> Unit {
  let i = slot.index()
  let glue = if slot == Rest &&
    !self.values[i].is_empty() &&
    self.last != Some(Rest) {
    " "
  } else {
    ""
  }
  if glue != "" {
    self.values[i].push(glue)
  }
  self.values[i].push(text)
  if slot is (Road | Number) && self.has(Premise) && !self.has(Building) {
    self.premise_leads = true
  }
  self.last = Some(slot)
}

///|
/// Puts `text` in `slot`. A field is filled once; more text for it is
/// added only when it follows directly, and otherwise kept in `rest`.
fn Builder::put(self : Builder, slot : Slot, text : String) -> Unit {
  if text == "" {
    return
  }
  if !self.has(slot) || self.last == Some(slot) {
    self.append(slot, text)
  } else {
    self.append(Rest, text)
  }
}

///|
/// Empties a field and returns what was in it.
fn Builder::take(self : Builder, slot : Slot) -> String {
  let text = self.values[slot.index()].join("")
  self.values[slot.index()].clear()
  text
}

///|
fn Builder::get(self : Builder, slot : Slot) -> String? {
  if self.has(slot) {
    Some(self.values[slot.index()].join(""))
  } else {
    None
  }
}

///|
fn Builder::finish(self : Builder) -> Detail {
  {
    township: self.get(Township),
    village: self.get(Village),
    area: self.get(Area),
    road: self.get(Road),
    number: self.get(Number),
    premise: self.get(Premise),
    building: self.get(Building),
    unit: self.get(Unit),
    floor: self.get(Floor),
    room: self.get(Room),
    rest: self.values[Rest.index()].join(""),
  }
}

///|
fn text_of(chars : ArrayView[Char]) -> String {
  String::from_iter(chars.iter())
}

///|
/// Stores a name that has no ending of its own. Right before a building,
/// a floor or a room it is taken as the place they are in, as 恒隆 in
/// "恒隆5楼"; anywhere else it is not guessed at.
fn Builder::put_name(
  self : Builder,
  name : ArrayView[Char],
  next : Slot,
) -> Unit {
  let before_inside = next is (Building | Unit | Floor | Room) &&
    name.length() >= 2 &&
    !is_ascii_digit(name[0]) &&
    !self.has(Building) &&
    !self.has(Unit) &&
    !self.has(Floor)
  if before_inside {
    self.yield_premise()
  }
  let named = before_inside && !self.has(Premise)
  self.put(if named { Premise } else { Rest }, text_of(name))
}

///|
/// Stores a number written without a counting word. After a road it is the
/// house number. Otherwise 3-2-501 is building, unit and room, 2-501 is
/// building and room, and a single number is the room.
fn Builder::put_bare(
  self : Builder,
  number : ArrayView[Char],
  more~ : Bool,
) -> Unit {
  let text = text_of(number)
  // T3 before more text is a tower: 望京SOHO T3 B座1208.
  let tower = more &&
    number.length() <= 3 &&
    is_ascii_letter(number[0]) &&
    number[1:].iter().all(is_ascii_digit) &&
    !self.has(Room)
  if tower {
    self.put(Building, text)
    return
  }
  let on_road = self.has(Road) &&
    !self.has(Number) &&
    !self.has(Premise) &&
    !self.has(Building) &&
    !self.has(Unit) &&
    !self.has(Floor)
  if on_road && (self.last == Some(Road) || !text.contains("-")) {
    self.put(Number, text)
    return
  }
  let pieces : Array[String] = text.split("-").map(p => p.to_owned()).collect()
  let slots : Array[Slot] = match (pieces.length(), self.has(Building)) {
    (1, _) => [Room]
    // 1401-1405 is a range of rooms; so are 2513-15 and, on a known
    // floor, 03-05.
    (2, _) if pieces[0].length() >= 3 || self.has(Floor) => [Room]
    (2, false) => [Building, Room]
    (2, true) => [Unit, Room]
    (3, false) => [Building, Unit, Room]
    (3, true) => [Unit, Floor, Room]
    (4, false) => [Building, Unit, Floor, Room]
    _ => []
  }
  if slots.is_empty() || slots.iter().any(slot => self.has(slot)) {
    self.put(Rest, text)
    return
  }
  if slots.length() == 1 {
    self.append(Room, text)
    return
  }
  for i, slot in slots {
    self.append(slot, pieces[i])
  }
}

///|
/// Stores a number with its counting word.
fn Builder::put_counted(
  self : Builder,
  slot : Slot,
  pending : ArrayView[Char],
  token : ArrayView[Char],
) -> Unit {
  let text = text_of(token)
  match slot {
    // 二期 and A区 belong to the estate named just before them.
    Premise =>
      if !pending.is_empty() {
        self.put(Premise, "\{text_of(pending)}\{text}")
      } else if self.last == Some(Premise) {
        self.append(Premise, text)
      } else {
        self.put(Rest, text)
      }
    // 3组 belongs to the village.
    Village => {
      self.put_name(pending, Rest)
      if self.has(Village) {
        self.append(Village, text)
      } else {
        self.put(Rest, text)
      }
    }
    Number => {
      self.put_name(pending, Number)
      let in_building = self.has(Building) || self.has(Unit) || self.has(Floor)
      if self.last == Some(Number) {
        // 123弄5号
        self.append(Number, text)
      } else if self.last == Some(Rest) && self.has(Number) {
        // The number of a second address, whose road was not taken either.
        self.put(Rest, text)
      } else if in_building && !self.has(Room) {
        // 3号楼2单元501号
        self.append(Room, text)
      } else {
        self.put(Number, text)
      }
    }
    Room => {
      self.put_name(pending, Room)
      // 3-501室 is room 501 in building 3.
      let pieces : Array[String] = text
        .split("-")
        .map(p => p.to_owned())
        .collect()
      let split = pieces.length() == 2 &&
        pieces[0].length() <= 2 &&
        pieces[1].length() >= 4 &&
        !self.has(Building) &&
        !self.has(Floor) &&
        !self.has(Room)
      if split {
        self.append(Building, pieces[0])
        self.append(Room, pieces[1])
      } else {
        self.put(Room, text)
      }
    }
    _ => {
      self.put_name(pending, slot)
      self.put(slot, text)
    }
  }
}

///|
/// Words for where two roads meet; they stay with the road.
let road_corners : Array[Array[Char]] = [
  "交叉口", "交汇处", "交界处", "交口", "路口", "口",
].map(word => word.iter().collect())

///|
/// The end of what may directly follow a road and still belong to it: a
/// section such as 北段, 二段 or 3段, or a direction right before the house
/// number, as in 广州大道北197号.
fn road_tail_end(chars : Array[Char], at : Int32) -> Int32? {
  let n = chars.length()
  if at >= n {
    return None
  }
  // 北段, 二段, 3段, 北一段
  let mut end = if is_direction(chars[at]) { at + 1 } else { at }
  while end < n && (is_numeral(chars[end]) || is_ascii_digit(chars[end])) {
    end += 1
  }
  if end > at && end < n && chars[end] == '段' {
    return Some(end + 1)
  }
  for word in road_corners {
    if word_at(chars, at, word) {
      let end = at + word.length()
      // 口腔医院 and 口岸大厦 begin with 口 themselves.
      let begins_name = end < n &&
        chars[end] is ('腔' | '岸' | '福' | '子' | '袋')
      return if begins_name && word.length() == 1 { None } else { Some(end) }
    }
  }
  if is_direction(chars[at]) &&
    at + 1 < n &&
    (
      is_ascii_digit(chars[at + 1]) ||
      chars[at + 1] is ('甲' | '乙' | '丙' | '丁')
    ) {
    return Some(at + 1)
  }
  None
}

///|
/// Whether the name ending at `at` should not end the name yet, because
/// another ending follows at once: 金街广场 is a square and 世纪公园路 a
/// road. A road with a name of its own keeps it, so that 人民路花园小区 is
/// 人民路 and 花园小区.
fn runs_on(
  chars : Array[Char],
  ending : Ending,
  stem : Int32,
  next : Int32,
) -> Bool {
  guard ending_at(chars, next) is Some(following) else { return false }
  if ending.slot == Road && stem < 2 {
    return true
  }
  // 学院路街道 and 五一路社区 are named after the road.
  if ending.slot == Road &&
    following.slot is (Township | Village) &&
    following.chars.length() >= 2 {
    return true
  }
  // 学院路, 花园路, 广场路
  if ending.slot == Premise && following.slot == Road {
    return true
  }
  name_stops_at(chars, next + following.chars.length())
}

///|
/// The field of the number that follows the gaps at `at`, or `Rest`.
fn slot_after_gap(chars : Array[Char], at : Int32) -> Slot {
  let n = chars.length()
  let mut next = at
  while next < n && next - at < 4 && is_detail_gap(chars[next]) {
    next += 1
  }
  if wing_at(chars, next) is Some(_) {
    Building
  } else if counted_at(chars, next)
    is Some((Building | Unit | Floor as slot, _)) {
    slot
  } else if next < n &&
    is_ascii_letter(chars[next]) &&
    bare_number_at(chars, next) is Some(_) {
    // A tower such as T3.
    Building
  } else {
    Rest
  }
}

///|
/// Takes apart the text that follows the region names of an address.
///
/// ```mbt check
/// test {
///   let detail = @cnaddr.parse_detail("虹漕路461号58号楼5楼")
///   inspect(detail.road.unwrap_or("-"), content="虹漕路")
///   inspect(detail.number.unwrap_or("-"), content="461号")
///   inspect(detail.building.unwrap_or("-"), content="58号楼")
///   inspect(detail.floor.unwrap_or("-"), content="5楼")
/// }
/// ```
pub fn parse_detail(text : StringView) -> Detail {
  let chars : Array[Char] = text
    .iter()
    .filter(c => !is_invisible(c))
    .map(to_half_width)
    .collect()
  let n = chars.length()
  let builder = Builder::new()
  // The name being read runs from `start` to `i`.
  let mut start = 0
  let mut i = 0
  while i < n {
    let c = chars[i]
    let pending = chars[start:i]
    if c == '(' {
      // A remark in brackets is kept whole, with the brackets inside it.
      let mut close = i
      let mut depth = 0
      while close < n - 1 {
        if chars[close] == '(' {
          depth += 1
        } else if chars[close] == ')' {
          depth -= 1
        }
        if depth == 0 {
          break
        }
        close += 1
      }
      builder.put_name(pending, Rest)
      builder.put(Rest, text_of(chars[i:close + 1]))
      i = close + 1
      start = i
      continue
    }
    if pending.is_empty() && builder.last == Some(Road) {
      if road_tail_end(chars, i) is Some(end) {
        builder.append(Road, text_of(chars[i:end]))
        i = end
        start = i
        continue
      }
    }
    if pending.is_empty() &&
      builder.last == Some(Number) &&
      c == '之' &&
      i + 1 < n &&
      (is_ascii_digit(chars[i + 1]) || is_numeral(chars[i + 1])) {
      // 12号之3
      let mut end = i + 1
      while end < n && (is_ascii_digit(chars[end]) || is_numeral(chars[end])) {
        end += 1
      }
      builder.append(Number, text_of(chars[i:end]))
      i = end
      start = i
      continue
    }
    if pending.is_empty() &&
      builder.last == Some(Premise) &&
      is_direction(c) &&
      i + 1 < n &&
      chars[i + 1] == '区' {
      // 翠苑东区
      builder.append(Premise, text_of(chars[i:i + 2]))
      i += 2
      start = i
      continue
    }
    if pending.is_empty() &&
      builder.last == Some(Number) &&
      c is ('甲' | '乙' | '丙' | '丁') &&
      name_stops_at(chars, i + 1) {
      // 30号甲
      builder.append(Number, text_of(chars[i:i + 1]))
      i += 1
      start = i
      continue
    }
    if pending.is_empty() && wing_at(chars, i) is Some(end) {
      builder.put(Building, text_of(chars[i:end]))
      i = end
      start = i
      continue
    }
    if counted_at(chars, i) is Some((slot, end)) {
      builder.put_counted(slot, pending, chars[i:end])
      i = end
      start = i
      continue
    }
    if bare_number_at(chars, i) is Some(end) {
      builder.put_name(pending, Room)
      builder.put_bare(
        chars[i:end],
        more=chars[end:].iter().any(c => is_han(c) || is_ascii_digit(c)),
      )
      i = end
      start = i
      continue
    }
    if is_detail_gap(c) || c == '-' {
      // A name may be separated from its building: 银河SOHO A座.
      builder.put_name(pending, slot_after_gap(chars, i))
      builder.last = None
      i += 1
      start = i
      continue
    }
    if is_ascii_digit(c) || is_ascii_letter(c) {
      // Letters and digits that are no number here are part of a name,
      // as in SOHO现代城 or 798艺术区.
      // A number may still begin where the letters end: SOHO5号楼.
      if is_ascii_letter(c) {
        while i < n && is_ascii_letter(chars[i]) {
          i += 1
        }
      } else {
        i = alnum_end(chars, i, joined=false)
      }
      continue
    }
    match ending_at(chars, i) {
      Some(ending) => {
        let stem = i - start
        let next = i + ending.chars.length()
        let extends = stem == 0 &&
          ending.slot is (Road | Premise | Area) &&
          builder.last == Some(ending.slot)
        let fits = stem >= ending.min_stem &&
          (!ending.closed || name_stops_at(chars, next))
        let renames = stem == 0 &&
          ending.chars.length() >= 2 &&
          ending.slot is (Township | Village) &&
          builder.last == Some(Road) &&
          !builder.has(ending.slot) &&
          !builder.has(Number)
        if renames {
          // 新街口街道: what read as a road is the name of the township.
          let road = builder.take(Road)
          builder.append(ending.slot, "\{road}\{text_of(chars[start:next])}")
          start = next
        } else if (fits || extends) && !runs_on(chars, ending, stem, next) {
          builder.put_ending(ending.slot, text_of(chars[start:next]))
          start = next
        }
        i = next
      }
      None => i += 1
    }
  }
  builder.put_name(chars[start:n], Rest)
  builder.finish()
}

///|
/// Makes room for a second named place: the one named before the road
/// gives way to the one after it and becomes the area.
fn Builder::yield_premise(self : Builder) -> Unit {
  let inside = self.has(Building) ||
    self.has(Unit) ||
    self.has(Floor) ||
    self.has(Room)
  if !self.premise_leads || self.last == Some(Premise) || inside {
    return
  }
  let leading = self.take(Premise)
  self.premise_leads = false
  let last = self.last
  self.put(if self.has(Area) { Rest } else { Area }, leading)
  self.last = last
}

///|
/// Stores a name with its ending. A township or a village comes before
/// the road and the house number; one found later is not trusted.
fn Builder::put_ending(self : Builder, slot : Slot, text : String) -> Unit {
  let late = match slot {
    Township =>
      self.has(Village) ||
      self.has(Road) ||
      self.has(Number) ||
      self.has(Building)
    Village => self.has(Number) || self.has(Building)
    _ => false
  }
  if slot == Premise {
    self.yield_premise()
  }
  self.put(if late && self.last != Some(slot) { Rest } else { slot }, text)
}

///|
/// The detail of this address taken apart.
///
/// ```mbt check
/// test {
///   let address = @cnaddr.parse("徐汇区虹漕路461号58号楼5楼")
///   inspect(address.structure().building.unwrap_or("-"), content="58号楼")
/// }
/// ```
pub fn Address::structure(self : Address) -> Detail {
  parse_detail(self.detail)
}
