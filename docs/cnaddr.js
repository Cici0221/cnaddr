var $reinterpret_view = new DataView(new ArrayBuffer(8));
function $i64_reinterpret_f64(a) {
  $reinterpret_view.setBigUint64(0, BigInt.asUintN(64, a), false);
  return $reinterpret_view.getFloat64(0, false);
}
function _M0TPC28internal7strconv9FloatInfo(param0, param1, param2) {
  this.mantissa_bits = param0;
  this.exponent_bits = param1;
  this.bias = param2;
}
function _M0TP28Cici02216cnaddr9Gazetteer(param0, param1, param2) {
  this.places = param0;
  this.by_code = param1;
  this.has_places = param2;
}
function _M0TPB9ArrayViewGUsRP28Cici02216cnaddr6RegionEE(param0, param1, param2) {
  this.buf = param0;
  this.start = param1;
  this.end = param2;
}
function _M0TPC16string10StringView(param0, param1, param2) {
  this.str = param0;
  this.start = param1;
  this.end = param2;
}
function _M0TPB5ArrayGsE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TPB9ArrayViewGUssEE(param0, param1, param2) {
  this.buf = param0;
  this.start = param1;
  this.end = param2;
}
function _M0TPB5ArrayGRP28Cici02216cnaddr7RetiredE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TP28Cici02216cnaddr7Retired(param0, param1, param2) {
  this.former = param0;
  this.target = param1;
  this.parts = param2;
}
function _M0TP28Cici02216cnaddr10FormerName(param0, param1, param2, param3) {
  this.name = param0;
  this.adcode = param1;
  this.from = param2;
  this.until = param3;
}
function _M0TP28Cici02216cnaddr9NameEntry(param0, param1, param2, param3) {
  this.region = param0;
  this.trust = param1;
  this.former = param2;
  this.parts = param3;
}
function _M0TPB5ArrayGRP28Cici02216cnaddr6RegionE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TPB9ArrayViewGUsRPB5ArrayGsEEE(param0, param1, param2) {
  this.buf = param0;
  this.start = param1;
  this.end = param2;
}
class $PanicError extends Error {}
function $panic(message) {
  throw new $PanicError(message);
}
function _M0TPB9ArrayViewGUsRPB5ArrayGiEEE(param0, param1, param2) {
  this.buf = param0;
  this.start = param1;
  this.end = param2;
}
function _M0TPB5ArrayGiE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function $oob() {
  throw new Error("Index out of bounds");
}
function _M0TPB13StringBuilder(param0) {
  this.val = param0;
}
function $compare_int(a, b) {
  return (a >= b) - (a <= b);
}
var _M0FPB12random__seed = () => {
  const cryptoObj = globalThis.crypto;
  if (cryptoObj != null && typeof cryptoObj.getRandomValues === "function") {
    try {
      const array = new Uint32Array(1);
      cryptoObj.getRandomValues(array);
      return array[0] | 0; // Convert to signed 32
    } catch (_) {
      // The host refuses Web Crypto here, e.g. Workers at module load
    }
  }
  return Math.floor(Math.random() * 0x100000000) | 0; // Fallback to Math.random
};
var _M0FPB19int__to__string__js = (x, radix) => {
  return x.toString(radix);
};
var _M0FPB20uint__to__string__js = (x, radix) => {
  return (x >>> 0).toString(radix);
};
function _M0TPB4IterGUsRPC14json4JsonEE(param0, param1) {
  this.f = param0;
  this.size_hint = param1;
}
function _M0TPB4IterGcE(param0, param1) {
  this.f = param0;
  this.size_hint = param1;
}
function $makebytes(a, b) {
  const arr = new Uint8Array(a);
  if (b !== 0) {
    arr.fill(b);
  }
  return arr;
}
function _M0TPB8MutLocalGiE(param0) {
  this.val = param0;
}
function $make_array_len_and_init(a, b) {
  const arr = new Array(a);
  arr.fill(b);
  return arr;
}
var _M0FPB13js__index__of = (s, start, end, p) => {
  if (end - start < p.length) return -1;
  if (end === s.length) return s.indexOf(p, start);
  const i = s.substring(start, end).indexOf(p);
  return i < 0 ? i : start + i;
};
var _M0FPB13js__substring = (s, start, end) => start === 0 && end === s.length ? s : s.substring(start, end);
var _M0FPB22js__code__unit__string = (c) => String.fromCharCode(c);
function _M0TPB5ArrayGRPC16string10StringViewE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TPB4IterGRPC16string10StringViewE(param0, param1) {
  this.f = param0;
  this.size_hint = param1;
}
function _M0TPB8MutLocalGORPC16string10StringViewE(param0) {
  this.val = param0;
}
function _M0TPB9ArrayViewGRP28Cici02216cnaddr9CandidateE(param0, param1, param2) {
  this.buf = param0;
  this.start = param1;
  this.end = param2;
}
function _M0TPB5ArrayGRP28Cici02216cnaddr9NameMatchE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TPB5ArrayGRP28Cici02216cnaddr9CandidateE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TPB3MapGsiE(param0, param1, param2, param3, param4, param5, param6) {
  this.entries = param0;
  this.size = param1;
  this.capacity = param2;
  this.capacity_mask = param3;
  this.grow_at = param4;
  this.head = param5;
  this.tail = param6;
}
function _M0TPB3MapGsRPC14json4JsonE(param0, param1, param2, param3, param4, param5, param6) {
  this.entries = param0;
  this.size = param1;
  this.capacity = param2;
  this.capacity_mask = param3;
  this.grow_at = param4;
  this.head = param5;
  this.tail = param6;
}
function _M0TPB3MapGcRP28Cici02216cnaddr8TrieNodeE(param0, param1, param2, param3, param4, param5, param6) {
  this.entries = param0;
  this.size = param1;
  this.capacity = param2;
  this.capacity_mask = param3;
  this.grow_at = param4;
  this.head = param5;
  this.tail = param6;
}
function _M0TPB5EntryGsiE(param0, param1, param2, param3, param4, param5) {
  this.prev = param0;
  this.next = param1;
  this.psl = param2;
  this.hash = param3;
  this.key = param4;
  this.value = param5;
}
function _M0TPB5EntryGsRPC14json4JsonE(param0, param1, param2, param3, param4, param5) {
  this.prev = param0;
  this.next = param1;
  this.psl = param2;
  this.hash = param3;
  this.key = param4;
  this.value = param5;
}
function _M0TPB5EntryGssE(param0, param1, param2, param3, param4, param5) {
  this.prev = param0;
  this.next = param1;
  this.psl = param2;
  this.hash = param3;
  this.key = param4;
  this.value = param5;
}
function _M0TPB5EntryGcRP28Cici02216cnaddr8TrieNodeE(param0, param1, param2, param3, param4, param5) {
  this.prev = param0;
  this.next = param1;
  this.psl = param2;
  this.hash = param3;
  this.key = param4;
  this.value = param5;
}
function _M0TPB5EntryGsRPB5ArrayGsEE(param0, param1, param2, param3, param4, param5) {
  this.prev = param0;
  this.next = param1;
  this.psl = param2;
  this.hash = param3;
  this.key = param4;
  this.value = param5;
}
function _M0TPB5EntryGsRPB5ArrayGiEE(param0, param1, param2, param3, param4, param5) {
  this.prev = param0;
  this.next = param1;
  this.psl = param2;
  this.hash = param3;
  this.key = param4;
  this.value = param5;
}
function _M0TPB5EntryGsRP28Cici02216cnaddr6RegionE(param0, param1, param2, param3, param4, param5) {
  this.prev = param0;
  this.next = param1;
  this.psl = param2;
  this.hash = param3;
  this.key = param4;
  this.value = param5;
}
function _M0TPB8MutLocalGORPB5EntryGsRPC14json4JsonEE(param0) {
  this.val = param0;
}
function _M0TPB3MapGsRP28Cici02216cnaddr6RegionE(param0, param1, param2, param3, param4, param5, param6) {
  this.entries = param0;
  this.size = param1;
  this.capacity = param2;
  this.capacity_mask = param3;
  this.grow_at = param4;
  this.head = param5;
  this.tail = param6;
}
function _M0TPB12MutArrayViewGRP28Cici02216cnaddr9NameMatchE(param0, param1, param2) {
  this.buf = param0;
  this.start = param1;
  this.end = param2;
}
function _M0TPB12MutArrayViewGsE(param0, param1, param2) {
  this.buf = param0;
  this.start = param1;
  this.end = param2;
}
function _M0TPB12MutArrayViewGRP28Cici02216cnaddr9CandidateE(param0, param1, param2) {
  this.buf = param0;
  this.start = param1;
  this.end = param2;
}
function _M0TPB9ArrayViewGsE(param0, param1, param2) {
  this.buf = param0;
  this.start = param1;
  this.end = param2;
}
function _M0TPB9ArrayViewGRPC16string10StringViewE(param0, param1, param2) {
  this.buf = param0;
  this.start = param1;
  this.end = param2;
}
function _M0TPC15float17FloatingDecimal32(param0, param1) {
  this.mantissa = param0;
  this.exponent = param1;
}
function $i32_reinterpret_f32(a) {
  $reinterpret_view.setFloat32(0, a, true);
  return $reinterpret_view.getInt32(0, true);
}
function _M0DTPC16result6ResultGUiRPC16string10StringViewbERPB7FailureE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGUiRPC16string10StringViewbERPB7FailureE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGUiRPC16string10StringViewbERPB7FailureE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGUiRPC16string10StringViewbERPB7FailureE2Ok.prototype.$tag = 1;
function _M0DTPC15error5Error46Cici0221_2fcnaddr_2ePlaceError_2eMalformedCode(param0) {
  this._0 = param0;
}
_M0DTPC15error5Error46Cici0221_2fcnaddr_2ePlaceError_2eMalformedCode.prototype.$tag = 3;
function _M0DTPC15error5Error46Cici0221_2fcnaddr_2ePlaceError_2eUnknownParent(param0) {
  this._0 = param0;
}
_M0DTPC15error5Error46Cici0221_2fcnaddr_2ePlaceError_2eUnknownParent.prototype.$tag = 2;
function _M0DTPC15error5Error42Cici0221_2fcnaddr_2ePlaceError_2eEmptyName(param0) {
  this._0 = param0;
}
_M0DTPC15error5Error42Cici0221_2fcnaddr_2ePlaceError_2eEmptyName.prototype.$tag = 1;
function _M0DTPC15error5Error48moonbitlang_2fcore_2fbuiltin_2eFailure_2eFailure(param0) {
  this._0 = param0;
}
_M0DTPC15error5Error48moonbitlang_2fcore_2fbuiltin_2eFailure_2eFailure.prototype.$tag = 0;
function _M0DTPC16result6ResultGUiRPC16string10StringViewbERPC15error5ErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGUiRPC16string10StringViewbERPC15error5ErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGUiRPC16string10StringViewbERPC15error5ErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGUiRPC16string10StringViewbERPC15error5ErrorE2Ok.prototype.$tag = 1;
function _M0DTPC16result6ResultGuRPB7FailureE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGuRPB7FailureE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGuRPB7FailureE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGuRPB7FailureE2Ok.prototype.$tag = 1;
function _M0DTPC16result6ResultGlRPB7FailureE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGlRPB7FailureE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGlRPB7FailureE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGlRPB7FailureE2Ok.prototype.$tag = 1;
function _M0DTPC16result6ResultGiRPB7FailureE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGiRPB7FailureE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGiRPB7FailureE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGiRPB7FailureE2Ok.prototype.$tag = 1;
function _M0DTPC16result6ResultGORPC28internal7strconv6NumberRPB7FailureE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGORPC28internal7strconv6NumberRPB7FailureE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGORPC28internal7strconv6NumberRPB7FailureE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGORPC28internal7strconv6NumberRPB7FailureE2Ok.prototype.$tag = 1;
function _M0DTPC16result6ResultGdRPB7FailureE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGdRPB7FailureE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGdRPB7FailureE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGdRPB7FailureE2Ok.prototype.$tag = 1;
function _M0DTPC16result6ResultGORPC28internal7strconv6NumberRPC15error5ErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGORPC28internal7strconv6NumberRPC15error5ErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGORPC28internal7strconv6NumberRPC15error5ErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGORPC28internal7strconv6NumberRPC15error5ErrorE2Ok.prototype.$tag = 1;
function _M0TPC28internal7strconv6Number(param0, param1, param2, param3) {
  this.exponent = param0;
  this.mantissa = param1;
  this.negative = param2;
  this.many_digits = param3;
}
function _M0DTPC16result6ResultGdRPC15error5ErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGdRPC15error5ErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGdRPC15error5ErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGdRPC15error5ErrorE2Ok.prototype.$tag = 1;
function $i64_clz(a) {
  a = BigInt.asUintN(64, a);
  if (a === 0n) return 64;
  const hi = Number(a >> 32n);
  if (hi !== 0) {
    return Math.clz32(hi);
  }
  return 32 + Math.clz32(Number(a & 0xffffffffn));
}
function _M0DTPC16result6ResultGlRPC15error5ErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGlRPC15error5ErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGlRPC15error5ErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGlRPC15error5ErrorE2Ok.prototype.$tag = 1;
function _M0DTPC16result6ResultGiRPC15error5ErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGiRPC15error5ErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGiRPC15error5ErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGiRPC15error5ErrorE2Ok.prototype.$tag = 1;
function _M0TPC28internal7strconv12EiselProduct(param0, param1) {
  this.lo = param0;
  this.hi = param1;
}
function _M0TPC28internal7strconv7Decimal(param0, param1, param2, param3, param4, param5) {
  this.digits = param0;
  this.digits_num = param1;
  this.decimal_point = param2;
  this.negative = param3;
  this.truncated = param4;
  this.overflowed = param5;
}
function _M0DTPC16result6ResultGRPC28internal7strconv7DecimalRPC15error5ErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRPC28internal7strconv7DecimalRPC15error5ErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGRPC28internal7strconv7DecimalRPC15error5ErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRPC28internal7strconv7DecimalRPC15error5ErrorE2Ok.prototype.$tag = 1;
function $f64_convert_i64_u(a) {
  return Number(a);
}
function _M0DTPC16option6OptionGdE4None() {}
_M0DTPC16option6OptionGdE4None.prototype.$tag = 0;
var _M0DTPC16option6OptionGdE4None__ = new _M0DTPC16option6OptionGdE4None();
function _M0DTPC16option6OptionGdE4Some(param0) {
  this._0 = param0;
}
_M0DTPC16option6OptionGdE4Some.prototype.$tag = 1;
function _M0DTPC14json4Json4Null() {}
_M0DTPC14json4Json4Null.prototype.$tag = 0;
var _M0DTPC14json4Json4Null__ = new _M0DTPC14json4Json4Null();
function _M0DTPC14json4Json4True() {}
_M0DTPC14json4Json4True.prototype.$tag = 1;
function _M0DTPC14json4Json5False() {}
_M0DTPC14json4Json5False.prototype.$tag = 2;
function _M0DTPC14json4Json6Number(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTPC14json4Json6Number.prototype.$tag = 3;
function _M0DTPC14json4Json6String(param0) {
  this._0 = param0;
}
_M0DTPC14json4Json6String.prototype.$tag = 4;
function _M0DTPC14json4Json5Array(param0) {
  this._0 = param0;
}
_M0DTPC14json4Json5Array.prototype.$tag = 5;
function _M0DTPC14json4Json6Object(param0) {
  this._0 = param0;
}
_M0DTPC14json4Json6Object.prototype.$tag = 6;
function _M0TPB5ArrayGRPC14json10WriteFrameE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0DTPC14json10WriteFrame5Array(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTPC14json10WriteFrame5Array.prototype.$tag = 0;
function _M0DTPC14json10WriteFrame6Object(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTPC14json10WriteFrame6Object.prototype.$tag = 1;
function _M0TPB5ArrayGRPC15debug4ReprE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0DTPC15debug4Repr7UnitLit() {}
_M0DTPC15debug4Repr7UnitLit.prototype.$tag = 0;
function _M0DTPC15debug4Repr7Integer(param0) {
  this._0 = param0;
}
_M0DTPC15debug4Repr7Integer.prototype.$tag = 1;
function _M0DTPC15debug4Repr9DoubleLit(param0) {
  this._0 = param0;
}
_M0DTPC15debug4Repr9DoubleLit.prototype.$tag = 2;
function _M0DTPC15debug4Repr8FloatLit(param0) {
  this._0 = param0;
}
_M0DTPC15debug4Repr8FloatLit.prototype.$tag = 3;
function _M0DTPC15debug4Repr7BoolLit(param0) {
  this._0 = param0;
}
_M0DTPC15debug4Repr7BoolLit.prototype.$tag = 4;
function _M0DTPC15debug4Repr7CharLit(param0) {
  this._0 = param0;
}
_M0DTPC15debug4Repr7CharLit.prototype.$tag = 5;
function _M0DTPC15debug4Repr9StringLit(param0) {
  this._0 = param0;
}
_M0DTPC15debug4Repr9StringLit.prototype.$tag = 6;
function _M0DTPC15debug4Repr5Tuple(param0) {
  this._0 = param0;
}
_M0DTPC15debug4Repr5Tuple.prototype.$tag = 7;
function _M0DTPC15debug4Repr5Array(param0) {
  this._0 = param0;
}
_M0DTPC15debug4Repr5Array.prototype.$tag = 8;
function _M0DTPC15debug4Repr6Record(param0) {
  this._0 = param0;
}
_M0DTPC15debug4Repr6Record.prototype.$tag = 9;
function _M0DTPC15debug4Repr4Enum(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTPC15debug4Repr4Enum.prototype.$tag = 10;
function _M0DTPC15debug4Repr3Map(param0) {
  this._0 = param0;
}
_M0DTPC15debug4Repr3Map.prototype.$tag = 11;
function _M0DTPC15debug4Repr11RecordField(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTPC15debug4Repr11RecordField.prototype.$tag = 12;
function _M0DTPC15debug4Repr14EnumLabeledArg(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTPC15debug4Repr14EnumLabeledArg.prototype.$tag = 13;
function _M0DTPC15debug4Repr6Opaque(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTPC15debug4Repr6Opaque.prototype.$tag = 14;
function _M0DTPC15debug4Repr7Literal(param0) {
  this._0 = param0;
}
_M0DTPC15debug4Repr7Literal.prototype.$tag = 15;
function _M0DTPC15debug4Repr8MapEntry(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTPC15debug4Repr8MapEntry.prototype.$tag = 16;
function _M0DTPC15debug4Repr7Omitted() {}
_M0DTPC15debug4Repr7Omitted.prototype.$tag = 17;
var _M0DTPC15debug4Repr7Omitted__ = new _M0DTPC15debug4Repr7Omitted();
function _M0TPC15debug13ContentParens(param0, param1) {
  this.size = param0;
  this.lines = param1;
}
function _M0TPC15debug7Content(param0, param1, param2) {
  this.size = param0;
  this.lines = param1;
  this.needs_parens = param2;
}
function _M0TPB5ArrayGRPC15debug13ContentParensE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TPB5ArrayGUOsRPC15debug4ReprEE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TP28Cici02216cnaddr8TrieNode(param0, param1) {
  this.children = param0;
  this.entries = param1;
}
function _M0TPB9ArrayViewGUcRP28Cici02216cnaddr8TrieNodeEE(param0, param1, param2) {
  this.buf = param0;
  this.start = param1;
  this.end = param2;
}
function _M0TPB5ArrayGRP28Cici02216cnaddr9NameEntryE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TP28Cici02216cnaddr5Alias(param0, param1) {
  this.text = param0;
  this.trust = param1;
}
function _M0TPB5ArrayGRP28Cici02216cnaddr5AliasE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TPB9ArrayViewGUsiEE(param0, param1, param2) {
  this.buf = param0;
  this.start = param1;
  this.end = param2;
}
function _M0TP28Cici02216cnaddr6Region(param0, param1, param2, param3, param4) {
  this.adcode = param0;
  this.name = param1;
  this.level = param2;
  this.longitude = param3;
  this.latitude = param4;
}
function _M0TP28Cici02216cnaddr8Registry(param0, param1) {
  this.regions = param0;
  this.index = param1;
}
function _M0TP28Cici02216cnaddr9NameMatch(param0, param1) {
  this.end = param0;
  this.entries = param1;
}
function _M0TPB5ArrayGcE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TP28Cici02216cnaddr6Source(param0, param1, param2, param3) {
  this.chars = param0;
  this.offsets = param1;
  this.hints = param2;
  this.gazetteer = param3;
}
function _M0TPB9ArrayViewGcE(param0, param1, param2) {
  this.buf = param0;
  this.start = param1;
  this.end = param2;
}
function _M0TP28Cici02216cnaddr6Choice(param0, param1, param2, param3) {
  this.region = param0;
  this.former = param1;
  this.parts = param2;
  this.others = param3;
}
function _M0TP28Cici02216cnaddr5Draft(param0, param1, param2, param3) {
  this.region = param0;
  this.alternatives = param1;
  this.mentions = param2;
  this.skipped = param3;
}
function _M0TPB5ArrayGRP28Cici02216cnaddr7MentionE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TP28Cici02216cnaddr7Address(param0, param1, param2, param3, param4, param5, param6) {
  this.province = param0;
  this.city = param1;
  this.county = param2;
  this.town = param3;
  this.detail = param4;
  this.mentions = param5;
  this.alternatives = param6;
}
function _M0TPB5ArrayGRP28Cici02216cnaddr7ReadingE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TP28Cici02216cnaddr9Candidate(param0, param1, param2) {
  this.region = param0;
  this.former = param1;
  this.parts = param2;
}
function _M0TP28Cici02216cnaddr7Reading(param0, param1) {
  this.end = param0;
  this.choice = param1;
}
function _M0TP28Cici02216cnaddr6Repeat(param0, param1, param2) {
  this.end = param0;
  this.former = param1;
  this.parts = param2;
}
function _M0TP28Cici02216cnaddr7Mention(param0, param1, param2, param3, param4) {
  this.region = param0;
  this.text = param1;
  this.start = param2;
  this.end = param3;
  this.former = param4;
}
function _M0TPB5ArrayGRP28Cici02216cnaddr7AddressE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0DTPC16result6ResultGRP28Cici02216cnaddr9GazetteerRP28Cici02216cnaddr10PlaceErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRP28Cici02216cnaddr9GazetteerRP28Cici02216cnaddr10PlaceErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGRP28Cici02216cnaddr9GazetteerRP28Cici02216cnaddr10PlaceErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRP28Cici02216cnaddr9GazetteerRP28Cici02216cnaddr10PlaceErrorE2Ok.prototype.$tag = 1;
function _M0TPB5ArrayGRP28Cici02216cnaddr5PlaceE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TP28Cici02216cnaddr5Place(param0, param1) {
  this.adcode = param0;
  this.name = param1;
}
function _M0TPB9ArrayViewGUsRPC14json4JsonEE(param0, param1, param2) {
  this.buf = param0;
  this.start = param1;
  this.end = param2;
}
var _M0FP052String_24as_24_40moonbitlang_2fcore_2fbuiltin_2eShow = { method_0: _M0IP016_24default__implPB4Show6outputGsE, method_1: _M0IPC16string6StringPB4Show10to__string };
var _M0FP092moonbitlang_2fcore_2fbuiltin_2fStringBuilder_24as_24_40moonbitlang_2fcore_2fbuiltin_2eLogger = { method_0: _M0IPB13StringBuilderPB6Logger13write__string, method_1: _M0IP016_24default__implPB6Logger16write__substringGRPB13StringBuilderE, method_2: _M0IPB13StringBuilderPB6Logger11write__view, method_3: _M0IPB13StringBuilderPB6Logger11write__char, method_4: _M0IP016_24default__implPB6Logger28write__string__interpolationGRPB13StringBuilderE, method_5: _M0IP016_24default__implPB6Logger5writeGRPB13StringBuilderE };
var _M0FPB18double__max__value = $i64_reinterpret_f64(9218868437227405311n);
var _M0FPB18double__min__value = $i64_reinterpret_f64(18442240474082181119n);
var _M0MPC16uint646UInt647mul__hiN4maskS529 = 4294967295n;
var _M0MPB4Iter4nextN6constrS577GUsRPC14json4JsonEE = 0;
var _M0MPB4Iter4nextN6constrS578GUsRPC14json4JsonEE = 0;
var _M0MPB4Iter4nextN6constrS593GcE = 0;
var _M0MPB4Iter4nextN6constrS594GcE = 0;
var _M0MPB4Iter4IterN6constrS645GUsRPC14json4JsonEE = 0;
var _M0MPB4Iter4IterN6constrS657GcE = 0;
var _M0FPC15float25f2s__pow5__inv__split__hi = [2305843009213693952n, 1844674407370955161n, 1475739525896764129n, 1180591620717411303n, 1888946593147858085n, 1511157274518286468n, 1208925819614629174n, 1934281311383406679n, 1547425049106725343n, 1237940039285380274n, 1980704062856608439n, 1584563250285286751n, 1267650600228229401n, 2028240960365167042n, 1622592768292133633n, 1298074214633706907n, 2076918743413931051n, 1661534994731144841n, 1329227995784915872n, 2126764793255865396n, 1701411834604692317n, 1361129467683753853n, 2177807148294006166n, 1742245718635204932n, 1393796574908163946n, 2230074519853062314n, 1784059615882449851n, 1427247692705959881n, 2283596308329535809n, 1826877046663628647n, 1461501637330902918n];
var _M0FPC15float20f2s__pow5__split__hi = [1152921504606846976n, 1441151880758558720n, 1801439850948198400n, 2251799813685248000n, 1407374883553280000n, 1759218604441600000n, 2199023255552000000n, 1374389534720000000n, 1717986918400000000n, 2147483648000000000n, 1342177280000000000n, 1677721600000000000n, 2097152000000000000n, 1310720000000000000n, 1638400000000000000n, 2048000000000000000n, 1280000000000000000n, 1600000000000000000n, 2000000000000000000n, 1250000000000000000n, 1562500000000000000n, 1953125000000000000n, 1220703125000000000n, 1525878906250000000n, 1907348632812500000n, 1192092895507812500n, 1490116119384765625n, 1862645149230957031n, 1164153218269348144n, 1455191522836685180n, 1818989403545856475n, 2273736754432320594n, 1421085471520200371n, 1776356839400250464n, 2220446049250313080n, 1387778780781445675n, 1734723475976807094n, 2168404344971008868n, 1355252715606880542n, 1694065894508600678n, 2117582368135750847n, 1323488980084844279n, 1654361225106055349n, 2067951531382569187n, 1292469707114105741n, 1615587133892632177n, 2019483917365790221n, 1262177448353618888n];
var _M0FPC16double14not__a__number = $i64_reinterpret_f64(9221120237041090561n);
var _M0FPC16double8infinity = $i64_reinterpret_f64(9218868437227405312n);
var _M0FPC16double13neg__infinity = $i64_reinterpret_f64(18442240474082181120n);
var _M0FPC28internal7strconv14base__err__str = "invalid base";
var _M0FPC28internal7strconv15range__err__str = "value out of range";
var _M0FPC28internal7strconv16syntax__err__str = "invalid syntax";
var _M0FPC28internal7strconv17min__19digit__int = 1000000000000000000n;
var _M0FPC28internal7strconv27eisel__lemire__pow10__table = [18054884314459144840n, 1671618768450675795n, 11284302696536965525n, 1044761730281672372n, 14105378370671206906n, 5917638181279478369n, 17631722963339008632n, 16620419763454123769n, 11019826852086880395n, 10387762352158827356n, 13774783565108600494n, 8373016921771146291n, 17218479456385750618n, 1242899115359157055n, 10761549660241094136n, 5388497965526861063n, 13451937075301367670n, 6735622456908576329n, 16814921344126709587n, 17642900107990496220n, 10509325840079193492n, 8720969558280366185n, 13136657300098991865n, 10901211947850457732n, 16420821625123739831n, 18238200953240460069n, 10263013515702337394n, 18316404623416369399n, 12828766894627921743n, 13672133742415685941n, 16035958618284902179n, 12478481159592219522n, 10022474136428063862n, 5493207715531443249n, 12528092670535079827n, 16089881681269079869n, 15660115838168849784n, 15500666083158961933n, 9787572398855531115n, 9687916301974351208n, 12234465498569413894n, 7498209359040551106n, 15293081873211767368n, 149389661945913074n, 9558176170757354605n, 93368538716195671n, 11947720213446693256n, 4728396691822632493n, 14934650266808366570n, 5910495864778290617n, 9334156416755229106n, 8305745933913819539n, 11667695520944036383n, 1158810380537498616n, 14584619401180045478n, 15283571030954036982n, 18230774251475056848n, 9881091751837770420n, 11394233907171910530n, 6175682344898606512n, 14242792383964888162n, 16942974967978033949n, 17803490479956110203n, 11955346673117766628n, 11127181549972568877n, 5166248661484910190n, 13908976937465711096n, 11069496845283525642n, 17386221171832138870n, 13836871056604407053n, 10866388232395086794n, 4036358391950366504n, 13582985290493858492n, 14268820026792733938n, 16978731613117323115n, 17836025033490917422n, 10611707258198326947n, 8841672636718129437n, 13264634072747908684n, 6440404777470273892n, 16580792590934885855n, 8050505971837842365n, 10362995369334303659n, 11949095260039733334n, 12953744211667879574n, 10324683056622278764n, 16192180264584849468n, 3682481783923072647n, 10120112665365530917n, 11524923151806696212n, 12650140831706913647n, 571095884476206553n, 15812676039633642058n, 14548927910877421904n, 9882922524771026286n, 13704765962725776594n, 12353653155963782858n, 7907585416552444934n, 15442066444954728573n, 661109733835780360n, 9651291528096705358n, 2719036592861056677n, 12064114410120881697n, 12622167777931096654n, 15080143012651102122n, 1942651667131707105n, 9425089382906938826n, 5825843310384704845n, 11781361728633673532n, 16505676174835656864n, 14726702160792091916n, 2185351144835019464n, 18408377700990114895n, 2731688931043774330n, 11505236063118821809n, 8624834609543440812n, 14381545078898527261n, 15392729280356688919n, 17976931348623159077n, 5405853545163697437n, 11235582092889474423n, 5684501474941004850n, 14044477616111843029n, 2493940825248868159n, 17555597020139803786n, 7729112049988473103n, 10972248137587377366n, 9442381049670183593n, 13715310171984221708n, 2579604275232953683n, 17144137714980277135n, 3224505344041192104n, 10715086071862673209n, 8932844867666826921n, 13393857589828341511n, 15777742103010921555n, 16742321987285426889n, 15110491610336264040n, 10463951242053391806n, 2526528228819083169n, 13079939052566739757n, 12381532322878629770n, 16349923815708424697n, 1641857348316123500n, 10218702384817765435n, 12555375888766046947n, 12773377981022206794n, 11082533842530170780n, 15966722476277758493n, 4629795266307937667n, 9979201547673599058n, 5199465050656154994n, 12474001934591998822n, 15722703350174969551n, 15592502418239998528n, 10430007150863936130n, 9745314011399999080n, 6518754469289960081n, 12181642514249998850n, 8148443086612450102n, 15227053142812498563n, 962181821410786819n, 9516908214257811601n, 16742264702877599426n, 11896135267822264502n, 7092772823314835570n, 14870169084777830627n, 18089338065998320271n, 9293855677986144142n, 8999993282035256217n, 11617319597482680178n, 2026619565689294464n, 14521649496853350222n, 11756646493966393888n, 18152061871066687778n, 5472436080603216552n, 11345038669416679861n, 8031958568804398249n, 14181298336770849826n, 14651634229432885715n, 17726622920963562283n, 9091170749936331336n, 11079139325602226427n, 3376138709496513133n, 13848924157002783033n, 18055231442152805128n, 17311155196253478792n, 8733981247408842698n, 10819471997658424245n, 5458738279630526686n, 13524339997073030306n, 11435108867965546262n, 16905424996341287883n, 5070514048102157020n, 10565890622713304927n, 863228270850154185n, 13207363278391631158n, 14914093393844856443n, 16509204097989538948n, 9419244705451294746n, 10318252561243461842n, 15110399977761835024n, 12897815701554327303n, 9664627935347517973n, 16122269626942909129n, 7469098900757009562n, 10076418516839318205n, 16197401859041600736n, 12595523146049147757n, 6411694268519837208n, 15744403932561434696n, 12626303854077184414n, 9840252457850896685n, 7891439908798240259n, 12300315572313620856n, 14475985904425188227n, 15375394465392026070n, 18094982380531485284n, 9609621540870016294n, 6697677969404790399n, 12012026926087520367n, 17595469498610763806n, 15015033657609400459n, 17382650854836066854n, 9384396036005875287n, 8558313775058847832n, 11730495045007344109n, 6086206200396171886n, 14663118806259180136n, 12219443768922602761n, 18328898507823975170n, 15274304711153253452n, 11455561567389984481n, 14158126462898171311n, 14319451959237480602n, 3862600023340550427n, 17899314949046850752n, 14051622066030463842n, 11187071843154281720n, 8782263791269039901n, 13983839803942852150n, 10977829739086299876n, 17479799754928565188n, 4498915137003099037n, 10924874846830353242n, 12035193997481712706n, 13656093558537941553n, 5820620459997365075n, 17070116948172426941n, 11887461593424094248n, 10668823092607766838n, 9735506505103752857n, 13336028865759708548n, 2946011094524915263n, 16670036082199635685n, 3682513868156144079n, 10418772551374772303n, 4607414176811284001n, 13023465689218465379n, 1147581702586717097n, 16279332111523081723n, 15269535183515560084n, 10174582569701926077n, 7237616480483531100n, 12718228212127407596n, 13658706619031801779n, 15897785265159259495n, 17073383273789752224n, 9936115790724537184n, 17588393573759676996n, 12420144738405671481n, 3538747893490044629n, 15525180923007089351n, 9035120885289943691n, 9703238076879430844n, 12564479580947296663n, 12129047596099288555n, 15705599476184120828n, 15161309495124110694n, 15020313326802763131n, 9475818434452569184n, 4776009810824339053n, 11844773043065711480n, 5970012263530423816n, 14805966303832139350n, 7462515329413029771n, 9253728939895087094n, 52386062455755702n, 11567161174868858867n, 9288854614924470436n, 14458951468586073584n, 6999382250228200141n, 18073689335732591980n, 8749227812785250177n, 11296055834832869987n, 14691639419845557168n, 14120069793541087484n, 13752863256379558556n, 17650087241926359355n, 17191079070474448196n, 11031304526203974597n, 8438581409832836170n, 13789130657754968246n, 15159912780718433117n, 17236413322193710308n, 9726518939043265588n, 10772758326371068942n, 15302446373756816800n, 13465947907963836178n, 9904685930341245193n, 16832434884954795223n, 3157485376071780683n, 10520271803096747014n, 8890957387685944783n, 13150339753870933768n, 1890324697752655170n, 16437924692338667210n, 2362905872190818963n, 10273702932711667006n, 6088502188546649756n, 12842128665889583757n, 16833999772538088003n, 16052660832361979697n, 7207441660390446292n, 10032913020226237310n, 16033866083812498692n, 12541141275282796638n, 10818960567910847557n, 15676426594103495798n, 4300328673033783639n, 9797766621314684873n, 16522763475928278486n, 12247208276643356092n, 6818396289628184396n, 15309010345804195115n, 8522995362035230495n, 9568131466127621947n, 3021029092058325107n, 11960164332659527433n, 17611344420355070096n, 14950205415824409292n, 8179122470161673908n, 9343878384890255807n, 14335323580705822000n, 11679847981112819759n, 13307468457454889596n, 14599809976391024699n, 12022649553391224092n, 18249762470488780874n, 10416625923311642211n, 11406101544055488046n, 11122077220497164286n, 14257626930069360058n, 4679224488766679549n, 17822033662586700072n, 15072402647813125244n, 11138771039116687545n, 9420251654883203278n, 13923463798895859431n, 16387000587031392001n, 17404329748619824289n, 15872064715361852097n, 10877706092887390181n, 3002511419460075705n, 13597132616109237726n, 8364825292752482535n, 16996415770136547158n, 1232659579085827361n, 10622759856335341973n, 14605470292210805812n, 13278449820419177467n, 4421779809981343554n, 16598062275523971834n, 915538744049291538n, 10373788922202482396n, 5183897733458195115n, 12967236152753102995n, 6479872166822743894n, 16209045190941378744n, 3488154190101041964n, 10130653244338361715n, 2180096368813151227n, 12663316555422952143n, 16560178516298602746n, 15829145694278690179n, 16088537126945865529n, 9893216058924181362n, 7749492695127472003n, 12366520073655226703n, 463493832054564196n, 15458150092069033378n, 14414425345350368957n, 9661343807543145861n, 13620701859271368502n, 12076679759428932327n, 3190819268807046916n, 15095849699286165408n, 17823582141290972357n, 9434906062053853380n, 11139738838306857723n, 11793632577567316725n, 13924673547883572154n, 14742040721959145907n, 3570783879572301480n, 18427550902448932383n, 18298537904747540562n, 11517219314030582739n, 18354115218108294707n, 14396524142538228424n, 18330958004207980480n, 17995655178172785531n, 4466953431550423984n, 11247284486357990957n, 486002885505321038n, 14059105607947488696n, 5219189625309039202n, 17573882009934360870n, 6523987031636299002n, 10983676256208975543n, 17912549950054850588n, 13729595320261219429n, 17779001419141175331n, 17161994150326524287n, 8388693718644305452n, 10726246343954077679n, 12160462601793772764n, 13407807929942597099n, 10588892233814828051n, 16759759912428246374n, 8624429273841147159n, 10474849945267653984n, 778582277723329070n, 13093562431584567480n, 973227847154161338n, 16366953039480709350n, 1216534808942701673n, 10229345649675443343n, 14595392310871352257n, 12786682062094304179n, 13632554370161802418n, 15983352577617880224n, 12429006944274865118n, 9989595361011175140n, 7768129340171790699n, 12486994201263968925n, 9710161675214738374n, 15608742751579961156n, 16749388112445810871n, 9755464219737475723n, 1244995533423855986n, 12194330274671844653n, 15391302472061983695n, 15242912843339805817n, 5404070034795315907n, 9526820527087378635n, 14906758817815542202n, 11908525658859223294n, 14021762503842039848n, 14885657073574029118n, 8303831092947774002n, 9303535670983768199n, 578208414664970847n, 11629419588729710248n, 14557818573613377271n, 14536774485912137810n, 18197273217016721589n, 18170968107390172263n, 13523219484416126178n, 11356855067118857664n, 15369541205401160717n, 14196068833898572081n, 765182433041899281n, 17745086042373215101n, 5568164059729762005n, 11090678776483259438n, 5785945546544795205n, 13863348470604074297n, 16455803970035769814n, 17329185588255092872n, 6734696907262548556n, 10830740992659433045n, 4209185567039092847n, 13538426240824291306n, 9873167977226253963n, 16923032801030364133n, 3118087934678041646n, 10576895500643977583n, 4254647968387469981n, 13221119375804971979n, 706623942056949572n, 16526399219756214973n, 14718337982853350677n, 10328999512347634358n, 11504804248497038125n, 12911249390434542948n, 5157633273766521849n, 16139061738043178685n, 6447041592208152311n, 10086913586276986678n, 6335244004343789146n, 12608641982846233347n, 17142427042284512241n, 15760802478557791684n, 16816347784428252397n, 9850501549098619803n, 1286845328412881940n, 12313126936373274753n, 15443614715798266137n, 15391408670466593442n, 5469460339465668959n, 9619630419041620901n, 8030098730593431003n, 12024538023802026126n, 14649309431669176658n, 15030672529752532658n, 9088264752731695015n, 9394170331095332911n, 10291851488884697288n, 11742712913869166139n, 8253128342678483706n, 14678391142336457674n, 5704724409920716729n, 18347988927920572092n, 16354277549255671720n, 11467493079950357558n, 998051431430019017n, 14334366349937946947n, 10470936326142299579n, 17917957937422433684n, 8476984389250486570n, 11198723710889021052n, 14521487280136329914n, 13998404638611276315n, 18151859100170412392n, 17498005798264095394n, 18078137856785627587n, 10936253623915059621n, 15910522178918405146n, 13670317029893824527n, 6053094668365842720n, 17087896287367280659n, 2954682317029915496n, 10679935179604550411n, 17987577512639554849n, 13349918974505688014n, 17872785872372055657n, 16687398718132110018n, 13117610303610293764n, 10429624198832568761n, 12810192458183821506n, 13037030248540710952n, 2177682517447613171n, 16296287810675888690n, 2722103146809516464n, 10185179881672430431n, 6313000485183335694n, 12731474852090538039n, 3279564588051781713n, 15914343565113172548n, 17934513790346890853n, 9946464728195732843n, 1985699082112030975n, 12433080910244666053n, 16317181907922202431n, 15541351137805832567n, 6561419329620589327n, 9713344461128645354n, 11018416108653950185n, 12141680576410806693n, 4549648098962661924n, 15177100720513508366n, 10298746142130715309n, 9485687950320942729n, 1825030320404309164n, 11857109937901178411n, 6892973918932774359n, 14821387422376473014n, 4004531380238580045n, 9263367138985295633n, 16337890167931276240n, 11579208923731619542n, 6587304654631931588n, 14474011154664524427n, 17457502855144690293n, 18092513943330655534n, 17210192550503474962n, 11307821214581659709n, 6144684325637283947n, 14134776518227074636n, 12292541425473992838n, 17668470647783843295n, 15365676781842491048n, 11042794154864902059n, 16521077016292638761n, 13803492693581127574n, 16039660251938410547n, 17254365866976409468n, 10826203278068237376n, 10783978666860255917n, 15989749085647424168n, 13479973333575319897n, 6152128301777116498n, 16849966666969149871n, 12301846395648783526n, 10531229166855718669n, 14606183024921571560n, 13164036458569648337n, 4422670725869800738n, 16455045573212060421n, 10140024425764638826n, 10284403483257537763n, 8643358275316593218n, 12855504354071922204n, 6192511825718353619n, 16069380442589902755n, 7740639782147942024n, 10043362776618689222n, 2532056854628769813n, 12554203470773361527n, 12388443105140738074n, 15692754338466701909n, 10873867862998534689n, 9807971461541688693n, 9102010423587778132n, 12259964326927110866n, 15989199047912110569n, 15324955408658888583n, 10763126773035362404n, 9578097130411805364n, 13644483260788183358n, 11972621413014756705n, 17055604075985229198n, 14965776766268445882n, 7484447039699372786n, 9353610478917778676n, 9289465418239495895n, 11692013098647223345n, 11611831772799369869n, 14615016373309029182n, 679731660717048624n, 18268770466636286477n, 10073036612751086588n, 11417981541647679048n, 8601490892183123069n, 14272476927059598810n, 10751863615228903837n, 17840596158824498513n, 4216457482181353988n, 11150372599265311570n, 14164500972431816002n, 13937965749081639463n, 8482254178684994195n, 17422457186352049329n, 5991131704928854840n, 10889035741470030830n, 15273672361649004035n, 13611294676837538538n, 9868718415206479236n, 17014118346046923173n, 3112525982153323237n, 10633823966279326983n, 4251171748059520975n, 13292279957849158729n, 702278666647013314n, 16615349947311448411n, 5489534351736154547n, 10384593717069655257n, 1125115960621402640n, 12980742146337069071n, 6018080969204141204n, 16225927682921336339n, 2910915193077788601n, 10141204801825835211n, 17960223060169475539n, 12676506002282294014n, 17838592806784456520n, 15845632502852867518n, 13074868971625794843n, 9903520314283042199n, 3560107088838733872n, 12379400392853802748n, 18285191916330581053n, 15474250491067253436n, 4409745821703674700n, 9671406556917033397n, 11979463175419572495n, 12089258196146291747n, 1139270913992301907n, 15111572745182864683n, 15259146697772541096n, 9444732965739290427n, 7231123676894144233n, 11805916207174113034n, 4427218577690292387n, 14757395258967641292n, 14757395258967641292n, 9223372036854775808n, 0n, 11529215046068469760n, 0n, 14411518807585587200n, 0n, 18014398509481984000n, 0n, 11258999068426240000n, 0n, 14073748835532800000n, 0n, 17592186044416000000n, 0n, 10995116277760000000n, 0n, 13743895347200000000n, 0n, 17179869184000000000n, 0n, 10737418240000000000n, 0n, 13421772800000000000n, 0n, 16777216000000000000n, 0n, 10485760000000000000n, 0n, 13107200000000000000n, 0n, 16384000000000000000n, 0n, 10240000000000000000n, 0n, 12800000000000000000n, 0n, 16000000000000000000n, 0n, 10000000000000000000n, 0n, 12500000000000000000n, 0n, 15625000000000000000n, 0n, 9765625000000000000n, 0n, 12207031250000000000n, 0n, 15258789062500000000n, 0n, 9536743164062500000n, 0n, 11920928955078125000n, 0n, 14901161193847656250n, 0n, 9313225746154785156n, 4611686018427387904n, 11641532182693481445n, 5764607523034234880n, 14551915228366851806n, 11817445422220181504n, 18189894035458564758n, 5548434740920451072n, 11368683772161602973n, 17302829768357445632n, 14210854715202003717n, 7793479155164643328n, 17763568394002504646n, 14353534962383192064n, 11102230246251565404n, 4359273333062107136n, 13877787807814456755n, 5449091666327633920n, 17347234759768070944n, 2199678564482154496n, 10842021724855044340n, 1374799102801346560n, 13552527156068805425n, 1718498878501683200n, 16940658945086006781n, 6759809616554491904n, 10587911840678754238n, 6530724019560251392n, 13234889800848442797n, 17386777061305090048n, 16543612251060553497n, 7898413271349198848n, 10339757656912845935n, 16465723340661719040n, 12924697071141057419n, 15970468157399760896n, 16155871338926321774n, 15351399178322313216n, 10097419586828951109n, 4982938468024057856n, 12621774483536188886n, 10840359103457460224n, 15777218104420236108n, 4327076842467049472n, 9860761315262647567n, 11927795063396681728n, 12325951644078309459n, 10298057810818464256n, 15407439555097886824n, 8260886245095692416n, 9629649721936179265n, 5163053903184807760n, 12037062152420224081n, 11065503397408397604n, 15046327690525280101n, 18443565265187884909n, 9403954806578300063n, 13833071299956122020n, 11754943508222875079n, 12679653106517764621n, 14693679385278593849n, 11237880364719817872n, 18367099231598242312n, 212292400617608628n, 11479437019748901445n, 132682750386005392n, 14349296274686126806n, 4777539456409894645n, 17936620343357658507n, 15195296357367144114n, 11210387714598536567n, 7191217214140771119n, 14012984643248170709n, 4377335499248575995n, 17516230804060213386n, 10083355392488107898n, 10947644252537633366n, 10913783138732455340n, 13684555315672041708n, 4418856886560793367n, 17105694144590052135n, 5523571108200991709n, 10691058840368782584n, 10369760970266701674n, 13363823550460978230n, 12962201212833377092n, 16704779438076222788n, 6979379479186945558n, 10440487148797639242n, 13585484211346616781n, 13050608935997049053n, 7758483227328495169n, 16313261169996311316n, 14309790052588006865n, 10195788231247694572n, 18166990819722280098n, 12744735289059618216n, 4261994450943298507n, 15930919111324522770n, 5327493063679123134n, 9956824444577826731n, 7941369183226839863n, 12446030555722283414n, 5315025460606161924n, 15557538194652854267n, 15867153862612478214n, 9723461371658033917n, 7611128154919104931n, 12154326714572542396n, 14125596212076269068n, 15192908393215677995n, 17656995265095336336n, 9495567745759798747n, 8729779031470891258n, 11869459682199748434n, 6300537770911226168n, 14836824602749685542n, 17099044250493808518n, 9273015376718553464n, 6075216638131242420n, 11591269220898191830n, 7594020797664053025n, 14489086526122739788n, 269153960225290473n, 18111358157653424735n, 336442450281613091n, 11319598848533390459n, 7127805559067090038n, 14149498560666738074n, 4298070930406474644n, 17686873200833422592n, 14595960699862869113n, 11054295750520889120n, 9122475437414293195n, 13817869688151111400n, 11403094296767866494n, 17272337110188889250n, 14253867870959833118n, 10795210693868055781n, 13520353437777283602n, 13494013367335069727n, 3065383741939440791n, 16867516709168837158n, 17666787732706464701n, 10542197943230523224n, 6430056314514152534n, 13177747429038154030n, 8037570393142690668n, 16472184286297692538n, 823590954573587527n, 10295115178936057836n, 5126430365035880108n, 12868893973670072295n, 6408037956294850135n, 16086117467087590369n, 3398361426941174765n, 10053823416929743980n, 13653190937906703988n, 12567279271162179975n, 17066488672383379985n, 15709099088952724969n, 16721424822051837077n, 9818186930595453106n, 3533361486141316317n, 12272733663244316382n, 13640073894531421205n, 15340917079055395478n, 7826720331309500698n, 9588073174409622174n, 280014188641050032n, 11985091468012027717n, 9573389772656088348n, 14981364335015034646n, 16578423234247498339n, 9363352709384396654n, 5749828502977298558n, 11704190886730495817n, 16410657665576399005n, 14630238608413119772n, 6678264026688335045n, 18287798260516399715n, 8347830033360418806n, 11429873912822749822n, 2911550761636567802n, 14287342391028437277n, 12862810488900485560n, 17859177988785546597n, 2243455055843443238n, 11161986242990966623n, 3708002419115845976n, 13952482803738708279n, 23317005467419566n, 17440603504673385348n, 13864204312116438170n, 10900377190420865842n, 17888499731927549664n, 13625471488026082303n, 13137252628054661272n, 17031839360032602879n, 11809879766640938686n, 10644899600020376799n, 14298703881791668535n, 13306124500025470999n, 13261693833812197764n, 16632655625031838749n, 11965431273837859301n, 10395409765644899218n, 9784237555362356015n, 12994262207056124023n, 3006924907348169211n, 16242827758820155028n, 17593714189467375226n, 10151767349262596893n, 1772699331562333708n, 12689709186578246116n, 6827560182880305039n, 15862136483222807645n, 8534450228600381299n, 9913835302014254778n, 7639874402088932264n, 12392294127517818473n, 326470965756389522n, 15490367659397273091n, 5019774725622874806n, 9681479787123295682n, 831516194300602802n, 12101849733904119602n, 10262767279730529310n, 15127312167380149503n, 3605087062808385830n, 9454570104612593439n, 9170708441896323000n, 11818212630765741799n, 6851699533943015846n, 14772765788457177249n, 3952938399001381903n, 9232978617785735780n, 13999801545444333449n, 11541223272232169725n, 17499751931805416812n, 14426529090290212157n, 8039631859474607303n, 18033161362862765196n, 14661225842770647033n, 11270725851789228247n, 18386638188586430203n, 14088407314736535309n, 18371611717305649850n, 17610509143420669137n, 9129456591349898601n, 11006568214637918210n, 17235125415662156385n, 13758210268297397763n, 12320534732722919674n, 17197762835371747204n, 10788982397476261688n, 10748601772107342002n, 15966486035277439363n, 13435752215134177503n, 10734735507242023396n, 16794690268917721879n, 8806733365625141341n, 10496681418073576174n, 12421737381156795194n, 13120851772591970218n, 6303799689591218185n, 16401064715739962772n, 17103121648843798539n, 10250665447337476733n, 1466078993672598279n, 12813331809171845916n, 6444284760518135752n, 16016664761464807395n, 8055355950647669691n, 10010415475915504622n, 2728754459941099604n, 12513019344894380777n, 12634315111781150314n, 15641274181117975972n, 1957835834444274180n, 9775796363198734982n, 10447019433382447170n, 12219745453998418728n, 3835402254873283155n, 15274681817498023410n, 4794252818591603944n, 9546676135936264631n, 7608094030047140369n, 11933345169920330789n, 4898431519131537557n, 14916681462400413486n, 10734725417341809851n, 9322925914000258429n, 2097517367411243253n, 11653657392500323036n, 7233582727691441970n, 14567071740625403795n, 9041978409614302462n, 18208839675781754744n, 6690786993590490174n, 11380524797363596715n, 4181741870994056359n, 14225655996704495894n, 615491320315182544n, 17782069995880619867n, 9992736187248753989n, 11113793747425387417n, 3939617107816777291n, 13892242184281734271n, 9536207403198359517n, 17365302730352167839n, 7308573235570561493n, 10853314206470104899n, 11485387299872682789n, 13566642758087631124n, 9745048106413465582n, 16958303447609538905n, 12181310133016831978n, 10598939654755961816n, 695789805494438130n, 13248674568444952270n, 869737256868047663n, 16560843210556190337n, 10310543607939835386n, 10350527006597618960n, 17973304801030866876n, 12938158758247023701n, 4019886927579031980n, 16172698447808779626n, 9636544677901177879n, 10107936529880487266n, 10634526442115624078n, 12634920662350609083n, 4069786015789754290n, 15793650827938261354n, 475546501309804958n, 9871031767461413346n, 4908902581746016003n, 12338789709326766682n, 15359500264037295811n, 15423487136658458353n, 9976003293191843956n, 9639679460411536470n, 17764217104313372233n, 12049599325514420588n, 12981899343536939483n, 15061999156893025735n, 16227374179421174354n, 9413749473058141084n, 17059637889779315827n, 11767186841322676356n, 2877803288514593168n, 14708983551653345445n, 3597254110643241460n, 18386229439566681806n, 9108253656731439729n, 11491393399729176129n, 1080972517029761926n, 14364241749661470161n, 5962901664714590312n, 17955302187076837701n, 12065313099320625794n, 11222063866923023563n, 9846663696289085073n, 14027579833653779454n, 7696643601933968437n, 17534474792067224318n, 397432465562684739n, 10959046745042015198n, 14083453346258841674n, 13698808431302518998n, 8380944645968776284n, 17123510539128148748n, 1252808770606194547n, 10702194086955092967n, 10006377518483647400n, 13377742608693866209n, 7896285879677171346n, 16722178260867332761n, 14482043368023852087n, 10451361413042082976n, 2133748077373825698n, 13064201766302603720n, 2667185096717282123n, 16330252207878254650n, 3333981370896602653n, 10206407629923909156n, 6695424375237764562n, 12758009537404886445n, 8369280469047205703n, 15947511921756108056n, 15073286604736395033n, 9967194951097567535n, 9420804127960246895n, 12458993688871959419n, 7164319141522920715n, 15573742111089949274n, 4343712908476262990n, 9733588819431218296n, 7326506586225052273n, 12166986024289022870n, 9158133232781315341n, 15208732530361278588n, 2224294504121868368n, 9505457831475799117n, 10613556101930943538n, 11881822289344748896n, 17878631145841067327n, 14852277861680936121n, 3901544858591782542n, 9282673663550585075n, 13967680582688333849n, 11603342079438231344n, 12847914709933029407n, 14504177599297789180n, 16059893387416286759n, 18130221999122236476n, 1628122660560806833n, 11331388749451397797n, 10240948699705280078n, 14164235936814247246n, 17412871893058988002n, 17705294921017809058n, 12542717829468959195n, 11065809325636130661n, 12450884661845487401n, 13832261657045163327n, 1728547772024695539n, 17290327071306454158n, 15995742770313033136n, 10806454419566533849n, 5385653213018257806n, 13508068024458167311n, 11343752534700210161n, 16885085030572709139n, 9568004649947874797n, 10553178144107943212n, 3674159897003727796n, 13191472680134929015n, 4592699871254659745n, 16489340850168661269n, 1129188820640936778n, 10305838031355413293n, 3011586022114279438n, 12882297539194266616n, 8376168546070237202n, 16102871923992833270n, 10470210682587796502n, 10064294952495520794n, 1932195658189984910n, 12580368690619400992n, 11638616609592256945n, 15725460863274251240n, 14548270761990321182n, 9828413039546407025n, 9092669226243950738n, 12285516299433008781n, 15977522551232326327n, 15356895374291260977n, 6136845133758244197n, 9598059608932038110n, 15364743254667372383n, 11997574511165047638n, 9982557031479439671n, 14996968138956309548n, 3254824252494523781n, 9373105086847693467n, 11257637194663853171n, 11716381358559616834n, 9460360474902428559n, 14645476698199521043n, 2602078556773259891n, 18306845872749401303n, 17087656251248738576n, 11441778670468375814n, 17597314184671543466n, 14302223338085469768n, 12773270693984653525n, 17877779172606837210n, 15966588367480816906n, 11173611982879273256n, 14590803748102898470n, 13967014978599091570n, 18238504685128623088n, 17458768723248864463n, 13574758819556003052n, 10911730452030540289n, 15401753289863583763n, 13639663065038175362n, 5417133557047315992n, 17049578831297719202n, 15994788983163920798n, 10655986769561074501n, 14608429132904838403n, 13319983461951343127n, 4425478360848884291n, 16649979327439178909n, 920161932633717460n, 10406237079649486818n, 2880944217109767365n, 13007796349561858522n, 12824552308241985014n, 16259745436952323153n, 6807318348447705459n, 10162340898095201970n, 15783789013848285672n, 12702926122619002463n, 10506364230455581282n, 15878657653273753079n, 8521269269642088699n, 9924161033296095674n, 12243322321167387293n, 12405201291620119593n, 6080780864604458308n, 15506501614525149491n, 12212662099182960789n, 9691563509078218432n, 5327070802775656541n, 12114454386347773040n, 6658838503469570676n, 15143067982934716300n, 8323548129336963345n, 9464417489334197687n, 14425589617690377899n, 11830521861667747109n, 13420301003685584469n, 14788152327084683887n, 2940318199324816875n, 9242595204427927429n, 8755227902219092403n, 11553244005534909286n, 15555720896201253407n, 14441555006918636608n, 10221279083396790951n, 18051943758648295760n, 12776598854245988689n, 11282464849155184850n, 7985374283903742931n, 14103081061443981063n, 758345818024902856n, 17628851326804976328n, 14782990327813292282n, 11018032079253110205n, 9239368954883307676n, 13772540099066387756n, 16160897212031522499n, 17215675123832984696n, 1754377441329851508n, 10759796952395615435n, 1096485900831157192n, 13449746190494519293n, 15205665431321110202n, 16812182738118149117n, 5172023733869224041n, 10507614211323843198n, 5538357842881958977n, 13134517764154803997n, 16146319340457224530n, 16418147205193504997n, 6347841120289366950n, 10261342003245940623n, 6273243709394548296n, 12826677504057425779n, 3229868618315797466n, 16033346880071782223n, 17872393828176910545n, 10020841800044863889n, 18087775170251650946n, 12526052250056079862n, 8774660907532399971n, 15657565312570099828n, 1744954097560724156n, 9785978320356312392n, 10313968347830228405n, 12232472900445390490n, 12892460434787785506n, 15290591125556738113n, 6892203506629956075n, 9556619453472961320n, 15836842237712192307n, 11945774316841201651n, 1349308723430688768n, 14932217896051502063n, 15521693959570524672n, 9332636185032188789n, 16618587752372659776n, 11665795231290235987n, 6938176635183661008n, 14582244039112794984n, 4061034775552188356n, 18227805048890993730n, 5076293469440235445n, 11392378155556871081n, 7784369436827535057n, 14240472694446088851n, 14342147814461806725n, 17800590868057611064n, 13315998749649870503n, 11125369292536006915n, 8322499218531169064n, 13906711615670008644n, 5791438004736573426n, 17383389519587510805n, 7239297505920716783n, 10864618449742194253n, 6830403950414141941n, 13580773062177742816n, 13149690956445065330n, 16975966327722178520n, 16437113695556331663n, 10609978954826361575n, 10273196059722707289n, 13262473693532951969n, 8229809056225996208n, 16578092116916189961n, 14898947338709883164n, 10361307573072618726n, 2394313059052595121n, 12951634466340773407n, 12216263360670519709n, 16189543082925966759n, 10658643182410761733n, 10118464426828729224n, 13579181016647807939n, 12648080533535911530n, 16973976270809759924n, 15810100666919889413n, 11994098301657424097n, 9881312916824930883n, 9802154447749584012n, 12351641146031163604n, 7641007041259592112n, 15439551432538954505n, 9551258801574490140n, 9649719645336846565n, 17498751797052526097n, 12062149556671058207n, 8038381691033493909n, 15077686945838822759n, 5436291095364479483n];
var _M0FPC28internal7strconv12double__info = new _M0TPC28internal7strconv9FloatInfo(52, 11, -1023);
var _M0FPC28internal7strconv25min__exponent__fast__path = 18446744073709551594n;
var _M0FPC28internal7strconv25max__exponent__fast__path = 22n;
var _M0FPC28internal7strconv36max__exponent__disguised__fast__path = 37n;
var _M0FPC28internal7strconv25max__mantissa__fast__path = 9007199254740992n;
var _M0FPC28internal7strconv6powtab = [1, 3, 6, 9, 13, 16, 19, 23, 26, 29, 33, 36, 39, 43, 46, 49, 53, 56, 59];
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2900 = { _0: 0, _1: "" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2901 = { _0: 1, _1: "5" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2902 = { _0: 1, _1: "25" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2903 = { _0: 1, _1: "125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2904 = { _0: 2, _1: "625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2905 = { _0: 2, _1: "3125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2906 = { _0: 2, _1: "15625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2907 = { _0: 3, _1: "78125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2908 = { _0: 3, _1: "390625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2909 = { _0: 3, _1: "1953125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2910 = { _0: 4, _1: "9765625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2911 = { _0: 4, _1: "48828125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2912 = { _0: 4, _1: "244140625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2913 = { _0: 4, _1: "1220703125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2914 = { _0: 5, _1: "6103515625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2915 = { _0: 5, _1: "30517578125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2916 = { _0: 5, _1: "152587890625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2917 = { _0: 6, _1: "762939453125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2918 = { _0: 6, _1: "3814697265625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2919 = { _0: 6, _1: "19073486328125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2920 = { _0: 7, _1: "95367431640625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2921 = { _0: 7, _1: "476837158203125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2922 = { _0: 7, _1: "2384185791015625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2923 = { _0: 7, _1: "11920928955078125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2924 = { _0: 8, _1: "59604644775390625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2925 = { _0: 8, _1: "298023223876953125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2926 = { _0: 8, _1: "1490116119384765625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2927 = { _0: 9, _1: "7450580596923828125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2928 = { _0: 9, _1: "37252902984619140625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2929 = { _0: 9, _1: "186264514923095703125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2930 = { _0: 10, _1: "931322574615478515625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2931 = { _0: 10, _1: "4656612873077392578125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2932 = { _0: 10, _1: "23283064365386962890625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2933 = { _0: 10, _1: "116415321826934814453125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2934 = { _0: 11, _1: "582076609134674072265625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2935 = { _0: 11, _1: "2910383045673370361328125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2936 = { _0: 11, _1: "14551915228366851806640625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2937 = { _0: 12, _1: "72759576141834259033203125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2938 = { _0: 12, _1: "363797880709171295166015625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2939 = { _0: 12, _1: "1818989403545856475830078125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2940 = { _0: 13, _1: "9094947017729282379150390625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2941 = { _0: 13, _1: "45474735088646411895751953125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2942 = { _0: 13, _1: "227373675443232059478759765625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2943 = { _0: 13, _1: "1136868377216160297393798828125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2944 = { _0: 14, _1: "5684341886080801486968994140625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2945 = { _0: 14, _1: "28421709430404007434844970703125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2946 = { _0: 14, _1: "142108547152020037174224853515625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2947 = { _0: 15, _1: "710542735760100185871124267578125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2948 = { _0: 15, _1: "3552713678800500929355621337890625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2949 = { _0: 15, _1: "17763568394002504646778106689453125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2950 = { _0: 16, _1: "88817841970012523233890533447265625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2951 = { _0: 16, _1: "444089209850062616169452667236328125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2952 = { _0: 16, _1: "2220446049250313080847263336181640625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2953 = { _0: 16, _1: "11102230246251565404236316680908203125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2954 = { _0: 17, _1: "55511151231257827021181583404541015625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2955 = { _0: 17, _1: "277555756156289135105907917022705078125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2956 = { _0: 17, _1: "1387778780781445675529539585113525390625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2957 = { _0: 18, _1: "6938893903907228377647697925567626953125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2958 = { _0: 18, _1: "34694469519536141888238489627838134765625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2959 = { _0: 18, _1: "173472347597680709441192448139190673828125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2960 = { _0: 19, _1: "867361737988403547205962240695953369140625" };
var _M0FPC28internal7strconv19left__shift__cheats = [_M0FPC28internal7strconv19left__shift__cheatsN5tupleS2900, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2901, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2902, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2903, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2904, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2905, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2906, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2907, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2908, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2909, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2910, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2911, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2912, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2913, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2914, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2915, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2916, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2917, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2918, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2919, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2920, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2921, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2922, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2923, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2924, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2925, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2926, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2927, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2928, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2929, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2930, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2931, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2932, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2933, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2934, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2935, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2936, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2937, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2938, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2939, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2940, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2941, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2942, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2943, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2944, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2945, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2946, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2947, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2948, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2949, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2950, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2951, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2952, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2953, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2954, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2955, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2956, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2957, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2958, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2959, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2960];
var _M0FPC28internal7strconv10int__pow10 = [1n, 10n, 100n, 1000n, 10000n, 100000n, 1000000n, 10000000n, 100000000n, 1000000000n, 10000000000n, 100000000000n, 1000000000000n, 10000000000000n, 100000000000000n, 1000000000000000n];
var _M0FPC28internal7strconv5table = [1, 10, 100, 1000, 10000, 100000, 1000000, 10000000, 100000000, 1000000000, 10000000000, 100000000000, 1e+12, 1e+13, 1e+14, 1e+15, 1e+16, 1e+17, 1e+18, 1e+19, 1e+20, 1e+21, 1e+22, 0, 0, 0, 0, 0, 0, 0, 0, 0];
var _M0FPC28internal7strconv12checked__mulN6constrS3158 = 0n;
var _M0FP28Cici02216cnaddr16divisions__table = "110000,北京市,116.407394,39.904211\n110101,东城区,116.41649,39.928341\n110102,西城区,116.365873,39.912235\n110105,朝阳区,116.443205,39.921506\n110106,丰台区,116.287039,39.858421\n110107,石景山区,116.222933,39.906611\n110108,海淀区,116.298262,39.95993\n110109,门头沟区,116.101719,39.940338\n110111,房山区,116.143486,39.748823\n110112,通州区,116.656434,39.909946\n110113,顺义区,116.654642,40.130211\n110114,昌平区,116.231254,40.220804\n110115,大兴区,116.341483,39.726917\n110116,怀柔区,116.631931,40.316053\n110117,平谷区,117.121351,40.140595\n110118,密云区,116.843047,40.376894\n110119,延庆区,115.974981,40.456591\n120000,天津市,117.200983,39.084158\n120101,和平区,117.214699,39.117196\n120102,河东区,117.251584,39.128294\n120103,河西区,117.223371,39.109563\n120104,南开区,117.150738,39.138205\n120105,河北区,117.196648,39.147869\n120106,红桥区,117.151533,39.167345\n120110,东丽区,117.31362,39.086802\n120111,西青区,117.008826,39.141152\n120112,津南区,117.35726,38.937928\n120113,北辰区,117.135488,39.224791\n120114,武清区,117.044387,39.384119\n120115,宝坻区,117.309874,39.717564\n120116,滨海新区,117.698407,39.01727\n120117,宁河区,117.826724,39.330087\n120118,静海区,116.974232,38.94745\n120119,蓟州区,117.408296,40.045851\n130000,河北省,114.530235,38.037433\n130100,石家庄市,114.514793,38.042228\n130102,长安区,114.539395,38.036347\n130104,桥西区,114.461088,38.004193\n130105,新华区,114.463377,38.05095\n130107,井陉矿区,114.062062,38.065151\n130108,裕华区,114.531202,38.00643\n130109,藁城区,114.847023,38.021453\n130110,鹿泉区,114.313654,38.085953\n130111,栾城区,114.648318,37.900199\n130121,井陉县,114.145242,38.032118\n130123,正定县,114.570941,38.146444\n130125,行唐县,114.552714,38.438377\n130126,灵寿县,114.382614,38.308665\n130127,高邑县,114.611121,37.615534\n130128,深泽县,115.20092,38.184033\n130129,赞皇县,114.386111,37.665663\n130130,无极县,114.97634,38.179192\n130131,平山县,114.195918,38.247888\n130132,元氏县,114.525409,37.766513\n130133,赵县,114.776297,37.756578\n130181,辛集市,,\n130183,晋州市,115.044213,38.033671\n130184,新乐市,114.683776,38.343319\n130200,唐山市,118.180193,39.630867\n130202,路南区,118.154354,39.625058\n130203,路北区,118.200692,39.624437\n130204,古冶区,118.447635,39.733578\n130205,开平区,118.261841,39.671001\n130207,丰南区,118.085169,39.576031\n130208,丰润区,118.162215,39.832582\n130209,曹妃甸区,118.460379,39.27307\n130224,滦南县,118.682379,39.518996\n130225,乐亭县,118.912571,39.425608\n130227,迁西县,118.314715,40.1415\n130229,玉田县,117.738658,39.900401\n130281,遵化市,117.965892,40.189201\n130283,迁安市,118.701144,39.999174\n130284,滦州市,,\n130300,秦皇岛市,119.518197,39.888701\n130302,海港区,119.564962,39.94756\n130303,山海关区,119.775799,39.978848\n130304,北戴河区,119.484522,39.834596\n130306,抚宁区,119.244847,39.876253\n130321,青龙满族自治县,118.949684,40.407578\n130322,昌黎县,119.199551,39.700911\n130324,卢龙县,118.892986,39.891946\n130400,邯郸市,114.538959,36.625594\n130402,邯山区,114.531002,36.594313\n130403,丛台区,114.492896,36.636409\n130404,复兴区,114.462061,36.639033\n130406,峰峰矿区,114.212802,36.419739\n130407,肥乡区,,\n130408,永年区,,\n130423,临漳县,114.619536,36.335025\n130424,成安县,114.670032,36.444317\n130425,大名县,115.147814,36.285616\n130426,涉县,113.6914,36.584994\n130427,磁县,114.373946,36.374011\n130430,邱县,115.200589,36.811148\n130431,鸡泽县,114.889376,36.91034\n130432,广平县,114.948606,36.483484\n130433,馆陶县,115.282467,36.547556\n130434,魏县,114.93892,36.359868\n130435,曲周县,114.957504,36.76607\n130481,武安市,114.203697,36.696506\n130500,邢台市,114.504677,37.070834\n130502,襄都区,,\n130503,信都区,,\n130505,任泽区,,\n130506,南和区,,\n130522,临城县,114.498761,37.444498\n130523,内丘县,114.512128,37.286669\n130524,柏乡县,114.693425,37.482422\n130525,隆尧县,114.770419,37.350172\n130528,宁晋县,114.93992,37.624564\n130529,巨鹿县,115.037477,37.221112\n130530,新河县,115.250907,37.520862\n130531,广宗县,115.142626,37.074661\n130532,平乡县,115.030075,37.063148\n130533,威县,115.266703,36.975478\n130534,清河县,115.667208,37.039991\n130535,临西县,115.501048,36.870811\n130581,南宫市,115.408747,37.359264\n130582,沙河市,114.503339,36.854929\n130600,保定市,115.464589,38.874434\n130602,竞秀区,115.45877,38.877449\n130606,莲池区,115.497097,38.883582\n130607,满城区,115.322334,38.949119\n130608,清苑区,115.489959,38.765148\n130609,徐水区,115.655774,39.018736\n130623,涞水县,115.713904,39.394316\n130624,阜平县,114.195104,38.849152\n130626,定兴县,115.808296,39.263145\n130627,唐县,114.982972,38.748203\n130628,高阳县,115.778965,38.700088\n130629,容城县,115.861657,39.042784\n130630,涞源县,114.694283,39.360247\n130631,望都县,115.155128,38.695842\n130632,安新县,115.935603,38.935369\n130633,易县,115.497457,39.349393\n130634,曲阳县,114.745008,38.622248\n130635,蠡县,115.583854,38.488055\n130636,顺平县,115.13547,38.837487\n130637,博野县,115.46438,38.457364\n130638,雄县,116.10865,38.99455\n130681,涿州市,115.974422,39.485282\n130682,定州市,,\n130683,安国市,115.326646,38.418439\n130684,高碑店市,115.873886,39.326839\n130700,张家口市,114.886252,40.768493\n130702,桥东区,114.894189,40.788434\n130703,桥西区,114.869657,40.819581\n130705,宣化区,115.099494,40.608793\n130706,下花园区,115.287352,40.502652\n130708,万全区,114.740557,40.766965\n130709,崇礼区,115.282668,40.974675\n130722,张北县,114.720077,41.158596\n130723,康保县,114.600404,41.852368\n130724,沽源县,115.688692,41.669668\n130725,尚义县,113.969618,41.076226\n130726,蔚县,114.588903,39.840842\n130727,阳原县,114.150348,40.104663\n130728,怀安县,114.385791,40.674193\n130730,怀来县,115.517861,40.415343\n130731,涿鹿县,115.205345,40.379562\n130732,赤城县,115.831498,40.912921\n130800,承德市,117.962749,40.952942\n130802,双桥区,117.943466,40.974643\n130803,双滦区,117.799888,40.959236\n130804,鹰手营子矿区,117.659499,40.546361\n130821,承德县,118.173824,40.768238\n130822,兴隆县,117.500558,40.417358\n130824,滦平县,117.332801,40.941482\n130825,隆化县,117.738937,41.313791\n130826,丰宁满族自治县,116.646051,41.209069\n130827,宽城满族自治县,118.485313,40.611391\n130828,围场满族蒙古族自治县,117.760159,41.938529\n130881,平泉市,,\n130900,沧州市,116.838834,38.304477\n130902,新华区,116.866284,38.314416\n130903,运河区,116.843673,38.283749\n130921,沧县,117.007478,38.219856\n130922,青县,116.804305,38.583021\n130923,东光县,116.537067,37.888248\n130924,海兴县,117.497651,38.143169\n130925,盐山县,117.230602,38.058087\n130926,肃宁县,115.829758,38.422801\n130927,南皮县,116.708347,38.038421\n130928,吴桥县,116.391508,37.627661\n130929,献县,116.122725,38.190185\n130930,孟村回族自治县,117.104298,38.053409\n130981,泊头市,116.578367,38.083437\n130982,任丘市,116.082917,38.683591\n130983,黄骅市,117.329949,38.371402\n130984,河间市,116.099517,38.446624\n131000,廊坊市,116.683752,39.538047\n131002,安次区,116.694544,39.502569\n131003,广阳区,116.71069,39.522786\n131022,固安县,116.298657,39.438214\n131023,永清县,116.50568,39.330689\n131024,香河县,117.006093,39.761424\n131025,大城县,116.653793,38.705449\n131026,文安县,116.457898,38.87292\n131028,大厂回族自治县,116.989574,39.886547\n131081,霸州市,116.391484,39.125744\n131082,三河市,117.078294,39.982718\n131100,衡水市,115.670177,37.73892\n131102,桃城区,115.67545,37.735465\n131103,冀州区,115.579308,37.550856\n131121,枣强县,115.724259,37.513417\n131122,武邑县,115.887531,37.801665\n131123,武强县,115.982461,38.041368\n131124,饶阳县,115.725833,38.235892\n131125,安平县,115.519278,38.234501\n131126,故城县,115.965874,37.347409\n131127,景县,116.270648,37.69229\n131128,阜城县,116.175262,37.862505\n131182,深州市,115.559574,38.001535\n140000,山西省,112.562678,37.873499\n140100,太原市,112.548879,37.87059\n140105,小店区,112.565659,37.736525\n140106,迎泽区,112.5634,37.863451\n140107,杏花岭区,112.570604,37.893955\n140108,尖草坪区,112.486691,37.940387\n140109,万柏林区,112.515937,37.85958\n140110,晋源区,112.47794,37.715193\n140121,清徐县,112.358667,37.607443\n140122,阳曲县,112.672952,38.058488\n140123,娄烦县,111.797083,38.067932\n140181,古交市,112.175853,37.907129\n140200,大同市,113.300129,40.076763\n140212,新荣区,113.140004,40.255866\n140213,平城区,,\n140214,云冈区,,\n140215,云州区,,\n140221,阳高县,113.748944,40.361059\n140222,天镇县,114.090867,40.420237\n140223,广灵县,114.282758,39.760281\n140224,灵丘县,114.23435,39.442406\n140225,浑源县,113.699475,39.693406\n140226,左云县,112.703008,40.013442\n140300,阳泉市,113.580519,37.856971\n140302,城区,113.600669,37.847436\n140303,矿区,113.555279,37.868494\n140311,郊区,113.594163,37.944679\n140321,平定县,113.630107,37.804988\n140322,盂县,113.41233,38.085619\n140400,长治市,113.116404,36.195409\n140403,潞州区,,\n140404,上党区,,\n140405,屯留区,,\n140406,潞城区,,\n140423,襄垣县,113.051491,36.535817\n140425,平顺县,113.435961,36.200179\n140426,黎城县,113.387155,36.502328\n140427,壶关县,113.207049,36.115448\n140428,长子县,112.8779,36.122334\n140429,武乡县,112.864561,36.837625\n140430,沁县,112.699226,36.756063\n140431,沁源县,112.337446,36.5002\n140500,晋城市,112.851486,35.490684\n140502,城区,112.853555,35.501571\n140521,沁水县,112.186738,35.690141\n140522,阳城县,112.414738,35.486029\n140524,陵川县,113.280688,35.775685\n140525,泽州县,112.899137,35.617221\n140581,高平市,112.92392,35.797997\n140600,朔州市,112.432991,39.331855\n140602,朔城区,112.432312,39.319519\n140603,平鲁区,112.28833,39.512155\n140621,山阴县,112.816413,39.527893\n140622,应县,113.191098,39.554247\n140623,右玉县,112.466989,39.989063\n140681,怀仁市,,\n140700,晋中市,112.752652,37.687357\n140702,榆次区,112.708224,37.697794\n140703,太谷区,,\n140721,榆社县,112.975209,37.070916\n140722,左权县,113.379403,37.082943\n140723,和顺县,113.570415,37.32957\n140724,昔阳县,113.706977,37.61253\n140725,寿阳县,113.176373,37.895191\n140727,祁县,112.335542,37.357869\n140728,平遥县,112.176136,37.189421\n140729,灵石县,111.77864,36.847927\n140781,介休市,111.916711,37.026944\n140800,运城市,111.00746,35.026516\n140802,盐湖区,110.998272,35.015101\n140821,临猗县,110.774547,35.144277\n140822,万荣县,110.838024,35.415253\n140823,闻喜县,111.22472,35.356644\n140824,稷山县,110.983333,35.604025\n140825,新绛县,111.224734,35.616251\n140826,绛县,111.568236,35.49119\n140827,垣曲县,111.670108,35.297369\n140828,夏县,111.220456,35.141363\n140829,平陆县,111.194133,34.82926\n140830,芮城县,110.694369,34.693579\n140881,永济市,110.447543,34.8671\n140882,河津市,110.712063,35.596383\n140900,忻州市,112.734174,38.416663\n140902,忻府区,112.746046,38.404242\n140921,定襄县,112.957237,38.473506\n140922,五台县,113.255309,38.728315\n140923,代县,112.960282,39.066917\n140924,繁峙县,113.265563,39.188811\n140925,宁武县,112.304722,39.001524\n140926,静乐县,111.939498,38.359306\n140927,神池县,112.211296,39.090552\n140928,五寨县,111.846904,38.910726\n140929,岢岚县,111.57285,38.70418\n140930,河曲县,111.138472,39.384482\n140931,保德县,111.086564,39.022487\n140932,偏关县,111.508831,39.436306\n140981,原平市,112.711058,38.731402\n141000,临汾市,111.518975,36.088005\n141002,尧都区,111.579554,36.07884\n141021,曲沃县,111.47586,35.641086\n141022,翼城县,111.718951,35.738576\n141023,襄汾县,111.441725,35.876293\n141024,洪洞县,111.674965,36.253747\n141025,古县,111.920465,36.266914\n141026,安泽县,112.250144,36.147787\n141027,浮山县,111.848883,35.968124\n141028,吉县,110.681763,36.098188\n141029,乡宁县,110.847021,35.970389\n141030,大宁县,110.75291,36.465102\n141031,隰县,110.940637,36.69333\n141032,永和县,110.632006,36.759507\n141033,蒲县,111.096439,36.411826\n141034,汾西县,111.56395,36.652854\n141081,侯马市,111.372002,35.619105\n141082,霍州市,111.755398,36.56893\n141100,吕梁市,111.144699,37.519126\n141102,离石区,111.150695,37.51786\n141121,文水县,112.028866,37.438101\n141122,交城县,112.156064,37.551963\n141123,兴县,111.127667,38.462389\n141124,临县,110.992093,37.950758\n141125,柳林县,110.889007,37.429772\n141126,石楼县,110.834634,36.99857\n141127,岚县,111.671917,38.279299\n141128,方山县,111.244098,37.894631\n141129,中阳县,111.179657,37.357058\n141130,交口县,111.181151,36.982186\n141181,孝义市,111.778818,37.146294\n141182,汾阳市,111.770477,37.261756\n150000,内蒙古自治区,111.76629,40.81739\n150100,呼和浩特市,111.749995,40.842356\n150102,新城区,111.665544,40.858289\n150103,回民区,111.623692,40.808608\n150104,玉泉区,111.673881,40.753655\n150105,赛罕区,111.701355,40.792667\n150121,土默特左旗,111.163902,40.729572\n150122,托克托县,111.194312,40.277431\n150123,和林格尔县,111.821843,40.378787\n150124,清水河县,111.647609,39.921095\n150125,武川县,111.451303,41.096471\n150200,包头市,109.953504,40.621157\n150202,东河区,110.044106,40.576319\n150203,昆都仑区,109.837707,40.642578\n150204,青山区,109.901572,40.643246\n150205,石拐区,110.060254,40.681748\n150206,白云鄂博矿区,109.973803,41.769511\n150207,九原区,109.967449,40.610561\n150221,土默特右旗,110.524262,40.569426\n150222,固阳县,110.060514,41.034105\n150223,达尔罕茂明安联合旗,110.432626,41.698992\n150300,乌海市,106.794216,39.655248\n150302,海勃湾区,106.822778,39.691156\n150303,海南区,106.891424,39.441364\n150304,乌达区,106.726099,39.505925\n150400,赤峰市,118.88694,42.257843\n150402,红山区,118.953854,42.296588\n150403,元宝山区,119.288611,42.038902\n150404,松山区,118.916208,42.299798\n150421,阿鲁科尔沁旗,120.0657,43.872298\n150422,巴林左旗,119.362931,43.960889\n150423,巴林右旗,118.66518,43.534414\n150424,林西县,118.05545,43.61812\n150425,克什克腾旗,117.545797,43.264988\n150426,翁牛特旗,119.00658,42.936188\n150428,喀喇沁旗,118.701937,41.927363\n150429,宁城县,119.318876,41.601375\n150430,敖汉旗,119.921603,42.290781\n150500,通辽市,122.243444,43.652889\n150502,科尔沁区,122.255671,43.623078\n150521,科尔沁左翼中旗,123.312264,44.126625\n150522,科尔沁左翼后旗,122.35677,42.935105\n150523,开鲁县,121.319308,43.601244\n150524,库伦旗,121.8107,42.735656\n150525,奈曼旗,120.658282,42.867226\n150526,扎鲁特旗,120.911676,44.556389\n150581,霍林郭勒市,119.68187,45.533962\n150600,鄂尔多斯市,109.781327,39.608266\n150602,东胜区,109.963333,39.822593\n150603,康巴什区,109.790076,39.607472\n150621,达拉特旗,110.033833,40.412438\n150622,准格尔旗,111.240171,39.864361\n150623,鄂托克前旗,107.477514,38.182362\n150624,鄂托克旗,107.97616,39.08965\n150625,杭锦旗,108.736208,39.833309\n150626,乌审旗,108.817607,38.604136\n150627,伊金霍洛旗,109.74774,39.564659\n150700,呼伦贝尔市,119.765558,49.211576\n150702,海拉尔区,119.736176,49.212188\n150703,扎赉诺尔区,117.670248,49.510375\n150721,阿荣旗,123.459049,48.126584\n150722,莫力达瓦达斡尔族自治旗,124.519023,48.477728\n150723,鄂伦春自治旗,123.726201,50.591842\n150724,鄂温克族自治旗,119.755239,49.146592\n150725,陈巴尔虎旗,119.424026,49.328916\n150726,新巴尔虎左旗,118.269819,48.218241\n150727,新巴尔虎右旗,116.82369,48.672101\n150781,满洲里市,117.378529,49.597841\n150782,牙克石市,120.711775,49.285629\n150783,扎兰屯市,122.737467,48.013733\n150784,额尔古纳市,120.180506,50.243102\n150785,根河市,121.520388,50.780344\n150800,巴彦淖尔市,107.387657,40.743213\n150802,临河区,107.363918,40.751187\n150821,五原县,108.267561,41.088421\n150822,磴口县,107.008248,40.330523\n150823,乌拉特前旗,108.652114,40.737018\n150824,乌拉特中旗,108.513645,41.587732\n150825,乌拉特后旗,107.074621,41.084282\n150826,杭锦后旗,107.151245,40.88602\n150900,乌兰察布市,113.132584,40.994785\n150902,集宁区,113.116453,41.034134\n150921,卓资县,112.577528,40.894691\n150922,化德县,114.010437,41.90456\n150923,商都县,113.577816,41.562113\n150924,兴和县,113.834173,40.872301\n150925,凉城县,112.503971,40.531555\n150926,察哈尔右翼前旗,113.214733,40.785631\n150927,察哈尔右翼中旗,112.635577,41.277462\n150928,察哈尔右翼后旗,113.191035,41.436069\n150929,四子王旗,111.706617,41.533462\n150981,丰镇市,113.109892,40.436983\n152200,兴安盟,122.037657,46.082462\n152201,乌兰浩特市,122.093123,46.072731\n152202,阿尔山市,119.943575,47.17744\n152221,科尔沁右翼前旗,121.952621,46.079833\n152222,科尔沁右翼中旗,121.47653,45.060837\n152223,扎赉特旗,122.899656,46.723237\n152224,突泉县,121.593799,45.38193\n152500,锡林郭勒盟,116.048222,43.933454\n152501,二连浩特市,111.951002,43.6437\n152502,锡林浩特市,116.086029,43.933403\n152522,阿巴嘎旗,114.950248,44.022995\n152523,苏尼特左旗,113.667248,43.85988\n152524,苏尼特右旗,112.641783,42.742892\n152525,东乌珠穆沁旗,116.974494,45.498221\n152526,西乌珠穆沁旗,117.608911,44.587882\n152527,太仆寺旗,115.282986,41.877135\n152528,镶黄旗,113.847287,42.232371\n152529,正镶白旗,115.029848,42.28747\n152530,正蓝旗,115.99247,42.241638\n152531,多伦县,116.485555,42.203591\n152900,阿拉善盟,105.728957,38.851921\n152921,阿拉善左旗,105.666275,38.833389\n152922,阿拉善右旗,101.666917,39.216185\n152923,额济纳旗,101.055731,41.95455\n210000,辽宁省,123.431382,41.836175\n210100,沈阳市,123.465035,41.677284\n210102,和平区,123.420368,41.789833\n210103,沈河区,123.458691,41.796177\n210104,大东区,123.469948,41.805137\n210105,皇姑区,123.442378,41.824516\n210106,铁西区,123.333968,41.820807\n210111,苏家屯区,123.344062,41.664757\n210112,浑南区,123.449714,41.714914\n210113,沈北新区,123.583196,41.912487\n210114,于洪区,123.308119,41.793721\n210115,辽中区,122.765409,41.516826\n210123,康平县,123.343699,42.72793\n210124,法库县,123.440294,42.50108\n210181,新民市,122.836723,41.985186\n210200,大连市,121.614848,38.914086\n210202,中山区,121.644926,38.918574\n210203,西岗区,121.612324,38.914687\n210204,沙河口区,121.594297,38.904788\n210211,甘井子区,121.525466,38.953343\n210212,旅顺口区,121.261953,38.851705\n210213,金州区,121.782655,39.050001\n210214,普兰店区,121.938269,39.392095\n210224,长海县,122.588494,39.272728\n210281,瓦房店市,121.979543,39.626897\n210283,庄河市,122.967424,39.680843\n210300,鞍山市,122.994329,41.108647\n210302,铁东区,122.991052,41.089933\n210303,铁西区,122.969629,41.119884\n210304,立山区,123.029091,41.150401\n210311,千山区,122.944751,41.068901\n210321,台安县,122.436196,41.412767\n210323,岫岩满族自治县,123.280935,40.29088\n210381,海城市,122.685217,40.882377\n210400,抚顺市,123.957208,41.880872\n210402,新抚区,123.912872,41.862026\n210403,东洲区,124.038685,41.853191\n210404,望花区,123.784225,41.853641\n210411,顺城区,123.945075,41.883235\n210421,抚顺县,124.097978,41.922644\n210422,新宾满族自治县,125.039978,41.734256\n210423,清原满族自治县,124.924083,42.100538\n210500,本溪市,123.685142,41.486981\n210502,平山区,123.769088,41.299587\n210503,溪湖区,123.767646,41.329219\n210504,明山区,123.817214,41.308719\n210505,南芬区,123.744802,41.100445\n210521,本溪满族自治县,124.120635,41.302009\n210522,桓仁满族自治县,125.361007,41.267127\n210600,丹东市,124.35445,40.000787\n210602,元宝区,124.395661,40.136434\n210603,振兴区,124.383237,40.129944\n210604,振安区,124.470034,40.201553\n210624,宽甸满族自治县,124.783659,40.731316\n210681,东港市,124.152705,39.863008\n210682,凤城市,124.066919,40.452297\n210700,锦州市,121.126846,41.095685\n210702,古塔区,121.128279,41.117245\n210703,凌河区,121.150877,41.114989\n210711,太和区,121.103892,41.109147\n210726,黑山县,122.126292,41.653593\n210727,义县,121.23908,41.533086\n210781,凌海市,121.35549,41.160567\n210782,北镇市,121.777395,41.58844\n210800,营口市,122.219458,40.625364\n210802,站前区,122.259033,40.672563\n210803,西市区,122.206419,40.666213\n210804,鲅鱼圈区,122.121521,40.226661\n210811,老边区,122.380087,40.680191\n210881,盖州市,122.349012,40.40074\n210882,大石桥市,122.509006,40.644482\n210900,阜新市,121.670273,42.021602\n210902,海州区,121.657638,42.011162\n210903,新邱区,121.792535,42.087632\n210904,太平区,121.678604,42.010669\n210905,清河门区,121.416105,41.7831\n210911,细河区,121.68054,42.025494\n210921,阜新蒙古族自治县,121.757901,42.065175\n210922,彰武县,122.538793,42.386543\n211000,辽阳市,123.236974,41.267794\n211002,白塔区,123.174325,41.270347\n211003,文圣区,123.231408,41.283754\n211004,宏伟区,123.196672,41.217649\n211005,弓长岭区,123.419803,41.151847\n211011,太子河区,123.18144,41.295023\n211021,辽阳县,123.105694,41.205329\n211081,灯塔市,123.339312,41.426372\n211100,盘锦市,122.170584,40.719847\n211102,双台子区,122.039787,41.19965\n211103,兴隆台区,122.070769,41.119898\n211104,大洼区,122.082574,41.002279\n211122,盘山县,121.996411,41.242639\n211200,铁岭市,123.726035,42.223828\n211202,银州区,123.842305,42.286129\n211204,清河区,124.159191,42.546565\n211221,铁岭县,123.728933,42.223395\n211223,西丰县,124.727392,42.73803\n211224,昌图县,124.111099,42.785791\n211281,调兵山市,123.567117,42.467521\n211282,开原市,124.038268,42.546307\n211300,朝阳市,120.450879,41.573762\n211302,双塔区,120.453744,41.565627\n211303,龙城区,120.413376,41.576749\n211321,朝阳县,120.389754,41.497825\n211322,建平县,119.64328,41.403128\n211324,喀喇沁左翼蒙古族自治县,119.741223,41.12815\n211381,北票市,120.77073,41.800683\n211382,凌源市,119.401574,41.245445\n211400,葫芦岛市,120.836939,40.71104\n211402,连山区,120.869231,40.774461\n211403,龙港区,120.893786,40.735519\n211404,南票区,120.749727,41.107107\n211421,绥中县,120.344311,40.32558\n211422,建昌县,119.837124,40.824367\n211481,兴城市,120.756479,40.609731\n220000,吉林省,125.32568,43.897016\n220100,长春市,125.323513,43.817251\n220102,南关区,125.350173,43.863989\n220103,宽城区,125.326581,43.943612\n220104,朝阳区,125.288254,43.833762\n220105,二道区,125.374327,43.865577\n220106,绿园区,125.256135,43.880975\n220112,双阳区,125.664662,43.525311\n220113,九台区,125.839573,44.151742\n220122,农安县,125.184887,44.432763\n220182,榆树市,126.533187,44.840318\n220183,德惠市,125.728755,44.522056\n220184,公主岭市,,\n220200,吉林市,126.549572,43.837883\n220202,昌邑区,126.574709,43.881818\n220203,龙潭区,126.562197,43.910802\n220204,船营区,126.540966,43.833445\n220211,丰满区,126.562274,43.821601\n220221,永吉县,126.497741,43.672582\n220281,蛟河市,127.344229,43.724007\n220282,桦甸市,126.746309,42.972096\n220283,舒兰市,126.965607,44.406105\n220284,磐石市,126.060427,42.946285\n220300,四平市,124.350398,43.166419\n220302,铁西区,124.345722,43.146155\n220303,铁东区,124.409591,43.162105\n220322,梨树县,124.33539,43.30706\n220323,伊通满族自治县,125.305393,43.345754\n220382,双辽市,123.502723,43.518302\n220400,辽源市,125.14366,42.887766\n220402,龙山区,125.136627,42.90158\n220403,西安区,125.149281,42.927324\n220421,东丰县,125.531021,42.677371\n220422,东辽县,124.991424,42.92625\n220500,通化市,125.939697,41.728401\n220502,东昌区,125.927101,41.702859\n220503,二道江区,126.042678,41.774044\n220521,通化县,125.759259,41.679808\n220523,辉南县,126.046783,42.684921\n220524,柳河县,125.744735,42.284605\n220581,梅河口市,125.710859,42.539253\n220582,集安市,126.19403,41.125307\n220600,白山市,126.41473,41.943972\n220602,浑江区,126.416093,41.945409\n220605,江源区,126.591178,42.056747\n220621,抚松县,127.449763,42.221207\n220622,靖宇县,126.813583,42.388896\n220623,长白朝鲜族自治县,128.200789,41.420018\n220681,临江市,126.918087,41.811979\n220700,松原市,124.825042,45.141548\n220702,宁江区,124.86562,45.209915\n220721,前郭尔罗斯蒙古族自治县,124.823417,45.118061\n220722,长岭县,123.967483,44.275895\n220723,乾安县,124.041139,45.003773\n220781,扶余市,126.049803,44.9892\n220800,白城市,122.838714,45.619884\n220802,洮北区,122.851029,45.621716\n220821,镇赉县,123.199607,45.84835\n220822,通榆县,123.088238,44.81291\n220881,洮南市,122.798579,45.356807\n220882,大安市,124.292626,45.506996\n222400,延边朝鲜族自治州,129.471868,42.909408\n222401,延吉市,129.508804,42.89125\n222402,图们市,129.84371,42.968044\n222403,敦化市,128.232131,43.372642\n222404,珲春市,130.366036,42.862821\n222405,龙井市,129.427066,42.76631\n222406,和龙市,129.010106,42.546675\n222424,汪清县,129.771607,43.312522\n222426,安图县,128.899772,43.11195\n230000,黑龙江省,126.661665,45.742366\n230100,哈尔滨市,126.534967,45.803775\n230102,道里区,126.616973,45.75577\n230103,南岗区,126.668784,45.760174\n230104,道外区,126.64939,45.792057\n230108,平房区,126.637611,45.597911\n230109,松北区,126.516914,45.794504\n230110,香坊区,126.662593,45.707716\n230111,呼兰区,126.587905,45.889457\n230112,阿城区,126.958098,45.548669\n230113,双城区,126.312624,45.383218\n230123,依兰县,129.567877,46.325419\n230124,方正县,128.829536,45.851694\n230125,宾县,127.466634,45.745917\n230126,巴彦县,127.403781,46.086549\n230127,木兰县,128.043466,45.950582\n230128,通河县,128.746124,45.990205\n230129,延寿县,128.331643,45.451897\n230183,尚志市,128.009894,45.209586\n230184,五常市,127.167618,44.931991\n230200,齐齐哈尔市,123.918186,47.354348\n230202,龙沙区,123.957531,47.317308\n230203,建华区,123.955464,47.354364\n230204,铁锋区,123.978293,47.340517\n230205,昂昂溪区,123.8224,47.15516\n230206,富拉尔基区,123.629189,47.208843\n230207,碾子山区,122.887775,47.516872\n230208,梅里斯达斡尔族区,123.75291,47.309537\n230221,龙江县,123.205323,47.338665\n230223,依安县,125.306278,47.893548\n230224,泰来县,123.416631,46.393694\n230225,甘南县,123.507429,47.922405\n230227,富裕县,124.473793,47.774347\n230229,克山县,125.875705,48.037031\n230230,克东县,126.24872,48.04206\n230231,拜泉县,126.100213,47.595851\n230281,讷河市,124.88287,48.466592\n230300,鸡西市,130.969333,45.295075\n230302,鸡冠区,130.981185,45.304355\n230303,恒山区,130.904963,45.210668\n230304,滴道区,130.843613,45.348763\n230305,梨树区,130.69699,45.092046\n230306,城子河区,131.011304,45.33697\n230307,麻山区,130.478187,45.212088\n230321,鸡东县,131.124079,45.260412\n230381,虎林市,132.93721,45.762685\n230382,密山市,131.846635,45.529774\n230400,鹤岗市,130.297943,47.350189\n230402,向阳区,130.294235,47.342468\n230403,工农区,130.274684,47.31878\n230404,南山区,130.286788,47.315174\n230405,兴安区,130.239245,47.252849\n230406,东山区,130.317002,47.338537\n230407,兴山区,130.303481,47.357702\n230421,萝北县,130.85155,47.576444\n230422,绥滨县,131.852759,47.289115\n230500,双鸭山市,131.141195,46.676418\n230502,尖山区,131.158415,46.64635\n230503,岭东区,131.164723,46.592721\n230505,四方台区,131.337592,46.597264\n230506,宝山区,131.401589,46.577167\n230521,集贤县,131.141311,46.728412\n230522,友谊县,131.808063,46.767299\n230523,宝清县,132.196853,46.327457\n230524,饶河县,134.013872,46.798163\n230600,大庆市,125.103784,46.589309\n230602,萨尔图区,125.135591,46.629092\n230603,龙凤区,125.135326,46.562247\n230604,让胡路区,124.870596,46.652357\n230605,红岗区,124.891039,46.398418\n230606,大同区,124.812364,46.039827\n230621,肇州县,125.268643,45.699066\n230622,肇源县,125.078223,45.51932\n230623,林甸县,124.863603,47.171717\n230624,杜尔伯特蒙古族自治县,124.442572,46.862817\n230700,伊春市,128.841125,47.727535\n230717,伊美区,,\n230718,乌翠区,,\n230719,友好区,,\n230722,嘉荫县,130.403134,48.888972\n230723,汤旺县,,\n230724,丰林县,,\n230725,大箐山县,,\n230726,南岔县,,\n230751,金林区,,\n230781,铁力市,128.032424,46.986633\n230800,佳木斯市,130.318878,46.799777\n230803,向阳区,130.365346,46.80779\n230804,前进区,130.375062,46.814102\n230805,东风区,130.403664,46.822571\n230811,郊区,130.327194,46.810085\n230822,桦南县,130.553343,46.239184\n230826,桦川县,130.71908,47.023001\n230828,汤原县,129.905072,46.730706\n230881,同江市,132.510919,47.642707\n230882,富锦市,132.037686,47.250107\n230883,抚远市,134.307884,48.364687\n230900,七台河市,131.003082,45.771396\n230902,新兴区,130.932143,45.81593\n230903,桃山区,131.020202,45.765705\n230904,茄子河区,131.068075,45.785215\n230921,勃利县,130.59217,45.755063\n231000,牡丹江市,129.633168,44.551653\n231002,东安区,129.626641,44.58136\n231003,阳明区,129.635615,44.596104\n231004,爱民区,129.591537,44.596042\n231005,西安区,129.616058,44.577625\n231025,林口县,130.284033,45.278046\n231081,绥芬河市,131.152545,44.412308\n231083,海林市,129.380481,44.594213\n231084,宁安市,129.482851,44.34072\n231085,穆棱市,130.524436,44.918813\n231086,东宁市,131.122915,44.087585\n231100,黑河市,127.528293,50.245129\n231102,爱辉区,127.50045,50.252105\n231123,逊克县,128.478749,49.564252\n231124,孙吴县,127.336303,49.425647\n231181,北安市,126.490864,48.241365\n231182,五大连池市,126.205516,48.517257\n231183,嫩江市,,\n231200,绥化市,126.968887,46.653845\n231202,北林区,126.985504,46.6375\n231221,望奎县,126.486075,46.832719\n231222,兰西县,126.288117,46.25245\n231223,青冈县,126.099195,46.70391\n231224,庆安县,127.507824,46.880102\n231225,明水县,125.906301,47.173426\n231226,绥棱县,127.114832,47.236015\n231281,安达市,125.346156,46.419633\n231282,肇东市,125.961814,46.051126\n231283,海伦市,126.930106,47.45117\n232700,大兴安岭地区,124.711526,52.335262\n232701,漠河市,,\n232721,呼玛县,126.652396,51.726091\n232722,塔河县,124.709996,52.334456\n310000,上海市,121.473662,31.230372\n310101,黄浦区,121.484428,31.231739\n310104,徐汇区,121.436128,31.188464\n310105,长宁区,121.424622,31.220372\n310106,静安区,121.447453,31.227906\n310107,普陀区,121.395514,31.249603\n310109,虹口区,121.505133,31.2646\n310110,杨浦区,121.525727,31.259822\n310112,闵行区,121.380831,31.1129\n310113,宝山区,121.489612,31.405457\n310114,嘉定区,121.265374,31.375869\n310115,浦东新区,121.544379,31.221517\n310116,金山区,121.342455,30.741798\n310117,松江区,121.227747,31.032243\n310118,青浦区,121.124178,31.150681\n310120,奉贤区,121.474055,30.917766\n310151,崇明区,121.397421,31.623728\n320000,江苏省,118.762765,32.060875\n320100,南京市,118.796682,32.05957\n320102,玄武区,118.797757,32.048498\n320104,秦淮区,118.79476,32.039113\n320105,建邺区,118.731793,32.003731\n320106,鼓楼区,118.770182,32.066601\n320111,浦口区,118.628003,32.058903\n320113,栖霞区,118.909153,32.096388\n320114,雨花台区,118.779051,31.99126\n320115,江宁区,118.840015,31.952612\n320116,六合区,118.822132,32.323584\n320117,溧水区,119.028288,31.651099\n320118,高淳区,118.89222,31.327586\n320200,无锡市,120.31191,31.491169\n320205,锡山区,120.357858,31.589715\n320206,惠山区,120.298433,31.680335\n320211,滨湖区,120.283811,31.527276\n320213,梁溪区,120.303108,31.566155\n320214,新吴区,120.352782,31.550966\n320281,江阴市,120.286129,31.921345\n320282,宜兴市,119.823308,31.340637\n320300,徐州市,117.284124,34.205768\n320302,鼓楼区,117.185576,34.288646\n320303,云龙区,117.251076,34.253164\n320305,贾汪区,117.464958,34.436936\n320311,泉山区,117.194469,34.225522\n320312,铜山区,117.169461,34.180779\n320321,丰县,116.59539,34.693906\n320322,沛县,116.936353,34.760761\n320324,睢宁县,117.941563,33.912597\n320381,新沂市,118.354537,34.36958\n320382,邳州市,118.012531,34.338888\n320400,常州市,119.974061,31.811226\n320402,天宁区,119.999219,31.792787\n320404,钟楼区,119.902369,31.802089\n320411,新北区,119.971697,31.830427\n320412,武进区,119.942437,31.701187\n320413,金坛区,119.597811,31.723219\n320481,溧阳市,119.48421,31.416911\n320500,苏州市,120.585728,31.2974\n320505,虎丘区,120.434238,31.329601\n320506,吴中区,120.632308,31.263183\n320507,相城区,120.642626,31.369089\n320508,姑苏区,120.617369,31.33565\n320509,吴江区,120.645157,31.138677\n320581,常熟市,120.752481,31.654375\n320582,张家港市,120.555982,31.875571\n320583,昆山市,120.980736,31.385597\n320585,太仓市,121.13055,31.457735\n320600,南通市,120.894676,31.981143\n320612,通州区,121.073828,32.06568\n320613,崇川区,,\n320614,海门区,,\n320623,如东县,121.185201,32.331765\n320681,启东市,121.655432,31.793278\n320682,如皋市,120.573803,32.371562\n320685,海安市,,\n320700,连云港市,119.221611,34.596653\n320703,连云区,119.338788,34.760249\n320706,海州区,119.163509,34.572274\n320707,赣榆区,119.17333,34.841348\n320722,东海县,118.752842,34.542308\n320723,灌云县,119.239381,34.284381\n320724,灌南县,119.315651,34.087134\n320800,淮安市,119.113185,33.551052\n320803,淮安区,119.141099,33.502868\n320804,淮阴区,119.034725,33.631892\n320812,清江浦区,,\n320813,洪泽区,118.873241,33.294214\n320826,涟水县,119.260227,33.781331\n320830,盱眙县,118.54436,33.011971\n320831,金湖县,119.020584,33.025433\n320900,盐城市,120.163107,33.347708\n320902,亭湖区,120.197358,33.390536\n320903,盐都区,120.153712,33.338283\n320904,大丰区,120.50085,33.200333\n320921,响水县,119.578364,34.199479\n320922,滨海县,119.82083,33.990334\n320923,阜宁县,119.802527,33.759325\n320924,射阳县,120.229986,33.758361\n320925,建湖县,119.7886,33.439067\n320981,东台市,120.320328,32.868426\n321000,扬州市,119.412939,32.394209\n321002,广陵区,119.431849,32.39472\n321003,邗江区,119.397994,32.377655\n321012,江都区,119.569989,32.434672\n321023,宝应县,119.360729,33.240391\n321081,仪征市,119.184766,32.272258\n321084,高邮市,119.459161,32.781659\n321100,镇江市,119.425836,32.187849\n321102,京口区,119.47016,32.19828\n321111,润州区,119.411959,32.195264\n321112,丹徒区,119.433853,32.131962\n321181,丹阳市,119.606439,32.010214\n321182,扬中市,119.797634,32.23483\n321183,句容市,119.168695,31.944998\n321200,泰州市,119.922933,32.455536\n321202,海陵区,119.919424,32.491016\n321203,高港区,119.881717,32.318821\n321204,姜堰区,120.127934,32.509155\n321281,兴化市,119.852541,32.910459\n321282,靖江市,120.277138,31.982751\n321283,泰兴市,120.051743,32.171853\n321300,宿迁市,118.275198,33.963232\n321302,宿城区,118.242533,33.963029\n321311,宿豫区,118.330781,33.946822\n321322,沭阳县,118.804784,34.111022\n321323,泗阳县,118.703424,33.722478\n321324,泗洪县,118.223591,33.476051\n330000,浙江省,120.152585,30.266597\n330100,杭州市,120.209789,30.24692\n330102,上城区,120.169312,30.242404\n330105,拱墅区,120.141406,30.319037\n330106,西湖区,120.130194,30.259463\n330108,滨江区,120.211623,30.208847\n330109,萧山区,120.264253,30.183806\n330110,余杭区,120.299401,30.419045\n330111,富阳区,119.960076,30.048692\n330112,临安区,,\n330113,临平区,,\n330114,钱塘区,,\n330122,桐庐县,119.691467,29.79299\n330127,淳安县,119.042037,29.608886\n330182,建德市,119.281231,29.474759\n330200,宁波市,121.622485,29.859971\n330203,海曙区,121.550752,29.874903\n330205,江北区,121.555081,29.886781\n330206,北仑区,121.844172,29.899778\n330211,镇海区,121.596496,29.965203\n330212,鄞州区,121.546603,29.816511\n330213,奉化区,,\n330225,象山县,121.869339,29.476705\n330226,宁海县,121.429477,29.287939\n330281,余姚市,121.154629,30.037106\n330282,慈溪市,121.266561,30.170261\n330300,温州市,120.699361,27.993828\n330302,鹿城区,120.655271,28.015737\n330303,龙湾区,120.811213,27.932747\n330304,瓯海区,120.61491,27.966844\n330305,洞头区,121.157249,27.836154\n330324,永嘉县,120.692025,28.153607\n330326,平阳县,120.565793,27.661918\n330327,苍南县,120.427619,27.519773\n330328,文成县,120.091498,27.786996\n330329,泰顺县,119.717649,27.556884\n330381,瑞安市,120.655148,27.778657\n330382,乐清市,120.983906,28.113725\n330383,龙港市,,\n330400,嘉兴市,120.75547,30.746191\n330402,南湖区,120.783024,30.747842\n330411,秀洲区,120.710082,30.765188\n330421,嘉善县,120.926028,30.830864\n330424,海盐县,120.946263,30.526435\n330481,海宁市,120.680239,30.511539\n330482,平湖市,121.015142,30.677233\n330483,桐乡市,120.565098,30.630173\n330500,湖州市,120.086809,30.89441\n330502,吴兴区,120.185838,30.857151\n330503,南浔区,120.418513,30.849689\n330521,德清县,119.9774,30.54251\n330522,长兴县,119.910952,31.026665\n330523,安吉县,119.680353,30.638674\n330600,绍兴市,120.580364,30.030192\n330602,越城区,120.582633,29.988244\n330603,柯桥区,120.495085,30.081929\n330604,上虞区,120.868122,30.03312\n330624,新昌县,120.903866,29.499831\n330681,诸暨市,120.246863,29.708692\n330683,嵊州市,120.831025,29.56141\n330700,金华市,119.647229,29.079208\n330702,婺城区,119.571728,29.0872\n330703,金东区,119.69278,29.099723\n330723,武义县,119.816562,28.89267\n330726,浦江县,119.892222,29.452476\n330727,磐安县,120.450005,29.054548\n330781,兰溪市,119.460472,29.2084\n330782,义乌市,120.075106,29.306775\n330783,东阳市,120.241566,29.289648\n330784,永康市,120.047651,28.888555\n330800,衢州市,118.859457,28.970079\n330802,柯城区,118.871516,28.96862\n330803,衢江区,118.95946,28.97978\n330822,常山县,118.511235,28.901462\n330824,开化县,118.415495,29.137336\n330825,龙游县,119.172189,29.028439\n330881,江山市,118.626991,28.737331\n330900,舟山市,122.207106,29.985553\n330902,定海区,122.106773,30.019858\n330903,普陀区,122.323867,29.97176\n330921,岱山县,122.226237,30.264139\n330922,嵊泗县,122.451382,30.725686\n331000,台州市,121.42076,28.65638\n331002,椒江区,121.442978,28.672981\n331003,黄岩区,121.261972,28.650083\n331004,路桥区,121.365123,28.582654\n331022,三门县,121.395711,29.104789\n331023,天台县,121.006595,29.144064\n331024,仙居县,120.728801,28.846966\n331081,温岭市,121.385604,28.372506\n331082,临海市,121.144556,28.858881\n331083,玉环市,,\n331100,丽水市,119.922796,28.46763\n331102,莲都区,119.912626,28.445928\n331121,青田县,120.289478,28.139837\n331122,缙云县,120.091572,28.659283\n331123,遂昌县,119.276103,28.592148\n331124,松阳县,119.481511,28.448803\n331125,云和县,119.573397,28.11579\n331126,庆元县,119.06259,27.61922\n331127,景宁畲族自治县,119.635739,27.9733\n331181,龙泉市,119.141473,28.074649\n340000,安徽省,117.329949,31.733806\n340100,合肥市,117.227219,31.820591\n340102,瑶海区,117.309546,31.857917\n340103,庐阳区,117.264786,31.878589\n340104,蜀山区,117.260521,31.85124\n340111,包河区,117.309519,31.793859\n340121,长丰县,117.167564,32.478018\n340122,肥东县,117.469382,31.88794\n340123,肥西县,117.157981,31.706809\n340124,庐江县,117.2882,31.256524\n340181,巢湖市,117.890354,31.624522\n340200,芜湖市,118.432941,31.352859\n340202,镜湖区,118.385009,31.340728\n340207,鸠江区,118.391734,31.369373\n340209,弋江区,,\n340210,湾沚区,,\n340212,繁昌区,,\n340223,南陵县,118.334359,30.914922\n340281,无为市,,\n340300,蚌埠市,117.388512,32.91663\n340302,龙子湖区,117.379778,32.950611\n340303,蚌山区,117.373595,32.917048\n340304,禹会区,117.342155,32.929799\n340311,淮上区,117.35933,32.965435\n340321,怀远县,117.205237,32.970031\n340322,五河县,117.879486,33.127823\n340323,固镇县,117.316913,33.31688\n340400,淮南市,117.018399,32.587117\n340402,大通区,117.053314,32.631519\n340403,田家庵区,117.017349,32.647277\n340404,谢家集区,116.859188,32.600037\n340405,八公山区,116.83349,32.631379\n340406,潘集区,116.834715,32.77208\n340421,凤台县,116.71105,32.709444\n340422,寿县,116.798232,32.545109\n340500,马鞍山市,118.507011,31.67044\n340503,花山区,118.492565,31.71971\n340504,雨山区,118.498578,31.682132\n340506,博望区,118.844538,31.558471\n340521,当涂县,118.497972,31.571213\n340522,含山县,118.101421,31.735598\n340523,和县,118.353667,31.742293\n340600,淮北市,116.798265,33.955844\n340602,杜集区,116.828133,33.991451\n340603,相山区,116.794344,33.959892\n340604,烈山区,116.813042,33.895139\n340621,濉溪县,116.766298,33.915477\n340700,铜陵市,117.81154,30.945515\n340705,铜官区,117.85616,30.936272\n340706,义安区,117.791544,30.952823\n340711,郊区,117.768026,30.821069\n340722,枞阳县,117.250594,30.706018\n340800,安庆市,117.115101,30.531919\n340802,迎江区,117.09115,30.511548\n340803,大观区,117.013469,30.553697\n340811,宜秀区,116.987542,30.613332\n340822,怀宁县,116.829475,30.733824\n340825,太湖县,116.308795,30.45422\n340826,宿松县,116.129105,30.153746\n340827,望江县,116.706498,30.128002\n340828,岳西县,116.359692,30.849762\n340881,桐城市,116.936748,31.035848\n340882,潜山市,,\n341000,黄山市,118.338272,29.715185\n341002,屯溪区,118.315329,29.696108\n341003,黄山区,118.141567,30.272942\n341004,徽州区,118.336743,29.827271\n341021,歙县,118.415345,29.861379\n341022,休宁县,118.193618,29.784124\n341023,黟县,117.938373,29.924805\n341024,祁门县,117.717396,29.854055\n341100,滁州市,118.327944,32.255636\n341102,琅琊区,118.305961,32.294631\n341103,南谯区,118.41697,32.200197\n341122,来安县,118.435718,32.452199\n341124,全椒县,118.274149,32.08593\n341125,定远县,117.698562,32.530981\n341126,凤阳县,117.531622,32.874735\n341181,天长市,119.004816,32.667571\n341182,明光市,118.018193,32.78196\n341200,阜阳市,115.814504,32.890479\n341202,颍州区,115.806942,32.883468\n341203,颍东区,115.856762,32.912477\n341204,颍泉区,115.80835,32.925211\n341221,临泉县,115.263115,33.039715\n341222,太和县,115.621941,33.160327\n341225,阜南县,115.595643,32.658297\n341226,颍上县,116.256772,32.653211\n341282,界首市,115.374821,33.258244\n341300,宿州市,116.964195,33.647309\n341302,埇桥区,116.977203,33.64059\n341321,砀山县,116.367095,34.442561\n341322,萧县,116.947349,34.188732\n341323,灵璧县,117.549395,33.554604\n341324,泗县,117.910629,33.482982\n341500,六安市,116.520139,31.735456\n341502,金安区,116.539173,31.750119\n341503,裕安区,116.479829,31.738183\n341504,叶集区,115.925271,31.863693\n341522,霍邱县,116.277911,32.353038\n341523,舒城县,116.948736,31.462234\n341524,金寨县,115.934366,31.72717\n341525,霍山县,116.351892,31.410561\n341600,亳州市,115.77867,33.844592\n341602,谯城区,115.779025,33.876235\n341621,涡阳县,116.215665,33.492921\n341622,蒙城县,116.564247,33.26583\n341623,利辛县,116.208564,33.144515\n341700,池州市,117.491592,30.664779\n341702,贵池区,117.567264,30.687219\n341721,东至县,117.027618,30.111163\n341722,石台县,117.486306,30.210313\n341723,青阳县,117.84743,30.63923\n341800,宣城市,118.75868,30.940195\n341802,宣州区,118.785561,30.944076\n341821,郎溪县,119.179656,31.126412\n341823,泾县,118.419859,30.688634\n341824,绩溪县,118.578519,30.067533\n341825,旌德县,118.549861,30.298142\n341881,宁国市,118.983171,30.633882\n341882,广德市,,\n350000,福建省,119.295143,26.100779\n350100,福州市,119.296389,26.074268\n350102,鼓楼区,119.303917,26.081983\n350103,台江区,119.314041,26.052843\n350104,仓山区,119.273545,26.046743\n350105,马尾区,119.455588,25.9895\n350111,晋安区,119.328521,26.082107\n350112,长乐区,,\n350121,闽侯县,119.131724,26.150047\n350122,连江县,119.539704,26.197364\n350123,罗源县,119.549776,26.489558\n350124,闽清县,118.863361,26.221197\n350125,永泰县,118.932592,25.866694\n350128,平潭县,119.790168,25.49872\n350181,福清市,119.384201,25.72071\n350200,厦门市,118.089204,24.479664\n350203,思明区,118.082649,24.445484\n350205,海沧区,118.032984,24.484685\n350206,湖里区,118.146768,24.512904\n350211,集美区,118.097337,24.575969\n350212,同安区,118.152041,24.723234\n350213,翔安区,118.248034,24.618543\n350300,莆田市,119.007777,25.454084\n350302,城厢区,118.993884,25.419319\n350303,涵江区,119.116289,25.45872\n350304,荔城区,119.015061,25.431941\n350305,秀屿区,119.105494,25.31836\n350322,仙游县,118.691637,25.362093\n350400,三明市,117.638678,26.263406\n350404,三元区,,\n350405,沙县区,,\n350421,明溪县,117.202226,26.355856\n350423,清流县,116.816909,26.177796\n350424,宁化县,116.654365,26.261754\n350425,大田县,117.847115,25.692699\n350426,尤溪县,118.190467,26.170171\n350428,将乐县,117.471372,26.728952\n350429,泰宁县,117.17574,26.900259\n350430,建宁县,116.848443,26.833588\n350481,永安市,117.365052,25.941937\n350500,泉州市,118.675676,24.874132\n350502,鲤城区,118.587097,24.907424\n350503,丰泽区,118.613172,24.891173\n350504,洛江区,118.671193,24.939796\n350505,泉港区,118.916309,25.119815\n350521,惠安县,118.796607,25.030801\n350524,安溪县,118.186288,25.055954\n350525,永春县,118.294048,25.321565\n350526,德化县,118.241094,25.491493\n350527,金门县,118.323221,24.436417\n350581,石狮市,118.648066,24.732204\n350582,晋江市,118.551682,24.781636\n350583,南安市,118.386279,24.960385\n350600,漳州市,117.647093,24.513025\n350602,芗城区,117.653968,24.510787\n350603,龙文区,117.709754,24.503113\n350604,龙海区,,\n350605,长泰区,,\n350622,云霄县,117.339573,23.957936\n350623,漳浦县,117.613808,24.117102\n350624,诏安县,117.175184,23.711579\n350626,东山县,117.430061,23.701262\n350627,南靖县,117.35732,24.514654\n350628,平和县,117.315017,24.363508\n350629,华安县,117.534103,25.004425\n350700,南平市,118.17771,26.641774\n350702,延平区,118.182036,26.637438\n350703,建阳区,118.120464,27.331876\n350721,顺昌县,117.810357,26.793288\n350722,浦城县,118.541256,27.917263\n350723,光泽县,117.334106,27.540987\n350724,松溪县,118.785468,27.526232\n350725,政和县,118.857642,27.366104\n350781,邵武市,117.492533,27.340326\n350782,武夷山市,118.035309,27.756647\n350783,建瓯市,118.304966,27.022774\n350800,龙岩市,117.017295,25.075119\n350802,新罗区,117.037155,25.098312\n350803,永定区,116.732091,24.723961\n350821,长汀县,116.357581,25.833531\n350823,上杭县,116.420098,25.049518\n350824,武平县,116.100414,25.095386\n350825,连城县,116.754472,25.710538\n350881,漳平市,117.419998,25.290184\n350900,宁德市,119.547932,26.665617\n350902,蕉城区,119.526299,26.66061\n350921,霞浦县,120.005146,26.885703\n350922,古田县,118.746284,26.577837\n350923,屏南县,118.985895,26.908276\n350924,寿宁县,119.514986,27.454479\n350925,周宁县,119.339025,27.104591\n350926,柘荣县,119.900609,27.233933\n350981,福安市,119.64785,27.08834\n350982,福鼎市,120.216977,27.324479\n360000,江西省,115.81635,28.63666\n360100,南昌市,115.858198,28.682892\n360102,东湖区,115.903526,28.698731\n360103,西湖区,115.877233,28.657595\n360104,青云谱区,115.925749,28.621169\n360111,青山湖区,115.962144,28.682984\n360112,新建区,115.815277,28.692864\n360113,红谷滩区,,\n360121,南昌县,115.933742,28.558296\n360123,安义县,115.548658,28.846\n360124,进贤县,116.241288,28.377343\n360200,景德镇市,117.178222,29.268945\n360202,昌江区,117.18363,29.273565\n360203,珠山区,117.202919,29.299938\n360222,浮梁县,117.215066,29.352253\n360281,乐平市,117.151796,28.97844\n360300,萍乡市,113.887083,27.658373\n360302,安源区,113.870704,27.61511\n360313,湘东区,113.733047,27.640075\n360321,莲花县,113.961488,27.127664\n360322,上栗县,113.795311,27.880301\n360323,芦溪县,114.029827,27.630806\n360400,九江市,115.952914,29.662117\n360402,濂溪区,115.992842,29.668064\n360403,浔阳区,115.990301,29.727593\n360404,柴桑区,,\n360423,武宁县,115.092757,29.246591\n360424,修水县,114.546836,29.025726\n360425,永修县,115.831956,29.011871\n360426,德安县,115.767447,29.298696\n360428,都昌县,116.203979,29.273239\n360429,湖口县,116.251947,29.731101\n360430,彭泽县,116.56438,29.876991\n360481,瑞昌市,115.681335,29.675834\n360482,共青城市,115.808844,29.248316\n360483,庐山市,116.04506,29.448128\n360500,新余市,114.917346,27.817808\n360502,渝水区,114.944549,27.800148\n360521,分宜县,114.692049,27.814757\n360600,鹰潭市,117.042173,28.272537\n360602,月湖区,117.102475,28.267018\n360603,余江区,,\n360681,贵溪市,117.245497,28.292519\n360700,赣州市,114.933546,25.830694\n360702,章贡区,114.921171,25.817816\n360703,南康区,114.765412,25.66145\n360704,赣县区,,\n360722,信丰县,114.922922,25.386379\n360723,大余县,114.362112,25.401313\n360724,上犹县,114.551138,25.785172\n360725,崇义县,114.308267,25.681784\n360726,安远县,115.393922,25.136927\n360728,定南县,115.027845,24.78441\n360729,全南县,114.530125,24.742403\n360730,宁都县,116.009472,26.470116\n360731,于都县,115.415508,25.952068\n360732,兴国县,115.363189,26.337937\n360733,会昌县,115.786056,25.600272\n360734,寻乌县,115.637933,24.969167\n360735,石城县,116.346995,26.314775\n360781,瑞金市,116.027134,25.885555\n360783,龙南市,,\n360800,吉安市,114.966567,27.090763\n360802,吉州区,114.994763,27.143801\n360803,青原区,115.014811,27.081977\n360821,吉安县,114.907875,27.039787\n360822,吉水县,115.135507,27.229632\n360823,峡江县,115.316566,27.582901\n360824,新干县,115.387052,27.740191\n360825,永丰县,115.421344,27.316939\n360826,泰和县,114.92299,26.801628\n360827,遂川县,114.520537,26.313737\n360828,万安县,114.759364,26.456553\n360829,安福县,114.619893,27.392873\n360830,永新县,114.243072,26.944962\n360881,井冈山市,114.289228,26.748081\n360900,宜春市,114.416785,27.815743\n360902,袁州区,114.427858,27.797091\n360921,奉新县,115.400491,28.688423\n360922,万载县,114.444854,28.105689\n360923,上高县,114.947683,28.238061\n360924,宜丰县,114.802852,28.394565\n360925,靖安县,115.362628,28.861478\n360926,铜鼓县,114.371172,28.520769\n360981,丰城市,115.771093,28.159141\n360982,樟树市,115.546152,28.055853\n360983,高安市,115.360619,28.441152\n361000,抚州市,116.358181,27.949217\n361002,临川区,116.312166,27.934572\n361003,东乡区,,\n361021,南城县,116.63704,27.569678\n361022,黎川县,116.907681,27.282333\n361023,南丰县,116.525725,27.218444\n361024,崇仁县,116.07626,27.754466\n361025,乐安县,115.83048,27.428765\n361026,宜黄县,116.236201,27.554886\n361027,金溪县,116.755058,27.918959\n361028,资溪县,117.060263,27.706101\n361030,广昌县,116.335686,26.843684\n361100,上饶市,117.943433,28.454863\n361102,信州区,117.966268,28.431006\n361103,广丰区,118.19124,28.436285\n361104,广信区,,\n361123,玉山县,118.244769,28.682309\n361124,铅山县,117.709659,28.315664\n361125,横峰县,117.596452,28.407117\n361126,弋阳县,117.449588,28.378044\n361127,余干县,116.695646,28.702302\n361128,鄱阳县,116.70359,29.004847\n361129,万年县,117.058445,28.694582\n361130,婺源县,117.861797,29.248085\n361181,德兴市,117.578713,28.946464\n370000,山东省,117.019915,36.671156\n370100,济南市,117.120098,36.6512\n370102,历下区,117.076441,36.666465\n370103,市中区,116.997845,36.651335\n370104,槐荫区,116.901224,36.651441\n370105,天桥区,116.987153,36.678589\n370112,历城区,117.06523,36.680259\n370113,长清区,116.751843,36.55371\n370114,章丘区,,\n370115,济阳区,,\n370116,莱芜区,,\n370117,钢城区,,\n370124,平阴县,116.456006,36.289251\n370126,商河县,117.157232,37.309041\n370200,青岛市,120.382621,36.067131\n370202,市南区,120.412392,36.075651\n370203,市北区,120.374701,36.0876\n370211,黄岛区,120.198055,35.960933\n370212,崂山区,120.468956,36.107538\n370213,李沧区,120.432922,36.145519\n370214,城阳区,120.396256,36.307559\n370215,即墨区,,\n370281,胶州市,120.033382,36.26468\n370283,平度市,119.98842,36.776357\n370285,莱西市,120.51769,36.889084\n370300,淄博市,118.055019,36.813546\n370302,淄川区,117.966723,36.643452\n370303,张店区,118.017938,36.806669\n370304,博山区,117.861851,36.494701\n370305,临淄区,118.309118,36.826981\n370306,周村区,117.869886,36.803072\n370321,桓台县,118.097922,36.959804\n370322,高青县,117.826924,37.170979\n370323,沂源县,118.170855,36.185038\n370400,枣庄市,117.323725,34.810488\n370402,市中区,117.556139,34.863554\n370403,薛城区,117.263164,34.795062\n370404,峄城区,117.590816,34.773263\n370405,台儿庄区,117.734414,34.56244\n370406,山亭区,117.461517,35.099528\n370481,滕州市,117.165824,35.114155\n370500,东营市,118.674614,37.433963\n370502,东营区,118.582184,37.448964\n370503,河口区,118.525543,37.886162\n370505,垦利区,118.575228,37.573054\n370522,利津县,118.255287,37.490328\n370523,广饶县,118.407107,37.053555\n370600,烟台市,121.447852,37.464539\n370602,芝罘区,121.400445,37.541475\n370611,福山区,121.267741,37.498246\n370612,牟平区,121.600455,37.387061\n370613,莱山区,121.445301,37.511291\n370614,蓬莱区,,\n370681,龙口市,120.477813,37.646107\n370682,莱阳市,120.711672,36.978941\n370683,莱州市,119.942274,37.177129\n370685,招远市,120.434071,37.355469\n370686,栖霞市,120.849675,37.335123\n370687,海阳市,121.173793,36.688\n370700,潍坊市,119.161748,36.706962\n370702,潍城区,119.024835,36.7281\n370703,寒亭区,119.211157,36.755623\n370704,坊子区,119.166485,36.654448\n370705,奎文区,119.132482,36.70759\n370724,临朐县,118.542982,36.512506\n370725,昌乐县,118.829992,36.706964\n370781,青州市,118.479654,36.684789\n370782,诸城市,119.410103,35.995654\n370783,寿光市,118.790739,36.85576\n370784,安丘市,119.218978,36.478493\n370785,高密市,119.755597,36.382594\n370786,昌邑市,119.403069,36.843319\n370800,济宁市,116.587282,35.414982\n370811,任城区,116.606103,35.444028\n370812,兖州区,116.783833,35.553144\n370826,微山县,117.128827,34.806554\n370827,鱼台县,116.650608,35.012749\n370828,金乡县,116.311532,35.066619\n370829,嘉祥县,116.342449,35.408824\n370830,汶上县,116.49708,35.712298\n370831,泗水县,117.251195,35.664323\n370832,梁山县,116.096044,35.802306\n370881,曲阜市,116.986526,35.581108\n370883,邹城市,117.007453,35.40268\n370900,泰安市,117.087614,36.200252\n370902,泰山区,117.135354,36.192083\n370911,岱岳区,117.041581,36.187989\n370921,宁阳县,116.805796,35.758786\n370923,东平县,116.470304,35.937102\n370982,新泰市,117.767952,35.909032\n370983,肥城市,116.768358,36.182571\n371000,威海市,122.120282,37.513412\n371002,环翠区,122.123443,37.50199\n371003,文登区,122.05767,37.193735\n371082,荣成市,122.486657,37.16516\n371083,乳山市,121.539764,36.919816\n371100,日照市,119.526925,35.416734\n371102,东港区,119.462267,35.42548\n371103,岚山区,119.318928,35.121884\n371121,五莲县,119.213619,35.760228\n371122,莒县,118.837063,35.579868\n371300,临沂市,118.356414,35.104673\n371302,兰山区,118.347842,35.051804\n371311,罗庄区,118.284786,34.996741\n371312,河东区,118.402893,35.089916\n371321,沂南县,118.465221,35.550217\n371322,郯城县,118.367215,34.613586\n371323,沂水县,118.627917,35.79045\n371324,兰陵县,118.07065,34.857149\n371325,费县,117.977325,35.26596\n371326,平邑县,117.640352,35.505943\n371327,莒南县,118.835163,35.174846\n371328,蒙阴县,117.953621,35.719396\n371329,临沭县,118.650781,34.919851\n371400,德州市,116.359381,37.436657\n371402,德城区,116.29947,37.450804\n371403,陵城区,116.576092,37.335794\n371422,宁津县,116.800306,37.652189\n371423,庆云县,117.385256,37.775349\n371424,临邑县,116.866799,37.189797\n371425,齐河县,116.762893,36.784158\n371426,平原县,116.434032,37.165323\n371427,夏津县,116.001726,36.948371\n371428,武城县,116.069302,37.213311\n371481,乐陵市,117.231934,37.729907\n371482,禹城市,116.638327,36.933812\n371500,聊城市,115.985389,36.456684\n371502,东昌府区,115.988349,36.434669\n371503,茌平区,,\n371521,阳谷县,115.79182,36.114392\n371522,莘县,115.671191,36.233598\n371524,东阿县,116.247579,36.334917\n371525,冠县,115.442739,36.484009\n371526,高唐县,116.23016,36.846762\n371581,临清市,115.704881,36.838277\n371600,滨州市,117.970699,37.38198\n371602,滨城区,118.019326,37.430724\n371603,沾化区,118.098902,37.69926\n371621,惠民县,117.509921,37.489877\n371622,阳信县,117.603339,37.632433\n371623,无棣县,117.625696,37.77026\n371625,博兴县,118.110709,37.15457\n371681,邹平市,,\n371700,菏泽市,115.480656,35.23375\n371702,牡丹区,115.417826,35.252512\n371703,定陶区,115.57302,35.070995\n371721,曹县,115.542328,34.825508\n371722,单县,116.107428,34.778808\n371723,成武县,115.889764,34.952459\n371724,巨野县,116.062394,35.388925\n371725,郓城县,115.9389,35.575135\n371726,鄄城县,115.510192,35.563408\n371728,东明县,115.107404,35.276162\n410000,河南省,113.753394,34.765869\n410100,郑州市,113.625328,34.746611\n410102,中原区,113.613337,34.748256\n410103,二七区,113.640211,34.724114\n410104,管城回族区,113.6775,34.75429\n410105,金水区,113.660617,34.800004\n410106,上街区,113.30893,34.802752\n410108,惠济区,113.6169,34.867457\n410122,中牟县,113.976253,34.718936\n410181,巩义市,113.022406,34.7481\n410182,荥阳市,113.38324,34.786948\n410183,新密市,113.391087,34.539376\n410184,新郑市,113.740662,34.395949\n410185,登封市,113.050581,34.454443\n410200,开封市,114.307677,34.797966\n410202,龙亭区,114.356076,34.815565\n410203,顺河回族区,114.364875,34.800458\n410204,鼓楼区,114.348306,34.78856\n410205,禹王台区,114.34817,34.777104\n410212,祥符区,114.441285,34.756916\n410221,杞县,114.783139,34.549174\n410222,通许县,114.467467,34.480433\n410223,尉氏县,114.193081,34.411494\n410225,兰考县,114.821348,34.822211\n410300,洛阳市,112.453926,34.620202\n410302,老城区,112.469766,34.6842\n410303,西工区,112.427914,34.660378\n410304,瀍河回族区,112.500131,34.679773\n410305,涧西区,112.395756,34.658033\n410307,偃师区,,\n410308,孟津区,,\n410311,洛龙区,112.463833,34.619711\n410323,新安县,112.13244,34.728284\n410324,栾川县,111.615768,33.785698\n410325,嵩县,112.085634,34.134516\n410326,汝阳县,112.473139,34.153939\n410327,宜阳县,112.179238,34.514644\n410328,洛宁县,111.653111,34.389197\n410329,伊川县,112.425676,34.421323\n410400,平顶山市,113.192661,33.766169\n410402,新华区,113.293977,33.737251\n410403,卫东区,113.335192,33.734706\n410404,石龙区,112.898818,33.898713\n410411,湛河区,113.320873,33.725681\n410421,宝丰县,113.054801,33.868434\n410422,叶县,113.357239,33.626731\n410423,鲁山县,112.908202,33.738293\n410425,郏县,113.212609,33.971787\n410481,舞钢市,113.516343,33.314033\n410482,汝州市,112.844517,34.167029\n410500,安阳市,114.392392,36.097577\n410502,文峰区,114.357082,36.090468\n410503,北关区,114.355742,36.10766\n410505,殷都区,114.303553,36.10989\n410506,龙安区,114.301331,36.076225\n410522,安阳县,114.130207,36.130584\n410523,汤阴县,114.357763,35.924514\n410526,滑县,114.519311,35.575417\n410527,内黄县,114.901452,35.971704\n410581,林州市,113.820129,36.083046\n410600,鹤壁市,114.297309,35.748325\n410602,鹤山区,114.163258,35.954611\n410603,山城区,114.184318,35.898033\n410611,淇滨区,114.298789,35.741592\n410621,浚县,114.55091,35.67636\n410622,淇县,114.208828,35.622507\n410700,新乡市,113.926763,35.303704\n410702,红旗区,113.875245,35.30385\n410703,卫滨区,113.865663,35.301992\n410704,凤泉区,113.915184,35.383978\n410711,牧野区,113.908772,35.315039\n410721,新乡县,113.805205,35.190836\n410724,获嘉县,113.657433,35.259808\n410725,原阳县,113.940046,35.065587\n410726,延津县,114.20509,35.141889\n410727,封丘县,114.418882,35.041198\n410781,卫辉市,114.064907,35.398494\n410782,辉县市,113.805468,35.462312\n410783,长垣市,,\n410800,焦作市,113.241823,35.215893\n410802,解放区,113.230816,35.240282\n410803,中站区,113.182946,35.236819\n410804,马村区,113.322332,35.256108\n410811,山阳区,113.254881,35.214507\n410821,修武县,113.447755,35.223514\n410822,博爱县,113.064379,35.171045\n410823,武陟县,113.401679,35.099378\n410825,温县,113.08053,34.940189\n410882,沁阳市,112.950716,35.087539\n410883,孟州市,112.791401,34.907315\n410900,濮阳市,115.029216,35.761829\n410902,华龙区,115.074151,35.777346\n410922,清丰县,115.104389,35.88518\n410923,南乐县,115.204675,36.069476\n410926,范县,115.504201,35.851906\n410927,台前县,115.871906,35.96939\n410928,濮阳县,115.029078,35.712193\n411000,许昌市,113.852454,34.035771\n411002,魏都区,113.822647,34.025341\n411003,建安区,,\n411024,鄢陵县,114.177399,34.102332\n411025,襄城县,113.505874,33.851459\n411081,禹州市,113.488478,34.140701\n411082,长葛市,113.813714,34.19592\n411100,漯河市,114.016536,33.580873\n411102,源汇区,114.017948,33.565441\n411103,郾城区,114.006943,33.587409\n411104,召陵区,114.093902,33.586565\n411121,舞阳县,113.609286,33.437876\n411122,临颍县,113.931261,33.828042\n411200,三门峡市,111.200367,34.772792\n411202,湖滨区,111.188397,34.770886\n411203,陕州区,111.103563,34.720547\n411221,渑池县,111.761797,34.767951\n411224,卢氏县,111.047858,34.054324\n411281,义马市,111.87448,34.7474\n411282,灵宝市,110.89422,34.516828\n411300,南阳市,112.528308,32.990664\n411302,宛城区,112.539558,33.003784\n411303,卧龙区,112.528789,32.989877\n411321,南召县,112.429133,33.489877\n411322,方城县,113.012494,33.254391\n411323,西峡县,111.47353,33.307294\n411324,镇平县,112.234697,33.03411\n411325,内乡县,111.849392,33.044864\n411326,淅川县,111.490964,33.13782\n411327,社旗县,112.948245,33.056109\n411328,唐河县,112.807636,32.681335\n411329,新野县,112.360026,32.520805\n411330,桐柏县,113.428287,32.380073\n411381,邓州市,112.087493,32.68758\n411400,商丘市,115.656339,34.414961\n411402,梁园区,115.613965,34.443893\n411403,睢阳区,115.653301,34.388389\n411421,民权县,115.173971,34.648191\n411422,睢县,115.071879,34.445655\n411423,宁陵县,115.313743,34.460399\n411424,柘城县,115.305708,34.091082\n411425,虞城县,115.828319,34.400835\n411426,夏邑县,116.131447,34.237553\n411481,永城市,116.4495,33.929291\n411500,信阳市,114.091193,32.147679\n411502,浉河区,114.058713,32.116803\n411503,平桥区,114.125656,32.101031\n411521,罗山县,114.512872,32.203883\n411522,光山县,114.919152,32.010002\n411523,新县,114.879239,31.643918\n411524,商城县,115.406862,31.798377\n411525,固始县,115.654481,32.168137\n411526,潢川县,115.051908,32.131522\n411527,淮滨县,115.419537,32.473258\n411528,息县,114.740456,32.342792\n411600,周口市,114.69695,33.626149\n411602,川汇区,114.650628,33.647598\n411603,淮阳区,,\n411621,扶沟县,114.394821,34.059968\n411622,西华县,114.529756,33.767407\n411623,商水县,114.611651,33.542138\n411624,沈丘县,115.098583,33.409369\n411625,郸城县,115.177188,33.644743\n411627,太康县,114.837888,34.064463\n411628,鹿邑县,115.484454,33.86\n411681,项城市,114.875333,33.465838\n411700,驻马店市,114.022247,33.012885\n411702,驿城区,113.993914,32.973054\n411721,西平县,114.021538,33.387684\n411722,上蔡县,114.264381,33.262439\n411723,平舆县,114.619159,32.96271\n411724,正阳县,114.392773,32.605697\n411725,确山县,114.026429,32.802064\n411726,泌阳县,113.327144,32.723975\n411727,汝南县,114.362379,33.006729\n411728,遂平县,114.013182,33.145649\n411729,新蔡县,114.96547,32.744896\n419001,济源市,112.602256,35.067199\n420000,湖北省,114.341745,30.546557\n420100,武汉市,114.305469,30.593175\n420102,江岸区,114.30911,30.600052\n420103,江汉区,114.270867,30.601475\n420104,硚口区,114.21492,30.582202\n420105,汉阳区,114.21861,30.553983\n420106,武昌区,114.31665,30.554408\n420107,青山区,114.384968,30.640191\n420111,洪山区,114.343796,30.500247\n420112,东西湖区,114.137116,30.619917\n420113,汉南区,114.084597,30.308829\n420114,蔡甸区,114.087285,30.536454\n420115,江夏区,114.319097,30.376308\n420116,黄陂区,114.375725,30.882174\n420117,新洲区,114.801096,30.841425\n420200,黄石市,115.038962,30.201038\n420202,黄石港区,115.065849,30.222938\n420203,西塞山区,115.109955,30.204924\n420204,下陆区,114.961327,30.173912\n420205,铁山区,114.891605,30.203118\n420222,阳新县,115.215227,29.830257\n420281,大冶市,114.980424,30.096147\n420300,十堰市,110.799291,32.629462\n420302,茅箭区,110.813719,32.591904\n420303,张湾区,110.769132,32.652297\n420304,郧阳区,110.81205,32.834775\n420322,郧西县,110.425983,32.993182\n420323,竹山县,110.228747,32.224808\n420324,竹溪县,109.715304,32.318255\n420325,房县,110.733181,32.050378\n420381,丹江口市,111.513127,32.540157\n420500,宜昌市,111.286445,30.691865\n420502,西陵区,111.285646,30.710781\n420503,伍家岗区,111.361037,30.644334\n420504,点军区,111.268119,30.693247\n420505,猇亭区,111.43462,30.530903\n420506,夷陵区,111.32638,30.770006\n420525,远安县,111.640508,31.060869\n420526,兴山县,110.746804,31.348196\n420527,秭归县,110.977711,30.825897\n420528,长阳土家族自治县,111.207242,30.472763\n420529,五峰土家族自治县,111.07374,30.156741\n420581,宜都市,111.450096,30.378299\n420582,当阳市,111.788312,30.821266\n420583,枝江市,111.76053,30.42594\n420600,襄阳市,112.122426,32.009016\n420602,襄城区,112.134052,32.010366\n420606,樊城区,112.135684,32.044832\n420607,襄州区,112.211982,32.087127\n420624,南漳县,111.838905,31.774636\n420625,谷城县,111.652982,32.263849\n420626,保康县,111.261308,31.87831\n420682,老河口市,111.683861,32.359068\n420683,枣阳市,112.771959,32.128818\n420684,宜城市,112.257788,31.719806\n420700,鄂州市,114.894935,30.391141\n420702,梁子湖区,114.684731,30.100141\n420703,华容区,114.729878,30.534309\n420704,鄂城区,114.891586,30.400651\n420800,荆门市,112.199427,31.035395\n420802,东宝区,112.201493,31.051852\n420804,掇刀区,112.207962,30.973451\n420822,沙洋县,112.588581,30.709221\n420881,钟祥市,112.58812,31.167819\n420882,京山市,,\n420900,孝感市,113.957037,30.917766\n420902,孝南区,113.910705,30.916812\n420921,孝昌县,113.998009,31.258159\n420922,大悟县,114.127022,31.561164\n420923,云梦县,113.753554,31.020983\n420981,应城市,113.572707,30.92837\n420982,安陆市,113.688941,31.25561\n420984,汉川市,113.839149,30.661243\n421000,荆州市,112.239746,30.335184\n421002,沙市区,112.25193,30.326009\n421003,荆州区,112.190185,30.352853\n421022,公安县,112.229648,30.058336\n421024,江陵县,112.424664,30.041822\n421081,石首市,112.425454,29.720938\n421083,洪湖市,113.475801,29.826916\n421087,松滋市,111.756781,30.174529\n421088,监利市,,\n421100,黄冈市,114.872199,30.453667\n421102,黄州区,114.880104,30.434354\n421121,团风县,114.872191,30.643569\n421122,红安县,114.618236,31.288153\n421123,罗田县,115.399222,30.78429\n421124,英山县,115.681359,30.735157\n421125,浠水县,115.265355,30.452115\n421126,蕲春县,115.437007,30.225964\n421127,黄梅县,115.944219,30.070453\n421181,麻城市,115.008163,31.172739\n421182,武穴市,115.561217,29.844107\n421200,咸宁市,114.322616,29.841362\n421202,咸安区,114.298711,29.852891\n421221,嘉鱼县,113.939271,29.970676\n421222,通城县,113.816966,29.245269\n421223,崇阳县,114.039523,29.556688\n421224,通山县,114.482622,29.606372\n421281,赤壁市,113.90038,29.725184\n421300,随州市,113.382515,31.690191\n421303,曾都区,113.37112,31.71628\n421321,随县,113.290634,31.883739\n421381,广水市,113.825889,31.616853\n422800,恩施土家族苗族自治州,109.488172,30.272156\n422801,恩施市,109.479664,30.29468\n422802,利川市,108.936452,30.29098\n422822,建始县,109.722109,30.602129\n422823,巴东县,110.340756,31.042324\n422825,宣恩县,109.489926,29.98692\n422826,咸丰县,109.139726,29.665202\n422827,来凤县,109.407828,29.493484\n422828,鹤峰县,110.033662,29.890171\n429004,仙桃市,113.423583,30.361438\n429005,潜江市,112.899762,30.402167\n429006,天门市,113.166078,30.663337\n429021,神农架林区,110.675743,31.744915\n430000,湖南省,112.9836,28.112743\n430100,长沙市,112.938884,28.22808\n430102,芙蓉区,113.032539,28.185389\n430103,天心区,112.989897,28.114526\n430104,岳麓区,112.93132,28.234538\n430105,开福区,112.985884,28.256298\n430111,雨花区,113.03826,28.135722\n430112,望城区,112.831176,28.353434\n430121,长沙县,113.081097,28.246918\n430181,浏阳市,113.643076,28.162833\n430182,宁乡市,,\n430200,株洲市,113.133853,27.827986\n430202,荷塘区,113.173487,27.855928\n430203,芦淞区,113.152724,27.78507\n430204,石峰区,113.117731,27.875445\n430211,天元区,113.082216,27.826866\n430212,渌口区,,\n430223,攸县,113.396385,27.014583\n430224,茶陵县,113.539094,26.777521\n430225,炎陵县,113.772655,26.489902\n430281,醴陵市,113.496999,27.646096\n430300,湘潭市,112.944026,27.829795\n430302,雨湖区,112.907162,27.856325\n430304,岳塘区,112.969479,27.872028\n430321,湘潭县,112.950831,27.778958\n430381,湘乡市,112.550205,27.718549\n430382,韶山市,112.52667,27.915008\n430400,衡阳市,112.572018,26.893368\n430405,珠晖区,112.620209,26.894765\n430406,雁峰区,112.6154,26.840602\n430407,石鼓区,112.597992,26.943755\n430408,蒸湘区,112.567107,26.911854\n430412,南岳区,112.738604,27.232443\n430421,衡阳县,112.370546,26.969577\n430422,衡南县,112.677877,26.738247\n430423,衡山县,112.868268,27.23029\n430424,衡东县,112.953168,27.08117\n430426,祁东县,112.090356,26.799896\n430481,耒阳市,112.859759,26.422277\n430482,常宁市,112.399878,26.421956\n430500,邵阳市,111.467674,27.23895\n430502,双清区,111.496341,27.232708\n430503,大祥区,111.439091,27.221452\n430511,北塔区,111.452196,27.246489\n430522,新邵县,111.458656,27.320917\n430523,邵阳县,111.273805,26.990637\n430524,隆回县,111.032437,27.113978\n430525,洞口县,110.575846,27.06032\n430527,绥宁县,110.155655,26.581954\n430528,新宁县,110.856988,26.433367\n430529,城步苗族自治县,110.322239,26.390598\n430581,武冈市,110.631884,26.726599\n430582,邵东市,,\n430600,岳阳市,113.12873,29.356803\n430602,岳阳楼区,113.129684,29.371814\n430603,云溪区,113.272312,29.472745\n430611,君山区,113.006435,29.461106\n430621,岳阳县,113.116418,29.144066\n430623,华容县,112.540463,29.531057\n430624,湘阴县,112.909426,28.689104\n430626,平江县,113.581234,28.701868\n430681,汨罗市,113.067251,28.806881\n430682,临湘市,113.450423,29.476849\n430700,常德市,111.698784,29.031654\n430702,武陵区,111.683153,29.055163\n430703,鼎城区,111.680783,29.018593\n430721,安乡县,112.171131,29.411309\n430722,汉寿县,111.970514,28.906106\n430723,澧县,111.758702,29.633236\n430724,临澧县,111.647517,29.440793\n430725,桃源县,111.488925,28.902503\n430726,石门县,111.380014,29.584292\n430781,津市市,111.877499,29.60548\n430800,张家界市,110.479148,29.117013\n430802,永定区,110.537138,29.119855\n430811,武陵源区,110.550433,29.34573\n430821,慈利县,111.139775,29.429999\n430822,桑植县,110.204652,29.414111\n430900,益阳市,112.355129,28.554349\n430902,资阳区,112.324272,28.59111\n430903,赫山区,112.374145,28.579494\n430921,南县,112.396337,29.362275\n430922,桃江县,112.155822,28.518084\n430923,安化县,111.212846,28.374107\n430981,沅江市,112.355954,28.847045\n431000,郴州市,113.014984,25.770532\n431002,北湖区,113.011035,25.784054\n431003,苏仙区,113.112105,25.797013\n431021,桂阳县,112.734173,25.754172\n431022,宜章县,112.948712,25.399938\n431023,永兴县,113.116527,26.12715\n431024,嘉禾县,112.36902,25.587519\n431025,临武县,112.563456,25.27556\n431026,汝城县,113.684727,25.532816\n431027,桂东县,113.944614,26.077616\n431028,安仁县,113.26932,26.709061\n431081,资兴市,113.236146,25.976243\n431100,永州市,111.613418,26.419641\n431102,零陵区,111.631109,26.221936\n431103,冷水滩区,111.592343,26.46128\n431122,东安县,111.316464,26.392183\n431123,双牌县,111.659967,25.961909\n431124,道县,111.600795,25.526437\n431125,江永县,111.343911,25.273539\n431126,宁远县,111.945844,25.570888\n431127,蓝山县,112.196567,25.369725\n431128,新田县,112.203287,25.904305\n431129,江华瑶族自治县,111.579535,25.185809\n431181,祁阳市,,\n431200,怀化市,110.001923,27.569517\n431202,鹤城区,110.040315,27.578926\n431221,中方县,109.944711,27.440138\n431222,沅陵县,110.393844,28.452686\n431223,辰溪县,110.183917,28.006336\n431224,溆浦县,110.594879,27.908267\n431225,会同县,109.735661,26.887238\n431226,麻阳苗族自治县,109.81701,27.857569\n431227,新晃侗族自治县,109.174932,27.352673\n431228,芷江侗族自治县,109.684629,27.443499\n431229,靖州苗族侗族自治县,109.696273,26.575107\n431230,通道侗族自治县,109.784412,26.158054\n431281,洪江市,109.836669,27.208609\n431300,娄底市,111.994482,27.70027\n431302,娄星区,112.001914,27.729863\n431321,双峰县,112.175163,27.457172\n431322,新化县,111.327412,27.726514\n431381,冷水江市,111.434984,27.686251\n431382,涟源市,111.664329,27.692577\n433100,湘西土家族苗族自治州,109.738906,28.31195\n433101,吉首市,109.698015,28.262376\n433122,泸溪县,110.21961,28.216641\n433123,凤凰县,109.581083,27.958081\n433124,花垣县,109.482078,28.572029\n433125,保靖县,109.660559,28.699878\n433126,古丈县,109.950728,28.616935\n433127,永顺县,109.856933,28.979955\n433130,龙山县,109.443938,29.457663\n440000,广东省,113.26641,23.132324\n440100,广州市,113.264385,23.12911\n440103,荔湾区,113.244258,23.125863\n440104,越秀区,113.266835,23.128537\n440105,海珠区,113.317443,23.083788\n440106,天河区,113.361575,23.124807\n440111,白云区,113.273238,23.157367\n440112,黄埔区,113.480541,23.181706\n440113,番禺区,113.384152,22.937556\n440114,花都区,113.220463,23.403744\n440115,南沙区,113.525165,22.801624\n440117,从化区,113.586679,23.548748\n440118,增城区,113.810627,23.261465\n440200,韶关市,113.59762,24.810879\n440203,武江区,113.587756,24.792926\n440204,浈江区,113.611098,24.804381\n440205,曲江区,113.604535,24.682501\n440222,始兴县,114.061789,24.952976\n440224,仁化县,113.749027,25.085621\n440229,翁源县,114.130342,24.350346\n440232,乳源瑶族自治县,113.275883,24.776078\n440233,新丰县,114.206867,24.05976\n440281,乐昌市,113.347545,25.130602\n440282,南雄市,114.311982,25.117753\n440300,深圳市,114.057939,22.543527\n440303,罗湖区,114.131459,22.548389\n440304,福田区,114.055072,22.521521\n440305,南山区,113.930413,22.533287\n440306,宝安区,113.883802,22.554996\n440307,龙岗区,114.246899,22.720974\n440308,盐田区,114.236739,22.557001\n440309,龙华区,,\n440310,坪山区,,\n440311,光明区,,\n440400,珠海市,113.576677,22.270978\n440402,香洲区,113.543784,22.265811\n440403,斗门区,113.296467,22.2092\n440404,金湾区,113.362656,22.147471\n440500,汕头市,116.681972,23.354091\n440507,龙湖区,116.716446,23.372254\n440511,金平区,116.70345,23.365556\n440512,濠江区,116.726973,23.286079\n440513,潮阳区,116.601509,23.265356\n440514,潮南区,116.439178,23.23865\n440515,澄海区,116.755992,23.466709\n440523,南澳县,117.023374,23.421724\n440600,佛山市,113.121435,23.021478\n440604,禅城区,113.122421,23.009551\n440605,南海区,113.143441,23.028956\n440606,顺德区,113.293359,22.80524\n440607,三水区,112.896685,23.155931\n440608,高明区,112.892585,22.900139\n440700,江门市,113.081542,22.57899\n440703,蓬江区,113.078521,22.595149\n440704,江海区,113.111612,22.560473\n440705,新会区,113.034187,22.4583\n440781,台山市,112.794065,22.251924\n440783,开平市,112.698545,22.376395\n440784,鹤山市,112.964252,22.76545\n440785,恩平市,112.305145,22.183206\n440800,湛江市,110.356639,21.270145\n440802,赤坎区,110.365899,21.266119\n440803,霞山区,110.397656,21.192457\n440804,坡头区,110.455332,21.244721\n440811,麻章区,110.334387,21.263442\n440823,遂溪县,110.250123,21.377246\n440825,徐闻县,110.176749,20.325489\n440881,廉江市,110.286208,21.6097\n440882,雷州市,110.096586,20.914178\n440883,吴川市,110.778411,21.441808\n440900,茂名市,110.925439,21.662991\n440902,茂南区,110.918026,21.641337\n440904,电白区,111.013556,21.514163\n440981,高州市,110.853299,21.918203\n440982,化州市,110.639565,21.66463\n440983,信宜市,110.947043,22.354385\n441200,肇庆市,112.465091,23.047191\n441202,端州区,112.484848,23.052101\n441203,鼎湖区,112.567588,23.158447\n441204,高要区,112.457981,23.025305\n441223,广宁县,112.44069,23.634675\n441224,怀集县,112.167742,23.92035\n441225,封开县,111.512343,23.424033\n441226,德庆县,111.785937,23.143722\n441284,四会市,112.734103,23.327001\n441300,惠州市,114.415612,23.112381\n441302,惠城区,114.382474,23.084137\n441303,惠阳区,114.456176,22.789788\n441322,博罗县,114.289528,23.172771\n441323,惠东县,114.719988,22.985014\n441324,龙门县,114.254863,23.727737\n441400,梅州市,116.122523,24.288578\n441402,梅江区,116.116695,24.31049\n441403,梅县区,116.081656,24.265926\n441422,大埔县,116.695195,24.347782\n441423,丰顺县,116.181691,23.739343\n441424,五华县,115.775788,23.932409\n441426,平远县,115.891638,24.567261\n441427,蕉岭县,116.171355,24.658699\n441481,兴宁市,115.731167,24.136708\n441500,汕尾市,115.375431,22.78705\n441502,城区,115.365058,22.779207\n441521,海丰县,115.323436,22.966585\n441523,陆河县,115.660143,23.301616\n441581,陆丰市,115.652151,22.919228\n441600,河源市,114.700961,23.743686\n441602,源城区,114.702517,23.733969\n441621,紫金县,115.184107,23.635745\n441622,龙川县,115.259871,24.100066\n441623,连平县,114.488556,24.369583\n441624,和平县,114.938684,24.44218\n441625,东源县,114.746344,23.788189\n441700,阳江市,111.982589,21.857887\n441702,江城区,111.955058,21.861786\n441704,阳东区,112.006363,21.868337\n441721,阳西县,111.61766,21.752771\n441781,阳春市,111.791587,22.17041\n441800,清远市,113.056042,23.681774\n441802,清城区,113.062692,23.697899\n441803,清新区,113.017747,23.734677\n441821,佛冈县,113.531607,23.879192\n441823,阳山县,112.641363,24.465359\n441825,连山壮族瑶族自治县,112.093617,24.570491\n441826,连南瑶族自治县,112.287012,24.726017\n441881,英德市,113.401701,24.206986\n441882,连州市,112.377361,24.780966\n441900,东莞市,113.751799,23.020673\n442000,中山市,113.39277,22.517585\n445100,潮州市,116.622444,23.657262\n445102,湘桥区,116.628627,23.674387\n445103,潮安区,116.678203,23.462613\n445122,饶平县,117.0039,23.663824\n445200,揭阳市,116.372708,23.549701\n445202,榕城区,116.367012,23.525382\n445203,揭东区,116.412015,23.566126\n445222,揭西县,115.841837,23.431294\n445224,惠来县,116.29515,23.033266\n445281,普宁市,116.165777,23.297493\n445300,云浮市,112.044491,22.915094\n445302,云城区,112.043945,22.92815\n445303,云安区,112.003208,23.071019\n445321,新兴县,112.225334,22.69569\n445322,郁南县,111.535285,23.23456\n445381,罗定市,111.569892,22.768285\n450000,广西壮族自治区,108.327546,22.815478\n450100,南宁市,108.366543,22.817002\n450102,兴宁区,108.368871,22.854021\n450103,青秀区,108.494024,22.785879\n450105,江南区,108.273133,22.78136\n450107,西乡塘区,108.313494,22.833928\n450108,良庆区,108.39301,22.752997\n450109,邕宁区,108.487368,22.75839\n450110,武鸣区,108.27467,23.158595\n450123,隆安县,107.696153,23.166028\n450124,马山县,108.177019,23.708321\n450125,上林县,108.602846,23.431908\n450126,宾阳县,108.810326,23.217786\n450181,横州市,,\n450200,柳州市,109.428608,24.326291\n450202,城中区,109.4273,24.366\n450203,鱼峰区,109.452442,24.318516\n450204,柳南区,109.385518,24.336229\n450205,柳北区,109.402049,24.362691\n450206,柳江区,109.32638,24.254892\n450222,柳城县,109.24473,24.651518\n450223,鹿寨县,109.750638,24.472897\n450224,融安县,109.397538,25.224549\n450225,融水苗族自治县,109.256334,25.065934\n450226,三江侗族自治县,109.607675,25.783198\n450300,桂林市,110.179953,25.234479\n450302,秀峰区,110.264183,25.273625\n450303,叠彩区,110.301723,25.314\n450304,象山区,110.281082,25.261686\n450305,七星区,110.317826,25.252701\n450311,雁山区,110.28669,25.101934\n450312,临桂区,110.212463,25.238628\n450321,阳朔县,110.496593,24.77848\n450323,灵川县,110.319897,25.394781\n450324,全州县,111.072946,25.928387\n450325,兴安县,110.67167,25.611704\n450326,永福县,109.983076,24.979855\n450327,灌阳县,111.160851,25.489383\n450328,龙胜各族自治县,110.011238,25.797931\n450329,资源县,110.6527,26.042443\n450330,平乐县,110.643305,24.633362\n450332,恭城瑶族自治县,110.828409,24.831682\n450381,荔浦市,,\n450400,梧州市,111.279115,23.476962\n450403,万秀区,111.320518,23.472991\n450405,长洲区,111.274673,23.485944\n450406,龙圩区,111.246606,23.404772\n450421,苍梧县,111.544007,23.845097\n450422,藤县,110.914849,23.374983\n450423,蒙山县,110.525003,24.19357\n450481,岑溪市,110.994913,22.91835\n450500,北海市,109.120161,21.481291\n450502,海城区,109.117209,21.475004\n450503,银海区,109.139862,21.449308\n450512,铁山港区,109.42158,21.529127\n450521,合浦县,109.207335,21.660935\n450600,防城港市,108.353846,21.68686\n450602,港口区,108.380143,21.643383\n450603,防城区,108.353499,21.769211\n450621,上思县,107.983627,22.153671\n450681,东兴市,107.971828,21.547821\n450700,钦州市,108.654146,21.979933\n450702,钦南区,108.657209,21.938859\n450703,钦北区,108.44911,22.132761\n450721,灵山县,109.291006,22.416536\n450722,浦北县,109.556953,22.271651\n450800,贵港市,109.598926,23.11153\n450802,港北区,109.57224,23.11153\n450803,港南区,109.599556,23.075573\n450804,覃塘区,109.452662,23.127149\n450821,平南县,110.392311,23.539264\n450881,桂平市,110.079379,23.394325\n450900,玉林市,110.18122,22.654032\n450902,玉州区,110.151153,22.628087\n450903,福绵区,110.059439,22.585556\n450921,容县,110.558074,22.857839\n450922,陆川县,110.264052,22.321048\n450923,博白县,109.975985,22.273048\n450924,兴业县,109.875304,22.736421\n450981,北流市,110.354214,22.70831\n451000,百色市,106.618202,23.90233\n451002,右江区,106.618225,23.90097\n451003,田阳区,,\n451022,田东县,107.12608,23.597194\n451024,德保县,106.615373,23.32345\n451026,那坡县,105.83253,23.387441\n451027,凌云县,106.56131,24.347557\n451028,乐业县,106.556519,24.776827\n451029,田林县,106.228538,24.294487\n451030,西林县,105.093825,24.489823\n451031,隆林各族自治县,105.34404,24.770896\n451081,靖西市,106.417805,23.134117\n451082,平果市,,\n451100,贺州市,111.566871,24.403528\n451102,八步区,111.552095,24.411805\n451103,平桂区,111.479923,24.453845\n451121,昭平县,110.811325,24.169385\n451122,钟山县,111.303009,24.525957\n451123,富川瑶族自治县,111.27745,24.814443\n451200,河池市,108.085261,24.692931\n451202,金城江区,108.037276,24.689703\n451203,宜州区,,\n451221,南丹县,107.541244,24.975631\n451222,天峨县,107.173802,24.999108\n451223,凤山县,107.04219,24.546876\n451224,东兰县,107.374293,24.510842\n451225,罗城仫佬族自治县,108.904706,24.777411\n451226,环江毛南族自治县,108.258028,24.825664\n451227,巴马瑶族自治县,107.258588,24.142298\n451228,都安瑶族自治县,108.105311,23.932675\n451229,大化瑶族自治县,107.998149,23.736457\n451300,来宾市,109.221465,23.750306\n451302,兴宾区,109.183333,23.72892\n451321,忻城县,108.665666,24.066234\n451322,象州县,109.705065,23.973793\n451323,武宣县,109.663206,23.59411\n451324,金秀瑶族自治县,110.189462,24.130374\n451381,合山市,108.886082,23.806535\n451400,崇左市,107.365094,22.377253\n451402,江州区,107.353437,22.405325\n451421,扶绥县,107.904186,22.635012\n451422,宁明县,107.076456,22.140192\n451423,龙州县,106.854482,22.342778\n451424,大新县,107.200654,22.829287\n451425,天等县,107.143432,23.081394\n451481,凭祥市,106.766293,22.094484\n460000,海南省,110.349228,20.017377\n460100,海口市,110.198286,20.044412\n460105,秀英区,110.293603,20.007494\n460106,龙华区,110.328492,20.031006\n460107,琼山区,110.353972,20.003169\n460108,美兰区,110.366358,20.029083\n460200,三亚市,109.511772,18.253135\n460202,海棠区,109.752569,18.400106\n460203,吉阳区,109.578336,18.281406\n460204,天涯区,109.452378,18.298156\n460205,崖州区,109.171841,18.357291\n460300,三沙市,112.338695,16.831839\n460302,西沙区,,\n460303,南沙区,,\n460400,儋州市,109.580811,19.521134\n469001,五指山市,109.516925,18.775146\n469002,琼海市,110.474497,19.259134\n469005,文昌市,110.797717,19.543422\n469006,万宁市,110.391073,18.795143\n469007,东方市,108.651815,19.095351\n469021,定安县,110.359339,19.681404\n469022,屯昌县,110.103415,19.351765\n469023,澄迈县,110.006754,19.738521\n469024,临高县,109.690508,19.912025\n469025,白沙黎族自治县,109.451484,19.224823\n469026,昌江黎族自治县,109.055739,19.298184\n469027,乐东黎族自治县,109.173054,18.750259\n469028,陵水黎族自治县,110.037503,18.506048\n469029,保亭黎族苗族自治县,109.70259,18.63913\n469030,琼中黎族苗族自治县,109.838389,19.033369\n500000,重庆市,106.551643,29.562849\n500101,万州区,108.408661,30.807667\n500102,涪陵区,107.38977,29.703022\n500103,渝中区,106.568896,29.552736\n500104,大渡口区,106.482346,29.484527\n500106,沙坪坝区,106.456878,29.541144\n500107,九龙坡区,106.510676,29.502272\n500108,南岸区,106.644447,29.50126\n500109,北碚区,106.395612,29.805107\n500110,綦江区,106.651361,29.028066\n500111,大足区,105.721733,29.707032\n500113,巴南区,106.540256,29.402408\n500114,黔江区,108.770677,29.533609\n500115,长寿区,107.080734,29.857912\n500116,江津区,106.259281,29.290069\n500117,合川区,106.27613,29.972084\n500118,永川区,105.927001,29.356311\n500119,南川区,107.099266,29.15789\n500120,璧山区,106.227305,29.592024\n500151,铜梁区,106.056404,29.844811\n500152,潼南区,105.840431,30.190992\n500153,荣昌区,105.594623,29.405002\n500154,开州区,108.393135,31.160711\n500155,梁平区,,\n500156,武隆区,,\n500157,两江新区,,\n500229,城口县,108.664214,31.947633\n500230,丰都县,107.730894,29.8635\n500231,垫江县,107.33339,30.327716\n500233,忠县,108.039002,30.299559\n500235,云阳县,108.697324,30.930612\n500236,奉节县,109.400403,31.018363\n500237,巫山县,109.879153,31.074834\n500238,巫溪县,109.570062,31.398604\n500240,石柱土家族自治县,108.114069,29.999285\n500241,秀山土家族苗族自治县,109.007094,28.447997\n500242,酉阳土家族苗族自治县,108.767747,28.841244\n500243,彭水苗族土家族自治县,108.165537,29.293902\n510000,四川省,104.075809,30.651239\n510100,成都市,104.066794,30.572893\n510104,锦江区,104.117022,30.598158\n510105,青羊区,104.061442,30.673914\n510106,金牛区,104.052236,30.691359\n510107,武侯区,104.043235,30.641907\n510108,成华区,104.101515,30.659966\n510112,龙泉驿区,104.274632,30.556506\n510113,青白江区,104.250945,30.878629\n510114,新都区,104.158705,30.823498\n510115,温江区,103.856646,30.682203\n510116,双流区,103.923566,30.574449\n510117,郫都区,,\n510118,新津区,,\n510121,金堂县,104.411976,30.861979\n510129,大邑县,103.511865,30.572268\n510131,蒲江县,103.506498,30.196788\n510181,都江堰市,103.647153,30.988767\n510182,彭州市,103.957983,30.990212\n510183,邛崃市,103.464207,30.410324\n510184,崇州市,103.673001,30.630122\n510185,简阳市,104.546773,30.410754\n510300,自贡市,104.778442,29.33903\n510302,自流井区,104.777191,29.337429\n510303,贡井区,104.715288,29.345313\n510304,大安区,104.773994,29.363702\n510311,沿滩区,104.874079,29.272586\n510321,荣县,104.417493,29.445479\n510322,富顺县,104.975048,29.181429\n510400,攀枝花市,101.718637,26.582347\n510402,东区,101.704109,26.546491\n510403,西区,101.630619,26.597781\n510411,仁和区,101.738528,26.497765\n510421,米易县,102.112895,26.897694\n510422,盐边县,101.855071,26.683213\n510500,泸州市,105.442285,28.871805\n510502,江阳区,105.434982,28.87881\n510503,纳溪区,105.371505,28.773134\n510504,龙马潭区,105.437751,28.913257\n510521,泸县,105.381893,29.151534\n510522,合江县,105.830986,28.811164\n510524,叙永县,105.444765,28.155801\n510525,古蔺县,105.812601,28.038801\n510600,德阳市,104.397894,31.126855\n510603,旌阳区,104.416966,31.142633\n510604,罗江区,,\n510623,中江县,104.678751,31.03307\n510681,广汉市,104.282429,30.977119\n510682,什邡市,104.167501,31.12678\n510683,绵竹市,104.22075,31.338077\n510700,绵阳市,104.679004,31.467459\n510703,涪城区,104.756944,31.455101\n510704,游仙区,104.766392,31.473779\n510705,安州区,104.567187,31.534886\n510722,三台县,105.094586,31.095979\n510723,盐亭县,105.389453,31.208362\n510725,梓潼县,105.170845,31.642718\n510726,北川羌族自治县,104.46797,31.617203\n510727,平武县,104.555583,32.409675\n510781,江油市,104.745915,31.778026\n510800,广元市,105.843357,32.435435\n510802,利州区,105.845307,32.433756\n510811,昭化区,105.962819,32.323256\n510812,朝天区,105.882642,32.651336\n510821,旺苍县,106.289983,32.229058\n510822,青川县,105.238842,32.575484\n510823,剑阁县,105.524766,32.287722\n510824,苍溪县,105.934756,31.731709\n510900,遂宁市,105.592803,30.53292\n510903,船山区,105.568297,30.525475\n510904,安居区,105.456342,30.355379\n510921,蓬溪县,105.70757,30.757575\n510923,大英县,105.236923,30.594409\n510981,射洪市,,\n511000,内江市,105.058432,29.580228\n511002,市中区,105.067597,29.587053\n511011,东兴区,105.075489,29.592756\n511024,威远县,104.668879,29.52744\n511025,资中县,104.851944,29.764059\n511083,隆昌市,,\n511100,乐山市,103.765678,29.552115\n511102,市中区,103.761329,29.555374\n511111,沙湾区,103.549991,29.413091\n511112,五通桥区,103.818014,29.406945\n511113,金口河区,103.07862,29.244345\n511123,犍为县,103.949326,29.20817\n511124,井研县,104.069726,29.651287\n511126,夹江县,103.571656,29.73763\n511129,沐川县,103.902334,28.956647\n511132,峨边彝族自治县,103.262048,29.230425\n511133,马边彝族自治县,103.546347,28.83552\n511181,峨眉山市,103.484503,29.601198\n511300,南充市,106.110698,30.837793\n511302,顺庆区,106.09245,30.796803\n511303,高坪区,106.118808,30.781623\n511304,嘉陵区,106.071876,30.758823\n511321,南部县,106.036584,31.347467\n511322,营山县,106.565519,31.076579\n511323,蓬安县,106.412136,31.029091\n511324,仪陇县,106.303042,31.271561\n511325,西充县,105.90087,30.995683\n511381,阆中市,106.005046,31.558356\n511400,眉山市,103.848403,30.076994\n511402,东坡区,103.831863,30.042308\n511403,彭山区,103.872949,30.193056\n511421,仁寿县,104.133995,29.995635\n511423,洪雅县,103.372863,29.90489\n511424,丹棱县,103.512783,30.01521\n511425,青神县,103.846688,29.831357\n511500,宜宾市,104.642845,28.752134\n511502,翠屏区,104.620009,28.765689\n511503,南溪区,104.969152,28.846382\n511504,叙州区,,\n511523,江安县,105.066879,28.723855\n511524,长宁县,104.921174,28.582169\n511525,高县,104.517748,28.436166\n511526,珙县,104.709202,28.43863\n511527,筠连县,104.512025,28.167831\n511528,兴文县,105.236325,28.303614\n511529,屏山县,104.345974,28.828482\n511600,广安市,106.633088,30.456224\n511602,广安区,106.641662,30.473913\n511603,前锋区,106.886143,30.495804\n511621,岳池县,106.440114,30.537863\n511622,武胜县,106.295764,30.348772\n511623,邻水县,106.93038,30.334768\n511681,华蓥市,106.7831,30.390188\n511700,达州市,107.467758,31.209121\n511702,通川区,107.504928,31.214715\n511703,达川区,107.511749,31.196157\n511722,宣汉县,107.72719,31.353835\n511723,开江县,107.868736,31.082986\n511724,大竹县,107.204795,30.73641\n511725,渠县,106.97303,30.836618\n511781,万源市,108.034657,32.081631\n511800,雅安市,103.042375,30.010602\n511802,雨城区,103.033026,30.005461\n511803,名山区,103.109184,30.069954\n511822,荥经县,102.846737,29.792931\n511823,汉源县,102.645467,29.347192\n511824,石棉县,102.359462,29.227874\n511825,天全县,102.758317,30.066712\n511826,芦山县,102.932385,30.142307\n511827,宝兴县,102.815403,30.37641\n511900,巴中市,106.747477,31.867903\n511902,巴州区,106.768878,31.851478\n511903,恩阳区,106.654386,31.787186\n511921,通江县,107.245033,31.911705\n511922,南江县,106.828697,32.346589\n511923,平昌县,107.104008,31.560874\n512000,资阳市,104.627636,30.128901\n512002,雁江区,104.677091,30.108216\n512021,安岳县,105.35534,30.103107\n512022,乐至县,105.02019,30.276121\n513200,阿坝藏族羌族自治州,102.224653,31.899413\n513201,马尔康市,102.20652,31.905693\n513221,汶川县,103.590179,31.476854\n513222,理县,103.164661,31.435174\n513223,茂县,103.853363,31.681547\n513224,松潘县,103.604698,32.655325\n513225,九寨沟县,104.243841,33.252056\n513226,金川县,102.063829,31.476277\n513227,小金县,102.362984,30.995823\n513228,黑水县,102.990108,32.061895\n513230,壤塘县,100.978526,32.265796\n513231,阿坝县,101.706655,32.902459\n513232,若尔盖县,102.967826,33.578159\n513233,红原县,102.544405,32.790891\n513300,甘孜藏族自治州,101.96231,30.04952\n513301,康定市,101.957146,29.998435\n513322,泸定县,102.234617,29.91416\n513323,丹巴县,101.890358,30.878577\n513324,九龙县,101.507294,29.000347\n513325,雅江县,101.014425,30.031533\n513326,道孚县,101.125237,30.979545\n513327,炉霍县,100.676372,31.39179\n513328,甘孜县,99.99267,31.622933\n513329,新龙县,100.311368,30.939169\n513330,德格县,98.580914,31.806118\n513331,白玉县,98.824182,31.209913\n513332,石渠县,98.102914,32.97896\n513333,色达县,100.332743,32.268129\n513334,理塘县,100.269817,29.996049\n513335,巴塘县,99.110712,30.004677\n513336,乡城县,99.798435,28.931172\n513337,稻城县,100.298403,29.037007\n513338,得荣县,99.286335,28.713036\n513400,凉山彝族自治州,102.267712,27.88157\n513401,西昌市,102.264449,27.894504\n513402,会理市,,\n513422,木里藏族自治县,101.280205,27.928835\n513423,盐源县,101.509188,27.422645\n513424,德昌县,102.17567,27.402839\n513426,会东县,102.57796,26.634669\n513427,宁南县,102.751745,27.061189\n513428,普格县,102.540901,27.376413\n513429,布拖县,102.812061,27.706061\n513430,金阳县,103.248772,27.69686\n513431,昭觉县,102.840264,28.015333\n513432,喜德县,102.412518,28.306726\n513433,冕宁县,102.17701,28.549656\n513434,越西县,102.50768,28.639801\n513435,甘洛县,102.771504,28.959157\n513436,美姑县,103.132179,28.32864\n513437,雷波县,103.571696,28.262682\n520000,贵州省,106.70546,26.600055\n520100,贵阳市,106.630153,26.647661\n520102,南明区,106.714374,26.567944\n520103,云岩区,106.724494,26.604688\n520111,花溪区,106.67026,26.409817\n520112,乌当区,106.750625,26.630845\n520113,白云区,106.623007,26.678561\n520115,观山湖区,106.622453,26.60145\n520121,开阳县,106.965089,27.057764\n520122,息烽县,106.740407,27.090479\n520123,修文县,106.592108,26.838926\n520181,清镇市,106.470714,26.556079\n520200,六盘水市,104.830458,26.592707\n520201,钟山区,104.843555,26.574979\n520203,六枝特区,105.476608,26.213108\n520204,水城区,,\n520281,盘州市,,\n520300,遵义市,106.927389,27.725654\n520302,红花岗区,106.8937,27.644754\n520303,汇川区,106.93427,27.750125\n520304,播州区,106.829574,27.536298\n520322,桐梓县,106.825198,28.133311\n520323,绥阳县,107.191222,27.946222\n520324,正安县,107.453945,28.553285\n520325,道真仡佬族苗族自治县,107.613133,28.862425\n520326,务川仡佬族苗族自治县,107.898956,28.563086\n520327,凤冈县,107.716355,27.954695\n520328,湄潭县,107.465407,27.749055\n520329,余庆县,107.905197,27.215491\n520330,习水县,106.197137,28.33127\n520381,赤水市,105.697472,28.590337\n520382,仁怀市,106.40109,27.792514\n520400,安顺市,105.947594,26.253088\n520402,西秀区,105.965116,26.245315\n520403,平坝区,106.256412,26.405715\n520422,普定县,105.743277,26.301565\n520423,镇宁布依族苗族自治县,105.770283,26.058086\n520424,关岭布依族苗族自治县,105.61933,25.94361\n520425,紫云苗族布依族自治县,106.084441,25.751047\n520500,毕节市,105.291702,27.283908\n520502,七星关区,105.30474,27.298458\n520521,大方县,105.613037,27.141735\n520523,金沙县,106.220227,27.459214\n520524,织金县,105.770542,26.663449\n520525,纳雍县,105.382714,26.777645\n520526,威宁彝族回族苗族自治县,104.253071,26.873806\n520527,赫章县,104.727418,27.123078\n520581,黔西市,,\n520600,铜仁市,109.189598,27.731514\n520602,碧江区,109.263998,27.815927\n520603,万山区,109.213644,27.517896\n520621,江口县,108.839557,27.69965\n520622,玉屏侗族自治县,108.906411,27.235813\n520623,石阡县,108.223612,27.513829\n520624,思南县,108.253882,27.93755\n520625,印江土家族苗族自治县,108.409751,27.994246\n520626,德江县,108.119807,28.263963\n520627,沿河土家族自治县,108.50387,28.563927\n520628,松桃苗族自治县,109.202886,28.154071\n522300,黔西南布依族苗族自治州,104.906397,25.087856\n522301,兴义市,104.895467,25.09204\n522302,兴仁市,,\n522323,普安县,104.953062,25.784135\n522324,晴隆县,105.218991,25.834783\n522325,贞丰县,105.649864,25.38576\n522326,望谟县,106.099617,25.178421\n522327,册亨县,105.811592,24.983663\n522328,安龙县,105.442701,25.099014\n522600,黔东南苗族侗族自治州,107.982874,26.583457\n522601,凯里市,107.97754,26.582963\n522622,黄平县,107.916411,26.905396\n522623,施秉县,108.124379,27.03292\n522624,三穗县,108.675267,26.952967\n522625,镇远县,108.429534,27.049497\n522626,岑巩县,108.81606,27.173887\n522627,天柱县,109.207751,26.909639\n522628,锦屏县,109.200534,26.676233\n522629,剑河县,108.441501,26.728274\n522630,台江县,108.321245,26.667525\n522631,黎平县,109.136932,26.230706\n522632,榕江县,108.52188,25.931893\n522633,从江县,108.905329,25.753009\n522634,雷山县,108.07754,26.378442\n522635,麻江县,107.589359,26.491105\n522636,丹寨县,107.788727,26.19832\n522700,黔南布依族苗族自治州,107.522171,26.253275\n522701,都匀市,107.518847,26.259427\n522702,福泉市,107.520386,26.686335\n522722,荔波县,107.898882,25.423895\n522723,贵定县,107.232793,26.557089\n522725,瓮安县,107.470942,27.078441\n522726,独山县,107.545048,25.822132\n522727,平塘县,107.322323,25.822349\n522728,罗甸县,106.751589,25.426173\n522729,长顺县,106.441805,26.025626\n522730,龙里县,106.979524,26.453154\n522731,惠水县,106.656442,26.13278\n522732,三都水族自治县,107.869749,25.983202\n530000,云南省,102.710002,25.045806\n530100,昆明市,102.832891,24.880095\n530102,五华区,102.707262,25.043635\n530103,盘龙区,102.751941,25.116465\n530111,官渡区,102.749026,24.950231\n530112,西山区,102.664382,25.038604\n530113,东川区,103.187824,26.082873\n530114,呈贡区,102.821675,24.885587\n530115,晋宁区,,\n530124,富民县,102.4976,25.221935\n530125,宜良县,103.141603,24.919839\n530126,石林彝族自治县,103.290536,24.771761\n530127,嵩明县,103.036908,25.338643\n530128,禄劝彝族苗族自治县,102.471518,25.551332\n530129,寻甸回族彝族自治县,103.256615,25.558201\n530181,安宁市,102.478494,24.919493\n530300,曲靖市,103.796167,25.489999\n530302,麒麟区,103.80474,25.495326\n530303,沾益区,103.822324,25.600507\n530304,马龙区,,\n530322,陆良县,103.666663,25.030051\n530323,师宗县,103.985321,24.822233\n530324,罗平县,104.308675,24.884626\n530325,富源县,104.255014,25.674238\n530326,会泽县,103.297386,26.417345\n530381,宣威市,104.10455,26.219735\n530400,玉溪市,102.527197,24.347324\n530402,红塔区,102.540122,24.341215\n530403,江川区,102.75344,24.287485\n530423,通海县,102.725452,24.111048\n530424,华宁县,102.928835,24.19276\n530425,易门县,102.162531,24.671651\n530426,峨山彝族自治县,102.405819,24.168957\n530427,新平彝族傣族自治县,101.990157,24.07005\n530428,元江哈尼族彝族傣族自治县,101.998103,23.596503\n530481,澄江市,,\n530500,保山市,99.161761,25.112046\n530502,隆阳区,99.165607,25.121154\n530521,施甸县,99.189221,24.723064\n530523,龙陵县,98.689261,24.586794\n530524,昌宁县,99.605142,24.827839\n530581,腾冲市,98.490966,25.020439\n530600,昭通市,103.717465,27.338257\n530602,昭阳区,103.706539,27.320075\n530621,鲁甸县,103.558042,27.186659\n530622,巧家县,102.930164,26.90846\n530623,盐津县,104.234441,28.10871\n530624,大关县,103.891146,27.747978\n530625,永善县,103.638067,28.229112\n530626,绥江县,103.968978,28.592099\n530627,镇雄县,104.87376,27.441622\n530628,彝良县,104.048289,27.625418\n530629,威信县,105.049027,27.8469\n530681,水富市,,\n530700,丽江市,100.22775,26.855047\n530702,古城区,100.225784,26.876927\n530721,玉龙纳西族自治县,100.236954,26.821459\n530722,永胜县,100.750826,26.684225\n530723,华坪县,101.266195,26.629211\n530724,宁蒗彝族自治县,100.852001,27.28207\n530800,普洱市,100.966156,22.825155\n530802,思茅区,100.977256,22.787115\n530821,宁洱哈尼族彝族自治县,101.045837,23.048401\n530822,墨江哈尼族自治县,101.692461,23.431894\n530823,景东彝族自治县,100.833877,24.446731\n530824,景谷傣族彝族自治县,100.702871,23.497028\n530825,镇沅彝族哈尼族拉祜族自治县,101.108595,24.004441\n530826,江城哈尼族彝族自治县,101.86212,22.585867\n530827,孟连傣族拉祜族佤族自治县,99.584157,22.329099\n530828,澜沧拉祜族自治县,99.931975,22.555904\n530829,西盟佤族自治县,99.590123,22.644508\n530900,临沧市,100.08879,23.883955\n530902,临翔区,100.082523,23.895137\n530921,凤庆县,99.928459,24.580424\n530922,云县,100.129354,24.44422\n530923,永德县,99.259339,24.018357\n530924,镇康县,98.825284,23.762584\n530925,双江拉祜族佤族布朗族傣族自治县,99.827697,23.473499\n530926,耿马傣族佤族自治县,99.397126,23.538092\n530927,沧源佤族自治县,99.246196,23.146712\n532300,楚雄彝族自治州,101.527992,25.045513\n532301,楚雄市,101.545906,25.032889\n532302,禄丰市,,\n532322,双柏县,101.641937,24.688875\n532323,牟定县,101.546566,25.313121\n532324,南华县,101.273577,25.192293\n532325,姚安县,101.241728,25.504173\n532326,大姚县,101.336617,25.729513\n532327,永仁县,101.666132,26.049464\n532328,元谋县,101.87452,25.704338\n532329,武定县,102.404337,25.530389\n532500,红河哈尼族彝族自治州,103.374893,23.363245\n532501,个旧市,103.160034,23.359121\n532502,开远市,103.266624,23.714523\n532503,蒙自市,103.364905,23.396201\n532504,弥勒市,103.414874,24.411912\n532523,屏边苗族自治县,103.687612,22.983559\n532524,建水县,102.826557,23.6347\n532525,石屏县,102.494983,23.705936\n532527,泸西县,103.766196,24.532025\n532528,元阳县,102.835223,23.219932\n532529,红河县,102.4206,23.369161\n532530,金平苗族瑶族傣族自治县,103.226448,22.779543\n532531,绿春县,102.392463,22.993717\n532532,河口瑶族自治县,103.93952,22.529645\n532600,文山壮族苗族自治州,104.216248,23.400733\n532601,文山市,104.232665,23.386527\n532622,砚山县,104.337211,23.605768\n532623,西畴县,104.672597,23.437782\n532624,麻栗坡县,104.702799,23.125714\n532625,马关县,104.394157,23.012915\n532626,丘北县,104.166587,24.051746\n532627,广南县,105.055107,24.046386\n532628,富宁县,105.630999,23.625283\n532800,西双版纳傣族自治州,100.796984,22.009113\n532801,景洪市,100.799545,22.011928\n532822,勐海县,100.452547,21.957353\n532823,勐腊县,101.564635,21.459233\n532900,大理白族自治州,100.267638,25.606486\n532901,大理市,100.30127,25.678068\n532922,漾濞彝族自治县,99.958015,25.670148\n532923,祥云县,100.550945,25.48385\n532924,宾川县,100.590473,25.829828\n532925,弥渡县,100.49099,25.343804\n532926,南涧彝族自治县,100.509035,25.04351\n532927,巍山彝族回族自治县,100.307174,25.227212\n532928,永平县,99.541236,25.464681\n532929,云龙县,99.37112,25.885595\n532930,洱源县,99.951053,26.11116\n532931,剑川县,99.905559,26.537033\n532932,鹤庆县,100.176498,26.560231\n533100,德宏傣族景颇族自治州,98.584895,24.433353\n533102,瑞丽市,97.85559,24.017958\n533103,芒市,98.588086,24.43369\n533122,梁河县,98.296657,24.804232\n533123,盈江县,97.931936,24.705164\n533124,陇川县,97.792104,24.182965\n533300,怒江傈僳族自治州,98.8566,25.817555\n533301,泸水市,98.857977,25.822879\n533323,福贡县,98.869132,26.901831\n533324,贡山独龙族怒族自治县,98.665964,27.740999\n533325,兰坪白族普米族自治县,99.416677,26.453571\n533400,迪庆藏族自治州,99.702583,27.818807\n533401,香格里拉市,99.700904,27.829578\n533422,德钦县,98.911559,28.486163\n533423,维西傈僳族自治县,99.287173,27.177161\n540000,西藏自治区,91.117525,29.647535\n540100,拉萨市,91.172148,29.652341\n540102,城关区,91.140552,29.654838\n540103,堆龙德庆区,91.003339,29.646063\n540104,达孜区,,\n540121,林周县,91.265287,29.893545\n540122,当雄县,91.101162,30.473118\n540123,尼木县,90.164524,29.431831\n540124,曲水县,90.743853,29.353058\n540127,墨竹工卡县,91.730732,29.834111\n540200,日喀则市,88.880583,29.266869\n540202,桑珠孜区,88.898483,29.24779\n540221,南木林县,89.099242,29.68233\n540222,江孜县,89.605627,28.911626\n540223,定日县,87.12612,28.658743\n540224,萨迦县,88.021674,28.899664\n540225,拉孜县,87.63704,29.081659\n540226,昂仁县,87.236051,29.294802\n540227,谢通门县,88.261664,29.432476\n540228,白朗县,89.261977,29.107688\n540229,仁布县,89.841983,29.230933\n540230,康马县,89.681663,28.555627\n540231,定结县,87.765872,28.364159\n540232,仲巴县,84.03153,29.770279\n540233,亚东县,88.907093,27.484806\n540234,吉隆县,85.297534,28.852393\n540235,聂拉木县,85.982237,28.155186\n540236,萨嘎县,85.232941,29.328818\n540237,岗巴县,88.520031,28.274601\n540300,昌都市,97.17202,31.140969\n540302,卡若区,97.196021,31.112087\n540321,江达县,98.21843,31.499202\n540322,贡觉县,98.27097,30.860099\n540323,类乌齐县,96.600246,31.211601\n540324,丁青县,95.619868,31.409024\n540325,察雅县,97.568752,30.653943\n540326,八宿县,96.917836,30.053209\n540327,左贡县,97.841022,29.671069\n540328,芒康县,98.593113,29.679907\n540329,洛隆县,95.825197,30.741845\n540330,边坝县,94.7078,30.933652\n540400,林芝市,94.36149,29.649128\n540402,巴宜区,94.361094,29.636576\n540421,工布江达县,93.246077,29.88528\n540423,墨脱县,95.333197,29.325298\n540424,波密县,95.767913,29.859028\n540425,察隅县,97.466919,28.66128\n540426,朗县,93.074702,29.046337\n540481,米林市,,\n540500,山南市,91.773134,29.237137\n540502,乃东区,91.761538,29.224904\n540521,扎囊县,91.33725,29.245113\n540522,贡嘎县,90.98414,29.289455\n540523,桑日县,92.015818,29.259189\n540524,琼结县,91.683881,29.024625\n540525,曲松县,92.203738,29.062826\n540526,措美县,91.433509,28.438202\n540527,洛扎县,90.859992,28.385713\n540528,加查县,92.593993,29.14029\n540529,隆子县,92.463308,28.408548\n540531,浪卡子县,90.397977,28.968031\n540581,错那市,,\n540600,那曲市,,\n540602,色尼区,,\n540621,嘉黎县,,\n540622,比如县,,\n540623,聂荣县,,\n540624,安多县,,\n540625,申扎县,,\n540626,索县,,\n540627,班戈县,,\n540628,巴青县,,\n540629,尼玛县,,\n540630,双湖县,,\n542500,阿里地区,80.105804,32.501111\n542521,普兰县,81.176237,30.294402\n542522,札达县,79.802706,31.479216\n542523,噶尔县,80.096419,32.491488\n542524,日土县,79.732427,33.381359\n542525,革吉县,81.145433,32.387233\n542526,改则县,84.06259,32.302713\n542527,措勤县,85.151455,31.017312\n610000,陕西省,108.954347,34.265502\n610100,西安市,108.93977,34.341574\n610102,新城区,108.960716,34.266447\n610103,碑林区,108.94059,34.256783\n610104,莲湖区,108.943895,34.265239\n610111,灞桥区,109.064646,34.272793\n610112,未央区,108.946825,34.29292\n610113,雁塔区,108.944644,34.214113\n610114,阎良区,109.226124,34.662232\n610115,临潼区,109.214237,34.367069\n610116,长安区,108.907173,34.158926\n610117,高陵区,109.088297,34.534829\n610118,鄠邑区,,\n610122,蓝田县,109.32345,34.151298\n610124,周至县,108.222162,34.163669\n610200,铜川市,108.945019,34.897887\n610202,王益区,109.075578,35.068964\n610203,印台区,109.099974,35.114492\n610204,耀州区,108.980102,34.909793\n610222,宜君县,109.116932,35.398577\n610300,宝鸡市,107.237743,34.363184\n610302,渭滨区,107.155344,34.355068\n610303,金台区,107.146806,34.376069\n610304,陈仓区,107.369987,34.35147\n610305,凤翔区,,\n610323,岐山县,107.621053,34.443459\n610324,扶风县,107.900219,34.37541\n610326,眉县,107.749766,34.274246\n610327,陇县,106.864397,34.89305\n610328,千阳县,107.132441,34.642381\n610329,麟游县,107.793524,34.677902\n610330,凤县,106.515803,33.91091\n610331,太白县,107.319116,34.058401\n610400,咸阳市,108.709136,34.32987\n610402,秦都区,108.706272,34.329567\n610403,杨陵区,108.084731,34.272117\n610404,渭城区,108.737204,34.36195\n610422,三原县,108.940509,34.617381\n610423,泾阳县,108.842622,34.527114\n610424,乾县,108.239473,34.527551\n610425,礼泉县,108.425018,34.481764\n610426,永寿县,108.142311,34.691979\n610428,长武县,107.798757,35.205886\n610429,旬邑县,108.333986,35.111978\n610430,淳化县,108.580681,34.79925\n610431,武功县,108.200398,34.260203\n610481,兴平市,108.490475,34.29922\n610482,彬州市,,\n610500,渭南市,109.471094,34.52044\n610502,临渭区,109.510175,34.499314\n610503,华州区,109.775247,34.495915\n610522,潼关县,110.246349,34.544296\n610523,大荔县,109.941734,34.797259\n610524,合阳县,110.149453,35.237988\n610525,澄城县,109.93235,35.190245\n610526,蒲城县,109.586403,34.955562\n610527,白水县,109.590671,35.177451\n610528,富平县,109.18032,34.751077\n610581,韩城市,110.442846,35.476788\n610582,华阴市,110.092078,34.566079\n610600,延安市,109.494112,36.651381\n610602,宝塔区,109.48976,36.585472\n610603,安塞区,109.328842,36.863854\n610621,延长县,110.012334,36.579313\n610622,延川县,110.193514,36.878117\n610625,志丹县,108.768432,36.822194\n610626,吴起县,108.175933,36.927215\n610627,甘泉县,109.351019,36.276526\n610628,富县,109.379776,35.987953\n610629,洛川县,109.432369,35.761974\n610630,宜川县,110.168963,36.050178\n610631,黄龙县,109.840314,35.584743\n610632,黄陵县,109.262961,35.579427\n610681,子长市,,\n610700,汉中市,107.02305,33.067225\n610702,汉台区,107.031856,33.067771\n610703,南郑区,,\n610722,城固县,107.33393,33.157131\n610723,洋县,107.545836,33.222738\n610724,西乡县,107.766613,32.983101\n610725,勉县,106.673221,33.153553\n610726,宁强县,106.257171,32.829694\n610727,略阳县,106.156718,33.327281\n610728,镇巴县,107.895035,32.536704\n610729,留坝县,106.920808,33.617571\n610730,佛坪县,107.990538,33.524359\n610800,榆林市,109.734474,38.285369\n610802,榆阳区,109.721069,38.277046\n610803,横山区,109.294346,37.962208\n610822,府谷县,111.067276,39.028116\n610824,靖边县,108.793988,37.599438\n610825,定边县,107.601267,37.594612\n610826,绥德县,110.263362,37.50294\n610827,米脂县,110.183754,37.755416\n610828,佳县,110.491345,38.01951\n610829,吴堡县,110.739673,37.452067\n610830,清涧县,110.121209,37.088878\n610831,子洲县,110.03525,37.610683\n610881,神木市,,\n610900,安康市,109.029113,32.68481\n610902,汉滨区,109.026836,32.695172\n610921,汉阴县,108.508745,32.893026\n610922,石泉县,108.247886,33.038408\n610923,宁陕县,108.314283,33.310527\n610924,紫阳县,108.534228,32.520246\n610925,岚皋县,108.902049,32.307001\n610926,平利县,109.361864,32.388854\n610927,镇坪县,109.526873,31.883672\n610929,白河县,110.112629,32.809026\n610981,旬阳市,,\n611000,商洛市,109.91857,33.872726\n611002,商州区,109.941839,33.862599\n611021,洛南县,110.148508,34.090837\n611022,丹凤县,110.32733,33.695783\n611023,商南县,110.881807,33.530995\n611024,山阳县,109.882289,33.532172\n611025,镇安县,109.152892,33.423357\n611026,柞水县,109.114206,33.68611\n620000,甘肃省,103.826447,36.05956\n620100,兰州市,103.834303,36.061089\n620102,城关区,103.825307,36.057464\n620103,七里河区,103.785949,36.066146\n620104,西固区,103.627951,36.088552\n620105,安宁区,103.719054,36.104579\n620111,红古区,102.859323,36.345669\n620121,永登县,103.26038,36.736513\n620122,皋兰县,103.947377,36.332663\n620123,榆中县,104.112527,35.843056\n620200,嘉峪关市,98.289419,39.772554\n620300,金昌市,102.188117,38.520717\n620302,金川区,102.194015,38.521087\n620321,永昌县,101.984458,38.243434\n620400,白银市,104.138771,36.545261\n620402,白银区,104.148556,36.535398\n620403,平川区,104.825208,36.728304\n620421,靖远县,104.676774,36.571365\n620422,会宁县,105.053358,35.692823\n620423,景泰县,104.063091,37.183804\n620500,天水市,105.724979,34.580885\n620502,秦州区,105.724215,34.580888\n620503,麦积区,105.889556,34.570384\n620521,清水县,106.137293,34.749864\n620522,秦安县,105.674982,34.858916\n620523,甘谷县,105.340747,34.745486\n620524,武山县,104.890587,34.72139\n620525,张家川回族自治县,106.204517,34.988037\n620600,武威市,102.638201,37.928267\n620602,凉州区,102.642184,37.928224\n620621,民勤县,103.093791,38.62435\n620622,古浪县,102.897533,37.47012\n620623,天祝藏族自治县,103.141757,36.97174\n620700,张掖市,100.449913,38.925548\n620702,甘州区,100.415096,38.944662\n620721,肃南裕固族自治县,99.615601,38.836931\n620722,民乐县,100.812629,38.430347\n620723,临泽县,100.164283,39.152462\n620724,高台县,99.819519,39.378311\n620725,山丹县,101.088529,38.784505\n620800,平凉市,106.665061,35.542606\n620802,崆峒区,106.674767,35.542491\n620821,泾川县,107.36785,35.332666\n620822,灵台县,107.595874,35.070027\n620823,崇信县,107.025763,35.305596\n620825,庄浪县,106.036686,35.202385\n620826,静宁县,105.732556,35.521976\n620881,华亭市,,\n620900,酒泉市,98.493927,39.732795\n620902,肃州区,98.507843,39.744953\n620921,金塔县,98.901252,39.983955\n620922,瓜州县,95.782318,40.520538\n620923,肃北蒙古族自治县,94.876579,39.51245\n620924,阿克塞哈萨克族自治县,94.340204,39.633943\n620981,玉门市,97.045661,40.292106\n620982,敦煌市,94.661941,40.142089\n621000,庆阳市,107.643571,35.70898\n621002,西峰区,107.651077,35.730652\n621021,庆城县,107.881802,36.016299\n621022,环县,107.308501,36.568434\n621023,华池县,107.990062,36.461306\n621024,合水县,108.019554,35.819194\n621025,正宁县,108.359865,35.49178\n621026,宁县,107.928371,35.502176\n621027,镇原县,107.200832,35.677462\n621100,定西市,104.592225,35.606978\n621102,安定区,104.610668,35.580629\n621121,通渭县,105.24206,35.210831\n621122,陇西县,104.634983,35.00394\n621123,渭源县,104.215467,35.136755\n621124,临洮县,103.859565,35.394988\n621125,漳县,104.471572,34.848444\n621126,岷县,104.03688,34.438075\n621200,陇南市,104.960851,33.37068\n621202,武都区,104.926337,33.392211\n621221,成县,105.742424,33.75061\n621222,文县,104.683433,32.943815\n621223,宕昌县,104.393385,34.047261\n621224,康县,105.609169,33.329136\n621225,西和县,105.298756,34.014215\n621226,礼县,105.17864,34.189345\n621227,徽县,106.08778,33.768826\n621228,两当县,106.304966,33.908917\n622900,临夏回族自治州,103.210655,35.601352\n622901,临夏市,103.243021,35.604376\n622921,临夏县,103.039826,35.478722\n622922,康乐县,103.708354,35.370505\n622923,永靖县,103.285853,35.958306\n622924,广河县,103.575834,35.488051\n622925,和政县,103.350997,35.424603\n622926,东乡族自治县,103.389346,35.663752\n622927,积石山保安族东乡族撒拉族自治县,102.875843,35.71766\n623000,甘南藏族自治州,102.910995,34.983409\n623001,合作市,102.910484,35.000286\n623021,临潭县,103.353919,34.692747\n623022,卓尼县,103.507109,34.589588\n623023,舟曲县,104.251482,33.793631\n623024,迭部县,103.221869,34.055938\n623025,玛曲县,102.072698,33.997712\n623026,碌曲县,102.487327,34.590944\n623027,夏河县,102.521807,35.202503\n630000,青海省,101.780268,36.620939\n630100,西宁市,101.778223,36.617134\n630102,城东区,101.803717,36.599744\n630103,城中区,101.705298,36.545652\n630104,城西区,101.765843,36.628304\n630105,城北区,101.766228,36.650038\n630106,湟中区,,\n630121,大通回族土族自治县,101.685643,36.926954\n630123,湟源县,101.256464,36.682426\n630200,海东市,102.104287,36.502039\n630202,乐都区,102.401724,36.482058\n630203,平安区,102.108834,36.500563\n630222,民和回族土族自治县,102.830892,36.320321\n630223,互助土族自治县,101.959271,36.844248\n630224,化隆回族自治县,102.264143,36.094908\n630225,循化撒拉族自治县,102.489135,35.851152\n632200,海北藏族自治州,100.900997,36.954413\n632221,门源回族自治县,101.611539,37.388746\n632222,祁连县,100.253211,38.177112\n632223,海晏县,100.99426,36.896359\n632224,刚察县,100.145833,37.32547\n632300,黄南藏族自治州,102.015248,35.519548\n632301,同仁市,,\n632322,尖扎县,102.04014,35.943156\n632323,泽库县,101.466689,35.035313\n632324,河南蒙古族自治县,101.617503,34.734568\n632500,海南藏族自治州,100.622692,36.296529\n632521,共和县,100.620031,36.284107\n632522,同德县,100.578051,35.25479\n632523,贵德县,101.433391,36.040166\n632524,兴海县,99.987965,35.588612\n632525,贵南县,100.747503,35.586714\n632600,果洛藏族自治州,100.244808,34.471431\n632621,玛沁县,100.238888,34.477433\n632622,班玛县,100.737138,32.932723\n632623,甘德县,99.900923,33.969216\n632624,达日县,99.651392,33.74892\n632625,久治县,101.482831,33.429471\n632626,玛多县,98.209206,34.915946\n632700,玉树藏族自治州,97.091934,33.011674\n632701,玉树市,97.008784,32.993106\n632722,杂多县,95.300723,32.893185\n632723,称多县,97.110831,33.369218\n632724,治多县,95.61896,33.844956\n632725,囊谦县,96.48943,32.203432\n632726,曲麻莱县,95.797367,34.126428\n632800,海西蒙古族藏族自治州,97.369751,37.377139\n632801,格尔木市,94.928453,36.406367\n632802,德令哈市,97.360984,37.369436\n632803,茫崖市,,\n632821,乌兰县,98.480195,36.929749\n632822,都兰县,98.095844,36.302496\n632823,天峻县,99.022984,37.300851\n640000,宁夏回族自治区,106.259126,38.472641\n640100,银川市,106.230909,38.487193\n640104,兴庆区,106.28865,38.473609\n640105,西夏区,106.161106,38.502605\n640106,金凤区,106.239679,38.47436\n640121,永宁县,106.253145,38.277372\n640122,贺兰县,106.349861,38.554599\n640181,灵武市,106.340053,38.102655\n640200,石嘴山市,106.383303,38.983236\n640202,大武口区,106.367958,39.01918\n640205,惠农区,106.781176,39.239302\n640221,平罗县,106.523474,38.913544\n640300,吴忠市,106.198913,37.997428\n640302,利通区,106.212613,37.98349\n640303,红寺堡区,106.062113,37.425702\n640323,盐池县,107.407358,37.783205\n640324,同心县,105.895309,36.95449\n640381,青铜峡市,106.078817,38.021302\n640400,固原市,106.24261,36.015855\n640402,原州区,106.287781,36.003739\n640422,西吉县,105.729085,35.963912\n640423,隆德县,106.111595,35.625914\n640424,泾源县,106.330646,35.498159\n640425,彭阳县,106.631809,35.858815\n640500,中卫市,105.196902,37.499972\n640502,沙坡头区,105.173721,37.516883\n640521,中宁县,105.685218,37.491546\n640522,海原县,105.643487,36.565033\n650000,新疆维吾尔自治区,87.627704,43.793026\n650100,乌鲁木齐市,87.616848,43.825592\n650102,天山区,87.631676,43.794399\n650103,沙依巴克区,87.598195,43.800939\n650104,新市区,87.569431,43.855378\n650105,水磨沟区,87.642481,43.832459\n650106,头屯河区,87.428141,43.877664\n650107,达坂城区,88.311099,43.363668\n650109,米东区,87.655935,43.974784\n650121,乌鲁木齐县,87.409417,43.47136\n650200,克拉玛依市,84.889207,45.579888\n650202,独山子区,84.886974,44.328095\n650203,克拉玛依区,84.867844,45.602525\n650204,白碱滩区,85.131696,45.687854\n650205,乌尔禾区,85.693742,46.089148\n650400,吐鲁番市,89.189752,42.951303\n650402,高昌区,89.185877,42.942327\n650421,鄯善县,90.21333,42.868744\n650422,托克逊县,88.653827,42.792526\n650500,哈密市,93.515224,42.819541\n650502,伊州区,93.514797,42.827254\n650521,巴里坤哈萨克自治县,93.010383,43.599929\n650522,伊吾县,94.697074,43.254978\n652300,昌吉回族自治州,87.308224,44.011182\n652301,昌吉市,87.267532,44.014435\n652302,阜康市,87.952991,44.164402\n652323,呼图壁县,86.871584,44.179361\n652324,玛纳斯县,86.20368,44.284722\n652325,奇台县,89.593967,44.022066\n652327,吉木萨尔县,89.180437,44.000497\n652328,木垒哈萨克自治县,90.286028,43.834689\n652700,博尔塔拉蒙古自治州,82.066363,44.906039\n652701,博乐市,82.051004,44.853869\n652702,阿拉山口市,82.559396,45.172227\n652722,精河县,82.890656,44.599393\n652723,温泉县,81.024816,44.968856\n652800,巴音郭楞蒙古自治州,86.145297,41.764115\n652801,库尔勒市,86.174633,41.725891\n652822,轮台县,84.252156,41.777702\n652823,尉犁县,86.261321,41.343933\n652824,若羌县,88.167152,39.023241\n652825,且末县,85.529702,38.145485\n652826,焉耆回族自治县,86.574067,42.059759\n652827,和静县,86.384065,42.323625\n652828,和硕县,86.876799,42.284331\n652829,博湖县,86.631997,41.980152\n652900,阿克苏地区,80.260605,41.168779\n652901,阿克苏市,80.263387,41.167548\n652902,库车市,,\n652922,温宿县,80.238959,41.276688\n652924,沙雅县,82.781818,41.221666\n652925,新和县,82.618736,41.551206\n652926,拜城县,81.85148,41.795912\n652927,乌什县,79.224616,41.222319\n652928,阿瓦提县,80.375053,40.643647\n652929,柯坪县,79.054497,40.501936\n653000,克孜勒苏柯尔克孜自治州,76.167819,39.714526\n653001,阿图什市,76.1684,39.71616\n653022,阿克陶县,75.947396,39.147785\n653023,阿合奇县,78.446253,40.936936\n653024,乌恰县,75.259227,39.71931\n653100,喀什地区,75.989741,39.47046\n653101,喀什市,75.99379,39.467685\n653121,疏附县,75.862813,39.375043\n653122,疏勒县,76.048139,39.401384\n653123,英吉沙县,76.175729,38.930381\n653124,泽普县,77.259675,38.18529\n653125,莎车县,77.245761,38.41422\n653126,叶城县,77.413836,37.882989\n653127,麦盖提县,77.610125,38.898001\n653128,岳普湖县,76.8212,39.2198\n653129,伽师县,76.723719,39.488181\n653130,巴楚县,78.549296,39.785155\n653131,塔什库尔干塔吉克自治县,75.229889,37.772094\n653200,和田地区,79.922211,37.114157\n653201,和田市,79.913534,37.112148\n653221,和田县,79.81907,37.120031\n653222,墨玉县,79.728683,37.277143\n653223,皮山县,78.283669,37.62145\n653224,洛浦县,80.188986,37.073667\n653225,策勒县,80.806159,36.998335\n653226,于田县,81.677418,36.85708\n653227,民丰县,82.695861,37.06408\n653228,和康县,,\n653229,和安县,,\n654000,伊犁哈萨克自治州,81.324136,43.916823\n654002,伊宁市,81.27795,43.908558\n654003,奎屯市,84.903267,44.426529\n654004,霍尔果斯市,80.411271,44.213941\n654021,伊宁县,81.52745,43.977119\n654022,察布查尔锡伯自治县,81.151337,43.840726\n654023,霍城县,80.87898,44.055984\n654024,巩留县,82.231718,43.482628\n654025,新源县,83.232848,43.433896\n654026,昭苏县,81.130974,43.157293\n654027,特克斯县,81.836206,43.217183\n654028,尼勒克县,82.511809,43.800247\n654200,塔城地区,82.980316,46.745364\n654201,塔城市,82.986978,46.751428\n654202,乌苏市,84.713396,44.41881\n654203,沙湾市,,\n654221,额敏县,83.628303,46.524673\n654224,托里县,83.60695,45.947638\n654225,裕民县,82.982667,46.201104\n654226,和布克赛尔蒙古自治县,85.728328,46.793235\n654300,阿勒泰地区,88.141253,47.844924\n654301,阿勒泰市,88.131842,47.827308\n654321,布尔津县,86.874923,47.702163\n654322,富蕴县,89.525504,46.994115\n654323,福海县,87.486703,47.111918\n654324,哈巴河县,86.418621,48.060846\n654325,青河县,90.37555,46.679113\n654326,吉木乃县,85.874096,47.443101\n659001,石河子市,86.080602,44.306097\n659002,阿拉尔市,81.280527,40.547653\n659003,图木舒克市,79.073963,39.868965\n659004,五家渠市,87.54324,44.166756\n659005,北屯市,,\n659006,铁门关市,85.501217,41.82725\n659007,双河市,,\n659008,可克达拉市,,\n659009,昆玉市,,\n659010,胡杨河市,,\n659011,新星市,,\n659012,白杨市,,\n710000,台湾省,121.509062,25.044332\n810000,香港特别行政区,114.171203,22.277468\n820000,澳门特别行政区,113.543028,22.186835";
var _M0FP28Cici02216cnaddr14history__table = "110103,崇文区,1981,2010,110101,\n110104,宣武区,1981,2010,110102,\n110110,燕山区,1981,1986,110111,\n110221,昌平县,1981,1999,110114,\n110222,顺义县,1981,1998,110113,\n110223,通县,1981,1997,110112,\n110224,大兴县,1981,2001,110115,\n110225,房山县,1981,1986,110111,\n110226,平谷县,1981,2001,110117,\n110227,怀柔县,1981,2001,110116,\n110228,密云县,1981,2015,110118,\n110229,延庆县,1981,2015,110119,\n120107,塘沽区,1981,2009,120116,\n120108,汉沽区,1981,2009,120116,\n120109,大港区,1981,2009,120116,\n120110,东郊区,1981,1992,120110,\n120111,西郊区,1981,1992,120111,\n120112,南郊区,1981,1992,120112,\n120113,北郊区,1981,1992,120113,\n120221,宁河县,1981,2015,120117,\n120222,武清县,1981,2000,120114,\n120223,静海县,1981,2015,120118,\n120224,宝坻县,1981,2001,120115,\n120225,蓟县,1981,2016,120119,\n130103,桥东区,1983,2014,130100,130102;130104\n130106,郊区,1983,2001,130100,130102;130104;130105;130108\n130107,井陉矿区,1983,1989,130121,\n130122,获鹿县,1983,1994,130110,\n130124,栾城县,1986,2014,130111,\n130182,藁城市,1993,2014,130109,\n130185,鹿泉市,1994,2014,130110,\n130204,东矿区,1983,1995,130204,\n130206,新区,1983,2002,130208,\n130221,丰润县,1983,2002,130208,\n130222,丰南县,1983,1994,130207,\n130223,滦县,1983,2018,130284,\n130226,迁安县,1983,1996,130283,\n130228,遵化县,1983,1992,130281,\n130230,唐海县,1983,2012,130209,\n130282,丰南市,1994,2002,130207,\n130305,郊区,1983,1984,130300,130302;130303;130304\n130321,青龙县,1983,1986,130321,\n130323,抚宁县,1983,2015,130300,130302;130304;130306\n130405,郊区,1983,1986,130400,130402;130403;130404\n130421,邯郸县,1983,2016,130400,130402;130403\n130422,武安县,1986,1988,130481,\n130428,肥乡县,1993,2016,130407,\n130429,永年县,1993,2016,130400,130403;130408\n130430,丘县,1993,1996,130430,\n130502,桥东区,1983,2020,130502,\n130503,桥西区,1983,2020,130503,\n130504,郊区,1983,1988,130500,130502;130503\n130521,邢台县,1986,2020,130500,130502;130503\n130526,任县,1993,2020,130505,\n130527,南和县,1993,2020,130506,\n130602,新市区,1983,2015,130602,\n130603,北市区,1983,2015,130606,\n130604,南市区,1983,2015,130606,\n130605,郊区,1983,1987,130600,130602;130606\n130621,满城县,1983,2015,130607,\n130622,清苑县,1986,2015,130608,\n130625,徐水县,1994,2015,130609,\n130704,茶坊区,1983,1989,130700,130702;130703\n130707,庞家堡区,1983,1989,130700,130702;130703;130705\n130721,宣化县,1983,2016,130700,130702;130703;130705\n130729,万全县,1993,2016,130708,\n130733,崇礼县,1993,2016,130709,\n130823,平泉县,1993,2017,130881,\n130904,郊区,1983,1997,130900,130902;130903\n131021,三河县,1988,1993,131082,\n131027,霸县,1988,1990,131081,\n131181,冀州市,1996,2016,131103,\n132100,邯郸地区,1981,1993,130400,\n132101,邯郸市,1981,1983,130400,130402;130403;130404;130406\n132121,大名县,1981,1993,130425,\n132122,魏县,1981,1993,130434,\n132123,曲周县,1981,1993,130435,\n132124,丘县,1981,1993,130430,\n132125,鸡泽县,1981,1993,130431,\n132126,肥乡县,1981,1993,130407,\n132127,广平县,1981,1993,130432,\n132128,成安县,1981,1993,130424,\n132129,临漳县,1981,1993,130423,\n132130,磁县,1981,1993,130427,\n132131,武安县,1981,1986,130481,\n132132,涉县,1981,1993,130426,\n132133,永年县,1981,1993,130400,130403;130408\n132134,邯郸县,1981,1983,130400,130402;130403\n132135,馆陶县,1981,1993,130433,\n132200,邢台地区,1981,1993,130500,\n132201,南宫市,1986,1993,130581,\n132201,邢台市,1981,1983,130500,130502;130503\n132202,沙河市,1987,1993,130582,\n132221,邢台县,1981,1986,130500,130502;130503\n132222,沙河县,1981,1987,130582,\n132223,临城县,1981,1993,130522,\n132224,内丘县,1981,1993,130523,\n132225,柏乡县,1981,1993,130524,\n132226,隆尧县,1981,1993,130525,\n132227,任县,1981,1993,130505,\n132228,南和县,1981,1993,130506,\n132229,宁晋县,1981,1993,130528,\n132230,南宫县,1981,1986,130581,\n132231,巨鹿县,1981,1993,130529,\n132232,新河县,1981,1993,130530,\n132233,广宗县,1981,1993,130531,\n132234,平乡县,1981,1993,130532,\n132235,威县,1981,1993,130533,\n132236,清河县,1981,1993,130534,\n132237,临西县,1981,1993,130535,\n132300,石家庄地区,1981,1993,130100,\n132301,辛集市,1986,1993,130181,\n132302,藁城市,1989,1993,130109,\n132303,晋州市,1991,1993,130183,\n132304,新乐市,1992,1993,130184,\n132321,束鹿县,1981,1986,130181,\n132322,晋县,1981,1991,130183,\n132323,深泽县,1981,1993,130128,\n132324,无极县,1981,1993,130130,\n132325,藁城县,1981,1989,130109,\n132326,赵县,1981,1993,130133,\n132327,栾城县,1981,1986,130111,\n132328,正定县,1981,1986,130123,\n132329,新乐县,1981,1992,130184,\n132330,高邑县,1981,1993,130127,\n132331,元氏县,1981,1993,130132,\n132332,赞皇县,1981,1993,130129,\n132333,井陉县,1981,1983,130121,\n132334,获鹿县,1981,1983,130110,\n132335,平山县,1981,1993,130131,\n132336,灵寿县,1981,1993,130126,\n132337,行唐县,1981,1993,130125,\n132400,保定地区,1981,1994,130600,\n132401,定州市,1986,1994,130682,\n132401,保定市,1981,1983,130600,130602;130606\n132402,涿州市,1986,1994,130681,\n132403,安国市,1991,1994,130683,\n132404,高碑店市,1993,1994,130684,\n132421,易县,1981,1994,130633,\n132422,满城县,1981,1983,130607,\n132423,徐水县,1981,1994,130609,\n132424,涞源县,1981,1994,130630,\n132425,定兴县,1981,1994,130626,\n132426,顺平县,1993,1994,130636,\n132426,完县,1981,1993,130636,\n132427,唐县,1981,1994,130627,\n132428,望都县,1981,1994,130631,\n132429,涞水县,1981,1994,130623,\n132430,涿县,1981,1986,130681,\n132431,清苑县,1981,1986,130608,\n132432,高阳县,1981,1994,130628,\n132433,安新县,1981,1994,130632,\n132434,雄县,1981,1994,130638,\n132435,容城县,1981,1994,130629,\n132436,新城县,1981,1993,130684,\n132437,曲阳县,1981,1994,130634,\n132438,阜平县,1981,1994,130624,\n132439,定县,1981,1986,130682,\n132440,安国县,1981,1991,130683,\n132441,博野县,1981,1994,130637,\n132442,蠡县,1981,1994,130635,\n132500,张家口地区,1981,1993,130700,\n132501,张家口市,1981,1983,130700,130702;130703;130705;130706\n132521,张北县,1981,1993,130722,\n132522,康保县,1981,1993,130723,\n132523,沽源县,1981,1993,130724,\n132524,尚义县,1981,1993,130725,\n132525,蔚县,1981,1993,130726,\n132526,阳原县,1981,1993,130727,\n132527,怀安县,1981,1993,130728,\n132528,万全县,1981,1993,130708,\n132529,怀来县,1981,1993,130730,\n132530,涿鹿县,1981,1993,130731,\n132531,宣化县,1981,1983,130700,130702;130703;130705\n132532,赤城县,1981,1993,130732,\n132533,崇礼县,1981,1993,130709,\n132600,承德地区,1981,1993,130800,\n132601,承德市,1981,1983,130800,130802;130803;130804\n132621,青龙县,1981,1983,130321,\n132622,宽城满族自治县,1989,1993,130827,\n132622,宽城县,1981,1989,130827,\n132623,兴隆县,1981,1993,130822,\n132624,平泉县,1981,1993,130881,\n132625,承德县,1981,1983,130821,\n132626,滦平县,1981,1993,130824,\n132627,丰宁满族自治县,1986,1993,130826,\n132627,丰宁县,1981,1986,130826,\n132628,隆化县,1981,1993,130825,\n132629,围场满族蒙古族自治县,1989,1993,130828,\n132629,围场县,1981,1989,130828,\n132700,唐山地区,1981,1983,130209,\n132701,秦皇岛市,1981,1983,130300,130302;130303;130304\n132721,丰润县,1981,1983,130208,\n132722,丰南县,1981,1983,130207,\n132723,滦县,1981,1983,130284,\n132724,滦南县,1981,1983,130224,\n132725,乐亭县,1981,1983,130225,\n132726,昌黎县,1981,1983,130322,\n132727,抚宁县,1981,1983,130300,130302;130304;130306\n132728,卢龙县,1981,1983,130324,\n132729,迁安县,1981,1983,130283,\n132730,迁西县,1981,1983,130227,\n132731,遵化县,1981,1983,130281,\n132732,玉田县,1981,1983,130229,\n132733,唐海县,1982,1983,130209,\n132800,廊坊地区,1981,1988,131000,\n132801,廊坊市,1981,1988,131002,\n132821,三河县,1981,1988,131082,\n132822,大厂回族自治县,1981,1988,131028,\n132823,香河县,1981,1988,131024,\n132824,安次县,1981,1983,131002,\n132825,永清县,1981,1988,131023,\n132826,固安县,1981,1988,131022,\n132827,霸县,1981,1988,131081,\n132828,文安县,1981,1988,131026,\n132829,大城县,1981,1988,131025,\n132900,沧州地区,1981,1993,130900,\n132901,沧州市,1981,1983,130900,130902;130903\n132902,泊头市,1982,1993,130981,\n132903,任丘市,1986,1993,130982,\n132904,黄骅市,1989,1993,130983,\n132905,河间市,1990,1993,130984,\n132921,沧县,1981,1983,130921,\n132922,河间县,1981,1990,130984,\n132923,肃宁县,1981,1993,130926,\n132924,献县,1981,1993,130929,\n132925,交河县,1981,1983,130981,\n132926,吴桥县,1981,1993,130928,\n132927,东光县,1981,1993,130923,\n132928,南皮县,1981,1993,130927,\n132929,盐山县,1981,1993,130925,\n132930,黄骅县,1981,1989,130983,\n132931,孟村回族自治县,1981,1993,130930,\n132932,青县,1981,1986,130922,\n132933,任丘县,1981,1986,130982,\n132934,海兴县,1981,1993,130924,\n133000,衡水地区,1981,1996,131100,\n133001,衡水市,1982,1996,131102,\n133002,冀州市,1993,1996,131103,\n133003,深州市,1994,1996,131182,\n133021,衡水县,1981,1983,131102,\n133022,冀县,1981,1993,131103,\n133023,枣强县,1981,1996,131121,\n133024,武邑县,1981,1996,131122,\n133025,深县,1981,1994,131182,\n133026,武强县,1981,1996,131123,\n133027,饶阳县,1981,1996,131124,\n133028,安平县,1981,1996,131125,\n133029,故城县,1981,1996,131126,\n133030,景县,1981,1996,131127,\n133031,阜城县,1981,1996,131128,\n139001,武安市,1988,1990,130481,\n140102,南城区,1983,1997,140100,140105;140106\n140103,北城区,1983,1997,140100,140107;140108\n140104,河西区,1983,1997,140100,140109;140110\n140111,古交工矿区,1983,1988,140181,\n140112,南郊区,1983,1997,140100,140105;140106;140107;140110\n140113,北郊区,1983,1997,140100,140107;140108;140109\n140202,城区,1983,2018,140200,140213;140214\n140203,矿区,1983,2018,140214,\n140211,南郊区,1983,2018,140200,140212;140213;140214\n140227,大同县,1993,2018,140215,\n140402,城区,1983,2018,140403,\n140411,郊区,1983,2018,140403,\n140421,长治县,1983,2018,140404,\n140422,潞城县,1983,1994,140406,\n140424,屯留县,1985,2018,140405,\n140481,潞城市,1994,2018,140406,\n140511,郊区,1985,1996,140525,\n140523,高平县,1985,1993,140581,\n140624,怀仁县,1993,2018,140681,\n140726,太谷县,1999,2019,140703,\n142100,雁北地区,1981,1993,140000,140200;140600\n142121,阳高县,1981,1993,140221,\n142122,天镇县,1981,1993,140222,\n142123,广灵县,1981,1993,140223,\n142124,灵丘县,1981,1993,140224,\n142125,浑源县,1981,1993,140225,\n142126,应县,1981,1993,140622,\n142127,山阴县,1981,1988,140621,\n142128,朔县,1981,1988,140602,\n142129,平鲁县,1981,1988,140603,\n142130,左云县,1981,1993,140226,\n142131,右玉县,1981,1993,140623,\n142132,大同县,1981,1993,140215,\n142133,怀仁县,1981,1993,140681,\n142200,忻州地区,1983,2000,140900,\n142200,忻县地区,1981,1983,140900,\n142201,忻州市,1983,2000,140902,\n142202,原平市,1993,2000,140981,\n142221,忻县,1981,1983,140902,\n142222,定襄县,1983,2000,140921,\n142222,定襄县,1981,1983,140921,\n142223,五台县,1983,2000,140922,\n142223,五台县,1981,1983,140922,\n142224,原平县,1983,1993,140981,\n142224,原平县,1981,1983,140981,\n142225,代县,1983,2000,140923,\n142225,代县,1981,1983,140923,\n142226,繁峙县,1983,2000,140924,\n142226,繁峙县,1981,1983,140924,\n142227,宁武县,1983,2000,140925,\n142227,宁武县,1981,1983,140925,\n142228,静乐县,1983,2000,140926,\n142228,静乐县,1981,1983,140926,\n142229,神池县,1983,2000,140927,\n142229,神池县,1981,1983,140927,\n142230,五寨县,1983,2000,140928,\n142230,五寨县,1981,1983,140928,\n142231,岢岚县,1983,2000,140929,\n142231,岢岚县,1981,1983,140929,\n142232,河曲县,1983,2000,140930,\n142232,河曲县,1981,1983,140930,\n142233,保德县,1983,2000,140931,\n142233,保德县,1981,1983,140931,\n142234,偏关县,1983,2000,140932,\n142234,偏关县,1981,1983,140932,\n142300,吕梁地区,1981,2003,141100,\n142301,孝义市,1992,2003,141181,\n142302,离石市,1996,2003,141102,\n142303,汾阳市,1996,2003,141182,\n142321,汾阳县,1981,1996,141182,\n142322,文水县,1981,2003,141121,\n142323,交城县,1981,2003,141122,\n142324,孝义县,1981,1992,141181,\n142325,兴县,1981,2003,141123,\n142326,临县,1981,2003,141124,\n142327,柳林县,1981,2003,141125,\n142328,石楼县,1981,2003,141126,\n142329,岚县,1981,2003,141127,\n142330,方山县,1981,2003,141128,\n142331,离石县,1981,1996,141102,\n142332,中阳县,1981,2003,141129,\n142333,交口县,1981,2003,141130,\n142400,晋中地区,1981,1999,140700,\n142401,榆次市,1981,1999,140702,\n142402,介休市,1992,1999,140781,\n142421,榆社县,1981,1999,140721,\n142422,左权县,1981,1999,140722,\n142423,和顺县,1981,1999,140723,\n142424,昔阳县,1981,1999,140724,\n142425,平定县,1981,1983,140321,\n142426,盂县,1981,1983,140322,\n142427,寿阳县,1981,1999,140725,\n142428,榆次县,1981,1983,140702,\n142429,太谷县,1981,1999,140703,\n142430,祁县,1981,1999,140727,\n142431,平遥县,1981,1999,140728,\n142432,介休县,1981,1992,140781,\n142433,灵石县,1981,1999,140729,\n142500,晋东南地区,1981,1985,140000,140500;140400\n142501,晋城市,1983,1985,140500,140502;140525\n142521,长治县,1981,1983,140404,\n142522,潞城县,1981,1983,140406,\n142523,屯留县,1981,1985,140405,\n142524,长子县,1981,1985,140428,\n142525,沁水县,1981,1985,140521,\n142526,阳城县,1981,1985,140522,\n142527,晋城县,1981,1983,140500,140502;140525\n142528,高平县,1981,1985,140581,\n142529,陵川县,1981,1985,140524,\n142530,壶关县,1981,1985,140427,\n142531,平顺县,1981,1985,140425,\n142532,黎城县,1981,1985,140426,\n142533,武乡县,1981,1985,140429,\n142534,襄垣县,1981,1985,140423,\n142535,沁县,1981,1985,140430,\n142536,沁源县,1981,1985,140431,\n142600,临汾地区,1981,2000,141000,\n142601,临汾市,1981,2000,141002,\n142602,侯马市,1981,2000,141081,\n142603,霍州市,1989,2000,141082,\n142621,曲沃县,1981,2000,141021,\n142622,翼城县,1981,2000,141022,\n142623,襄汾县,1981,2000,141023,\n142624,临汾县,1981,1983,141002,\n142625,洪洞县,1981,2000,141024,\n142626,霍县,1981,1989,141082,\n142627,古县,1981,2000,141025,\n142628,安泽县,1981,2000,141026,\n142629,浮山县,1981,2000,141027,\n142630,吉县,1981,2000,141028,\n142631,乡宁县,1981,2000,141029,\n142632,蒲县,1981,2000,141033,\n142633,大宁县,1981,2000,141030,\n142634,永和县,1981,2000,141032,\n142635,隰县,1981,2000,141031,\n142636,汾西县,1981,2000,141034,\n142700,运城地区,1981,2000,140800,\n142701,运城市,1983,2000,140802,\n142702,永济市,1994,2000,140881,\n142703,河津市,1994,2000,140882,\n142721,运城县,1981,1983,140802,\n142722,永济县,1981,1994,140881,\n142723,芮城县,1981,2000,140830,\n142724,临猗县,1981,2000,140821,\n142725,万荣县,1981,2000,140822,\n142726,新绛县,1981,2000,140825,\n142727,稷山县,1981,2000,140824,\n142728,河津县,1981,1994,140882,\n142729,闻喜县,1981,2000,140823,\n142730,夏县,1981,2000,140828,\n142731,绛县,1981,2000,140826,\n142732,平陆县,1981,2000,140829,\n142733,垣曲县,1981,2000,140827,\n149001,古交市,1988,1990,140181,\n150105,郊区,1983,2000,150100,150102;150103;150104;150105\n150205,石拐矿区,1983,1999,150205,\n150207,郊区,1983,1999,150207,\n150404,郊区,1983,1993,150404,\n152100,呼伦贝尔盟,1981,2001,150700,\n152101,海拉尔市,1981,2001,150702,\n152102,满洲里市,1981,2001,150781,\n152103,扎兰屯市,1983,2001,150783,\n152104,牙克石市,1983,2001,150782,\n152105,根河市,1994,2001,150785,\n152106,额尔古纳市,1994,2001,150784,\n152121,布特哈旗,1981,1983,150783,\n152122,阿荣旗,1981,2001,150721,\n152123,莫力达瓦达斡尔族自治旗,1981,2001,150722,\n152124,喜桂图旗,1981,1983,150782,\n152125,额尔古纳右旗,1981,1994,150784,\n152126,额尔古纳左旗,1981,1994,150785,\n152127,鄂伦春自治旗,1981,2001,150723,\n152128,鄂温克族自治旗,1981,2001,150724,\n152129,新巴尔虎右旗,1981,2001,150727,\n152130,新巴尔虎左旗,1981,2001,150726,\n152131,陈巴尔虎旗,1981,2001,150725,\n152300,哲里木盟,1981,1999,150500,\n152301,通辽市,1981,1999,150502,\n152302,霍林郭勒市,1985,1999,150581,\n152321,通辽县,1981,1986,150502,\n152322,科尔沁左翼中旗,1981,1999,150521,\n152323,科尔沁左翼后旗,1981,1999,150522,\n152324,开鲁县,1981,1999,150523,\n152325,库伦旗,1981,1999,150524,\n152326,奈曼旗,1981,1999,150525,\n152327,扎鲁特旗,1981,1999,150526,\n152400,昭乌达盟,1981,1983,150400,\n152401,赤峰市,1981,1983,150400,150402;150403\n152421,阿鲁科尔沁旗,1981,1983,150421,\n152422,巴林左旗,1981,1983,150422,\n152423,巴林右旗,1981,1983,150423,\n152424,林西县,1981,1983,150424,\n152425,克什克腾旗,1981,1983,150425,\n152426,翁牛特旗,1981,1983,150426,\n152427,赤峰县,1981,1983,150400,150402;150403;150404\n152428,喀喇沁旗,1981,1983,150428,\n152429,宁城县,1981,1983,150429,\n152430,敖汉旗,1981,1983,150430,\n152521,阿巴哈纳尔旗,1981,1983,152502,\n152600,乌兰察布盟,1981,2003,150900,\n152601,集宁市,1981,2003,150902,\n152602,丰镇市,1990,2003,150981,\n152621,武川县,1981,1996,150125,\n152622,和林格尔县,1981,1995,150123,\n152623,清水河县,1981,1995,150124,\n152624,卓资县,1981,2003,150921,\n152625,化德县,1981,2003,150922,\n152626,商都县,1981,2003,150923,\n152627,兴和县,1981,2003,150924,\n152628,丰镇县,1981,1990,150981,\n152629,凉城县,1981,2003,150925,\n152630,察哈尔右翼前旗,1981,2003,150926,\n152631,察哈尔右翼中旗,1981,2003,150927,\n152632,察哈尔右翼后旗,1981,2003,150928,\n152633,达尔罕茂明安联合旗,1981,1996,150223,\n152634,四子王旗,1981,2003,150929,\n152700,伊克昭盟,1981,2001,150600,\n152701,东胜市,1983,2001,150602,\n152721,东胜县,1981,1983,150602,\n152722,达拉特旗,1981,2001,150621,\n152723,准格尔旗,1981,2001,150622,\n152724,鄂托克前旗,1981,2001,150623,\n152725,鄂托克旗,1981,2001,150624,\n152726,杭锦旗,1981,2001,150625,\n152727,乌审旗,1981,2001,150626,\n152728,伊金霍洛旗,1981,2001,150627,\n152800,巴彦淖尔盟,1981,2003,150800,\n152801,临河市,1984,2003,150802,\n152821,临河县,1981,1984,150802,\n152822,五原县,1981,2003,150821,\n152823,磴口县,1981,2003,150822,\n152824,乌拉特前旗,1981,2003,150823,\n152825,乌拉特中旗,1981,2003,150824,\n152826,乌拉特后旗,1981,2003,150825,\n152827,杭锦后旗,1981,2003,150826,\n210112,东陵区,1983,2014,210112,\n210113,新城子区,1983,2006,210113,\n210121,新民县,1981,1993,210181,\n210122,辽中县,1981,2016,210115,\n210219,瓦房店市,1985,1986,210281,\n210221,金县,1981,1987,210213,\n210222,新金县,1981,1991,210214,\n210223,复县,1981,1985,210281,\n210225,庄河县,1981,1992,210283,\n210282,普兰店市,1991,2015,210214,\n210311,旧堡区,1984,1996,210311,\n210311,郊区,1983,1984,210311,\n210319,海城市,1985,1986,210381,\n210322,海城县,1981,1985,210381,\n210403,露天区,1983,1999,210403,\n210411,郊区,1983,1988,210411,\n210422,新宾县,1981,1985,210422,\n210423,清原县,1981,1989,210423,\n210511,立新区,1983,1984,210500,210502;210503;210504;210505\n210521,本溪县,1981,1989,210521,\n210522,桓仁县,1981,1989,210522,\n210621,凤城满族自治县,1985,1994,210682,\n210621,凤城县,1981,1985,210682,\n210622,岫岩满族自治县,1985,1992,210323,\n210622,岫岩县,1981,1985,210323,\n210623,东沟县,1981,1993,210681,\n210624,宽甸县,1981,1989,210624,\n210704,南票区,1983,1989,211404,\n210705,葫芦岛区,1983,1989,211403,\n210719,锦西市,1985,1986,211400,211402;211403;211404\n210721,锦西县,1981,1985,211400,211402;211403;211404\n210722,兴城县,1981,1986,211481,\n210723,绥中县,1981,1989,211421,\n210724,锦县,1981,1993,210781,\n210725,北镇满族自治县,1989,1995,210782,\n210725,北镇县,1981,1989,210782,\n210782,北宁市,1995,2006,210782,\n210811,郊区,1983,1984,210811,\n210812,鲅鱼圈区,1984,1986,210804,\n210821,营口县,1981,1992,210882,\n210822,盘山县,1981,1984,211122,\n210823,大洼县,1981,1984,211104,\n210824,盖县,1981,1992,210881,\n210911,郊区,1983,1984,210911,\n211011,郊区,1983,1984,211011,\n211022,灯塔县,1981,1996,211081,\n211102,盘山区,1984,1986,211102,\n211111,郊区,1984,1986,211122,\n211121,大洼县,1984,2016,211104,\n211203,铁法区,1984,1986,211281,\n211222,开原县,1984,1988,211282,\n211225,康平县,1984,1992,210123,\n211226,法库县,1984,1992,210124,\n211281,铁法市,1990,2002,211281,\n211319,北票市,1985,1986,211381,\n211323,凌源县,1984,1991,211382,\n211325,建昌县,1984,1989,211422,\n211326,北票县,1984,1985,211381,\n211400,锦西市,1989,1994,211400,\n211403,葫芦岛区,1989,1994,211403,\n212100,铁岭地区,1981,1984,211200,\n212101,铁岭市,1981,1984,211202,\n212102,铁法市,1981,1984,211281,\n212121,铁岭县,1981,1984,211221,\n212122,开原县,1981,1984,211200,211204;211282\n212123,西丰县,1981,1984,211223,\n212124,昌图县,1981,1984,211224,\n212125,康平县,1981,1984,210123,\n212126,法库县,1981,1984,210124,\n212200,朝阳地区,1981,1984,211300,\n212201,朝阳市,1981,1984,211300,211302;211303\n212221,朝阳县,1981,1984,211321,\n212222,建平县,1981,1984,211322,\n212223,凌源县,1981,1984,211382,\n212224,喀喇沁左翼蒙古族自治县,1981,1984,211324,\n212225,建昌县,1981,1984,211422,\n212226,北票县,1981,1984,211381,\n219001,瓦房店市,1986,1990,210281,\n219002,海城市,1986,1990,210381,\n219003,锦西市,1986,1989,211400,211402;211403;211404\n219004,兴城市,1986,1990,211481,\n219005,铁法市,1986,1990,211281,\n219006,北票市,1986,1990,211381,\n219007,开原市,1988,1990,211282,\n220105,二道河子区,1983,1995,220105,\n220111,郊区,1983,1995,220100,220102;220103;220104;220105;220106\n220121,榆树县,1983,1990,220182,\n220121,榆树县,1981,1982,220182,\n220123,九台县,1983,1988,220113,\n220123,九台县,1981,1982,220113,\n220124,德惠县,1983,1994,220183,\n220124,德惠县,1981,1982,220183,\n220125,双阳县,1983,1995,220100,220105;220112\n220125,双阳县,1981,1982,220100,220105;220112\n220181,九台市,1990,2014,220113,\n220211,郊区,1983,1992,220200,220202;220203;220204;220211\n220222,舒兰县,1983,1992,220283,\n220222,舒兰县,1981,1982,220283,\n220223,磐石县,1983,1995,220284,\n220223,磐石县,1981,1982,220284,\n220224,蛟河县,1983,1989,220281,\n220224,蛟河县,1981,1982,220281,\n220225,桦甸县,1983,1988,220282,\n220225,桦甸县,1981,1982,220282,\n220319,公主岭市,1985,1988,220184,\n220321,怀德县,1983,1985,220184,\n220323,伊通县,1983,1988,220323,\n220324,双辽县,1983,1996,220382,\n220381,公主岭市,1990,2020,220184,\n220519,梅河口市,1985,1988,220581,\n220522,集安县,1985,1988,220582,\n220600,浑江市,1985,1994,220600,\n220602,八道江区,1994,2010,220602,\n220602,八道江区,1986,1994,220602,\n220603,三岔子区,1994,1995,220605,\n220603,三岔子区,1986,1994,220605,\n220604,临江区,1986,1992,220681,\n220624,临江县,1992,1993,220681,\n220625,江源县,1995,2006,220605,\n220702,扶余区,1992,1995,220700,220702;220781\n220724,扶余县,1995,2013,220781,\n222100,四平地区,1981,1983,220300,\n222101,四平市,1981,1983,220300,220302;220303\n222102,辽源市,1981,1983,220400,220402;220403;220422\n222121,怀德县,1981,1983,220184,\n222122,梨树县,1981,1983,220322,\n222123,伊通县,1981,1983,220323,\n222124,东丰县,1981,1983,220421,\n222125,双辽县,1981,1983,220382,\n222200,通化地区,1981,1985,220500,\n222201,通化市,1981,1985,220500,\n222202,浑江市,1981,1985,220600,220602;220605;220681\n222221,海龙县,1981,1985,220581,\n222222,通化县,1981,1985,220521,\n222223,柳河县,1981,1985,220524,\n222224,辉南县,1981,1985,220523,\n222225,集安县,1981,1985,220582,\n222226,抚松县,1981,1985,220621,\n222227,靖宇县,1981,1985,220622,\n222228,长白朝鲜族自治县,1981,1985,220623,\n222300,白城地区,1981,1993,220800,\n222301,白城市,1981,1993,220802,\n222302,洮南市,1987,1993,220881,\n222303,扶余市,1987,1992,220781,\n222304,大安市,1988,1993,220882,\n222321,扶余县,1981,1987,220700,220702;220781\n222322,洮安县,1981,1987,220800,220802;220881\n222323,长岭县,1981,1992,220722,\n222324,前郭尔罗斯蒙古族自治县,1981,1992,220721,\n222325,大安县,1981,1988,220882,\n222326,镇赉县,1981,1993,220821,\n222327,通榆县,1981,1993,220822,\n222328,乾安县,1981,1992,220723,\n222421,龙井县,1983,1988,222405,\n222421,延吉县,1981,1983,222405,\n222422,敦化县,1981,1985,222403,\n222423,和龙县,1981,1993,222406,\n222425,珲春县,1981,1988,222404,\n222500,德惠地区,1982,1983,220100,\n222521,榆树县,1982,1983,220182,\n222522,农安县,1982,1983,220122,\n222523,九台县,1982,1983,220113,\n222524,德惠县,1982,1983,220183,\n222525,双阳县,1982,1983,220100,220105;220112\n222600,永吉地区,1982,1983,220200,\n222621,永吉县,1982,1983,220221,\n222622,舒兰县,1982,1983,220283,\n222623,磐石县,1982,1983,220284,\n222624,蛟河县,1982,1983,220281,\n222625,桦甸县,1982,1983,220282,\n229001,公主岭市,1988,1990,220184,\n229002,梅河口市,1988,1990,220581,\n229003,集安市,1988,1990,220582,\n229004,桦甸市,1988,1990,220282,\n229005,九台市,1988,1990,220113,\n229006,蛟河市,1989,1990,220281,\n230105,太平区,1983,2004,230104,\n230106,香坊区,1983,2004,230110,\n230107,动力区,1983,2006,230110,\n230121,呼兰县,1983,2004,230100,230109;230111\n230122,阿城县,1983,1987,230100,230104;230112\n230181,阿城市,1990,2006,230100,230104;230112\n230182,双城市,1996,2014,230113,\n230207,华安区,1983,1984,230207,\n230208,梅里斯区,1983,1988,230208,\n230222,讷河县,1984,1992,230281,\n230226,杜尔伯特蒙古族自治县,1984,1992,230624,\n230228,林甸县,1984,1992,230623,\n230322,虎林县,1993,1996,230381,\n230504,岭西区,1983,1987,230503,\n230702,伊春区,1983,2019,230717,\n230703,南岔区,1983,2019,230726,\n230704,友好区,1983,2019,230719,\n230705,西林区,1983,2019,230751,\n230706,翠峦区,1983,2019,230718,\n230707,新青区,1983,2019,230724,\n230708,美溪区,1983,2019,230717,\n230709,金山屯区,1984,2019,230751,\n230709,大丰区,1983,1984,230751,\n230710,五营区,1983,2019,230724,\n230711,乌马河区,1984,2019,230700,230717;230718\n230711,乌敏河区,1983,1984,230700,230717;230718\n230712,汤旺河区,1984,2019,230723,\n230712,东风区,1983,1984,230723,\n230713,带岭区,1983,2019,230725,\n230714,乌伊岭区,1983,2019,230723,\n230715,红星区,1983,2019,230724,\n230716,上甘岭区,1983,2019,230719,\n230721,铁力县,1981,1988,230781,\n230802,永红区,1983,2006,230811,\n230821,富锦县,1984,1988,230882,\n230823,依兰县,1984,1991,230123,\n230825,集贤县,1984,1987,230521,\n230827,宝清县,1984,1991,230523,\n230829,绥滨县,1984,1987,230422,\n230830,萝北县,1984,1987,230421,\n230831,同江县,1984,1987,230881,\n230832,饶河县,1984,1993,230524,\n230833,抚远县,1984,2016,230883,\n230834,友谊县,1984,1991,230522,\n231011,郊区,1983,1997,231000,231002;231003;231004;231005\n231019,镜泊湖市,1986,1987,231084,\n231020,绥芬河市,1983,1986,231081,\n231021,宁安县,1983,1993,231084,\n231022,海林县,1983,1992,231083,\n231023,穆棱县,1983,1995,231085,\n231024,东宁县,1983,2015,231086,\n231026,密山县,1983,1988,230382,\n231027,虎林县,1983,1993,230381,\n231082,密山市,1990,1992,230382,\n231121,嫩江县,1993,2019,231183,\n231122,德都县,1993,1996,231182,\n232100,松花江地区,1981,1996,230100,\n232101,双城市,1988,1996,230113,\n232102,尚志市,1988,1996,230183,\n232103,五常市,1993,1996,230184,\n232121,阿城县,1981,1983,230100,230104;230112\n232122,宾县,1981,1991,230125,\n232123,呼兰县,1981,1983,230100,230109;230111\n232124,双城县,1981,1988,230113,\n232125,五常县,1981,1993,230184,\n232126,巴彦县,1981,1996,230126,\n232127,木兰县,1981,1996,230127,\n232128,通河县,1981,1996,230128,\n232129,尚志县,1981,1988,230183,\n232130,方正县,1981,1991,230124,\n232131,延寿县,1981,1996,230129,\n232200,嫩江地区,1981,1984,230000,230200;230600\n232221,龙江县,1981,1984,230221,\n232222,讷河县,1981,1984,230281,\n232223,依安县,1981,1984,230223,\n232224,泰来县,1981,1984,230224,\n232225,甘南县,1981,1984,230225,\n232226,杜尔伯特蒙古族自治县,1981,1984,230624,\n232227,富裕县,1981,1984,230227,\n232228,林甸县,1981,1984,230623,\n232229,克山县,1981,1984,230229,\n232230,克东县,1981,1984,230230,\n232231,拜泉县,1981,1984,230231,\n232300,绥化地区,1981,1999,231200,\n232301,绥化市,1982,1999,231202,\n232302,安达市,1984,1999,231281,\n232303,肇东市,1986,1999,231282,\n232304,海伦市,1989,1999,231283,\n232321,海伦县,1981,1989,231283,\n232322,肇东县,1981,1986,231282,\n232323,绥化县,1981,1982,231202,\n232324,望奎县,1981,1999,231221,\n232325,兰西县,1981,1999,231222,\n232326,青冈县,1981,1999,231223,\n232327,安达县,1981,1984,231281,\n232328,肇源县,1981,1992,230622,\n232329,肇州县,1981,1992,230621,\n232330,庆安县,1981,1999,231224,\n232331,明水县,1981,1999,231225,\n232332,绥棱县,1981,1999,231226,\n232400,合江地区,1981,1984,230000,230800;230000;230100;230900;230500;230400\n232401,佳木斯市,1981,1983,230800,230803;230804;230805;230811\n232402,七台河市,1981,1983,230900,\n232421,富锦县,1981,1984,230882,\n232422,桦南县,1981,1984,230822,\n232423,依兰县,1981,1984,230123,\n232424,勃利县,1981,1983,230921,\n232425,集贤县,1981,1984,230521,\n232426,桦川县,1981,1984,230826,\n232427,宝清县,1981,1984,230523,\n232428,汤原县,1981,1984,230828,\n232429,绥滨县,1981,1984,230422,\n232430,萝北县,1981,1984,230421,\n232431,同江县,1981,1984,230881,\n232432,饶河县,1981,1984,230524,\n232433,抚远县,1981,1984,230883,\n232500,牡丹江地区,1981,1983,231000,\n232501,牡丹江市,1981,1983,231000,231002;231003;231004;231005\n232502,绥芬河市,1981,1983,231081,\n232521,宁安县,1981,1983,231084,\n232522,海林县,1981,1983,231083,\n232523,穆棱县,1981,1983,231085,\n232524,东宁县,1981,1983,231086,\n232525,林口县,1981,1983,231025,\n232526,鸡东县,1981,1983,230321,\n232527,密山县,1981,1983,230382,\n232528,虎林县,1981,1983,230381,\n232600,黑河地区,1981,1993,231100,\n232601,黑河市,1981,1993,231102,\n232602,北安市,1982,1993,231181,\n232603,五大连池市,1983,1993,231182,\n232621,北安县,1981,1982,231181,\n232622,嫩江县,1981,1993,231183,\n232623,德都县,1981,1993,231182,\n232624,爱辉县,1981,1983,231102,\n232625,逊克县,1981,1993,231123,\n232626,孙吴县,1981,1993,231124,\n232627,通北县,1982,1983,231181,\n232723,漠河县,1981,2018,232701,\n239001,绥芬河市,1986,1990,231081,\n239002,阿城市,1987,1990,230100,230104;230112\n239003,同江市,1987,1990,230881,\n239004,富锦市,1988,1990,230882,\n239005,铁力市,1988,1990,230781,\n239006,密山市,1988,1990,230382,\n310102,南市区,1981,2000,310101,\n310103,卢湾区,1981,2011,310101,\n310108,闸北区,1981,2015,310106,\n310111,吴淞区,1981,1988,310113,\n310119,南汇区,2001,2009,310115,\n310221,上海县,1981,1992,310000,310112;310115\n310222,嘉定县,1981,1992,310114,\n310223,宝山县,1981,1988,310113,\n310224,川沙县,1981,1992,310115,\n310225,南汇县,1981,2001,310115,\n310226,奉贤县,1981,2001,310120,\n310227,松江县,1981,1998,310117,\n310228,金山县,1981,1997,310116,\n310229,青浦县,1981,1999,310118,\n310230,崇明县,1981,2016,310151,\n320103,白下区,1983,2013,320104,\n320107,下关区,1983,2013,320106,\n320112,大厂区,1983,2002,320116,\n320121,江宁县,1981,2000,320115,\n320122,江浦县,1981,2002,320111,\n320123,六合县,1981,2002,320116,\n320124,溧水县,1983,2013,320117,\n320125,高淳县,1983,2013,320118,\n320202,崇安区,1983,2015,320213,\n320203,南长区,1983,2015,320213,\n320204,北塘区,1983,2015,320213,\n320211,郊区,1983,2000,320211,\n320212,马山区,1987,2000,320211,\n320221,江阴县,1983,1987,320281,\n320222,无锡县,1983,1995,320200,320205;320206;320211\n320223,宜兴县,1983,1988,320282,\n320283,锡山市,1995,2000,320200,320205;320206;320211\n320304,九里区,1995,2010,320300,320302;320311;320312\n320304,矿区,1983,1995,320300,320302;320311;320312\n320311,郊区,1983,1993,320311,\n320323,铜山县,1983,2010,320312,\n320325,邳县,1983,1992,320382,\n320326,新沂县,1983,1990,320381,\n320403,广化区,1983,1986,320400,320402;320404\n320405,戚墅堰区,1983,2015,320412,\n320411,郊区,1983,2002,320400,320402;320404;320411\n320421,武进县,1983,1995,320400,320411;320412\n320422,金坛县,1983,1993,320413,\n320423,溧阳县,1983,1990,320481,\n320482,金坛市,1993,2015,320413,\n320483,武进市,1995,2002,320400,320411;320412\n320502,沧浪区,1983,2012,320508,\n320503,平江区,1983,2012,320508,\n320504,金阊区,1983,2012,320508,\n320511,郊区,1983,2000,320505,\n320520,常熟市,1983,1986,320581,\n320521,沙洲县,1983,1986,320582,\n320522,太仓县,1983,1993,320585,\n320523,昆山县,1983,1989,320583,\n320524,吴县,1983,1995,320500,320506;320507\n320525,吴江县,1983,1992,320509,\n320584,吴江市,1992,2012,320509,\n320586,吴县市,1995,2000,320500,320506;320507\n320602,崇川区,1991,2020,320613,\n320602,城区,1983,1991,320613,\n320611,港闸区,1991,2020,320613,\n320611,郊区,1983,1991,320613,\n320621,海安县,1983,2018,320685,\n320622,如皋县,1983,1991,320682,\n320624,南通县,1983,1993,320612,\n320625,海门县,1983,1994,320614,\n320626,启东县,1983,1989,320681,\n320683,通州市,1993,2009,320612,\n320684,海门市,1994,2020,320614,\n320702,新海区,1983,1986,320706,\n320704,云台区,1983,2001,320700,320703;320706\n320705,新浦区,1986,2014,320706,\n320721,赣榆县,1983,2014,320707,\n320800,淮阴市,1983,2000,320800,\n320802,清河区,2000,2016,320812,\n320802,清河区,1983,2000,320812,\n320803,楚州区,2000,2011,320803,\n320811,清浦区,2000,2016,320812,\n320811,清浦区,1983,2000,320812,\n320821,淮阴县,1983,2000,320804,\n320822,灌南县,1983,1996,320724,\n320823,沭阳县,1983,1996,321322,\n320824,宿迁县,1983,1987,321300,321302;321311\n320825,泗阳县,1983,1996,321323,\n320827,泗洪县,1983,1996,321324,\n320828,淮安县,1983,1987,320803,\n320829,洪泽县,2000,2016,320813,\n320829,洪泽县,1983,2000,320813,\n320881,宿迁市,1990,1996,321300,321302;321311\n320882,淮安市,1990,2000,320803,\n320902,城区,1983,2003,320902,\n320911,郊区,1983,1996,320900,320902;320903\n320926,大丰县,1983,1996,320904,\n320927,东台县,1983,1987,320981,\n320928,盐都县,1996,2003,320900,320902;320903\n320982,大丰市,1996,2015,320904,\n321011,维扬区,2002,2011,321003,\n321011,郊区,1983,2002,321003,\n321020,泰州市,1983,1986,321202,\n321021,兴化县,1983,1987,321281,\n321022,高邮县,1983,1991,321084,\n321024,靖江县,1983,1993,321282,\n321025,泰兴县,1983,1992,321283,\n321026,江都县,1983,1994,321012,\n321027,邗江县,1983,2000,321003,\n321028,泰县,1983,1994,321204,\n321029,仪征县,1983,1986,321081,\n321082,泰州市,1990,1996,321202,\n321083,兴化市,1990,1996,321281,\n321085,泰兴市,1992,1996,321283,\n321086,靖江市,1993,1996,321282,\n321087,姜堰市,1994,1996,321204,\n321088,江都市,1994,2011,321012,\n321102,城区,1983,1984,321102,\n321111,郊区,1983,1984,321111,\n321121,丹徒县,1983,2002,321112,\n321122,丹阳县,1983,1987,321181,\n321123,句容县,1983,1995,321183,\n321124,扬中县,1983,1994,321182,\n321284,姜堰市,1996,2012,321204,\n321321,宿豫县,1996,2004,321300,321302;321311\n322100,徐州地区,1981,1983,320300,\n322121,丰县,1981,1983,320321,\n322122,沛县,1981,1983,320322,\n322123,铜山县,1981,1983,320312,\n322124,睢宁县,1981,1983,320324,\n322125,邳县,1981,1983,320382,\n322126,新沂县,1981,1983,320381,\n322127,东海县,1981,1983,320722,\n322128,赣榆县,1981,1983,320707,\n322200,淮阴地区,1981,1983,320000,320800;320700;321300\n322201,清江市,1981,1983,320812,\n322221,淮阴县,1981,1983,320800,320804;320812\n322222,灌云县,1981,1983,320723,\n322223,灌南县,1981,1983,320724,\n322224,沭阳县,1981,1983,321322,\n322225,宿迁县,1981,1983,321300,321302;321311\n322226,泗阳县,1981,1983,321323,\n322227,涟水县,1981,1983,320826,\n322228,泗洪县,1981,1983,321324,\n322229,淮安县,1981,1983,320800,320803;320812\n322230,洪泽县,1981,1983,320813,\n322231,盱眙县,1981,1983,320830,\n322232,金湖县,1981,1983,320831,\n322300,盐城地区,1981,1983,320900,\n322321,响水县,1981,1983,320921,\n322322,滨海县,1981,1983,320922,\n322323,阜宁县,1981,1983,320923,\n322324,射阳县,1981,1983,320924,\n322325,建湖县,1981,1983,320925,\n322326,盐城县,1981,1983,320900,320902;320903\n322327,大丰县,1981,1983,320904,\n322328,东台县,1981,1983,320981,\n322400,扬州地区,1981,1983,321000,\n322401,扬州市,1981,1983,321000,321002;321003\n322402,泰州市,1981,1983,321202,\n322421,兴化县,1981,1983,321281,\n322422,高邮县,1981,1983,321084,\n322423,宝应县,1981,1983,321023,\n322424,靖江县,1981,1983,321282,\n322425,泰兴县,1981,1983,321283,\n322426,江都县,1981,1983,321012,\n322427,邗江县,1981,1983,321003,\n322428,泰县,1981,1983,321204,\n322429,仪征县,1981,1983,321081,\n322500,南通地区,1981,1983,320600,\n322521,海安县,1981,1983,320685,\n322522,如皋县,1981,1983,320682,\n322523,如东县,1981,1983,320623,\n322524,南通县,1981,1983,320612,\n322525,海门县,1981,1983,320614,\n322526,启东县,1981,1983,320681,\n322600,镇江地区,1981,1983,321100,\n322601,镇江市,1981,1983,321100,321102;321111\n322621,丹徒县,1981,1983,321100,321111;321112\n322622,武进县,1981,1983,320400,320411;320412\n322623,丹阳县,1981,1983,321181,\n322624,句容县,1981,1983,321183,\n322625,金坛县,1981,1983,320413,\n322626,溧水县,1981,1983,320117,\n322627,高淳县,1981,1983,320118,\n322628,溧阳县,1981,1983,320481,\n322629,宜兴县,1981,1983,320282,\n322630,扬中县,1981,1983,321182,\n322700,苏州地区,1981,1983,320500,\n322721,江阴县,1981,1983,320281,\n322722,无锡县,1981,1983,320200,320205;320206;320211\n322723,沙洲县,1981,1983,320582,\n322724,常熟县,1981,1983,320581,\n322725,太仓县,1981,1983,320585,\n322726,昆山县,1981,1983,320583,\n322727,吴县,1981,1983,320500,320506;320507\n322728,吴江县,1981,1983,320509,\n329001,泰州市,1986,1990,321202,\n329002,仪征市,1986,1990,321081,\n329003,常熟市,1986,1990,320581,\n329004,张家港市,1986,1990,320582,\n329005,江阴市,1987,1990,320281,\n329006,宿迁市,1987,1990,321300,321302;321311\n329007,丹阳市,1987,1990,321181,\n329008,东台市,1987,1990,320981,\n329009,兴化市,1987,1990,321281,\n329010,淮安市,1987,1990,320803,\n329011,宜兴市,1988,1990,320282,\n329012,昆山市,1989,1990,320583,\n329013,启东市,1989,1990,320681,\n330103,下城区,1983,2021,330105,\n330104,江干区,1983,2021,330100,330102;330114\n330107,半山区,1983,1990,330105,\n330121,萧山县,1981,1987,330109,\n330123,富阳县,1981,1994,330111,\n330124,临安县,1981,1996,330112,\n330125,余杭县,1981,1994,330110,\n330126,建德县,1981,1992,330182,\n330181,萧山市,1990,2001,330109,\n330183,富阳市,1994,2014,330111,\n330184,余杭市,1994,2001,330110,\n330185,临安市,1996,2017,330112,\n330202,镇明区,1983,1985,330203,\n330204,江东区,1983,2016,330212,\n330206,滨海区,1985,1987,330206,\n330219,余姚市,1985,1986,330281,\n330221,镇海县,1982,1985,330200,330206;330211\n330222,慈溪县,1983,1988,330282,\n330223,余姚县,1983,1985,330281,\n330224,奉化县,1983,1988,330213,\n330227,鄞县,1983,2002,330212,\n330283,奉化市,1990,2016,330213,\n330302,城区,1983,1984,330302,\n330321,瓯海县,1981,1992,330304,\n330322,洞头县,1981,2015,330305,\n330323,乐清县,1981,1993,330382,\n330325,瑞安县,1981,1987,330381,\n330402,秀城区,1993,2005,330402,\n330402,城区,1983,1993,330402,\n330411,郊区,1983,1999,330411,\n330422,平湖县,1983,1991,330482,\n330423,海宁县,1983,1986,330481,\n330425,桐乡县,1983,1993,330483,\n330502,城区,1983,1988,330500,\n330511,郊区,1983,1988,330500,\n330621,绍兴县,1983,2013,330600,330602;330603\n330622,上虞县,1983,1992,330604,\n330623,嵊县,1983,1995,330683,\n330625,诸暨县,1983,1989,330681,\n330682,上虞市,1992,2013,330604,\n330719,兰溪市,1985,1986,330781,\n330721,金华县,1985,2000,330700,330702;330703\n330722,永康县,1985,1992,330784,\n330724,东阳县,1985,1988,330783,\n330725,义乌县,1985,1988,330782,\n330821,衢县,1985,2001,330800,330802;330803\n330823,江山县,1985,1987,330881,\n331021,玉环县,1994,2017,331083,\n332100,嘉兴地区,1981,1983,330400,\n332101,湖州市,1981,1983,330500,\n332102,嘉兴市,1981,1983,330400,330402;330411\n332121,嘉善县,1981,1983,330421,\n332122,平湖县,1981,1983,330482,\n332123,海宁县,1981,1983,330481,\n332124,海盐县,1981,1983,330424,\n332125,桐乡县,1981,1983,330483,\n332126,德清县,1981,1983,330521,\n332127,长兴县,1981,1983,330522,\n332128,安吉县,1981,1983,330523,\n332200,宁波地区,1981,1983,330200,\n332221,慈溪县,1981,1983,330282,\n332222,余姚县,1981,1983,330281,\n332223,奉化县,1981,1983,330213,\n332224,象山县,1981,1983,330225,\n332225,宁海县,1981,1983,330226,\n332226,鄞县,1981,1983,330200,330203;330212\n332227,镇海县,1981,1982,330200,330206;330211\n332300,绍兴地区,1981,1983,330600,\n332301,绍兴市,1981,1983,330600,330602;330603\n332321,上虞县,1981,1983,330604,\n332322,嵊县,1981,1983,330683,\n332323,新昌县,1981,1983,330624,\n332324,诸暨县,1981,1983,330681,\n332400,金华地区,1981,1985,330700,\n332401,金华市,1981,1985,330700,330702;330703\n332402,衢州市,1981,1985,330800,330802;330803\n332421,兰溪县,1981,1985,330781,\n332422,永康县,1981,1985,330784,\n332423,武义县,1981,1985,330723,\n332424,东阳县,1981,1985,330783,\n332425,义乌县,1981,1985,330782,\n332426,浦江县,1981,1985,330726,\n332427,常山县,1981,1985,330822,\n332428,江山县,1981,1985,330881,\n332429,开化县,1981,1985,330824,\n332430,龙游县,1983,1985,330825,\n332431,磐安县,1983,1985,330727,\n332500,丽水地区,1981,2000,331100,\n332501,丽水市,1986,2000,331102,\n332502,龙泉市,1990,2000,331181,\n332521,丽水县,1981,1986,331102,\n332522,青田县,1981,2000,331121,\n332523,云和县,1981,2000,331125,\n332524,龙泉县,1981,1990,331181,\n332525,庆元县,1981,2000,331126,\n332526,缙云县,1981,2000,331122,\n332527,遂昌县,1981,2000,331123,\n332528,松阳县,1982,2000,331124,\n332529,景宁畲族自治县,1984,2000,331127,\n332600,台州地区,1981,1994,331000,\n332601,椒江市,1981,1994,331002,\n332602,临海市,1986,1994,331082,\n332603,黄岩市,1989,1994,331000,331003;331004\n332621,临海县,1981,1986,331082,\n332622,黄岩县,1981,1989,331000,331003;331004\n332623,温岭县,1981,1994,331081,\n332624,仙居县,1981,1994,331024,\n332625,天台县,1981,1994,331023,\n332626,三门县,1981,1994,331022,\n332627,玉环县,1981,1994,331083,\n332700,舟山地区,1981,1987,330900,\n332721,定海县,1981,1987,330902,\n332722,普陀县,1981,1987,330903,\n332723,岱山县,1981,1987,330921,\n332724,嵊泗县,1981,1987,330922,\n339001,余姚市,1986,1990,330281,\n339002,海宁市,1986,1990,330481,\n339003,兰溪市,1986,1990,330781,\n339004,瑞安市,1987,1990,330381,\n339005,萧山市,1987,1990,330109,\n339006,江山市,1987,1990,330881,\n339007,义乌市,1988,1990,330782,\n339008,东阳市,1988,1990,330783,\n339009,慈溪市,1988,1990,330282,\n339010,奉化市,1988,1990,330213,\n339011,诸暨市,1989,1990,330681,\n340102,东市区,1983,2002,340102,\n340103,中市区,1983,2002,340103,\n340104,西市区,1983,2002,340100,340104;340111\n340111,郊区,1983,2002,340100,340102;340103;340104;340111\n340203,弋江区,2005,2020,340209,\n340203,马塘区,1983,2005,340209,\n340204,新芜区,1983,2005,340202,\n340205,裕溪口区,1983,1990,340207,\n340206,四褐山区,1983,1990,340207,\n340208,三山区,2005,2020,340209,\n340211,郊区,1983,1990,340200,340202;340207;340209\n340221,芜湖县,1981,2020,340210,\n340222,繁昌县,1983,2020,340212,\n340224,青阳县,1983,1988,341723,\n340225,无为县,2011,2019,340281,\n340302,东市区,1983,2004,340300,340302;340303\n340303,中市区,1983,2004,340300,340302;340303;340311\n340304,西市区,1983,2004,340300,340303;340304\n340311,郊区,1983,2004,340300,340302;340303;340304;340311\n340502,金家庄区,1983,2012,340503,\n340505,向山区,1983,2001,340500,340503;340504\n340511,郊区,1983,1984,340500,340503;340504\n340611,郊区,1983,1984,340600,340602;340603;340604\n340702,铜官山区,1983,2015,340705,\n340703,狮子山区,1983,2015,340705,\n340704,铜山区,1983,1987,340711,\n340721,铜陵县,1981,2015,340706,\n340811,郊区,1983,2005,340800,340802;340803;340811\n340821,桐城县,1988,1996,340881,\n340823,枞阳县,1988,2015,340722,\n340824,潜山县,1988,2018,340882,\n340901,黄山市,1983,1987,341003,\n341121,天长县,1992,1993,341181,\n341127,嘉山县,1992,1994,341182,\n341223,涡阳县,1996,2000,341621,\n341224,蒙城县,1996,2000,341622,\n341227,利辛县,1996,2000,341623,\n341281,亳州市,1996,2000,341602,\n341400,巢湖市,1999,2011,340000,340100;340200;340500\n341402,居巢区,1999,2011,340181,\n341421,庐江县,1999,2011,340124,\n341422,无为县,1999,2011,340281,\n341423,含山县,1999,2011,340522,\n341424,和县,1999,2011,340523,\n341521,寿县,1999,2015,340422,\n341822,广德县,2000,2019,341882,\n342100,阜阳地区,1981,1996,341200,\n342101,阜阳市,1981,1996,341200,341202;341203;341204\n342102,亳州市,1986,1996,341602,\n342103,界首市,1989,1996,341282,\n342121,阜阳县,1981,1992,341200,341202;341203;341204\n342122,临泉县,1981,1996,341221,\n342123,太和县,1981,1996,341222,\n342124,涡阳县,1981,1996,341621,\n342125,蒙城县,1981,1996,341622,\n342126,亳县,1981,1986,341602,\n342127,阜南县,1981,1996,341225,\n342128,颍上县,1981,1996,341226,\n342129,界首县,1981,1989,341282,\n342130,利辛县,1981,1996,341623,\n342200,宿县地区,1981,1998,340000,341300;340300\n342201,宿州市,1981,1998,341302,\n342221,砀山县,1981,1998,341321,\n342222,萧县,1981,1998,341322,\n342223,宿县,1981,1992,341302,\n342224,灵璧县,1981,1998,341323,\n342225,泗县,1981,1998,341324,\n342226,怀远县,1981,1983,340321,\n342227,五河县,1981,1983,340322,\n342228,固镇县,1981,1983,340323,\n342300,滁县地区,1981,1992,341100,\n342301,滁州市,1982,1992,341100,341102;341103\n342321,天长县,1981,1992,341181,\n342322,来安县,1981,1992,341122,\n342323,滁县,1981,1982,341100,341102;341103\n342324,全椒县,1981,1992,341124,\n342325,定远县,1981,1992,341125,\n342326,凤阳县,1981,1992,341126,\n342327,嘉山县,1981,1992,341182,\n342400,六安地区,1981,1999,341500,\n342401,六安市,1981,1999,341500,341502;341503\n342421,六安县,1981,1992,341500,341502;341503\n342422,寿县,1981,1999,340422,\n342423,霍邱县,1981,1999,341522,\n342424,肥西县,1981,1983,340123,\n342425,舒城县,1981,1999,341523,\n342426,金寨县,1981,1999,341524,\n342427,霍山县,1981,1999,341525,\n342500,宣城地区,1981,2000,341800,\n342501,宣州市,1987,2000,341802,\n342502,宁国市,1997,2000,341881,\n342521,宣城县,1981,1987,341802,\n342522,郎溪县,1981,2000,341821,\n342523,广德县,1981,2000,341882,\n342524,宁国县,1981,1997,341881,\n342525,当涂县,1981,1983,340521,\n342526,繁昌县,1981,1983,340212,\n342527,南陵县,1981,1983,340223,\n342528,青阳县,1981,1983,341723,\n342529,泾县,1981,2000,341823,\n342530,旌德县,1987,2000,341825,\n342531,绩溪县,1987,2000,341824,\n342600,巢湖地区,1981,1999,340000,340100;340200;340500\n342601,巢湖市,1982,1999,340181,\n342621,肥东县,1981,1983,340122,\n342622,庐江县,1981,1999,340124,\n342623,无为县,1981,1999,340281,\n342624,巢县,1981,1983,340181,\n342625,含山县,1981,1999,340522,\n342626,和县,1981,1999,340523,\n342700,徽州地区,1981,1987,340000,341000;341800;341700\n342701,屯溪市,1981,1987,341002,\n342721,绩溪县,1981,1987,341824,\n342722,旌德县,1981,1987,341825,\n342723,歙县,1981,1987,341021,\n342724,休宁县,1981,1987,341022,\n342725,黟县,1981,1987,341023,\n342726,祁门县,1981,1987,341024,\n342727,太平县,1981,1983,341003,\n342728,石台县,1981,1987,341722,\n342800,安庆地区,1981,1988,340800,\n342821,怀宁县,1981,1988,340822,\n342822,桐城县,1981,1988,340881,\n342823,枞阳县,1981,1988,340722,\n342824,潜山县,1981,1988,340882,\n342825,太湖县,1981,1988,340825,\n342826,宿松县,1981,1988,340826,\n342827,望江县,1981,1988,340827,\n342828,岳西县,1981,1988,340828,\n342829,东至县,1981,1988,341721,\n342830,贵池县,1981,1988,341702,\n342831,石台县,1987,1988,341722,\n342900,池州地区,1988,2000,341700,\n342901,贵池市,1988,2000,341702,\n342921,东至县,1988,2000,341721,\n342922,石台县,1988,2000,341722,\n342923,青阳县,1988,2000,341723,\n350111,郊区,1983,1995,350100,350102;350103;350104;350105;350111\n350126,长乐县,1983,1994,350112,\n350127,福清县,1983,1990,350181,\n350182,长乐市,1994,2017,350112,\n350202,鼓浪屿区,1983,2003,350203,\n350204,开元区,1983,2003,350203,\n350205,杏林区,1983,2003,350200,350205;350211\n350211,郊区,1983,1987,350200,350206;350211\n350221,同安县,1981,1996,350212,\n350321,莆田县,1983,2002,350300,350302;350303;350304;350305\n350402,梅列区,1983,2021,350404,\n350403,三元区,1983,2021,350404,\n350420,永安市,1984,1986,350481,\n350422,永安县,1983,1984,350481,\n350427,沙县,1983,2021,350405,\n350522,晋江县,1985,1992,350582,\n350523,南安县,1985,1993,350583,\n350621,龙海县,1985,1993,350604,\n350625,长泰县,1985,2021,350605,\n350681,龙海市,1993,2021,350604,\n350784,建阳市,1994,2014,350703,\n350822,永定县,1996,2014,350803,\n352100,南平地区,1988,1994,350700,\n352100,建阳地区,1981,1988,350700,\n352101,南平市,1988,1994,350702,\n352101,南平市,1981,1988,350702,\n352102,邵武市,1988,1994,350781,\n352102,邵武市,1983,1988,350781,\n352103,武夷山市,1989,1994,350782,\n352104,建瓯市,1992,1994,350783,\n352121,顺昌县,1988,1994,350721,\n352121,顺昌县,1981,1988,350721,\n352122,建阳县,1988,1994,350703,\n352122,建阳县,1981,1988,350703,\n352123,建瓯县,1988,1992,350783,\n352123,建瓯县,1981,1988,350783,\n352124,浦城县,1988,1994,350722,\n352124,浦城县,1981,1988,350722,\n352125,邵武县,1981,1983,350781,\n352126,崇安县,1988,1989,350782,\n352126,崇安县,1981,1988,350782,\n352127,光泽县,1988,1994,350723,\n352127,光泽县,1981,1988,350723,\n352128,松溪县,1988,1994,350724,\n352128,松溪县,1981,1988,350724,\n352129,政和县,1988,1994,350725,\n352129,政和县,1981,1988,350725,\n352200,宁德地区,1981,1999,350900,\n352201,宁德市,1988,1999,350902,\n352202,福安市,1989,1999,350981,\n352203,福鼎市,1995,1999,350982,\n352221,宁德县,1981,1988,350902,\n352222,连江县,1981,1983,350122,\n352223,罗源县,1981,1983,350123,\n352224,福鼎县,1981,1995,350982,\n352225,霞浦县,1981,1999,350921,\n352226,福安县,1981,1989,350981,\n352227,古田县,1981,1999,350922,\n352228,屏南县,1981,1999,350923,\n352229,寿宁县,1981,1999,350924,\n352230,周宁县,1981,1999,350925,\n352231,柘荣县,1981,1999,350926,\n352300,莆田地区,1981,1983,350300,\n352321,闽清县,1981,1983,350124,\n352322,永泰县,1981,1983,350125,\n352323,长乐县,1981,1983,350112,\n352324,福清县,1981,1983,350181,\n352325,平潭县,1981,1983,350128,\n352326,莆田县,1981,1983,350300,350302;350303;350304;350305\n352327,仙游县,1981,1983,350322,\n352400,晋江地区,1981,1985,350500,\n352401,泉州市,1981,1985,350502,\n352421,惠安县,1981,1985,350521,\n352422,晋江县,1981,1985,350582,\n352423,南安县,1981,1985,350583,\n352424,安溪县,1981,1985,350524,\n352425,永春县,1981,1985,350525,\n352426,德化县,1981,1985,350526,\n352427,金门县,1981,1985,350527,\n352500,龙溪地区,1981,1985,350600,\n352501,漳州市,1981,1985,350602,\n352521,龙海县,1981,1985,350604,\n352522,云霄县,1981,1985,350622,\n352523,漳浦县,1981,1985,350623,\n352524,诏安县,1981,1985,350624,\n352525,长泰县,1981,1985,350605,\n352526,东山县,1981,1985,350626,\n352527,南靖县,1981,1985,350627,\n352528,平和县,1981,1985,350628,\n352529,华安县,1981,1985,350629,\n352600,龙岩地区,1981,1996,350800,\n352601,龙岩市,1981,1996,350802,\n352602,漳平市,1990,1996,350881,\n352622,长汀县,1981,1996,350821,\n352623,永定县,1981,1996,350803,\n352624,上杭县,1981,1996,350823,\n352625,武平县,1981,1996,350824,\n352626,漳平县,1981,1990,350881,\n352627,连城县,1981,1996,350825,\n352700,三明地区,1981,1983,350400,\n352701,三明市,1981,1983,350404,\n352721,明溪县,1981,1983,350421,\n352722,永安县,1981,1983,350481,\n352723,清流县,1981,1983,350423,\n352724,宁化县,1981,1983,350424,\n352725,大田县,1981,1983,350425,\n352726,尤溪县,1981,1983,350426,\n352727,沙县,1981,1983,350400,350404;350405\n352728,将乐县,1981,1983,350428,\n352729,泰宁县,1981,1983,350429,\n352730,建宁县,1981,1983,350430,\n359001,永安市,1986,1990,350481,\n359002,石狮市,1987,1990,350581,\n360105,湾里区,1983,2019,360112,\n360111,郊区,1983,2002,360111,\n360122,新建县,1981,2015,360112,\n360211,鹅湖区,1983,1988,360222,\n360212,蛟潭区,1983,1988,360222,\n360221,乐平县,1983,1992,360281,\n360302,城关区,1983,1993,360302,\n360311,上栗区,1983,1997,360322,\n360312,芦溪区,1983,1997,360323,\n360402,庐山区,1983,2016,360400,360402;360483\n360411,郊区,1983,1984,360400,360402;360483\n360421,九江县,1983,2017,360404,\n360422,瑞昌县,1983,1989,360481,\n360427,星子县,1983,2016,360483,\n360621,贵溪县,1983,1996,360681,\n360622,余江县,1983,2018,360603,\n360721,赣县,1998,2016,360704,\n360727,龙南县,1998,2020,360783,\n360782,南康市,1998,2013,360700,360702;360703\n361029,东乡县,2000,2016,361003,\n361121,上饶县,2000,2019,361104,\n361122,广丰县,2000,2015,361103,\n361128,波阳县,2000,2003,361128,\n362100,赣州地区,1981,1998,360700,\n362101,赣州市,1981,1998,360702,\n362102,瑞金市,1994,1998,360781,\n362103,南康市,1995,1998,360700,360702;360703\n362121,赣县,1981,1998,360704,\n362122,南康县,1981,1995,360700,360702;360703\n362123,信丰县,1981,1998,360722,\n362124,大余县,1981,1998,360723,\n362125,上犹县,1981,1998,360724,\n362126,崇义县,1981,1998,360725,\n362127,安远县,1981,1998,360726,\n362128,龙南县,1981,1998,360783,\n362129,定南县,1981,1998,360728,\n362130,全南县,1981,1998,360729,\n362131,宁都县,1981,1998,360730,\n362132,于都县,1981,1998,360731,\n362133,兴国县,1981,1998,360732,\n362134,瑞金县,1981,1994,360781,\n362135,会昌县,1981,1998,360733,\n362136,寻乌县,1981,1998,360734,\n362137,石城县,1981,1998,360735,\n362138,广昌县,1981,1983,361030,\n362200,宜春地区,1981,2000,360900,\n362201,宜春市,1981,2000,360902,\n362202,丰城市,1988,2000,360981,\n362203,樟树市,1988,2000,360982,\n362204,高安市,1993,2000,360983,\n362221,丰城县,1981,1988,360981,\n362222,高安县,1981,1993,360983,\n362223,清江县,1981,1988,360982,\n362224,新余县,1981,1983,360502,\n362225,宜春县,1981,1985,360902,\n362226,奉新县,1981,2000,360921,\n362227,万载县,1981,2000,360922,\n362228,上高县,1981,2000,360923,\n362229,宜丰县,1981,2000,360924,\n362230,分宜县,1981,1983,360521,\n362231,安义县,1981,1983,360123,\n362232,靖安县,1981,2000,360925,\n362233,铜鼓县,1981,2000,360926,\n362300,上饶地区,1981,2000,361100,\n362301,上饶市,1981,2000,361102,\n362302,德兴市,1990,2000,361181,\n362302,鹰潭市,1981,1983,360602,\n362321,上饶县,1981,2000,361104,\n362322,广丰县,1981,2000,361103,\n362323,玉山县,1981,2000,361123,\n362324,铅山县,1981,2000,361124,\n362325,横峰县,1981,2000,361125,\n362326,弋阳县,1981,2000,361126,\n362327,贵溪县,1981,1983,360681,\n362328,余江县,1981,1983,360603,\n362329,余干县,1981,2000,361127,\n362330,波阳县,1981,2000,361128,\n362331,万年县,1981,2000,361129,\n362332,乐平县,1981,1983,360281,\n362333,德兴县,1981,1990,361181,\n362334,婺源县,1981,2000,361130,\n362400,吉安地区,1981,2000,360800,\n362401,吉安市,1981,2000,360800,360802;360803\n362402,井冈山市,1984,2000,360881,\n362421,吉安县,1981,2000,360821,\n362422,吉水县,1981,2000,360822,\n362423,峡江县,1981,2000,360823,\n362424,新干县,1981,2000,360824,\n362425,永丰县,1981,2000,360825,\n362426,泰和县,1981,2000,360826,\n362427,遂川县,1981,2000,360827,\n362428,万安县,1981,2000,360828,\n362429,安福县,1981,2000,360829,\n362430,永新县,1981,2000,360830,\n362431,莲花县,1981,1992,360321,\n362432,宁冈县,1981,2000,360881,\n362433,井冈山县,1981,1984,360881,\n362500,抚州地区,1981,2000,361000,\n362501,抚州市,1981,1987,361002,\n362502,临川市,1987,2000,361002,\n362521,临川县,1981,1987,361002,\n362522,南城县,1981,2000,361021,\n362523,黎川县,1981,2000,361022,\n362524,南丰县,1981,2000,361023,\n362525,崇仁县,1981,2000,361024,\n362526,乐安县,1981,2000,361025,\n362527,宜黄县,1981,2000,361026,\n362528,金溪县,1981,2000,361027,\n362529,资溪县,1981,2000,361028,\n362530,进贤县,1981,1983,360124,\n362531,东乡县,1981,2000,361003,\n362532,广昌县,1983,2000,361030,\n362600,九江地区,1981,1983,360400,\n362621,九江县,1981,1983,360404,\n362622,瑞昌县,1981,1983,360481,\n362623,武宁县,1981,1983,360423,\n362624,修水县,1981,1983,360424,\n362625,永修县,1981,1983,360425,\n362626,德安县,1981,1983,360426,\n362627,星子县,1981,1983,360483,\n362628,都昌县,1981,1983,360428,\n362629,湖口县,1981,1983,360429,\n362630,彭泽县,1981,1983,360430,\n369001,瑞昌市,1989,1990,360481,\n370111,郊区,1983,1987,370100,370102;370103;370104;370105;370112\n370121,历城县,1981,1987,370112,\n370122,章丘县,1981,1992,370114,\n370123,长清县,1981,2001,370113,\n370125,济阳县,1989,2018,370115,\n370181,章丘市,1992,2016,370114,\n370204,台东区,1983,1994,370203,\n370205,四方区,1983,2012,370203,\n370206,沧口区,1983,1994,370200,370203;370213\n370221,崂山县,1981,1988,370212,\n370222,即墨县,1981,1989,370215,\n370223,胶南县,1981,1990,370211,\n370224,胶县,1981,1987,370281,\n370225,莱西县,1983,1990,370285,\n370226,平度县,1983,1989,370283,\n370282,即墨市,1990,2017,370215,\n370284,胶南市,1990,2012,370211,\n370421,滕县,1981,1988,370481,\n370504,牛庄区,1983,1987,370502,\n370521,垦利县,1982,2016,370505,\n370620,威海市,1983,1987,371002,\n370622,蓬莱县,1983,1991,370614,\n370623,黄县,1983,1986,370681,\n370624,招远县,1983,1991,370685,\n370625,掖县,1983,1988,370683,\n370627,莱阳县,1983,1987,370682,\n370628,栖霞县,1983,1995,370686,\n370629,海阳县,1983,1996,370687,\n370630,乳山县,1983,1987,371083,\n370631,牟平县,1983,1994,370600,370612;370613\n370632,文登县,1983,1987,371000,371002;371003\n370633,荣成县,1983,1987,371082,\n370634,长岛县,1983,2020,370614,\n370684,蓬莱市,1991,2020,370614,\n370719,青州市,1986,1987,370781,\n370721,益都县,1983,1986,370781,\n370722,安丘县,1983,1994,370784,\n370723,寿光县,1983,1993,370783,\n370726,昌邑县,1983,1994,370786,\n370727,高密县,1983,1994,370785,\n370728,诸城县,1983,1987,370782,\n370729,五莲县,1983,1992,371121,\n370802,市中区,1983,2013,370811,\n370811,市郊区,1983,1993,370811,\n370819,曲阜市,1986,1987,370881,\n370822,兖州县,1983,1992,370812,\n370823,曲阜县,1983,1986,370881,\n370825,邹县,1983,1992,370883,\n370882,兖州市,1992,2013,370812,\n370911,郊区,1985,2000,370911,\n370919,莱芜市,1985,1986,370100,370116;370117\n370920,新泰市,1985,1986,370982,\n370922,肥城县,1985,1992,370983,\n370981,莱芜市,1990,1992,370100,370116;370117\n371021,乳山县,1987,1993,371083,\n371022,文登县,1987,1988,371000,371002;371003\n371023,荣成县,1987,1988,371082,\n371081,文登市,1990,2014,371000,371002;371003\n371200,莱芜市,1992,2018,370100,\n371202,莱城区,1992,2018,370116,\n371203,钢城区,1992,2018,370117,\n371324,苍山县,1994,2014,371324,\n371421,陵县,1994,2014,371403,\n371523,茌平县,1997,2019,371503,\n371624,沾化县,2000,2014,371603,\n371626,邹平县,2000,2018,371681,\n371727,定陶县,2000,2016,371703,\n372100,烟台地区,1981,1983,370600,\n372101,烟台市,1981,1983,370602,\n372102,威海市,1981,1983,371002,\n372121,福山县,1981,1983,370611,\n372122,蓬莱县,1981,1983,370614,\n372123,黄县,1981,1983,370681,\n372124,招远县,1981,1983,370685,\n372125,掖县,1981,1983,370683,\n372126,莱西县,1981,1983,370285,\n372127,莱阳县,1981,1983,370682,\n372128,栖霞县,1981,1983,370686,\n372129,海阳县,1981,1983,370687,\n372130,乳山县,1981,1983,371083,\n372131,牟平县,1981,1983,370600,370612;370613\n372132,文登县,1981,1983,371000,371002;371003\n372133,荣成县,1981,1983,371082,\n372134,长岛县,1981,1983,370614,\n372200,潍坊地区,1981,1983,370700,\n372201,潍坊市,1981,1983,370700,370702;370704\n372221,益都县,1981,1983,370781,\n372222,安丘县,1981,1983,370700,370704;370784\n372223,寿光县,1981,1983,370783,\n372224,临朐县,1981,1983,370724,\n372225,昌乐县,1981,1983,370725,\n372226,昌邑县,1981,1983,370786,\n372227,高密县,1981,1983,370785,\n372228,诸城县,1981,1983,370782,\n372229,五莲县,1981,1983,371121,\n372230,平度县,1981,1983,370283,\n372231,潍县,1981,1983,370700,370703;370704\n372300,滨州地区,1992,2000,371600,\n372300,惠民地区,1981,1992,370000,371600;370000;370500;370300\n372301,滨州市,1992,2000,371602,\n372301,滨州市,1982,1992,371602,\n372321,惠民县,1992,2000,371621,\n372321,惠民县,1981,1992,371621,\n372322,滨县,1981,1987,371602,\n372323,阳信县,1992,2000,371622,\n372323,阳信县,1981,1992,371622,\n372324,无棣县,1992,2000,371623,\n372324,无棣县,1981,1992,371623,\n372325,沾化县,1992,2000,371603,\n372325,沾化县,1981,1992,371603,\n372326,利津县,1981,1982,370522,\n372327,广饶县,1981,1983,370523,\n372328,博兴县,1992,2000,371625,\n372328,博兴县,1981,1992,371625,\n372329,桓台县,1981,1983,370321,\n372330,邹平县,1992,2000,371681,\n372330,邹平县,1981,1992,371681,\n372331,高青县,1981,1989,370322,\n372332,垦利县,1981,1982,370000,370500;370505\n372400,德州地区,1981,1994,371400,\n372401,德州市,1981,1994,371402,\n372402,乐陵市,1988,1994,371481,\n372403,禹城市,1993,1994,371482,\n372421,陵县,1981,1994,371403,\n372422,平原县,1981,1994,371426,\n372423,夏津县,1981,1994,371427,\n372424,武城县,1981,1994,371428,\n372425,齐河县,1981,1994,371425,\n372426,禹城县,1981,1993,371482,\n372427,乐陵县,1981,1988,371481,\n372428,临邑县,1981,1994,371424,\n372429,商河县,1981,1989,370126,\n372430,济阳县,1981,1989,370115,\n372431,宁津县,1981,1994,371422,\n372432,庆云县,1981,1994,371423,\n372500,聊城地区,1981,1997,371500,\n372501,聊城市,1983,1997,371502,\n372502,临清市,1983,1997,371581,\n372521,聊城县,1981,1983,371502,\n372522,阳谷县,1981,1997,371521,\n372523,莘县,1981,1997,371522,\n372524,茌平县,1981,1997,371503,\n372525,东阿县,1981,1997,371524,\n372526,冠县,1981,1997,371525,\n372527,高唐县,1981,1997,371526,\n372528,临清县,1981,1983,371581,\n372600,泰安地区,1981,1985,370900,\n372601,泰安市,1982,1985,370900,370902;370911\n372602,莱芜市,1983,1985,370100,370116;370117\n372603,新泰市,1983,1985,370982,\n372603,新汶市,1982,1983,370982,\n372621,泰安县,1981,1982,370900,370902;370911\n372622,莱芜县,1981,1983,370100,370116;370117\n372623,新泰县,1981,1983,370982,\n372624,宁阳县,1981,1985,370921,\n372625,肥城县,1981,1985,370983,\n372626,东平县,1981,1985,370923,\n372627,平阴县,1981,1985,370124,\n372628,新汶县,1981,1982,370982,\n372629,汶上县,1983,1985,370830,\n372630,泗水县,1983,1985,370831,\n372700,济宁地区,1981,1983,370800,\n372701,济宁市,1981,1983,370811,\n372721,济宁县,1981,1983,370811,\n372722,兖州县,1981,1983,370812,\n372723,曲阜县,1981,1983,370881,\n372724,泗水县,1981,1983,370831,\n372725,邹县,1981,1983,370883,\n372726,微山县,1981,1983,370826,\n372727,鱼台县,1981,1983,370827,\n372728,金乡县,1981,1983,370828,\n372729,嘉祥县,1981,1983,370829,\n372730,汶上县,1981,1983,370830,\n372800,临沂地区,1981,1994,371100,\n372801,临沂市,1983,1994,371300,371302;371311;371312\n372802,日照市,1985,1989,371100,\n372821,临沂县,1981,1983,371300,371302;371311;371312\n372822,郯城县,1981,1994,371322,\n372823,苍山县,1981,1994,371324,\n372824,莒南县,1981,1994,371327,\n372825,日照县,1981,1985,371100,\n372826,莒县,1981,1992,371122,\n372827,沂水县,1981,1994,371323,\n372828,沂源县,1981,1989,370323,\n372829,蒙阴县,1981,1994,371328,\n372830,平邑县,1981,1994,371326,\n372831,费县,1981,1994,371325,\n372832,沂南县,1981,1994,371321,\n372833,临沭县,1981,1994,371329,\n372900,菏泽地区,1981,2000,371700,\n372901,菏泽市,1983,2000,371702,\n372921,菏泽县,1981,1983,371702,\n372922,曹县,1981,2000,371721,\n372923,定陶县,1981,2000,371703,\n372924,成武县,1981,2000,371723,\n372925,单县,1981,2000,371722,\n372926,巨野县,1981,2000,371724,\n372927,梁山县,1981,1989,370832,\n372928,郓城县,1981,2000,371725,\n372929,鄄城县,1981,2000,371726,\n372930,东明县,1981,2000,371728,\n379001,青州市,1987,1990,370781,\n379002,龙口市,1986,1990,370681,\n379003,曲阜市,1987,1990,370881,\n379004,莱芜市,1986,1990,370100,370116;370117\n379005,新泰市,1986,1990,370982,\n379006,胶州市,1987,1990,370281,\n379007,诸城市,1987,1990,370782,\n379008,莱阳市,1987,1990,370682,\n379009,莱州市,1988,1990,370683,\n379010,滕州市,1988,1990,370481,\n379011,文登市,1988,1990,371000,371002;371003\n379012,荣成市,1988,1990,371082,\n379013,即墨市,1989,1990,370215,\n379014,平度市,1989,1990,370283,\n410107,新密区,1983,1987,410183,\n410108,邙山区,1987,2003,410108,\n410111,金海区,1983,1987,410108,\n410112,郊区,1983,1987,410108,\n410121,荥阳县,1981,1994,410182,\n410123,新郑县,1983,1994,410184,\n410124,巩县,1983,1991,410181,\n410125,登封县,1983,1994,410185,\n410126,密县,1983,1994,410183,\n410205,南关区,1983,2005,410200,410204;410205\n410211,金明区,2005,2014,410202,\n410211,郊区,1983,2005,410200,410202;410203;410204;410205\n410224,开封县,1983,2014,410212,\n410306,吉利区,1983,2021,410308,\n410311,郊区,1983,2000,410300,410302;410303;410304;410305;410311\n410321,偃师县,1983,1993,410307,\n410322,孟津县,1983,2021,410308,\n410381,偃师市,1993,2021,410307,\n410411,郊区,1983,1994,410411,\n410412,舞钢区,1983,1990,410481,\n410424,临汝县,1986,1988,410482,\n410426,襄城县,1986,1997,411025,\n410504,铁西区,1983,2002,410505,\n410511,郊区,1983,2002,410500,410502;410503;410505;410506\n410521,林县,1983,1994,410581,\n410524,淇县,1983,1986,410622,\n410525,浚县,1983,1986,410621,\n410611,郊区,1983,2001,410611,\n410703,新华区,1983,2003,410700,410703;410711\n410704,北站区,1983,2003,410704,\n410711,郊区,1983,2003,410700,410702;410703;410711\n410722,汲县,1983,1988,410781,\n410723,辉县,1986,1988,410782,\n410728,长垣县,1986,2019,410783,\n410811,郊区,1983,1990,410811,\n410824,沁阳县,1986,1989,410882,\n410826,孟县,1986,1996,410883,\n410827,济源县,1986,1988,419001,\n410881,济源市,1990,1996,419001,\n410902,市区,1985,2002,410902,\n410911,郊区,1983,1987,410928,\n410921,滑县,1983,1986,410526,\n410924,内黄县,1983,1986,410527,\n410925,长垣县,1983,1986,410783,\n411021,禹县,1986,1988,411081,\n411022,长葛县,1986,1993,411082,\n411023,许昌县,1986,2016,411003,\n411123,郾城县,1986,2004,411100,411102;411103;411104\n411219,义马市,1986,1987,411281,\n411222,陕县,1986,2015,411203,\n411223,灵宝县,1986,1993,411282,\n411626,淮阳县,2000,2019,411603,\n412100,安阳地区,1981,1983,410500,\n412121,林县,1981,1983,410581,\n412122,安阳县,1981,1983,410522,\n412123,汤阴县,1981,1983,410523,\n412124,淇县,1981,1983,410622,\n412125,浚县,1981,1983,410621,\n412126,濮阳县,1981,1983,410928,\n412127,滑县,1981,1983,410526,\n412128,清丰县,1981,1983,410922,\n412129,南乐县,1981,1983,410923,\n412130,内黄县,1981,1983,410527,\n412131,长垣县,1981,1983,410783,\n412132,范县,1981,1983,410926,\n412133,台前县,1981,1983,410927,\n412200,新乡地区,1981,1986,410700,\n412221,沁阳县,1981,1986,410882,\n412222,博爱县,1981,1983,410822,\n412223,济源县,1981,1986,419001,\n412224,孟县,1981,1986,410883,\n412225,温县,1981,1986,410825,\n412226,武陟县,1981,1986,410823,\n412227,修武县,1981,1983,410821,\n412228,获嘉县,1981,1986,410724,\n412229,新乡县,1981,1983,410721,\n412230,辉县,1981,1986,410782,\n412231,汲县,1981,1983,410781,\n412232,原阳县,1981,1986,410725,\n412233,延津县,1981,1986,410726,\n412234,封丘县,1981,1986,410727,\n412300,商丘地区,1981,1997,411400,\n412301,商丘市,1981,1997,411402,\n412302,永城市,1996,1997,411481,\n412321,虞城县,1981,1997,411425,\n412322,商丘县,1981,1997,411400,411402;411403\n412323,民权县,1981,1997,411421,\n412324,宁陵县,1981,1997,411423,\n412325,睢县,1981,1997,411422,\n412326,夏邑县,1981,1997,411426,\n412327,柘城县,1981,1997,411424,\n412328,永城县,1981,1996,411481,\n412400,开封地区,1981,1983,410200,\n412421,杞县,1981,1983,410221,\n412422,通许县,1981,1983,410222,\n412423,尉氏县,1981,1983,410223,\n412424,开封县,1981,1983,410212,\n412425,中牟县,1981,1983,410122,\n412426,新郑县,1981,1983,410184,\n412427,巩县,1981,1983,410181,\n412428,登封县,1981,1983,410185,\n412429,密县,1981,1983,410183,\n412430,兰考县,1981,1983,410225,\n412500,洛阳地区,1981,1986,410300,\n412501,三门峡市,1981,1986,411202,\n412502,义马市,1981,1986,411281,\n412521,偃师县,1981,1983,410307,\n412522,孟津县,1981,1983,410308,\n412523,新安县,1981,1983,410323,\n412524,渑池县,1981,1986,411221,\n412525,陕县,1981,1986,411203,\n412526,灵宝县,1981,1986,411282,\n412527,伊川县,1981,1986,410329,\n412528,汝阳县,1981,1986,410326,\n412529,嵩县,1981,1986,410325,\n412530,洛宁县,1981,1986,410328,\n412531,卢氏县,1981,1986,411224,\n412532,栾川县,1981,1986,410324,\n412533,临汝县,1981,1986,410482,\n412534,宜阳县,1981,1986,410327,\n412600,许昌地区,1981,1986,410400,\n412601,许昌市,1981,1986,411002,\n412602,漯河市,1981,1986,411102,\n412621,长葛县,1981,1986,411082,\n412622,禹县,1981,1986,411081,\n412623,鄢陵县,1981,1986,411024,\n412624,许昌县,1981,1986,411003,\n412625,郏县,1981,1986,410425,\n412626,临颍县,1981,1986,411122,\n412627,襄城县,1981,1986,411025,\n412628,宝丰县,1981,1983,410421,\n412629,郾城县,1981,1986,411100,411102;411103;411104\n412630,叶县,1981,1983,410422,\n412631,鲁山县,1981,1983,410423,\n412632,舞阳县,1981,1986,411121,\n412700,周口地区,1981,2000,411600,\n412701,周口市,1981,2000,411602,\n412702,项城市,1993,2000,411681,\n412721,扶沟县,1981,2000,411621,\n412722,西华县,1981,2000,411622,\n412723,商水县,1981,2000,411623,\n412724,太康县,1981,2000,411627,\n412725,鹿邑县,1981,2000,411628,\n412726,郸城县,1981,2000,411625,\n412727,淮阳县,1981,2000,411603,\n412728,沈丘县,1981,2000,411624,\n412729,项城县,1981,1993,411681,\n412800,驻马店地区,1981,2000,411700,\n412801,驻马店市,1981,2000,411702,\n412821,确山县,1981,2000,411725,\n412822,泌阳县,1981,2000,411726,\n412823,遂平县,1981,2000,411728,\n412824,西平县,1981,2000,411721,\n412825,上蔡县,1981,2000,411722,\n412826,汝南县,1981,2000,411727,\n412827,平舆县,1981,2000,411723,\n412828,新蔡县,1981,2000,411729,\n412829,正阳县,1981,2000,411724,\n412900,南阳地区,1981,1994,411300,\n412901,南阳市,1981,1994,411300,411302;411303\n412902,邓州市,1988,1994,411381,\n412921,南召县,1981,1994,411321,\n412922,方城县,1981,1994,411322,\n412923,西峡县,1981,1994,411323,\n412924,南阳县,1981,1994,411300,411302;411303\n412925,镇平县,1981,1994,411324,\n412926,内乡县,1981,1994,411325,\n412927,淅川县,1981,1994,411326,\n412928,社旗县,1981,1994,411327,\n412929,唐河县,1981,1994,411328,\n412930,邓县,1981,1988,411381,\n412931,新野县,1981,1994,411329,\n412932,桐柏县,1981,1994,411330,\n413000,信阳地区,1981,1998,411500,\n413001,信阳市,1981,1998,411500,411502;411503\n413021,息县,1981,1998,411528,\n413022,淮滨县,1981,1998,411527,\n413023,信阳县,1981,1998,411500,411502;411503\n413024,潢川县,1981,1998,411526,\n413025,光山县,1981,1998,411522,\n413026,固始县,1981,1998,411525,\n413027,商城县,1981,1998,411524,\n413028,罗山县,1981,1998,411521,\n413029,新县,1981,1998,411523,\n419001,义马市,1987,1990,411281,\n419002,汝州市,1988,1990,410482,\n419003,济源市,1988,1990,419001,\n419004,禹州市,1988,1990,411081,\n419005,卫辉市,1988,1990,410781,\n419006,辉县市,1988,1990,410782,\n419007,沁阳市,1989,1990,410882,\n420121,汉阳县,1981,1992,420114,\n420122,武昌县,1981,1995,420115,\n420123,黄陂县,1983,1998,420116,\n420124,新洲县,1983,1998,420117,\n420203,石灰窑区,1983,2001,420203,\n420221,大冶县,1981,1994,420281,\n420321,郧县,1994,2014,420304,\n420400,沙市市,1981,1994,421002,\n420521,宜昌县,1992,2001,420500,420504;420506\n420523,枝江县,1992,1996,420583,\n420581,枝城市,1992,1998,420581,\n420600,襄樊市,1981,2010,420600,\n420603,樊东区,1984,1995,420606,\n420604,樊西区,1984,1995,420606,\n420605,郊区,1984,1995,420600,420602;420606\n420607,襄阳区,2001,2010,420607,\n420619,随州市,1983,1986,421300,421303;421321\n420620,老河口市,1983,1986,420682,\n420621,襄阳县,1983,2001,420600,420602;420606;420607\n420622,枣阳县,1983,1988,420683,\n420623,宜城县,1983,1994,420684,\n420681,随州市,1990,1994,421300,421303;421321\n420703,黄州区,1984,1987,421102,\n420803,沙洋区,1985,1998,420822,\n420821,京山县,1996,2018,420882,\n420924,汉川县,1993,1997,420984,\n420983,广水市,1993,2000,421381,\n421000,荆沙市,1994,1996,421000,\n421004,江陵区,1996,1998,421024,\n421004,江陵区,1994,1996,421024,\n421023,监利县,1996,2020,421088,\n421023,监利县,1994,1996,421088,\n421024,松滋县,1994,1995,421087,\n421025,京山县,1994,1996,420882,\n421082,钟祥市,1994,1996,420881,\n421302,曾都区,2000,2009,421303,\n422100,黄冈地区,1981,1995,421100,\n422101,麻城市,1986,1995,421181,\n422101,鄂城市,1981,1983,420700,\n422102,武穴市,1987,1995,421182,\n422103,黄州市,1990,1995,421100,421102;421121\n422121,黄冈县,1981,1990,421100,421102;421121\n422122,新洲县,1981,1983,420117,\n422123,红安县,1981,1995,421122,\n422124,麻城县,1981,1986,421181,\n422125,罗田县,1981,1995,421123,\n422126,英山县,1981,1995,421124,\n422127,浠水县,1981,1995,421125,\n422128,蕲春县,1981,1995,421126,\n422129,广济县,1981,1987,421182,\n422130,黄梅县,1981,1995,421127,\n422131,鄂城县,1981,1983,420700,\n422200,孝感地区,1981,1993,420900,\n422201,孝感市,1983,1993,420900,420902;420921\n422202,应城市,1986,1993,420981,\n422203,安陆市,1987,1993,420982,\n422204,广水市,1988,1993,421381,\n422221,孝感县,1981,1983,420900,420902;420921\n422222,黄陂县,1981,1983,420116,\n422223,大悟县,1981,1993,420922,\n422224,应山县,1981,1988,421381,\n422225,安陆县,1981,1987,420982,\n422226,云梦县,1981,1993,420923,\n422227,应城县,1981,1986,420981,\n422228,汉川县,1981,1993,420984,\n422300,咸宁地区,1981,1998,421200,\n422301,咸宁市,1983,1998,421202,\n422302,蒲圻市,1986,1998,421281,\n422321,咸宁县,1981,1983,421202,\n422322,嘉鱼县,1981,1998,421221,\n422323,蒲圻县,1981,1986,421281,\n422324,通城县,1981,1998,421222,\n422325,崇阳县,1981,1998,421223,\n422326,通山县,1981,1998,421224,\n422327,阳新县,1981,1996,420222,\n422400,荆州地区,1981,1994,421000,\n422401,仙桃市,1986,1994,429004,\n422401,荆门市,1981,1983,420800,\n422402,石首市,1986,1994,421081,\n422403,洪湖市,1987,1994,421083,\n422404,天门市,1987,1994,429006,\n422405,潜江市,1988,1994,429005,\n422406,钟祥市,1992,1994,420881,\n422421,江陵县,1981,1994,421024,\n422422,松滋县,1981,1994,421087,\n422423,公安县,1981,1994,421022,\n422424,石首县,1981,1986,421081,\n422425,监利县,1981,1994,421088,\n422426,洪湖县,1981,1987,421083,\n422427,沔阳县,1981,1986,429004,\n422428,天门县,1981,1987,429006,\n422429,潜江县,1981,1988,429005,\n422430,荆门县,1981,1983,420800,\n422431,钟祥县,1981,1992,420881,\n422432,京山县,1981,1994,420882,\n422500,襄阳地区,1981,1983,420600,\n422501,随州市,1981,1983,421300,421303;421321\n422502,老河口市,1981,1983,420682,\n422521,襄阳县,1981,1983,420600,420602;420606;420607\n422522,枣阳县,1981,1983,420683,\n422523,随县,1981,1983,421321,\n422524,宜城县,1981,1983,420684,\n422525,南漳县,1981,1983,420624,\n422526,光化县,1981,1983,420682,\n422527,谷城县,1981,1983,420625,\n422528,保康县,1981,1983,420626,\n422600,郧阳地区,1981,1994,420000,420300;420000\n422601,丹江口市,1983,1994,420381,\n422621,均县,1981,1983,420381,\n422622,郧县,1981,1994,420304,\n422623,郧西县,1981,1994,420322,\n422624,竹山县,1981,1994,420323,\n422625,竹溪县,1981,1994,420324,\n422626,房县,1981,1994,420325,\n422627,神农架林区,1981,1983,429021,\n422700,宜昌地区,1981,1992,420500,\n422701,枝城市,1987,1992,420581,\n422702,当阳市,1988,1992,420582,\n422721,宜昌县,1981,1992,420500,420504;420506\n422722,宜都县,1981,1987,420581,\n422723,枝江县,1981,1992,420583,\n422724,当阳县,1981,1988,420582,\n422725,远安县,1981,1992,420525,\n422726,兴山县,1981,1992,420526,\n422727,秭归县,1981,1992,420527,\n422728,长阳土家族自治县,1984,1992,420528,\n422728,长阳县,1981,1984,420528,\n422729,五峰土家族自治县,1984,1992,420529,\n422729,五峰县,1981,1984,420529,\n422800,鄂西土家族苗族自治州,1983,1993,422800,\n422800,恩施地区,1981,1983,422800,\n422821,恩施县,1981,1983,422801,\n422824,利川县,1983,1986,422802,\n422824,利川县,1981,1983,422802,\n422827,来凤土家族自治县,1981,1983,422827,\n422828,鹤峰土家族自治县,1981,1983,422828,\n422921,神农架林区,1990,1994,429021,\n422921,神农架林区,1983,1986,429021,\n429001,随州市,1994,2000,421300,421303;421321\n429001,随州市,1986,1990,421300,421303;421321\n429002,老河口市,1986,1990,420682,\n429003,枣阳市,1988,1990,420683,\n430102,东区,1983,1996,430102,\n430103,南区,1983,1996,430100,430103;430111\n430104,西区,1983,1996,430100,430103;430104;430105\n430105,北区,1983,1996,430105,\n430111,郊区,1983,1996,430100,430102;430103;430104;430105;430111\n430122,望城县,1981,2011,430112,\n430123,浏阳县,1983,1993,430181,\n430124,宁乡县,1983,2017,430182,\n430202,东区,1983,1997,430200,430202;430204\n430203,北区,1983,1997,430200,430203;430204\n430204,南区,1983,1997,430203,\n430211,郊区,1983,1997,430200,430202;430203;430204;430211\n430219,醴陵市,1985,1986,430281,\n430221,株洲县,1981,2018,430212,\n430222,醴陵县,1983,1985,430281,\n430225,酃县,1983,1994,430225,\n430303,湘江区,1983,1992,430302,\n430305,板塘区,1983,1992,430304,\n430306,韶山区,1988,1990,430382,\n430311,郊区,1983,1992,430300,430302;430304\n430312,韶山区,1984,1988,430382,\n430322,湘乡县,1983,1986,430381,\n430402,江东区,1983,2001,430405,\n430403,城南区,1983,2001,430400,430406;430408\n430404,城北区,1983,2001,430400,430407;430408\n430411,郊区,1983,2001,430400,430405;430406;430407;430408\n430425,常宁县,1983,1996,430482,\n430427,耒阳县,1983,1986,430481,\n430502,东区,1983,1997,430500,430502;430511\n430503,西区,1983,1997,430503,\n430504,桥头区,1983,1987,430500,430502;430511\n430511,郊区,1983,1997,430500,430502;430503;430511\n430521,邵东县,1983,2019,430582,\n430526,武冈县,1986,1994,430581,\n430602,南区,1984,1996,430602,\n430603,北区,1984,1996,430603,\n430611,郊区,1984,1996,430600,430602;430611\n430622,临湘县,1986,1992,430682,\n430625,汨罗县,1986,1987,430681,\n430800,大庸市,1988,1994,430800,\n431102,芝山区,1995,2005,431102,\n431121,祁阳县,1995,2021,431181,\n432100,湘潭地区,1981,1983,430300,\n432121,湘潭县,1981,1983,430321,\n432122,湘乡县,1981,1983,430381,\n432123,醴陵县,1981,1983,430281,\n432124,浏阳县,1981,1983,430181,\n432125,攸县,1981,1983,430223,\n432126,茶陵县,1981,1983,430224,\n432127,酃县,1981,1983,430225,\n432200,岳阳地区,1981,1986,430600,\n432201,岳阳市,1981,1983,430600,\n432222,平江县,1981,1986,430626,\n432223,湘阴县,1981,1986,430624,\n432224,汨罗县,1981,1986,430681,\n432225,临湘县,1981,1986,430682,\n432226,华容县,1981,1986,430623,\n432300,益阳地区,1981,1994,430900,\n432301,益阳市,1981,1994,430900,430902;430903\n432302,沅江市,1988,1994,430981,\n432321,益阳县,1981,1994,430900,430902;430903\n432322,南县,1981,1994,430921,\n432323,沅江县,1981,1988,430981,\n432324,宁乡县,1981,1983,430182,\n432325,桃江县,1981,1994,430922,\n432326,安化县,1981,1994,430923,\n432400,常德地区,1981,1988,430700,\n432401,常德市,1981,1988,430702,\n432402,津市市,1981,1988,430781,\n432421,常德县,1981,1988,430700,430702;430703\n432422,安乡县,1981,1988,430721,\n432423,汉寿县,1981,1988,430722,\n432424,澧县,1981,1988,430723,\n432425,临澧县,1981,1988,430724,\n432426,桃源县,1981,1988,430725,\n432427,石门县,1981,1988,430726,\n432428,慈利县,1981,1988,430821,\n432500,娄底地区,1982,1999,431300,\n432500,涟源地区,1981,1982,430000,431300;430500\n432501,娄底市,1982,1999,431302,\n432501,娄底市,1981,1982,431302,\n432502,冷水江市,1982,1999,431381,\n432502,冷水江市,1981,1982,431381,\n432503,涟源市,1987,1999,431382,\n432521,涟源县,1982,1987,431382,\n432521,涟源县,1981,1982,431382,\n432522,双峰县,1982,1999,431321,\n432522,双峰县,1981,1982,431321,\n432523,邵东县,1982,1983,430582,\n432523,邵东县,1981,1982,430582,\n432524,新化县,1982,1999,431322,\n432524,新化县,1981,1982,431322,\n432525,新邵县,1982,1983,430522,\n432525,新邵县,1981,1982,430522,\n432600,邵阳地区,1981,1986,430500,\n432621,邵阳县,1981,1986,430523,\n432622,隆回县,1981,1986,430524,\n432623,武冈县,1981,1986,430581,\n432624,洞口县,1981,1986,430525,\n432625,新宁县,1981,1986,430528,\n432626,绥宁县,1981,1986,430527,\n432627,城步苗族自治县,1981,1986,430529,\n432700,衡阳地区,1981,1983,430400,\n432721,衡阳县,1981,1983,430421,\n432722,衡南县,1981,1983,430422,\n432723,衡山县,1981,1983,430423,\n432724,衡东县,1981,1983,430424,\n432725,常宁县,1981,1983,430482,\n432726,祁东县,1981,1983,430426,\n432727,祁阳县,1981,1983,431181,\n432800,郴州地区,1981,1994,431000,\n432801,郴州市,1981,1994,431000,431002;431003\n432802,资兴市,1984,1994,431081,\n432821,郴县,1981,1994,431000,431002;431003\n432822,桂阳县,1981,1994,431021,\n432823,永兴县,1981,1994,431023,\n432824,宜章县,1981,1994,431022,\n432825,资兴县,1981,1984,431081,\n432826,嘉禾县,1981,1994,431024,\n432827,临武县,1981,1994,431025,\n432828,汝城县,1981,1994,431026,\n432829,桂东县,1981,1994,431027,\n432830,耒阳县,1981,1983,430481,\n432831,安仁县,1981,1994,431028,\n432900,零陵地区,1981,1995,431102,\n432901,永州市,1982,1995,431102,\n432902,冷水滩市,1984,1995,431103,\n432921,零陵县,1981,1984,431100,431102;431103\n432922,东安县,1981,1995,431122,\n432923,道县,1981,1995,431124,\n432924,宁远县,1981,1995,431126,\n432925,江永县,1981,1995,431125,\n432926,江华瑶族自治县,1981,1995,431129,\n432927,蓝山县,1981,1995,431127,\n432928,新田县,1981,1995,431128,\n432929,双牌县,1981,1995,431123,\n432930,祁阳县,1983,1995,431181,\n433000,怀化地区,1981,1997,431200,\n433001,怀化市,1981,1997,431200,431202;431221\n433002,洪江市,1981,1997,431281,\n433021,黔阳县,1981,1997,431281,\n433022,沅陵县,1981,1997,431222,\n433023,辰溪县,1981,1997,431223,\n433024,溆浦县,1981,1997,431224,\n433025,麻阳苗族自治县,1988,1997,431226,\n433025,麻阳县,1981,1988,431226,\n433026,新晃侗族自治县,1981,1997,431227,\n433027,芷江侗族自治县,1986,1997,431228,\n433027,芷江县,1981,1986,431228,\n433028,怀化县,1981,1982,431200,431202;431221\n433029,会同县,1981,1997,431225,\n433030,靖州苗族侗族自治县,1987,1997,431229,\n433030,靖县,1981,1987,431229,\n433031,通道侗族自治县,1981,1997,431230,\n433102,大庸市,1985,1988,430800,430802;430811\n433121,吉首县,1981,1982,433101,\n433128,大庸县,1981,1985,430800,430802;430811\n433129,桑植县,1981,1988,430822,\n439001,醴陵市,1986,1990,430281,\n439002,湘乡市,1986,1990,430381,\n439003,耒阳市,1986,1990,430481,\n439004,汨罗市,1987,1990,430681,\n439005,津市市,1988,1990,430781,\n440102,东山区,1983,2005,440104,\n440107,芳村区,1985,2005,440103,\n440111,郊区,1983,1987,440111,\n440116,萝岗区,2005,2014,440112,\n440121,花县,1981,1993,440114,\n440122,从化县,1981,1994,440117,\n440123,新丰县,1981,1988,440233,\n440124,龙门县,1981,1988,441324,\n440125,增城县,1981,1993,440118,\n440126,番禺县,1981,1992,440113,\n440127,清远县,1983,1988,441800,441802;441803\n440128,佛冈县,1983,1988,441821,\n440181,番禺市,1992,2000,440113,\n440182,花都市,1993,2000,440114,\n440183,增城市,1993,2014,440118,\n440184,从化市,1994,2014,440117,\n440202,北江区,1984,2004,440204,\n440221,曲江县,1981,2004,440200,440203;440204;440205;440224\n440223,南雄县,1983,1996,440282,\n440225,乐昌县,1983,1994,440281,\n440226,连县,1983,1988,441882,\n440227,阳山县,1983,1988,441823,\n440228,英德县,1983,1988,441881,\n440230,连山壮族瑶族自治县,1983,1988,441825,\n440231,连南瑶族自治县,1983,1988,441826,\n440321,宝安县,1982,1992,440300,440306;440307\n440421,斗门县,1983,2001,440400,440403;440404\n440502,同平区,1983,1991,440511,\n440503,安平区,1983,1991,440511,\n440504,公园区,1983,1991,440500,440507;440511\n440505,金砂区,1983,1991,440500,440507;440511\n440506,达濠区,1984,2003,440500,440511;440512\n440508,金园区,1991,2003,440500,440507;440511\n440509,升平区,1991,2003,440511,\n440510,河浦区,1994,2003,440512,\n440511,郊区,1983,1991,440500,440507;440511\n440520,潮州市,1983,1986,445100,445102;445103\n440521,澄海县,1983,1994,440500,440507;440515\n440522,饶平县,1983,1991,445122,\n440524,潮阳县,1983,1993,440500,440513;440514\n440525,揭阳县,1983,1991,445200,445202;445203\n440526,揭西县,1983,1991,445222,\n440527,普宁县,1983,1991,445281,\n440528,惠来县,1983,1991,445224,\n440581,潮州市,1990,1991,445100,445102;445103\n440582,潮阳市,1993,2003,440500,440513;440514\n440583,澄海市,1994,2003,440500,440507;440515\n440602,城区,1987,2002,440604,\n440602,汾江区,1984,1987,440604,\n440603,石湾区,1984,2002,440604,\n440620,中山市,1983,1988,442000,\n440621,三水县,1983,1993,440607,\n440622,南海县,1983,1992,440600,440604;440605\n440623,顺德县,1983,1992,440606,\n440624,高明县,1983,1994,440608,\n440681,顺德市,1992,2002,440606,\n440682,南海市,1992,2002,440600,440604;440605\n440683,三水市,1993,2002,440607,\n440684,高明市,1994,2002,440608,\n440702,城区,1984,1994,440704,\n440711,郊区,1984,1994,440703,\n440721,新会县,1983,1992,440700,440703;440705\n440722,台山县,1983,1992,440781,\n440723,恩平县,1983,1994,440785,\n440724,开平县,1983,1993,440783,\n440725,鹤山县,1983,1993,440784,\n440726,阳江县,1983,1988,441700,441702;441704;441721\n440727,阳春县,1983,1988,441781,\n440782,新会市,1992,2002,440700,440703;440705\n440811,郊区,1983,1994,440811,\n440821,吴川县,1983,1994,440883,\n440822,廉江县,1983,1993,440881,\n440824,海康县,1983,1994,440882,\n440903,茂港区,2001,2014,440904,\n440921,信宜县,1983,1995,440983,\n440922,高州县,1983,1993,440981,\n440923,电白县,1983,2014,440904,\n440924,化州县,1983,1994,440982,\n441000,海口市,1987,1988,460100,\n441100,三亚市,1987,1988,460200,\n441221,高要县,1988,1993,441204,\n441222,四会县,1988,1993,441284,\n441227,云浮县,1988,1992,445302,\n441228,新兴县,1988,1994,445321,\n441229,郁南县,1988,1994,445322,\n441230,罗定县,1988,1993,445381,\n441281,云浮市,1992,1994,445302,\n441282,罗定市,1993,1994,445381,\n441283,高要市,1993,2015,441204,\n441321,惠阳县,1988,1994,441300,441302;441303\n441381,惠阳市,1994,2003,441300,441302;441303\n441421,梅县,1988,2013,441403,\n441425,兴宁县,1988,1994,441481,\n441522,陆丰县,1988,1995,441581,\n441611,郊区,1988,1993,441625,\n441703,阳东区,1988,1991,441704,\n441722,阳春县,1988,1994,441781,\n441723,阳东县,1991,2014,441704,\n441811,清郊区,1988,1992,441803,\n441822,英德县,1988,1994,441881,\n441824,连县,1988,1994,441882,\n441827,清新县,1992,2012,441803,\n442100,海南行政区,1981,1988,460000,460000;460100\n442101,海口市,1981,1987,460100,\n442102,通什市,1987,1988,469001,\n442121,琼山县,1981,1988,460100,460105;460106;460107;460108\n442122,文昌县,1981,1988,469005,\n442123,琼海县,1981,1988,469002,\n442124,万宁县,1981,1988,469006,\n442125,定安县,1981,1988,469021,\n442126,屯昌县,1981,1988,469022,\n442127,澄迈县,1981,1988,469023,\n442128,临高县,1981,1988,469024,\n442129,儋县,1981,1988,460400,\n442130,东方黎族自治县,1987,1988,469007,\n442131,乐东黎族自治县,1987,1988,469027,\n442132,琼中黎族苗族自治县,1987,1988,469030,\n442133,保亭黎族苗族自治县,1987,1988,469029,\n442134,陵水黎族自治县,1987,1988,469028,\n442135,白沙黎族自治县,1987,1988,469025,\n442136,昌江黎族自治县,1987,1988,469026,\n442137,西沙、南沙、中沙群岛,1987,1988,460300,\n442200,海南黎族苗族自治州,1981,1987,460000,\n442201,三亚市,1984,1987,460200,\n442202,通什市,1986,1987,469001,\n442221,崖县,1981,1984,460200,\n442222,东方县,1981,1987,469007,\n442223,乐东县,1981,1987,469027,\n442224,琼中县,1981,1987,469030,\n442225,保亭县,1981,1987,469029,\n442226,陵水县,1981,1987,469028,\n442227,白沙县,1981,1987,469025,\n442228,昌江县,1981,1987,469026,\n442229,西沙、南沙、中沙群岛,1981,1987,460300,\n442300,汕头地区,1981,1983,440500,\n442301,汕头市,1981,1983,440500,440507;440511\n442302,潮州市,1981,1983,445100,445102;445103\n442321,潮安县,1981,1983,445100,445102;445103\n442322,澄海县,1981,1983,440500,440507;440515\n442323,饶平县,1981,1983,445122,\n442324,南澳县,1981,1983,440523,\n442325,潮阳县,1981,1983,440500,440513;440514\n442326,揭阳县,1981,1983,445200,445202;445203\n442327,揭西县,1981,1983,445222,\n442328,普宁县,1981,1983,445281,\n442329,惠来县,1981,1983,445224,\n442330,陆丰县,1981,1983,441500,441523;441581\n442331,海丰县,1981,1983,441521,\n442400,梅县地区,1981,1988,441400,\n442401,梅县市,1983,1988,441400,441402;441403\n442401,梅州市,1981,1983,441400,441402;441403\n442421,梅县,1981,1983,441400,441402;441403\n442422,大埔县,1981,1988,441422,\n442423,丰顺县,1981,1988,441423,\n442424,五华县,1981,1988,441424,\n442425,兴宁县,1981,1988,441481,\n442426,平远县,1981,1988,441426,\n442427,蕉岭县,1981,1988,441427,\n442500,惠阳地区,1981,1988,440000,441300;440000;441600;441500\n442501,惠州市,1981,1988,441302,\n442502,东莞市,1985,1988,441900,\n442521,惠阳县,1981,1988,441300,441302;441303\n442522,紫金县,1981,1988,441621,\n442523,和平县,1981,1988,441624,\n442524,连平县,1981,1988,441623,\n442525,河源县,1981,1988,441600,441602;441625\n442526,博罗县,1981,1988,441322,\n442527,东莞县,1981,1985,441900,\n442528,惠东县,1981,1988,441323,\n442529,龙川县,1981,1988,441622,\n442530,陆丰县,1983,1988,441500,441523;441581\n442531,海丰县,1983,1988,441521,\n442600,韶关地区,1981,1983,440200,\n442621,始兴县,1981,1983,440222,\n442622,南雄县,1981,1983,440282,\n442623,仁化县,1981,1983,440224,\n442624,乐昌县,1981,1983,440281,\n442625,连县,1981,1983,441882,\n442626,阳山县,1981,1983,441823,\n442627,英德县,1981,1983,441881,\n442628,清远县,1981,1983,441800,441802;441803\n442629,佛冈县,1981,1983,441821,\n442630,翁源县,1981,1983,440229,\n442631,连山壮族瑶族自治县,1981,1983,441825,\n442632,连南瑶族自治县,1981,1983,441826,\n442633,乳源瑶族自治县,1981,1983,440232,\n442700,佛山地区,1981,1983,440600,\n442701,佛山市,1981,1983,440600,\n442702,江门市,1981,1983,440700,\n442721,三水县,1981,1983,440607,\n442722,南海县,1981,1983,440600,440604;440605\n442723,顺德县,1981,1983,440606,\n442724,中山县,1981,1983,442000,\n442725,斗门县,1981,1983,440400,440403;440404\n442726,新会县,1981,1983,440700,440703;440705\n442727,台山县,1981,1983,440781,\n442728,恩平县,1981,1983,440785,\n442729,开平县,1981,1983,440783,\n442731,鹤山县,1981,1983,440784,\n442732,高明县,1981,1983,440608,\n442800,肇庆地区,1981,1988,441200,\n442801,肇庆市,1981,1988,441200,441202;441203\n442821,高要县,1981,1988,441204,\n442822,四会县,1981,1988,441284,\n442823,广宁县,1981,1988,441223,\n442824,怀集县,1981,1988,441224,\n442825,封开县,1981,1988,441225,\n442826,德庆县,1981,1988,441226,\n442827,云浮县,1981,1988,445302,\n442828,新兴县,1981,1988,445321,\n442829,郁南县,1981,1988,445322,\n442830,罗定县,1981,1988,445381,\n442900,湛江地区,1981,1983,440800,\n442901,湛江市,1981,1983,440800,440802;440803;440811\n442902,茂名市,1981,1983,440900,\n442921,阳江县,1981,1983,441700,441702;441704;441721\n442922,阳春县,1981,1983,441781,\n442923,信宜县,1981,1983,440983,\n442924,高州县,1981,1983,440981,\n442925,电白县,1981,1983,440904,\n442926,吴川县,1981,1983,440883,\n442927,化州县,1981,1983,440982,\n442928,廉江县,1981,1983,440881,\n442929,遂溪县,1981,1983,440823,\n442930,海康县,1981,1983,440882,\n442931,徐闻县,1981,1983,440825,\n445121,潮安县,1991,2013,445100,445102;445103\n445221,揭东县,1991,2012,445200,445202;445203\n445223,普宁县,1991,1993,445281,\n445323,云安县,1996,2014,445300,445302;445303\n449001,潮州市,1986,1990,445100,445102;445103\n450103,新城区,1983,2004,450103,\n450104,城北区,1983,2004,450107,\n450106,永新区,1983,2004,450100,450105;450107\n450111,市郊区,1984,2001,450100,450102;450103;450105;450107\n450121,邕宁县,1983,2004,450100,450102;450103;450105;450108;450109\n450122,武鸣县,1983,2015,450110,\n450127,横县,2002,2021,450181,\n450211,市郊区,1984,2002,450200,450202;450203;450204;450205\n450221,柳江县,1983,2016,450206,\n450311,市郊区,1984,1996,450300,450302;450303;450304;450305;450311\n450322,临桂县,1983,2013,450312,\n450331,荔浦县,1998,2018,450381,\n450402,白云区,1983,1984,450403,\n450404,蝶山区,1983,2013,450403,\n450405,鸳江区,1983,1984,450403,\n450411,市郊区,1984,2003,450400,450403;450405\n450511,市郊区,1984,1994,450500,450502;450503\n451021,田阳县,2002,2019,451003,\n451023,平果县,2002,2019,451082,\n451025,靖西县,2002,2015,451081,\n451281,宜州市,2002,2016,451203,\n452100,南宁地区,1981,2002,450100,\n452101,凭祥市,1981,2002,451481,\n452121,邕宁县,1981,1983,450100,450102;450103;450105;450108;450109\n452122,横县,1981,2002,450181,\n452123,宾阳县,1981,2002,450126,\n452124,上林县,1981,2002,450125,\n452125,武鸣县,1981,1983,450110,\n452126,隆安县,1981,2002,450123,\n452127,马山县,1981,2002,450124,\n452128,扶绥县,1981,2002,451421,\n452129,崇左县,1981,2002,451402,\n452130,大新县,1981,2002,451424,\n452131,天等县,1981,2002,451425,\n452132,宁明县,1981,2002,451422,\n452133,龙州县,1981,2002,451423,\n452200,柳州地区,1981,2002,450200,\n452201,合山市,1981,2002,451381,\n452221,柳江县,1981,1983,450206,\n452222,柳城县,1981,1983,450222,\n452223,鹿寨县,1981,2002,450223,\n452224,象州县,1981,2002,451322,\n452225,武宣县,1981,2002,451323,\n452226,来宾县,1981,2002,451302,\n452227,融安县,1981,2002,450224,\n452228,三江侗族自治县,1981,2002,450226,\n452229,融水苗族自治县,1981,2002,450225,\n452230,金秀瑶族自治县,1981,2002,451324,\n452231,忻城县,1981,2002,451321,\n452300,桂林地区,1981,1998,450300,\n452321,临桂县,1981,1983,450312,\n452322,灵川县,1981,1998,450323,\n452323,全州县,1981,1998,450324,\n452324,兴安县,1981,1998,450325,\n452325,永福县,1981,1998,450326,\n452327,灌阳县,1981,1998,450327,\n452328,龙胜各族自治县,1981,1998,450328,\n452329,资源县,1981,1998,450329,\n452330,平乐县,1981,1998,450330,\n452331,荔浦县,1981,1998,450381,\n452332,恭城瑶族自治县,1990,1998,450332,\n452332,恭城县,1981,1990,450332,\n452400,贺州地区,1997,2002,451100,\n452400,梧州地区,1981,1997,450400,\n452401,岑溪市,1995,1997,450481,\n452402,贺州市,1997,2002,451102,\n452421,岑溪县,1981,1995,450481,\n452422,苍梧县,1981,1983,450421,\n452423,藤县,1981,1997,450422,\n452424,昭平县,1997,2002,451121,\n452424,昭平县,1981,1997,451121,\n452425,蒙山县,1981,1997,450423,\n452426,贺县,1981,1997,451102,\n452427,钟山县,1997,2002,451122,\n452427,钟山县,1981,1997,451122,\n452428,富川瑶族自治县,1997,2002,451123,\n452428,富川瑶族自治县,1983,1997,451123,\n452428,富川县,1981,1983,451123,\n452500,玉林地区,1981,1997,450900,\n452501,玉林市,1983,1997,450900,450902;450924\n452502,贵港市,1988,1995,450800,450802;450803\n452503,桂平市,1994,1995,450881,\n452504,北流市,1994,1997,450981,\n452521,玉林县,1981,1983,450900,450902;450924\n452522,贵县,1981,1988,450800,450802;450803\n452523,桂平县,1981,1994,450881,\n452524,平南县,1981,1995,450821,\n452525,容县,1981,1997,450921,\n452526,北流县,1981,1994,450981,\n452527,陆川县,1981,1997,450922,\n452528,博白县,1981,1997,450923,\n452600,百色地区,1981,2002,451000,\n452601,百色市,1983,2002,451002,\n452621,百色县,1981,1983,451002,\n452622,田阳县,1981,2002,451003,\n452623,田东县,1981,2002,451022,\n452624,平果县,1981,2002,451082,\n452625,德保县,1981,2002,451024,\n452626,靖西县,1981,2002,451081,\n452627,那坡县,1981,2002,451026,\n452628,凌云县,1981,2002,451027,\n452629,乐业县,1981,2002,451028,\n452630,田林县,1981,2002,451029,\n452631,隆林各族自治县,1981,2002,451031,\n452632,西林县,1981,2002,451030,\n452700,河池地区,1981,2002,451200,\n452701,河池市,1983,2002,451202,\n452702,宜州市,1993,2002,451203,\n452721,河池县,1981,1983,451202,\n452722,宜山县,1981,1993,451203,\n452723,罗城仫佬族自治县,1983,2002,451225,\n452723,罗城县,1981,1983,451225,\n452724,环江毛南族自治县,1986,2002,451226,\n452724,环江县,1981,1986,451226,\n452725,南丹县,1981,2002,451221,\n452726,天峨县,1981,2002,451222,\n452727,凤山县,1981,2002,451223,\n452728,东兰县,1981,2002,451224,\n452729,巴马瑶族自治县,1981,2002,451227,\n452730,都安瑶族自治县,1981,2002,451228,\n452731,大化瑶族自治县,1987,2002,451229,\n452800,钦州地区,1981,1994,450700,\n452801,北海市,1981,1983,450500,\n452802,钦州市,1983,1994,450700,450702;450703\n452821,上思县,1981,1993,450621,\n452822,防城各族自治县,1981,1993,450600,450602;450603\n452823,钦州县,1981,1983,450700,450702;450703\n452824,灵山县,1981,1994,450721,\n452825,合浦县,1981,1987,450521,\n452826,浦北县,1981,1994,450722,\n460001,通什市,1988,2001,469001,\n460002,琼海市,1992,2001,469002,\n460003,儋州市,1993,2001,460400,\n460004,琼山市,1994,2001,460100,460105;460106;460107;460108\n460005,文昌市,1995,2001,469005,\n460006,万宁市,1996,2001,469006,\n460007,东方市,1997,2001,469007,\n460021,琼山县,1988,1994,460100,460105;460106;460107;460108\n460022,文昌县,1988,1995,469005,\n460023,琼海县,1988,1992,469002,\n460024,万宁县,1988,1996,469006,\n460025,定安县,1988,2001,469021,\n460026,屯昌县,1988,2001,469022,\n460027,澄迈县,1988,2001,469023,\n460028,临高县,1988,2001,469024,\n460029,儋县,1988,1993,460400,\n460030,白沙黎族自治县,1988,2001,469025,\n460031,昌江黎族自治县,1988,2001,469026,\n460032,东方黎族自治县,1988,1997,469007,\n460033,乐东黎族自治县,1988,2001,469027,\n460034,陵水黎族自治县,1988,2001,469028,\n460035,保亭黎族苗族自治县,1988,2001,469029,\n460036,琼中黎族苗族自治县,1988,2001,469030,\n460037,西沙群岛,1988,2001,460300,\n460038,南沙群岛,1988,2001,460300,\n460039,中沙群岛的岛礁及其海域,1988,2001,460300,\n460102,振东区,1990,2002,460100,460107;460108\n460103,新华区,1990,2002,460106,\n460104,秀英区,1990,2002,460105,\n469003,儋州市,2001,2015,460400,\n469004,琼山市,2001,2002,460100,460105;460106;460107;460108\n469031,西沙群岛,2001,2012,460300,\n469032,南沙群岛,2001,2012,460300,\n469033,中沙群岛的岛礁及其海域,2001,2012,460300,\n500101,万县区,1997,1998,500101,\n500105,江北区,1997,2025,500157,\n500110,万盛区,1997,2011,500110,\n500111,双桥区,1997,2011,500111,\n500112,渝北区,1997,2025,500000,500109;500157\n500221,长寿县,1997,2001,500115,\n500222,綦江县,1997,2011,500110,\n500223,潼南县,1997,2015,500152,\n500224,铜梁县,1997,2014,500151,\n500225,大足县,1997,2011,500111,\n500226,荣昌县,1997,2015,500153,\n500227,璧山县,1997,2014,500120,\n500228,梁平县,1997,2016,500155,\n500232,武隆县,1997,2016,500156,\n500234,开县,1997,2016,500154,\n500239,黔江土家族苗族自治县,1997,2000,500114,\n500381,江津市,1997,2006,500116,\n500382,合川市,1997,2006,500117,\n500383,永川市,1997,2006,500118,\n500384,南川市,1997,2006,500119,\n510102,东城区,1983,1990,510100,510104;510107;510108\n510103,西城区,1983,1990,510100,510105;510106;510107\n510111,金牛区,1983,1990,510106,\n510122,双流县,1981,2015,510116,\n510123,温江县,1983,2002,510115,\n510124,郫县,1983,2016,510117,\n510125,新都县,1983,2001,510114,\n510126,彭县,1983,1993,510182,\n510127,灌县,1983,1988,510181,\n510128,崇庆县,1983,1994,510184,\n510130,邛崃县,1983,1994,510183,\n510132,新津县,1983,2020,510118,\n510200,重庆市,1981,1997,500000,\n510202,渝中区,1994,1997,500103,\n510202,市中区,1983,1994,500103,\n510203,大渡口区,1983,1997,500104,\n510211,江北区,1983,1997,500157,\n510212,沙坪坝区,1983,1997,500106,\n510213,九龙坡区,1983,1997,500107,\n510214,南岸区,1983,1997,500108,\n510215,北碚区,1983,1997,500109,\n510216,万盛区,1993,1997,500110,\n510216,南桐矿区,1983,1993,500110,\n510217,双桥区,1983,1997,500111,\n510218,渝北区,1994,1997,500000,500109;500157\n510219,巴南区,1994,1997,500113,\n510221,长寿县,1981,1997,500115,\n510222,巴县,1981,1994,500000,500104;500106;500107;500108;500113\n510223,綦江县,1981,1997,500110,\n510224,江北县,1981,1994,500000,500109;500157\n510225,江津县,1983,1992,500116,\n510226,合川县,1983,1992,500117,\n510227,潼南县,1983,1997,500152,\n510228,铜梁县,1983,1997,500151,\n510229,永川县,1983,1992,500118,\n510230,大足县,1983,1997,500111,\n510231,荣昌县,1983,1997,500153,\n510232,璧山县,1983,1997,500120,\n510281,永川市,1992,1997,500118,\n510282,江津市,1992,1997,500116,\n510283,合川市,1992,1997,500117,\n510400,渡口市,1981,1987,510400,\n510502,市中区,1984,1995,510500,510502;510503;510504\n510523,纳溪县,1983,1995,510500,510502;510503\n510602,市中区,1984,1996,510600,510603;510604\n510621,德阳县,1983,1984,510600,510603;510604\n510622,绵竹县,1983,1996,510683,\n510624,广汉县,1983,1988,510681,\n510625,什邡县,1983,1995,510682,\n510626,罗江县,1996,2017,510604,\n510702,市中区,1985,1992,510700,510703;510704\n510721,江油县,1985,1988,510781,\n510724,安县,1985,2016,510705,\n510726,北川县,1985,2003,510726,\n510802,市中区,1985,2007,510802,\n510811,元坝区,1989,2013,510811,\n510902,市中区,1985,2003,510900,510903;510904\n510922,射洪县,1985,2019,510981,\n511021,内江县,1985,1989,511000,511002;511011\n511022,乐至县,1985,1998,512022,\n511023,安岳县,1985,1998,512021,\n511026,资阳县,1985,1993,512002,\n511027,简阳县,1985,1994,510185,\n511028,隆昌县,1985,2017,511083,\n511081,资阳市,1993,1998,512002,\n511082,简阳市,1994,1998,510185,\n511121,仁寿县,1985,1997,511421,\n511122,眉山县,1985,1997,511402,\n511125,峨眉县,1985,1988,511181,\n511127,洪雅县,1985,1997,511423,\n511128,彭山县,1985,1997,511403,\n511130,青神县,1985,1997,511425,\n511131,丹棱县,1985,1997,511424,\n511200,万县市,1992,1997,500000,\n511202,龙宝区,1992,1997,500101,\n511203,天城区,1992,1997,500101,\n511204,五桥区,1992,1997,500101,\n511221,开县,1992,1997,500154,\n511222,忠县,1992,1997,500233,\n511223,梁平县,1992,1997,500155,\n511224,云阳县,1992,1997,500235,\n511225,奉节县,1992,1997,500236,\n511226,巫山县,1992,1997,500237,\n511227,巫溪县,1992,1997,500238,\n511228,城口县,1992,1997,500229,\n511400,涪陵市,1995,1997,500000,\n511402,枳城区,1995,1997,500102,\n511403,李渡区,1995,1997,500102,\n511421,垫江县,1995,1997,500231,\n511422,彭山县,2000,2014,511403,\n511422,丰都县,1995,1997,500230,\n511423,武隆县,1995,1997,500156,\n511481,南川市,1995,1997,500119,\n511521,宜宾县,1996,2018,511500,511502;511504\n511522,南溪县,1996,2011,511503,\n511721,达县,1999,2013,511700,511702;511703\n511821,名山县,2000,2012,511803,\n512081,简阳市,2000,2016,510185,\n512100,永川地区,1981,1983,500000,\n512121,江津县,1981,1983,500116,\n512122,合川县,1981,1983,500117,\n512123,潼南县,1981,1983,500152,\n512124,铜梁县,1981,1983,500151,\n512125,永川县,1981,1983,500118,\n512126,大足县,1981,1983,500111,\n512127,荣昌县,1981,1983,500153,\n512128,璧山县,1981,1983,500120,\n512200,万县地区,1981,1992,500000,\n512201,万县市,1981,1992,500101,\n512221,万县,1981,1992,500101,\n512222,开县,1981,1992,500154,\n512223,忠县,1981,1992,500233,\n512224,梁平县,1981,1992,500155,\n512225,云阳县,1981,1992,500235,\n512226,奉节县,1981,1992,500236,\n512227,巫山县,1981,1992,500237,\n512228,巫溪县,1981,1992,500238,\n512229,城口县,1981,1992,500229,\n512300,涪陵地区,1981,1995,500000,\n512301,涪陵市,1983,1995,500102,\n512302,南川市,1994,1995,500119,\n512321,涪陵县,1981,1983,500102,\n512322,垫江县,1981,1995,500231,\n512323,南川县,1981,1994,500119,\n512324,丰都县,1981,1995,500230,\n512325,石柱土家族自治县,1983,1988,500240,\n512325,石柱县,1981,1983,500240,\n512326,武隆县,1981,1995,500156,\n512327,彭水苗族土家族自治县,1983,1988,500243,\n512327,彭水县,1981,1983,500243,\n512328,黔江土家族苗族自治县,1983,1988,500114,\n512328,黔江县,1981,1983,500114,\n512329,酉阳土家族苗族自治县,1983,1988,500242,\n512329,酉阳县,1981,1983,500242,\n512330,秀山土家族苗族自治县,1983,1988,500241,\n512330,秀山县,1981,1983,500241,\n512400,内江地区,1981,1985,511000,\n512401,内江市,1981,1985,511002,\n512421,内江县,1981,1985,511000,511002;511011\n512422,资中县,1981,1985,511025,\n512423,资阳县,1981,1985,512002,\n512424,简阳县,1981,1985,510185,\n512425,威远县,1981,1985,511024,\n512426,隆昌县,1981,1985,511083,\n512427,安岳县,1981,1985,512021,\n512428,乐至县,1981,1985,512022,\n512500,宜宾地区,1981,1996,511500,\n512501,宜宾市,1981,1996,511502,\n512502,泸州市,1981,1983,510500,\n512521,泸县,1981,1983,510521,\n512522,富顺县,1981,1983,510322,\n512523,合江县,1981,1983,510522,\n512524,纳溪县,1981,1983,510500,510502;510503\n512525,叙永县,1981,1985,510524,\n512526,古蔺县,1981,1985,510525,\n512527,宜宾县,1981,1996,511500,511502;511504\n512528,南溪县,1981,1996,511503,\n512529,江安县,1981,1996,511523,\n512530,长宁县,1981,1996,511524,\n512531,高县,1981,1996,511525,\n512532,筠连县,1981,1996,511527,\n512533,珙县,1981,1996,511526,\n512534,兴文县,1981,1996,511528,\n512535,屏山县,1981,1996,511529,\n512600,乐山地区,1981,1985,511100,\n512601,乐山市,1981,1985,511100,511102;511111;511112\n512621,仁寿县,1981,1985,511421,\n512622,眉山县,1981,1985,511402,\n512623,犍为县,1981,1985,511123,\n512624,井研县,1981,1985,511124,\n512625,峨眉县,1981,1985,511181,\n512626,夹江县,1981,1985,511126,\n512627,洪雅县,1981,1985,511423,\n512628,彭山县,1981,1985,511403,\n512629,沐川县,1981,1985,511129,\n512630,青神县,1981,1985,511425,\n512631,丹棱县,1981,1985,511424,\n512632,峨边彝族自治县,1984,1985,511132,\n512632,峨边县,1981,1984,511132,\n512633,马边彝族自治县,1984,1985,511133,\n512633,马边县,1981,1984,511133,\n512634,金口河工农区,1981,1985,511113,\n512700,温江地区,1981,1983,510000,510100;510600\n512721,温江县,1981,1983,510115,\n512722,郫县,1981,1983,510117,\n512723,新都县,1981,1983,510114,\n512724,广汉县,1981,1983,510681,\n512725,什邡县,1981,1983,510682,\n512726,彭县,1981,1983,510182,\n512727,灌县,1981,1983,510181,\n512728,崇庆县,1981,1983,510184,\n512729,大邑县,1981,1983,510129,\n512730,邛崃县,1981,1983,510183,\n512731,蒲江县,1981,1983,510131,\n512732,新津县,1981,1983,510118,\n512800,绵阳地区,1981,1985,510700,\n512801,绵阳市,1981,1985,510700,510703;510704\n512821,德阳县,1981,1983,510600,510603;510604\n512822,绵竹县,1981,1983,510683,\n512823,安县,1981,1985,510705,\n512824,江油县,1981,1985,510781,\n512825,梓潼县,1981,1985,510725,\n512826,剑阁县,1981,1985,510823,\n512827,广元县,1981,1985,510802,\n512828,旺苍县,1981,1985,510821,\n512829,青川县,1981,1985,510822,\n512830,平武县,1981,1985,510727,\n512831,北川县,1981,1985,510726,\n512832,遂宁县,1981,1985,510900,510903;510904\n512833,三台县,1981,1985,510722,\n512834,中江县,1981,1983,510623,\n512835,蓬溪县,1981,1985,510921,\n512836,射洪县,1981,1985,510981,\n512837,盐亭县,1981,1985,510723,\n512900,南充地区,1981,1993,511300,\n512901,南充市,1981,1993,511300,511302;511304\n512902,华蓥市,1985,1993,511681,\n512903,阆中市,1991,1993,511381,\n512921,南充县,1981,1993,511300,511302;511303;511304\n512922,南部县,1981,1993,511321,\n512923,岳池县,1981,1993,511621,\n512924,营山县,1981,1993,511322,\n512925,广安县,1981,1993,511602,\n512926,蓬安县,1981,1993,511323,\n512927,仪陇县,1981,1993,511324,\n512928,武胜县,1981,1993,511622,\n512929,西充县,1981,1993,511325,\n512930,阆中县,1981,1991,511381,\n512931,苍溪县,1981,1985,510824,\n512932,华云工农区,1981,1985,511681,\n513000,达川地区,1993,1999,511700,\n513000,达县地区,1981,1993,510000,511700;511900;511600\n513001,达川市,1993,1999,511702,\n513001,达县市,1981,1993,511702,\n513002,万源市,1993,1999,511781,\n513021,达县,1993,1999,511700,511702;511703\n513021,达县,1981,1993,511700,511702;511703\n513022,宣汉县,1993,1999,511722,\n513022,宣汉县,1981,1993,511722,\n513023,开江县,1993,1999,511723,\n513023,开江县,1981,1993,511723,\n513024,万源县,1981,1993,511781,\n513025,通江县,1981,1993,511921,\n513026,南江县,1981,1993,511922,\n513027,巴中县,1981,1993,511902,\n513028,平昌县,1981,1993,511923,\n513029,大竹县,1993,1999,511724,\n513029,大竹县,1981,1993,511724,\n513030,渠县,1993,1999,511725,\n513030,渠县,1981,1993,511725,\n513031,邻水县,1981,1993,511623,\n513032,白沙工农区,1981,1993,511781,\n513100,雅安地区,1981,2000,511800,\n513101,雅安市,1983,2000,511802,\n513121,雅安县,1981,1983,511802,\n513122,名山县,1981,2000,511803,\n513123,荥经县,1981,2000,511822,\n513124,汉源县,1981,2000,511823,\n513125,石棉县,1981,2000,511824,\n513126,天全县,1981,2000,511825,\n513127,芦山县,1981,2000,511826,\n513128,宝兴县,1981,2000,511827,\n513200,阿坝藏族自治州,1981,1987,513200,\n513223,茂汶羌族自治县,1981,1987,513223,\n513225,南坪县,1987,1997,513225,\n513225,南坪县,1981,1987,513225,\n513229,马尔康县,1987,2015,513201,\n513229,马尔康县,1981,1987,513201,\n513321,康定县,1981,2015,513301,\n513421,西昌县,1981,1986,513401,\n513425,会理县,1981,2021,513402,\n513500,黔江地区,1988,1997,500000,\n513521,石柱土家族自治县,1988,1997,500240,\n513522,秀山土家族苗族自治县,1988,1997,500241,\n513523,黔江土家族苗族自治县,1988,1997,500114,\n513524,酉阳土家族苗族自治县,1988,1997,500242,\n513525,彭水苗族土家族自治县,1988,1997,500243,\n513600,广安地区,1993,1998,511600,\n513601,华蓥市,1993,1998,511681,\n513621,岳池县,1993,1998,511621,\n513622,广安县,1993,1998,511602,\n513623,武胜县,1993,1998,511622,\n513624,邻水县,1993,1998,511623,\n513700,巴中地区,1993,2000,511900,\n513701,巴中市,1993,2000,511902,\n513721,通江县,1993,2000,511921,\n513722,南江县,1993,2000,511922,\n513723,平昌县,1993,2000,511923,\n513800,眉山地区,1997,2000,511400,\n513821,眉山县,1997,2000,511402,\n513822,仁寿县,1997,2000,511421,\n513823,彭山县,1997,2000,511403,\n513824,洪雅县,1997,2000,511423,\n513825,丹棱县,1997,2000,511424,\n513826,青神县,1997,2000,511425,\n513900,资阳地区,1998,2000,512000,\n513901,资阳市,1998,2000,512002,\n513902,简阳市,1998,2000,510185,\n513921,安岳县,1998,2000,512021,\n513922,乐至县,1998,2000,512022,\n519001,广汉市,1988,1990,510681,\n519002,江油市,1988,1990,510781,\n519003,都江堰市,1988,1990,510181,\n519004,峨眉山市,1988,1990,511181,\n520114,小河区,2000,2012,520111,\n520201,水城特区,1981,1987,520200,520201;520204\n520202,盘县特区,1981,1999,520281,\n520221,水城县,1987,2020,520200,520201;520204\n520222,盘县,1999,2017,520281,\n520321,遵义县,1997,2016,520300,520302;520303;520304\n520421,平坝县,2000,2014,520403,\n520522,黔西县,2011,2021,520581,\n522100,遵义地区,1981,1997,520300,\n522101,遵义市,1981,1997,520302,\n522102,赤水市,1990,1997,520381,\n522103,仁怀市,1995,1997,520382,\n522121,遵义县,1981,1997,520300,520302;520303;520304\n522122,桐梓县,1981,1997,520322,\n522123,绥阳县,1981,1997,520323,\n522124,正安县,1981,1997,520324,\n522125,道真仡佬族苗族自治县,1986,1997,520325,\n522125,道真县,1981,1986,520325,\n522126,务川仡佬族苗族自治县,1986,1997,520326,\n522126,务川县,1981,1986,520326,\n522127,凤冈县,1981,1997,520327,\n522128,湄潭县,1981,1997,520328,\n522129,余庆县,1981,1997,520329,\n522130,仁怀县,1981,1995,520382,\n522131,赤水县,1981,1990,520381,\n522132,习水县,1981,1997,520330,\n522200,铜仁地区,1981,2011,520600,\n522201,铜仁市,1987,2011,520600,520602;520603\n522221,铜仁县,1981,1987,520600,520602;520603\n522222,江口县,1981,2011,520621,\n522223,玉屏侗族自治县,1983,2011,520622,\n522223,玉屏县,1981,1983,520622,\n522224,石阡县,1981,2011,520623,\n522225,思南县,1981,2011,520624,\n522226,印江土家族苗族自治县,1986,2011,520625,\n522226,印江县,1981,1986,520625,\n522227,德江县,1981,2011,520626,\n522228,沿河土家族自治县,1986,2011,520627,\n522228,沿河县,1981,1986,520627,\n522229,松桃苗族自治县,1981,2011,520628,\n522230,万山特区,1981,2011,520603,\n522321,兴义县,1981,1987,522301,\n522322,兴仁县,1981,2018,522302,\n522400,毕节地区,1981,2011,520500,\n522401,毕节市,1993,2011,520502,\n522421,毕节县,1981,1993,520502,\n522422,大方县,1981,2011,520521,\n522423,黔西县,1981,2011,520581,\n522424,金沙县,1981,2011,520523,\n522425,织金县,1981,2011,520524,\n522426,纳雍县,1981,2011,520525,\n522427,威宁彝族回族苗族自治县,1981,2011,520526,\n522428,赫章县,1981,2011,520527,\n522500,安顺地区,1981,2000,520400,\n522501,安顺市,1981,2000,520402,\n522502,清镇市,1992,1995,520181,\n522521,安顺县,1981,1990,520402,\n522522,开阳县,1981,1995,520121,\n522523,息烽县,1981,1995,520122,\n522524,修文县,1981,1995,520123,\n522525,清镇县,1981,1992,520181,\n522526,平坝县,1981,2000,520403,\n522527,普定县,1981,2000,520422,\n522528,关岭布依族苗族自治县,1981,2000,520424,\n522529,镇宁布依族苗族自治县,1981,2000,520423,\n522530,紫云苗族布依族自治县,1981,2000,520425,\n522621,凯里县,1981,1983,522601,\n522721,都匀县,1981,1983,522701,\n522724,福泉县,1981,1996,522702,\n530121,呈贡县,1981,2011,530114,\n530122,晋宁县,1981,2016,530115,\n530123,安宁县,1981,1995,530181,\n530126,路南彝族自治县,1983,1998,530126,\n530128,禄劝县,1983,1985,530128,\n530200,东川市,1981,1998,530113,\n530321,马龙县,1997,2018,530304,\n530327,寻甸回族彝族自治县,1997,1998,530129,\n530328,沾益县,1997,2016,530303,\n530421,江川县,1997,2015,530403,\n530422,澄江县,1997,2019,530481,\n530522,腾冲县,2000,2015,530581,\n530630,水富县,2001,2018,530681,\n530800,思茅市,2003,2007,530800,\n530802,翠云区,2003,2007,530802,\n530821,普洱哈尼族彝族自治县,2003,2007,530821,\n532100,昭通地区,1981,2001,530600,\n532101,昭通市,1981,2001,530602,\n532121,昭通县,1981,1983,530602,\n532122,鲁甸县,1981,2001,530621,\n532123,巧家县,1981,2001,530622,\n532124,盐津县,1981,2001,530623,\n532125,大关县,1981,2001,530624,\n532126,永善县,1981,2001,530625,\n532127,绥江县,1981,2001,530626,\n532128,镇雄县,1981,2001,530627,\n532129,彝良县,1981,2001,530628,\n532130,威信县,1981,2001,530629,\n532131,水富县,1981,2001,530681,\n532200,曲靖地区,1981,1997,530300,\n532201,曲靖市,1983,1997,530300,530302;530303\n532202,宣威市,1994,1997,530381,\n532221,曲靖县,1981,1983,530300,530302;530303\n532222,沾益县,1981,1983,530300,530302;530303\n532223,马龙县,1981,1997,530304,\n532224,宣威县,1981,1994,530381,\n532225,富源县,1981,1997,530325,\n532226,罗平县,1981,1997,530324,\n532227,师宗县,1981,1997,530323,\n532228,陆良县,1981,1997,530322,\n532229,宜良县,1981,1983,530125,\n532230,路南彝族自治县,1981,1983,530126,\n532231,寻甸回族彝族自治县,1981,1997,530129,\n532232,嵩明县,1981,1983,530127,\n532233,会泽县,1981,1997,530326,\n532321,楚雄县,1981,1983,532301,\n532330,禄劝县,1981,1983,530128,\n532331,禄丰县,1981,2021,532302,\n532400,玉溪地区,1981,1997,530400,\n532401,玉溪市,1983,1997,530402,\n532421,玉溪县,1981,1983,530402,\n532422,江川县,1981,1997,530403,\n532423,澄江县,1981,1997,530481,\n532424,通海县,1981,1997,530423,\n532425,华宁县,1981,1997,530424,\n532426,易门县,1981,1997,530425,\n532427,峨山彝族自治县,1981,1997,530426,\n532428,新平彝族傣族自治县,1981,1997,530427,\n532429,元江哈尼族彝族傣族自治县,1981,1997,530428,\n532522,蒙自县,1981,2010,532503,\n532526,弥勒县,1981,2013,532504,\n532530,金平县,1981,1985,532530,\n532621,文山县,1981,2010,532601,\n532700,思茅地区,1981,2003,530800,\n532701,思茅市,1993,2003,530802,\n532721,思茅县,1981,1993,530802,\n532722,普洱哈尼族彝族自治县,1985,2003,530821,\n532722,普洱县,1981,1985,530821,\n532723,墨江哈尼族自治县,1981,2003,530822,\n532724,景东彝族自治县,1985,2003,530823,\n532724,景东县,1981,1985,530823,\n532725,景谷傣族彝族自治县,1985,2003,530824,\n532725,景谷县,1981,1985,530824,\n532726,镇沅彝族哈尼族拉祜族自治县,1990,2003,530825,\n532726,镇沅县,1981,1990,530825,\n532727,江城哈尼族彝族自治县,1981,2003,530826,\n532728,孟连傣族拉祜族佤族自治县,1981,2003,530827,\n532729,澜沧拉祜族自治县,1981,2003,530828,\n532730,西盟佤族自治县,1981,2003,530829,\n532821,景洪县,1981,1993,532801,\n532901,下关市,1981,1983,532901,\n532921,大理县,1981,1983,532901,\n532922,漾濞县,1981,1985,532922,\n533000,保山地区,1981,2000,530500,\n533001,保山市,1983,2000,530502,\n533021,保山县,1981,1983,530502,\n533022,施甸县,1981,2000,530521,\n533023,腾冲县,1981,2000,530581,\n533024,龙陵县,1981,2000,530523,\n533025,昌宁县,1981,2000,530524,\n533101,畹町市,1985,1999,533102,\n533103,潞西市,1996,2010,533103,\n533121,潞西县,1981,1996,533103,\n533125,瑞丽县,1981,1992,533102,\n533126,畹町镇,1981,1985,533102,\n533200,丽江地区,1981,2002,530700,\n533221,丽江纳西族自治县,1981,2002,530700,530702;530721\n533222,永胜县,1981,2002,530722,\n533223,华坪县,1981,2002,530723,\n533224,宁蒗彝族自治县,1981,2002,530724,\n533321,泸水县,1981,2016,533301,\n533322,碧江县,1981,1986,533300,533301;533323\n533325,兰坪县,1981,1987,533325,\n533421,香格里拉县,2001,2014,533401,\n533421,中甸县,1981,2001,533401,\n533423,维西县,1981,1985,533423,\n533500,临沧地区,1981,2003,530900,\n533521,临沧县,1981,2003,530902,\n533522,凤庆县,1981,2003,530921,\n533523,云县,1981,2003,530922,\n533524,永德县,1981,2003,530923,\n533525,镇康县,1981,2003,530924,\n533526,双江拉祜族佤族布朗族傣族自治县,1985,2003,530925,\n533526,双江县,1981,1985,530925,\n533527,耿马傣族佤族自治县,1981,2003,530926,\n533528,沧源佤族自治县,1981,2003,530927,\n540125,堆龙德庆县,1981,2015,540103,\n540126,达孜县,1981,2017,540104,\n540128,工布江达县,1981,1983,540421,\n540129,林芝县,1981,1983,540402,\n540130,米林县,1981,1983,540481,\n540131,墨脱县,1981,1983,540423,\n540422,米林县,2015,2023,540481,\n540530,错那县,2016,2023,540581,\n542100,昌都地区,1981,2014,540300,\n542121,昌都县,1981,2014,540302,\n542122,江达县,1981,2014,540321,\n542123,贡觉县,1981,2014,540322,\n542124,类乌齐县,1981,2014,540323,\n542125,丁青县,1981,2014,540324,\n542126,察雅县,1981,2014,540325,\n542127,八宿县,1981,2014,540326,\n542128,左贡县,1981,2014,540327,\n542129,芒康县,1981,2014,540328,\n542130,波密县,1981,1983,540424,\n542131,察隅县,1981,1983,540425,\n542132,洛隆县,1981,2014,540329,\n542133,边坝县,1981,2014,540330,\n542134,盐井县,1983,1999,540328,\n542135,碧土县,1983,1999,540000,540327;540425\n542136,妥坝县,1983,1999,540300,540302;540321;540325\n542137,生达县,1983,1999,540300,540302;540321\n542200,山南地区,1981,2016,540500,\n542221,乃东县,1981,2016,540502,\n542222,扎囊县,1981,2016,540521,\n542223,贡嘎县,1981,2016,540522,\n542224,桑日县,1981,2016,540523,\n542225,琼结县,1986,2016,540524,\n542225,穷结县,1981,1986,540524,\n542226,曲松县,1981,2016,540525,\n542227,措美县,1981,2016,540526,\n542228,洛扎县,1981,2016,540527,\n542229,加查县,1981,2016,540528,\n542230,朗县,1981,1983,540426,\n542231,隆子县,1981,2016,540529,\n542232,错那县,1981,2016,540581,\n542233,浪卡子县,1986,2016,540531,\n542233,浪卡子县,1981,1983,540531,\n542300,日喀则地区,1981,2014,540200,\n542301,日喀则市,1986,2014,540202,\n542321,日喀则县,1981,1986,540202,\n542322,南木林县,1981,2014,540221,\n542323,江孜县,1986,2014,540222,\n542323,江孜县,1981,1983,540222,\n542324,定日县,1981,2014,540223,\n542325,萨迦县,1981,2014,540224,\n542326,拉孜县,1981,2014,540225,\n542327,昂仁县,1981,2014,540226,\n542328,谢通门县,1981,2014,540227,\n542329,白朗县,1986,2014,540228,\n542329,白朗县,1981,1983,540228,\n542330,仁布县,1986,2014,540229,\n542330,仁布县,1981,1983,540229,\n542331,康马县,1986,2014,540230,\n542331,康马县,1981,1983,540230,\n542332,定结县,1981,2014,540231,\n542333,仲巴县,1981,2014,540232,\n542334,亚东县,1986,2014,540233,\n542334,亚东县,1981,1983,540233,\n542335,吉隆县,1981,2014,540234,\n542336,聂拉木县,1981,2014,540235,\n542337,萨嘎县,1981,2014,540236,\n542338,岗巴县,1986,2014,540237,\n542338,岗巴县,1981,1983,540237,\n542400,那曲地区,1981,2017,540600,\n542421,那曲县,1981,2017,540602,\n542422,嘉黎县,1981,2017,540621,\n542423,比如县,1981,2017,540622,\n542424,聂荣县,1981,2017,540623,\n542425,安多县,1981,2017,540624,\n542426,申扎县,1981,2017,540625,\n542427,索县,1981,2017,540626,\n542428,班戈县,1981,2017,540627,\n542429,巴青县,1981,2017,540628,\n542430,尼玛县,1983,2017,540629,\n542431,双湖县,2012,2017,540630,\n542528,隆格尔县,1983,1999,540232,\n542600,林芝地区,1983,2015,540400,\n542621,林芝县,1983,2015,540402,\n542622,工布江达县,1983,2015,540421,\n542623,米林县,1983,2015,540481,\n542624,墨脱县,1983,2015,540423,\n542625,波密县,1983,2015,540424,\n542626,察隅县,1983,2015,540425,\n542627,朗县,1983,2015,540426,\n542700,江孜地区,1983,1986,540000,540200;540500\n542721,江孜县,1983,1986,540222,\n542722,浪卡子县,1983,1986,540531,\n542723,白朗县,1983,1986,540228,\n542724,仁布县,1983,1986,540229,\n542725,康马县,1983,1986,540230,\n542726,亚东县,1983,1986,540233,\n542727,岗巴县,1983,1986,540237,\n610121,长安县,1981,2002,610116,\n610123,临潼县,1983,1997,610115,\n610125,户县,1983,2016,610118,\n610126,高陵县,1983,2014,610117,\n610202,城区,1983,2000,610202,\n610203,郊区,1983,2000,610203,\n610221,耀县,1981,2002,610204,\n610321,宝鸡县,1981,2003,610300,610302;610303;610304\n610322,凤翔县,1981,2021,610305,\n610325,武功县,1981,1983,610431,\n610421,兴平县,1983,1993,610481,\n610427,彬县,1983,2018,610482,\n610521,华县,1994,2015,610503,\n610623,子长县,1996,2019,610681,\n610624,安塞县,1996,2016,610603,\n610626,吴旗县,1996,2005,610626,\n610721,南郑县,1996,2017,610703,\n610821,神木县,1999,2017,610881,\n610823,横山县,1999,2015,610803,\n610928,旬阳县,2000,2021,610981,\n612100,渭南地区,1981,1994,610500,\n612101,渭南市,1983,1994,610502,\n612102,韩城市,1983,1994,610581,\n612103,华阴市,1990,1994,610582,\n612121,蓝田县,1981,1983,610122,\n612122,临潼县,1981,1983,610115,\n612123,渭南县,1981,1983,610502,\n612124,华县,1981,1994,610503,\n612125,华阴县,1981,1990,610582,\n612126,潼关县,1981,1994,610522,\n612127,大荔县,1981,1994,610523,\n612128,蒲城县,1981,1994,610526,\n612129,澄城县,1981,1994,610525,\n612130,白水县,1981,1994,610527,\n612131,韩城县,1981,1983,610581,\n612132,合阳县,1981,1994,610524,\n612133,富平县,1981,1994,610528,\n612200,咸阳地区,1981,1983,610400,\n612201,咸阳市,1981,1983,610402,\n612221,兴平县,1981,1983,610481,\n612222,周至县,1981,1983,610124,\n612223,户县,1981,1983,610118,\n612224,三原县,1981,1983,610422,\n612225,泾阳县,1981,1983,610423,\n612226,高陵县,1981,1983,610117,\n612227,乾县,1981,1983,610424,\n612228,礼泉县,1981,1983,610425,\n612229,永寿县,1981,1983,610426,\n612230,彬县,1981,1983,610482,\n612231,长武县,1981,1983,610428,\n612232,旬邑县,1981,1983,610429,\n612233,淳化县,1981,1983,610430,\n612300,汉中地区,1981,1996,610700,\n612301,汉中市,1981,1996,610702,\n612321,南郑县,1981,1996,610703,\n612322,城固县,1981,1996,610722,\n612323,洋县,1981,1996,610723,\n612324,西乡县,1981,1996,610724,\n612325,勉县,1981,1996,610725,\n612326,宁强县,1981,1996,610726,\n612327,略阳县,1981,1996,610727,\n612328,镇巴县,1981,1996,610728,\n612329,留坝县,1981,1996,610729,\n612330,佛坪县,1981,1996,610730,\n612400,安康地区,1981,2000,610900,\n612401,安康市,1988,2000,610902,\n612421,安康县,1981,1988,610902,\n612422,汉阴县,1981,2000,610921,\n612423,石泉县,1981,2000,610922,\n612424,宁陕县,1981,2000,610923,\n612425,紫阳县,1981,2000,610924,\n612426,岚皋县,1981,2000,610925,\n612427,平利县,1981,2000,610926,\n612428,镇坪县,1981,2000,610927,\n612429,旬阳县,1981,2000,610981,\n612430,白河县,1981,2000,610929,\n612500,商洛地区,1981,2001,611000,\n612501,商州市,1988,2001,611002,\n612521,商县,1981,1988,611002,\n612522,洛南县,1981,2001,611021,\n612523,丹凤县,1981,2001,611022,\n612524,商南县,1981,2001,611023,\n612525,山阳县,1981,2001,611024,\n612526,镇安县,1981,2001,611025,\n612527,柞水县,1981,2001,611026,\n612600,延安地区,1981,1996,610600,\n612601,延安市,1981,1996,610602,\n612621,延长县,1981,1996,610621,\n612622,延川县,1981,1996,610622,\n612623,子长县,1981,1996,610681,\n612624,安塞县,1981,1996,610603,\n612625,志丹县,1981,1996,610625,\n612626,吴旗县,1981,1996,610626,\n612627,甘泉县,1981,1996,610627,\n612628,富县,1981,1996,610628,\n612629,洛川县,1981,1996,610629,\n612630,宜川县,1981,1996,610630,\n612631,黄龙县,1981,1996,610631,\n612632,黄陵县,1981,1996,610632,\n612633,宜君县,1981,1983,610222,\n612700,榆林地区,1981,1999,610800,\n612701,榆林市,1988,1999,610802,\n612721,榆林县,1981,1988,610802,\n612722,神木县,1981,1999,610881,\n612723,府谷县,1981,1999,610822,\n612724,横山县,1981,1999,610803,\n612725,靖边县,1981,1999,610824,\n612726,定边县,1981,1999,610825,\n612727,绥德县,1981,1999,610826,\n612728,米脂县,1981,1999,610827,\n612729,佳县,1981,1999,610828,\n612730,吴堡县,1981,1999,610829,\n612731,清涧县,1981,1999,610830,\n612732,子洲县,1981,1999,610831,\n620112,白银区,1983,1985,620402,\n620502,秦城区,1985,2004,620502,\n620503,北道区,1985,2004,620503,\n620824,华亭县,2002,2018,620881,\n620925,安西县,2002,2006,620922,\n622100,酒泉地区,1981,2002,620900,\n622101,玉门市,1981,2002,620981,\n622102,酒泉市,1985,2002,620902,\n622103,敦煌市,1987,2002,620982,\n622121,酒泉县,1981,1985,620902,\n622122,敦煌县,1981,1987,620982,\n622123,金塔县,1981,2002,620921,\n622124,肃北蒙古族自治县,1981,2002,620923,\n622125,阿克塞哈萨克族自治县,1981,2002,620924,\n622126,安西县,1981,2002,620922,\n622200,张掖地区,1981,2002,620700,\n622201,张掖市,1985,2002,620702,\n622221,张掖县,1981,1985,620702,\n622222,肃南裕固族自治县,1981,2002,620721,\n622223,民乐县,1981,2002,620722,\n622224,临泽县,1981,2002,620723,\n622225,高台县,1981,2002,620724,\n622226,山丹县,1981,2002,620725,\n622300,武威地区,1981,2001,620600,\n622301,武威市,1985,2001,620602,\n622321,武威县,1981,1985,620602,\n622322,民勤县,1981,2001,620621,\n622323,古浪县,1981,2001,620622,\n622324,景泰县,1981,1985,620423,\n622326,天祝藏族自治县,1981,2001,620623,\n622400,定西地区,1981,2003,621100,\n622421,定西县,1981,2003,621102,\n622422,靖远县,1981,1985,620421,\n622423,会宁县,1981,1985,620422,\n622424,通渭县,1981,2003,621121,\n622425,陇西县,1981,2003,621122,\n622426,渭源县,1981,2003,621123,\n622427,临洮县,1981,2003,621124,\n622428,漳县,1985,2003,621125,\n622429,岷县,1985,2003,621126,\n622500,天水地区,1981,1985,620500,\n622501,天水市,1981,1985,620502,\n622521,张家川回族自治县,1981,1985,620525,\n622522,天水县,1981,1985,620500,620502;620503\n622523,清水县,1981,1985,620521,\n622524,徽县,1981,1985,621227,\n622525,两当县,1981,1985,621228,\n622526,礼县,1981,1985,621226,\n622527,西和县,1981,1985,621225,\n622528,武山县,1981,1985,620524,\n622529,甘谷县,1981,1985,620523,\n622530,秦安县,1981,1985,620522,\n622531,漳县,1981,1985,621125,\n622600,陇南地区,1985,2004,621200,\n622600,武都地区,1981,1985,620000,621200;621100\n622621,武都县,1985,2004,621202,\n622621,武都县,1981,1985,621202,\n622622,岷县,1981,1985,621126,\n622623,宕昌县,1985,2004,621223,\n622623,宕昌县,1981,1985,621223,\n622624,成县,1985,2004,621221,\n622624,成县,1981,1985,621221,\n622625,康县,1985,2004,621224,\n622625,康县,1981,1985,621224,\n622626,文县,1985,2004,621222,\n622626,文县,1981,1985,621222,\n622627,西和县,1985,2004,621225,\n622628,礼县,1985,2004,621226,\n622629,两当县,1985,2004,621228,\n622630,徽县,1985,2004,621227,\n622700,平凉地区,1981,2002,620800,\n622701,平凉市,1983,2002,620802,\n622721,平凉县,1981,1983,620802,\n622722,泾川县,1981,2002,620821,\n622723,灵台县,1981,2002,620822,\n622724,崇信县,1981,2002,620823,\n622725,华亭县,1981,2002,620881,\n622726,庄浪县,1981,2002,620825,\n622727,静宁县,1981,2002,620826,\n622800,庆阳地区,1981,2002,621000,\n622801,西峰市,1985,2002,621002,\n622821,庆阳县,1981,2002,621021,\n622822,环县,1981,2002,621022,\n622823,华池县,1981,2002,621023,\n622824,合水县,1981,2002,621024,\n622825,正宁县,1981,2002,621025,\n622826,宁县,1981,2002,621026,\n622827,镇原县,1981,2002,621027,\n630111,郊区,1983,1986,630100,630102;630103;630104;630105\n630121,大通县,1981,1985,630121,\n630122,湟中县,1999,2019,630106,\n630221,平安县,2013,2015,630203,\n632100,海东地区,1981,2013,630200,\n632121,平安县,1981,2013,630203,\n632122,民和回族土族自治县,1985,2013,630222,\n632122,民和县,1981,1985,630222,\n632123,乐都县,1981,2013,630202,\n632124,湟中县,1981,1999,630106,\n632125,湟源县,1981,1999,630123,\n632126,互助土族自治县,1981,2013,630223,\n632127,化隆回族自治县,1981,2013,630224,\n632128,循化撒拉族自治县,1981,2013,630225,\n632321,同仁县,1981,2020,632301,\n632421,河南蒙古族自治县,1981,1984,632324,\n632721,玉树县,1981,2013,632701,\n632800,海西蒙古族藏族哈萨克族自治州,1981,1985,632800,\n640102,城区,1983,2002,640104,\n640103,新城区,1983,2002,640100,640105;640106\n640111,郊区,1983,2002,640100,640104;640105;640106\n640203,石嘴山区,1983,2003,640205,\n640204,石炭井区,1983,2002,640202,\n640211,郊区,1983,1987,640200,640202;640205\n640222,陶乐县,1981,2003,640000,640104;640221\n640223,惠农县,1987,2003,640205,\n640321,中卫县,1998,2003,640502,\n640322,中宁县,1998,2003,640521,\n640382,灵武市,1998,2002,640181,\n640421,海原县,2001,2003,640522,\n642100,银南地区,1981,1998,640000,640300;640100;640500\n642101,吴忠市,1983,1998,640302,\n642102,青铜峡市,1984,1998,640381,\n642103,灵武市,1996,1998,640181,\n642121,吴忠县,1981,1983,640302,\n642122,青铜峡县,1981,1984,640381,\n642123,中卫县,1981,1998,640502,\n642124,中宁县,1981,1998,640521,\n642125,灵武县,1981,1996,640181,\n642126,盐池县,1981,1998,640323,\n642127,同心县,1981,1998,640324,\n642200,固原地区,1981,2001,640400,\n642221,固原县,1981,2001,640402,\n642222,海原县,1981,2001,640522,\n642223,西吉县,1981,2001,640422,\n642224,隆德县,1981,2001,640423,\n642225,泾源县,1981,2001,640424,\n642226,彭阳县,1983,2001,640425,\n650107,南泉区,1999,2002,650107,\n650107,南山矿区,1983,1999,650107,\n650108,东山区,1987,2007,650109,\n650300,石河子市,1981,1985,659001,\n652100,吐鲁番地区,1981,2015,650400,\n652101,吐鲁番市,1984,2015,650402,\n652121,吐鲁番县,1981,1984,650402,\n652122,鄯善县,1981,2015,650421,\n652123,托克逊县,1981,2015,650422,\n652200,哈密地区,1981,2016,650500,\n652201,哈密市,1981,2016,650502,\n652221,哈密县,1981,1983,650502,\n652222,巴里坤哈萨克自治县,1981,2016,650521,\n652223,伊吾县,1981,2016,650522,\n652303,米泉市,1996,2007,650109,\n652321,昌吉县,1981,1983,652301,\n652322,米泉县,1981,1996,650109,\n652326,阜康县,1981,1992,652302,\n652400,伊犁哈萨克自治州,1981,1984,654000,\n652401,伊宁市,1981,1984,654002,\n652402,奎屯市,1981,1984,654003,\n652421,伊宁县,1981,1984,654021,\n652422,察布查尔锡伯自治县,1981,1984,654022,\n652423,霍城县,1981,1984,654023,\n652424,巩留县,1981,1984,654024,\n652425,新源县,1981,1984,654025,\n652426,昭苏县,1981,1984,654026,\n652427,特克斯县,1981,1984,654027,\n652428,尼勒克县,1981,1984,654028,\n652500,塔城地区,1981,1984,654200,\n652521,塔城县,1981,1984,654201,\n652522,额敏县,1981,1984,654221,\n652523,乌苏县,1981,1984,654202,\n652524,沙湾县,1981,1984,654203,\n652525,托里县,1981,1984,654224,\n652526,裕民县,1981,1984,654225,\n652527,和布克赛尔蒙古自治县,1981,1984,654226,\n652600,阿勒泰地区,1981,1984,654300,\n652621,阿勒泰县,1981,1984,654301,\n652622,布尔津县,1981,1984,654321,\n652623,富蕴县,1981,1984,654322,\n652624,福海县,1981,1984,654323,\n652625,哈巴河县,1981,1984,654324,\n652626,青河县,1981,1984,654325,\n652627,吉木乃县,1981,1984,654326,\n652721,博乐县,1981,1985,652701,\n652821,库尔勒县,1981,1983,652801,\n652921,阿克苏县,1981,1983,652901,\n652923,库车县,1981,2019,652902,\n653021,阿图什县,1981,1986,653001,\n654001,奎屯市,1984,2001,654003,\n654100,伊犁地区,1984,2001,654000,\n654101,伊宁市,1984,2001,654002,\n654121,伊宁县,1984,2001,654021,\n654122,察布查尔锡伯自治县,1984,2001,654022,\n654123,霍城县,1984,2001,654023,\n654124,巩留县,1984,2001,654024,\n654125,新源县,1984,2001,654025,\n654126,昭苏县,1984,2001,654026,\n654127,特克斯县,1984,2001,654027,\n654128,尼勒克县,1984,2001,654028,\n654222,乌苏县,1984,1996,654202,\n654223,沙湾县,1984,2021,654203,";
var _M0FP28Cici02216cnaddr19name__priors__table = "南山区,440305\n南沙区,440115\n和平区,120101\n宝山区,310113\n市中区,370103\n普陀区,310107\n朝阳区,110105\n河东区,120102\n白云区,440111\n西湖区,330106\n通州区,110112";
var _M0FP38Cici02216cnaddr5towns12towns__table = "110101:001东华门街道,002景山街道,003交道口街道,004安定门街道,005北新桥街道,006东四街道,007朝阳门街道,008建国门街道,009东直门街道,010和平里街道,011前门街道,012崇文门外街道,013东花市街道,014龙潭街道,015体育馆路街道,016天坛街道,017永定门外街道\n110102:001西长安街街道,003新街口街道,007月坛街道,009展览路街道,010德胜街道,011金融街街道,012什刹海街道,013大栅栏街道,014天桥街道,015椿树街道,016陶然亭街道,017广安门内街道,018牛街街道,019白纸坊街道,020广安门外街道\n110105:001建外街道,002朝外街道,003呼家楼街道,004三里屯街道,005左家庄街道,006香河园街道,007和平街街道,008安贞街道,009亚运村街道,010小关街道,011酒仙桥街道,012麦子店街道,013团结湖街道,014六里屯街道,015八里庄街道,016双井街道,017劲松街道,018潘家园街道,019垡头街道,021南磨房乡,022高碑店乡,023将台乡,024太阳宫乡,025大屯街道,026望京街道,027小红门乡,028十八里店乡,029平房乡,030东风乡,031奥运村街道,032来广营乡,033常营回族乡,034三间房乡,035管庄乡,036金盏乡,037孙河乡,038崔各庄乡,039东坝乡,040黑庄户乡,041豆各庄乡,042王四营乡,043东湖街道,400首都机场街道\n110106:001右安门街道,002太平桥街道,003西罗园街道,004大红门街道,005南苑街道,006东高地街道,007东铁匠营街道,008六里桥街道,009丰台街道,010新村街道,011长辛店街道,012云岗街道,013方庄街道,014宛平街道,015马家堡街道,016和义街道,017卢沟桥街道,018花乡街道,020成寿寺街道,021石榴庄街道,022玉泉营街道,023看丹街道,024五里店街道,025青塔街道,100北宫镇,101王佐镇\n110107:001八宝山街道,002老山街道,003八角街道,004古城街道,005苹果园街道,006金顶街街道,009广宁街道,010五里坨街道,011鲁谷街道\n110108:001万寿路街道,002永定路街道,003羊坊店街道,004甘家口街道,005八里庄街道,006紫竹院街道,007北下关街道,008北太平庄街道,010学院路街道,011中关村街道,012海淀街道,013青龙桥街道,014清华园街道,015燕园街道,016香山街道,017清河街道,018花园路街道,019西三旗街道,020马连洼街道,021田村路街道,022上地街道,023海淀镇,024东升镇,025曙光街道,026温泉镇,027四季青镇,028西北旺镇,029苏家坨镇,030上庄镇\n110109:001大峪街道,002城子街道,003东辛房街道,004大台街道,005王平镇,006永定镇,007龙泉镇,101潭柘寺镇,104军庄镇,105雁翅镇,106斋堂镇,107清水镇,108妙峰山镇\n110111:001城关街道,002新镇街道,004向阳街道,005东风街道,006迎风街道,007星城街道,008良乡镇,009周口店镇,010琉璃河镇,011拱辰街道,012西潞街道,101阎村镇,103窦店镇,104石楼镇,105长阳镇,107河北镇,108长沟镇,109大石窝镇,110张坊镇,111十渡镇,112青龙湖镇,115韩村河镇,208霞云岭乡,209南窖乡,210佛子庄乡,211大安山乡,212史家营乡,213蒲洼乡\n110112:001中仓街道,002新华街道,003北苑街道,004玉桥街道,007潞源街道,008通运街道,009文景街道,010九棵树街道,011临河里街道,012杨庄街道,013潞邑街道,104宋庄镇,105张家湾镇,106漷县镇,109马驹桥镇,110西集镇,114台湖镇,117永乐店镇,119潞城镇,120永顺镇,121梨园镇,209于家务回族乡\n110113:001胜利街道,002光明街道,003仁和镇,004后沙峪镇,005天竺镇,006杨镇,007牛栏山镇,008南法信镇,009马坡镇,010石园街道,011空港街道,012双丰街道,013旺泉街道,101高丽营镇,104李桥镇,105李遂镇,106南彩镇,108北务镇,109大孙各庄镇,110张镇,111龙湾屯镇,112木林镇,113北小营镇,115北石槽镇,116赵全营镇\n110114:001城北街道,002南口镇,003马池口镇,004沙河镇,005城南街道,007东小口镇,008天通苑北街道,009天通苑南街道,010霍营街道,011回龙观街道,012龙泽园街道,013史各庄街道,104阳坊镇,110小汤山镇,111南邵镇,112崔村镇,113百善镇,115北七家镇,116兴寿镇,118流村镇,119十三陵镇,120延寿镇\n110115:001兴丰街道,002林校路街道,003清源街道,004亦庄镇,005黄村镇,006旧宫镇,007西红门镇,008瀛海镇,009观音寺街道,010天宫院街道,011高米店街道,012荣华街道,013博兴街道,103青云店镇,104采育镇,105安定镇,106礼贤镇,107榆垡镇,108庞各庄镇,109北臧村镇,110魏善庄镇,111长子营镇\n110116:001泉河街道,002龙山街道,003怀柔镇,004雁栖镇,005庙城镇,102北房镇,103杨宋镇,105桥梓镇,106怀北镇,107汤河口镇,108渤海镇,109九渡河镇,110琉璃庙镇,111宝山镇,211长哨营满族乡,213喇叭沟门满族乡\n110117:001滨河街道,002兴谷街道,003平谷镇,004峪口镇,005马坊镇,006金海湖镇,101东高村镇,102山东庄镇,104南独乐河镇,105大华山镇,106夏各庄镇,108马昌营镇,110王辛庄镇,111大兴庄镇,112刘家店镇,114镇罗营镇,213黄松峪乡,214熊儿寨乡\n110118:001鼓楼街道,002果园街道,003檀营满族蒙古族乡,100密云镇,101溪翁庄镇,102西田各庄镇,103十里堡镇,104河南寨镇,105巨各庄镇,106穆家峪镇,107太师屯镇,108高岭镇,109不老屯镇,110冯家峪镇,111古北口镇,112大城子镇,113东邵渠镇,114北庄镇,115新城子镇,116石城镇\n110119:001百泉街道,002香水园街道,003儒林街道,100延庆镇,101康庄镇,102八达岭镇,103永宁镇,104旧县镇,105张山营镇,106四海镇,107千家店镇,108沈家营镇,109大榆树镇,110井庄镇,200大庄科乡,201刘斌堡乡,202香营乡,203珍珠泉乡\n120101:001劝业场街道,002小白楼街道,003五大道街道,004新兴街道,005南营门街道,006南市街道\n120102:001大王庄街道,002大直沽街道,003中山门街道,004富民路街道,005二号桥街道,006春华街道,007唐家口街道,008向阳楼街道,009常州道街道,010上杭路街道,011东新街道,012鲁山道街道,013天津铁厂街道\n120103:001大营门街道,002下瓦房街道,003桃园街道,004挂甲寺街道,005马场街道,006越秀路街道,007友谊路街道,008天塔街道,009尖山街道,010陈塘庄街道,011柳林街道,012东海街道,013梅江街道,014太湖路街道\n120104:001长虹街道,002鼓楼街道,003兴南街道,004广开街道,005万兴街道,006学府街道,007向阳路街道,008嘉陵道街道,009王顶堤街道,010水上公园街道,011体育中心街道,012华苑街道\n120105:001光复道街道,002望海楼街道,003鸿顺里街道,004新开河街道,005铁东路街道,006建昌道街道,007宁园街道,008王串场街道,009江都路街道,010月牙河街道\n120106:001西于庄街道,003咸阳北路街道,004丁字沽街道,005西沽街道,006三条石街道,008邵公庄街道,009芥园街道,010铃铛阁街道,012和苑街道\n120110:001张贵庄街道,002丰年村街道,003万新街道,004无瑕街道,005新立街道,006华明街道,007金钟街道,008军粮城街道,009金桥街道,010东丽湖街道,011华新街道\n120111:001西营门街道,002李七庄街道,003赤龙南街道,004赤龙北街道,005津门湖街道,100中北镇,101杨柳青镇,102辛口镇,103张家窝镇,104精武镇,105大寺镇,106王稳庄镇\n120112:001双新街道,002双林街道,003海棠街道,100咸水沽镇,101葛沽镇,102小站镇,103双港镇,104辛庄镇,106双桥河镇,107八里台镇,108北闸口镇\n120113:001果园新村街道,002集贤里街道,003普东街道,004瑞景街道,005佳荣里街道,006青源街道,007广源街道,008双环邨街道,100天穆镇,101北仓镇,102双街镇,103双口镇,104青光镇,106宜兴埠镇,107小淀镇,108大张庄镇,111西堤头镇\n120114:001杨村街道,002下朱庄街道,003东蒲洼街道,004黄庄街道,005徐官屯街道,006运河西街道,101梅厂镇,102大碱厂镇,103崔黄口镇,104大良镇,105下伍旗镇,106南蔡村镇,107大孟庄镇,108泗村店镇,109河西务镇,110城关镇,111东马圈镇,112黄花店镇,113石各庄镇,114王庆坨镇,115汊沽港镇,116河北屯镇,117上马台镇,118大王古庄镇,119陈咀镇,120白古屯镇,121曹子里镇,122大黄堡镇,123豆张庄镇,124高村镇\n120115:001海滨街道,002宝平街道,003钰华街道,004周良街道,007朝霞街道,008潮阳街道,101大口屯镇,103王卜庄镇,104方家庄镇,105林亭口镇,106八门城镇,107大钟庄镇,108新安镇,111霍各庄镇,113新开口镇,115大唐庄镇,119牛道口镇,120史各庄镇,121郝各庄镇,123牛家牌镇,124尔王庄镇,125黄庄镇,126口东镇,127大白庄镇\n120116:005杭州道街道,006新河街道,007大沽街道,008新北街道,009北塘街道,011胡家园街道,012泰达街道,021汉沽街道,022寨上街道,033古林街道,034海滨街道,036塘沽街道,037茶淀街道,038大港街道,039新港街道,040新村街道,100新城镇,102杨家泊镇,105太平镇,106小王庄镇,107中塘镇\n120117:001芦台街道,002桥北街道,101宁河镇,102苗庄镇,103丰台镇,104岳龙镇,105板桥镇,106潘庄镇,107造甲城镇,108七里海镇,109大北涧沽镇,110东棘坨镇,111俵口镇,112廉庄镇,113北淮淀镇\n120118:001华康街道,002朝阳街道,100静海镇,101唐官屯镇,102独流镇,103王口镇,104台头镇,105子牙镇,106陈官屯镇,107中旺镇,108大邱庄镇,109蔡公庄镇,110梁头镇,111团泊镇,112双塘镇,113大丰堆镇,114沿庄镇,115西翟庄镇,200良王庄乡,201杨成庄乡\n120119:001文昌街道,100渔阳镇,101洇溜镇,102官庄镇,103马伸桥镇,104下营镇,105邦均镇,106别山镇,108尤古庄镇,109上仓镇,111下仓镇,112罗庄子镇,113白涧镇,115侯家营镇,116桑梓镇,117东施古镇,118下窝头镇,119杨津庄镇,120出头岭镇,121西龙虎峪镇,122穿芳峪镇,123东二营镇,124许家台镇,125礼明庄镇,126东赵各庄镇,127州河湾镇,203孙各庄满族乡\n130102:001建北街道,002青园街道,003广安街道,004育才街道,005跃进街道,007河东街道,010长丰街道,011谈固街道,012中山东路街道,013阜康街道,014建安街道,015胜北街道,100西兆通镇,101南村镇,102高营镇,103桃园镇\n130104:001东里街道,002中山街道,004南长街道,005维明街道,007友谊街道,008红旗街道,009新石街道,010苑东街道,011西里街道,012振头街道,013留营街道,014长兴街道,015东华街道,016休门街道,017彭后街道,018东风街道,019汇通街道\n130105:001革新街道,003新华路街道,004宁安街道,005东焦街道,006西苑街道,007合作路街道,008联盟街道,009石岗街道,011天苑街道,012北苑街道,013赵陵铺路街道,014赵佗路街道,015大郭街道,016西三庄街道,017杜北街道\n130107:001矿市街道,002四微街道,100贾庄镇,101凤山镇,200横涧乡\n130108:001裕兴街道,002裕强街道,003东苑街道,004建通街道,005槐底街道,006裕华路街道,007裕东街道,008长江街道,009太行街道,010裕翔街道,011建华南街道,100宋营镇,101方村镇\n130109:100廉州镇,101兴安镇,102贾市庄镇,103南营镇,104梅花镇,105岗上镇,106丘头镇,107南董镇,108张家庄镇,109南孟镇,110增村镇,111常安镇,112西关镇,200九门回族乡\n130110:100获鹿镇,101铜冶镇,102寺家庄镇,103上庄镇,104李村镇,105宜安镇,106黄壁庄镇,107大河镇,108山尹村镇,200石井乡,201白鹿泉乡,202上寨乡\n130111:100栾城镇,101郄马镇,102冶河镇,103窦妪镇,104楼底镇,200南高乡,201柳林屯乡,202西营乡\n130121:100微水镇,101上安镇,102天长镇,103秀林镇,104南峪镇,105威州镇,106小作镇,107南障城镇,108苍岩山镇,109测鱼镇,200吴家窑乡,201北正乡,202于家乡,203孙庄乡,204南陉乡,205辛庄乡,206南王庄乡\n130123:001诸福屯街道,002三里屯街道,100正定镇,102新城铺镇,103新安镇,104南岗镇,105曲阳桥镇,106南牛镇,201南楼乡,202西平乐乡\n130125:100龙州镇,101南桥镇,102上碑镇,103口头镇,104上方镇,200独羊岗乡,201安香乡,202只里乡,203市同乡,204翟营乡,205城寨乡,207玉亭乡,208北河乡,209上阎庄乡,210九口子乡\n130126:100灵寿镇,101青同镇,102塔上镇,103陈庄镇,104慈峪镇,105岔头镇,200三圣院乡,201北洼乡,202牛城乡,203狗台乡,204南寨乡,205南燕川乡,206北谭庄乡,207寨头乡,208南营乡\n130127:100高邑镇,101大营镇,102富村镇,103万城镇,104中韩镇\n130128:100深泽镇,101铁杆镇,102赵八镇,103大桥头镇,200白庄乡,201留村乡\n130129:100赞皇镇,101院头镇,102南邢郭镇,103嶂石岩镇,104西龙门镇,105西阳泽镇,106许亭镇,202南清河乡,204土门乡,205黄北坪乡,208张楞乡\n130130:100无极镇,101七汲镇,102张段固镇,103北苏镇,104郭庄镇,105大陈镇,106里城道镇,107东侯坊镇,200高头回族乡,201郝庄乡,204南流乡\n130131:100平山镇,101东回舍镇,102温塘镇,103南甸镇,104岗南镇,105古月镇,106下槐镇,107孟家庄镇,108小觉镇,109蛟潭庄镇,110西柏坡镇,111下口镇,200西大吾乡,201上三汲乡,202两河乡,203东王坡乡,204苏家庄乡,205宅北乡,207北冶乡,209上观音堂乡,210杨家桥乡,211营里乡,212合河口乡\n130132:100槐阳镇,101殷村镇,102南佐镇,103宋曹镇,104南因镇,105姬村镇,106北褚镇,107马村镇,201东张乡,202赵同乡,204苏村乡,205苏阳乡,206北正乡,207前仙乡,208黑水河乡\n130133:100赵州镇,101范庄镇,102北王里镇,103新寨店镇,104韩村镇,105南柏舍镇,106沙河店镇,107王西章镇,108谢庄镇,200前大章乡,202高村乡\n130181:100辛集镇,101旧城镇,102张古庄镇,103位伯镇,104新垒头镇,105新城镇,106南智丘镇,107王口镇,200天宫营乡,201前营乡,202马庄乡,203和睦井乡,204田家庄乡,205中里厢乡,206小辛庄乡\n130183:100晋州镇,101总十庄镇,102营里镇,103桃园镇,104东卓宿镇,105马于镇,106小樵镇,107槐树镇,108东里庄镇,201周家庄乡\n130184:001长寿街道,101化皮镇,102承安镇,103正莫镇,104南大岳镇,105杜固镇,106邯邰镇,107东王镇,108马头铺镇,200协神乡,201木村乡,202彭家庄回族乡\n130202:001学院南路街道,002友谊街道,003广场街道,004永红桥街道,005小山街道,006文化北后街街道,007钱家营矿区街道,008惠民道街道,009梁家屯路街道,100稻地镇,101女织寨镇\n130203:001乔屯街道,002文化路街道,003钓鱼台街道,004东新村街道,005缸窑街道,006机场路街道,007河北路街道,008龙东街道,009大里街道,010光明街道,011翔云道街道,012高新技术开发区街道,100韩城镇,101果园镇\n130204:001林西街道,002唐家庄街道,003古冶街道,004赵各庄街道,005京华街道,100范各庄镇,101卑家店镇,201王辇庄乡,202习家套乡,203大庄坨乡\n130205:001马家沟街道,002开平街道,003税务庄街道,005陡电街道,006荆各庄街道,100开平镇,101栗园镇,102越河镇,103双桥镇,104郑庄子镇,105洼里镇\n130207:001青年路街道,002新华路街道,003振兴街道,100胥各庄镇,103小集镇,104黄各庄镇,105西葛镇,106大新庄镇,107钱营镇,108唐坊镇,109王兰庄镇,110柳树酄镇,111黑沿子镇,113大齐各庄镇,114海北镇,115汉丰镇,116岔河镇,117南孙庄镇,118东田庄镇,203尖字沽乡\n130208:001太平路街道,002燕山路街道,003浭阳街道,100丰润镇,101老庄子镇,102任各庄镇,103左家坞镇,104泉河头镇,105王官营镇,106火石营镇,109新军屯镇,110小张各庄镇,111丰登坞镇,112李钊庄镇,113白官屯镇,114石各庄镇,115沙流河镇,116七树庄镇,117杨官林镇,118银城铺镇,119常庄镇,120姜家营镇,205欢喜庄乡,208刘家营乡\n130209:001希望路街道,002垦丰街道,003中山路街道,100唐海镇,101柳赞镇,102滨海镇,103孙塘庄镇,104双井镇\n130224:001友谊路街道,100倴城镇,101宋道口镇,102长凝镇,103胡各庄镇,104坨里镇,105姚王庄镇,106司各庄镇,107安各庄镇,108扒齿港镇,109程庄镇,110青坨营镇,111柏各庄镇,114南堡镇,115方各庄镇,116东黄坨镇,117马城镇\n130225:001乐安街道,100乐亭镇,101汤家河镇,102胡家坨镇,103王滩镇,104闫各庄镇,105马头营镇,106新寨镇,107汀流河镇,108姜各庄镇,109毛庄镇,110中堡镇,111大相各庄镇,201庞各庄乡,203古河乡\n130227:001栗乡街道,100兴城镇,101金厂峪镇,102洒河桥镇,103太平寨镇,104罗家屯镇,105东荒峪镇,106新集镇,107三屯营镇,108滦阳镇,109汉儿庄镇,110新庄子镇,111东莲花院镇,112白庙子镇,113上营镇,203渔户寨乡,204旧城乡,205尹庄乡\n130229:001无终街道,100玉田镇,101亮甲店镇,102鸦鸿桥镇,103窝洛沽镇,104石臼窝镇,105虹桥镇,106散水头镇,107林南仓镇,108林西镇,109杨家板桥镇,110彩亭桥镇,111孤树镇,112大安镇,113唐自头镇,114郭家屯镇,115杨家套镇,116陈家铺镇,201林头屯乡,203潮洛窝乡,205郭家桥乡\n130281:001华明路街道,002文化路街道,100遵化镇,101堡子店镇,102马兰峪镇,103平安城镇,104东新庄镇,105新店子镇,106党峪镇,107地北头镇,108东旧寨镇,109铁厂镇,110苏家洼镇,111建明镇,112石门镇,113崔家庄镇,114西留村镇,115兴旺寨镇,116西三里镇,117团瓢庄镇,118娘娘庄镇,119侯家寨镇,203西下营满族乡,204汤泉满族乡,205东陵满族乡,206刘备寨乡,211小厂乡\n130283:001永顺街道,002兴安街道,003滨河街道,004杨店子街道,101夏官营镇,102杨各庄镇,103建昌营镇,104赵店子镇,105野鸡坨镇,106大崔庄镇,108蔡园镇,109马兰庄镇,110沙河驿镇,111木厂口镇,112上射雁庄镇,113太平庄镇,114扣庄镇,115大五里镇,116五重安镇,117彭店子镇,118阎家店镇\n130284:001滦河街道,002古城街道,003滦城路街道,004响嘡街道,100东安各庄镇,101雷庄镇,102茨榆坨镇,103榛子镇,104杨柳庄镇,105油榨镇,106古马镇,107小马庄镇,108九百户镇,109王店子镇\n130302:001文化路街道,002海滨路街道,003北环路街道,004建设大街街道,005河东街道,006西港路街道,007燕山大街街道,008港城大街街道,009东环路街道,010白塔岭街道,011珠江道街道,012黄河道街道,013腾飞路街道,100东港镇,101海港镇,102西港镇,103海阳镇,104北港镇,105石门寨镇,106驻操营镇,107杜庄镇\n130303:001南关街道,002东街街道,003西街街道,004路南街道,005船厂路街道,100第一关镇,101石河镇,102孟姜镇,200渤海乡\n130304:001西山街道,002东山街道,003南戴河街道,100海滨镇,101戴河镇,102牛头崖镇\n130306:001骊城街道,100抚宁镇,101留守营镇,102榆关镇,103台营镇,104大新寨镇,105坟坨镇,200茶棚乡\n130321:001都阳路街道,100青龙镇,101祖山镇,102木头凳镇,103双山子镇,104马圈子镇,105肖营子镇,106大巫岚镇,107土门子镇,108八道河镇,109隔河头镇,110娄杖子镇,111龙王庙镇,112茨榆山镇,113凉水河镇,200凤凰山乡,202三星口乡,203干沟乡,206大石岭乡,208官场乡,210平方子乡,211安子岭乡,212朱杖子乡,213草碾乡,217三拨子乡\n130322:100昌黎镇,101靖安镇,102安山镇,103龙家店镇,104泥井镇,105大蒲河镇,106新集镇,107刘台庄镇,108朱各庄镇,109荒佃庄镇,110茹荷镇,201团林乡,202葛条港乡,203马坨店乡,206两山乡,207十里铺乡\n130324:100卢龙镇,101潘庄镇,102燕河营镇,103双望镇,104刘田各庄镇,105石门镇,106木井镇,107陈官屯镇,108蛤泊镇,109印庄镇,200下寨乡,201刘家营乡\n130402:001火磨街道,002陵园路街道,003光明路街道,004滏东街道,005罗城头街道,006渚河路街道,007浴新南街道,008农林路街道,009贸东街道,010贸西街道,011盛和路街道,100北张庄镇,101马头镇,102河沙镇镇,103高臾镇,104光禄镇,201南堡乡,202代召乡,203辛庄营乡,204花官营乡,205台城乡\n130403:001丛台西街道,002联纺西街道,003联纺东街道,004光明桥街道,005丛台东街道,006四季青街道,007和平街道,008中华街道,009人民路街道,010柳林桥街道,100黄粱梦镇,101尚璧镇,102南沿村镇,200苏曹乡,201南吕固乡,202兼庄乡,203三陵乡,204小西堡乡,205姚寨乡\n130404:001胜利桥街道,002百家村街道,003铁路大院街道,004化林路街道,005庞村街道,006二六七二街道,007石化街道,100户村镇,101林坛镇,200彭家寨乡,201康庄乡,202南城乡\n130406:001滏阳东路街道,100临水镇,101峰峰镇,102新坡镇,103大社镇,104和村镇,105义井镇,106彭城镇,107界城镇,108大峪镇,200西固义乡\n130407:100肥乡镇,101天台山镇,102辛安镇镇,103大寺上镇,104东漳堡镇,105毛演堡镇,106西吕营镇,107元固镇,108北高镇\n130408:100临洺关镇,101大北汪镇,102张西堡镇,103广府镇,105永合会镇,106刘营镇,107东杨庄镇,108讲武镇,109西苏镇,110刘汉镇,111界河店镇,112小龙马镇,204正西乡,206曲陌乡,207辛庄堡乡,211西河庄乡,213西阳城乡\n130423:100临漳镇,101南东坊镇,102孙陶集镇,103柳园镇,104称勾集镇,105邺城镇,106章里集镇,107张村集镇,108砖寨营镇,109习文镇,110柏鹤集镇,111杜村集镇,200狄邱乡,202西羊羔乡\n130424:100成安镇,101商城镇,102漳河店镇,103李家疃镇,104北乡义镇,105道东堡镇,200辛义乡,201柏寺营乡,204长巷乡\n130425:100大名镇,101杨桥镇,102万堤镇,103龙王庙镇,104束馆镇,105金滩镇,106沙圪塔镇,107大街镇,108铺上镇,109孙甘店镇,110北峰镇,111黄金堤镇,112西付集镇,113张铁集镇,201王村乡,205旧治乡,206西未庄乡,209埝头乡,212红庙乡,213营镇回族乡\n130426:001平安街道,101河南店镇,102索堡镇,103西戌镇,104井店镇,105更乐镇,106固新镇,107西达镇,108偏城镇,200神头乡,201辽城乡,202偏店乡,203龙虎乡,204木井乡,205关防乡,206合漳乡,207鹿头乡\n130427:100磁州镇,103讲武城镇,104岳城镇,105观台镇,107白土镇,108黄沙镇,109路村营镇,110时村营镇,207陶泉乡,208都党乡,209北贾璧乡\n130430:100新马头镇,101邱城镇,102梁二庄镇,103香城固镇,104古城营镇,201南辛店乡,204陈村回族乡\n130431:100鸡泽镇,101小寨镇,102双塔镇,103曹庄镇,104浮图店镇,105吴官营镇,202风正乡\n130432:100广平镇,101平固店镇,102胜营镇,103南阳堡镇,104东张孟镇,105十里铺镇,106南韩镇\n130433:100馆陶镇,101房寨镇,102柴堡镇,103魏僧寨镇,104寿山寺镇,105王桥镇,202南徐村乡,203路桥乡\n130434:100魏城镇,101德政镇,102北皋镇,103双井镇,104牙里镇,105车往镇,106回隆镇,107张二庄镇,108东代固镇,109院堡镇,110南双庙镇,111棘针寨镇,112边马镇,113泊口镇,114仕望集镇,115沙口集镇,116大兴庄镇,203野胡拐乡,205前大磨乡,209大马村乡,212北台头乡\n130435:100曲周镇,101安寨镇,102侯村镇,103河南疃镇,104第四疃镇,105白寨镇,106槐桥镇,107南里岳镇,203大河道乡,204依庄乡\n130481:100武安镇,101康二城镇,102午汲镇,103磁山镇,104伯延镇,105淑村镇,106大同镇,107邑城镇,108矿山镇,109贺进镇,110阳邑镇,111徘徊镇,112冶陶镇,113上团城镇,114西土山镇,201北安庄乡,202北安乐乡,204西寺庄乡,205活水乡,206石洞乡,207管陶乡,208马家庄乡\n130502:001南长街街道,002北大街街道,003西大街街道,004西门里街道,005火炬街道,006泉东街道,007留村街道,008豫让桥街道,100东郭村镇,101王快镇,102沙河城镇,103晏家屯镇,104祝村镇,105东汪镇,200大梁庄乡\n130503:001钢铁路街道,002中兴路街道,003达活泉街道,004张宽街道,005章村街道,006中华大街街道,007团结路街道,008泉西街道,100南大郭镇,101李村镇,102南石门镇,103羊范镇,104皇寺镇,105会宁镇,106西黄村镇,107路罗镇,108将军墓镇,109浆水镇,110宋家庄镇,202太子井乡,203龙泉寺乡,204北小庄乡,205城计头乡,206白岸乡,207冀家村乡\n130505:100任城镇,101邢家湾镇,102辛店镇,103天口镇,104西固城镇,201永福庄乡,202大屯乡,203骆庄乡\n130506:100和阳镇,101贾宋镇,102郝桥镇,103三思镇,104河郭镇,105阎里镇,200东三召乡,203史召乡\n130522:100临城镇,101东镇镇,102郝庄镇,103西竖镇,104黑城镇,201鸭鸽营乡,203石城乡,205赵庄乡\n130523:100内丘镇,101大孟村镇,102金店镇,103官庄镇,104柳林镇,200五郭店乡,203南赛乡,204獐獏乡,205侯家庄乡\n130524:100柏乡镇,101固城店镇,102西汪镇,103龙华镇,200王家庄乡,203内步乡\n130525:100隆尧镇,101魏家庄镇,102尹村镇,103山口镇,104莲子镇镇,105固城镇,106东良镇,200北楼乡,202双碑乡,203牛家桥乡,204千户营乡,205大张庄乡\n130528:001宁北街道,100凤凰镇,101河渠镇,102北河庄镇,103耿庄桥镇,104东汪镇,105贾家口镇,106四芝兰镇,107大陆村镇,108换马店镇,109苏家庄镇,110唐邱镇,111大曹庄镇,112侯口镇,113纪昌庄镇,205北鱼乡,206徐家河乡\n130529:100巨鹿镇,101王虎寨镇,102西郭城镇,103官亭镇,104阎疃镇,105小吕寨镇,106苏家营镇,107观寨镇,200堤村乡,201张王疃乡\n130530:100新河镇,101寻寨镇,200白神首乡,201荆家庄乡,202西流乡,203仁让里乡\n130531:100广宗镇,101冯家寨镇,102北塘疃镇,103核桃园镇,200葫芦乡,201大平台乡,202件只乡,204东召乡\n130532:001中华路街道,101平乡镇,102河古庙镇,103田付村镇,104节固镇,201油召乡,203寻召乡\n130533:100洺州镇,101梨园屯镇,102章台镇,103侯贯镇,104七级镇,105贺营镇,106方家营镇,107常庄镇,108第什营镇,109赵村镇,110贺钊镇,111固献镇,112枣园镇,206张家营乡,207常屯乡,209高公庄乡\n130534:100葛仙庄镇,101连庄镇,102油坊镇,103谢炉镇,104王官庄镇,105坝营镇\n130535:100临西镇,101河西镇,102下堡寺镇,103尖冢镇,104老官寨镇,105吕寨镇,106大刘庄镇,200东枣园乡,203摇鞍镇乡\n130581:001凤岗街道,002南杜街道,003北胡街道,004西丁街道,100苏村镇,101大高村镇,102垂杨镇,103明化镇,104段芦头镇,105紫冢镇,200大村乡,201南便村乡,202大屯乡,203王道寨乡,204薛吴村乡\n130582:001褡裢街道,002桥东街道,003桥西街道,004赞善街道,005周庄街道,101新城镇,102白塔镇,103十里亭镇,104綦村镇,107刘石岗镇,108册井镇,203柴关乡,204蝉房乡\n130602:001先锋街街道,002新市场街道,003东风路街道,004建设南路街道,005韩村北路街道,006惠阳街道,100大激店镇,101一亩泉镇,200颉庄乡,201富昌乡,202韩村乡,205大马坊乡\n130606:001和平里街道,002五四路街道,003西关街道,004中华路街道,005东关街道,006联盟路街道,007红星路街道,008裕华路街道,009永华路街道,010南关街道,100百楼镇,101焦庄镇,102五尧镇,200韩庄乡,201东金庄乡,203杨庄乡,204南大园乡\n130607:100满城镇,101大册营镇,102神星镇,103南韩村镇,104方顺桥镇,105于家庄镇,106石井镇,203要庄乡,204白龙乡,206坨南乡,207刘家台乡,208贤台乡\n130608:100清苑镇,101冉庄镇,102阳城镇,103魏村镇,104温仁镇,105张登镇,106大庄镇,107臧村镇,108望亭镇,109东闾镇,110白团镇,111石桥镇,112何桥镇,201北店乡,203李庄乡,204北王力乡,207孙村乡,208阎庄乡\n130609:100安肃镇,101崔庄镇,102大因镇,103遂城镇,104高林村镇,105大王店镇,106漕河镇,107留村镇,108东史端镇,109正村镇,203户木乡,204瀑河乡,205东釜山乡,206义联庄乡\n130623:100涞水镇,101永阳镇,102义安镇,103石亭镇,104赵各庄镇,105九龙镇,106三坡镇,107一渡镇,108娄村镇,109王村镇,110明义镇,111东文山镇,205其中口乡,206龙门乡,207胡家庄乡\n130624:100阜平镇,101龙泉关镇,102平阳镇,103城南庄镇,104天生桥镇,105王林口镇,106砂窝镇,107北果园镇,202台峪乡,203大台乡,204史家寨乡,206吴王口乡,207下庄乡\n130626:100定兴镇,101固城镇,102贤寓镇,103北河镇,104天宫寺镇,105小朱庄镇,106姚村镇,107杨村镇,108高里镇,109内章镇,110东落堡镇,202张家庄乡,204肖村乡,205柳卓乡,208北南蔡乡,209李郁庄乡\n130627:100仁厚镇,101王京镇,102高昌镇,103北罗镇,104白合镇,105军城镇,106川里镇,107长古城镇,108罗庄镇,109北店头镇,110齐家佐镇,111黄石口镇,201都亭乡,202南店头乡,205雹水乡,206大洋乡,207迷城乡,209羊角乡,210石门乡,212倒马关乡\n130628:001锦华街道,101庞口镇,102西演镇,103邢家南镇,104晋庄镇,105小王果庄镇,106蒲口镇,107庞家佐镇,204龙化乡\n130629:100容城镇,101小里镇,102南张镇,103大河镇,104晾马台镇,200八于乡,201贾光乡,203平王乡\n130630:100涞源镇,101银坊镇,102走马驿镇,103水堡镇,104王安镇镇,105杨家庄镇,106白石山镇,107南屯镇,108泉坊镇,109北石佛镇,202南马庄乡,204金家井乡,205留家庄乡,206上庄乡,207东团堡乡,208塔崖驿乡,209乌龙沟乡\n130631:100望都镇,101固店镇,102贾村镇,103中韩庄镇,104寺庄镇,105赵庄镇,106高岭镇,202黑堡乡\n130632:100安新镇,101大王镇,102三台镇,103端村镇,104赵北口镇,105同口镇,106刘李庄镇,107安州镇,108老河头镇,200圈头乡,201寨里乡,202芦庄乡\n130633:100易州镇,101梁格庄镇,102西陵镇,103裴山镇,104塘湖镇,105狼牙山镇,106良岗镇,107紫荆关镇,108高村镇,109西山北镇,110高陌镇,200桥头乡,201白马乡,202流井乡,205大龙华乡,206安格庄乡,207凌云册满族回族乡,209尉都乡,210独乐乡,211七峪乡,212富岗乡,213坡仓乡,214牛岗乡,215桥家河乡,216甘河净乡,217蔡家峪乡,218南城司乡\n130634:100恒州镇,101灵山镇,102燕赵镇,103羊平镇,104文德镇,105晓林镇,106邸村镇,107齐村镇,108孝墓镇,109产德镇,110下河镇,111嘉禾镇,112党城镇,113郎家庄镇,200路庄子乡,202庄窠乡,212范家庄乡,213北台乡\n130635:100蠡吾镇,101留史镇,102大百尺镇,103辛兴镇,104北郭丹镇,105万安镇,106桑园镇,107南庄镇,108大曲堤镇,109鲍墟镇,110小陈镇,201林堡乡,202北埝头乡\n130636:100蒲阳镇,101高于铺镇,102腰山镇,103蒲上镇,104神南镇,105安阳镇,106白云镇,202河口乡,204台鱼乡,205大悲乡\n130637:100博野镇,101小店镇,102程委镇,103东墟镇,104北杨镇,105城东镇,106南小王镇\n130638:100雄州镇,101昝岗镇,102大营镇,103龙湾镇,104朱各庄镇,105米家务镇,203双堂乡,204张岗乡,205北沙口乡\n130681:001双塔街道,002桃园街道,003清凉寺街道,100松林店镇,101码头镇,102东城坊镇,103高官庄镇,104百尺竿镇,105东仙坡镇,106义和庄镇,107刁窝镇,108豆庄镇,109林家屯镇,204孙家庄乡\n130682:001南城区街道,002北城区街道,003西城区街道,004长安路街道,100留早镇,101清风店镇,102庞村镇,103砖路镇,104明月店镇,105叮咛店镇,106东亭镇,107大辛庄镇,108东旺镇,109高蓬镇,110邢邑镇,111李亲顾镇,112子位镇,113息冢镇,114周村镇,116开元镇,117大鹿庄镇,203东留春乡,204号头庄回族乡,205杨家庄乡,208西城乡\n130683:001药都街道,002祁州路街道,101伍仁桥镇,102石佛镇,103郑章镇,104大五女镇,105西佛落镇,106西城镇,200明官店乡,201南娄底乡,204北段村乡\n130684:001和平街道,002军城街道,003东盛街道,004北城街道,005兴华路街道,100方官镇,101新城镇,102泗庄镇,104辛立庄镇,105东马营镇,106白沟镇,107辛桥镇,108张六庄镇,109肖官营镇,110梁家营镇\n130702:001红旗楼街道,002胜利北路街道,003五一路街道,004花园街街道,005工业路街道,006南站街道,007马路东街道,100老鸦庄镇,101姚家庄镇,102大仓盖镇,202东望山乡\n130703:001明德南街街道,002大境门街道,003明德北街街道,004新华街街道,005堡子里街道,006南营坊街道,007工人新村街道,100东窑子镇,102沈家屯镇,103沙岭子镇,104姚家房镇\n130705:001天泰寺街街道,002皇城街道,003南关街道,004南大街街道,005大北街街道,006工业街街道,007建国街街道,100庞家堡镇,101洋河南镇,102深井镇,103崞村镇,104贾家营镇,105顾家营镇,106赵川镇,107江家屯镇,108河子西镇,109侯家庙镇,201春光乡,203王家湾乡,204塔儿村乡,206李家堡乡\n130706:001城镇街道,002煤矿街道,200花园乡,201辛庄子乡,202定方水乡,203段家堡乡\n130708:100孔家庄镇,101万全镇,102洗马林镇,103郭磊庄镇,104宣平堡镇,200膳房堡乡,201北新屯乡,203高庙堡乡,204旧堡乡,205安家堡乡,206北沙城乡\n130709:100西湾子镇,101高家营镇,200四台嘴乡,201红旗营乡,202石窑子乡,203驿马图乡,204石嘴子乡,205狮子沟乡,206清三营乡,207白旗乡\n130722:100张北镇,101公会镇,102二台镇,103大囫囵镇,104沙沟镇,105小二台镇,106油篓沟镇,107大河镇,200台路沟乡,202馒头营乡,203二泉井乡,204单晶河乡,206海流图乡,207两面井乡,208大西湾乡,209郝家营乡,210白庙滩乡,212战海乡,213三号乡,214宇宙营乡\n130723:100康保镇,101张纪镇,102土城子镇,103邓油坊镇,104李家地镇,105照阳河镇,106屯垦镇,200阎油坊乡,201丹清河乡,202哈咇嘎乡,203二号卜乡,204芦家营乡,205忠义乡,206处长地乡,207满德堂乡\n130724:100平定堡镇,101小厂镇,102黄盖淖镇,103九连城镇,200高山堡乡,201小河子乡,202二道渠乡,203大二号回族乡,204闪电河乡,205长梁乡,206丰源店乡,207西辛营乡,208莲花滩乡,209白土窑乡\n130725:100南壕堑镇,101大青沟镇,102八道沟镇,103红土梁镇,104小蒜沟镇,105三工地镇,106满井镇,200大营盘乡,201大苏计乡,202石井乡,205七甲乡,206套里庄乡,207甲石河乡,208下马圈乡\n130726:100蔚州镇,101代王城镇,102西合营镇,103吉家庄镇,104白乐镇,105暖泉镇,106南留庄镇,107北水泉镇,108桃花镇,109阳眷镇,110宋家庄镇,200下宫村乡,202南杨庄乡,203柏树乡,204常宁乡,205涌泉庄乡,206杨庄窠乡,207南岭庄乡,208陈家洼乡,209黄梅乡,210白草村乡,211草沟堡乡\n130727:100西城镇,101东城镇,102化稍营镇,103揣骨疃镇,104东井集镇,200要家庄乡,201东坊城堡乡,202井儿沟乡,203三马坊乡,204高墙乡,205大田洼乡,206辛堡乡,207马圈堡乡,208浮图讲乡\n130728:100柴沟堡镇,101左卫镇,102头百户镇,103怀安城镇,200渡口堡乡,201第六屯乡,202西湾堡乡,203西沙城乡,204太平庄乡,205王虎屯乡,206第三堡乡\n130730:100沙城镇,101北辛堡镇,102新保安镇,103东花园镇,104官厅镇,105桑园镇,106存瑞镇,107土木镇,108大黄庄镇,109西八里镇,110小南辛堡镇,200狼山乡,203鸡鸣驿乡,205东八里乡,207瑞云观乡,208孙庄子乡,210王家楼回族乡\n130731:100涿鹿镇,101张家堡镇,102武家沟镇,103五堡镇,104保岱镇,105矾山镇,106大堡镇,107河东镇,108东小庄镇,109温泉屯镇,110大河南镇,111蟒石口镇,112辉耀镇,113卧佛寺镇,201栾庄乡,204黑山寺乡,206谢家堡乡,400赵家蓬区公所\n130732:100赤城镇,101田家窑镇,102龙关镇,103雕鹗镇,104独石口镇,105白草镇,106龙门所镇,107后城镇,108东卯镇,200炮梁乡,201大海陀乡,202镇宁堡乡,203马营乡,204云州乡,205三道川乡,206东万口乡,207茨营子乡,208样田乡\n130802:001西大街街道,002头道牌楼街道,003潘家沟街道,004中华路街道,005新华路街道,006石洞子沟街道,007桥东街道,100水泉沟镇,101狮子沟镇,102牛圈子沟镇,103大石庙镇,104冯营子镇,105双峰寺镇,106上板城镇\n130803:001钢城街道,002元宝山街道,003秀水街道,100双塔山镇,101滦河镇,102大庙镇,103偏桥子镇,104西地镇,105陈栅子镇\n130804:001铁北路街道,100鹰手营子镇,101北马圈子镇,102寿王坟镇,103汪家庄镇\n130821:100下板城镇,102甲山镇,103六沟镇,104三沟镇,105头沟镇,106高寺台镇,107三家镇,108鞍匠镇,109上谷镇,110磴上镇,111新杖子镇,112石灰窑镇,200东小白旗乡,202刘杖子乡,204孟家院乡,205大营子乡,206八家乡,208满杖子乡,210五道河乡,211岔沟乡,212岗子满族乡,214两家满族乡,216仓子乡\n130822:100兴隆镇,101半壁山镇,102挂兰峪镇,103青松岭镇,104六道河镇,105平安堡镇,106北营房镇,107孤山子镇,108蓝旗营镇,109雾灵山镇,110李家营镇,111大杖子镇,112三道河镇,113大水泉镇,114蘑菇峪镇,200南天门满族乡,202八卦岭满族乡,203陡子峪乡,204上石洞乡,211安子岭乡\n130824:001中兴路街道,100滦平镇,101长山峪镇,102红旗镇,103金沟屯镇,104虎什哈镇,105巴克什营镇,106张百湾镇,107付营子镇,108大屯镇,109火斗山镇,110两间房镇,111小营镇,112安纯沟门镇,200平坊满族乡,206西沟满族乡,207邓厂满族乡,208五道营子满族乡,209马营子满族乡,210付家店满族乡\n130825:001安州街道,101韩麻营镇,102中关镇,103七家镇,104汤头沟镇,105张三营镇,106唐三营镇,107蓝旗镇,108步古沟镇,109郭家屯镇,110茅荆坝镇,111苔山镇,112荒地镇,113章吉营镇,114偏坡营镇,203尹家营满族乡,204庙子沟蒙古族满族乡,206山湾乡,207八达营蒙古族乡,208太平庄满族乡,209旧屯满族乡,210西阿超满族蒙古族乡,212碱房乡,213韩家店乡,214湾沟门乡\n130826:001新丰路街道,100大阁镇,101大滩镇,102鱼儿山镇,103土城镇,104黄旗镇,105凤山镇,106波罗诺镇,107黑山嘴镇,108天桥镇,109胡麻营镇,110将军营镇,200万胜永乡,201四岔口乡,202苏家店乡,203外沟门乡,204草原乡,205窟窿山乡,206小坝子乡,207五道营乡,209选将营乡,210西官营乡,211王营乡,212北头营乡,214石人沟乡,215汤河乡,216杨木栅子乡\n130827:100宽城镇,101龙须门镇,102峪耳崖镇,103板城镇,104汤道河镇,105桲罗台镇,106碾子峪镇,107亮甲台镇,108化皮溜子镇,109松岭镇,201塌山乡,203孟子岭乡,204独石沟乡,207铧尖乡,208东黄花川乡,210苇子沟乡,211大字沟门乡,212大石柱子乡\n130828:100围场镇,101四合永镇,102克勒沟镇,103棋盘山镇,104半截塔镇,105朝阳地镇,106朝阳湾镇,107腰站镇,108新拨镇,109龙头山镇,110御道口镇,111城子镇,112新地镇,113哈里哈镇,200道坝子乡,203黄土坎乡,204四道沟乡,205蓝旗卡伦乡,206银窝沟乡,208广发永乡,209育太和乡,210郭家湾乡,211杨家湾乡,212大唤起乡,215张家湾乡,216宝元栈乡,217山湾子乡,218三义永乡,219姜家店乡,220下伙房乡,221燕格柏乡,222牌楼乡,224老窝铺乡,226石桌子乡,227大头山乡,228南山嘴乡,229西龙头乡\n130881:100平泉镇,101黄土梁子镇,102榆树林子镇,103杨树岭镇,104七沟镇,105小寺沟镇,106党坝镇,107卧龙镇,108南五十家子镇,109北五十家子镇,110桲椤树镇,111柳溪镇,112平北镇,113青河镇,114台头山镇,200王土房乡,201七家岱满族乡,202茅兰沟满族蒙古族乡,205道虎沟乡\n130902:001建设北街街道,002车站街道,003南大街街道,004东环中街街道,005道东街道,100小赵庄镇\n130903:001水月寺街街道,002南环中路街道,003南湖街道,004市场街道,005西环中街街道,006公园街道,100小王庄镇,101南陈屯镇\n130921:100旧州镇,101兴济镇,102杜生镇,103崔尔庄镇,104李天木镇,105纸房头镇,106姚官屯镇,107杜林镇,108汪家铺镇,109张官屯镇,110大官厅镇,111风化店镇,112捷地镇,200薛官屯乡,208刘家庙乡,209仵龙堂乡,211高川乡,212黄递铺乡,213大褚村回族乡\n130922:100清州镇,101金牛镇,102新兴镇,103流河镇,104木门店镇,105马厂镇,106盘古镇,107曹寺镇,200上伍乡,203陈嘴乡\n130923:100东光镇,101连镇镇,102找王镇,103秦村镇,104灯明寺镇,105南霞口镇,106大单镇,107龙王李镇,108于桥镇\n130924:100苏基镇,101辛集镇,102高湾镇,103赵毛陶镇,104张会亭镇,201香坊乡,202小山乡\n130925:100盐山镇,101望树镇,102庆云镇,103韩集镇,104千童镇,105圣佛镇,106边务镇,107小庄镇,108杨集镇,109孟店镇,201小营乡,204常庄乡\n130926:100肃宁镇,101梁家村镇,102窝北镇,103尚村镇,104万里镇,105师素镇,106河北留善寺镇,107付家佐镇,205邵庄乡\n130927:100南皮镇,101冯家口镇,102寨子镇,103鲍官屯镇,104王寺镇,105乌马营镇,106潞灌镇,107刘八里镇,108大浪淀镇\n130928:100桑园镇,101铁城镇,102于集镇,103梁集镇,104安陵镇,200曹家洼乡,201宋门乡,202杨家寺乡,203沟店铺乡,204何庄乡\n130929:100乐寿镇,101淮镇镇,102郭庄镇,103河城街镇,104韩村镇,105陌南镇,106陈庄镇,107段村镇,108高官镇,109十五级镇,110南河头镇,111商林镇,208本斋回族乡,209张村乡,210临河乡,211小平王乡,213垒头乡,215西城乡\n130930:100孟村镇,101新县镇,102辛店镇,103高寨镇,104牛进庄镇,200宋庄子乡\n130981:001解放街道,002河东街道,003鼓楼街道,100泊镇,101交河镇,102齐桥镇,103寺门村镇,104郝村镇,105富镇镇,106文庙镇,107洼里王镇,108四营镇,109营子镇,201王武庄乡,204西辛店乡\n130982:001新华路街道,002西环路街道,003永丰路街道,004中华路街道,005渤海路街道,006会战道街道,007油建路街道,100出岸镇,101石门桥镇,102吕公堡镇,103长丰镇,104鄚州镇,105苟各庄镇,106梁召镇,107辛中驿镇,108麻家坞镇,109北辛庄镇,110议论堡镇,111于村镇,112北汉镇,204青塔乡,206七间房乡\n130983:001骅东街道,002骅中街道,003骅西街道,100黄骅镇,101南排河镇,102吕桥镇,103旧城镇,104齐家务镇,105滕庄子镇,106常郭镇,107羊二庄镇,204官庄乡,206新村回族乡,207羊三木回族乡\n130984:001瀛州路街道,002城垣西路街道,101米各庄镇,102景和镇,103卧佛堂镇,104束城镇,105留古寺镇,106沙河桥镇,107诗经村镇,108尊祖庄镇,109兴村镇,110行别营镇,111故仙镇,112黎民居镇,113沙洼镇,204西九吉乡,205北石槽乡,206果子洼回族乡,209时村乡,212龙华店乡\n131002:001银河南路街道,002光明西道街道,003永华道街道,100落垡镇,101码头镇,102葛渔城镇,103东沽港镇,104杨税务镇,105北史家务镇,106调河头镇,107仇庄镇\n131003:001银河北路街道,002爱民东道街道,003解放道街道,004新开路街道,005新源道街道,006云鹏道街道,007耀华道街道,100南尖塔镇,101万庄镇,102九州镇,103北旺镇\n131022:100固安镇,101宫村镇,102柳泉镇,103牛驼镇,104马庄镇,105东湾镇,106渠沟镇,201彭村乡,203礼让店乡\n131023:100永清镇,101韩村镇,102后奕镇,103别古庄镇,104里澜城镇,105刘街镇,106曹家务镇,200管家务回族乡,202龙虎庄乡,204三圣口乡\n131024:100淑阳镇,101蒋辛屯镇,102渠口镇,103安头屯镇,104安平镇,105刘宋镇,106五百户镇,107钳屯镇,108钱旺镇\n131025:100平舒镇,101旺村镇,102大尚屯镇,103南赵扶镇,104留各庄镇,105权村镇,106里坦镇,107广安镇,108北魏镇,109臧屯镇\n131026:100文安镇,101新镇镇,102苏桥镇,103大柳河镇,104左各庄镇,105滩里镇,106史各庄镇,107赵各庄镇,108兴隆宫镇,109大留镇镇,110孙氏镇,111德归镇,200大围河回族满族乡\n131028:001北辰街道,100大厂镇,101夏垫镇,102祁各庄镇,103陈府镇,104邵府镇\n131081:001裕华街道,100霸州镇,101南孟镇,102信安镇,103堂二里镇,104煎茶铺镇,105胜芳镇,106扬芬港镇,107康仙庄镇,108王庄子镇,200岔河集乡,202东杨庄乡,204东段乡\n131082:001鼎盛东街道,002泃阳西街道,004行宫东街道,005迎宾北路街道,006燕顺路街道,007康城街道,100泃阳镇,101李旗庄镇,102杨庄镇,103皇庄镇,104新集镇,105段甲岭镇,106黄土庄镇,107高楼镇,108齐心庄镇,109燕郊镇\n131102:001河西街道,002河东街道,003路北街道,004中华大街街道,100郑家河沿镇,101赵家圈镇,102邓庄镇,200何家庄乡,201大麻森乡,203彭杜村乡\n131103:100冀州镇,101魏家屯镇,102官道李镇,103南午村镇,104周村镇,105码头李镇,106西王镇,200门家庄乡,201徐家庄乡,202北漳淮乡,203小寨乡\n131121:100枣强镇,101恩察镇,102大营镇,103嘉会镇,104马屯镇,105肖张镇,106张秀屯镇,107新屯镇,108唐林镇,202王均乡,204王常乡\n131122:100武邑镇,101清凉店镇,102审坡镇,103赵桥镇,104韩庄镇,105肖桥头镇,106龙店镇,201圈头乡,203大紫塔乡\n131123:100武强镇,101街关镇,102周窝镇,103东孙庄镇,104豆村镇,105北代镇\n131124:100饶阳镇,101大尹村镇,102五公镇,103大官亭镇,104王同岳镇,105东里满镇,106留楚镇\n131125:100安平镇,101马店镇,102南王庄镇,103大子文镇,104东黄城镇,200大何庄乡,201程油子乡,202西两洼乡\n131126:100郑口镇,101夏庄镇,102青罕镇,103故城镇,104武官寨镇,105饶阳店镇,106军屯镇,107建国镇,108西半屯镇,109房庄镇,110三朗镇,200辛庄乡,201里老乡\n131127:100景州镇,101龙华镇,102广川镇,103王瞳镇,104洚河流镇,105安陵镇,106杜桥镇,107王谦寺镇,108留智庙镇,109北留智镇,110梁集镇,111温城镇,112青兰镇,200刘集乡,201连镇乡,204后留名府乡\n131128:100阜城镇,101古城镇,102码头镇,103霞口镇,104崔家庙镇,105漫河镇,201建桥乡,202蒋坊乡,203大白乡,204王集乡\n131182:100唐奉镇,101深州镇,102辰时镇,103榆科镇,104魏家桥镇,105大堤镇,106前磨头镇,107王家井镇,108护驾迟镇,109大屯镇,110高古庄镇,111北溪村镇,112大冯营镇,113穆村镇,200兵曹乡,202东安庄乡,206乔家屯乡\n140105:001坞城街道,002营盘街道,003北营街道,004平阳路街道,005黄陵街道,006小店街道,007龙城街道,008学府街道,009唐槐街道,100北格镇,200西温庄乡,201刘家堡乡\n140106:001柳巷街道,002文庙街道,003庙前街道,004迎泽街道,005桥东街道,006老军营街道,007双塔街道,100郝庄镇\n140107:001巨轮街道,002三桥街道,003鼓楼街道,004杏花岭街道,005坝陵桥街道,006大东关街道,007职工新街街道,008敦化坊街道,009涧河街道,010杨家峪街道,011享堂街道,100中涧河镇\n140108:001尖草坪街道,002光社街道,003上兰街道,004南寨街道,005迎新街街道,006古城街道,007汇丰街道,008柴村街道,009新城街道,100向阳镇,101阳曲镇,201柏板乡,202西墕乡\n140109:001千峰街道,002下元街道,003和平街道,004兴华街道,005万柏林街道,006杜儿坪街道,007白家庄街道,008南寒街道,009西铭街道,010小井峪街道,012东社街道,014长风西街街道,015神堂沟街道,016王化街道\n140110:001义井街道,002罗城街道,003晋源街道,100金胜镇,101晋祠镇,102姚村镇\n140121:100清源镇,101徐沟镇,102东于镇,103孟封镇,200马峪乡,201柳杜乡,202西谷乡,203王答乡,204集义乡\n140122:100黄寨镇,101大盂镇,102东黄水镇,103泥屯镇,200高村乡,201侯村乡,202凌井店乡,203西凌井乡,205杨兴乡\n140123:100娄烦镇,101静游镇,102杜交曲镇,201马家庄乡,202盖家庄乡,203米峪镇乡,204天池店乡\n140181:001东曲街道,002西曲街道,003桃园街道,004屯兰街道,100河口镇,101镇城底镇,102马兰镇,201嘉乐泉乡,202梭峪乡,203岔口乡,204常安乡,205原相乡,206邢家社乡\n140212:100新荣镇,101古店镇,102花园屯镇,200破鲁堡乡,202郭家窑乡,206西村乡,209堡子湾乡\n140213:009大庆路街道,013古城街道,014新旺街道,015马军营街道,016白登山街道,017文瀛湖街道,018水泊寺街道,019小南头街道,020永泰街道,021清远街道,022武定街道,023鹿苑街道,024振华街道,025迎宾街道,026新华街道,027卧虎湾街道,028御河街道,029开源街道\n140214:001西花园街道,002老平旺街道,003新胜街道,004新平旺街道,018新泉路街道,019民胜街道,020口泉街道,025平泉路街道,027和瑞街道,028和顺街道,029玉龙街道,030云燕街道,031云武街道,032和旺街道,033新文街道,034玉泉街道,035平喜街道,036清泉街道,037平德街道,038平盛街道,039平源街道,100高山镇,101云冈镇,200口泉乡,201西韩岭乡,202平旺乡,203鸦儿崖乡\n140215:100西坪镇,101倍加造镇,102周士庄镇,200吉家庄乡,201峰峪乡,202杜庄乡,203党留庄乡,205聚乐乡,206许堡乡\n140221:100龙泉镇,101罗文皂镇,102大白登镇,103王官屯镇,104古城镇,105东小村镇,106友宰镇,201长城乡,204狮子屯乡,209下深井乡,212鳌石乡\n140222:100玉泉镇,101谷前堡镇,102米薪关镇,103逯家湾镇,104新平堡镇,200三十里铺乡,204贾家屯乡,206赵家沟乡,208南高崖乡,209张西河乡,210马家皂乡\n140223:100壶泉镇,101南村镇,102梁庄镇,103加斗镇,104作疃镇,200一斗泉乡,202蕉山乡,206宜兴乡\n140224:100武灵镇,101东河南镇,102上寨镇,200落水河乡,205赵北乡,206石家田乡,207柳科乡,208白崖台乡,210红石塄乡,212下关乡,213独峪乡\n140225:100永安镇,101西坊城镇,102蔡村镇,103沙圪坨镇,104王庄堡镇,106青磁窑镇,201东坊城乡,203裴村乡,204驼峰乡,205西留村乡,206下韩村乡,208南榆林乡,210吴城乡,213大仁庄乡,215千佛岭乡,218官儿乡\n140226:100云兴镇,101鹊儿山镇,102店湾镇,200管家堡乡,201张家场乡,205三屯乡,206马道头乡,207小京庄乡\n140302:001上站街道,002下站街道,003北大街街道,004南山路街道,005义井街道\n140303:001平潭街街道,002桥头街道,003蔡洼街道,004赛鱼街道,005沙坪街道,006贵石沟街道\n140311:100荫营镇,101河底镇,102义井镇,103平坦镇,200西南舁乡,201杨家庄乡,202李家庄乡,203旧街乡\n140321:100冠山镇,101冶西镇,102锁簧镇,103张庄镇,104东回镇,105柏井镇,106娘子关镇,107巨城镇,200石门口乡,201岔口乡\n140322:100秀水镇,101孙家庄镇,102路家村镇,103南娄镇,104牛村镇,105苌池镇,106上社镇,107西烟镇,200仙人乡,201北下庄乡,203梁家寨乡,204西潘乡,205东梁乡\n140403:001东街街道,002西街街道,003英雄南路街道,004英雄中路街道,005紫金街街道,006太行东街街道,007太行西街街道,008延安南路街道,009常青街道,010五马街道,013堠北庄街道,014老顶山街道,015大辛庄街道,103马厂镇,104黄碾镇,105西白兔镇\n140404:001韩店街道,101苏店镇,102荫城镇,103西火镇,104八义镇,106郝家庄镇,107南宋镇,201西池乡,202北呈乡,203东和乡\n140405:001麟绛街道,101上村镇,102渔泽镇,103余吾镇,104吾元镇,105张店镇,106丰宜镇,200李高乡,201路村乡,202河神庙乡\n140406:001潞华街道,002成家川街道,003翟店街道,100店上镇,101微子镇,102辛安泉镇,104史回镇,201黄牛蹄乡\n140423:100古韩镇,101王桥镇,102侯堡镇,103夏店镇,104虒亭镇,105西营镇,106王村镇,107下良镇,108善福镇\n140425:100青羊镇,101龙溪镇,102石城镇,103苗庄镇,104玉峡关镇,200西沟乡,201东寺头乡,202虹梯关乡,203阳高乡,204北耽车乡,206北社乡\n140426:101东阳关镇,102上遥镇,103西井镇,104黄崖洞镇,105黎侯镇,106洪井镇,107西仵镇,108程家山镇\n140427:100龙泉镇,101百尺镇,102店上镇,103晋庄镇,104树掌镇,105大峡谷镇,106集店镇,201黄山乡,202东井岭乡,203石坡乡\n140428:100丹朱镇,101鲍店镇,102石哲镇,103大堡头镇,104慈林镇,105色头镇,106南漳镇,107宋村镇,108南陈镇,201碾张乡,202常张乡\n140429:100丰州镇,101洪水镇,102蟠龙镇,103监漳镇,104故城镇,105韩北镇,202大有乡,203贾豁乡,205上司乡,206石北乡,207涌泉乡,208分水岭乡\n140430:100定昌镇,101郭村镇,102故县镇,103新店镇,104漳源镇,105册村镇,106沁州黄镇,107南里镇,108松村镇,203牛寺乡,206杨安乡\n140431:100沁河镇,101郭道镇,102灵空山镇,103王和镇,105王陶镇,106景凤镇,200中峪乡,201法中乡,202交口乡,203聪子峪乡,204韩洪乡,207赤石桥乡\n140502:001东街街道,002西街街道,003南街街道,004北街街道,005矿区街道,006钟家庄街道,007西上庄街道,100北石店镇\n140521:100龙港镇,101中村镇,102郑庄镇,103端氏镇,104嘉峰镇,105郑村镇,106柿庄镇,201土沃乡,202张村乡,204胡底乡,205固县乡,206十里乡\n140522:100凤城镇,101北留镇,102润城镇,103町店镇,104芹池镇,105次营镇,106横河镇,107河北镇,108蟒河镇,109东冶镇,110白桑镇,111演礼镇,201寺头乡,202西河乡,205董封乡\n140524:100崇文镇,101礼义镇,102附城镇,103西河底镇,104平城镇,105杨村镇,106潞城镇,204夺火乡,206马圪当乡,207古郊乡,209六泉乡\n140525:100南村镇,101下村镇,102大东沟镇,103周村镇,104犁川镇,105晋庙铺镇,106金村镇,107高都镇,108巴公镇,109大阳镇,110山河镇,111大箕镇,112柳树口镇,113北义城镇,114川底镇,115南岭镇\n140581:001北城街街道,002东城街街道,003南城街街道,100米山镇,101三甲镇,102陈区镇,103北诗镇,104河西镇,105马村镇,106野川镇,107寺庄镇,108神农镇,202建宁乡,204石末乡,207原村乡\n140602:001北城街道,002南城街道,003神头街道,004北旺庄街道,005文远街道,100神头镇,101利民镇,200下团堡乡,201小平易乡,202滋润乡,204南榆林乡,205贾庄乡,206沙塄河乡,207窑子头乡,208张蔡庄乡\n140603:100井坪镇,101凤凰城镇,200白堂乡,201陶村乡,202下水头乡,203双碾乡,204阻虎乡,205高石庄乡,206西水界乡,207下面高乡,209向阳堡乡,210榆岭乡\n140621:100玉井镇,101北周庄镇,102古城镇,103岱岳镇,104广武镇,200吴马营乡,201马营乡,202下喇叭乡,203合盛堡乡,205安荣乡,206薛圐圙乡,209马营庄乡\n140622:100金城镇,101南河种镇,102下社镇,200镇子梁乡,201义井乡,202臧寨乡,203大黄巍乡,204杏寨乡,205下马峪乡,206南泉乡,207大临河乡,208白马石乡\n140623:100新城镇,101右卫镇,102威远镇,103元堡子镇,200牛心堡乡,202高家堡乡,204杨千河乡,205李达窑乡\n140681:001云西街道,002云中街道,003云东街道,101吴家窑镇,102金沙滩镇,103毛家皂镇,200何家堡乡,201新家园乡,202亲和乡,203海北头乡,205河头乡\n140702:001北关街道,002锦纶街道,003新华街街道,004西南街街道,005路西街道,006经纬街道,007安宁街道,008新建街街道,009晋华街道,100乌金山镇,101东阳镇,103长凝镇,104北田镇,105修文镇,200郭家堡乡,201张庆乡,202庄子乡,203东赵乡\n140703:101胡村镇,102范村镇,103水秀镇,200侯城乡,201北洸乡,203阳邑乡,204小白乡,205任村乡\n140721:100箕城镇,101云簇镇,102郝北镇,103社城镇,200河峪乡,201北寨乡,202西马乡\n140722:100辽阳镇,101桐峪镇,102麻田镇,103芹泉镇,104拐儿镇,200石匣乡,202羊角乡,203寒王乡\n140723:100义兴镇,101李阳镇,102松烟镇,103青城镇,104横岭镇,200喂马乡,201平松乡,203马坊乡\n140724:100乐平镇,101皋落镇,102东冶头镇,103沾尚镇,104大寨镇,201李家庄乡,202界都乡,203三都乡,204赵壁乡,205孔氏乡\n140725:100朝阳镇,101南燕竹镇,102宗艾镇,103平头镇,104松塔镇,105西洛镇,106尹灵芝镇,200平舒乡,201解愁乡,202温家庄乡,203景尚乡,205羊头崖乡\n140727:100昭馀镇,101东观镇,102古县镇,103贾令镇,104城赵镇,105来远镇,201峪口乡\n140728:001古城街道,002城东街道,003城西街道,100古陶镇,101段村镇,102东泉镇,103洪善镇,104宁固镇,200南政乡,201中都乡,202岳壁乡,203卜宜乡,205朱坑乡,206襄垣乡,207杜家庄乡,208香乐乡\n140729:101翠峰镇,102静升镇,103两渡镇,104夏门镇,105南关镇,106段纯镇,202王禹乡,203坛镇乡,204梁家墕乡,205交口乡\n140781:001北关街道,002西关街道,003东南街道,004西南街道,005北坛街道,100义安镇,101张兰镇,102连福镇,103洪山镇,104义棠镇,105龙凤镇,106绵山镇,200城关乡,201宋古乡\n140802:001中城街道,002东城街道,003西城街道,004南城街道,005北城街道,006安邑街道,007大渠街道,008姚孟街道,100龙居镇,101陶村镇,102东郭镇,103三路里镇,104北相镇,105泓芝驿镇,106解州镇,200席张乡,201金井乡,202冯村乡,203王范乡,204上郭乡,205上王乡\n140821:100猗氏镇,101嵋阳镇,102临晋镇,103七级镇,104东张镇,105孙吉镇,106三管镇,107牛杜镇,108耽子镇,109角杯镇,200楚侯乡,201庙上乡,203北辛乡,205北景乡\n140822:100解店镇,101通化镇,102汉薛镇,103荣河镇,104裴庄镇,105高村镇,200万泉乡,201里望乡,202西村乡,203南张乡,205皇甫乡,206贾村乡,207王显乡,208光华乡\n140823:100桐城镇,101郭家庄镇,102畖底镇,103薛店镇,104东镇镇,105礼元镇,106河底镇,107阳隅镇,108侯村镇,109裴社镇,204后宫乡,205石门乡\n140824:100稷峰镇,101西社镇,102化峪镇,103翟店镇,104清河镇,200蔡村乡,201太阳乡\n140825:100龙兴镇,101三泉镇,102泽掌镇,103北张镇,104古交镇,105万安镇,106阳王镇,107泉掌镇,108横桥镇\n140826:100古绛镇,101横水镇,102陈村镇,103卫庄镇,104磨里镇,105南樊镇,106安峪镇,107大交镇,200郝庄乡,201冷口乡\n140827:100新城镇,101历山镇,102古城镇,103王茅镇,104毛家湾镇,105英言镇,200蒲掌乡,202解峪乡,203华峰乡,204长直乡,205皋落乡\n140828:100瑶峰镇,101庙前镇,102裴介镇,103水头镇,104埝掌镇,105泗交镇,106禹王镇,200尉郭乡,202胡张乡,203南大里乡,204祁家河乡\n140829:100圣人涧镇,101常乐镇,102张店镇,103张村镇,104曹川镇,105三门镇,106部官镇,107洪池镇,201杜马乡\n140830:100古魏镇,101风陵渡镇,102陌南镇,103西陌镇,104永乐镇,105大王镇,106阳城镇,107南磑镇,200东垆乡,202学张乡\n140881:001城西街道,002城北街道,003城东街道,100虞乡镇,101卿头镇,102开张镇,103栲栳镇,104蒲州镇,105韩阳镇,106张营镇\n140882:001城区街道,002清涧街道,003赵家庄街道,004阳村街道,100樊村镇,101僧楼镇,102柴家镇,200小梁乡,204下化乡\n140902:001秀容街道,002长征街街道,003新建路街道,004云中路街道,005九原街街道,006旭来街街道,007桥西街街道,008和平街街道,101奇村镇,102三交镇,103庄磨镇,104豆罗镇,105董村镇,106西张镇,107忻口镇,108合索镇,206兰村乡,209东楼乡,210北义井乡\n140921:100晋昌镇,101河边镇,102宏道镇,103季庄镇,104蒋村镇,201南王乡,203神山乡,205受禄乡\n140922:100台城镇,101台怀镇,102耿镇镇,103豆村镇,104白家庄镇,105东冶镇,106石咀镇,107建安镇,200沟南乡,201东雷乡,202高洪口乡,203门限石乡,204陈家庄乡,207蒋坊乡,209阳白乡,210茹村乡,212金岗库乡\n140923:100上馆镇,101阳明堡镇,102峨口镇,103聂营镇,104枣林镇,106雁门关镇,107峪口镇,200新高乡,202上磨坊乡\n140924:100繁城镇,101砂河镇,102大营镇,103平型关镇,201下茹越乡,203光裕堡乡,204集义庄乡,207东山乡,209金山铺乡,213神堂堡乡,215岩头乡\n140925:100凤凰镇,101阳方口镇,102东寨镇,103石家庄镇,104宁化镇,200薛家洼乡,201余庄乡,202涔山乡,204西马坊乡,206迭台寺乡,208怀道乡,209东马坊乡\n140926:100鹅城镇,101杜家村镇,102康家会镇,103丰润镇,104双路镇,105王村镇,204段家寨乡,205辛村乡,207神峪沟乡,208娘子神乡,209娑婆乡,210赤泥窊乡\n140927:100龙泉镇,101义井镇,102八角镇,200东湖乡,203贺职乡,204长畛乡,205烈堡乡,206大严备乡\n140928:100砚城镇,101小河头镇,102三岔镇,200前所乡,201李家坪乡,202孙家坪乡,204胡会乡,206韩家楼乡,207东秀庄乡,208杏岭子乡\n140929:100岚漪镇,101三井镇,102宋家沟镇,201高家会乡,203李家沟乡,204水峪贯乡,206西豹峪乡,208温泉乡,209阳坪乡,211大涧乡\n140930:100西口镇,101楼子营镇,102刘家塔镇,103巡镇镇,104旧县镇,105沙泉镇,200鹿固乡,202单寨乡,203土沟乡,205沙坪乡,206社梁乡\n140931:100东关镇,101义门镇,102桥头镇,103杨家湾镇,104孙家沟镇,200腰庄乡,201韩家川乡,202林遮峪乡,203冯家川乡,204土崖塔乡,208南河沟乡\n140932:100新关镇,102老营镇,103万家寨镇,104水泉镇,105尚峪镇,106老牛湾镇,200窑头乡,201楼沟乡\n140981:001北城街道,002南城街道,004新原街道,005吉祥街道,101苏龙口镇,102崞阳镇,103大牛店镇,104阎庄镇,106轩岗镇,107云水镇,108同川镇,202子干乡,203中阳乡,204沿沟乡,205大林乡,206西镇乡,208王家庄乡,210段家堡乡\n141002:001解放路街道,002鼓楼西街道,003水塔街道,004南街街道,005乡贤街道,006辛寺街道,007路东街道,008车站街道,009汾河街道,010滨河街道,100屯里镇,101乔李镇,102大阳镇,103县底镇,104刘村镇,105金殿镇,106吴村镇,107土门镇,108魏村镇,109尧庙镇,200段店乡,201贾得乡,203一平垣乡,204枕头乡\n141021:100乐昌镇,101史村镇,102曲村镇,103高显镇,104里村镇,200北董乡,201杨谈乡\n141022:100唐兴镇,101南梁镇,102里砦镇,103隆化镇,104桥上镇,105西阎镇,106王庄镇,200中卫乡,201南唐乡\n141023:100新城镇,101赵康镇,102汾城镇,103南贾镇,104古城镇,105襄陵镇,106邓庄镇,200陶寺乡,201永固乡,202景毛乡,203西贾乡,204南辛店乡,205大邓乡\n141024:100大槐树镇,101甘亭镇,102曲亭镇,103苏堡镇,104广胜寺镇,105明姜镇,106赵城镇,107万安镇,108刘家垣镇,109辛村镇,200淹底乡,201兴唐寺乡,202堤村乡,204龙马乡,207山目乡\n141025:100岳阳镇,101北平镇,102古阳镇,103旧县镇,104三合镇,202南垣乡\n141026:100府城镇,101和川镇,102唐城镇,103冀氏镇,104良马镇,105马壁镇\n141027:100天坛镇,101响水河镇,102北王镇,103张庄镇,201东张乡,202槐埝乡,206寨圪塔乡\n141028:100吉昌镇,101屯里镇,102壶口镇,200车城乡,201文城乡,203柏山寺乡,204中垛乡\n141029:100昌宁镇,101光华镇,102台头镇,103管头镇,104西坡镇,200双鹤乡,201关王庙乡,202尉庄乡,203西交口乡,204枣岭乡\n141030:100昕水镇,101曲峨镇,102太古镇,200三多乡,201太德乡\n141031:100龙泉镇,101午城镇,102黄土镇,200阳头升乡,201寨子乡,203下李乡,204城南乡\n141032:100芝河镇,101桑壁镇,200乾坤湾乡,203坡头乡,204楼山乡,205望海寺乡\n141033:100蒲城镇,101薛关镇,102黑龙关镇,103克城镇,104乔家湾镇,200山中乡,201古县乡,204太林乡\n141034:100永安镇,101对竹镇,102勍香镇,103和平镇,104僧念镇,200佃坪乡,201团柏乡\n141081:001路东街道,002路西街道,003浍滨街道,004上马街道,005张村街道,200新田乡,201高村乡,202凤城乡\n141082:001鼓楼街道,002北环路街道,003南环路街道,004开元街街道,005退沙街道,100白龙镇,101辛置镇,102大张镇,103李曹镇,200陶唐峪乡,201三教乡,202师庄乡\n141102:001凤山街道,002城北街道,003滨河街道,004莲花池街道,005田家会街道,006西属巴街道,007交口街道,100吴城镇,104信义镇,201枣林乡,202坪头乡\n141121:100凤城镇,101开栅镇,102南庄镇,103南安镇,104刘胡兰镇,105下曲镇,106孝义镇,200南武乡,201西城乡,202北张乡,203马西乡,204西槽头乡\n141122:100天宁镇,101夏家营镇,102西营镇,103水峪贯镇,104西社镇,105庞泉沟镇,106洪相镇,202东坡底乡\n141123:100蔚汾镇,101魏家滩镇,102瓦塘镇,103康宁镇,104高家村镇,105罗峪口镇,106蔡家会镇,200交楼申乡,202东会乡,203固贤乡,204奥家湾乡,205蔡家崖乡,207孟家坪乡,208赵家坪乡,209圪垯上乡\n141124:100临泉镇,101白文镇,102城庄镇,103兔坂镇,104克虎寨镇,105三交镇,106湍水头镇,107林家坪镇,108招贤镇,109碛口镇,110刘家会镇,111丛罗峪镇,112曲峪镇,200木瓜坪乡,201安业乡,202玉坪乡,203青凉寺乡,204石白头乡,205雷家碛乡,206第八堡乡,207大禹乡,208车赶乡,209安家庄乡\n141125:100柳林镇,101穆村镇,102薛村镇,103庄上镇,104留誉镇,105下三交镇,106成家庄镇,107孟门镇,108金家庄镇,109陈家湾镇,200李家湾乡,201贾家垣乡,204高家沟乡,205石西乡,206西王家沟乡\n141126:100灵泉镇,101罗村镇,102义牒镇,103小蒜镇,104辛关镇,200龙交乡,201和合乡,203曹家垣乡,204裴沟乡\n141127:100东村镇,101岚城镇,102普明镇,103界河口镇,201上明乡,202王狮乡,203梁家庄乡,204顺会乡,206社科乡\n141128:100圪洞镇,101马坊镇,102峪口镇,103大武镇,104北武当镇,105积翠镇\n141129:100宁乡镇,101金罗镇,102枝柯镇,103武家庄镇,104暖泉镇,201下枣林乡\n141130:100水头镇,101康城镇,102双池镇,103桃红坡镇,104石口镇,105回龙镇,202温泉乡\n141181:001新义街道,002中阳楼街道,003振兴街道,004崇文街道,005胜溪湖街道,100兑镇镇,101阳泉曲镇,102下堡镇,103西辛庄镇,104高阳镇,105梧桐镇,106柱濮镇,107大孝堡镇,201下栅乡,202驿马乡,204杜村乡\n141182:001文峰街道,002太和桥街道,003西河街道,100贾家庄镇,101杏花村镇,102冀村镇,103肖家庄镇,104演武镇,105三泉镇,106石庄镇,107杨家庄镇,108峪道河镇,109栗家庄镇,110阳城镇\n150102:001海拉尔东路街道,002锡林郭勒北路街道,004东街街道,005西街街道,006东风路街道,007迎新路街道,008大青山街街道,009呼伦贝尔北路街道,010丁香北路街道,011东河街道,012万通路街道,101保合少镇\n150103:001新华西路街道,002中山西路街道,003光明路街道,004海拉尔西路街道,005环河街街道,006通道街街道,007钢铁路街道,008阿拉善北路街道,100攸攸板镇\n150104:001大南街街道,002小召前街街道,003鄂尔多斯路街道,004兴隆巷街道,006石东路街道,007西菜园街道,009昭君路街道,010云中路街道,011银河南街街道,100小黑河镇\n150105:001人民路街道,002大学西路街道,003乌兰察布东路街道,004大学东路街道,005中专路街道,006昭乌达南路街道,007巴彦街道,008敕勒川路街道,009科尔沁路街道,010呼伦贝尔南路街道,011兴安南路街道,101榆林镇,103黄合少镇,104金河镇\n150121:100察素齐镇,101毕克齐镇,102善岱镇,103白庙子镇,104台阁牧镇,105沙尔沁镇,106敕勒川镇,207北什轴乡,208塔布赛乡\n150122:100双河镇,101新营子镇,102五申镇,103古城镇,104伍什家镇\n150123:100城关镇,101盛乐镇,102新店子镇,103巧什营镇,203舍必崖乡,205大红城乡,206羊群沟乡,207黑老夭乡\n150124:100喇嘛湾镇,101城关镇,102宏河镇,103老牛湾镇,201窑沟乡,203北堡乡,208韭菜庄乡,209五良太乡\n150125:100可可以力更镇,101哈乐镇,102西乌兰不浪镇,200大青山乡,204得胜沟乡,205上秃亥乡,213哈拉合少乡,214二份子乡,215耗赖山乡\n150202:001和平路街道,002财神庙街道,003西脑包街道,004南门外街道,005南圪洞街道,006东站街道,007回民街道,008天骄街道,009河东街道,010铁西街道,011东兴街道,012杨圪塄街道,100河东镇,101沙尔沁镇\n150203:001少先路街道,002昆北街道,003沼潭街道,004林荫路街道,005友谊大街街道,006阿尔丁大街街道,007团结大街街道,008鞍山道街道,009前进道街道,010市府东路街道,011白云路街道,012黄河西路街道,013昆工路街道,100昆河镇,101卜尔汉图镇\n150204:001先锋道街道,002幸福路街道,003万青路街道,004富强路街道,005科学路街道,006青山路街道,007自由路街道,008乌素图街道,100青福镇,101兴胜镇\n150205:001石拐街道,002大发街道,003大磁街道,004五当沟街道,005白狐沟街道,006大德恒街道,100五当召镇,200吉忽伦图苏木\n150206:001矿山路街道,002通阳道街道\n150207:001沙河街道,002赛汗街道,003萨如拉街道,004白音席勒街道,005稀土路街道,103麻池镇,104哈业胡同镇,105哈林格尔镇,106万水泉镇,205阿嘎如泰苏木\n150221:100萨拉齐镇,101双龙镇,102美岱召镇,103沟门镇,104将军尧镇,202明沙淖乡,203海子乡,212苏波盖乡\n150222:100金山镇,101西斗铺镇,102下湿壕镇,103银号镇,104怀朔镇,105兴顺西镇\n150223:100百灵庙镇,101满都拉镇,102希拉穆仁镇,103明安镇,104巴音花镇,105石宝镇,106乌克忽洞镇,216达尔汗苏木,217巴音敖包苏木,218查干哈达苏木,219西河乡,220小文公乡\n150302:001新华街道,002新华西街道,003凤凰岭街道,004海北街道,005滨河街道,007林荫街道,108千里山镇\n150303:001西卓子山街道,002拉僧仲街道,101拉僧庙镇,102公乌素镇,103巴音陶亥镇\n150304:001巴音赛街道,002三道坎街道,003五虎山街道,004梁家沟街道,005新达街道,006滨海街道,007苏海图街道,100乌兰淖尔镇\n150402:001西屯街道,002三中街街道,003永巨街道,004东城街道,005南新街街道,006站前街道,007铁南街道,008长青街道,009哈达街道,010西城街道,011桥北街道,100红庙子镇,102文钟镇\n150403:001西露天街道,002平庄城区街道,003平庄东城街道,004平庄西城街道,005云杉路街道,006马林街道,100风水沟镇,101元宝山镇,102美丽河镇,103平庄镇,104五家镇,201小五家乡\n150404:001振兴街道,002向阳街道,003松州街道,004铁东街道,100穆家营子镇,101初头朗镇,102大庙镇,103王府镇,104老府镇,105哈拉道口镇,106上官地镇,107安庆镇,108太平地镇,200当铺地满族乡,201夏家店乡,202城子乡,203大夫营子乡,204岗子乡\n150421:100天山镇,101天山口镇,102双胜镇,103坤都镇,104巴彦花镇,105绍根镇,106扎嘎斯台镇,200新民乡,201先锋乡,202罕苏木苏木,203赛罕塔拉苏木,204巴拉奇如德苏木,205巴彦温都尔苏木,206乌兰哈达乡\n150422:100林东镇,101隆昌镇,102十三敖包镇,103碧流台镇,104富河镇,105白音勿拉镇,106哈拉哈达镇,200查干哈达苏木,201乌兰达坝苏木,202三山乡,203花加拉嘎乡\n150423:100大板镇,101索博日嘎镇,102宝日勿苏镇,103查干诺尔镇,105巴彦琥硕镇,200西拉沐沦苏木,201巴彦塔拉苏木,202幸福之路苏木,204查干沐沦苏木\n150424:100官地镇,101新城子镇,102新林镇,103五十家子镇,104林西镇,105大井镇,106统部镇,200大营子乡,201十二吐乡\n150425:100经棚镇,102宇宙地镇,103土城子镇,104达来诺日镇,105同兴镇,106万合永镇,108芝瑞镇,208新开地乡,214红山子乡,219达日罕乌拉苏木,221巴彦查干苏木,222浩来呼热苏木,223乌兰布统苏木\n150426:100乌丹镇,101乌敦套海镇,102五分地镇,103桥头镇,104广德公镇,105梧桐花镇,106海拉苏镇,107亿合公镇,200解放营子乡,201阿什罕苏木,202新苏莫苏木,203白音套海苏木,204毛山东乡,205格日僧苏木\n150428:100锦山镇,101美林镇,102王爷府镇,103小牛群镇,104牛家营子镇,105乃林镇,106西桥镇,200十家满族乡,201南台子乡\n150429:100天义镇,101小城子镇,102大城子镇,103八里罕镇,104黑里河镇,105右北平镇,106大双庙镇,107汐子镇,108大明镇,109忙农镇,110五化镇,111必斯营子镇,112三座店镇,202一肯中乡,203存金沟乡\n150430:100新惠镇,101四家子镇,102长胜镇,103贝子府镇,104四道湾子镇,105下洼镇,106金厂沟梁镇,107兴隆洼镇,108黄羊洼镇,109古鲁板蒿镇,110牛古吐镇,202木头营子乡,204丰收乡,205玛尼罕乡,206萨力巴乡,207敖润苏莫苏木\n150502:001科尔沁街道,002西门街道,003永清街道,004明仁街道,005施介街道,006团结街道,007东郊街道,008铁路街道,009电厂街道,010霍林河街道,011河西街道,012红星街道,013建国街道,014新城街道,015滨河街道,100大林镇,101钱家店镇,102余粮堡镇,104木里图镇,106丰田镇,108清河镇,110育新镇,113庆和镇,114敖力布皋镇,130辽河镇,200莫力庙苏木\n150521:100保康镇,101宝龙山镇,102舍伯吐镇,103巴彦塔拉镇,104门达镇,105架玛吐镇,106腰林毛都镇,107希伯花镇,108花吐古拉镇,109代力吉镇,110努日木镇,204图布信苏木,207协代苏木,210白兴吐苏木,212花胡硕苏木,213敖包苏木,214胜利乡\n150522:101金宝屯镇,102吉尔嘎朗镇,103双胜镇,107阿古拉镇,109朝鲁吐镇,110海鲁吐镇,111甘旗卡镇,112常胜镇,113查日苏镇,136努古斯台镇,208阿都沁苏木,209茂道吐苏木,210巴胡塔苏木,211散都苏木,212巴彦毛都苏木\n150523:100开鲁镇,103大榆树镇,104黑龙坝镇,105麦新镇,108建华镇,109小街基镇,111东风镇,112吉日嘎郎吐镇,113东来镇,114义和塔拉镇\n150524:100库伦镇,101六家子镇,103额勒顺镇,104扣河子镇,105白音花镇,203茫汗苏木,204水泉乡,205先进苏木\n150525:100大沁他拉镇,101八仙筒镇,102青龙山镇,103东明镇,104治安镇,105义隆永镇,106新镇,109沙日浩来镇,201黄花塔拉苏木,202固日班花苏木,203白音他拉苏木,205明仁苏木,206土城子乡,207苇莲苏乡\n150526:100鲁北镇,101巨日合镇,103黄花山镇,104巴雅尔吐胡硕镇,105嘎亥图镇,106香山镇,107阿日昆都楞镇,203格日朝鲁苏木,204乌力吉木仁苏木,209巴彦塔拉苏木,210道老杜苏木,211前德门苏木,212乌兰哈达苏木,213查布嘎图苏木,214乌额格其苏木\n150581:001珠斯花街道,002莫斯台街道,003宝日呼吉尔街道,005沙尔呼热街道,200达来胡硕苏木\n150602:001交通街道,002公园街道,003林荫街道,004建设街道,005富兴街道,006天骄街道,007诃额伦街道,008巴音门克街道,009民族街道,010幸福街道,011纺织街道,012兴胜街道,106泊尔江海子镇,107罕台镇,108铜川镇\n150603:001哈巴格希街道,002青春山街道,003滨河街道,004康新街道\n150621:001锡尼街道,002西园街道,003白塔街道,004工业街道,005昭君街道,006平原街道,108王爱召镇,109树林召镇,110昭君镇,111白泥井镇,112吉格斯太镇,113中和西镇,114恩格贝镇,115风水梁镇,201展旦召苏木\n150622:001友谊街道,002蓝天街道,003兴隆街道,004迎泽街道,114薛家湾镇,115沙圪堵镇,116龙口镇,117准格尔召镇,118纳日松镇,119大路镇,120魏家峁镇,206布尔陶亥苏木,207十二连城乡,208暖水乡\n150623:105敖勒召其镇,106上海庙镇,107昂素镇,108城川镇\n150624:100蒙西镇,101乌兰镇,102棋盘井镇,103木凯淖尔镇,200苏米图苏木,203阿尔巴斯苏木\n150625:100锡尼镇,101巴拉贡镇,102吉日嘎朗图镇,103呼和木独镇,104独贵塔拉镇,206伊和乌素苏木\n150626:106乌审召镇,107图克镇,108嘎鲁图镇,109乌兰陶勒盖镇,110无定河镇,203苏力德苏木\n150627:100阿勒腾席热镇,107札萨克镇,108红庆河镇,109伊金霍洛镇,110乌兰木伦镇,111纳林陶亥镇,113苏布尔嘎镇\n150702:001正阳街道,003靠山街道,004健康街道,005胜利街道,006呼伦街道,007建设街道,008东山街道,101奋斗镇,102哈克镇\n150703:001第一街道,002第二街道,003第三街道,004第四街道,005第五街道,100灵泉镇\n150721:100那吉镇,102六合镇,104亚东镇,105复兴镇,106霍尔奇镇,108向阳峪镇,109三岔河镇,110兴安镇,200得力其尔鄂温克民族乡,201查巴奇鄂温克民族乡,202音河达斡尔鄂温克民族乡,203新发朝鲜民族乡\n150722:100尼尔基镇,101红彦镇,102宝山镇,103哈达阳镇,104阿尔拉镇,106西瓦尔图镇,108腾克镇,110塔温敖宝镇,120汉古尔河镇,121奎勒河镇,122登特科镇,200巴彦鄂温克民族乡,203杜拉尔鄂温克民族乡,204库如奇乡,205额尔和乡\n150723:100阿里河镇,102诺敏镇,104乌鲁布铁镇,105大杨树镇,107宜里镇,109甘河镇,113克一河镇,114吉文镇,200古里乡,216托扎敏乡\n150724:101伊敏河镇,102巴彦托海镇,104红花尔基镇,105大雁镇,200巴彦塔拉达斡尔民族乡,201伊敏苏木,202辉苏木,203锡尼河东苏木,204锡尼河西苏木,205巴彦嵯岗苏木\n150725:100巴彦库仁镇,101宝日希勒镇,102呼和诺尔镇,201鄂温克民族苏木,202东乌珠尔苏木,203巴彦哈达苏木,204西乌珠尔苏木\n150726:100阿木古郎镇,101嵯岗镇,202新宝力格苏木,203乌布尔宝力格苏木,204吉布胡郎图苏木,205罕达盖苏木,206甘珠尔苏木\n150727:100阿拉坦额莫勒镇,101呼伦镇,102阿日哈沙特镇,204克尔伦苏木,206贝尔苏木,207达赉苏木,208宝格德乌拉苏木\n150781:001北区街道,002兴华街道,003东山街道,004南区街道,005敖尔金街道,100新开河镇\n150782:001胜利街道,002红旗街道,003新工街道,004永兴街道,005建设街道,006暖泉街道,101免渡河镇,103博克图镇,105绰河源镇,108乌尔其汉镇,109库都尔镇,110图里河镇,111乌奴耳镇,112塔尔气镇,113伊图里河镇,114牧原镇\n150783:001兴华街道,002正阳街道,003繁荣街道,004向阳街道,005铁东街道,006河西街道,007高台子街道,100蘑菇气镇,106卧牛河镇,108成吉思汗镇,109大河湾镇,110哈多河镇,112浩饶山镇,113柴河镇,114中和镇,200达斡尔民族乡,201南木鄂伦春民族乡,204萨马街鄂温克民族乡,205洼堤乡\n150784:001拉布大林街道,002上库力街道,100莫尔道嘎镇,101黑山头镇,102恩和哈达镇,200三河回族乡,201蒙兀室韦苏木,203恩和俄罗斯族民族乡,204奇乾乡\n150785:001河东街道,002河西街道,003森工街道,004好里堡街道,102金河镇,103阿龙山镇,104满归镇,105得耳布尔镇,200敖鲁古雅鄂温克民族乡\n150802:001团结街道,002车站街道,003先锋街道,004解放街道,005新华街道,006东环街道,007铁南街道,008西环街道,009北环街道,010金川街道,011汇丰街道,100狼山镇,101新华镇,102干召庙镇,104乌兰图克镇,107双河镇,109城关镇,110白脑包镇,200八一乡,201曙光乡\n150821:100隆兴昌镇,101塔尔湖镇,102巴彦套海镇,104新公中镇,105天吉泰镇,106胜丰镇,107银定图镇,108复兴镇,200和胜乡\n150822:100巴彦高勒镇,103隆盛合镇,104渡口镇,105补隆淖镇,202沙金套海苏木\n150823:101乌拉山镇,102白彦花镇,103新安镇,104大佘太镇,106西小召镇,108明安镇,109先锋镇,110小佘太镇,111苏独仑镇,209额尔登布拉格苏木,210沙德格苏木\n150824:100德岭山镇,101石哈河镇,102海流图镇,103乌加河镇,105甘其毛都镇,106温更镇,203巴音乌兰苏木,205呼勒斯太苏木,207新忽热苏木,208川井苏木\n150825:100巴音宝力格镇,101呼和温都尔镇,103潮格温都尔镇,204获各琦苏木,207巴音前达门苏木,208乌盖苏木\n150826:101头道桥镇,102二道桥镇,103三道桥镇,104团结镇,105双庙镇,106蛮会镇,107陕坝镇,108沙海镇,109蒙海镇\n150902:001新体路街道,002桥东街道,003前进路街道,004常青街道,005虎山街道,006桥西街道,007新华街街道,008泉山街道,101白海子镇,201马莲渠乡\n150921:100卓资山镇,101旗下营镇,102十八台镇,103巴音锡勒镇,104梨花镇,203大榆树乡,208红召乡,209复兴乡\n150922:100长顺镇,101七号镇,102朝阳镇,205德包图乡,207公腊胡洞乡,208白音特拉乡\n150923:100七台镇,101十八顷镇,102大黑沙土镇,103西井子镇,104屯垦队镇,105小海子镇,205大库伦乡,206卯都乡,207玻璃忽镜乡,208三大顷乡\n150924:100城关镇,101张皋镇,102赛乌素镇,103鄂尔栋镇,105店子镇,202大库联乡,205民族团结乡,206大同夭乡,207五股泉乡\n150925:100岱海镇,101麦胡图镇,102永兴镇,103六苏木镇,104蛮汉镇,105鸿茅镇,204天成乡,207曹碾满族乡\n150926:100土贵乌拉镇,101平地泉镇,102玫瑰营镇,104巴音塔拉镇,105黄旗海镇,202乌拉哈乌拉乡,203黄茂营乡,208三岔口乡,209老圈沟乡\n150927:100科布尔镇,101铁沙盖镇,102乌素图镇,103广益隆镇,104黄羊城镇,203宏盘乡,204巴音乡,211大滩乡,214乌兰哈页苏木,215库伦苏木,216土城子乡\n150928:100土牧尔台镇,101红格尔图镇,102白音察干镇,103贲红镇,105大六号镇,204当郎忽洞苏木,206锡勒乡,207乌兰哈达苏木\n150929:100乌兰花镇,101供济堂镇,102吉生太镇,103库伦图镇,104白音朝克图镇,208东八号乡,211忽鸡图乡,215查干补力格苏木,219脑木更苏木,223红格尔苏木,225江岸苏木,227巴音敖包苏木,228大黑河乡\n150981:001新城区街道,002旧城区街道,003北城区街道,004工业区街道,005南城区街道,101黑土台镇,102隆盛庄镇,103巨宝庄镇,104红砂坝镇,105三义泉镇,201浑源窑乡,205官屯堡乡,206元山子乡\n152201:001爱国街道,002和平街道,003兴安街道,004胜利街道,005铁西街道,006都林街道,007五一街道,008城郊街道,009天骄街道,010新城街道,011山水街道,101乌兰哈达镇,102葛根庙镇,103太本站镇,104义勒力特镇\n152202:001林海街道,002新城街道,003温泉街道,004伊尔施街道,100天池镇,101白狼镇,102五岔沟镇,103明水河镇\n152221:100索伦镇,101大石寨镇,102归流河镇,103察尔森镇,104科尔沁镇,110额尔格图镇,111德伯斯镇,119居力很镇,120俄体镇,203满族屯满族乡,205乌兰毛都苏木,207阿力得尔苏木,208巴日嘎斯台乡,209桃合木苏木\n152222:100巴彦呼舒镇,101高力板镇,102吐列毛都镇,103巴仁哲里木镇,104杜尔基镇,105好腰苏木镇,203新佳木苏木,206代钦塔拉苏木,207哈日诺尔苏木,208巴彦茫哈苏木,209巴彦淖尔苏木,210额木庭高勒苏木\n152223:100音德尔镇,101新林镇,102巴彦高勒镇,103胡尔勒镇,104阿尔本格勒镇,105巴达尔胡镇,107图牧吉镇,108好力保镇,210巴彦乌兰苏木,211努文木仁乡,212巴彦扎拉嘎乡,213阿拉达尔吐苏木,214宝力根花苏木\n152224:100突泉镇,101六户镇,102东杜尔基镇,103永安镇,104水泉镇,105宝石镇,200九龙乡,201太平乡,202学田乡\n152501:001乌兰街道,002锡林街道,003东城街道,200格日勒敖都苏木\n152502:001希日塔拉街道,002宝力根街道,003杭盖街道,004楚古兰街道,005额尔敦街道,006南郊街道,007巴彦锡勒街道,008巴彦查干街道,100阿尔善宝拉格镇,200宝力根苏木,201朝克乌拉苏木,202巴彦宝拉格苏木\n152522:100别力古台镇,101洪格尔高勒镇,102查干淖尔镇,200那仁宝拉格苏木,201伊和高勒苏木,202吉尔嘎郎图苏木,203巴彦图嘎苏木\n152523:100满都拉图镇,101查干敖包镇,102巴彦淖尔镇,200巴彦乌拉苏木,201赛罕高毕苏木,202洪格尔苏木,203达来苏木\n152524:100赛汉塔拉镇,101朱日和镇,102乌日根塔拉镇,200桑宝拉格苏木,201额仁淖尔苏木,202赛罕乌力吉苏木,203阿其图乌拉苏木\n152525:100乌里雅斯太镇,101道特淖尔镇,102嘎达布其镇,103满都胡宝拉格镇,104额吉淖尔镇,105巴彦胡硕镇,200呼热图淖尔苏木,201萨麦苏木,202嘎海乐苏木,203阿拉坦合力苏木\n152526:100巴拉嘎尔高勒镇,101巴彦花镇,102吉仁高勒镇,103浩勒图高勒镇,104高日罕镇,200巴彦胡舒苏木,201乌兰哈拉嘎苏木\n152527:100宝昌镇,101千斤沟镇,102红旗镇,103骆驼山镇,104永丰镇,200幸福乡,201贡宝拉格苏木\n152528:100新宝拉格镇,101巴彦塔拉镇,200翁贡乌拉苏木,201宝格达音高勒苏木\n152529:100明安图镇,101星耀镇,200伊和淖尔苏木,201乌兰查布苏木,202宝拉根陶海苏木\n152530:100上都镇,101桑根达来镇,102哈毕日嘎镇,200宝绍代苏木,201那日图苏木,202赛音呼都嘎苏木,203扎格斯台苏木\n152531:100大北沟镇,101多伦诺尔镇,102滦源镇,201蔡木山乡,202西干沟乡\n152921:100巴彦浩特镇,101嘉尔嘎勒赛汉镇,102温都尔勒图镇,103吉兰泰镇,104乌斯太镇,105巴润别立镇,107宗别立镇,108敖伦布拉格镇,109腾格里额里斯镇,203巴彦木仁苏木,207乌力吉苏木,210额尔克哈什哈苏木,212巴彦诺日公苏木,213银根苏木,214超格图呼热苏木\n152922:100巴丹吉林镇,101雅布赖镇,103阿拉腾敖包镇,201阿拉腾朝格苏木,205曼德拉苏木,206塔木素布拉格苏木,207巴彦高勒苏木\n152923:001东风街道,002航空街道,101东风镇,102达来呼布镇,103哈日布日格德音乌拉镇,104策克镇,200赛汉陶来苏木,204马鬃山苏木,205苏泊淖尔苏木,206巴彦陶来苏木,207温图高勒苏木,208巴音陶海苏木\n210102:001浑河湾街道,002新华街道,005太原街街道,010北市场街道,014南市场街道,016马路湾街道,019南湖街道,021长白街道,022沈水湾街道,023浑河站西街道\n210103:005滨河街道,006万莲街道,013朱剪炉街道,014北站街道,015风雨坛街道,017五里河街道,018皇城街道,019马官桥街道,020南塔街道,021东陵街道,022泉园街道\n210104:002大北街道,003万泉街道,006文官街道,007二台子街道,009东站街道,012长安街道,015东塔街道,016津桥街道,017前进街道,018上园街道\n210105:020舍利塔街道,021黄河街道,022三台子街道,023新乐街道,025明廉街道,028华山街道,029北塔街道,030陵东街道,031四台子街道,032鸭绿江街道\n210106:001昆明湖街道,003工人村街道,007启工街道,011兴顺街道,013笃工街道,015兴华街道,019霁虹街道,020凌空街道,023重工街道,025翟家街道,026大青中朝友谊街道,027大潘街道,028高花街道,029彰驿站街道\n210111:001解放街道,003民主街道,005中兴街道,009林盛街道,010沙河街道,011十里河街道,012陈相街道,015永乐街道,018佟沟街道,019八一红菱街道,020沈水街道,021白清姚千街道\n210112:005桃仙街道,006深井子街道,007祝家街道,008白塔街道,010李相街道,014五三街道,015浑河站东街道,016东湖街道,017高坎街道,018满堂街道,019王滨街道,021汪家街道\n210113:001新城子街道,002清水台街道,003道义街道,004辉山街道,005虎石台街道,006财落街道,008兴隆台街道,011黄家街道,014马刚街道,015正良街道\n210114:001迎宾路街道,003陵西街道,004城东湖街道,005平罗街道,006马三家街道,007沙岭街道,008造化街道,011北陵街道,013南阳湖街道,014光辉街道\n210115:001蒲西街道,002蒲东街道,003茨榆坨街道,004城郊街道,101于家房镇,102朱家房镇,103冷子堡镇,104刘二堡镇,107满都户镇,108杨士岗镇,109肖寨门镇,110六间房镇,111养士堡镇,112潘家堡镇,118老大房镇,119大黑岗子镇,120牛心坨镇,121四方台镇,122长滩镇,123新民屯镇\n210123:001北三家子街道,002胜利街道,003东关街道,101小城子镇,102张强镇,103方家屯镇,105郝官屯镇,106二牛所口镇,203北四家子乡,204两家子乡,206海洲窝堡乡,208沙金台蒙古族满族乡,209柳树屯蒙古族满族乡,210西关屯蒙古族满族乡,211东升满族蒙古族乡\n210124:001吉祥街道,002龙山街道,101大孤家子镇,102三面船镇,103秀水河子镇,104叶茂台镇,105登仕堡子镇,106柏家沟镇,107丁家房镇,108孟家镇,109十间房镇,110冯贝堡镇,111依牛堡子镇,112包家屯镇,201慈恩寺乡,203和平乡,208四家子蒙古族乡,209双台子乡,210卧牛石乡\n210181:001东城街道,002辽滨街道,003西城街道,004新柳街道,101大红旗镇,102梁山镇,103公主屯镇,104兴隆镇,105前当堡镇,106大民屯镇,107大柳屯镇,108兴隆堡镇,109胡台镇,110法哈牛镇,111柳河沟镇,112高台子镇,113罗家房镇,114三道岗子镇,115周坨子镇,116东蛇山子镇,117陶家屯镇,118张家屯镇,119金五台子镇,120新农村镇,205红旗乡,206卢家屯乡,207姚堡乡,209于家窝堡乡\n210202:011桃源街道,012老虎滩街道,014海军广场街道,019人民路街道,020青泥洼桥街道,021葵英街道\n210203:001香炉礁街道,010八一路街道,013白云街道,016日新街道,017人民广场街道\n210204:006春柳街道,008马栏街道,009南沙街道,010黑石礁街道,011李家街道,017星海湾街道,018西安路街道\n210211:001周水子街道,004甘井子街道,006南关岭街道,007泡崖街道,010机场街道,014辛寨子街道,015红旗街道,017大连湾街道,018椒金山街道,019泉水街道,021营城子街道,022革镇堡街道,023凌水街道,024七贤岭街道,025中华路街道\n210212:005水师营街道,006铁山街道,007双岛湾街道,009长城街道,010龙头街道,013江西街道,014龙王塘街道,015得胜街道,016三涧堡街道,017登峰街道\n210213:001拥政街道,002友谊街道,008站前街道,009先进街道,010华家街道,014登沙河街道,015杏树街道,017大魏家街道,018向应街道,019七顶山街道,020马桥子街道,021海青岛街道,022大孤山街道,023湾里街道,024董家沟街道,025金石滩街道,027得胜街道,028大李家街道,029二十里堡街道,030亮甲店街道,031炮台街道,032复州湾街道,033三十里堡街道,034石河街道,035光中街道\n210214:001丰荣街道,002铁西街道,007大刘家街道,008杨树房街道,009皮口街道,010城子坦街道,011唐家房街道,012大谭街道,013莲山街道,014安波街道,015沙包街道,016星台街道,017乐甲街道,018墨盘街道,019同益街道,020双塔街道,021四平街道,022太平街道\n210224:100大长山岛镇,101獐子岛镇,102广鹿岛镇,103小长山岛镇,104海洋岛镇\n210281:001新华街道,002文兰街道,003岭东街道,004共济街道,005铁东街道,006祝华街道,007岗店街道,008九龙街道,009太阳街道,010长兴岛街道,011交流岛街道,101复州城镇,103松树镇,105得利寺镇,106万家岭镇,107许屯镇,108永宁镇,109谢屯镇,112老虎屯镇,113红沿河镇,115李官镇,116仙浴湾镇,117瓦窝镇,118元台镇,201赵屯乡,203土城乡,204阎店乡,205西杨乡,206驼山乡,208三台满族乡,210泡崖乡,212杨家满族乡\n210283:001城关街道,002新华街道,003兴达街道,004昌盛街道,005明阳街道,101青堆镇,102徐岭镇,104黑岛镇,105栗子房镇,107大营镇,108塔岭镇,109仙人洞镇,110蓉花山镇,111长岭镇,112荷花山镇,113城山镇,114光明山镇,115大郑镇,116王家镇,118吴炉镇,204鞍子山乡,208太平岭满族乡,209步云山乡,211桂云花满族乡,214兰店乡,216石城乡\n210302:002解放街道,003山南街道,004园林街道,006站前街道,008和平街道,010长甸街道,011湖南街道,013新兴街道,014旧堡街道,015大孤山街道\n210303:002繁荣街道,003八家子街道,005共和街道,006永乐街道,008南华街道,009大陆街道,012永发街道,013达道湾街道,014宁远街道\n210304:001友好街道,004双山街道,006立山街道,008曙光街道,009灵山街道,014深沟寺街道,015沙河街道,019齐大山街道,020千山街道\n210311:001汤岗子街道,002东鞍山街道,102唐家房镇,111甘泉镇,112大屯镇\n210321:001八角台街道,002台东街道,101西佛镇,102新开河镇,103黄沙坨镇,104高力房镇,105桑林镇,106富家镇,107达牛镇,109韭菜台镇,110新台镇,111桓洞镇\n210323:001阜昌街道,003雅河街道,004兴隆街道,101三家子镇,102石庙子镇,103黄花甸镇,104大营子镇,105苏子沟镇,106偏岭镇,107哈达碑镇,108新甸镇,109洋河镇,111杨家堡镇,112清凉山镇,113石灰窑镇,114前营镇,115龙潭镇,116牧牛镇,117药山镇,118大房身镇,119朝阳镇,206红旗营子乡,211岭沟乡,212哨子河乡\n210381:001海州街道,002兴海街道,003响堂街道,004东四街道,006东四方台街道,101孤山镇,102岔沟镇,103接文镇,104析木镇,105马风镇,107牌楼镇,108八里镇,109毛祁镇,110英落镇,111感王镇,112西柳镇,113中小镇,114王石镇,115南台镇,118腾鳌镇,121耿庄镇,123牛庄镇,124西四镇,125望台镇,126温香镇,127高坨子镇\n210402:001站前街道,005福民街道,007新抚街道,009榆林街道,011永安台街道,019刘山街道,200千金乡\n210403:002东洲街道,004搭连街道,005龙凤街道,006新屯街道,007万新街道,008老虎台街道,012章党街道,100章党镇,101哈达镇,202碾盘乡,203兰山乡\n210404:002工农街道,003建设街道,004和平街道,005光明街道,006朴屯街道,007演武街道,011李石街道,101塔峪镇,200拉古满族乡\n210411:002长春街道,003葛布街道,004将军堡街道,005新华街道,007抚顺城街道,102前甸镇,201河北乡,205会元乡\n210421:101石文镇,102后安镇,103救兵镇,104上马镇,204马圈子乡,209峡河乡,211海浪乡,216汤图满族乡\n210422:100新宾镇,101旺清门镇,102永陵镇,103平顶山镇,104大四平镇,105苇子峪镇,106木奇镇,108上夹河镇,109南杂木镇,202红升乡,203响水河子乡,204红庙子乡,205北四平乡,207榆树乡,208下夹河乡\n210423:100清原镇,101红透山镇,102北三家镇,103草市镇,104英额门镇,105南口前镇,106南山城镇,107湾甸子镇,108大孤家镇,109夏家堡镇,203土口子乡,206敖家堡乡,207大苏河乡,208枸乃甸乡\n210502:001南地街道,003平山街道,004东明街道,005崔东街道,007站前街道,008千金街道,012桥北街道\n210503:001河东街道,003河西街道,005彩屯街道,009东风街道,010石桥子街道,012日月岛街道,013火连寨街道\n210504:002北地街道,004高峪街道,005明山街道,008新明街道,009牛心台街道,010卧龙街道,011高台子街道\n210505:001南芬街道,004思山岭街道,005下马塘街道\n210521:003观音阁街道,100小市镇,101草河掌镇,102草河城镇,103草河口镇,104连山关镇,106清河城镇,109田师付镇,110南甸子镇,111碱厂镇,112高官镇,202东营坊乡\n210522:001八卦城街道,100桓仁镇,101普乐堡镇,102二棚甸子镇,103沙尖子镇,104五里甸子镇,108八里甸子镇,110华来镇,111古城镇,201雅河朝鲜族乡,202向阳乡,206黑沟乡,208北甸子乡\n210602:002七道街道,004九道街道,006兴东街道,007广济街道,101金山镇\n210603:002站前街道,003临江街道,005帽盔山街道,006纤维街道,007永昌街道,008花园街道,009江海街道,101浪头镇,102安民镇\n210604:001鸭绿江街道,004珍珠街道,005太平湾街道,102同兴镇,104五龙背镇,105楼房镇,106九连城镇,107汤山城镇\n210624:100宽甸镇,101灌水镇,102硼海镇,103红石镇,104毛甸子镇,105长甸镇,106永甸镇,108太平哨镇,109青山沟镇,110牛毛坞镇,111大川头镇,112青椅山镇,113杨木川镇,114虎山镇,115振江镇,116步达远镇,117大西岔镇,118八河川镇,119双山子镇,201石湖沟乡,202下露河朝鲜族乡,206古楼子乡\n210681:001大东街道,002新兴街道,003新城街道,101孤山镇,104前阳镇,105长安镇,106十字街镇,107长山镇,108北井子镇,109椅圈镇,110黄土坎镇,113马家店镇,114龙王庙镇,115小甸子镇,117菩萨庙镇,118黑沟镇,119新农镇,120汤池镇,204合隆满族乡\n210682:001凤凰城街道,002凤山街道,003草河街道,101宝山镇,102白旗镇,103沙里寨镇,104红旗镇,105蓝旗镇,107边门镇,110东汤镇,111石城镇,112大兴镇,113爱阳镇,114赛马镇,115弟兄山镇,116鸡冠山镇,117刘家河镇,118通远堡镇,119四门子镇,120青城子镇,201大堡蒙古族乡\n210702:002石油街道,004敬业街道,005保安街道,009士英街道,011古城街道\n210703:002石桥子街道,003龙江街道,004榴花街道,008康宁街道,009锦铁街道,011紫荆街道\n210711:004太和街道,008大薛街道,010天桥街道,011新民街道,012营盘街道,013女儿河街道,014杏山街道,015凌南街道,016松山街道,017娘娘宫街道,100建业镇\n210726:001黑山街道,002大虎山街道,101芳山镇,102白厂门镇,103常兴镇,104姜屯镇,105励家镇,106绕阳河镇,107半拉门镇,108无梁殿镇,109胡家镇,110新立屯镇,111八道壕镇,113四家子镇,114新兴镇,115小东镇,116太和镇,117镇安镇,201英城子乡,209段家乡,210大兴乡,212薛屯乡\n210727:001义州街道,002城关街道,101刘龙台镇,102七里河镇,103大榆树堡镇,104稍户营子镇,105九道岭镇,106高台子镇,108瓦子峪镇,109头台镇,110张家堡镇,111前杨镇,112头道河镇,113留龙沟镇,114聚粮屯镇,203地藏寺满族乡,205大定堡满族乡,207白庙子乡\n210781:001大凌河街道,002金城街道,003八千街道,101石山镇,102余积镇,103双羊镇,104班吉塔镇,105沈家台镇,106三台子镇,107右卫镇,108阎家镇,109新庄子镇,112翠岩镇,113安屯镇,114大业镇,116白台子镇,117温滴楼镇,212板石沟乡,217谢屯乡\n210782:004北镇街道,006富屯街道,007广宁街道,008沟帮子街道,101大市镇,102罗罗堡镇,103常兴店镇,104正安镇,105闾阳镇,106中安镇,107廖屯镇,109赵屯镇,110青堆子镇,111高山子镇,113吴家镇,203鲍家乡,206大屯乡,209柳家乡\n210802:001八田地街道,002建丰街道,003建设街道,004跃进街道,007新建街道,008东兴街道\n210803:004得胜街道,005五台子街道,010渔市街道,011滨海街道,012清华街道\n210804:001红海街道,002海星街道,005望海街道,100熊岳镇,102芦屯镇,103红旗镇\n210811:003老边街道,101路南镇,102柳树镇,103边城镇\n210881:001鼓楼街道,002西城街道,003东城街道,004太阳升街道,005团山街道,006西海街道,007九垄地街道,008归州街道,102高屯镇,105沙岗镇,109九寨镇,110万福镇,111卧龙泉镇,112青石岭镇,113暖泉镇,116榜式堡镇,117团甸镇,118双台镇,119杨运镇,120徐屯镇,121什字街镇,122矿洞沟镇,123陈屯镇,124梁屯镇,216小石棚乡,217果园乡,218二台乡\n210882:003金桥街道,004钢都街道,005百寨街道,006镁都街道,101水源镇,102沟沿镇,103石佛镇,104高坎镇,105旗口镇,106虎庄镇,107官屯镇,112博洛铺镇,113永安镇,114汤池镇,115建一镇,116黄土岭镇,117周家镇\n210902:004西山街道,005河北街道,012平安西部街道,013站前街道,014五龙街道,015和平街道,101韩家店镇\n210903:005街基街道,006新发屯街道,101长营子镇\n210904:001红树街道,006孙家湾街道,007高德街道,101水泉镇\n210905:005清河街道,006新北街道,101河西镇,102乌龙坝镇\n210911:001玉新街道,007玉龙街道,008玉丰街道,102四合镇\n210921:001城区街道,100阜新镇,102东梁镇,103佛寺镇,104伊吗图镇,105旧庙镇,106务欢池镇,107建设镇,108大巴镇,109泡子镇,110十家子镇,111王府镇,112于寺镇,113富荣镇,114新民镇,115福兴地镇,116平安地镇,117沙拉镇,118大固本镇,119大五家子镇,120大板镇,121招束沟镇,122八家子镇,123扎兰营子镇,124塔营子镇,125红帽子镇,126蜘蛛山镇,127七家子镇,128紫都台镇,129化石戈镇,130哈达户稍镇,131老河土镇,132太平镇,203卧凤沟乡,211苍土乡,222国华乡\n210922:100彰武镇,101哈尔套镇,102章古台镇,103五峰镇,104冯家镇,105后新秋镇,106东六家子镇,107阿尔乡镇,108前福兴地镇,109双庙镇,110大四家子镇,111苇子沟镇,112兴隆山镇,113满堂红镇,114四合城镇,115大冷镇,116平安镇,117两家子镇,118兴隆堡镇,119四堡子镇,120西六家子镇,121大德镇,202二道河子蒙古族乡,209丰田乡\n211002:016文圣街道,017武圣街道,018南门街道,019襄平街道\n211003:004庆阳街道,008东京陵街道,100罗大台镇,101小屯镇\n211004:001工农街道,004长征街道,101曙光镇,102兰家镇\n211005:001苏家街道,003安平街道,101汤河镇,201安平乡\n211011:004铁西街道,101祁家镇,102王家镇,103沙岭镇,204东宁卫乡\n211021:100首山镇,101刘二堡镇,103小北河镇,104黄泥洼镇,106唐马寨镇,107穆家镇,108柳壕镇,110河栏镇,111隆昌镇,112八会镇,113寒岭镇,115兴隆镇,201下达河乡,202吉洞峪满族乡,206甜水满族乡\n211081:001烟台街道,002万宝桥街道,003古城街道,101佟二堡镇,102铧子镇,103张台子镇,104西大窑镇,105沈旦堡镇,106西马峰镇,107柳条寨镇,108柳河子镇,111大河南镇,114五星镇,205鸡冠山乡\n211102:002胜利街道,003建设街道,004红旗街道,005辽河街道,008铁东街道,009双盛街道,100陆家镇,101统一镇\n211103:001振兴街道,002兴隆街道,003渤海街道,004新工街道,007曙光街道,008欢喜岭街道,013沈采街道,016创新街道,017兴盛街道,018兴海街道,019东郭街道,020惠宾街道\n211104:001大洼街道,002榆树街道,003田家街道,004王家街道,006于楼街道,009二界沟街道,103东风镇,104新开镇,106清水镇,107新兴镇,108西安镇,109新立镇,112唐家镇,113平安镇,114赵圈河镇,115田庄台镇\n211122:001太平街道,002高升街道,003得胜街道,101沙岭镇,103胡家镇,107古城子镇,108坝墙子镇,110陈家镇,111甜水镇,112吴家镇,114石新镇,115羊圈子镇\n211202:001红旗街道,002工人街道,003铁西街道,004铜钟街道,005柴河街道,006岭东街道,007辽海街道,201龙山乡\n211204:001红旗街道,002向阳街道,101张相镇,102杨木林子镇,203聂家满族乡\n211221:101新台子镇,102阿吉镇,103平顶堡镇,104大甸子镇,105凡河镇,106腰堡镇,107镇西堡镇,108蔡牛镇,109李千户镇,111熊官屯镇,112横道河子镇,113双井子镇,208鸡冠山乡,209白旗寨满族乡\n211223:100西丰镇,101平岗镇,102郜家店镇,103凉泉镇,104振兴镇,105安民镇,106天德镇,107房木镇,109柏榆镇,110更刻镇,111钓鱼镇,112陶然镇,204德兴满族乡,206明德满族乡,209成平满族乡,211和隆满族乡,212营厂满族乡,213金星满族乡\n211224:100昌图镇,101老城镇,102八面城镇,103三江口镇,104金家镇,105宝力镇,106泉头镇,107双庙子镇,108亮中桥镇,109马仲河镇,110毛家店镇,111老四平镇,112大洼镇,113头道镇,114鴜鹭树镇,115付家镇,117四合镇,118朝阳镇,119古榆树镇,120七家子镇,121东嘎镇,122四面城镇,123前双井镇,124通江口镇,125大四家子镇,126曲家店镇,130平安堡镇,131下二台镇,132太平镇,133十八家子镇,134后窑镇,135大兴镇,136长发镇\n211281:001兀术街街道,002调兵山街道,102晓明镇,103大明镇,105晓南镇\n211282:001新城街道,002老城街道,003开原街道,102威远堡镇,103庆云堡镇,104中固镇,105八棵树镇,106金沟子镇,107八宝镇,108业民镇,109莲花镇,110靠山镇,111下肥镇,112松山镇,113李家台镇,114马家寨镇,115城东镇,116上肥镇,117黄旗寨镇,217林丰满族乡\n211302:003前进街道,004凌河街道,005光明街道,006凌凤街道,007龙山街道,008站南街道,009红旗街道,010燕北街道,012双塔街道,111桃花吐镇,113他拉皋镇,114孙家湾镇,212长宝营子乡\n211303:004新华街道,006海龙街道,007龙泉街道,101七道泉子镇,102西大营子镇,103召都巴镇,104大平房镇,105联合镇,106边杖子镇\n211321:001柳城街道,102波罗赤镇,103木头城子镇,104二十家子镇,105羊山镇,106六家子镇,107瓦房子镇,108大庙镇,110古山子镇,111南双庙镇,112台子镇,113清风岭镇,114胜利镇,115七道岭镇,116杨树湾镇,211西五家子乡,212北沟门子乡,214东大道乡,215乌兰河硕蒙古族乡,220东大屯乡,221松岭门蒙古族乡,222根德营子乡,224西营子乡,228北四家子乡,230王营子乡,231黑牛营子乡,232尚志乡\n211322:001叶柏寿街道,002红山街道,003铁南街道,004万寿街道,101朱碌科镇,102建平镇,103黑水镇,104喀喇沁镇,105北二十家子镇,106沙海镇,108哈拉道口镇,109榆树林子镇,110老官地镇,111深井镇,112奎德素镇,113小塘镇,114马场镇,115昌隆镇,117张家营子镇,118青峰山镇,119太平庄镇,205青松岭乡,206杨树岭乡,209罗福沟乡,211烧锅营子乡,214白山乡,218三家蒙古族乡,220义成功乡\n211324:001大城子街道,003利州街道,101南公营子镇,102山嘴子镇,104公营子镇,105白塔子镇,106中三家镇,107老爷庙镇,108六官营子镇,109平房子镇,110十二德堡镇,111羊角沟镇,112甘招镇,113兴隆庄镇,114东哨镇,115水泉镇,204尤杖子乡,207草场乡,210坤都营子乡,211大营子乡,214卧虎沟乡\n211381:001城关街道,002南山街道,003冠山街道,006台吉街道,101西官营镇,102大板镇,103上园镇,104宝国老镇,105黑城子镇,107五间房镇,108台吉镇,109东官营镇,110龙潭镇,111北塔镇,112蒙古营镇,113大三家镇,201长皋乡,202常河营乡,203小塔子乡,204马友营蒙古族乡,206泉巨永乡,212哈尔脑乡,213南八家子乡,214章吉营乡,215三宝营乡,216巴图营乡,218台吉营乡,220娄家店乡,221北四家乡,223凉水河蒙古族乡,228三宝乡\n211382:001东城街道,002北街街道,003南街街道,004红山街道,007城关街道,101万元店镇,102宋杖子镇,103三十家子镇,104杨杖子镇,105刀尔登镇,106松岭子镇,107四官营子镇,108沟门子镇,110小城子镇,111四合当镇,113乌兰白镇,114瓦房店镇,115大河北镇,116牛营子镇,117三道河子镇,118刘杖子镇,210北炉乡,217三家子蒙古族乡,219佛爷洞乡,220大王杖子乡,222前进乡,223河坎子乡\n211402:001连山街道,002站前街道,003渤海街道,004兴工街道,005石油街道,006化工街道,010锦郊街道,011杨家杖子街道,104钢屯镇,105寺儿堡镇,106新台门镇,201沙河营乡,202孤竹营子乡,203白马石乡,205山神庙子乡,206塔山乡,210杨郊乡\n211403:001葫芦岛街道,005龙湾街道,006滨海街道,007双龙街道,008玉皇街道,009连湾街道,010北港街道,011马仗房街道,211双树乡\n211404:002沙锅屯街道,003邱皮沟街道,005苇子沟街道,007小凌河街道,008九龙街道,010龙腾街道,101缸窑岭镇,102暖池塘镇,103高桥镇,104台集屯镇,105虹螺岘镇,106金星镇,201沙锅屯乡,203黄土坎乡,204大兴乡,205张相公屯乡\n211421:100绥中镇,101西甸子镇,102宽邦镇,103大王庙镇,104万家镇,105前所镇,106高岭镇,107前卫镇,108荒地镇,109塔山屯镇,113高台镇,114王宝镇,115沙河镇,116小庄子镇,201西平坡满族乡,202葛家满族乡,204高甸子满族乡,206范家满族乡,207明水满族乡,208秋子沟乡,210加碑岩乡,211永安堡乡,212李家堡乡,214网户满族乡,217城郊乡\n211422:100建昌镇,101八家子镇,102喇嘛洞镇,103药王庙镇,104汤神庙镇,105玲珑塔镇,106大屯镇,201牤牛营子乡,203素珠营子乡,204石佛乡,206王宝营子乡,207老大杖子乡,208要路沟乡,209魏家岭乡,210西碱厂乡,211头道营子乡,212新开岭乡,213贺杖子乡,214养马甸子乡,215和尚房子乡,218杨树湾子乡,219黑山科乡,220雷家店乡,222小德营子乡,223二道湾子蒙古族乡,224巴什罕乡,225娘娘庙乡,226谷杖子乡\n211481:001古城街道,002宁远街道,004温泉街道,006华山街道,007四家屯街道,008菊花街道,009临海街道,101曹庄镇,103沙后所镇,104东辛庄镇,105郭家镇,106红崖子镇,107徐大堡镇,108高家岭镇,201羊安满族乡,203元台子满族乡,204白塔满族乡,206望海满族乡,207刘台子满族乡,208大寨满族乡,209南大山满族乡,210围屏满族乡,212碱厂满族乡,213三道沟满族乡,215旧门满族乡,216药王满族乡\n220102:001南岭街道,002自强街道,003民康街道,004新春街道,005长通街道,006全安街道,007曙光街道,008永吉街道,009桃源街道,010永兴街道,011净月街道,012临河街道,013鸿城街道,014明珠街道,015富裕街道,016会展街道,017彩织街道,018博硕街道,019德正街道,020福祉街道,021德容街道,022盛世街道,023德馨街道,024永顺街道,100新立城镇,101新湖镇,102玉潭镇,200幸福乡\n220103:002站前街道,005群英街道,006兴业街道,007凯旋街道,008团山街道,009柳影街道,010欣园街道,011北湖街道,012长德街道,013新广街道,014新隆街道,015长新街道,101兰家镇,102兴隆山镇,103米沙子镇,104万宝镇,105合隆镇,200奋进乡\n220104:001前进街道,002桂林街道,003南湖街道,004永昌街道,005重庆街道,006清和街道,007红旗街道,008湖西街道,009富锋街道,010硅谷街道,011双德街道,012飞跃街道,013前程街道,014超越街道,101乐山镇,102永春镇\n220105:001东盛街道,002吉林街道,003荣光街道,004东站街道,005远达街道,006八里堡街道,007东方广场街道,008长青街道,009世纪街道,010东惠街道,101劝农山镇,102泉眼镇,103英俊镇,201四家乡\n220106:001正阳街道,002普阳街道,003锦程街道,004春城街道,005铁西街道,006青年路街道,007东风街道,008林园街道,009同心街道,010富民街道,011迎宾街道,012自立街道,013广兴街道,014锦绣街道,100合心镇,101西新镇,102城西镇\n220112:001云山街道,002平湖街道,003奢岭街道,004山河街道,101鹿乡镇,102太平镇,104齐家镇,203双营子回族乡\n220113:001九台街道,002营城街道,003九郊街道,004西营城街道,005卡伦湖街道,006东湖街道,007土们岭街道,008波泥河街道,009苇子沟街道,010兴隆街道,011纪家街道,012龙嘉街道,013兴港街道,014城子街街道,015沐石河街道,016南山街道,102其塔木镇,103上河湾镇,200胡家回族乡,201莽卡满族乡\n220122:001兴农街道,002宝塔街道,003和谐街道,004黄龙街道,100农安镇,101伏龙泉镇,102哈拉海镇,103靠山镇,105开安镇,106烧锅镇,107高家店镇,109华家镇,111三盛玉镇,112巴吉垒镇,113三岗镇,201前岗乡,202龙王乡,204万顺乡,205杨树林乡,207永安乡,208青山口乡,209黄鱼圈乡,210新农乡,211万金塔乡,212小城子乡\n220182:001华昌街道,002正阳街道,003培英街道,004城郊街道,100五棵树镇,101弓棚镇,102闵家镇,103大坡镇,104黑林镇,105土桥镇,106新立镇,107大岭镇,108于家镇,109泗河镇,110八号镇,111刘家镇,112秀水镇,113保寿镇,115新庄镇,200育民乡,201红星乡,203太安乡,204先锋乡,208青山乡,209延和朝鲜族乡,210恩育乡,211城发乡,213环城乡\n220183:001胜利街道,002建设街道,004惠发街道,005夏家店街道,100大青咀镇,101郭家镇,102松花江镇,103达家沟镇,104大房身镇,105岔路口镇,106朱城子镇,110布海镇,111天台镇,112菜园子镇,200同太乡,202边岗乡,203五台乡,204朝阳乡\n220184:001河南街道,002河北街道,003东三街道,004岭东街道,005铁北街道,006岭西街道,007南崴子街道,008刘房子街道,009苇子沟街道,010环岭街道,100二十家子满族镇,101黑林子镇,102陶家屯镇,103范家屯镇,104响水镇,105大岭镇,106怀德镇,107双城堡镇,108双龙镇,109杨大城子镇,110毛城子镇,111玻璃城子镇,112朝阳坡镇,113大榆树镇,114秦家屯镇,115八屋镇,116十屋镇,117桑树台镇,200龙山满族乡,201永发乡\n220202:001兴华街道,002文庙街道,003东局子街道,004新地号街道,005延安街道,006站前街道,007民主街道,008莲花街道,009通江街道,010哈达湾街道,011新建街道,012延江街道,013双吉街道,016九站街道,100孤店子镇,101桦皮厂镇,102左家镇,200两家子满族乡,201土城子满族朝鲜族乡\n220203:001榆树街道,002遵义街道,003铁东街道,004龙潭街道,005新安街道,006湘潭街道,007龙华街道,008新吉林街道,009山前街道,010泡子沿街道,011靠山街道,012东城街道,013承德街道,100乌拉街满族镇,101缸窑镇,102江密峰镇,103大口钦满族镇,104金珠镇,201江北乡\n220204:001德胜街道,002南京街道,003大东街道,004青岛街道,005向阳街道,006北极街道,007致和街道,008长春路街道,009临江街道,010北山街道,011黄旗街道,014新北街道,100大绥河镇,101搜登站镇,102越北镇,200欢喜乡\n220211:001泰山街道,002江南街道,003石井街道,004沿丰街道,005丰满街道,006红旗街道,007高新街道,008建华街道,100旺起镇,200江南乡,201小白山乡,202前二道乡\n220221:101口前镇,102岔路河镇,103双河镇,104西阳镇,105北大湖镇,106一拉溪镇,107万昌镇,203金家满族乡,205黄榆乡\n220281:001民主街道,002长安街道,003河南街道,005奶子山街道,006新农街道,007拉法街道,009河北街道,100新站镇,101天岗镇,102白石山镇,103漂河镇,104黄松甸镇,106天北镇,107松江镇,108庆岭镇,200乌林朝鲜族乡,202前进乡\n220282:001明桦街道,002永吉街道,003胜利街道,004新华街道,005启新街道,100夹皮沟镇,102二道甸子镇,103红石砬子镇,104八道河子镇,106常山镇,107金沙镇,200桦郊乡,202横道河子乡,205公吉乡\n220283:001北城街道,002南城街道,003环城街道,004吉舒街道,005滨河街道,100白旗镇,101朝阳镇,102开原镇,103上营镇,104水曲柳镇,105平安镇,106法特镇,107溪河镇,108小城镇,109金马镇,200七里乡,202莲花乡,203亮甲山乡,204天德乡,206新安乡\n220284:001东宁街道,002河南街道,003福安街道,004阜康街道,100烟筒山镇,101明城镇,102红旗岭镇,103牛心镇,104石嘴镇,105朝阳山镇,106富太镇,107呼兰镇,108松山镇,109黑石镇,110吉昌镇,111取柴河镇,112驿马镇,200宝山乡\n220302:001仁兴街道,002英雄街道,003站前街道,004北沟街道,005地直街道,100十家堡镇,101郭家店镇,102孟家岭镇,200平西乡\n220303:001平东街道,002北市场街道,003黄土坑街道,004七马路街道,005四马路街道,006解放街道,007北门街道,008平南街道,100山门镇,103石岭镇,110叶赫满族镇,200城东乡\n220322:001富强街道,002康平街道,003霍家店街道,100梨树镇,102榆树台镇,105小城子镇,106喇嘛甸镇,107蔡家镇,108刘家馆子镇,113万发镇,114东河镇,115沈洋镇,116林海镇,117小宽镇,118孤家子镇,202白山乡,204泉眼岭乡,205胜利乡,206四棵树乡,207双河乡,208金山乡\n220323:001永盛街道,002永宁街道,100伊通镇,101二道镇,102伊丹镇,103马鞍山镇,104景台镇,105靠山镇,106大孤山镇,107小孤山镇,108营城子镇,109西苇镇,110河源镇,111黄岭子镇,200新兴乡,201莫里青乡,203三道乡\n220382:001郑家屯街道,002辽东街道,003辽西街道,004辽南街道,005辽北街道,006红旗街道,100茂林镇,101双山镇,102卧虎镇,103服先镇,105王奔镇,106玻璃山镇,107兴隆镇,108东明镇,200那木斯蒙古族乡,201柳条乡,202新立乡,203永加乡\n220402:001南康街道,002北寿街道,003东吉街道,004西宁街道,005站前街道,006新兴街道,007福镇街道,008向阳街道,100寿山镇,200工农乡\n220403:001仙城街道,002太安街道,003东山街道,004安家街道,005先锋街道,006富国街道,100灯塔镇\n220421:001吉鹿街道,002祥鹿街道,003福鹿街道,100东丰镇,101大阳镇,102横道河镇,103那丹伯镇,104猴石镇,105杨木林镇,106小四平镇,107黄河镇,108拉拉河镇,109沙河镇,110南屯基镇,111大兴镇,201三合满族朝鲜族乡,207二龙山乡\n220422:001东顺街道,100白泉镇,101渭津镇,102安石镇,103辽河源镇,104泉太镇,105建安镇,106安恕镇,107平岗镇,111云顶镇,200凌云乡,201甲山乡,202足民乡,204金州乡\n220502:001东昌街道,002民主街道,003老站街道,004团结街道,005新站街道,006光明街道,007龙泉街道,008滨江街道,009陆港街道,100金厂镇,200环通乡,201江东乡\n220503:001桃园街道,002东通化街道,100鸭园镇,101铁厂镇,102五道江镇,200二道江乡\n220521:001茂山街道,002东安街道,100快大茂镇,103二密镇,104果松镇,105石湖镇,106大安镇,107光华镇,108兴林镇,109英额布镇,110三棵榆树镇,111西江镇,202富江乡,203四棚乡,205东来乡,207大泉源满族朝鲜族乡,208金斗朝鲜族满族乡\n220523:001东凤街道,002朝辉街道,003西凤街道,100朝阳镇,101辉南镇,102样子哨镇,103杉松岗镇,104石道河镇,105辉发城镇,106抚民镇,108金川镇,110团林镇,111庆阳镇,200楼街朝鲜族乡\n220524:001采胜街道,002中岗街道,003导航街道,100柳河镇,101三源浦朝鲜族镇,102五道沟镇,103驼腰岭镇,104孤山子镇,105圣水河子镇,106罗通山镇,107安口镇,108向阳镇,109红石镇,110凉水河子镇,111亨通镇,201柳南乡,202时家店乡,203姜家店朝鲜族乡\n220581:001新华街道,002和平街道,003光明街道,004解放街道,005福民街道,100山城镇,101红梅镇,102海龙镇,103新合镇,105曙光镇,106中和镇,107黑山头镇,108水道镇,109进化镇,110一座营镇,111康大营镇,112牛心顶镇,113湾龙镇,114杏岭镇,115兴华镇,116双兴镇,203李炉乡,207小杨满族朝鲜族乡,209吉乐乡\n220582:001团结街道,002黎明街道,003通胜街道,004城东街道,100青石镇,101榆林镇,102花甸镇,103头道镇,104清河镇,105台上镇,106财源镇,107大路镇,108太王镇,200麻线乡,201凉水朝鲜族乡\n220602:001新建街道,002通沟街道,003东兴街道,004红旗街道,005河口街道,006板石街道,007江北街道,008城南街道,101六道江镇,102红土崖镇,103三道沟镇,104七道江镇\n220605:001孙家堡子街道,002江源街道,003正岔街道,004城墙街道,102湾沟镇,103松树镇,104砟子镇,105石人镇,106大阳岔镇,107大石人镇\n220621:100抚松镇,101松江河镇,102泉阳镇,103露水河镇,104仙人桥镇,105万良镇,106新屯子镇,107东岗镇,108漫江镇,109北岗镇,110兴参镇,202兴隆乡,203抽水乡,205沿江乡\n220622:100靖宇镇,101三道湖镇,102龙泉镇,103那尔轰镇,104花园口镇,105景山镇,106赤松镇,203濛江乡\n220623:100长白镇,101八道沟镇,102十四道沟镇,103马鹿沟镇,104宝泉山镇,105新房子镇,106十二道沟镇,200金华乡\n220681:001建国街道,002新市街道,003兴隆街道,004大湖街道,005森工街道,006大栗子街道,101桦树镇,102六道沟镇,103苇沙河镇,104花山镇,105闹枝镇,106四道沟镇,200蚂蚁河乡\n220702:001团结街道,002文化街道,003民主街道,004临江街道,005新区街道,006前进街道,007和平街道,008工农街道,009沿江街道,010铁西街道,011繁荣街道,012建设街道,013石化街道,014伯都讷街道,015长宁街道,016镜湖街道,017滨江街道,100大洼镇,102善友镇,103毛都站镇,104哈达山镇,200新城乡,202伯都乡,204兴原乡\n220721:001阿穆尔街道,002萨日朗街道,003哈达街道,100前郭尔罗斯镇,102长山镇,103海勃日戈镇,104乌兰图嘎镇,105查干花镇,106王府站镇,107八郎镇,108哈拉毛都镇,109查干湖镇,200宝甸乡,201平凤乡,205达里巴乡,206吉拉吐乡,207白依拉嘎乡,208洪泉乡,209额如乡,210套浩太乡,211长龙乡,212乌兰塔拉乡,213东三家子乡,214浩特芒哈乡,215乌兰敖都乡\n220722:001长盛街道,002长治街道,003长久街道,100长岭镇,101太平川镇,102巨宝山镇,103太平山镇,104前七号镇,105新安镇,106三青山镇,107大兴镇,108北正镇,109流水镇,110永久镇,111利发盛镇,202集体乡,203光明乡,204三县堡乡,205海青乡,206前进乡,207东岭乡,209腰坨子乡,210八十八乡,213三团乡,214三十号乡\n220723:001荣业街道,002驰誉街道,003如松街道,100乾安镇,101大布苏镇,102水字镇,103让字镇,104所字镇,105安字镇,200余字乡,203道字乡,206严字乡,207赞字乡\n220781:001和兴街道,002育才街道,003联盟街道,004士英街道,005铁西街道,100三岔河镇,101长春岭镇,102五家站镇,103陶赖昭镇,104蔡家沟镇,105弓棚子镇,106三井子镇,107增盛镇,108新万发镇,109大林子镇,110新源镇,111得胜镇,200三骏满族蒙古族锡伯族乡,201永平乡,202新站乡,203更新乡,204肖家乡\n220802:001海明街道,002长庆街道,003瑞光街道,004明仁街道,005铁东街道,006城南街道,007新立街道,008幸福街道,009新华街道,010保平街道,011西郊街道,012官银号街道,100岭下镇,101平安镇,102青山镇,103林海镇,104洮河镇,105平台镇,106到保镇,201东风乡,202三合乡,204金祥乡,205东胜乡,206德顺蒙古族乡\n220821:001鹤城街道,002镇东街道,003赉北街道,100镇赉镇,101坦途镇,102东屏镇,103大屯镇,105沿江镇,106五棵树镇,107黑鱼泡镇,201哈吐气蒙古族乡,203莫莫格蒙古族乡,205建平乡,206嘎什根乡\n220822:001树满街道,002八区街道,003迎新街道,004永青街道,100开通镇,101瞻榆镇,102双岗镇,103兴隆山镇,104边昭镇,105鸿兴镇,107新华镇,108乌兰花镇,201新发乡,202新兴乡,204向海蒙古族乡,205包拉温都蒙古族乡,206团结乡,207十花道乡,208八面乡,209苏公坨乡\n220881:001团结街道,002富文街道,003光明街道,004兴隆街道,005永康街道,006通达街道,007向阳街道,008洮府街道,100瓦房镇,101万宝镇,102黑水镇,103那金镇,104安定镇,105福顺镇,200胡力吐蒙古族乡,201万宝乡,202聚宝乡,204东升乡,205野马乡,206永茂乡,208蛟流河乡,209大通乡,212二龙乡,214呼和车力蒙古族乡\n220882:001慧阳街道,002临江街道,003长虹街道,004锦华街道,005安北街道,100月亮泡镇,101安广镇,102丰收镇,103新平安镇,104两家子镇,105舍力镇,106大岗子镇,107叉干镇,108龙沼镇,109太山镇,200四棵树乡,201联合乡,203乐胜乡,204大赉乡,205红岗子乡,208烧锅镇乡,210海坨乡,211新艾里蒙古族乡\n222401:001进学街道,002北山街道,003新兴街道,004公园街道,005河南街道,006建工街道,100小营镇,101依兰镇,102三道湾镇,103朝阳川镇\n222402:001向上街道,002新华街道,003月宫街道,100月晴镇,101石岘镇,102长安镇,103凉水镇\n222403:001渤海街道,002胜利街道,003民主街道,004丹江街道,100大石头镇,101黄泥河镇,102官地镇,103沙河沿镇,104秋梨沟镇,105额穆镇,106贤儒镇,107大蒲柴河镇,108雁鸣湖镇,109江源镇,110江南镇,200大桥乡,201黑石乡,202青沟子乡,203翰章乡,204红石乡\n222404:001靖和街道,002新安街道,003河南街道,004近海街道,006海东街道,100春化镇,101敬信镇,102板石镇,103英安镇,200马川子乡,201杨泡满族乡,202三家子满族乡,203密江乡,204哈达门乡\n222405:001安民街道,002龙门街道,005梨园街道,100开山屯镇,102老头沟镇,103三合镇,104东盛涌镇,105智新镇,200德新乡,201白金乡\n222406:001民惠街道,002光明街道,003文化街道,100八家子镇,101福洞镇,102头道镇,103西城镇,104南坪镇,105东城镇,106崇善镇,108龙城镇\n222424:001大川街道,002新民街道,003长荣街道,101大兴沟镇,102天桥岭镇,103罗子沟镇,104百草沟镇,105春阳镇,106复兴镇,107东光镇,109汪清镇,202鸡冠乡\n222426:001九龙街道,002瓮声街道,003长兴街道,100明月镇,101松江镇,102二道白河镇,103两江镇,104石门镇,105万宝镇,106亮兵镇,201新合乡,202永庆乡\n230102:001兆麟街道,002新阳路街道,003抚顺街道,004共乐街道,005新华街道,006城乡路街道,007工农街道,008尚志街道,009斯大林街道,010通江街道,011经纬街道,012工程街道,013安静街道,014安和街道,015正阳河街道,016建国街道,017康安街道,018爱建街道,019群力街道,101太平镇,102新发镇,103新农镇,104榆树镇\n230103:001花园街道,002奋斗路街道,003革新街道,004文化街道,005大成街道,006芦家街道,007荣市街道,009燎原街道,010松花江街道,011曲线街道,012通达街道,013七政街道,015和兴路街道,016哈西街道,017保健路街道,018先锋路街道,019新春街道,020跃进街道,101王岗镇,201红旗满族乡\n230104:001靖宇街道,002太古街道,003东莱街道,004滨江街道,005仁里街道,007崇俭街道,008振江街道,009东原街道,010大兴街道,011胜利街道,012南马路街道,021民强街道,022大有坊街道,023南直路街道,024化工街道,025火车头街道,026新一街道,027三棵树大街街道,028水泥路街道,029太平大街街道,030黎华街道,031新乐街道,033南市街道,111团结镇,112永源镇,113巨源镇,114民主镇\n230108:001兴建街道,002保国街道,003联盟街道,004友协街道,005新疆街道,006新伟街道,007平新街道,008平盛街道,009建安街道,101平房镇\n230109:002太阳岛街道,003船口街道,004松祥街道,005松安街道,006松北街道,007松浦街道,101对青山镇,102乐业镇,104万宝镇\n230110:001香坊大街街道,002安埠街道,003通天街道,004新香坊街道,005铁东街道,006新成街道,007红旗街道,008六顺街道,009建筑街道,010哈平路街道,011安乐街道,012健康路街道,013大庆路街道,014进乡街道,015通乡街道,016和平路街道,017民生路街道,018文政街道,019王兆街道,020黎明街道,101成高子镇,102朝阳镇,103幸福镇,104向阳镇\n230111:001呼兰街道,002兰河街道,003腰堡街道,004利民街道,005康金街道,006双井街道,007建设路街道,008学院路街道,009长岭街道,010沈家街道,011南京路街道,012裕民街道,013裕田街道,014裕强街道,015萧乡街道,016公园路街道,017利业街道,105二八镇,106石人镇,107白奎镇,109方台镇,110莲花镇,111大用镇,201杨林乡,203许堡乡,205孟家乡\n230112:001金城街道,002金都街道,003通城街道,004河东街道,005阿什河街道,006玉泉街道,007新利街道,008舍利街道,009双丰街道,010小岭街道,011亚沟街道,012交界街道,013蜚克图街道,014杨树街道,015料甸街道,107平山镇,108松峰山镇,109红星镇,110金龙山镇\n230113:001五家街道,002新兴街道,003兰棱街道,004周家街道,005公正街道,006承旭街道,007承恩街道,008永治街道,009永和街道,010幸福街道,104韩甸镇,105单城镇,106东官镇,107农丰镇,108杏山镇,110西官镇,112联兴镇,113永胜镇,114胜丰镇,201金城乡,202青岭满族乡,206临江乡,207水泉乡,208乐群满族乡,209万隆乡,210希勤满族乡,211同心满族乡\n230123:100依兰镇,101达连河镇,102江湾镇,103三道岗镇,104道台桥镇,105宏克力镇,205团山子乡,206愚公乡,210迎兰朝鲜族乡\n230124:100方正镇,101会发镇,102大罗密镇,103得莫利镇,104高楞镇,200天门乡,201松南乡,202德善乡,204宝兴乡\n230125:100宾州镇,101居仁镇,102宾西镇,103糖坊镇,104宾安镇,105新甸镇,106胜利镇,107宁远镇,109摆渡镇,110平坊镇,111满井镇,112常安镇,201永和乡,203鸟河乡,204民和乡,205经建乡,210三宝乡\n230126:100巴彦镇,101兴隆镇,102西集镇,103洼兴镇,104龙泉镇,105巴彦港镇,106龙庙镇,107万发镇,108天增镇,110黑山镇,200松花江乡,202富江乡,204华山乡,205丰乐乡,209德祥乡,210红光乡,212山后乡,214镇东乡\n230127:100木兰镇,101东兴镇,102大贵镇,103利东镇,104柳河镇,105新民镇,200建国乡,203吉兴乡\n230128:100通河镇,101乌鸦泡镇,102清河镇,103浓河镇,104凤山镇,105祥顺镇,106富林镇,107三站镇\n230129:100延寿镇,101六团镇,102中和镇,103加信镇,104延河镇,105玉河镇,204安山乡,205寿山乡,209青川乡\n230183:100尚志镇,101一面坡镇,102苇河镇,103亚布力镇,104帽儿山镇,105亮河镇,106庆阳镇,107石头河子镇,108元宝镇,109黑龙宫镇,202长寿乡,204乌吉密乡,206鱼池朝鲜族乡,207珍珠山乡,208老街基乡,209马延乡,211河东朝鲜族乡\n230184:100五常镇,101拉林镇,102山河镇,103小山子镇,104安家镇,105牛家镇,106杜家镇,107背荫河镇,108冲河镇,109沙河子镇,110向阳镇,111龙凤山镇,200兴盛乡,201志广乡,202卫国乡,203常堡乡,206民意乡,209红旗满族乡,210八家子乡,211民乐朝鲜族乡,212营城子满族乡,214长山乡,215兴隆乡,216二河乡\n230202:001五龙街道,002湖滨街道,004正阳街道,005彩虹街道,007江安街道,008南航街道,009大民街道\n230203:003中华街道,004西大桥街道,005卜奎街道,006建设街道,007文化街道,008溪畔街道,009北华街道\n230204:001站前街道,002南浦街道,003通东街道,004光荣街道,005龙华街道,006北局宅街道,008东湖街道,009种畜场街道,100扎龙镇\n230205:001新兴街道,002新建街道,005林机街道,006道北街道,100水师营镇,101榆树屯镇\n230206:001红岸街道,003沿江街道,004电力街道,005幸福街道,006红宝石街道,007北兴街道,008铁北街道,009和平街道,200长青乡,202杜尔门沁达斡尔族乡\n230207:001东安街道,002富强街道,003跃进街道,004繁荣街道\n230208:001梅里斯街道,101雅尔塞镇,102卧牛吐镇,103达呼店镇,104共和镇,105梅里斯镇,200莽格吐达斡尔族乡\n230221:100龙江镇,101景星镇,102龙兴镇,103山泉镇,104七棵树镇,105杏山镇,106白山镇,107头站镇,201黑岗乡,202广厚乡,203华民乡,204哈拉海乡,215鲁河乡,217济沁河乡\n230223:100依安镇,101依龙镇,102双阳镇,103三兴镇,104中心镇,105新兴镇,200富饶乡,201解放乡,202阳春乡,203新发乡,204太东乡,205上游乡,206红星乡,207先锋乡,208新屯乡\n230224:100泰来镇,101平洋镇,103江桥镇,104塔子城镇,105大兴镇,106和平镇,107克利镇,108汤池镇,200胜利蒙古族乡,209宁姜蒙古族乡\n230225:100甘南镇,101兴十四镇,102平阳镇,103东阳镇,104巨宝镇,201长山乡,202中兴乡,203兴隆乡,204宝山乡,206查哈阳乡\n230227:100富裕镇,101富路镇,102富海镇,103二道湾镇,104龙安桥镇,106塔哈镇,200繁荣乡,201绍文乡,202忠厚乡,203友谊达斡尔族满族柯尔克孜族乡\n230229:100克山镇,101北兴镇,102西城镇,103古城镇,104北联镇,105西河镇,106双河镇,200河南乡,203河北乡,204古北乡,205西联乡,206发展乡,207西建乡,208向华乡,210曙光乡\n230230:100克东镇,101宝泉镇,102乾丰镇,103玉岗镇,104蒲峪路镇,202润津乡,204昌盛乡\n230231:100拜泉镇,101三道镇,102兴农镇,103长春镇,104龙泉镇,105国富镇,106富强镇,200新生乡,201兴国乡,203上升乡,204兴华乡,206大众乡,209丰产乡,210永勤乡,212爱农乡,214时中乡\n230281:001雨亭街道,002通江街道,101拉哈镇,102二克浅镇,103学田镇,104龙河镇,105讷南镇,106六合镇,107长发镇,108通南镇,109同义镇,110九井镇,111老莱镇,201孔国乡,207和盛乡,208同心乡,210兴旺鄂温克族乡\n230302:001向阳街道,002南山街道,003立新街道,004东风街道,005红军路街道,006西鸡西街道,007西山街道,200红星乡,201西郊乡\n230303:001桦木林街道,002大恒山街道,003小恒山街道,004二道河子街道,005张新街道,006奋斗街道,007柳毛街道,200红旗乡,201柳毛乡\n230304:001东兴街道,002矿里街道,003洗煤街道,004大通沟街道,200滴道河乡,201兰岭乡\n230305:001街里街道,002穆棱街道,003平岗街道,004碱场街道,005石磷街道,101梨树镇\n230306:001城子河街道,002正阳街道,003东海街道,004城西街道,005杏花街道,200长青乡,201永丰朝鲜族乡\n230307:001麻山街道,101麻山镇\n230321:100鸡东镇,101平阳镇,102向阳镇,103哈达镇,104永安镇,105永和镇,106东海镇,107兴农镇,200鸡林朝鲜族乡,205明德朝鲜族乡,206下亮子乡\n230381:100虎林镇,101东方红镇,102迎春镇,103虎头镇,104杨岗镇,106宝东镇,107东诚镇,203新乐乡,204伟光乡,206珍宝岛乡,207阿北乡\n230382:100密山镇,101连珠山镇,102当壁镇,103知一镇,104黑台镇,105兴凯镇,106裴德镇,107白鱼湾镇,200柳毛乡,201杨木乡,202兴凯湖乡,203承紫河乡,206二人班乡,208太平乡,210和平朝鲜族乡,212富源乡\n230402:001光明街道,002红军街道,003胜利街道,004南翼街道,005北山街道\n230403:001育才路街道,002团结路街道,003湖滨街道,004解放路街道,005新南街道,006红旗路街道\n230404:001铁西街道,002铁东街道,003六号街道,004大陆街道,005富力街道,006麓林山街道\n230405:001兴安路街道,002兴建路街道,003河东路街道,004峻德路街道,005兴长路街道,006光宇街道,100红旗镇\n230406:001东山街道,002三街街道,003工人村街道,004新一街道,005鹤兴街道,100新华镇,201蔬园乡,202东方红乡\n230407:001沟南街道,002沟北街道,003岭南街道,004岭北街道\n230421:100凤翔镇,101鹤北镇,102名山镇,103团结镇,104肇兴镇,105云山镇,200东明朝鲜族乡,203太平沟乡\n230422:100绥滨镇,101绥东镇,102忠仁镇,200连生乡,201北岗乡,202富强乡,203北山乡,204福兴满族乡,205新富乡\n230502:001二马路街道,002八马路街道,003中心站街道,004富安街道,006长安街道,007铁西街道,008学府街道,200安邦乡\n230503:001中山街道,002北山街道,003南山街道,004东山街道,005中心街道,006西山街道,200长胜乡\n230505:001振兴中路街道,002振兴东路街道,004集贤街道,005东荣街道,101太保镇\n230506:001红旗街道,002跃进街道,003东保卫街道,004七星街道,005双阳街道,006新安街道,008农场街道,101七星镇\n230521:100福利镇,101集贤镇,102升昌镇,103丰乐镇,104太平镇,201腰屯乡,202兴安乡,204永安乡\n230522:100友谊镇,101兴隆镇,102龙山镇,103凤岗镇,200兴盛乡,201东建乡,202庆丰乡,203建设乡,204友邻乡,205新镇乡,206成富朝鲜族满族乡\n230523:100宝清镇,101七星泡镇,102青原镇,103夹信子镇,104龙头镇,105小城子镇,106朝阳镇,203万金山乡,204尖山子乡,209七星河乡\n230524:100饶河镇,101小佳河镇,102西丰镇,103五林洞镇,200西林子乡,201四排赫哲族乡,203大佳河乡,204山里乡,207大通河乡\n230602:013萨尔图街道,014会战街道,015友谊街道,016东安街道,017东风街道,018铁人街道,019火炬街道,020拥军街道,021万宝街道,022格林街道,023绿园街道\n230603:011兴化街道,012卧里屯街道,013东光街道,014龙凤街道,015三永街道,016龙政街道,017湿地街道,018光明街道,019黎明街道,100龙凤镇\n230604:010庆新街道,011北湖街道,012奋斗街道,013龙岗街道,014旭园街道,015西宾街道,016怡园街道,017东湖街道,018乘风街道,019创业城街道,020银浪街道,101喇嘛甸镇\n230605:008杏南街道,009创业街道,010红岗街道,011八百垧街道,012银河街道,013解放街道,100杏树岗镇\n230606:007和平街道,008庆葡街道,009新华街道,010高平街道,011林源街道,012和苑街道,013同福街道,100大同镇,101高台子镇,102太阳升镇,103林源镇,200祝三乡,203老山头乡,205八井子乡,206双榆树乡\n230621:100肇州镇,101永乐镇,102丰乐镇,103朝阳沟镇,104兴城镇,105二井镇,202双发乡,203托古乡,205朝阳乡,206永胜乡,208榆树乡,211新福乡\n230622:100肇源镇,101三站镇,102二站镇,103茂兴镇,104古龙镇,105新站镇,106头台镇,107古恰镇,200福兴乡,201薄荷台乡,203和平乡,207超等蒙古族乡,208民意乡,210义顺蒙古族乡,211浩德蒙古族乡,212大兴乡\n230623:100林甸镇,101红旗镇,102花园镇,103四季青镇,104鹤鸣湖镇,200东兴乡,202宏伟乡,206四合乡\n230624:100杜尔伯特镇,101胡吉吐莫镇,102烟筒屯镇,103他拉哈镇,104连环湖镇,200一心乡,201克尔台乡,203敖林西伯乡,204巴彦查干乡,205腰新乡,206江湾乡\n230717:001朝阳街道,002前进街道,003红升街道,004旭日街道,005新欣街道,006南郡街道,100东升镇,101美溪镇\n230718:100乌马河镇,101翠峦镇\n230719:003友好街道,100上甘岭镇,101双子河镇,102铁林镇\n230722:100朝阳镇,101乌云镇,102乌拉嘎镇,103保兴镇,200常胜乡,201向阳乡,202沪嘉乡,203红光乡,205青山乡\n230723:100乌伊岭镇,101汤旺河镇\n230724:100新青镇,101红星镇,102五营镇\n230725:100带岭镇,101朗乡镇\n230726:100南岔镇,101晨明镇,102浩良河镇,103梧桐镇\n230751:100西林镇,101金山屯镇\n230781:100铁力镇,101双丰镇,102桃山镇,105神树镇,106日月峡镇,200年丰朝鲜族乡,201工农乡,202王杨乡\n230803:007西林街道,008建设街道,009长安街道,010学府街道,011桥南街道\n230804:007永安街道,008港湾街道,009和平街道,010山水街道\n230805:007晓云街道,008佳东街道,009建国街道,010佳南街道,101建国镇,200松江乡\n230811:008云环街道,009英俊街道,010红旗街道,011友谊街道,101大来镇,102敖其镇,103望江镇,104长发镇,105莲江口镇,106西格木镇,107沿江镇,108四丰镇,200长青乡,208平安乡,211群胜乡\n230822:103驼腰子镇,104石头河子镇,106桦南镇,107土龙山镇,108孟家岗镇,109闫家镇,110柳毛河镇,205金沙乡,213梨树乡,214明义乡,215大八浪乡,216五道岗乡\n230826:101横头山镇,103苏家店镇,104悦来镇,105新城镇,108四马架镇,201东河乡,202梨丰乡,205创业乡,207星火朝鲜族乡\n230828:101香兰镇,102鹤立镇,103竹帘镇,104汤原镇,201汤旺朝鲜族乡,203胜利乡,208吉祥乡,209振兴乡,210太平川乡,211永发乡\n230881:001繁荣街道,002兴华街道,100同江镇,101乐业镇,102三村镇,103临江镇,104向阳镇,105青河镇,204街津口赫哲族乡,205八岔赫哲族乡,206金川乡,207银川乡\n230882:002城东街道,003城西街道,101富锦镇,103长安镇,106砚山镇,107头林镇,108兴隆岗镇,109宏胜镇,110向阳川镇,111二龙山镇,113锦山镇,114大榆树镇,119上街基镇\n230883:100抚远镇,101寒葱沟镇,102浓桥镇,103乌苏镇,104黑瞎子岛镇,105通江镇,106海青镇,201浓江乡,203别拉洪乡,204鸭南乡\n230902:011北山街道,012欣源街道,013兴安街道,014兴富街道,015兴和街道,016兴盛街道,017兴华街道,018金沙街道,100红旗镇,200长兴乡\n230903:008桃南街道,009桃北街道,010桃山街道,011桃东街道,012桃西街道,013桃源街道,100万宝河镇\n230904:006东胜街道,007东风街道,008通达街道,009湖东街道,010富强街道,011龙湖街道,100茄子河镇,101宏伟镇,102兴北镇,200铁山乡,201中心河乡\n230921:100勃利镇,101小五站镇,102大四站镇,103双河镇,104倭肯镇,200青山乡,202永恒乡,203抢垦乡,204杏树朝鲜族乡,205吉兴朝鲜族满族乡\n231002:001新安街道,002长安街道,003七星街道,004五星街道,005东兴街道,006振兴街道,100兴隆镇\n231003:001阳明街道,002前进街道,003新兴街道,004桦橡街道,100铁岭镇,101桦林镇,102磨刀石镇,103五林镇\n231004:001向阳街道,002黄花街道,003铁北街道,004新华街道,005大庆街道,006兴平街道,007北山街道,100三道关镇\n231005:001先锋街道,002火炬街道,003立新街道,004牡丹街道,005江滨街道,006沿江街道,007水泥街道,100温春镇,200海南朝鲜族乡\n231025:100林口镇,101古城镇,102刁翎镇,104朱家镇,105柳树镇,106三道通镇,107龙爪镇,108莲花镇,110青山镇,111建堂镇,112奎山镇\n231081:100绥芬河镇,101阜宁镇\n231083:100海林镇,101长汀镇,102横道河子镇,103山市镇,104柴河镇,105二道河子镇,106新安镇,107三道河子镇\n231084:100宁安镇,101东京城镇,102渤海镇,103石岩镇,104沙兰镇,105海浪镇,106兰岗镇,107镜泊镇,202江南朝鲜族满族乡,206卧龙朝鲜族乡,208马河乡,211三陵乡\n231085:100八面通镇,101穆棱镇,102下城子镇,103马桥河镇,104兴源镇,105河西镇,200福禄朝鲜族满族乡,202共和乡\n231086:100东宁镇,101三岔口镇,102大肚川镇,103老黑山镇,104道河镇,105绥阳镇\n231102:001花园街道,002兴安街道,003海兰街道,004西兴街道,101西岗子镇,102瑷珲镇,103罕达汽镇,104上马厂镇,200幸福乡,201四嘉子满族乡,202坤河达斡尔族满族乡,204张地营子乡,205西峰山乡,206新生鄂伦春族乡,207二站乡\n231123:101逊河镇,102奇克镇,103克林镇,201干岔子乡,202松树沟乡,203车陆乡,204新鄂鄂伦春族乡,205新兴鄂伦春族乡,207宝山乡\n231124:100孙吴镇,101辰清镇,201西兴乡,202沿江满族达斡尔族乡,203腰屯乡,204卧牛河乡,205群山乡,206奋斗乡,207红旗乡,208正阳山乡,210清溪乡\n231181:001兆麟街道,002和平街道,003北岗街道,004庆华街道,005铁西街道,006铁南街道,101通北镇,102赵光镇,103海星镇,104石泉镇,105二井镇,200城郊乡,201东胜乡,203杨家乡,207主星朝鲜族乡\n231182:001青山街道,101龙镇,102和平镇,103五大连池镇,104双泉镇,105新发镇,106团结镇,107兴隆镇,108朝阳山镇,203建设乡,205太平乡,208兴安乡\n231183:100嫩江镇,101伊拉哈镇,102双山镇,103多宝山镇,104海江镇,105前进镇,106长福镇,107科洛镇,108霍龙门镇,202临江乡,206联兴乡,207白云乡,208塔溪乡,211长江乡\n231202:001紫来街道,002爱路街道,003大有街道,004吉泰街道,005东兴街道,006北林街道,007先锋街道,008春雷街道,009东城街道,010康庄街道,011朝旭街道,012北辰街道,101宝山镇,102绥胜镇,103西长发镇,104永安镇,105太平川镇,106秦家镇,107双河镇,108三河镇,109四方台镇,110津河镇,111张维镇,113东津镇,114东富镇,115兴福镇,116三井镇,201红旗满族乡,202连岗乡,203新华乡,212五营乡,213兴和朝鲜族乡\n231221:100望奎镇,101通江镇,102卫星镇,103海丰镇,104莲花镇,105惠七镇,106先锋镇,107火箭镇,108东郊镇,109灯塔镇,202灵山满族乡,203后三乡,209东升乡,210恭六乡,211厢白满族乡\n231222:100兰西镇,101榆林镇,102临江镇,103平山镇,104远大镇,105红光镇,106康荣镇,107燎原镇,108奋斗镇,202北安乡,203长江乡,204兰河乡,205红星乡,207长岗乡,210星火乡\n231223:100青冈镇,101中和镇,102祯祥镇,103兴华镇,104永丰镇,105芦河镇,106柞岗镇,107民政镇,108劳动镇,109迎春镇,110德胜镇,111昌盛镇,202建设乡,203新村乡,212连丰乡\n231224:101民乐镇,102大罗镇,103平安镇,104勤劳镇,105久胜镇,106庆安镇,107同乐镇,108柳河镇,201建民乡,202巨宝山乡,206丰收乡,208发展乡,210致富乡,211欢胜乡\n231225:100明水镇,101兴仁镇,102永兴镇,103崇德镇,104通达镇,105双兴镇,203永久乡,204树人乡,205光荣乡,206繁荣乡,207通泉乡,208育林乡\n231226:100绥棱镇,101上集镇,102四海店镇,103双岔河镇,104阁山镇,105长山镇,200靠山乡,201后头乡,205克音河乡,206绥中乡,207泥尔河乡\n231281:100安达镇,101任民镇,102吉星岗镇,103万宝山镇,104昌德镇,105升平镇,106羊草镇,107老虎岗镇,108中本镇,109太平庄镇,110卧里屯镇,111古大湖镇,112火石山镇,209先源乡\n231282:100肇东镇,101昌五镇,102宋站镇,103五站镇,104尚家镇,105姜家镇,106里木店镇,107四站镇,108涝洲镇,109五里明镇,110西八里镇,111海城镇,201太平乡,204向阳乡,205洪河乡,206跃进乡,210黎明乡,212德昌乡,213宣化乡,214安民乡,215明久乡\n231283:100海伦镇,101海北镇,102伦河镇,103共合镇,104海兴镇,105祥富镇,106东风镇,107百祥镇,108向荣镇,109长发镇,110永富镇,111前进镇,112联发镇,113共荣镇,114东林镇,115永和镇,208海南乡,210乐业乡,211福民乡,212丰山乡,218爱民乡,220扎音河乡,221双录乡\n232701:100西林吉镇,101图强镇,102阿木尔镇,103兴安镇,104北极镇,105古莲镇\n232721:100呼玛镇,101韩家园镇,200三卡乡,201金山乡,202兴华乡,203鸥浦乡,204白银纳鄂伦春族乡,205北疆乡\n232722:100塔河镇,101瓦拉干镇,102盘古镇,103古驿镇,104开库康镇,200十八站鄂伦春族乡,201依西肯乡\n310101:002南京东路街道,013外滩街道,015半淞园路街道,017小东门街道,018豫园街道,019老西门街道,020五里桥街道,021打浦桥街道,022淮海中路街道,023瑞金二路街道\n310104:003天平路街道,004湖南路街道,007斜土路街道,008枫林路街道,010长桥街道,011田林街道,012虹梅路街道,013康健新村街道,014徐家汇街道,015凌云路街道,016龙华街道,017漕河泾街道,103华泾镇\n310105:001华阳路街道,002江苏路街道,004新华路街道,005周家桥街道,006天山路街道,008仙霞新村街道,009虹桥街道,010程家桥街道,011北新泾街道,102新泾镇\n310106:006江宁路街道,011石门二路街道,012南京西路街道,013静安寺街道,014曹家渡街道,015天目西路街道,016北站街道,017宝山路街道,018共和新路街道,019大宁路街道,020彭浦新村街道,021临汾路街道,022芷江西路街道,100彭浦镇\n310107:005曹杨新村街道,014长风新村街道,015长寿路街道,016甘泉路街道,017石泉路街道,020宜川路街道,021真如镇街道,022万里街道,102长征镇,103桃浦镇\n310109:009欧阳路街道,010曲阳路街道,011广中路街道,014嘉兴路街道,016凉城新村街道,017四川北路街道,018北外滩街道,019江湾镇街道\n310110:001定海路街道,006平凉路街道,008江浦路街道,009四平路街道,012控江路街道,013长白新村街道,015延吉新村街道,016殷行街道,018大桥街道,019五角场街道,020新江湾城街道,021长海路街道\n310112:001江川路街道,006古美路街道,008新虹街道,009浦锦街道,101莘庄镇,102七宝镇,103颛桥镇,106华漕镇,107虹桥镇,108梅陇镇,110吴泾镇,112马桥镇,114浦江镇\n310113:003友谊路街道,007吴淞街道,008张庙街道,101罗店镇,102大场镇,103杨行镇,104月浦镇,106罗泾镇,109顾村镇,111高境镇,112庙行镇,113淞南镇\n310114:001新成路街道,002真新街道,004嘉定镇街道,102南翔镇,103安亭镇,106马陆镇,109徐行镇,111华亭镇,114外冈镇,118江桥镇\n310115:004潍坊新村街道,005陆家嘴街道,007周家渡街道,008塘桥街道,009上钢新村街道,010南码头路街道,011沪东新村街道,012金杨新村街道,013洋泾街道,014浦兴路街道,015东明路街道,016花木街道,103川沙新镇,104高桥镇,105北蔡镇,110合庆镇,114唐镇,117曹路镇,120金桥镇,121高行镇,123高东镇,125张江镇,130三林镇,131惠南镇,132周浦镇,133新场镇,134大团镇,136康桥镇,137航头镇,139祝桥镇,140泥城镇,141宣桥镇,142书院镇,143万祥镇,144老港镇,145南汇新城镇\n310116:001石化街道,101朱泾镇,102枫泾镇,103张堰镇,104亭林镇,105吕巷镇,107廊下镇,109金山卫镇,112漕泾镇,113山阳镇\n310117:001岳阳街道,002永丰街道,003方松街道,004中山街道,005广富林街道,006九里亭街道,102泗泾镇,103佘山镇,104车墩镇,105新桥镇,106洞泾镇,107九亭镇,109泖港镇,116石湖荡镇,117新浜镇,120叶榭镇,121小昆山镇\n310118:001夏阳街道,002盈浦街道,003香花桥街道,102朱家角镇,103练塘镇,104金泽镇,105赵巷镇,106徐泾镇,107华新镇,109重固镇,110白鹤镇\n310120:001西渡街道,002奉浦街道,003金海街道,004头桥街道,101南桥镇,102奉城镇,104庄行镇,106金汇镇,111青村镇,118柘林镇,123海湾镇,124四团镇\n310151:100城桥镇,101堡镇,102新河镇,103庙镇,104竖新镇,105向化镇,106三星镇,107港沿镇,108中兴镇,109陈家镇,110绿华镇,111港西镇,112建设镇,113新海镇,114东平镇,115长兴镇,200新村乡,201横沙乡\n320102:002梅园新村街道,003新街口街道,005玄武门街道,007锁金村街道,008红山街道,009孝陵卫街道,010玄武湖街道\n320104:001秦虹街道,002夫子庙街道,004双塘街道,006中华门街道,007红花街道,008洪武路街道,009五老村街道,010大光路街道,011瑞金路街道,012月牙湖街道,013光华路街道,014朝天宫街道\n320105:006兴隆街道,007南苑街道,008双闸街道,009沙洲街道,010江心洲街道,011莫愁湖街道\n320106:001宁海路街道,002华侨路街道,003湖南路街道,004中央门街道,005挹江门街道,006江东街道,007凤凰街道,008下关街道,009热河南路街道,010幕府山街道,011建宁路街道,012宝塔桥街道,013小市街道\n320111:001泰山街道,002顶山街道,003沿江街道,004江浦街道,005桥林街道,006汤泉街道,007盘城街道,008星甸街道,009永宁街道\n320113:001尧化街道,002马群街道,003迈皋桥街道,004燕子矶街道,005仙林街道,007龙潭街道,008栖霞街道,009八卦洲街道,010西岗街道\n320114:002赛虹桥街道,003雨花街道,004西善桥街道,005板桥街道,006铁心桥街道,008梅山街道,009古雄街道\n320115:001东山街道,004禄口街道,005淳化街道,006麒麟街道,007横溪街道,008江宁街道,009谷里街道,010汤山街道,011秣陵街道,012湖熟街道\n320116:001龙池街道,002雄州街道,003横梁街道,004金牛湖街道,005程桥街道,006马鞍街道,007龙袍街道,008冶山街道,010大厂街道,011葛塘街道,012长芦街道,110竹镇镇\n320117:001永阳街道,002柘塘街道,003东屏街道,004石湫街道,005洪蓝街道,101白马镇,106晶桥镇,107和凤镇\n320118:001淳溪街道,002古柏街道,003漆桥街道,004固城街道,005东坝街道,006桠溪街道,101阳江镇,102砖墙镇\n320205:001东亭街道,002安镇街道,003东北塘街道,004云林街道,005厚桥街道,102羊尖镇,104鹅湖镇,106锡北镇,107东港镇\n320206:001堰桥街道,002长安街道,003钱桥街道,004前洲街道,005玉祁街道,103洛社镇,105阳山镇\n320211:001河埒街道,002荣巷街道,003蠡湖街道,004蠡园街道,006华庄街道,007太湖街道,008雪浪街道,009马山街道,104胡埭镇\n320213:001崇安寺街道,015山北街道,018清名桥街道,019惠山街道,020北大街街道,021广益街道,022扬名街道,023黄巷街道,024瞻江街道\n320214:001新安街道,002旺庄街道,003硕放街道,004江溪街道,005梅村街道,006鸿山街道\n320281:001澄江街道,004南闸街道,005云亭街道,006城东街道,008夏港街道,009申港街道,010利港街道,101璜土镇,106月城镇,107青阳镇,108徐霞客镇,113华士镇,114周庄镇,115新桥镇,116长泾镇,117顾山镇,119祝塘镇\n320282:001新庄街道,002宜城街道,003屺亭街道,005新街街道,006芳桥街道,101张渚镇,102西渚镇,103太华镇,105徐舍镇,108官林镇,109杨巷镇,111新建镇,114和桥镇,115高塍镇,118万石镇,119周铁镇,123丁蜀镇,125湖父镇\n320302:001丰财街道,002环城街道,003黄楼街道,004牌楼街道,008琵琶街道,011铜沛街道,012九里街道,013金山桥街道,014东环街道,015拾屯街道\n320303:001彭城街道,005子房街道,007黄山街道,008骆驼山街道,010大郭庄街道,011翠屏山街道,012潘塘街道,013大龙湖街道,014汉风街道\n320305:003大泉街道,004老矿街道,005大吴街道,006潘安湖街道,007大庙街道,008大黄山街道,009茱萸山街道,010金龙湖街道,102青山泉镇,104紫庄镇,105塔山镇,106汴塘镇,107江庄镇\n320311:001王陵街道,003永安街道,004湖滨街道,005段庄街道,006翟山街道,007奎山街道,008和平街道,011泰山街道,012金山街道,014七里沟街道,015火花街道,016苏山街道,017庞庄街道,018桃园街道\n320312:002利国街道,003张集街道,004垞城街道,005电厂街道,006张双楼街道,007三河尖街道,009铜山街道,010三堡街道,011新区街道,012沿湖街道,102何桥镇,103黄集镇,104马坡镇,105郑集镇,106柳新镇,107刘集镇,108大彭镇,109汉王镇,111棠张镇,112张集镇,113房村镇,114伊庄镇,115单集镇,117徐庄镇,118大许镇,119茅村镇,120柳泉镇,121利国镇\n320321:001中阳里街道,002凤城街道,003孙楼街道,102首羡镇,103顺河镇,104常店镇,105欢口镇,106师寨镇,107华山镇,108梁寨镇,109范楼镇,111宋楼镇,112大沙河镇,113王沟镇,114赵庄镇\n320322:001沛城街道,002大屯街道,003汉兴街道,004汉源街道,102龙固镇,103杨屯镇,105胡寨镇,106魏庙镇,107五段镇,108张庄镇,109张寨镇,110敬安镇,111河口镇,112栖山镇,113鹿楼镇,114朱寨镇,115安国镇\n320324:001睢城街道,002睢河街道,003金城街道,102王集镇,103双沟镇,104岚山镇,105李集镇,106桃园镇,107官山镇,108高作镇,109沙集镇,110凌城镇,111邱集镇,112古邳镇,113姚集镇,114魏集镇,115梁集镇,116庆安镇\n320381:001新安街道,002北沟街道,003唐店街道,004墨河街道,005钟吾街道,102草桥镇,103港头镇,104合沟镇,105窑湾镇,106棋盘镇,107马陵山镇,108邵店镇,109高流镇,110阿湖镇,112时集镇,113瓦窑镇,114双塘镇,116新店镇\n320382:001运河街道,002炮车街道,003戴圩街道,004东湖街道,102邳城镇,103官湖镇,104四户镇,105宿羊山镇,106八义集镇,107土山镇,108碾庄镇,109港上镇,110邹庄镇,111占城镇,112新河镇,113八路镇,115铁富镇,116岔河镇,118陈楼镇,119邢楼镇,120戴庄镇,121车辐山镇,122燕子埠镇,123赵墩镇,124议堂镇\n320402:001天宁街道,006兰陵街道,007茶山街道,008雕庄街道,009红梅街道,010青龙街道,100郑陆镇\n320404:001五星街道,002永红街道,003北港街道,004西林街道,005南大街街道,006荷花池街道,010新闸街道,100邹区镇\n320411:003龙虎塘街道,004新桥街道,005春江街道,006魏村街道,007三井街道,102孟河镇,104薛家镇,105罗溪镇,106西夏墅镇,107奔牛镇\n320412:001南夏墅街道,002西湖街道,003丁堰街道,004戚墅堰街道,005潞城街道,100湖塘镇,102牛塘镇,103洛阳镇,104遥观镇,105横林镇,106横山桥镇,110雪堰镇,113前黄镇,114礼嘉镇,119嘉泽镇,120湟里镇\n320413:001西城街道,002尧塘街道,003东城街道,100金城镇,101儒林镇,102直溪镇,103朱林镇,104薛埠镇,105指前镇\n320481:001昆仑街道,002溧城街道,003古县街道,101埭头镇,102上黄镇,103戴埠镇,106天目湖镇,107别桥镇,109上兴镇,111竹箦镇,114南渡镇,116社渚镇\n320505:002狮山街道,003横塘街道,004枫桥街道,005东渚街道,006斜塘街道,007娄葑街道,102浒墅关镇,105通安镇\n320506:003长桥街道,004郭巷街道,005横泾街道,006越溪街道,007城南街道,008香山街道,009唯亭街道,010胜浦街道,011太湖街道,012金鸡湖街道,101甪直镇,104光福镇,108木渎镇,109胥口镇,111临湖镇,113东山镇,114金庭镇\n320507:001元和街道,002黄桥街道,004北桥街道,007太平街道,008北河泾街道,009漕湖街道,010澄阳街道,100望亭镇,103黄埭镇,107渭塘镇,111阳澄湖镇\n320508:002沧浪街道,003吴门桥街道,005双塔街道,008平江街道,009苏锦街道,015金阊街道,016白洋湾街道,017虎丘街道\n320509:002松陵街道,003江陵街道,004横扇街道,005八坼街道,101同里镇,102平望镇,103盛泽镇,104七都镇,105震泽镇,106桃源镇,107黎里镇\n320581:001碧溪街道,003东南街道,004虞山街道,005琴川街道,006莫城街道,007常福街道,101梅李镇,102海虞镇,107古里镇,108沙家浜镇,109支塘镇,111董浜镇,117尚湖镇,120辛庄镇\n320582:001金港街道,002后塍街道,003德积街道,100塘桥镇,103凤凰镇,105乐余镇,107锦丰镇,108南丰镇,110杨舍镇,116大新镇\n320583:100玉山镇,102巴城镇,105周市镇,107陆家镇,108花桥镇,110淀山湖镇,111张浦镇,112周庄镇,113千灯镇,114锦溪镇\n320585:001娄东街道,002陆渡街道,100城厢镇,103浮桥镇,105璜泾镇,109双凤镇,110沙溪镇,111浏河镇\n320612:001金沙街道,002先锋街道,003兴东街道,004金新街道,101西亭镇,102二甲镇,103东社镇,104三余镇,107十总镇,110石港镇,112刘桥镇,114平潮镇,116五接镇,117兴仁镇,119张芝山镇,120川姜镇\n320613:001城东街道,002和平桥街道,003任港街道,004新城桥街道,005虹桥街道,006学田街道,007钟秀街道,008文峰街道,009观音山街道,010狼山镇街道,011新开街道,012中兴街道,013小海街道,014竹行街道,015江海街道,016永兴街道,017唐闸镇街道,018天生港镇街道,019秦灶街道,020陈桥街道,021幸福街道\n320614:001海门街道,002滨江街道,003三厂街道,101三星镇,102海永镇,103常乐镇,104悦来镇,105四甲镇,106余东镇,107正余镇,108包场镇,109临江镇\n320623:001苴镇街道,002城中街道,003掘港街道,100栟茶镇,101洋口镇,104长沙镇,109马塘镇,110丰利镇,111曹埠镇,112岔河镇,113双甸镇,114新店镇,115河口镇,117袁庄镇,121大豫镇\n320681:100汇龙镇,102南阳镇,105北新镇,107王鲍镇,108合作镇,110吕四港镇,113海复镇,117近海镇,118寅阳镇,120惠萍镇,122东海镇,124启隆镇\n320682:001如城街道,002城北街道,003城南街道,103东陈镇,104丁堰镇,105白蒲镇,107下原镇,108九华镇,110石庄镇,111长江镇,112吴窑镇,113江安镇,116搬经镇,117磨头镇\n320685:001海安街道,002孙庄街道,003胡集街道,004隆政街道,101城东镇,102曲塘镇,103李堡镇,105角斜镇,107大公镇,109雅周镇,110白甸镇,112南莫镇,113墩头镇\n320703:001墟沟街道,002连云街道,003连岛街道,004板桥街道,005云山街道,006海州湾街道,007宿城街道,008高公岛街道,009中云街道,010猴嘴街道,011朝阳街道,012徐圩街道,200前三岛乡\n320706:001海州街道,002幸福路街道,003朐阳街道,004洪门街道,005云台街道,006新浦街道,007浦西街道,008新东街道,009新南街道,010路南街道,011新海街道,012花果山街道,013南城街道,014宁海街道,015郁洲街道,100新坝镇,101锦屏镇,102板浦镇,103浦南镇\n320707:100青口镇,101柘汪镇,102石桥镇,103金山镇,104黑林镇,105厉庄镇,106海头镇,107塔山镇,108赣马镇,109班庄镇,110城头镇,111城西镇,112宋庄镇,113沙河镇,114墩尚镇\n320722:001牛山街道,002石榴街道,101白塔埠镇,103黄川镇,104石梁河镇,105青湖镇,107温泉镇,108双店镇,109桃林镇,110洪庄镇,111安峰镇,112房山镇,113平明镇,114曲阳镇,115山左口镇,200驼峰乡,203李埝乡,205石湖乡,207张湾乡\n320723:001侍庄街道,100伊山镇,102杨集镇,103燕尾港镇,104同兴镇,105四队镇,106圩丰镇,107龙苴镇,108下车镇,109东王集镇,110图河镇,111小伊镇,112南岗镇\n320724:100新安镇,101堆沟港镇,103北陈集镇,104张店镇,105汤沟镇,106百禄镇,107孟兴庄镇,108三口镇,109田楼镇,110新集镇,111李集镇\n320803:001淮城街道,002河下街道,004山阳街道,101平桥镇,103朱桥镇,105施河镇,106车桥镇,108流均镇,109苏嘴镇,110钦工镇,111顺河镇,113博里镇,116复兴镇,120范集镇,121漕运镇,122石塘镇\n320804:006长江路街道,007新渡口街道,008古清口街道,009王家营街道,103南陈集镇,104马头镇,107丁集镇,109徐溜镇,110渔沟镇,114三树镇,115高家堰镇,116淮高镇,117刘老庄镇\n320812:001府前街道,002长西街道,003淮海街道,004长东街道,005柳树湾街道,006水渡口街道,007清河街道,008清江街道,009浦楼街道,010闸口街道,011清浦街道,012城南街道,013盐河街道,014武墩街道,015钵池街道,016徐杨街道,017南马厂街道,018枚乘街道,100和平镇,103黄码镇\n320813:001高良涧街道,002朱坝街道,003黄集街道,101蒋坝镇,103岔河镇,104西顺河镇,105老子山镇,106三河镇,110东双沟镇\n320826:001涟城街道,002朱码街道,003陈师街道,004保滩街道,101高沟镇,102唐集镇,104大东镇,105五港镇,106梁岔镇,107石湖镇,109岔庙镇,110东胡集镇,111南集镇,113成集镇,114红窑镇,117黄营镇\n320830:001盱城街道,002太和街道,003古桑街道,101马坝镇,102官滩镇,104桂五镇,105管仲镇,106河桥镇,107鲍集镇,108黄花塘镇,111淮河镇,114天泉湖镇,115穆店镇\n320831:001黎城街道,002戴楼街道,003金北街道,101金南镇,103塔集镇,106前锋镇,107吕良镇,111银涂镇\n320902:001五星街道,002文峰街道,003先锋街道,004伍佑街道,005新城街道,006大洋街道,007黄海街道,008新洋街道,009毓龙街道,010新河街道,011宝瓶湖街道,012东亭湖街道,102新兴镇,104南洋镇,106便仓镇,108步凤镇,115黄尖镇,116盐东镇\n320903:001张庄街道,002潘黄街道,003新都街道,004盐龙街道,005盐渎街道,006科城街道,103学富镇,109龙冈镇,111郭猛镇,112大冈镇,113大纵湖镇,114楼王镇,115尚庄镇,116秦南镇\n320904:001丰华街道,002大中街道,101草堰镇,102白驹镇,103刘庄镇,106小海镇,107西团镇,108新丰镇,110大桥镇,111草庙镇,112万盈镇,114南阳镇,116三龙镇\n320921:100响水镇,101陈家港镇,102小尖镇,103黄圩镇,104大有镇,105双港镇,106南河镇,107运河镇\n320922:001东坎街道,002坎南街道,003坎北街道,101五汛镇,102蔡桥镇,103正红镇,104通榆镇,105界牌镇,106八巨镇,107八滩镇,108滨海港镇,109滨淮镇,110天场镇,112陈涛镇\n320923:001阜城街道,002金沙湖街道,003花园街道,004吴滩街道,101沟墩镇,104陈良镇,106三灶镇,107郭墅镇,108新沟镇,109陈集镇,110羊寨镇,111芦蒲镇,113板湖镇,114东沟镇,115益林镇,118古河镇,119罗桥镇\n320924:100合德镇,101临海镇,102千秋镇,104四明镇,106海河镇,108海通镇,109兴桥镇,110新坍镇,111长荡镇,112盘湾镇,113特庸镇,114洋马镇,117黄沙港镇\n320925:001近湖街道,002钟庄街道,003塘河街道,101建阳镇,102九龙口镇,103恒济镇,104颜单镇,105沿河镇,106芦沟镇,107庆丰镇,108上冈镇,111冈西镇,113宝塔镇,114高作镇\n320981:100溱东镇,101时堰镇,106五烈镇,107梁垛镇,108安丰镇,109南沈灶镇,110富安镇,112唐洋镇,113新街镇,114许河镇,115三仓镇,118头灶镇,121弶港镇,122东台镇\n321002:001东关街道,002汶河街道,003文峰街道,004曲江街道,005汤汪街道,100湾头镇,101杭集镇,102李典镇,103沙头镇,104头桥镇,105泰安镇\n321003:001邗上街道,002新盛街道,003蒋王街道,004汊河街道,005梅岭街道,006扬子津街道,007瘦西湖街道,008甘泉街道,011城北街道,012竹西街道,013文汇街道,014双桥街道,015西湖街道,102公道镇,104方巷镇,106槐泗镇,109瓜洲镇,118杨寿镇,120杨庙镇,122八里镇,123施桥镇,200平山乡\n321012:100仙女镇,101小纪镇,102武坚镇,103樊川镇,104真武镇,105宜陵镇,106丁沟镇,107郭村镇,108邵伯镇,109丁伙镇,110大桥镇,111吴桥镇,112浦头镇\n321023:100安宜镇,101氾水镇,102夏集镇,103柳堡镇,104射阳湖镇,105广洋湖镇,106鲁垛镇,107小官庄镇,108望直港镇,109曹甸镇,110西安丰镇,111山阳镇,112黄塍镇,113泾河镇\n321081:100真州镇,101青山镇,103新集镇,104新城镇,105马集镇,106刘集镇,107陈集镇,108大仪镇,109月塘镇,110朴席镇\n321084:001高邮街道,002马棚街道,101龙虬镇,103车逻镇,106汤庄镇,107卸甲镇,108三垛镇,109甘垛镇,112界首镇,113周山镇,115临泽镇,116送桥镇,200菱塘回族乡\n321102:001正东路街道,002健康路街道,003大市口街道,004四牌楼街道,005谏壁街道,006象山街道,007丁卯街道,008大港街道,100丁岗镇,101大路镇,102姚桥镇\n321111:001宝塔路街道,002和平路街道,003官塘桥街道,004蒋乔街道,005金山街道,006韦岗街道,007七里甸街道,008南山街道\n321112:001高资街道,002宜城街道,103高桥镇,105辛丰镇,107谷阳镇,108上党镇,110宝堰镇,113世业镇\n321181:001云阳街道,002曲阿街道,101司徒镇,105延陵镇,106珥陵镇,109导墅镇,110皇塘镇,112吕城镇,114陵口镇,117访仙镇,118界牌镇,122丹北镇\n321182:001三茅街道,002兴隆街道,101新坝镇,103油坊镇,104八桥镇,105西来桥镇\n321183:001华阳街道,002崇明街道,003黄梅街道,102下蜀镇,103白兔镇,105茅山镇,106后白镇,107郭庄镇,109天王镇,112宝华镇,117边城镇\n321202:001城东街道,002城西街道,003城南街道,004城中街道,005城北街道,007京泰路街道,008凤凰街道,009寺巷街道,010明珠街道,011红旗街道,100九龙镇,102罡杨镇,103苏陈镇,104华港镇\n321203:001口岸街道,002刁铺街道,003许庄街道,004沿江街道,102永安洲镇,103白马镇,105大泗镇,106胡庄镇,107野徐镇\n321204:001罗塘街道,003梁徐街道,004天目山街道,005三水街道,100蒋垛镇,101娄庄镇,102白米镇,103俞垛镇,105大伦镇,107顾高镇,109张甸镇,113淤溪镇,115溱潼镇\n321281:001昭阳街道,002临城街道,003垛田街道,100戴窑镇,101合陈镇,102永丰镇,103新垛镇,104安丰镇,105海南镇,106钓鱼镇,107大邹镇,108沙沟镇,109中堡镇,114竹泓镇,115沈伦镇,116大垛镇,117荻垛镇,118陶庄镇,119昌荣镇,121周庄镇,122陈堡镇,126大营镇,128千垛镇,129兴东镇,130戴南镇,207林湖乡\n321282:001靖城街道,101新桥镇,102东兴镇,104斜桥镇,105西来镇,106季市镇,107孤山镇,109生祠镇,110马桥镇\n321283:001济川街道,002延令街道,003姚王街道,101黄桥镇,102珊瑚镇,103广陵镇,106古溪镇,107元竹镇,108张桥镇,109曲霞镇,110河失镇,113新街镇,115宣堡镇,122分界镇,123滨江镇,124虹桥镇,201根思乡\n321302:001幸福街道,002项里街道,003河滨街道,004古城街道,005支口街道,006双庄街道,007三棵树街道,008黄河街道,009洋北街道,010古楚街道,101耿车镇,102埠子镇,107中扬镇,109陈集镇,110洋河镇,111蔡集镇,112龙河镇,113屠园镇,202南蔡乡\n321311:001顺河街道,002豫新街道,003下相街道,004陆集街道,005晓店街道,006井头街道,103王官集镇,105仰化镇,111关庙镇,113新庄镇,116来龙镇,117大兴镇,118皂河镇,201曹集乡\n321322:001沭城街道,002南湖街道,003梦溪街道,004十字街道,006七雄街道,007章集街道,101陇集镇,102胡集镇,105马厂镇,106沂涛镇,107庙头镇,109华冲镇,111悦来镇,112刘集镇,115扎下镇,116颜集镇,117潼阳镇,118龙庙镇,124新河镇,126吴集镇,128青伊湖镇,129钱集镇,130塘沟镇,131韩山镇,132桑墟镇,133李恒镇,134高墟镇,135耿圩镇,136贤官镇,205西圩乡\n321323:001众兴街道,002城厢街道,003来安街道,103裴圩镇,104新袁镇,105李口镇,107临河镇,112三庄镇,113爱园镇,114卢集镇,115王集镇,116穿城镇,200庄圩乡\n321324:001青阳街道,002重岗街道,003大楼街道,102上塘镇,103魏营镇,106孙园镇,107梅花镇,108归仁镇,109金锁镇,110朱湖镇,113龙集镇,114双沟镇,115界集镇,116半城镇,117临淮镇,202天岗湖乡,203车门乡,204瑶沟乡,205石集乡\n330102:001清波街道,003湖滨街道,004小营街道,008南星街道,009紫阳街道,010望江街道,011凯旋街道,012采荷街道,013闸弄口街道,014四季青街道,015彭埠街道,016笕桥街道,017丁兰街道,018九堡街道\n330105:001米市巷街道,002湖墅街道,003小河街道,004和睦街道,005拱宸桥街道,007大关街道,008上塘街道,009祥符街道,010康桥街道,011半山街道,012天水街道,013武林街道,014长庆街道,015潮鸣街道,016朝晖街道,017文晖街道,018东新街道,019石桥街道\n330106:002北山街道,003灵隐街道,004西溪街道,005翠苑街道,006文新街道,011转塘街道,012蒋村街道,013留下街道,014古荡街道,015西湖街道,109三墩镇,110双浦镇\n330108:001西兴街道,002浦沿街道,003长河街道\n330109:001城厢街道,002北干街道,003蜀山街道,004新塘街道,005靖江街道,006南阳街道,012新街街道,013闻堰街道,014宁围街道,015盈丰街道,100楼塔镇,101河上镇,102戴村镇,103浦阳镇,104进化镇,105临浦镇,106义桥镇,107所前镇,108衙前镇,113瓜沥镇,115益农镇,120党湾镇\n330110:005五常街道,009仁和街道,010闲林街道,011中泰街道,012余杭街道,013良渚街道,014仓前街道,109径山镇,110瓶窑镇,111鸬鸟镇,112百丈镇,113黄湖镇\n330111:001富春街道,002春江街道,003东洲街道,004鹿山街道,005银湖街道,100万市镇,101洞桥镇,102新登镇,103渌渚镇,104胥口镇,105永昌镇,106大源镇,107灵桥镇,108里山镇,109常绿镇,110场口镇,111常安镇,112龙门镇,200新桐乡,201上官乡,202渔山乡,203环山乡,204湖源乡,205春建乡\n330112:001锦城街道,002玲珑街道,003青山湖街道,004锦南街道,005锦北街道,100高虹镇,101太湖源镇,102於潜镇,103天目山镇,104太阳镇,105潜川镇,106昌化镇,107河桥镇,108龙岗镇,109湍口镇,110清凉峰镇,111岛石镇,112板桥镇\n330113:001临平街道,002南苑街道,003东湖街道,004星桥街道,005乔司街道,006运河街道,007崇贤街道,100塘栖镇\n330114:001下沙街道,002白杨街道,003河庄街道,004义蓬街道,005新湾街道,006临江街道,007前进街道\n330122:001桐君街道,002旧县街道,003城南街道,004凤川街道,101富春江镇,102横村镇,105江南镇,109分水镇,110瑶琳镇,112百江镇,201莪山畲族乡,202钟山乡,204新合乡,210合村乡\n330127:101文昌镇,102石林镇,103临岐镇,104威坪镇,106姜家镇,107梓桐镇,108汾口镇,109中洲镇,110大墅镇,111枫树岭镇,112千岛湖镇,200里商乡,201金峰乡,202富文乡,203左口乡,205屏门乡,206瑶山乡,208王阜乡,210宋村乡,211鸠坑乡,212浪川乡,214界首乡,216安阳乡\n330182:001新安江街道,002洋溪街道,003更楼街道,101莲花镇,102乾潭镇,104梅城镇,105杨村桥镇,106下涯镇,107大洋镇,108三都镇,109寿昌镇,110航头镇,111大慈岩镇,112大同镇,113李家镇,202钦堂乡\n330203:001南门街道,002江厦街道,003西门街道,004月湖街道,005鼓楼街道,006白云街道,007段塘街道,008望春街道,009石碶街道,100高桥镇,101横街镇,102集士港镇,103古林镇,104洞桥镇,105鄞江镇,106章水镇,200龙观乡\n330205:003孔浦街道,004文教街道,005庄桥街道,006甬江街道,007洪塘街道,008前江街道,009外滩街道,103慈城镇\n330206:001新碶街道,002小港街道,003大碶街道,004霞浦街道,005柴桥街道,006戚家山街道,007大榭街道,008梅山街道,009春晓街道,010白峰街道,011郭巨街道\n330211:001招宝山街道,002蛟川街道,003骆驼街道,004庄市街道,005贵驷街道,100澥浦镇,101九龙湖镇\n330212:003下应街道,004钟公庙街道,006首南街道,007中河街道,008梅墟街道,009潘火街道,010百丈街道,011东胜街道,012明楼街道,013白鹤街道,014东柳街道,015东郊街道,016福明街道,017新明街道,018聚贤街道,100瞻岐镇,101咸祥镇,102塘溪镇,104东吴镇,105五乡镇,106邱隘镇,108云龙镇,109横溪镇,121姜山镇,123东钱湖镇\n330213:001锦屏街道,002岳林街道,003江口街道,004西坞街道,005萧王庙街道,006方桥街道,007莼湖街道,008尚田街道,100溪口镇,103裘村镇,104大堰镇,105松岙镇\n330225:001丹东街道,002丹西街道,003爵溪街道,101石浦镇,102西周镇,103鹤浦镇,104贤庠镇,105墙头镇,106泗洲头镇,107定塘镇,108涂茨镇,109大徐镇,110新桥镇,200东陈乡,201晓塘乡,202黄避岙乡,203茅洋乡,204高塘岛乡\n330226:001跃龙街道,002桃源街道,003梅林街道,004桥头胡街道,101长街镇,102力洋镇,104一市镇,105岔路镇,106前童镇,107桑洲镇,108黄坛镇,109大佳何镇,110强蛟镇,111西店镇,112深甽镇,113茶院镇,200胡陈乡,202越溪乡\n330281:001梨洲街道,002凤山街道,003兰江街道,004阳明街道,005低塘街道,006朗霞街道,100临山镇,101黄家埠镇,102小曹娥镇,103泗门镇,106马渚镇,108牟山镇,109丈亭镇,110三七市镇,111河姆渡镇,112大隐镇,113陆埠镇,114梁弄镇,115大岚镇,116四明山镇,201鹿亭乡\n330282:001浒山街道,002宗汉街道,003坎墩街道,004白沙路街道,005古塘街道,006陆中湾街道,101龙山镇,104掌起镇,107观海卫镇,108附海镇,109桥头镇,110匡堰镇,111逍林镇,112新浦镇,113胜山镇,114横河镇,116崇寿镇,118庵东镇,120长河镇,121周巷镇\n330302:002滨江街道,014松台街道,018五马街道,021南汇街道,022双屿街道,023仰义街道,024七都街道,025蒲鞋市街道,026广化街道,027大南街道,028南郊街道,029丰门街道,100藤桥镇,101山福镇\n330303:001永中街道,002蒲州街道,003海滨街道,004永兴街道,005海城街道,006状元街道,007瑶溪街道,008沙城街道,009天河街道,010星海街道\n330304:001景山街道,002梧田街道,003茶山街道,004南白象街道,005新桥街道,006娄桥街道,007三垟街道,008瞿溪街道,010潘桥街道,011丽岙街道,012仙岩街道,013郭溪街道,108泽雅镇\n330305:001北岙街道,002东屏街道,003元觉街道,004霓屿街道,005昆鹏街道,011灵昆街道,100大门镇,200鹿西乡\n330324:001乌牛街道,002东城街道,003北城街道,004南城街道,007三江街道,008黄田街道,009瓯北街道,102桥头镇,105大若岩镇,109枫林镇,112桥下镇,113碧莲镇,114巽宅镇,115岩头镇,116岩坦镇,117沙头镇,118鹤盛镇,119金溪镇,200茗岙乡,201云岭乡,202溪下乡,203界坑乡\n330326:100昆阳镇,101鳌江镇,102水头镇,103萧江镇,104海西镇,105腾蛟镇,106南麂镇,107山门镇,108顺溪镇,109南雁镇,110麻步镇,111凤卧镇,112万全镇,113怀溪镇,214青街畲族乡,215闹村乡\n330327:103宜山镇,104大渔镇,105炎亭镇,106望里镇,107莒溪镇,108南宋镇,109霞关镇,110沿浦镇,112藻溪镇,122灵溪镇,124金乡镇,125钱库镇,126马站镇,127矾山镇,128桥墩镇,129赤溪镇,216凤阳畲族乡,218岱岭畲族乡\n330328:101百丈漈镇,102二源镇,106巨屿镇,108大峃镇,109珊溪镇,110玉壶镇,111南田镇,112黄坦镇,113西坑畲族镇,114峃口镇,115周壤镇,116铜铃山镇,210桂山乡,211双桂乡,212平和乡,213公阳乡,217周山畲族乡\n330329:102百丈镇,111罗阳镇,112司前畲族镇,113筱村镇,114泗溪镇,115彭溪镇,116雅阳镇,117仕阳镇,118三魁镇,120南浦溪镇,121龟湖镇,122西旸镇,201东溪乡,202凤垟乡,203柳峰乡,204竹里畲族乡,206雪溪乡,208大安乡,210包垟乡\n330381:001安阳街道,002上望街道,003东山街道,004玉海街道,005锦湖街道,006莘塍街道,007汀田街道,008南滨街道,009飞云街道,010仙降街道,011潘岱街道,012云周街道,101塘下镇,125陶山镇,126湖岭镇,127马屿镇,128高楼镇,129桐浦镇,130曹村镇,131林川镇,132平阳坑镇,201北麂乡,202芳庄乡\n330382:001城东街道,002城南街道,003盐盆街道,004翁垟街道,005白石街道,006石帆街道,007天成街道,008乐成街道,104雁荡镇,121柳市镇,122北白象镇,123虹桥镇,124淡溪镇,125清江镇,126芙蓉镇,127大荆镇,128仙溪镇,129磐石镇,130蒲岐镇,131南岳镇,132南塘镇,133湖雾镇,200岭底乡,201智仁乡,202龙西乡\n330402:007建设街道,008解放街道,009新嘉街道,010南湖街道,011新兴街道,012七星街道,013东栅街道,014城南街道,015长水街道,100凤桥镇,101余新镇,103新丰镇,105大桥镇\n330411:002新城街道,003高照街道,004嘉北街道,005塘汇街道,101王江泾镇,103油车港镇,104新塍镇,105王店镇,106洪合镇\n330421:001罗星街道,002魏塘街道,003惠民街道,102大云镇,103西塘镇,105干窑镇,107陶庄镇,111天凝镇,112姚庄镇\n330424:001武原街道,002秦山街道,003望海街道,004西塘桥街道,101沈荡镇,102百步镇,103于城镇,105澉浦镇,106通元镇\n330481:001马桥街道,002海昌街道,003海洲街道,004硖石街道,101许村镇,103长安镇,105周王庙镇,106丁桥镇,107斜桥镇,108黄湾镇,110盐官镇,112袁花镇\n330482:001当湖街道,002曹桥街道,003钟埭街道,101乍浦镇,102新埭镇,103新仓镇,106广陈镇,107林埭镇,108独山港镇\n330483:001梧桐街道,003凤鸣街道,008高桥街道,100乌镇镇,101濮院镇,102屠甸镇,103石门镇,104河山镇,105洲泉镇,106大麻镇,107崇福镇\n330502:001月河街道,002朝阳街道,003爱山街道,004飞英街道,005龙泉街道,006凤凰街道,007湖东街道,008仁皇山街道,009滨湖街道,010康山街道,011环渚街道,012龙溪街道,013杨家埠街道,100织里镇,101八里店镇,102妙西镇,103东林镇,104埭溪镇,200道场乡\n330503:001东迁街道,002旧馆街道,100南浔镇,101练市镇,102双林镇,103菱湖镇,104和孚镇,105善琏镇,107千金镇,108石淙镇\n330521:001下渚湖街道,002武康街道,003舞阳街道,004阜溪街道,005康乾街道,101乾元镇,103洛舍镇,110雷甸镇,113钟管镇,114新市镇,115新安镇,116禹越镇,117莫干山镇\n330522:001雉城街道,002画溪街道,003太湖街道,004龙山街道,101洪桥镇,102李家巷镇,103夹浦镇,104林城镇,105泗安镇,106虹星桥镇,107和平镇,108小浦镇,109煤山镇,200水口乡,202吕山乡\n330523:001递铺街道,002昌硕街道,003灵峰街道,004孝源街道,101梅溪镇,103鄣吴镇,104杭垓镇,105孝丰镇,106报福镇,107章村镇,108天荒坪镇,111天子湖镇,201溪龙乡,205上墅乡,206山川乡\n330602:001塔山街道,002府山街道,004北海街道,005城南街道,006稽山街道,007迪荡街道,008东湖街道,009灵芝街道,010东浦街道,011鉴湖街道,012斗门街道,013皋埠街道,014马山街道,015孙端街道,016陶堰街道,017沥海街道,109富盛镇\n330603:001柯桥街道,002柯岩街道,003华舍街道,004湖塘街道,005齐贤街道,006安昌街道,007兰亭街道,008福全街道,009钱清街道,010马鞍街道,011杨汛桥街道,104平水镇,106王坛镇,108稽东镇,110漓渚镇,111夏履镇\n330604:001百官街道,002曹娥街道,003东关街道,004道墟街道,005梁湖街道,006小越街道,007崧厦街道,101长塘镇,102上浦镇,103汤浦镇,104章镇镇,105下管镇,106丰惠镇,107永和镇,109驿亭镇,111谢塘镇,112盖北镇,200岭南乡,201陈溪乡,202丁宅乡\n330624:001南明街道,002羽林街道,003七星街道,004澄潭街道,108沙溪镇,109镜岭镇,110儒岙镇,111回山镇,112沃洲镇,113小将镇,200城南乡,201东茗乡\n330681:001暨阳街道,002浣东街道,003陶朱街道,004暨南街道,005大唐街道,102应店街镇,103次坞镇,104店口镇,106姚江镇,108山下湖镇,109枫桥镇,110赵家镇,111马剑镇,112五泄镇,115牌头镇,116同山镇,117安华镇,119璜山镇,120陈宅镇,121岭北镇,122浬浦镇,123东白湖镇,201东和乡\n330683:001剡湖街道,002三江街道,003鹿山街道,004浦口街道,100甘霖镇,101长乐镇,102崇仁镇,103黄泽镇,104三界镇,107仙岩镇,110下王镇,111石璜镇,112谷来镇,113金庭镇,206贵门乡\n330702:001城东街道,002城中街道,003城西街道,004城北街道,005江南街道,006三江口街道,007西关街道,008秋滨街道,009新狮街道,100罗店镇,101雅畈镇,102安地镇,103白龙桥镇,104琅琊镇,105蒋堂镇,106汤溪镇,107罗埠镇,108洋埠镇,201乾西乡,202竹马乡,203长山乡,204箬阳乡,205沙畈乡,206塔石乡,208莘畈乡,209苏孟乡\n330703:001多湖街道,002东孝街道,101孝顺镇,102傅村镇,103曹宅镇,104澧浦镇,105岭下镇,106江东镇,107塘雅镇,108赤松镇,200源东乡\n330723:001白洋街道,002壶山街道,003熟溪街道,100柳城畲族镇,101履坦镇,102桐琴镇,103泉溪镇,104新宅镇,105王宅镇,106桃溪镇,107茭道镇,200大田乡,201白姆乡,202俞源乡,203坦洪乡,204西联乡,205三港乡,206大溪口乡\n330726:001浦南街道,002仙华街道,003浦阳街道,101黄宅镇,102白马镇,103郑家坞镇,104郑宅镇,105岩头镇,106檀溪镇,107杭坪镇,200大畈乡,201中余乡,202前吴乡,203花桥乡,204虞宅乡\n330727:001安文街道,002新渥街道,102尖山镇,103仁川镇,104大盘镇,105方前镇,106玉山镇,107尚湖镇,108冷水镇,201双峰乡,203双溪乡,205窈川乡,206盘峰乡,211九和乡\n330781:001兰江街道,002云山街道,003上华街道,004永昌街道,005赤溪街道,006女埠街道,101游埠镇,102诸葛镇,103黄店镇,104香溪镇,106梅江镇,109马涧镇,110横溪镇,200灵洞乡,201柏社乡,202水亭畲族乡\n330782:001稠城街道,002江东街道,003稠江街道,004北苑街道,005后宅街道,006城西街道,007廿三里街道,008福田街道,100佛堂镇,101赤岸镇,102义亭镇,104上溪镇,105苏溪镇,106大陈镇\n330783:001吴宁街道,002南市街道,003白云街道,004江北街道,005城东街道,006六石街道,128歌山镇,129巍山镇,130虎鹿镇,131佐村镇,133东阳江镇,134湖溪镇,135横店镇,136马宅镇,137千祥镇,138南马镇,139画水镇,200三单乡\n330784:001东城街道,002西城街道,003江南街道,100石柱镇,101古山镇,102象珠镇,103龙山镇,104花街镇,105方岩镇,106舟山镇,107前仓镇,108唐先镇,109西溪镇,110芝英镇\n330802:001府山街道,004荷花街道,005新新街道,007双港街道,008信安街道,009花园街道,010白云街道,011衢化街道,100石梁镇,101航埠镇,200姜家山乡,201万田乡,202石室乡,205黄家乡,209七里乡,210九华乡,211沟溪乡,212华墅乡\n330803:001樟潭街道,002浮石街道,100上方镇,101峡川镇,102杜泽镇,103莲花镇,105高家镇,109全旺镇,110大洲镇,111后溪镇,112廿里镇,113湖南镇,200灰坪乡,202太真乡,203双桥乡,206周家乡,207云溪乡,212黄坛口乡,213举村乡,214岭洋乡\n330822:001天马街道,002紫港街道,003金川街道,101辉埠镇,102芳村镇,103球川镇,104白石镇,105招贤镇,106青石镇,200何家乡,208新昌乡,211同弓乡,213大桥头乡,214东案乡\n330824:101华埠镇,102马金镇,103村头镇,104池淮镇,106桐村镇,107杨林镇,108苏庄镇,109齐溪镇,200林山乡,201音坑乡,202中村乡,205长虹乡,208何田乡,210大溪边乡\n330825:001东华街道,002龙洲街道,101湖镇镇,102小南海镇,103溪口镇,104横山镇,105塔石镇,106詹家镇,201罗家乡,203庙下乡,204沐尘畲族乡,206模环乡,207石佛乡,209社阳乡,211大街乡\n330881:001双塔街道,002虎山街道,003清湖街道,102上余镇,103贺村镇,105坛石镇,106大桥镇,107四都镇,109新塘边镇,110凤林镇,111峡口镇,112廿八都镇,113长台镇,114石门镇,200大陈乡,201碗窑乡,202保安乡,204张村乡,205塘源口乡\n330902:002昌国街道,003环南街道,004城东街道,005盐仓街道,006临城街道,007小沙街道,008岑港街道,009马岙街道,010双桥街道,011千岛街道,100金塘镇,104白泉镇,105干览镇\n330903:001沈家门街道,003东港街道,004展茅街道,005朱家尖街道,102虾峙镇,104桃花镇,105东极镇,106六横镇,107普陀山镇\n330921:100高亭镇,101东沙镇,102岱东镇,103岱西镇,105长涂镇,106衢山镇,200秀山乡\n330922:100菜园镇,101嵊山镇,102洋山镇,200五龙乡,201黄龙乡,202枸杞乡,203花鸟乡\n331002:001海门街道,002白云街道,003葭沚街道,004洪家街道,005三甲街道,006下陈街道,007前所街道,008章安街道,009海虹街道,101大陈镇\n331003:001东城街道,002南城街道,003西城街道,004北城街道,005新前街道,006澄江街道,007江口街道,008高桥街道,101宁溪镇,102北洋镇,103头陀镇,107院桥镇,108沙埠镇,200屿头乡,201上郑乡,202富山乡,203茅畲乡,204上垟乡,205平田乡\n331004:001路南街道,002路桥街道,003路北街道,004螺洋街道,005桐屿街道,006峰江街道,103新桥镇,104横街镇,106金清镇,107蓬街镇\n331022:001海游街道,002海润街道,003沙柳街道,102珠岙镇,103亭旁镇,105健跳镇,106横渡镇,108花桥镇,110浦坝港镇,205蛇蟠乡\n331023:001赤城街道,002福溪街道,003始丰街道,101白鹤镇,102石梁镇,104街头镇,105平桥镇,106坦头镇,107三合镇,108洪畴镇,200三州乡,203龙溪乡,204雷峰乡,207南屏乡,209泳溪乡\n331024:001福应街道,002南峰街道,003安洲街道,101横溪镇,102埠头镇,103白塔镇,104田市镇,105官路镇,106下各镇,107朱溪镇,200安岭乡,201溪港乡,202湫山乡,203淡竹乡,204皤滩乡,205上张乡,206步路乡,207广度乡,209大战乡,210双庙乡\n331081:001太平街道,002城东街道,003城西街道,004城北街道,005横峰街道,100泽国镇,101大溪镇,102松门镇,103箬横镇,104新河镇,105石塘镇,106滨海镇,107温峤镇,108城南镇,109石桥头镇,110坞根镇\n331082:001古城街道,002大洋街道,003江南街道,004大田街道,005邵家渡街道,100汛桥镇,101东塍镇,103汇溪镇,104小芝镇,105河头镇,106白水洋镇,107括苍镇,108永丰镇,109尤溪镇,110涌泉镇,111沿江镇,112杜桥镇,113上盘镇,114桃渚镇\n331083:001玉城街道,002坎门街道,003大麦屿街道,100清港镇,101楚门镇,102干江镇,103沙门镇,104芦浦镇,105龙溪镇,200鸡山乡,201海山乡\n331102:001紫金街道,002岩泉街道,003万象街道,004白云街道,005联城街道,006南明山街道,100碧湖镇,102大港头镇,103老竹畲族镇,104雅溪镇,200太平乡,202仙渡乡,204峰源乡,207丽新畲族乡,211黄村乡\n331121:001鹤城街道,002瓯南街道,003油竹街道,004三溪口街道,101温溪镇,102东源镇,103高湖镇,104船寮镇,105海口镇,106腊口镇,107北山镇,108山口镇,109仁庄镇,110祯埠镇,200万山乡,201黄垟乡,202季宅乡,203高市乡,204海溪乡,205章村乡,206祯旺乡,208舒桥乡,209巨浦乡,211万阜乡,212方山乡,213汤垟乡,214贵岙乡,215小舟山乡,216吴坑乡,217仁宫乡,218章旦乡,219阜山乡\n331122:001五云街道,002仙都街道,003新碧街道,101壶镇镇,102新建镇,103舒洪镇,105大洋镇,106东渡镇,107东方镇,108大源镇,203七里乡,206前路乡,207三溪乡,208溶江乡,209双溪口乡,210胡源乡,211方溪乡,212石笕乡\n331123:001妙高街道,002云峰街道,102新路湾镇,103北界镇,104金竹镇,105大柘镇,106石练镇,107王村口镇,108黄沙腰镇,200三仁畲族乡,201濂竹乡,202应村乡,203高坪乡,204湖山乡,205蔡源乡,206焦滩乡,207龙洋乡,208柘岱口乡,209西畈乡,210垵口乡\n331124:001西屏街道,002水南街道,003望松街道,101古市镇,102玉岩镇,103象溪镇,104大东坝镇,105新兴镇,201叶村乡,202斋坛乡,203三都乡,204竹源乡,205四都乡,206赤寿乡,208樟溪乡,211枫坪乡,212板桥畲族乡,213裕溪乡,214安民乡\n331125:001元和街道,002凤凰山街道,003白龙山街道,004浮云街道,101石塘镇,102紧水滩镇,103崇头镇,201雾溪畲族乡,202安溪畲族乡,206赤石乡\n331126:001濛洲街道,002屏都街道,003松源街道,101黄田镇,102竹口镇,104荷地镇,105左溪镇,106贤良镇,107百山祖镇,200岭头乡,201五大堡乡,202淤上乡,203安南乡,204张村乡,205隆宫乡,206举水乡,207江根乡,209龙溪乡,211官塘乡\n331127:001鹤溪街道,002红星街道,101渤海镇,102东坑镇,103英川镇,104沙湾镇,201大均乡,202澄照乡,203梅岐乡,205郑坑乡,206九龙乡,208大漈乡,209景南乡,210雁溪乡,212鸬鹚乡,213梧桐乡,214标溪乡,215毛垟乡,216秋炉乡,217大地乡,218家地乡\n331181:001龙渊街道,002西街街道,003剑池街道,004达石街道,100八都镇,101上垟镇,102小梅镇,103查田镇,104安仁镇,105锦溪镇,106住龙镇,107屏南镇,200兰巨乡,202宝溪乡,203竹垟畲族乡,204道太乡,205岩樟乡,206城北乡,207龙南乡\n340102:004三里街街道,005铜陵路街道,006七里站街道,007红光街道,008和平路街道,010城东街道,011长淮街道,012方庙街道,013七里塘街道,014嘉山路街道,015三十头街道,016磨店街道,017淮浦街道,018龙岗街道,101大兴镇\n340103:003逍遥津街道,009亳州路街道,010双岗街道,011杏花村街道,012海棠街道,013杏林街道,014三孝口街道,015四里河街道,016林店街道,101大杨镇,200三十岗乡\n340104:001三里庵街道,002南七街道,003稻香村街道,004琥珀街道,005西园街道,006五里墩街道,008荷叶地街道,009笔架山街道,010高刘街道,100井岗镇,110南岗镇,112小庙镇\n340111:002包公街道,003芜湖路街道,004常青街道,006望湖街道,007义城街道,008烟墩街道,009骆岗街道,010万年埠街道,011同安街道,012驷佩塘街道,013方兴街道,101大圩镇,106淝河镇\n340121:100水湖镇,103庄墓镇,104杨庙镇,105吴山镇,106岗集镇,107双墩镇,108下塘镇,109朱巷镇,110陶楼镇,111杜集镇,112义井镇,113左店镇,114罗塘镇,115造甲镇\n340122:001唐杨街道,002燎原街道,003和睦湖街道,100店埠镇,101撮镇镇,102梁园镇,103桥头集镇,104长临河镇,105八斗镇,106白龙镇,107古城镇,108石塘镇,109元疃镇,110包公镇,112陈集镇,200牌坊回族满族乡,201响导乡,202杨店乡,203众兴乡,204张集乡,205马湖乡\n340123:001幸福坝街道,002中派街道,003紫云街道,004群英街道,100上派镇,101三河镇,102桃花镇,103花岗镇,105官亭镇,107山南镇,108丰乐镇,110紫蓬镇,111高店镇,112严店镇,203铭传乡,207柿树岗乡\n340124:001东顾山街道,002岗湾街道,003移湖街道,100庐城镇,101冶父山镇,102万山镇,103汤池镇,104郭河镇,105金牛镇,106石头镇,107白山镇,108盛桥镇,109白湖镇,110龙桥镇,111矾山镇,112罗河镇,113泥河镇,114乐桥镇,115柯坦镇,116同大镇\n340181:005卧牛山街道,006亚父街道,007天河街道,008凤凰山街道,009半汤街道,010中庙街道,100柘皋镇,101烔炀镇,102槐林镇,104夏阁镇,105苏湾镇,107黄麓镇,108银屏镇,109散兵镇,110坝镇,112中垾镇,113栏杆集镇,114庙岗镇\n340202:001张家山街道,002赭麓街道,003范罗山街道,005赭山街道,006弋矶山街道,007汀棠街道,008天门山街道,010大砻坊街道,011荆山街道,012方村街道\n340207:001四褐山街道,002裕溪口街道,003官陡街道,004湾里街道,005清水街道,006龙山街道,007万春街道,100沈巷镇,101二坝镇,102汤沟镇,103白茆镇\n340209:001中南街道,002马塘街道,003澛港街道,004火龙街道,005白马街道,006南瑞街道,007三山街道,008保定街道,009龙湖街道,010高安街道,100峨桥镇\n340210:100湾沚镇,101陶辛镇,102六郎镇,103花桥镇,104红杨镇\n340212:100繁阳镇,101荻港镇,102新港镇,103孙村镇,104平铺镇,105峨山镇\n340223:100籍山镇,101弋江镇,102许镇镇,103三里镇,105工山镇,108家发镇,110烟墩镇,112何湾镇\n340281:100无城镇,101襄安镇,102陡沟镇,103石涧镇,104严桥镇,105开城镇,106蜀山镇,107牛埠镇,108刘渡镇,109姚沟镇,110泥汊镇,111福渡镇,112泉塘镇,113赫店镇,114高沟镇,115红庙镇,116鹤毛镇,117十里墩镇,118昆山镇,119洪巷镇\n340302:001解放街道,002东风街道,003治淮街道,004东升街道,006曹山街道,008延安街道,100长淮卫镇,200李楼乡\n340303:001天桥街道,002青年街道,003纬二路街道,004黄庄街道,005宏业村街道,006胜利街道,007龙湖新村街道,201雪华乡,202燕山乡\n340304:001朝阳街道,002纬四街道,003大庆街道,004张公山街道,005钓鱼台街道,100秦集镇,101马城镇,200长青乡\n340311:001淮滨街道,100吴小街镇,101小蚌埠镇,102曹老集镇,103梅桥镇,104沫河口镇\n340321:001白乳泉街道,002引凤街道,003望淮街道,100荆山镇,101鲍集镇,102龙亢镇,103河溜镇,104常坟镇,106双桥集镇,107魏庄镇,108唐集镇,109万福镇,110白莲坡镇,111古城镇,112褚集镇,113榴城镇,114淝南镇,115陈集镇,116淝河镇,117兰桥镇,205徐圩乡\n340322:100城关镇,101新集镇,103小溪镇,104双忠庙镇,105小圩镇,106东刘集镇,107头铺镇,108大新镇,109武桥镇,110朱顶镇,111浍南镇,112申集镇,200沱湖乡,201临北回族乡\n340323:100谷阳镇,101王庄镇,103新马桥镇,104刘集镇,105湖沟镇,106任桥镇,107濠城镇,108连城镇,109仲兴镇,110杨庙镇,201石湖乡\n340402:001大通街道,100上窑镇,101洛河镇,102九龙岗镇,200孔店乡\n340403:001田东街道,002新淮街道,003淮滨街道,004公园街道,005国庆街道,006泉山街道,007洞山街道,008龙泉街道,009朝阳街道,100舜耕镇,101安成镇,102曹庵镇,103三和镇,201史院乡\n340404:001谢家集街道,002蔡家岗街道,003立新街道,004谢三村街道,005平山街道,100望峰岗镇,101李郢孜镇,102唐山镇,103杨公镇,200孤堆回族乡,201孙庙乡\n340405:001新庄孜街道,002土坝孜街道,003毕家岗街道,100山王镇,101八公山镇\n340406:002田集街道,100泥河镇,101芦集镇,102潘集镇,103平圩镇,104高皇镇,105架河镇,106祁集镇,107夹沟镇,108贺疃镇,205古沟回族乡\n340421:100城关镇,102新集镇,103朱马店镇,104岳张集镇,106顾桥镇,107桂集镇,108凤凰镇,109杨村镇,110丁集镇,111刘集镇,112大兴镇,113尚塘镇,114毛集镇,115夏集镇,116焦岗湖镇,205古店乡,206钱庙乡,210关店乡,212李冲回族乡\n340422:100寿春镇,101双桥镇,102涧沟镇,103丰庄镇,104正阳关镇,105迎河镇,106板桥镇,107安丰塘镇,108堰口镇,109保义镇,110隐贤镇,111安丰镇,112瓦埠镇,113众兴镇,114茶庵镇,115三觉镇,116炎刘镇,117刘岗镇,118双庙集镇,119小甸镇,120大顺镇,121窑口镇,200八公山乡,202陶店回族乡,203张李乡\n340503:001沙塘路街道,002解放路街道,003湖东路街道,004桃源路街道,005霍里街道,006金家庄街道,007江东街道,008塘西街道,009慈湖街道,100濮塘镇\n340504:001平湖街道,002雨山街道,003安民街道,004采石街道,100向山镇,101银塘镇,200佳山乡\n340506:100博望镇,101丹阳镇,102新市镇\n340521:100姑孰镇,101黄池镇,102乌溪镇,103石桥镇,104塘南镇,105护河镇,109太白镇,110年陡镇,111湖阳镇,112大陇镇,203江心乡\n340522:100环峰镇,101运漕镇,103铜闸镇,104陶厂镇,105林头镇,106清溪镇,107仙踪镇,109昭关镇\n340523:100历阳镇,105白桥镇,106姥桥镇,107西埠镇,108香泉镇,109乌江镇,110善厚镇,111石杨镇,112功桥镇\n340602:001高岳街道,002矿山集街道,102朔里镇,103石台镇,104段园镇\n340603:001相南街道,002相山东街道,003相山西街道,004三堤口街道,005东山街道,008曲阳街道,009南黎街道,010任圩街道,100渠沟镇\n340604:001杨庄街道,002任楼街道,003临海童街道,005百善街道,006前岭街道,100烈山镇,101宋疃镇,102古饶镇\n340621:100濉溪镇,102韩村镇,104临涣镇,105南坪镇,108孙疃镇,109刘桥镇,110百善镇,112双堆集镇,113五沟镇,114铁佛镇,115四铺镇\n340705:007东郊街道,008新城街道,100西湖镇\n340706:001新桥街道,100五松镇,101钟鸣镇,102天门镇,103顺安镇,104西联镇,105东联镇,201胥坝乡,203老洲乡\n340711:001安庆矿区街道,002桥南街道,100铜山镇,101大通镇,102老洲镇,103陈瑶湖镇,104周潭镇,200灰河乡\n340722:106横埠镇,107项铺镇,108钱桥镇,109麒麟镇,110义津镇,111浮山镇,112官埠桥镇,113会宫镇,114白柳镇,115钱铺镇,116金社镇,117雨坛镇,118枞阳镇,119藕山镇,120汤沟镇,205白梅乡\n340802:001宜城路街道,002新河路街道,003华中路街道,004人民路街道,005孝肃路街道,007滨江街道,100老峰镇,101龙狮桥镇,102长风镇,203新洲乡\n340803:001德宽路街道,002玉琳路街道,003龙山路街道,004菱湖街道,005集贤路街道,006石化路街道,007花亭路街道,100海口镇,200山口乡,201十里铺乡\n340811:055大桥街道,056菱北街道,100杨桥镇,101大龙山镇,102罗岭镇,200白泽湖乡,201五横乡\n340822:100石牌镇,101高河镇,102月山镇,103腊树镇,104黄龙镇,105三桥镇,106小市镇,107黄墩镇,108公岭镇,109马庙镇,110金拱镇,111茶岭镇,113洪铺镇,114江镇镇,116平山镇,201雷埠乡,203清河乡,204秀山乡,206凉亭乡,208石镜乡\n340825:100晋熙镇,101徐桥镇,102新仓镇,103小池镇,104寺前镇,105天华镇,106牛镇镇,107弥陀镇,108北中镇,109百里镇,200大石乡,201城西乡,202江塘乡,203汤泉乡,204刘畈乡\n340826:001龙山街道,002松兹街道,100孚玉镇,101复兴镇,102汇口镇,103许岭镇,104下仓镇,105二郎镇,106华亭镇,107凉亭镇,108长铺镇,109洲头镇,110佐坝镇,200高岭乡,201程岭乡,202九姑乡,203千岭乡,206北浴乡,207陈汉乡,208隘口乡,209柳坪乡,210趾凤乡,211河塌乡\n340827:001雷阳街道,002吉水街道,003回龙街道,101华阳镇,102杨湾镇,103漳湖镇,104赛口镇,105高士镇,106鸦滩镇,107长岭镇,108太慈镇,109雷池镇,210凉泉乡\n340828:100天堂镇,101店前镇,102来榜镇,103菖蒲镇,104头陀镇,105白帽镇,106温泉镇,107响肠镇,108河图镇,109五河镇,110主簿镇,111冶溪镇,112黄尾镇,113中关镇,200毛尖山乡,201莲云乡,202青天乡,203包家乡,204古坊乡,205田头乡,207石关乡,208姚河乡,209和平乡,214巍岭乡\n340881:002文昌街道,003龙眠街道,004龙腾街道,100双港镇,101新渡镇,102金神镇,103孔城镇,104范岗镇,105青草镇,108吕亭镇,114大关镇,115唐湾镇,116鲟鱼镇,118嬉子湖镇,120黄甲镇\n340882:100梅城镇,101王河镇,102源潭镇,103余井镇,105黄泥镇,106槎水镇,107官庄镇,108水吼镇,109黄柏镇,110黄铺镇,111天柱山镇,200油坝乡,202痘姆乡,204塔畈乡,209五庙乡,215龙潭乡\n341002:001昱东街道,002昱中街道,003昱西街道,004老街街道,100屯光镇,101阳湖镇,102黎阳镇,103新潭镇,104奕棋镇\n341003:100甘棠镇,101仙源镇,102汤口镇,103谭家桥镇,104太平湖镇,105焦村镇,106耿城镇,107三口镇,108乌石镇,201新明乡,202龙门乡,208新华乡,209新丰乡,210永丰乡\n341004:100岩寺镇,101西溪南镇,102潜口镇,103呈坎镇,200洽舍乡,201杨村乡,202富溪乡\n341021:100徽城镇,101深渡镇,102桂林镇,103富堨镇,104郑村镇,105北岸镇,106许村镇,107溪头镇,108杞梓里镇,109霞坑镇,110岔口镇,111街口镇,112王村镇,113雄村镇,114三阳镇,201坑口乡,203上丰乡,207昌溪乡,209武阳乡,214金川乡,216小川乡,218新溪口乡,219璜田乡,222长陔乡,223森村乡,224绍濂乡,226石门乡,227狮石乡\n341022:100海阳镇,101齐云山镇,102万安镇,103五城镇,104东临溪镇,105蓝田镇,106溪口镇,107流口镇,108汪村镇,109商山镇,110月潭湖镇,204山斗乡,205岭南乡,207渭桥乡,211板桥乡,215鹤城乡,218源芳乡,219榆村乡,221龙田乡,222璜尖乡,223白际乡\n341023:100碧阳镇,101宏村镇,102渔亭镇,103西递镇,104柯村镇,201美溪乡,202宏潭乡,203洪星乡\n341024:100祁山镇,101小路口镇,102金字牌镇,103平里镇,104历口镇,105闪里镇,106安凌镇,107凫峰镇,108塔坊镇,109新安镇,200大坦乡,206柏溪乡,208祁红乡,209溶口乡,210芦溪乡,211渚口乡,213古溪乡,215箬坑乡\n341102:010琅琊街道,011遵阳街道,012丰山街道,013清流街道,014扬子街道,015西涧街道,016滁阳街道,017三官街道,018凤凰街道,019紫薇街道\n341103:001龙蟠街道,002大王街道,003同乐街道,004银花街道,100乌衣镇,101沙河镇,102章广镇,103黄泥岗镇,104珠龙镇,105大柳镇,106腰铺镇,108施集镇\n341122:100新安镇,101半塔镇,102水口镇,103独山镇,104汊河镇,105大英镇,106雷官镇,107施官镇,108舜山镇,109张山镇,110三城镇,207杨郢乡\n341124:100襄河镇,101古河镇,102大墅镇,103二郎口镇,104武岗镇,105马厂镇,106石沛镇,108西王镇,109六镇镇,111十字镇\n341125:100定城镇,101炉桥镇,102永康镇,103吴圩镇,104朱湾镇,105张桥镇,106藕塘镇,107池河镇,108连江镇,109界牌集镇,110仓镇,111三和集镇,112西卅店镇,114桑涧镇,115蒋集镇,116大桥镇,203严桥乡,204拂晓乡,210能仁乡,214七里塘乡,215二龙回族乡,219范岗乡\n341126:001中都街道,002玄武街道,100府城镇,101临淮关镇,103武店镇,104西泉镇,105刘府镇,106大庙镇,107殷涧镇,109总铺镇,110红心镇,111板桥镇,112大溪河镇,114小溪河镇,118枣巷镇,119官塘镇,207黄湾乡\n341181:002千秋街道,003广陵街道,100铜城镇,101汊涧镇,102秦栏镇,103大通镇,104杨村镇,105石梁镇,106金集镇,108仁和集镇,109冶山镇,110郑集镇,111张铺镇,112永丰镇,113新街镇,114万寿镇\n341182:001明西街道,002明光街道,003明南街道,004明东街道,101张八岭镇,102三界镇,103管店镇,104自来桥镇,105涧溪镇,106石坝镇,108苏巷镇,109桥头镇,110女山湖镇,111古沛镇,112潘村镇,113柳巷镇,212泊岗乡\n341202:001鼓楼街道,002文峰街道,003清河街道,004颍西街道,005京九路街道,100王店镇,101程集镇,102三合镇,103西湖镇,104九龙镇,105三十里铺镇,106袁集镇,107三塔集镇,108马寨镇\n341203:001河东街道,002新华街道,003向阳街道,100口孜镇,101插花镇,102袁寨镇,103枣庄镇,104老庙镇,105正午镇,106杨楼孜镇,107新乌江镇,108冉庙镇\n341204:001中市街道,004周棚街道,100伍明镇,101宁老庄镇,102闻集镇,103行流镇\n341221:001城关街道,002邢塘街道,003田桥街道,004城东街道,005城南街道,101杨桥镇,102鲖城镇,105谭棚镇,106老集镇,107滑集镇,108吕寨镇,109单桥镇,110长官镇,111宋集镇,112张新镇,113艾亭镇,114陈集镇,115韦寨镇,116迎仙镇,117瓦店镇,118姜寨镇,119庙岔镇,120黄岭镇,121白庙镇,122关庙镇,124高塘镇,203土陂乡,206陶老乡\n341222:100城关镇,101旧县镇,102税镇镇,103皮条孙镇,104原墙镇,105倪邱镇,106李兴镇,107大新镇,108肖口镇,109关集镇,110三塔镇,111双浮镇,112蔡庙镇,113三堂镇,114苗老集镇,115赵庙镇,116宫集镇,117坟台镇,118洪山镇,119清浅镇,120五星镇,121高庙镇,122桑营镇,123大庙集镇,124阮桥镇,125双庙镇,126胡总镇,127马集镇,128郭庙镇,129二郎镇,201赵集乡\n341225:100鹿城镇,101方集镇,102中岗镇,103柴集镇,104新村镇,106朱寨镇,108赵集镇,109田集镇,110苗集镇,111黄岗镇,112焦陂镇,113张寨镇,114王堰镇,115洪河桥镇,116地城镇,117王家坝镇,118王化镇,119曹集镇,120柳沟镇,121会龙镇,200王店孜乡,201许堂乡,204段郢乡,205公桥乡,206龙王乡,207于集乡,208老观乡,209郜台乡\n341226:101谢桥镇,102南照镇,103杨湖镇,104江口镇,105润河镇,106新集镇,107六十铺镇,108耿棚镇,109半岗镇,110王岗镇,111夏桥镇,112江店孜镇,113陈桥镇,114黄桥镇,115八里河镇,116迪沟镇,117西三十铺镇,118红星镇,119十八里铺镇,120鲁口镇,121慎城镇,123古城镇,201建颍乡,203五十铺乡,204盛堂乡,205关屯乡,206垂岗乡,207赛涧回族乡,208新刘集乡,209黄坝乡\n341282:001东城街道,002西城街道,003颍南街道,100光武镇,101泉阳镇,102芦村镇,103新马集镇,104大黄镇,105田营镇,106陶庙镇,107王集镇,108砖集镇,109顾集镇,110戴桥镇,111舒庄镇,112邴集镇,113任寨镇,201靳寨乡\n341302:001埇桥街道,002沱河街道,003道东街道,004东关街道,005三里湾街道,006南关街道,007西关街道,008北关街道,009城东街道,010三八街道,011汴河街道,012金海街道,100符离镇,101芦岭镇,102朱仙庄镇,103褚兰镇,104曹村镇,105夹沟镇,106栏杆镇,107时村镇,108永安镇,109灰古镇,110大店镇,111大泽乡镇,112桃园镇,113蕲县镇,114大营镇,115顺河镇,116蒿沟镇,117杨庄镇,118解集镇,119苗庵镇,120西二铺镇,121支河镇,122桃沟镇,123永镇镇\n341321:102李庄镇,103唐寨镇,104葛集镇,107官庄坝镇,108曹庄镇,110朱楼镇,112程庄镇,113良梨镇,114砀城镇,115玄庙镇,116周寨镇,117关帝庙镇,118赵屯镇\n341322:001凤城街道,002龙河街道,003锦屏街道,100龙城镇,101黄口镇,102杨楼镇,103闫集镇,104新庄镇,105刘套镇,106马井镇,107大屯镇,108赵庄镇,109杜楼镇,110丁里镇,111王寨镇,112祖楼镇,113青龙集镇,114张庄寨镇,115永堌镇,116白土镇,117官桥镇,118圣泉镇,119庄里镇,120酒店镇,121孙圩子镇,204石林乡\n341323:100灵城镇,101韦集镇,102黄湾镇,103娄庄镇,104杨疃镇,105尹集镇,106浍沟镇,107游集镇,108下楼镇,109朝阳镇,110渔沟镇,111高楼镇,112冯庙镇,113禅堂镇,114虞姬镇,115向阳镇,116大庙镇,117朱集镇,118大路镇\n341324:001运河街道,002虹城街道,003泗水街道,100泗城镇,101墩集镇,102丁湖镇,103草沟镇,104长沟镇,105黄圩镇,106大庄镇,107山头镇,108刘圩镇,109黑塔镇,110草庙镇,111屏山镇,112大路口镇,113大杨镇,114瓦坊镇\n341502:001中市街道,002东市街道,003三里桥街道,004清水河街道,005望城街道,100木厂镇,101马头镇,102东桥镇,103张店镇,104毛坦厂镇,105东河口镇,106双河镇,107施桥镇,108孙岗镇,109三十铺镇,110椿树镇,111城北镇,112中店镇,113先生店镇,201翁墩乡,202淠东乡,204横塘岗乡\n341503:001鼓楼街道,003西市街道,005小华山街道,100苏埠镇,101韩摆渡镇,102新安镇,103顺河镇,104独山镇,105石婆店镇,106城南镇,107丁集镇,108固镇镇,109徐集镇,110分路口镇,111江家店镇,200单王乡,201青山乡,202石板冲乡,203西河口乡,204平桥乡,205罗集乡,206狮子岗乡\n341504:001史河街道,002平岗街道,100三元镇,102洪集镇,103姚李镇,200孙岗乡\n341522:100城关镇,101河口镇,102周集镇,103临水镇,104新店镇,105石店镇,106马店镇,107孟集镇,108花园镇,109扈胡镇,110长集镇,113乌龙镇,114高塘镇,115龙潭镇,116岔路镇,117冯井镇,118众兴集镇,119夏店镇,120曹庙镇,122潘集镇,123范桥镇,124宋店镇,125彭塔镇,126临淮岗镇,127冯瓴镇,201王截流乡,204城西湖乡,206三流乡,207邵岗乡,208白莲乡\n341523:100城关镇,101晓天镇,102桃溪镇,103万佛湖镇,104千人桥镇,105百神庙镇,106杭埠镇,107舒茶镇,108南港镇,109干汊河镇,110张母桥镇,111五显镇,112山七镇,113河棚镇,114汤池镇,200春秋乡,201柏林乡,202棠树乡,203阙店乡,204高峰乡,205庐镇乡\n341524:100梅山镇,101南溪镇,103汤家汇镇,104斑竹园镇,105天堂寨镇,106古碑镇,107吴家店镇,108燕子河镇,109青山镇,110麻埠镇,111双河镇,112白塔畈镇,113流波幢镇,202油坊店乡,203长岭乡,204槐树湾乡,205花石乡,206沙河乡,207桃岭乡,208果子园乡,209关庙乡,211铁冲乡,212全军乡\n341525:100衡山镇,101下符桥镇,102但家庙镇,103与儿街镇,104磨子潭镇,105上土市镇,106漫水河镇,107大化坪镇,108落儿岭镇,109诸佛庵镇,110黑石渡镇,111佛子岭镇,112单龙寺镇,201东西溪乡,202太阳乡,203太平畈乡\n341602:001花戏楼街道,002薛阁街道,003汤陵街道,100古井镇,102芦庙镇,103华佗镇,104魏岗镇,105牛集镇,107颜集镇,108五马镇,109十八里镇,111谯东镇,112十九里镇,113沙土镇,114观堂镇,115大杨镇,116城父镇,117十河镇,119双沟镇,120淝河镇,121古城镇,122龙扬镇,123立德镇,200张店乡,201赵桥乡\n341621:001城关街道,002星园街道,004天静宫街道,103西阳镇,104涡南镇,105楚店镇,106高公镇,108高炉镇,109曹市镇,110青疃镇,111石弓镇,112龙山镇,113义门镇,114新兴镇,115临湖镇,116丹城镇,117马店集镇,118花沟镇,119店集镇,120陈大镇,121牌坊镇,122公吉寺镇,123标里镇\n341622:001漆园街道,002庄周街道,003城关街道,101双涧镇,102小涧镇,104坛城镇,106许疃镇,107板桥集镇,108马集镇,110岳坊镇,112立仓镇,114楚村镇,115乐土镇,116三义镇,117篱笆镇,200王集乡,202小辛集乡\n341623:100城关镇,101阚疃镇,102张村镇,103江集镇,104旧城镇,105西潘楼镇,106孙集镇,107汝集镇,108巩店镇,109王人镇,110王市镇,111永兴镇,112马店孜镇,113大李集镇,114胡集镇,115展沟镇,116程家集镇,117中疃镇,118望疃镇,119城北镇,203纪王场乡,204孙庙乡,205新张集乡\n341702:006秋江街道,007马衙街道,008梅龙街道,009墩上街道,022池阳街道,023秋浦街道,024江口街道,025里山街道,026杏花村街道,027清风街道,028清溪街道,101殷汇镇,102牌楼镇,107涓桥镇,110唐田镇,113乌沙镇,114牛头山镇,115梅街镇,116梅村镇,117棠溪镇\n341721:100尧渡镇,101东流镇,102大渡口镇,103胜利镇,104张溪镇,105洋湖镇,106葛公镇,107香隅镇,108官港镇,109昭潭镇,110龙泉镇,111泥溪镇,209花园乡,212木塔乡,216青山乡\n341722:101七都镇,103丁香镇,104小河镇,105横渡镇,106仁里镇,107仙寓镇,203大演乡,205矶滩乡\n341723:100蓉城镇,101木镇镇,102庙前镇,104新河镇,105丁桥镇,107朱备镇,109杨田镇,110九华镇,111陵阳镇,112酉华镇,202乔木乡,204杜村乡,205九华乡\n341802:001西林街道,002澄江街道,003鳌峰街道,004济川街道,005敬亭山街道,006飞彩街道,007双桥街道,008金坝街道,009向阳街道,101古泉镇,103文昌镇,104杨柳镇,105溪口镇,106新田镇,108洪林镇,109沈村镇,111水阳镇,112水东镇,113孙埠镇,114周王镇,115狸桥镇,204黄渡乡,209青湖乡,211养贤乡\n341821:001郎步街道,002郎川街道,003钟桥街道,100建平镇,102梅渚镇,103涛城镇,104十字镇,107毕桥镇,108新发镇,109飞鲤镇,110凌笪镇,111姚村镇\n341823:100泾川镇,101桃花潭镇,102茂林镇,103榔桥镇,105丁家桥镇,106蔡村镇,108琴溪镇,109云岭镇,110黄村镇,111汀溪镇,112昌桥镇\n341824:100华阳镇,101临溪镇,102长安镇,103上庄镇,104扬溪镇,105伏岭镇,106金沙镇,107瀛洲镇,201板桥头乡,202家朋乡,203荆州乡\n341825:100旌阳镇,101蔡家桥镇,102三溪镇,103庙首镇,104白地镇,105俞村镇,106兴隆镇,107孙村镇,108版书镇,109云乐镇\n341881:001西津街道,002南山街道,003河沥溪街道,004汪溪街道,005竹峰街道,006天湖街道,100港口镇,101梅林镇,102中溪镇,103仙霞镇,104宁墩镇,105甲路镇,106霞西镇,107胡乐镇,200云梯畲族乡,201南极乡,202万家乡,204方塘乡,205青龙乡\n341882:001桐汭街道,002祠山街道,003升平街道,100桃州镇,101柏垫镇,102誓节镇,103邱村镇,104新杭镇,105杨滩镇,106卢村镇,107东亭镇,108四合镇\n350102:001鼓东街道,002鼓西街道,003温泉街道,004东街街道,005南街街道,006安泰街道,007华大街道,008水部街道,009五凤街道,100洪山镇\n350103:001瀛洲街道,002后洲街道,003义洲街道,004新港街道,005上海街道,007苍霞街道,009茶亭街道,010洋中街道,011鳌峰街道,012宁化街道\n350104:001仓前街道,002东升街道,003对湖街道,004临江街道,005三叉街街道,006上渡街道,007下渡街道,008金山街道,100仓山镇,101城门镇,102盖山镇,103建新镇,104螺洲镇\n350105:001罗星街道,100马尾镇,101亭江镇,102琅岐镇\n350111:001茶园街道,002王庄街道,003象园街道,100鼓山镇,101新店镇,102岳峰镇,103宦溪镇,201寿山乡,202日溪乡\n350112:001营前街道,002漳港街道,003航城街道,004吴航街道,005文武砂街道,100首占镇,101玉田镇,102松下镇,103江田镇,104古槐镇,106鹤上镇,107湖南镇,108金峰镇,109文岭镇,110梅花镇,111潭头镇,200罗联乡,201猴屿乡\n350121:001甘蔗街道,101白沙镇,102南屿镇,103尚干镇,104祥谦镇,105青口镇,106南通镇,107上街镇,108荆溪镇,200竹岐乡,201鸿尾乡,202洋里乡,203大湖乡,204廷坪乡,206小箬乡\n350122:100凤城镇,101敖江镇,102东岱镇,103琯头镇,104晓澳镇,105东湖镇,106丹阳镇,107长龙镇,108透堡镇,109马鼻镇,110官坂镇,111筱埕镇,112黄岐镇,113苔菉镇,114浦口镇,115坑园镇,116潘渡镇,117江南镇,118下宫镇,202蓼沿乡,203安凯乡,205小沧畲族乡,206马祖乡\n350123:100凤山镇,101松山镇,102起步镇,103中房镇,104飞竹镇,105鉴江镇,200白塔乡,201洪洋乡,202西兰乡,203霍口畲族乡,204碧里乡\n350124:100梅城镇,101梅溪镇,102白樟镇,103金沙镇,104白中镇,105池园镇,106坂东镇,107塔庄镇,108省璜镇,109雄江镇,110东桥镇,200云龙乡,201上莲乡,204三溪乡,205桔林乡,206下祝乡\n350125:100樟城镇,101嵩口镇,102梧桐镇,103葛岭镇,104城峰镇,105清凉镇,106长庆镇,107同安镇,108大洋镇,200塘前乡,201富泉乡,202岭路乡,203赤锡乡,204洑口乡,205盖洋乡,206东洋乡,207霞拔乡,208盘谷乡,209红星乡,210白云乡,211丹云乡\n350128:001海坛街道,107金井镇,108君山镇,109苏平镇,201屿头乡,205东庠乡,207南海乡\n350181:001玉屏街道,002音西街道,003宏路街道,004阳下街道,005龙山街道,006龙江街道,007石竹街道,103海口镇,104城头镇,105南岭镇,106龙田镇,107江镜镇,108港头镇,109高山镇,110沙埔镇,111三山镇,112东瀚镇,113渔溪镇,114上迳镇,115新厝镇,116江阴镇,117东张镇,118镜洋镇,119一都镇\n350203:001厦港街道,003中华街道,005滨海街道,006鹭江街道,007开元街道,008梧村街道,009筼筜街道,010莲前街道,011嘉莲街道,012鼓浪屿街道\n350205:001海沧街道,002新阳街道,003嵩屿街道,004东孚街道\n350206:001湖里街道,002殿前街道,003禾山街道,004江头街道,005金山街道\n350211:001集美街道,002侨英街道,003杏林街道,004杏滨街道,102灌口镇,103后溪镇\n350212:001大同街道,002祥平街道,003新民街道,004西柯街道,005祥和街道,006新美街道,007美林街道,105莲花镇,107洪塘镇,109汀溪镇,110五显镇\n350213:001大嶝街道,002马巷街道,003民安街道,004凤翔街道,005新店街道,006金海街道,007香山街道,103新圩镇,111内厝镇\n350302:001龙桥街道,002凤凰山街道,003霞林街道,100常太镇,101华亭镇,102灵川镇,103东海镇\n350303:001涵东街道,002涵西街道,100三江口镇,101白塘镇,102国欢镇,103梧塘镇,104江口镇,105萩芦镇,106白沙镇,107庄边镇,108新县镇,200大洋乡\n350304:001镇海街道,002拱辰街道,100西天尾镇,101黄石镇,102新度镇,103北高镇\n350305:001笏石街道,101东庄镇,102忠门镇,103东埔镇,104东峤镇,105埭头镇,106平海镇,107南日镇,108湄洲镇,109山亭镇,110月塘镇\n350322:001鲤城街道,101枫亭镇,102榜头镇,103郊尾镇,104度尾镇,106赖店镇,107盖尾镇,108园庄镇,109大济镇,110龙华镇,111钟山镇,112游洋镇,113鲤南镇,200西苑乡,202石苍乡,203社硎乡,204书峰乡,205菜溪乡\n350404:001列东街道,002列西街道,003徐碧街道,004城关街道,005白沙街道,006富兴堡街道,007荆西街道,100陈大镇,101洋溪镇,102莘口镇,103岩前镇,200中村乡\n350405:001凤岗街道,002虬江街道,100青州镇,101夏茂镇,102高砂镇,103高桥镇,104富口镇,105大洛镇,200南霞乡,201南阳乡,202郑湖乡,203湖源乡\n350421:100雪峰镇,101盖洋镇,102胡坊镇,103瀚仙镇,200城关乡,201沙溪乡,202夏阳乡,203枫溪乡,204夏坊乡\n350423:100龙津镇,101嵩溪镇,102嵩口镇,103灵地镇,104长校镇,105赖坊镇,106林畲镇,201温郊乡,203田源乡,204沙芜乡,206余朋乡,208李家乡,209里田乡\n350424:100翠江镇,101泉上镇,102湖村镇,103石壁镇,104曹坊镇,105安远镇,106淮土镇,107安乐镇,108水茜镇,109城郊镇,110城南镇,202济村乡,204方田乡,207治平畲族乡,208中沙乡,209河龙乡\n350425:100均溪镇,101石牌镇,102上京镇,103广平镇,104桃源镇,105太华镇,106建设镇,107奇韬镇,108吴山镇,109华兴镇,110梅山镇,111文江镇,201屏山乡,203济阳乡,204武陵乡,205谢洋乡,208湖美乡,209前坪乡\n350426:100城关镇,101梅仙镇,102西滨镇,103洋中镇,104新阳镇,105管前镇,106西城镇,107尤溪口镇,108坂面镇,109联合镇,110中仙镇,201汤川乡,202溪尾乡,204台溪乡,206八字桥乡\n350428:100古镛镇,101万安镇,102高唐镇,103白莲镇,104黄潭镇,105水南镇,106光明镇,107南口镇,201漠源乡,203万全乡,204安仁乡,205大源乡,206余坊乡\n350429:100杉城镇,101朱口镇,102下渠镇,200新桥乡,201上青乡,202大田乡,203梅口乡,205开善乡,206大龙乡\n350430:100濉溪镇,101里心镇,102溪口镇,103均口镇,201伊家乡,202黄坊乡,203溪源乡,204客坊乡,205黄埠乡\n350481:001燕东街道,002燕西街道,003燕南街道,004燕北街道,100西洋镇,101贡川镇,102安砂镇,103小陶镇,104大湖镇,105曹远镇,106洪田镇,107槐南镇,202上坪乡,203罗坊乡,204青水畲族乡\n350502:001海滨街道,002临江街道,003鲤中街道,004开元街道,005浮桥街道,006江南街道,007金龙街道,008常泰街道\n350503:001东湖街道,002丰泽街道,003泉秀街道,004清源街道,005华大街道,006城东街道,007东海街道,008北峰街道,009临海街道\n350504:001万安街道,002双阳街道,100罗溪镇,101马甲镇,102河市镇,200虹山乡\n350505:001山腰街道,100南埔镇,101界山镇,102后龙镇,103峰尾镇,105前黄镇,106涂岭镇\n350521:100螺城镇,101螺阳镇,102黄塘镇,103紫山镇,104洛阳镇,105东园镇,106张坂镇,107崇武镇,108山霞镇,109涂寨镇,110东岭镇,111东桥镇,112净峰镇,113小岞镇,114辋川镇,200百崎回族乡\n350524:100凤城镇,101蓬莱镇,102湖头镇,103官桥镇,104剑斗镇,105城厢镇,106金谷镇,107龙门镇,108虎邱镇,109芦田镇,110感德镇,111魁斗镇,112西坪镇,113参内镇,114长卿镇,115龙涓镇,116尚卿镇,117蓝田镇,201白濑乡,202湖上乡,204大坪乡,208祥华乡,209桃舟乡,210福田乡\n350525:100桃城镇,101五里街镇,102一都镇,103下洋镇,104蓬壶镇,105达埔镇,106吾峰镇,107石鼓镇,108岵山镇,109东平镇,110湖洋镇,111坑仔口镇,112玉斗镇,113锦斗镇,114东关镇,115桂洋镇,116苏坑镇,117仙夹镇,200横口乡,201呈祥乡,202介福乡,204外山乡\n350526:100浔中镇,101龙浔镇,102三班镇,103龙门滩镇,104雷峰镇,105南埕镇,106水口镇,107赤水镇,108上涌镇,109葛坑镇,110盖德镇,111美湖镇,200杨梅乡,202汤头乡,204桂阳乡,206国宝乡,208大铭乡,209春美乡\n350581:001湖滨街道,002凤里街道,100灵秀镇,101宝盖镇,102蚶江镇,103祥芝镇,104鸿山镇,105锦尚镇,106永宁镇\n350582:001青阳街道,002梅岭街道,003西园街道,004罗山街道,005灵源街道,006新塘街道,101陈埭镇,102池店镇,103安海镇,104磁灶镇,105内坑镇,106紫帽镇,107东石镇,108永和镇,109英林镇,110金井镇,111龙湖镇,112深沪镇,113西滨镇\n350583:001溪美街道,002柳城街道,003美林街道,100省新镇,101仑苍镇,102东田镇,103英都镇,104翔云镇,105金淘镇,106诗山镇,107蓬华镇,108码头镇,109九都镇,110乐峰镇,111罗东镇,112梅山镇,113洪濑镇,114洪梅镇,115康美镇,116丰州镇,117霞美镇,118官桥镇,119水头镇,120石井镇,200眉山乡,201向阳乡\n350602:001东铺头街道,002西桥街道,003新桥街道,004巷口街道,005南坑街道,006通北街道,007芝山街道,008石亭街道,100浦南镇,101天宝镇\n350603:001东岳街道,002步文街道,003碧湖街道,004蓝田街道,005朝阳街道,006景山街道,103郭坑镇\n350604:001石码街道,100海澄镇,101角美镇,102白水镇,103浮宫镇,104程溪镇,105港尾镇,106九湖镇,107颜厝镇,108榜山镇,109紫泥镇,110东园镇,200东泗乡,201隆教畲族乡\n350605:100武安镇,101岩溪镇,102陈巷镇,103枋洋镇,200坂里乡\n350622:100云陵镇,101陈岱镇,102东厦镇,103莆美镇,104列屿镇,105火田镇,200下河乡,201马铺乡,202和平乡\n350623:100绥安镇,101旧镇镇,102佛昙镇,103赤湖镇,104杜浔镇,105霞美镇,106官浔镇,107石榴镇,108盘陀镇,109长桥镇,110前亭镇,111马坪镇,112深土镇,113六鳌镇,114沙西镇,115古雷镇,116大南坂镇,200南浦乡,201赤岭畲族乡,202湖西畲族乡,203赤土乡\n350624:100南诏镇,101四都镇,102梅岭镇,103桥东镇,104深桥镇,105太平镇,106霞葛镇,107官陂镇,108秀篆镇,109西潭镇,200金星乡,202白洋乡,203建设乡,204红星乡,205梅洲乡\n350626:100西埔镇,101樟塘镇,102康美镇,103杏陈镇,104陈城镇,105前楼镇,106铜陵镇\n350627:100山城镇,101丰田镇,102靖城镇,103龙山镇,104金山镇,105和溪镇,106奎洋镇,107梅林镇,108书洋镇,109船场镇,110南坑镇\n350628:100小溪镇,101山格镇,102文峰镇,103南胜镇,104坂仔镇,105安厚镇,106大溪镇,107霞寨镇,108九峰镇,109芦溪镇,200五寨乡,201国强乡,202崎岭乡,203长乐乡,204秀峰乡\n350629:100华丰镇,101丰山镇,102沙建镇,103新圩镇,104高安镇,105仙都镇,200高车乡,201马坑乡,203湖林乡\n350702:001梅山街道,002黄墩街道,003紫云街道,004四鹤街道,005水南街道,006水东街道,100来舟镇,101樟湖镇,102夏道镇,103西芹镇,104峡阳镇,105南山镇,106大横镇,107王台镇,108太平镇,109塔前镇,111洋后镇,112炉下镇,113茫荡镇,200巨口乡,202赤门乡\n350703:001潭城街道,002童游街道,003宝山街道,004崇阳街道,005崇泰街道,100将口镇,101徐市镇,102莒口镇,103麻沙镇,104黄坑镇,105水吉镇,106漳墩镇,107小湖镇,200崇雒乡,201书坊乡,202回龙乡\n350721:001双溪街道,101建西镇,102洋口镇,103元坑镇,105埔上镇,106大历镇,107大干镇,108仁寿镇,109郑坊镇,200洋墩乡,203岚下乡,204高阳乡\n350722:001南浦街道,002河滨街道,101富岭镇,102石陂镇,103临江镇,104仙阳镇,105水北街镇,106永兴镇,107忠信镇,108莲塘镇,109九牧镇,200万安乡,201古楼乡,202山下乡,203枫溪乡,204濠村乡,205管厝乡,206盘亭乡,207官路乡\n350723:100杭川镇,101寨里镇,102止马镇,103崇仁镇,104鸾凤镇,202李坊乡,203华桥乡,204司前乡\n350724:001松源街道,101郑墩镇,102渭田镇,200河东乡,201茶平乡,202旧县乡,203溪东乡,204花桥乡,205祖墩乡\n350725:001熊山街道,101东平镇,102石屯镇,103铁山镇,104镇前镇,200星溪乡,201外屯乡,202杨源乡,203澄源乡,204岭腰乡\n350781:001昭阳街道,002通泰街道,003水北街道,004晒口街道,100城郊镇,101水北镇,102下沙镇,103卫闽镇,104沿山镇,105拿口镇,106洪墩镇,107大埠岗镇,108和平镇,109肖家坊镇,110大竹镇,111吴家塘镇,200桂林乡,201张厝乡,202金坑乡\n350782:001崇安街道,002新丰街道,003武夷街道,101星村镇,102兴田镇,103五夫镇,201上梅乡,202吴屯乡,203岚谷乡,204洋庄乡\n350783:001建安街道,002通济街道,003瓯宁街道,004芝山街道,100徐墩镇,101吉阳镇,102房道镇,103南雅镇,104迪口镇,105小桥镇,106玉山镇,107东游镇,108东峰镇,109小松镇,200顺阳乡,201水源乡,202川石乡,203龙村乡\n350802:001东城街道,002南城街道,003西城街道,004中城街道,005西陂街道,006曹溪街道,007东肖街道,008龙门街道,009铁山街道,010北城街道,100红坊镇,101适中镇,102雁石镇,103白沙镇,104万安镇,105大池镇,106小池镇,107江山镇,108苏坂镇,109岩山镇\n350803:001凤城街道,101坎市镇,102下洋镇,103湖雷镇,104高陂镇,105抚市镇,106湖坑镇,107培丰镇,108龙潭镇,109峰市镇,110城郊镇,111仙师镇,112虎岗镇,113堂堡镇,114岐岭镇,115高头镇,116洪山镇,117金砂镇,201西溪乡,205湖山乡,207古竹乡,209合溪乡,211大溪乡,212陈东乡\n350821:100汀州镇,101大同镇,102古城镇,103新桥镇,104馆前镇,105童坊镇,106河田镇,107南山镇,108濯田镇,109四都镇,110涂坊镇,111策武镇,112三洲镇,201铁长乡,202庵杰乡,204宣成乡,205红山乡,206羊牯乡\n350823:100临江镇,101临城镇,102中都镇,103蓝溪镇,104稔田镇,105白砂镇,106古田镇,107才溪镇,108南阳镇,109蛟洋镇,110旧县镇,111溪口镇,112湖洋镇,113太拔镇,114通贤镇,115下都镇,116茶地镇,202庐丰畲族乡,206泮境乡,211官庄畲族乡,212珊瑚乡\n350824:001平川街道,101中山镇,102岩前镇,103十方镇,104中堡镇,105桃溪镇,106城厢镇,107东留镇,108武东镇,109永平镇,110万安镇,111象洞镇,112湘店镇,113大禾镇,114中赤镇,203民主乡,204下坝乡\n350825:100莲峰镇,101北团镇,102姑田镇,103朋口镇,104莒溪镇,105新泉镇,106庙前镇,107文亨镇,108四堡镇,109林坊镇,110隔川镇,111宣和镇,200揭乐乡,201塘前乡,204罗坊乡,208曲溪乡,209赖源乡\n350881:001菁城街道,002桂林街道,100新桥镇,101双洋镇,102永福镇,103溪南镇,104和平镇,105拱桥镇,106象湖镇,107赤水镇,108西园镇,109南洋镇,110芦芝镇,203官田乡,204吾祠乡,205灵地乡\n350902:001蕉南街道,002蕉北街道,100城南镇,101漳湾镇,102七都镇,103八都镇,104九都镇,105霍童镇,106赤溪镇,107洋中镇,108飞鸾镇,109三都镇,110虎贝镇,200金涵畲族乡,201洪口乡,202石后乡\n350921:001松港街道,002松城街道,003松山街道,101长春镇,102牙城镇,103溪南镇,104沙江镇,105下浒镇,106三沙镇,200盐田畲族乡,201水门畲族乡,202崇儒畲族乡,203柏洋乡,204北壁乡,205海岛乡\n350922:001城西街道,002城东街道,101平湖镇,102大桥镇,103黄田镇,104鹤塘镇,105杉洋镇,106凤都镇,107水口镇,108大甲镇,201吉巷乡,203泮洋乡,204凤埔乡,205卓洋乡\n350923:100古峰镇,101双溪镇,102代溪镇,103长桥镇,104棠口镇,200屏城乡,202甘棠乡,203熙岭乡,204路下乡,205寿山乡,206岭下乡\n350924:100鳌阳镇,101斜滩镇,102南阳镇,103武曲镇,104犀溪镇,105平溪镇,106凤阳镇,107清源镇,200大安乡,201坑底乡,203竹管垅乡,205芹洋乡,206托溪乡,209下党乡\n350925:100狮城镇,101咸村镇,102浦源镇,103七步镇,104李墩镇,105纯池镇,200泗桥乡,201礼门乡,202玛坑乡\n350926:100双城镇,101富溪镇,200城郊乡,201乍洋乡,202东源乡,203黄柏乡,204宅中乡,205楮坪乡,206英山乡\n350981:001城南街道,002城北街道,003阳头街道,004罗江街道,100赛岐镇,101穆阳镇,102上白石镇,103潭头镇,104社口镇,105晓阳镇,106溪潭镇,107甘棠镇,108下白石镇,109溪尾镇,110溪柄镇,111湾坞镇,112城阳镇,201坂中畲族乡,202范坑乡,203穆云畲族乡,204康厝畲族乡,206松罗乡\n350982:001桐山街道,002桐城街道,003山前街道,004龙安街道,100贯岭镇,101前岐镇,102沙埕镇,103店下镇,104太姥山镇,105磻溪镇,106白琳镇,107点头镇,108管阳镇,109嵛山镇,200硖门畲族乡,201叠石乡,202佳阳畲族乡\n360102:014董家窑街道,015滕王阁街道,016百花洲街道,017墩子塘街道,020大院街道,022豫章街道,023彭家桥街道,100扬子洲镇\n360103:014南浦街道,016绳金塔街道,018南站街道,019朝阳洲街道,021广润门街道,023丁公路街道,024桃源街道,025朝农街道,026桃花街道,027九洲街道\n360104:006三家店街道,007洪都街道,008岱山街道,009徐家坊街道,010京山街道,100青云谱镇\n360111:001青山路街道,002上海路街道,003南钢街道,004站东街道,101罗家镇,103湖坊镇,104塘山镇,106京东镇\n360112:001站前街道,002幸福街道,003蛟桥街道,004长堎街道,005欣悦湖街道,101石岗镇,102松湖镇,103望城镇,104樵舍镇,105象山镇,106乐化镇,107西山镇,108溪霞镇,109联圩镇,110石埠镇,112梅岭镇,113太平镇,114罗亭镇,115招贤镇,117大塘坪镇,200昌邑乡,201南矶乡,203金桥乡,205铁河乡\n360113:001沙井街道,002卫东街道,003生米街道,004凤凰洲街道,005红角洲街道,006九龙湖街道,007龙兴街道,101流湖镇,102厚田镇\n360121:001八月湖街道,002莲塘街道,003银三角街道,004东新街道,101向塘镇,102三江镇,103广福镇,104塘南镇,105幽兰镇,106蒋巷镇,107武阳镇,108冈上镇,109昌东镇,110麻丘镇,200黄马乡,201富山乡,202泾口乡,204南新乡,205八一乡,206塔城乡\n360123:001龙津街道,101万埠镇,102石鼻镇,103鼎湖镇,104长埠镇,105东阳镇,106黄洲镇,201乔乐乡,202长均乡,204新民乡\n360124:001民和街道,002云桥街道,101温圳镇,102李渡镇,104张公镇,105梅庄镇,106架桥镇,107罗溪镇,109前坊镇,111文港镇,112钟陵镇,113池溪镇,114下埠集镇,201白圩乡,205泉岭乡,210三里乡,211七里乡,213三阳集乡\n360202:001新枫街道,002西郊街道,003吕蒙街道,101鲇鱼山镇,103丽阳镇,201荷塘乡\n360203:001珠山街道,003里村街道,004新村街道,005石狮埠街道,006新厂街道,007昌江街道,008周路口街道,009昌河街道,010太白园街道,011竟成街道\n360222:001新平街道,002罗家桥街道,101鹅湖镇,102经公桥镇,103蛟潭镇,104湘湖镇,105瑶里镇,106洪源镇,107寿安镇,108三龙镇,109峙滩镇,202王港乡,203臧湾乡,208黄坛乡,210兴田乡,212江村乡,214勒功乡,215西湖乡\n360281:001塔山街道,002洎阳街道,003后港街道,004接渡街道,101镇桥镇,102乐港镇,103涌山镇,104众埠镇,107礼林镇,109塔前镇,110双田镇,111临港镇,112高家镇,113名口镇,114浯口镇,115洪岩镇,116十里岗镇,205鸬鹚乡\n360302:001八一街道,002凤凰街道,003丹江街道,004后埠街道,005东大街道,006白源街道,007横龙街道,008光丰街道,101高坑镇,102安源镇,103青山镇,105五陂镇\n360313:001峡山口街道,100湘东镇,101荷尧镇,102老关镇,103下埠镇,104排上镇,105东桥镇,106麻山镇,107腊市镇,201白竺乡,203广寒寨乡\n360321:100琴亭镇,101坊楼镇,102升坊镇,104良坊镇,105路口镇,204神泉乡,205三板桥乡,206南岭乡,207荷塘乡,209高洲乡,210六市乡,213湖上乡,215闪石乡\n360322:100上栗镇,101桐木镇,102福田镇,103金山镇,104彭高镇,105赤山镇,200长平乡,201东源乡,203鸡冠山乡,204杨岐乡\n360323:100芦溪镇,101宣风镇,102上埠镇,103银河镇,104南坑镇,105麻田镇,200长丰乡,201新泉乡,203万龙山乡,204张佳坊乡,206源南乡\n360402:001十里街道,002五里街道,003七里湖街道,101威家镇,102新港镇,103莲花镇,105赛阳镇,106姑塘镇,202虞家河乡,203高垅乡\n360403:001甘棠街道,002湓浦街道,004人民路街道,005白水湖街道,006金鸡坡街道,008滨兴街道,009向阳街道,010八里湖街道\n360404:001沙河街道,002狮子街道,003城门街道,004岳师街道,005赛城湖街道,101马回岭镇,102江洲镇,103城子镇,104港口街镇,105新合镇,202涌泉乡,203新塘乡,208岷山乡,209永安乡\n360423:001豫宁街道,100新宁镇,101罗坪镇,102泉口镇,103鲁溪镇,104澧溪镇,105船滩镇,106石门楼镇,108宋溪镇,200大洞乡,201横路乡,202官莲乡,203巾口乡,206甫田乡,207石渡乡,208清江乡,209上汤乡,211东林乡,212罗溪乡,214杨洲乡\n360424:100义宁镇,101太阳升镇,102全丰镇,103白岭镇,104古市镇,105大桥镇,106渣津镇,107杭口镇,108马坳镇,109溪口镇,110港口镇,111上奉镇,112何市镇,113黄港镇,114黄沙镇,115山口镇,116四都镇,117西港镇,118宁州镇,200路口乡,201黄龙乡,202上衫乡,203余塅乡,204水源乡,205石坳乡,206东港乡,207上杭乡,210新湾乡,211布甲乡,212大椿乡,213庙岭乡,214竹坪乡,215征村乡,216漫江乡,217复原乡,218黄坳乡\n360425:001丰安街道,100涂埠镇,101吴城镇,102柘林镇,103虬津镇,104艾城镇,105滩溪镇,106白槎镇,107梅棠镇,108三溪桥镇,109燕坊镇,110马口镇,200三角乡,201九合乡,203立新乡,205江上乡\n360426:100蒲亭镇,101聂桥镇,102车桥镇,103丰林镇,104吴山镇,201宝塔乡,202河东乡,204高塘乡,205林泉乡,208磨溪乡,209爱民乡,211邹桥乡,212塘山乡\n360428:100都昌镇,101周溪镇,102三汊港镇,103中馆镇,104大沙镇,105万户镇,106南峰镇,107土塘镇,108大港镇,109蔡岭镇,110徐埠镇,111左里镇,200和合乡,201阳峰乡,202西源乡,203芗溪乡,204狮山乡,207鸣山乡,210春桥乡,211苏山乡,212多宝乡,213汪墩乡,215北山乡,216大树乡\n360429:100双钟镇,101流泗镇,102马影镇,103武山镇,104城山镇,105均桥镇,106凰村镇,107流芳镇,200大垅乡,202张青乡,205付垅乡,208舜德乡\n360430:100龙城镇,101棉船镇,102马垱镇,104芙蓉墩镇,105定山镇,106天红镇,107杨梓镇,108东升镇,109瀼溪镇,110黄花镇,201太平关乡,203浩山乡,206黄岭乡\n360481:001湓城街道,002桂林街道,003赛湖街道,101码头镇,102白杨镇,103南义镇,104横港镇,105范镇,106肇陈镇,107高丰镇,108夏畈镇,205乐园乡,206洪一乡,207花园乡,208洪下乡,209武蛟乡,211黄金乡,212南阳乡,213横立山乡\n360482:001茶山街道,100甘露镇,101江益镇,202金湖乡,203泽泉乡,204苏家垱乡\n360483:100南康镇,101蛟塘镇,102白鹿镇,103星子镇,104温泉镇,105华林镇,106横塘镇,107牯岭镇,108海会镇,200蓼南乡\n360502:001城南街道,002城北街道,003袁河街道,004新钢街道,005孔目江街道,101罗坊镇,102水北镇,103良山镇,105姚圩镇,106下村镇,107珠珊镇,109观巢镇,110欧里镇,111河下镇,112水西镇,113鹄山镇,114人和镇,202南安乡,206新溪乡,211界水乡,212九龙山乡\n360521:001钤东街道,002钤西街道,100分宜镇,101杨桥镇,102湖泽镇,104双林镇,105钤山镇,107洋江镇,108凤阳镇,109操场镇,204洞村乡,205高岚乡\n360602:001江边街道,002交通街道,003东湖街道,004梅园街道,005白露街道,006四青街道,007夏埠街道,101童家镇\n360603:001邓埠街道,002龙岗街道,101锦江镇,102画桥镇,103潢溪镇,104中童镇,105马荃镇,106春涛镇,200黄庄乡,201平定乡,202杨溪乡,203洪湖乡,204刘家站乡\n360681:001雄石街道,002东门街道,003花园街道,004江北街道,103塘湾镇,104泗沥镇,105河潭镇,106志光镇,107鸿塘镇,108冷水镇,109文坊镇,110金屯镇,111流口镇,112罗河镇,113周坊镇,114滨江镇,115天禄镇,116雷溪镇,117上清镇,118龙虎山镇,201白田乡,206耳口乡,208樟坪畲族乡,210彭湾乡\n360702:001赣江街道,002解放街道,003南外街道,004东外街道,005黄金岭街道,006水南街道,007章江街道,101沙石镇,102水东镇,105沙河镇,106水西镇,107蟠龙镇,108湖边镇,109潭东镇,110潭口镇\n360703:001蓉江街道,002东山街道,003南水街道,100唐江镇,101凤岗镇,102横市镇,103龙岭镇,104龙回镇,105镜坝镇,106龙华镇,107三江镇,108太窝镇,109朱坊镇,200浮石乡,201横寨乡,206十八塘乡,207麻双乡,208大坪乡,209坪市乡,210隆木乡,211赤土畲族乡\n360704:001梅林街道,101王母渡镇,102沙地镇,103江口镇,104田村镇,105南塘镇,106茅店镇,107吉埠镇,108五云镇,109湖江镇,110储潭镇,111韩坊镇,200阳埠乡,202大埠乡,203长洛乡,204大田乡,207石芫乡,208三溪乡,209白鹭乡\n360722:100嘉定镇,101大塘埠镇,102古陂镇,103大桥镇,104新田镇,105安西镇,106小江镇,107铁石口镇,108大阿镇,109油山镇,110小河镇,111西牛镇,112正平镇,200虎山乡,201崇仙乡,202万隆乡\n360723:100南安镇,101新城镇,102池江镇,103青龙镇,104樟斗镇,105黄龙镇,106吉村镇,107左拔镇,200浮江乡,201内良乡,202河洞乡\n360724:100东山镇,101陡水镇,102社溪镇,103营前镇,104黄埠镇,105寺下镇,200梅水乡,201油石乡,202安和乡,204双溪乡,205水岩乡,206平富乡,207五指峰乡,208紫阳乡\n360725:100横水镇,102扬眉镇,103过埠镇,104铅厂镇,105长龙镇,106关田镇,200龙勾乡,202杰坝乡,203金坑乡,204思顺乡,205麟潭乡,206上堡乡,207聂都乡,208文英乡,209乐洞乡,210丰州乡\n360726:100欣山镇,101孔田镇,102版石镇,103天心镇,104龙布镇,105鹤子镇,106三百山镇,107车头镇,200镇岗乡,201凤山乡,202新龙乡,203蔡坊乡,204重石乡,205长沙乡,206浮槎乡,207双芫乡,208塘村乡,209高云山乡\n360728:100历市镇,101岿美山镇,102老城镇,103天九镇,104龙塘镇,105岭北镇,106鹅公镇\n360729:100城厢镇,101大吉山镇,102陂头镇,103金龙镇,104南迳镇,105龙源坝镇,200中寨乡,201社迳乡,202龙下乡\n360730:001梅江街道,002翠微街道,101青塘镇,102长胜镇,103黄陂镇,104赖村镇,105固村镇,106石上镇,107东山坝镇,108洛口镇,109小布镇,110黄石镇,111田头镇,112竹笮镇,201对坊乡,202固厚乡,203田埠乡,204会同乡,205湛田乡,206安福乡,207东韶乡,208蔡江乡,209大沽乡,210肖田乡,211钓峰乡\n360731:100贡江镇,101铁山垅镇,102盘古山镇,103祁禄山镇,104银坑镇,105罗坳镇,106禾丰镇,107岭背镇,108梓山镇,109葛坳镇,200罗江乡,201小溪乡,202利村乡,203新陂乡,204靖石乡,205黄麟乡,206沙心乡,207宽田乡,209桥头乡,210马安乡,211仙下乡,212车溪乡,213段屋乡\n360732:100潋江镇,101江背镇,102古龙岗镇,103梅窖镇,104高兴镇,105良村镇,106龙口镇,107城岗镇,108永丰镇,200兴江乡,201樟木乡,202东村乡,203兴莲乡,204杰村乡,205社富乡,206埠头乡,208隆坪乡,209均村乡,210茶园乡,211崇贤乡,212枫边乡,213南坑乡,215方太乡,216鼎龙乡,217长冈乡\n360733:100文武坝镇,101筠门岭镇,102西江镇,103周田镇,104麻州镇,105庄口镇,201清溪乡,202右水乡,203高排乡,204晓龙乡,205珠兰乡,206洞头乡,207中村乡,208站塘乡,209永隆乡,210富城乡,211小密乡,213庄埠乡,214白鹅乡\n360734:100长宁镇,101晨光镇,102留车镇,103南桥镇,104吉潭镇,105澄江镇,106桂竹帽镇,200文峰乡,201三标乡,202菖蒲乡,203龙廷乡,204丹溪乡,205项山乡,206水源乡,207罗珊乡\n360735:100琴江镇,101小松镇,102屏山镇,103横江镇,104高田镇,105赣江源镇,200木兰乡,201丰山乡,202大由乡,203龙岗乡,204珠坑乡\n360781:001象湖街道,002红旗街道,101壬田镇,102谢坊镇,103沙洲坝镇,104瑞林镇,105九堡镇,106武阳镇,107叶坪镇,201日东乡,202黄柏乡,203大柏地乡,204丁陂乡,205冈面乡,206万田乡,207云石山乡,208泽覃乡,209拔英乡\n360783:100龙南镇,101武当镇,102杨村镇,103汶龙镇,104程龙镇,105关西镇,106里仁镇,107渡江镇,108九连山镇,109东江镇,200桃江乡,202临塘乡,203南亨乡,204夹湖乡\n360802:001古南镇街道,002永叔街道,003文山街道,004习溪桥街道,005北门街道,006白塘街道,007禾埠街道,101兴桥镇,102樟山镇,103长塘镇,104曲濑镇\n360803:001河东街道,002滨江街道,101天玉镇,102值夏镇,103新圩镇,104文陂镇,105富滩镇,108富田镇,203东固畲族乡\n360821:001高新街道,002金鸡湖街道,100敦厚镇,101永阳镇,102天河镇,103横江镇,104固江镇,105万福镇,106永和镇,107桐坪镇,108梅塘镇,113油田镇,114敖城镇,115凤凰镇,116浬田镇,200北源乡,201大冲乡,207登龙乡,208安塘乡,209官田乡,211指阳乡\n360822:100文峰镇,101阜田镇,102八都镇,103水南镇,104枫江镇,105金滩镇,106白沙镇,107白水镇,108盘谷镇,109双村镇,110醪桥镇,111乌江镇,112丁江镇,113黄桥镇,114螺田镇,200尚贤乡,203水田乡,207冠山乡\n360823:100水边镇,101马埠镇,102巴邱镇,103仁和镇,104砚溪镇,105罗田镇,200桐林乡,201福民乡,203戈坪乡,204金江乡,205金坪民族乡\n360824:001洋峰街道,100金川镇,101三湖镇,102大洋洲镇,103七琴镇,105麦斜镇,106界埠镇,107溧江镇,201桃溪乡,202城上乡,203潭丘乡,204神政桥乡,205沂江乡,207荷浦乡\n360825:100恩江镇,101藤田镇,102石马镇,103沙溪镇,104坑田镇,105沿陂镇,106古县镇,107瑶田镇,200佐龙乡,202八江乡,204潭城乡,205鹿冈乡,206七都乡,208陶唐乡,210中村乡,211上溪乡,213潭头乡,214三坊乡,215上固乡,216君埠乡,217龙冈畲族乡\n360826:101桥头镇,102禾市镇,103螺溪镇,105苏溪镇,106马市镇,107塘洲镇,108冠朝镇,109沙村镇,110小龙镇,111苑前镇,112万合镇,114澄江镇,115老营盘镇,116灌溪镇,117沿溪镇,200石山乡,201南溪乡,203上模乡,204水槎乡,205上圯乡,207中龙乡\n360827:100泉江镇,101雩田镇,102碧洲镇,103草林镇,104堆子前镇,105左安镇,106高坪镇,107大汾镇,108衙前镇,109禾源镇,110汤湖镇,111枚江镇,112珠田镇,113巾石镇,204大坑乡,208双桥乡,209新江乡,210五斗江乡,212西溪乡,213南江乡,214黄坑乡,219戴家埔乡,220营盘圩乡\n360828:100芙蓉镇,101五丰镇,102枧头镇,103窑头镇,104百嘉镇,105高陂镇,106潞田镇,107沙坪镇,108夏造镇,201韶口乡,202罗塘乡,205弹前乡,206武术乡,207宝山乡,208涧田乡,209顺峰乡\n360829:100平都镇,101浒坑镇,102洲湖镇,103横龙镇,104枫田镇,105洋溪镇,106严田镇,107羊狮慕镇,201竹江乡,202瓜畲乡,203钱山乡,204赤谷乡,206山庄乡,207洋门乡,209金田乡,210彭坊乡,214寮塘乡,215甘洛乡,216章庄乡\n360830:001三月坪街道,100禾川镇,102石桥镇,104澧田镇,105龙门镇,106沙市镇,107文竹镇,108埠前镇,109怀忠镇,110高桥楼镇,111龙源口镇,201坳南乡,204才丰乡,205烟阁乡,207在中乡,208三湾乡,210台岭乡,211龙田乡,212高溪乡,213莲洲乡,214高市乡,216象形乡,217芦溪乡,218曲白乡\n360881:002红星街道,100厦坪镇,102古城镇,103新城镇,105茨坪镇,106拿山镇,107碧溪镇,108茅坪镇,109龙市镇,110罗浮镇,201黄垇乡,208葛田乡,210睦村乡,211东上乡,212光明乡,213柏露乡\n360902:001灵泉街道,002金园街道,003秀江街道,004湛郎街道,005珠泉街道,006化成街道,007凤凰街道,008官园街道,009下浦街道,010新康府街道,100彬江镇,101西村镇,102金瑞镇,103温汤镇,104三阳镇,105慈化镇,106天台镇,107洪塘镇,108渥江镇,109新坊镇,114寨下镇,115芦村镇,116湖田镇,117新田镇,118南庙镇,119竹亭镇,120水江镇,121辽市镇,122洪江镇,209楠木乡,216柏木乡,219飞剑潭乡\n360921:100冯川镇,101上富镇,102干洲镇,103罗市镇,104赤田镇,105宋埠镇,106澡下镇,107甘坊镇,108会埠镇,109赤岸镇,206仰山乡,207澡溪乡,210柳溪乡\n360922:001康乐街道,101株潭镇,102黄茅镇,103潭埠镇,104双桥镇,105高村镇,106罗城镇,107三兴镇,108高城镇,109白良镇,200鹅峰乡,201马步乡,204赤兴乡,205岭东乡,206白水乡,207仙源乡,214茭湖乡\n360923:001敖阳街道,002锦阳街道,101田心镇,102徐家渡镇,103锦江镇,104泗溪镇,105南港镇,107翰堂镇,108敖山镇,109新界埠镇,110蒙山镇,201芦洲乡,202塔下乡,206镇渡乡,207野市乡,208墨山乡\n360924:100新昌镇,101潭山镇,102棠浦镇,103新庄镇,104芳溪镇,105石市镇,106澄塘镇,107黄岗镇,108黄垦镇,202花桥乡,203同安乡,204天宝乡,208桥西乡\n360925:100双溪镇,101宝峰镇,102高湖镇,103璪都镇,104仁首镇,105官庄镇,200香田乡,202水口乡,205中源乡,207雷公尖乡,208三爪仑乡\n360926:100永宁镇,101温泉镇,102棋坪镇,103排埠镇,104三都镇,105大塅镇,200高桥乡,201港口乡,202带溪乡\n360981:001剑光街道,002剑南街道,003河洲街道,006尚庄街道,007孙渡街道,008龙津洲街道,101曲江镇,103泉港镇,104上塘镇,106小港镇,107拖船镇,108荣塘镇,109秀市镇,110张巷镇,111石滩镇,112白土镇,113袁渡镇,114丽村镇,115铁路镇,116淘沙镇,117梅林镇,118隍城镇,119董家镇,120杜市镇,121桥东镇,123洛市镇,128荷湖镇,205蕉坑乡,210筱塘乡,211段潭乡,212同田乡,214湖塘乡,217石江乡\n360982:001淦阳街道,002鹿江街道,003福城街道,005张家山街道,006大桥街道,101临江镇,102永泰镇,103黄土岗镇,104经楼镇,105昌傅镇,106店下镇,108阁山镇,109刘公庙镇,110观上镇,111义成镇,200中洲乡,204洲上乡,207洋湖乡,209吴城乡\n360983:001瑞州街道,002筠阳街道,100荷岭镇,101八景镇,102新街镇,103灰埠镇,104建山镇,105独城镇,106石脑镇,107黄沙岗镇,108杨圩镇,109大城镇,110相城镇,111蓝坊镇,112太阳镇,113田南镇,114祥符镇,115伍桥镇,116龙潭镇,117村前镇,118华林山镇,213汪家圩乡,216上湖乡\n361002:001青云街道,002六水桥街道,003文昌街道,004荆公路街道,005西大街街道,006城西街道,007钟岭街道,101抚北镇,102上顿渡镇,103唱凯镇,104温泉镇,105高坪镇,106腾桥镇,107龙溪镇,108孝桥镇,109崇岗镇,110罗针镇,111云山镇,112罗湖镇,113大岗镇,114青泥镇,115太阳镇,116秋溪镇,117东馆镇,118荣山镇,119展坪镇,200河埠乡,201茅排乡,203湖南乡,205七里岗乡,206鹏田乡,209连城乡,210嵩湖乡,212桐源乡\n361003:001金峰街道,100孝岗镇,101小璜镇,102圩上桥镇,103马圩镇,104詹圩镇,105岗上积镇,106杨桥殿镇,107王桥镇,108黎圩镇,109红星镇,200珀玕乡,201邓家乡,202虎圩乡,203瑶圩乡\n361021:100建昌镇,101上唐镇,102洪门镇,103株良镇,104里塔镇,105龙湖镇,106沙洲镇,107新丰街镇,108万坊镇,109徐家镇,201天井源乡,203浔溪乡\n361022:100日峰镇,101宏村镇,102洵口镇,103熊村镇,104德胜镇,105龙安镇,106华山镇,200潭溪乡,201荷源乡,202厚村乡,204湖坊乡,205中田乡,206樟溪乡,207西城乡,208社苹乡\n361023:100琴城镇,101太和镇,102白舍镇,103洽湾镇,104桑田镇,105市山镇,106紫霄镇,203三溪乡,205东坪乡,206莱溪乡,208太源乡,209傅坊乡\n361024:100巴山镇,101相山镇,102航埠镇,103孙坊镇,104河上镇,105礼陂镇,106马鞍镇,200石庄乡,201六家桥乡,202白路乡,203三山乡,204白陂乡,205桃源乡,206许坊乡,207郭圩乡\n361025:100鳌溪镇,101公溪镇,102戴坊镇,103牛田镇,104招携镇,105龚坊镇,106山砀镇,107增田镇,108万崇镇,109流坑镇,200湖溪乡,201罗陂乡,202湖坪乡,203金竹畲族乡,204南村乡,205谷岗乡\n361026:100凤冈镇,101棠阴镇,102黄陂镇,103东陂镇,104梨溪镇,105二都镇,106中港镇,107桃陂镇,200新丰乡,201神岗乡,202圳口乡,203南源乡\n361027:100秀谷镇,101浒湾镇,102双塘镇,104何源镇,105合市镇,106琅琚镇,107左坊镇,108对桥镇,200黄通乡,202陆坊乡,203陈坊积乡,204琉璃乡,205石门乡\n361028:001泸阳街道,100鹤城镇,101马头山镇,102高阜镇,103嵩市镇,104乌石镇,105高田镇\n361030:100旴江镇,101头陂镇,103赤水镇,104驿前镇,105甘竹镇,106塘坊镇,200千善乡,201水南圩乡,202长桥乡,204杨溪乡,205尖峰乡\n361102:001东市街道,002西市街道,003水南街道,004灵溪街道,005北门街道,006茅家岭街道,101沙溪镇,102朝阳镇,103秦峰镇\n361103:001芦林街道,002永丰街道,003丰溪街道,004大石街道,005下溪街道,101五都镇,102洋口镇,103横山镇,104桐畈镇,105湖丰镇,106大南镇,107排山镇,108毛村镇,109枧底镇,110泉波镇,111壶峤镇,113霞峰镇,115吴村镇,116沙田镇,117铜钹山镇,210东阳乡,213嵩峰乡,218少阳乡\n361104:001罗桥街道,002旭日街道,003兴园街道,100田墩镇,101上泸镇,102华坛山镇,103茶亭镇,104皂头镇,105四十八镇,106枫岭头镇,107煌固镇,108花厅镇,109五府山镇,110郑坊镇,200望仙乡,201石人乡,202清水乡,203石狮乡,204湖村乡,205董团乡,206尊桥乡,207应家乡,208黄沙岭乡,209铁山乡\n361123:001冰溪街道,002文成街道,101仙岩镇,102下镇镇,103岩瑞镇,105临湖镇,106双明镇,107樟村镇,108横街镇,110紫湖镇,111必姆镇,112枫林镇,200下塘乡,201四股桥乡,203南山乡,205怀玉乡,207六都乡,209三清乡\n361124:100河口镇,101永平镇,102石塘镇,103湖坊镇,104鹅湖镇,107武夷山镇,108汪二镇,109葛仙山镇,200陈坊乡,205虹桥乡,206新滩乡,214稼轩乡,215英将乡,216紫溪乡,217太源畲族乡,218天柱山乡,219篁碧畲族乡\n361125:001兴安街道,100岑阳镇,101葛源镇,200姚家乡,202莲荷乡,203司铺乡,204港边乡,205龙门畈乡,206青板乡\n361126:001桃源街道,002花亭街道,003南岩街道,004弋江街道,101漆工镇,102港口镇,103曹溪镇,104樟树墩镇,105圭峰镇,106叠山镇,108朱坑镇,109三县岭镇,110旭光镇,201湾里乡,202葛溪乡,203清湖乡,207中畈乡\n361127:100玉亭镇,101瑞洪镇,102黄金埠镇,103石口镇,104古埠镇,105九龙镇,106乌泥镇,107杨埠镇,108社赓镇,200康山乡,202东塘乡,204大塘乡,207鹭鸶港乡,208三塘乡,211洪家嘴乡,212白马桥乡,213江埠乡,215枫港乡,216大溪乡,220梅港乡\n361128:001饶州街道,100鄱阳镇,101石门街镇,102田畈街镇,103谢家滩镇,104四十里街镇,105双港镇,106古县渡镇,107饶埠镇,108油墩街镇,109乐丰镇,110饶丰镇,111金盘岭镇,112高家岭镇,113凰岗镇,202侯家岗乡,203莲花山乡,204银宝湖乡,207响水滩乡,208鸦鹊湖乡,210柘港乡,212枧田街乡,215游城乡,216珠湖乡,218白沙洲乡,219团林乡,222昌洲乡,228芦田乡,230三庙前乡,231莲湖乡\n361129:100陈营镇,102青云镇,103梓埠镇,104大源镇,105裴梅镇,106石镇镇,200湖云乡,201齐埠乡,203汪家乡,205上坊乡,206苏桥乡,212珠田乡\n361130:001蚺城街道,100紫阳镇,101清华镇,102秋口镇,103江湾镇,105思口镇,106中云镇,107赋春镇,108镇头镇,109许村镇,110太白镇,201溪头乡,202段莘乡,207浙源乡,208沱川乡,209大鄣山乡,211珍珠山乡\n361181:001银城街道,002新营街道,003香屯街道,004铜矿街道,101泗洲镇,102花桥镇,103绕二镇,105海口镇,106新岗山镇,107大茅山镇,200黄柏乡,201万村乡,202张村乡,205昄大乡,206李宅乡,207龙头山乡\n370102:001解放路街道,002千佛山街道,003趵突泉街道,004泉城路街道,005大明湖街道,006东关街道,007文化东路街道,008建筑新村街道,009甸柳新村街道,011燕山街道,013姚家街道,014智远街道,015龙洞街道,016舜华路街道\n370103:002大观园街道,003杆石桥街道,004四里村街道,006魏家庄街道,008二七新村街道,009七里山街道,010六里山街道,012舜玉路街道,014泺源街道,015王官庄街道,016舜耕街道,017白马山街道,018七贤街道,019十六里河街道,020兴隆街道,021党家街道,022陡沟街道\n370104:001振兴街街道,002中大槐树街道,003道德街街道,004西市场街道,005五里沟街道,006营市街街道,007青年公园街道,008南辛庄街道,009段店北路街道,010张庄路街道,011匡山街道,012美里湖街道,013兴福街道,014玉清湖街道,015腊山街道,016吴家堡街道\n370105:001无影山街道,003天桥东街街道,004工人新村北村街道,005工人新村南村街道,006堤口路街道,007北坦街道,009制锦市街道,010宝华街街道,011官扎营街道,012纬北路街道,013药山街道,014北园街道,015泺口街道,016桑梓店街道,017大桥街道\n370112:001山大路街道,002洪家楼街道,003东风街道,004全福街道,005荷花路街道,006鲍山街道,007唐冶街道,008临港街道,009华山街道,010王舍人街道,011郭店街道,012港沟街道,013遥墙街道,014巨野河街道,015孙村街道,016仲宫街道,017彩石街道,018董家街道,019柳埠街道,020唐王街道,021西营街道\n370113:001文昌街道,002崮云湖街道,003平安街道,004五峰山街道,005归德街道,006张夏街道,007万德街道,008孝里街道,107马山镇,108双泉镇\n370114:001明水街道,002双山街道,003枣园街道,004龙山街道,005埠村街道,006圣井街道,007普集街道,008绣惠街道,009相公庄街道,010文祖街道,011官庄街道,012曹范街道,013宁家埠街道,014高官寨街道,015白云湖街道,016刁镇街道,017黄河街道,105垛庄镇\n370115:001济阳街道,002济北街道,003孙耿街道,004回河街道,005崔寨街道,006太平街道,007垛石街道,008曲堤街道,103仁风镇,104新市镇\n370116:001凤城街道,002张家洼街道,003高庄街道,004鹏泉街道,005口镇街道,006羊里街道,007方下街道,008雪野街道,103牛泉镇,104苗山镇,106大王庄镇,107寨里镇,108杨庄镇,109茶业口镇,110和庄镇\n370117:001艾山街道,002里辛街道,003汶源街道,004颜庄街道,005辛庄街道\n370124:001榆山街道,002锦水街道,102东阿镇,103孝直镇,104孔村镇,105洪范池镇,106玫瑰镇,107安城镇\n370126:001许商街道,101殷巷镇,102怀仁镇,103玉皇庙镇,104龙桑寺镇,105郑路镇,106贾庄镇,108白桥镇,109孙集镇,110韩庙镇,111沙河镇,112张坊镇\n370202:001中山路街道,003台西街道,004云南路街道,006江苏路街道,009金口路街道,011观海路街道,012湛山街道,015八大峡街道,016八大关街道,017香港中路街道,018八大湖街道,019金湖路街道,020金门路街道,021珠海路街道\n370203:005辽宁路街道,010华阳路街道,011登州路街道,013宁夏路街道,014敦化路街道,015辽源路街道,016合肥路街道,017即墨路街道,018镇江路街道,019台东街道,020延安路街道,021大港街道,022小港街道,023浮山新区街道,024同安路街道,025洪山坡街道,026湖岛街道,027兴隆路街道,029杭州路街道,030瑞昌路街道,031四方街道,032阜新路街道,034水清沟街道,035洛阳路街道,036开平路街道,037郑州路街道,038河西街道,039海伦路街道,040双山街道\n370211:001黄岛街道,002辛安街道,003薛家岛街道,004长江路街道,005灵珠山街道,006红石崖街道,007胶南街道,008珠海街道,009隐珠街道,010滨海街道,011灵山卫街道,012铁山街道,013王台街道,014张家楼街道,100琅琊镇,101泊里镇,102大场镇,103大村镇,104六汪镇,107海青镇,108宝山镇,109藏马镇\n370212:001中韩街道,002沙子口街道,003王哥庄街道,004北宅街道,005金家岭街道\n370213:001振华路街道,003沧口街道,004兴华路街道,005兴城路街道,006李村街道,007虎山路街道,008浮山路街道,010湘潭路街道,011楼山街道,012世园街道,013九水街道\n370214:001城阳街道,002流亭街道,003夏庄街道,004惜福镇街道,005棘洪滩街道,006上马街道,007河套街道,008红岛街道\n370215:001环秀街道,002潮海街道,003通济街道,004北安街道,005龙山街道,006龙泉街道,007鳌山卫街道,008温泉街道,009蓝村街道,010灵山街道,011大信街道,115段泊岚镇,117移风店镇,121田横镇,122金口镇\n370281:001阜安街道,002中云街道,004三里河街道,007胶东街道,008胶北街道,009九龙街道,010胶西街道,011胶莱街道,102李哥庄镇,105铺集镇,108里岔镇,111洋河镇\n370283:002李园街道,004同和街道,005凤台街道,006白沙河街道,007东阁街道,102古岘镇,103仁兆镇,105南村镇,107蓼兰镇,109崔家集镇,110明村镇,112田庄镇,113新河镇,116大泽山镇,117旧店镇,125云山镇,126店子镇\n370285:001水集街道,002望城街道,006沽河街道,101姜山镇,102夏格庄镇,104院上镇,105日庄镇,106南墅镇,107河头店镇,108店埠镇,116马连庄镇\n370302:001般阳路街道,002松龄路街道,004钟楼街道,007将军路街道,101昆仑镇,102洪山镇,103罗村镇,104龙泉镇,105寨里镇,106岭子镇,108西河镇,116双杨镇,117太河镇\n370303:001车站街道,002公园街道,004和平街道,005科苑街道,006体育场街道,007湖田街道,008四宝山街道,009马尚街道,101南定镇,102沣水镇,104傅家镇,105中埠镇,107房镇镇\n370304:002城西街道,003城东街道,004山头街道,102域城镇,103白塔镇,106八陡镇,108石马镇,112池上镇,113博山镇,114源泉镇\n370305:001闻韶街道,002雪宫街道,003辛店街道,004稷下街道,005齐陵街道,100齐都镇,102皇城镇,103敬仲镇,104朱台镇,105凤凰镇,107金岭回族镇,108金山镇\n370306:001丝绸路街道,002大街街道,003青年路街道,004永安街街道,005城北路街道,100北郊镇,101南郊镇,102王村镇,103萌水镇,104商家镇\n370321:001索镇街道,002少海街道,101起凤镇,103田庄镇,104荆家镇,105马桥镇,107新城镇,109唐山镇,110果里镇\n370322:001田镇街道,002芦湖街道,101青城镇,102高城镇,103黑里寨镇,104唐坊镇,105常家镇,106花沟镇,108木李镇\n370323:001历山街道,002南麻街道,103东里镇,104悦庄镇,105西里镇,106大张庄镇,107中庄镇,108张家坡镇,109鲁村镇,110南鲁山镇,111燕崖镇,112石桥镇\n370402:001中心街街道,002各塔埠街道,003矿区街道,004文化路街道,005龙山路街道,006光明路街道,101税郭镇,102孟庄镇,103齐村镇,104永安镇,105西王庄镇\n370403:001临城街道,002兴仁街道,003兴城街道,004张范街道,005常庄街道,006新城街道,101沙沟镇,102周营镇,103邹坞镇,104陶庄镇\n370404:001坛山街道,002吴林街道,100古邵镇,101阴平镇,102底阁镇,103榴园镇,104峨山镇\n370405:001运河街道,101涧头集镇,102邳庄镇,103泥沟镇,104张山子镇,105马兰屯镇\n370406:001山城街道,101店子镇,102西集镇,103桑村镇,104北庄镇,105城头镇,106徐庄镇,107水泉镇,108冯卯镇,109凫城镇\n370481:001荆河街道,002龙泉街道,003北辛街道,004善南街道,005东沙河街道,101洪绪镇,102南沙河镇,103大坞镇,104滨湖镇,105级索镇,106西岗镇,107姜屯镇,108鲍沟镇,109张汪镇,110官桥镇,111柴胡店镇,112羊庄镇,113木石镇,114界河镇,115龙阳镇,116东郭镇\n370502:001文汇街道,002黄河路街道,003东城街道,004辛店街道,005胜利街道,006胜园街道,102牛庄镇,103六户镇,104史口镇,105龙居镇\n370503:001河口街道,002六合街道,100义和镇,101仙河镇,102孤岛镇,103新户镇\n370505:001垦利街道,002兴隆街道,100胜坨镇,101郝家镇,102永安镇,103黄河口镇,104董集镇\n370522:001利津街道,002凤凰城街道,101北宋镇,103陈庄镇,104汀罗镇,105盐窝镇,201明集乡,206刁口乡\n370523:001广饶街道,002乐安街道,003丁庄街道,101大王镇,106李鹊镇,107稻庄镇,108大码头镇,109花官镇,110陈官镇\n370602:001向阳街道,002东山街道,003毓璜顶街道,004通伸街道,005凤凰台街道,006奇山街道,007白石街道,008芝罘岛街道,009黄务街道,010只楚街道,011世回尧街道,012幸福街道\n370611:001清洋街道,002福新街道,003门楼街道,004东厅街道,005福莱山街道,006古现街道,008大季家街道,102高疃镇,103张格庄镇,104回里镇,111臧家庄镇\n370612:001宁海街道,002文化街道,004姜格庄街道,005大窑街道,006武宁街道,101观水镇,105龙泉镇,106玉林店镇,107水道镇,109高陵镇,110王格庄镇,111昆嵛镇,112莒格庄镇\n370613:001黄海路街道,002初家街道,003滨海路街道,004院格庄街道,005解甲庄街道,006莱山街道,007马山街道\n370614:001登州街道,002紫荆山街道,003新港街道,004蓬莱阁街道,005南王街道,006南长山街道,101刘家沟镇,102潮水镇,103大柳行镇,104小门家镇,105大辛店镇,106村里集镇,107北沟镇,108砣矶镇,201北长山乡,202黑山乡,203大钦岛乡,204小钦岛乡,205南隍城乡,206北隍城乡\n370681:001东莱街道,002龙港街道,003新嘉街道,004徐福街道,005东江街道,102黄山馆镇,103北马镇,104芦头镇,106下丁家镇,107七甲镇,108石良镇,109兰高镇,110诸由观镇\n370682:001城厢街道,002古柳街道,003龙旺庄街道,004冯格庄街道,005柏林庄街道,101沐浴店镇,102团旺镇,103穴坊镇,104羊郡镇,105姜疃镇,106万第镇,107照旺庄镇,108谭格庄镇,110河洛镇,111吕格庄镇,112高格庄镇,113大夼镇,114山前店镇\n370683:001文昌路街道,002永安路街道,003三山岛街道,004城港路街道,005文峰路街道,006金仓街道,101沙河镇,102朱桥镇,103郭家店镇,104金城镇,105平里店镇,106驿道镇,107程郭镇,108虎头崖镇,109柞村镇,110夏邱镇,111土山镇\n370685:001罗峰街道,002泉山街道,003梦芝街道,004温泉街道,005大秦家街道,101辛庄镇,102蚕庄镇,103金岭镇,104毕郭镇,105玲珑镇,106张星镇,108夏甸镇,109阜山镇,110齐山镇\n370686:001翠屏街道,002庄园街道,003松山街道,101观里镇,102蛇窝泊镇,103唐家泊镇,104桃村镇,105亭口镇,107寺口镇,108苏家店镇,109杨础镇,110西城镇,111官道镇,113庙后镇\n370687:001方圆街道,002东村街道,003凤城街道,004龙山街道,102留格庄镇,103盘石店镇,104郭城镇,105徐家店镇,106发城镇,107小纪镇,108行村镇,109辛安镇,110二十里店镇,112朱吴镇\n370702:001城关街道,002南关街道,003西关街道,004北关街道,005于河街道,006望留街道\n370703:001寒亭街道,002开元街道,003固堤街道,004高里街道,005朱里街道,006大家洼街道,007央子街道,008北城街道\n370704:001坊城街道,003凤凰街道,004坊安街道,005九龙街道,006黄旗堡街道,007王家庄街道,008太保庄街道,009郑公街道\n370705:001东关街道,002大虞街道,003梨园街道,004廿里堡街道,005潍州路街道,006北苑街道,007广文街道,008北海路街道,009新城街道,010清池街道\n370724:001城关街道,002东城街道,003冶源街道,004辛寨街道,101五井镇,104寺头镇,105九山镇,109蒋峪镇,112山旺镇,113柳山镇\n370725:016宝城街道,017宝都街道,018朱刘街道,020五图街道,107乔官镇,108鄌郚镇,110红河镇,112营丘镇\n370781:001王府街道,002益都街道,006云门山街道,008黄楼街道,100弥河镇,101王坟镇,103庙子镇,105邵庄镇,109高柳镇,111何官镇,113东夏镇,115谭坊镇\n370782:001密州街道,002龙都街道,003舜王街道,101枳沟镇,102贾悦镇,105石桥子镇,108相州镇,110昌城镇,111百尺河镇,112辛兴镇,114林家村镇,117皇华镇,118桃林镇\n370783:001圣城街道,003文家街道,004孙家集街道,005洛城街道,006古城街道,100化龙镇,103营里镇,104台头镇,106田柳镇,108上口镇,109侯镇,111纪台镇,112稻田镇,115羊口镇\n370784:001兴安街道,002新安街道,003凌河街道,104官庄镇,107大盛镇,111石埠子镇,112石堆镇,118柘山镇,119辉渠镇,120郚山镇,121金冢子镇,122景芝镇\n370785:001朝阳街道,002醴泉街道,003密水街道,100柏城镇,103夏庄镇,104姜庄镇,106大牟家镇,109阚家镇,111井沟镇,114柴沟镇\n370786:001奎聚街道,002都昌街道,003围子街道,101柳疃镇,102龙池镇,104卜庄镇,108饮马镇,109北孟镇,110下营镇\n370811:002金城街道,003仙营街道,004南张街道,005李营街道,006廿里铺街道,008古槐街道,009济阳街道,010阜桥街道,011越河街道,012观音阁街道,013南苑街道,014安居街道,015唐口街道,016接庄街道,017柳行街道,018洸河街道,019许庄街道,102长沟镇,110喻屯镇,111石桥镇\n370812:001鼓楼街道,002酒仙桥街道,003龙桥街道,004兴隆庄街道,005黄屯街道,006王因街道,100大安镇,101新驿镇,102颜店镇,103新兖镇,104漕河镇,106小孟镇\n370826:001夏镇街道,002昭阳街道,003傅村街道,101韩庄镇,102欢城镇,103南阳镇,104鲁桥镇,106留庄镇,107两城镇,108马坡镇,109赵庙镇,110张楼镇,111微山岛镇,112西平镇,206高楼乡\n370827:001谷亭街道,002滨湖街道,101清河镇,102鱼城镇,103王鲁镇,104张黄镇,105王庙镇,106李阁镇,107唐马镇,108老砦镇,109罗屯镇\n370828:001金乡街道,002高河街道,003王丕街道,004鱼山街道,101羊山镇,102胡集镇,103霄云镇,104鸡黍镇,107司马镇,109马庙镇,110化雨镇,112卜集镇,113兴隆镇\n370829:001嘉祥街道,002卧龙山街道,003万张街道,101纸坊镇,102梁宝寺镇,104疃里镇,105马村镇,106金屯镇,107大张楼镇,108马集镇,110孟姑集镇,111老僧堂镇,112仲山镇,113满硐镇,114黄垓镇\n370830:001中都街道,002汶上街道,003南站街道,102南旺镇,103次邱镇,104寅寺镇,105郭楼镇,106康驿镇,107苑庄镇,108义桥镇,109白石镇,110郭仓镇,111杨店镇,112刘楼镇,205军屯乡\n370831:001泗河街道,002济河街道,101泉林镇,102星村镇,103柘沟镇,104金庄镇,105苗馆镇,106中册镇,107杨柳镇,108泗张镇,109圣水峪镇,110高峪镇,111华村镇\n370832:001梁山街道,002水泊街道,101小路口镇,102韩岗镇,103黑虎庙镇,104拳铺镇,105杨营镇,106韩垓镇,107馆驿镇,108小安山镇,109寿张集镇,110马营镇,111大路口镇,215赵堌堆乡\n370881:001鲁城街道,002书院街道,003小雪街道,004时庄街道,101吴村镇,102姚村镇,103陵城镇,105尼山镇,106王庄镇,107息陬镇,108石门山镇,109防山镇\n370883:001钢山街道,002千泉街道,003凫山街道,004大束街道,005中心店街道,101香城镇,102城前镇,104北宿镇,106唐村镇,107太平镇,109石墙镇,110峄山镇,111看庄镇,112张庄镇,113田黄镇,114郭里镇\n370902:001岱庙街道,002财源街道,003泰前街道,004上高街道,005徐家楼街道,100省庄镇,101邱家店镇,202大津口乡\n370911:001粥店街道,002天平街道,003北集坡街道,100山口镇,101祝阳镇,102范镇,103角峪镇,104徂徕镇,105满庄镇,106夏张镇,107道朗镇,108黄前镇,109大汶口镇,110马庄镇,111房村镇,112良庄镇,113下港镇,201化马湾乡\n370921:001文庙街道,002八仙桥街道,101泗店镇,102东疏镇,103伏山镇,105堽城镇,107蒋集镇,109磁窑镇,110华丰镇,111葛石镇,112东庄镇,113鹤山镇,206乡饮乡\n370923:001州城街道,002东平街道,003彭集街道,101沙河站镇,106老湖镇,107银山镇,108斑鸠店镇,109接山镇,110大羊镇,111梯门镇,112戴庙镇,113新湖镇,206商老庄乡,208旧县乡\n370982:001青云街道,002新汶街道,003新甫街道,101东都镇,102小协镇,103翟镇,104泉沟镇,105羊流镇,106果都镇,107西张庄镇,108天宝镇,110楼德镇,111禹村镇,112宫里镇,113谷里镇,114石莱镇,115放城镇,116刘杜镇,117汶南镇,119龙廷镇,203岳家庄乡\n370983:001新城街道,002老城街道,003王瓜店街道,004仪阳街道,101潮泉镇,103桃园镇,104王庄镇,105湖屯镇,106石横镇,107安临站镇,108孙伯镇,109安驾庄镇,112边院镇,113汶阳镇\n371002:001环翠楼街道,002鲸园街道,003竹岛街道,004孙家疃街道,005皇冠街道,006凤林街道,007西苑街道,008怡园街道,009田和街道,010嵩山街道,100张村镇,101羊亭镇,102温泉镇,106桥头镇,107崮山镇,108泊于镇,109初村镇,110草庙子镇,111汪疃镇,112苘山镇\n371003:001龙山街道,002天福街道,003环山街道,100文登营镇,101大水泊镇,102张家产镇,103高村镇,104泽库镇,105侯家镇,106宋村镇,107泽头镇,108小观镇,109葛家镇,110米山镇,111界石镇\n371082:001港湾街道,002斥山街道,003东山街道,004王连街道,005桃园街道,006宁津街道,007崖头街道,008崂山街道,009寻山街道,010城西街道,101俚岛镇,102成山镇,103埠柳镇,104港西镇,105夏庄镇,106崖西镇,107荫子镇,108滕家镇,109大疃镇,110上庄镇,111虎山镇,112人和镇\n371083:001城区街道,100夏村镇,101乳山口镇,102海阳所镇,103白沙滩镇,104大孤山镇,105南黄镇,106冯家镇,107下初镇,108午极镇,109育黎镇,110崖子镇,111诸往镇,112乳山寨镇,113徐家镇\n371102:001日照街道,002石臼街道,004秦楼街道,005卧龙山街道,006两城街道,007奎山街道,008北京路街道,101河山镇,103涛雒镇,107西湖镇,108陈疃镇,109南湖镇,110三庄镇,111后村镇\n371103:005岚山头街道,006安东卫街道,104高兴镇,105巨峰镇,111黄墩镇,112虎山镇,113碑廓镇,114中楼镇,201前三岛乡\n371121:001洪凝街道,002高泽街道,102街头镇,103潮河镇,104许孟镇,105于里镇,106汪湖镇,107叩官镇,108中至镇,110松柏镇,201石场乡,202户部乡\n371122:001城阳街道,002店子集街道,003陵阳街道,004浮来山街道,005阎庄街道,102招贤镇,104夏庄镇,105刘官庄镇,106峤山镇,107小店镇,109龙山镇,110东莞镇,114长岭镇,115安庄镇,116洛河镇,117碁山镇,118寨里河镇,119桑园镇,120果庄镇,121库山镇\n371302:001兰山街道,002银雀山街道,003金雀山街道,004柳青街道,101白沙埠镇,102枣园镇,103半程镇,105义堂镇,107李官镇,109汪沟镇,110方城镇,111马厂湖镇\n371311:001罗庄街道,002傅庄街道,003盛庄街道,006册山街道,007高都街道,008罗西街道,101沂堂镇,102褚墩镇,103黄山镇\n371312:001九曲街道,002相公街道,003太平街道,004汤头街道,005凤凰岭街道,006芝麻墩街道,007梅埠街道,008朝阳街道,104汤河镇,107八湖镇,108郑旺镇\n371321:001界湖街道,101岸堤镇,102孙祖镇,103双堠镇,104青驼镇,105张庄镇,106砖埠镇,109大庄镇,110辛集镇,111蒲汪镇,112湖头镇,113苏村镇,114铜井镇,115依汶镇,201马牧池乡\n371322:001郯城街道,101马头镇,102重坊镇,103李庄镇,105杨集镇,107港上镇,108高峰头镇,109庙山镇,111胜利镇,112红花镇,113花园镇,114泉源镇,203归昌乡\n371323:001沂城街道,002龙家圈街道,101马站镇,102高桥镇,103许家湖镇,104黄山铺镇,106诸葛镇,107崔家峪镇,108四十里堡镇,109杨庄镇,110夏蔚镇,111沙沟镇,112高庄镇,113道托镇,115泉庄镇,116富官庄镇,117院东头镇,201圈里乡\n371324:001卞庄街道,002苍山街道,101大仲村镇,102兰陵镇,103长城镇,104磨山镇,105神山镇,106车辋镇,107尚岩镇,108向城镇,109新兴镇,110南桥镇,112庄坞镇,113矿坑镇,114鲁城镇,115芦柞镇,202下村乡\n371325:001费城街道,101上冶镇,102薛庄镇,105探沂镇,106朱田镇,107梁邱镇,108新庄镇,109马庄镇,112胡阳镇,113石井镇,115东蒙镇,200大田庄乡\n371326:001平邑街道,101仲村镇,102武台镇,103保太镇,104柏林镇,105卞桥镇,106地方镇,107铜石镇,108温水镇,109流峪镇,110郑城镇,111白彦镇,112临涧镇,113丰阳镇\n371327:001十字路街道,102大店镇,103坊前镇,106板泉镇,107洙边镇,108文疃镇,111石莲子镇,112岭泉镇,113筵宾镇,114涝坡镇,115道口镇,116相沟镇,117团林镇,118坪上镇,119壮岗镇,120朱芦镇\n371328:001蒙阴街道,101常路镇,102岱崮镇,103坦埠镇,104垛庄镇,105高都镇,106野店镇,107桃墟镇,109联城镇,201旧寨乡\n371329:001临沭街道,002郑山街道,101蛟龙镇,102大兴镇,103石门镇,104曹庄镇,108青云镇,109玉山镇,110店头镇\n371402:001新湖街道,003新华街道,004天衢街道,005广川街道,006运河街道,007长河街道,008宋官屯街道,101黄河涯镇,102二屯镇,103赵虎镇,104抬头寺镇,105袁桥镇\n371403:001安德街道,002临齐街道,100郑家寨镇,101糜镇,102宋家镇,103徽王庄镇,104神头镇,105滋镇,106前孙镇,107边临镇,108义渡口镇,109丁庄镇,200于集乡\n371422:001宁城街道,002津城街道,101柴胡店镇,102长官镇,103杜集镇,104保店镇,105大柳镇,106大曹镇,107相衙镇,108时集镇,109张大庄镇,201刘营伍乡\n371423:001渤海路街道,100庆云镇,101常家镇,102尚堂镇,103崔口镇,104东辛店镇,200严务乡,202中丁乡,203徐园子乡\n371424:001临盘街道,002邢侗街道,003恒源街道,100临邑镇,102临南镇,103德平镇,104林子镇,105兴隆镇,106孟寺镇,107翟家镇,108理合务镇,200宿安乡\n371425:001晏城街道,002晏北街道,101表白寺镇,102焦庙镇,103赵官镇,104祝阿镇,105仁里集镇,106潘店镇,107胡官屯镇,108宣章屯镇,109马集镇,110华店镇,111刘桥镇,201安头乡,204大黄乡\n371426:001龙门街道,002桃园街道,003德原街道,101王凤楼镇,102前曹镇,103恩城镇,104王庙镇,105王杲铺镇,106张华镇,107腰站镇,108王打卦镇,202三唐乡\n371427:001银城街道,002北城街道,100南城镇,101苏留庄镇,102新盛店镇,103雷集镇,104郑保屯镇,105白马湖镇,106东李官屯镇,107宋楼镇,108香赵庄镇,109双庙镇,200渡口驿乡,204田庄乡\n371428:001广运街道,100武城镇,101老城镇,104郝王庄镇,105鲁权屯镇,106四女寺镇,107甲马营镇,108李家户镇\n371481:001市中街道,002胡家街道,003云红街道,004郭家街道,100杨安镇,101朱集镇,102黄夹镇,103丁坞镇,104花园镇,105郑店镇,106化楼镇,107孔镇镇,108铁营镇,200西段乡,201大孙乡,203寨头堡乡\n371482:001市中街道,003禹兴街道,100伦镇,101房寺镇,102张庄镇,103辛店镇,104安仁镇,105辛寨镇,106梁家镇,107十里望回族镇,108莒镇\n371502:001古楼街道,002新区街道,003柳园街道,004湖西街道,005李海务街道,006闫寺街道,008道口铺街道,009东城街道,010蒋官屯街道,011北城街道,012九州街道,102沙镇镇,103侯营镇,104堂邑镇,105梁水镇镇,106斗虎屯镇,108张炉集镇,109于集镇,110郑家镇,112朱老庄镇,113许营镇,114顾官屯镇,115韩集镇,116广平镇\n371503:001振兴街道,002信发街道,003温陈街道,101乐平铺镇,102冯官屯镇,103菜屯镇,104博平镇,105杜郎口镇,106韩屯镇,107胡屯镇,108肖家庄镇,109贾寨镇,110洪官屯镇,201杨官屯乡\n371521:001博济桥街道,002狮子楼街道,003侨润街道,101阿城镇,102七级镇,103安乐镇,104寿张镇,105张秋镇,106阎楼镇,108石佛镇,109李台镇,111十五里园镇,112定水镇,113西湖镇,114郭屯镇,115高庙王镇,116金斗营镇,117大布镇\n371522:001莘州街道,002莘亭街道,003东鲁街道,004燕塔街道,101张鲁回族镇,102朝城镇,103观城镇,104古城镇,105大张家镇,106古云镇,107十八里铺镇,109燕店镇,110董杜庄镇,111王奉镇,112樱桃园镇,113河店镇,114妹冢镇,115魏庄镇,116张寨镇,117大王寨镇,118徐庄镇,119王庄集镇,120柿子园镇,121俎店镇\n371524:001铜城街道,002新城街道,101刘集镇,102牛角店镇,103大桥镇,104高集镇,105姜楼镇,107姚寨镇,108鱼山镇,109陈集镇\n371525:001清泉街道,002崇文街道,003烟庄街道,101贾镇,102桑阿镇,103柳林镇,104清水镇,105东古城镇,106北馆陶镇,107店子镇,108定远寨镇,109辛集镇,110梁堂镇,111范寨镇,112甘官屯镇,113万善镇,200斜店乡,206兰沃乡\n371526:001鱼邱湖街道,002人和街道,003汇鑫街道,101梁村镇,102尹集镇,103清平镇,104固河镇,105三十里铺镇,106琉璃寺镇,107赵寨子镇,108姜店镇,109杨屯镇\n371581:001青年路街道,002新华路街道,003先锋路街道,004大辛庄街道,101松林镇,102老赵庄镇,103康庄镇,104魏湾镇,105刘垓子镇,107八岔路镇,108潘庄镇,109烟店镇,110唐园镇,111金郝庄镇,112戴湾镇,113尚店镇\n371602:001市中街道,002市西街道,003北镇街道,004市东街道,005彭李街道,007滨北街道,009梁才街道,010青田街道,011小营街道,012杜店街道,013沙河街道,014里则街道,101杨柳雪镇,105三河湖镇,203秦皇台乡\n371603:001富国街道,002富源街道,100下洼镇,101古城镇,102冯家镇,103泊头镇,104大高镇,105黄升镇,106滨海镇,200下河乡,201利国乡\n371621:001孙武街道,002武定府街道,003何坊街道,101石庙镇,102桑落墅镇,103淄角镇,104胡集镇,105李庄镇,107麻店镇,108魏集镇,109清河镇,111姜楼镇,113辛店镇,114大年陈镇,115皂户李镇\n371622:001信城街道,002金阳街道,101商店镇,102温店镇,103河流镇,104翟王镇,105流坡坞镇,106水落坡镇,107劳店镇,204洋湖乡\n371623:001海丰街道,002棣丰街道,101水湾镇,102碣石山镇,103小泊头镇,104埕口镇,106车王镇,107柳堡镇,108佘家镇,109信阳镇,110西小王镇,111马山子镇\n371625:001博昌街道,002城东街道,003锦秋街道,101曹王镇,102兴福镇,103陈户镇,104湖滨镇,106店子镇,107吕艺镇,108纯化镇,109庞家镇,110乔庄镇\n371681:001黛溪街道,002黄山街道,003高新街道,004好生街道,005西董街道,100长山镇,101魏桥镇,102临池镇,103焦桥镇,104韩店镇,105孙镇,106九户镇,107青阳镇,108明集镇,109台子镇,110码头镇\n371702:001东城街道,002西城街道,003南城街道,004北城街道,005牡丹街道,009万福街道,010何楼街道,011丹阳街道,012岳程街道,013佃户屯街道,014皇镇街道,100沙土镇,101吴店镇,102王浩屯镇,103黄堽镇,104都司镇,105高庄镇,106小留镇,107李村镇,108马岭岗镇,109安兴镇,110大黄集镇,112胡集镇,113吕陵镇\n371703:001天中街道,002滨河街道,101陈集镇,102冉堌镇,103张湾镇,104黄店镇,105孟海镇,106马集镇,107半堤镇,108仿山镇,109杜堂镇,110南王店镇\n371721:001青菏街道,002曹城街道,003磐石街道,004郑庄街道,005倪集街道,101庄寨镇,102普连集镇,103青堌集镇,105韩集镇,106砖庙镇,107古营集镇,108魏湾镇,109侯集回族镇,110苏集镇,111孙老家镇,112阎店楼镇,113梁堤头镇,114安蔡楼镇,115邵庄镇,116王集镇,118青岗集镇,120常乐集镇,121大集镇,122仵楼镇,123楼庄镇,124朱洪庙镇\n371722:001南城街道,002北城街道,003园艺街道,004东城街道,101郭村镇,102黄岗镇,103终兴镇,105高韦庄镇,106徐寨镇,107蔡堂镇,108朱集镇,109李新庄镇,110浮岗镇,111莱河镇,112时楼镇,113杨楼镇,114张集镇,115龙王庙镇,116谢集镇,117李田楼镇,118曹庄镇,119高老家镇\n371723:001文亭街道,002永昌街道,101大田集镇,102天宫庙镇,103汶上集镇,104南鲁集镇,105伯乐集镇,106苟村集镇,107白浮图镇,108孙寺镇,109九女集镇,110党集镇,111张楼镇\n371724:001永丰街道,002凤凰街道,101龙堌镇,102大义镇,103柳林镇,104章缝镇,105大谢集镇,106独山镇,107麒麟镇,108核桃园镇,109田庄镇,110太平镇,111万丰镇,112陶庙镇,113董官屯镇,114田桥镇,115营里镇\n371725:001郓州街道,002唐塔街道,003丁里长街道,004张营街道,101黄安镇,102杨庄集镇,103侯咽集镇,104武安镇,105郭屯镇,107玉皇庙镇,108程屯镇,109随官屯镇,111潘渡镇,112双桥镇,113南赵楼镇,114黄泥冈镇,115唐庙镇,116李集镇,117黄集镇,118张鲁集镇,208水堡乡,209陈坡乡\n371726:001陈王街道,002古泉街道,101什集镇,102红船镇,103旧城镇,104阎什镇,105箕山镇,106李进士堂镇,107董口镇,108临濮镇,109彭楼镇,110凤凰镇,111郑营镇,112大埝镇,113引马镇,114左营镇,115富春镇\n371728:001城关街道,002渔沃街道,101东明集镇,102刘楼镇,103陆圈镇,104马头镇,105三春集镇,106大屯镇,107武胜桥镇,108菜园集镇,109沙窝镇,110小井镇,204长兴集乡,205焦园乡\n410102:001林山寨街道,002建设路街道,003棉纺路街道,004秦岭路街道,005桐柏路街道,006三官庙街道,007绿东村街道,008汝河路街道,009航海西路街道,010中原西路街道,011须水街道,012西流湖街道,013柳湖街道,014莲湖街道,015石佛街道,200沟赵乡\n410103:001淮河路街道,003铭功路街道,004一马路街道,005蜜蜂张街道,006五里堡街道,007大学路街道,008建中街街道,009福华街街道,010德化街街道,011嵩山路街道,012长江路街道,013京广路街道,014人和路街道,015侯寨街道,016金水源街道,017樱桃沟街道,100马寨镇\n410104:001北下街街道,002西大街街道,003南关街道,004城东路街道,005东大街街道,006二里岗街道,007陇海马路街道,008紫荆山南路街道,009航海东路街道,010十八里河街道,011南曹街道,012金岱街道,013圃田街道\n410105:001经八路街道,002花园路街道,003人民路街道,004杜岭街道,005大石桥街道,006南阳路街道,007南阳新村街道,008文化路街道,009丰产路街道,010东风路街道,011北林路街道,012未来路街道,015凤凰台街道,016兴达路街道,017国基路街道,018杨金路街道,019丰庆路街道,020祭城路街道,021龙子湖街道\n410106:001济源路街道,002中心路街道,003新安路街道,004工业路街道,005矿山街道,100峡窝镇\n410108:011新城街道,012刘寨街道,013江山路街道,014长兴路街道,015迎宾路街道,016大河路街道,105古荥镇,106花园口镇\n410122:001青年路街道,002东风路街道,003广惠街街道,004大孟街道,005九龙街道,006白沙街道,007刘集街道,101韩寺镇,102官渡镇,103狼城岗镇,104万滩镇,106郑庵镇,108张庄镇,109黄店镇,112八岗镇,113雁鸣湖镇,114三官庙镇,115姚家镇,208刁家乡\n410181:001新华路街道,002杜甫路街道,003永安路街道,004紫荆路街道,005孝义街道,006青龙山街道,100米河镇,101新中镇,102小关镇,103竹林镇,104大峪沟镇,105河洛镇,106站街镇,108康店镇,111西村镇,112芝田镇,113回郭镇,114鲁庄镇,115夹津口镇,116涉村镇\n410182:001索河街道,002京城路街道,003豫龙街道,101乔楼镇,103广武镇,104王村镇,105汜水镇,106高山镇,108刘河镇,109崔庙镇,110贾峪镇,200城关乡,201高村乡,204金寨回族乡\n410183:001青屏街街道,002新华路街道,003西大街街道,100城关镇,101米村镇,102牛店镇,103平陌镇,104超化镇,105苟堂镇,106大隗镇,107刘寨镇,108白寨镇,109岳村镇,110来集镇,111曲梁镇,112袁庄镇\n410184:001新建路街道,002新华路街道,003新烟街道,004龙湖街道,101新村镇,102辛店镇,103观音寺镇,104梨河镇,105和庄镇,106薛店镇,107孟庄镇,108郭店镇,200城关乡,202八千乡,203龙王乡,204大马乡,205岗李乡\n410185:001嵩阳街道,002少林街道,003中岳街道,004卢店街道,100大金店镇,101颍阳镇,103告成镇,105大冶镇,106宣化镇,107徐庄镇,108东华镇,109唐庄镇,110白坪镇,203君召乡,204石道乡\n410202:001北书店街道,002午朝门街道,003大兴街道,005北道门街道,006城西街道,007梁苑街道,008杏花营街道,009金耀街道,010金明池街道,011西湖街道,200北郊乡,201柳园口乡,202水稻乡\n410203:001清平街道,002铁塔街道,003曹门街道,004宋门街道,005工业街道,006苹果园街道,007东苑街道,008土柏岗街道\n410204:001相国寺街道,002新华街道,003卧龙街道,004州桥街道,005西司门街道,006五一街道,007南苑街道,008仙人庄街道\n410205:001三里堡街道,002新门关街道,003繁塔街道,004官坊街道,005菜市街道,201南郊乡,202汪屯乡\n410212:001城东街道,002兴隆街道,101陈留镇,102仇楼镇,103八里湾镇,104曲兴镇,105朱仙镇,106罗王镇,107西姜寨镇,108杜良镇,200半坡店乡,202刘店乡,203袁坊乡,207万隆乡,208范村乡\n410221:001金城街道,101五里河镇,102傅集镇,103圉镇镇,104高阳镇,105葛岗镇,106阳堌镇,107邢口镇,200裴村店乡,202宗店乡,203板木乡,204竹林乡,205官庄乡,206湖岗乡,207苏木乡,208沙沃乡,209平城乡,210泥沟乡,211柿园乡,212西寨乡,213城郊乡\n410222:001咸平街道,002许城街道,101竖岗镇,102玉皇庙镇,103四所楼镇,104朱砂镇,105长智镇,200冯庄乡,201孙营乡,202大岗李乡,203邸阁乡,204练城乡,205厉庄乡\n410223:001两湖街道,101洧川镇,102朱曲镇,103蔡庄镇,104永兴镇,105张市镇,106十八里镇,107水坡镇,108大营镇,109庄头镇,200邢庄乡,205门楼任乡,206大桥乡,207南曹乡,208小陈乡\n410225:001兰阳街道,002桐乡街道,003惠安街道,101堌阳镇,102南彰镇,103考城镇,104红庙镇,105谷营镇,106东坝头镇,107小宋镇,108仪封镇,109许河镇,201三义寨乡,206孟寨乡,208葡萄架乡,209阎楼乡\n410302:001西关街道,002西南隅街道,003西北隅街道,004东南隅街道,005东北隅街道,006南关街道,007洛浦街道,008邙山街道\n410303:001王城路街道,002金谷园街道,003西工街道,004邙岭路街道,005道北路街道,006唐宫路街道,007汉屯路街道,008凯旋东路街道,009红山街道,010洛北街道\n410304:001东关街道,002瀍西街道,003五股路街道,004北窑街道,005塔湾街道,006杨文街道,007华林街道,008问礼街道\n410305:001湖北路街道,002天津路街道,003长春路街道,004南昌路街道,005长安路街道,006重庆路街道,007郑州路街道,008武汉路街道,009徐家营街道,010珠江路街道,011周山路街道,012工农街道,013瀛洲街道\n410307:004首阳山街道,005商城街道,006槐新街道,007伊洛街道,103翟镇镇,104岳滩镇,105顾县镇,106缑氏镇,107府店镇,108高龙镇,109山化镇,110大口镇,111邙岭镇\n410308:004西霞院街道,005康乐街道,006吉利街道,007河阳街道,008河图街道,009河源街道,101会盟镇,102平乐镇,103送庄镇,104白鹤镇,105朝阳镇,106麻屯镇,107马屯镇,108横水镇,109常袋镇\n410311:001定鼎门街道,002开元路街道,003关林街道,004太康东路街道,005古城街道,006科技园街道,007龙门街道,008龙门石窟街道,009翠云路街道,010辛店街道,011李村街道,012李楼街道,013安乐街道,014丰李街道,103白马寺镇,107寇店镇,109诸葛镇,110庞村镇,111佃庄镇\n410323:001汉关街道,101石寺镇,102五头镇,103磁涧镇,104铁门镇,105北冶镇,106南李村镇,107仓头镇,108石井镇,109正村镇,110青要山镇\n410324:001耕莘街道,101赤土店镇,102合峪镇,103潭头镇,104三川镇,105冷水镇,106陶湾镇,107石庙镇,108庙子镇,109狮子庙镇,110白土镇,111叫河镇,200栾川乡,203秋扒乡\n410325:100城关镇,101田湖镇,102旧县镇,103车村镇,104闫庄镇,107德亭镇,108大章镇,109白河镇,110纸房镇,111饭坡镇,112九皋镇,113陆浑镇,114何村镇,201大坪乡,209黄庄乡,210木植街乡\n410326:100城关镇,101上店镇,102付店镇,103小店镇,104刘店镇,105内埠镇,106三屯镇,107陶营镇,108柏树镇,202十八盘乡,203靳村乡,204王坪乡,209蔡店乡\n410327:001兴宜街道,102柳泉镇,103韩城镇,104白杨镇,105香鹿山镇,106锦屏镇,107三乡镇,108张坞镇,109莲庄镇,111赵保镇,112樊村镇,113高村镇,114董王庄镇,115盐镇镇,208花果山乡,209上观乡\n410328:001永宁街道,101王范回族镇,102上戈镇,103下峪镇,104河底镇,105兴华镇,106东宋镇,107马店镇,108故县镇,109赵村镇,110长水镇,111景阳镇,112凤翼镇,113小界镇,209罗岭乡,213底张乡,216陈吴乡,217涧口乡\n410329:001城关街道,002河滨街道,101鸣皋镇,102水寨镇,103彭婆镇,104白沙镇,105江左镇,106高山镇,107吕店镇,108半坡镇,109酒后镇,110白元镇,111葛寨镇,112鸦岭镇,203平等乡\n410402:001曙光街街道,002光明路街道,003中兴路街道,004矿工路街道,005西市场街道,006新新街街道,007青石山街道,008湛河北路街道,009湖滨路街道,010西高皇街道,100焦店镇,101滍阳镇\n410403:001东安路街道,002优越路街道,003五一路街道,004建设路街道,005东环路街道,006东工人镇街道,007光华路街道,008鸿鹰街道,009皇台街道,010北环路街道,011东高皇街道,012蒲城街道,013申楼街道\n410404:001高庄街道,002龙兴街道,003人民路街道,004龙河街道\n410411:001马庄街道,002南环路街道,003姚孟街道,004九里山街道,005轻工路街道,006高阳路街道,007北渡街道,008荆山街道,009河滨街道,200曹镇乡\n410421:001文峰街道,002父城街道,101周庄镇,102闹店镇,103石桥镇,104商酒务镇,105大营镇,106张八桥镇,108赵庄镇,200肖旗乡,202前营乡,204李庄乡\n410422:001昆阳街道,002九龙街道,003盐都街道,101任店镇,102保安镇,103仙台镇,104遵化店镇,105叶邑镇,106廉村镇,107常村镇,108辛店镇,109洪庄杨镇,110龚店镇,111龙泉镇,201夏李乡,203马庄回族乡,204田庄乡,208水寨乡,210邓李乡\n410423:001露峰街道,002琴台街道,003鲁阳街道,004汇源街道,101下汤镇,102梁洼镇,103张官营镇,104张良镇,105尧山镇,106赵村镇,107瓦屋镇,108辛集镇,201四棵树乡,202团城乡,203熊背乡,204瀼河乡,206观音寺乡,208背孜乡,209仓头乡,210董周乡,211张店乡,213磙子营乡,214马楼乡,215昭平台库区乡\n410425:001龙山街道,002东城街道,101冢头镇,102安良镇,103堂街镇,104薛店镇,105长桥镇,106茨芭镇,107黄道镇,108李口镇,200王集乡,202姚庄回族乡,203白庙乡,204广阔天地乡,205渣园乡\n410481:001垭口街道,002寺坡街道,003朱兰街道,004院岭街道,005矿建街道,006铁山街道,100尚店镇,101八台镇,102尹集镇,103枣林镇,202庙街乡,204武功乡,205杨庄乡\n410482:001钟楼街道,002风穴路街道,003煤山街道,004洗耳河街道,005汝南街道,006紫云路街道,007骑岭街道,101寄料镇,102温泉镇,103临汝镇,104小屯镇,105杨楼镇,106蟒川镇,107庙下镇,108陵头镇,109米庙镇,110纸坊镇,111大峪镇,112夏店镇,113焦村镇,202王寨乡\n410502:001东大街街道,002头二三道街街道,003甜水井街街道,004东关街道,005南关街道,006西大街街道,007西关街道,008北大街街道,009紫薇大道街道,010光华路街道,011中华路街道,012永明路街道,013峨嵋大街街道,014银杏大街街道,015商颂大街街道,100宝莲寺镇\n410503:001红旗路街道,003解放路街道,004灯塔路街道,005豆腐营街道,006洹北街道,011曙光路街道,012民航路街道,013彰东街道,014彰北街道,100柏庄镇\n410505:001梅园庄街道,002李珍街道,003水冶街道,005铁西路街道,006电厂路街道,008清风街街道,009纱厂路街道,010北蒙街道,011相台街道,100曲沟镇,101水冶镇,200西郊乡\n410506:001文昌大道街道,002田村街道,003彰武街道,004文明大道街道,005太行小区街道,006中州路街道,100龙泉镇,101马投涧镇,102善应镇,203东风乡,204马家乡\n410522:102铜冶镇,106白璧镇,108吕村镇,109伦掌镇,110崔家桥镇,111辛村镇,113韩陵镇,114永和镇,115都里镇,116高庄镇,117瓦店镇,203磊口乡,204许家沟乡,210安丰乡,211洪河屯乡,216北郭乡\n410523:100城关镇,101菜园镇,102任固镇,103五陵镇,104宜沟镇,105白营镇,106伏道镇,107古贤镇,108韩庄镇,109瓦岗镇\n410526:001道口镇街道,002城关街道,003锦和街道,102白道口镇,103留固镇,104上官镇,105牛屯镇,106万古镇,107高平镇,108王庄镇,109老店镇,110慈周寨镇,111焦虎镇,112四间房镇,113八里营镇,114赵营镇,115半坡店镇,116大寨镇,117小铺镇,200枣村乡,205桑村乡,206老爷庙乡,209瓦岗寨乡\n410527:001繁阳街道,002龙庆街道,101东庄镇,102井店镇,103梁庄镇,104后河镇,105楚旺镇,106田氏镇,107二安镇,108亳城镇,109豆公镇,110中召镇,111六村镇,201马上乡,202高堤乡,207宋村乡,209石盘屯乡\n410581:001振林街道,002桂园街道,003开元街道,004龙山街道,101合涧镇,102临淇镇,103东姚镇,104横水镇,105河顺镇,106任村镇,107姚村镇,108陵阳镇,109原康镇,110五龙镇,111采桑镇,112东岗镇,113桂林镇,114茶店镇,115石板岩镇,116黄华镇\n410602:001中山北路街道,002中山路街道,003新华街街道,004鹤山街街道,005九矿广场街道,100鹤壁集镇,201姬家山乡\n410603:001红旗街街道,002长风中路街道,003山城路街道,004汤河桥街道,005鹿楼街道,006宝山街道,007大胡街道,100石林镇\n410611:003金山街道,004九州路街道,006黎阳路街道,007长江路街道,008泰山路街道,100大赉店镇,101钜桥镇,200上峪乡,201大河涧乡\n410621:001黎阳街道,003卫溪街道,004浚州街道,005伾山街道,101善堂镇,102屯子镇,103王庄镇,104新镇镇,105小河镇,107卫贤镇,108白寺镇\n410622:001朝歌街道,002桥盟街道,003卫都街道,004灵山街道,101高村镇,102北阳镇,103西岗镇,104庙口镇,202黄洞乡\n410702:001西街街道,002东街街道,003渠东街道,007文化街街道,009向阳街道,010振中街街道,011纬七路街道,100洪门镇,101小店镇,102关堤镇\n410703:001胜利路街道,002解放路街道,003中同街街道,004健康路街道,007自由路街道,008南桥街道,009铁西街道,100平原镇\n410704:001宝山西路街道,002宝山东路街道,100大块镇,101耿黄镇,200潞王坟乡\n410711:001卫北街道,002新辉路街道,003荣校路街道,004北干道街道,005花园街道,006东干道街道,007和平路街道,100王村镇,101牧野镇\n410721:101翟坡镇,102小冀镇,103七里营镇,104朗公庙镇,105古固寨镇,107大召营镇,200合河乡\n410724:100城关镇,101照镜镇,102黄堤镇,103中和镇,104徐营镇,105冯庄镇,106亢村镇,107史庄镇,108太山镇,200位庄乡,203大新庄乡\n410725:001龙源街道,002原兴街道,003阳和街道,102师寨镇,103齐街镇,104太平镇,105福宁集镇,106韩董庄镇,107原武镇,108官厂镇,109大宾镇,110路寨镇,111阳阿镇,200葛埠口乡,206蒋庄乡,211陡门乡,218靳堂乡,219祝楼乡,220桥北乡\n410726:002文岩街道,003潭龙街道,004塔铺街道,102丰庄镇,103东屯镇,104石婆固镇,105王楼镇,200僧固乡,203魏邱乡,204司寨乡,207马庄乡,209胙城乡,210榆林乡\n410727:100城关镇,101黄陵镇,102黄德镇,103应举镇,104陈桥镇,105赵岗镇,106留光镇,107潘店镇,108鲁岗镇,109陈固镇,110李庄镇,111居厢镇,112尹岗镇,113荆隆宫镇,200城关乡,201荆乡回族乡,202王村乡,215曹岗乡,219冯村乡\n410781:100汲水镇,101太公镇,102孙杏村镇,103后河镇,104李源屯镇,105唐庄镇,106上乐村镇,201狮豹头乡,203安都乡,204顿坊店乡,205柳庄乡,206庞寨乡,208城郊乡\n410782:001胡桥街道,002城关街道,101薄壁镇,102峪河镇,103百泉镇,104孟庄镇,105常村镇,106吴村镇,107南村镇,108南寨镇,109上八里镇,110北云门镇,111占城镇,112冀屯镇,113赵固镇,200黄水乡,201拍石头乡,202高庄乡,203张村乡,207洪洲乡,210西平罗乡,212沙窑乡\n410783:001蒲东街道,002蒲北街道,003南蒲街道,004蒲西街道,005魏庄街道,006孟岗街道,100丁栾镇,101樊相镇,102恼里镇,103赵堤镇,104常村镇,106满村镇,107苗寨镇,108张三寨镇,109方里镇,110佘家镇,200芦岗乡,201武邱乡\n410802:001民生街道,002民主街道,003新华街道,004焦西街道,005焦南街道,006焦北街道,007七百间街道,008上白作街道,009王褚街道\n410803:001李封街道,002王封街道,003朱村街道,004冯封街道,005龙洞街道,006月山街道,007丹河街道,008府城街道,009许衡街道,010龙翔街道\n410804:001马村街道,002武王街道,003冯营街道,004九里山街道,005待王街道,006安阳城街道,007演马街道\n410811:001东方红街道,002焦东街道,003百间房街道,004太行街道,005艺新街道,006光亚街道,007定和街道,008新城街道,009中星街道,010李万街道,011文苑街道,012文昌街道,100阳庙镇,101宁郭镇,200苏家作乡\n410821:100城关镇,101七贤镇,102郇封镇,103周庄镇,104云台山镇,202王屯乡,204五里源乡,206西村乡\n410822:001清化镇街道,002鸿昌街道,101柏山镇,102月山镇,103许良镇,105磨头镇,106孝敬镇,200寨豁乡,203金城乡\n410823:001木城街道,002龙源街道,003龙泉街道,004木栾街道,101詹店镇,102西陶镇,103谢旗营镇,104大封镇,105乔庙镇,107圪垱店镇,108嘉应观镇,203三阳乡,204小董乡,205大虹桥乡,206北郭乡\n410825:001温泉街道,002岳村街道,003张羌街道,004黄河街道,101祥云镇,102番田镇,104黄庄镇,106赵堡镇,108武德镇,201招贤乡,203北冷乡\n410882:001覃怀街道,002怀庆街道,003太行街道,004沁园街道,100崇义镇,101西向镇,102西万镇,103柏香镇,104山王庄镇,105紫陵镇,200常平乡,201王召乡,205王曲乡\n410883:001大定街道,002会昌街道,003河雍街道,004河阳街道,101化工镇,102南庄镇,104城伯镇,105谷旦镇,107西虢镇,108赵和镇,201槐树乡\n410902:001中原路街道,002胜利路街道,003建设路街道,004人民路街道,005大庆路街道,006黄河路街道,007任丘路街道,008濮东街道,009昆吾街道,010长庆路街道,011皇甫街道,012开州街道,013濮上街道,014昌湖街道,100王助镇,101岳村镇,203孟轲乡,204胡村乡\n410922:100城关镇,101马庄桥镇,102瓦屋头镇,103柳格镇,104仙庄镇,105韩村镇,106阳邵镇,107固城镇,108六塔镇,202巩营乡,203马村乡,204高堡乡,205古城乡,206大流乡,208大屯乡,212双庙乡,213纸房乡\n410923:100城关镇,101韩张镇,102元村镇,103福堪镇,104张果屯镇,105千口镇,106谷金楼镇,107近德固镇,200杨村乡,205西邵乡,206寺庄乡,207梁村乡\n410926:100城关镇,101濮城镇,102龙王庄镇,103高码头镇,104王楼镇,105辛庄镇,106陈庄镇,107张庄镇,108白衣阁镇,201杨集乡,205颜村铺乡,208陆集乡\n410927:100城关镇,101侯庙镇,102孙口镇,103打渔陈镇,104吴坝镇,105马楼镇,106后方镇,201清水河乡,205夹河乡\n410928:100城关镇,101柳屯镇,102文留镇,103庆祖镇,104八公桥镇,105户部寨镇,106徐镇镇,107鲁河镇,108子岸镇,109胡状镇,110王称堌镇,111新习镇,112梁庄镇,202清河头乡,206白堽乡,207梨园乡,208五星乡,211郎中乡,212海通乡,213渠村乡,214习城乡\n411002:001西大街街道,002东大街街道,003西关街道,004南关街道,005北大街街道,006五一路街道,007丁庄街道,008灞陵街道,009颍昌街道,010高桥营街道,011文峰街道,012新兴街道,013魏北街道,014半截河街道,015天宝路街道\n411003:001新元街道,002许由街道,003邓庄街道,004长村张街道,005小召街道,100将官池镇,101五女店镇,102尚集镇,103苏桥镇,104蒋李集镇,105张潘镇,106灵井镇,200陈曹乡,203河街乡,204桂村乡,205椹涧乡,206榆林乡,208艾庄回族乡\n411024:100安陵镇,101马栏镇,102柏梁镇,103陈化店镇,104望田镇,105张桥镇,106陶城镇,107大马镇,108只乐镇,109彭店镇,110南坞镇,111马坊镇\n411025:001城关街道,002茨沟街道,101颍桥回族镇,102麦岭镇,103颍阳镇,104王洛镇,105紫云镇,106库庄镇,107十里铺镇,108山头店镇,109汾陈镇,110湛北镇,203丁营乡,204姜庄乡,205范湖乡,206双庙乡\n411081:001颍川街道,002夏都街道,003韩城街道,004钧台街道,005褚河街道,100火龙镇,101顺店镇,102方山镇,103神垕镇,104鸿畅镇,105梁北镇,106古城镇,107无梁镇,108文殊镇,109鸠山镇,111郭连镇,112范坡镇,113朱阁镇,114浅井镇,115方岗镇,116花石镇,117张得镇,118苌庄镇,119小吕镇,204磨街乡,210山货回族乡\n411082:001建设路街道,002长兴路街道,003长社路街道,004金桥路街道,100和尚桥镇,101坡胡镇,102后河镇,103石固镇,104老城镇,105南席镇,106大周镇,107董村镇,108石象镇,109古桥镇,110增福镇,111佛耳湖镇\n411102:001干河陈街道,002马路街街道,003老街街道,004顺河街街道,101大刘镇,102阴阳赵镇,103空冢郭镇,201问十乡\n411103:001沙北街道,002龙塔街道,101孟庙镇,102商桥镇,103龙城镇,104新店镇,105裴城镇,106李集镇,107黑龙潭镇\n411104:001天桥街街道,002翟庄街道,101老窝镇,102召陵镇,103万金镇,104邓襄镇,105姬石镇,106青年镇,107后谢镇\n411121:100舞泉镇,101吴城镇,102北舞渡镇,103莲花镇,104辛安镇,105孟寨镇,106太尉镇,107侯集镇,108九街镇,109章化镇,200文峰乡,201保和乡,202马村乡,204姜店乡\n411122:001城关街道,002新城街道,101繁城回族镇,102杜曲镇,103王岗镇,104台陈镇,105巨陵镇,106瓦店镇,107三家店镇,108窝城镇,109王孟镇,110大郭镇,201皇帝庙乡,202固厢乡,203石桥乡,204陈庄乡\n411202:001湖滨街道,002前进街道,003车站街道,004涧河街道,005大安街道,201交口乡,202磁钟乡,203高庙乡\n411203:001甘棠街道,100大营镇,101原店镇,102西张村镇,103观音堂镇,200张汴乡,203菜园乡,205张茅乡,206王家后乡,207硖石乡,210西李村乡,211宫前乡,212店子乡\n411221:001韶阳街道,101英豪镇,102张村镇,103洪阳镇,104天池镇,105仰韶镇,203仁村乡,206果园乡,207陈村乡,208坡头乡,209段村乡,210南村乡\n411224:100城关镇,101杜关镇,102五里川镇,103官道口镇,104朱阳关镇,105官坡镇,106范里镇,107东明镇,108双龙湾镇,200文峪乡,201横涧乡,203双槐树乡,204汤河乡,205瓦窑沟乡,206狮子坪乡,207沙河乡,208徐家湾乡,209潘河乡,210木桐乡\n411281:001千秋路街道,002朝阳路街道,003新义街街道,004常村路街道,005泰山路街道,006新区街道,007东区街道\n411282:100城关镇,101尹庄镇,102朱阳镇,103阳平镇,104故县镇,105豫灵镇,106大王镇,107阳店镇,108函谷关镇,109焦村镇,110川口镇,201寺河乡,202苏村乡,203五亩乡,204西阎乡\n411302:001东关街道,002新华街道,003汉冶街道,004仲景街道,005白河街道,006枣林街道,007赤虎街道,008五里堡街道,009姜营街道,010溧河街道,011茶庵街道,102官庄镇,103瓦店镇,104红泥湾镇,105黄台岗镇,106金华镇,107高庙镇,202汉冢乡,206新店乡\n411303:002七一街道,003卧龙岗街道,004武侯街道,005梅溪街道,006车站街道,007光武街道,008靳岗街道,009张衡街道,010百里奚街道,011七里园街道,012王村街道,101石桥镇,102潦河镇,103安皋镇,104蒲山镇,105陆营镇,106青华镇,107英庄镇,108潦河坡镇,109谢庄镇\n411321:100城关镇,101留山镇,102云阳镇,103皇路店镇,104南河店镇,105板山坪镇,106乔端镇,107白土岗镇,108五朵镇,109崔庄镇,200城郊乡,201小店乡,202皇后乡,203太山庙乡,204石门乡,208马市坪乡\n411322:001凤瑞街道,002释之街道,101独树镇,102博望镇,103拐河镇,104小史店镇,105赵河镇,106广阳镇,107二郎庙镇,108杨楼镇,109券桥镇,110清河镇,111四里店镇,112杨集镇,113古庄店镇,114柳河镇,211袁店回族乡\n411323:001白羽街道,002紫金街道,003莲花街道,101丹水镇,102西坪镇,103双龙镇,104回车镇,105丁河镇,106桑坪镇,107米坪镇,108五里桥镇,109重阳镇,110太平镇,111二郎坪镇,112阳城镇,113军马河镇,114石界河镇,115田关镇,207寨根乡\n411324:001涅阳街道,002雪枫街道,003玉都街道,101石佛寺镇,102晁陂镇,103贾宋镇,104侯集镇,105老庄镇,106卢医镇,107遮山镇,108高丘镇,109曲屯镇,110枣园镇,111杨营镇,112柳泉铺镇,113安字营镇,114张林镇,115彭营镇,203二龙乡,206王岗乡,209马庄乡,215郭庄回族乡\n411325:100城关镇,101夏馆镇,102师岗镇,103马山口镇,104湍东镇,105赤眉镇,106瓦亭镇,107王店镇,108灌涨镇,109桃溪镇,110岞岖镇,111余关镇,200板场乡,201大桥乡,202赵店乡,206七里坪乡\n411326:001龙城街道,002商圣街道,101荆紫关镇,102老城镇,103香花镇,104厚坡镇,105丹阳镇,106盛湾镇,107金河镇,108寺湾镇,109仓房镇,110上集镇,111马蹬镇,201西簧乡,202毛堂乡,203大石桥乡,204滔河乡\n411327:001赵河街道,002潘河街道,100赊店镇,101桥头镇,103饶良镇,104兴隆镇,105晋庄镇,106李店镇,107苗店镇,108郝寨镇,109朱集镇,111下洼镇,112大冯营镇,113太和镇,114陌陂镇,213唐庄乡\n411328:001滨河街道,002文峰街道,003东兴街道,004兴唐街道,005临港街道,006东城街道,101源潭镇,102张店镇,103郭滩镇,104湖阳镇,105黑龙镇,106大河屯镇,107龙潭镇,108桐寨铺镇,109苍台镇,110上屯镇,111毕店镇,112少拜寺镇,113祁仪镇,114马振抚镇,115昝岗镇,116桐河镇,200城郊乡,209古城乡,211东王集乡\n411329:001汉城街道,002汉华街道,101王庄镇,102沙堰镇,103新甸铺镇,104施庵镇,105歪子镇,106五星镇,107溧河铺镇,108王集镇,200城郊乡,203前高庙乡,205樊集乡,207上庄乡,209上港乡\n411330:001清淮街道,002淮北街道,101月河镇,102吴城镇,103固县镇,104毛集镇,105大河镇,106埠江镇,107平氏镇,108淮源镇,109黄岗镇,110安棚镇,111程湾镇,112朱庄镇,200城郊乡,201回龙乡,206新集乡\n411381:001古城街道,002花洲街道,003湍河街道,102罗庄镇,103汲滩镇,104穰东镇,105孟楼镇,106林扒镇,107构林镇,108十林镇,109张村镇,110都司镇,111赵集镇,112刘集镇,113桑庄镇,114彭桥镇,115九龙镇,116白牛镇,117腰店镇,118文渠镇,119高集镇,120陶营镇,121夏集镇,122小杨营镇,200张楼乡,203裴营乡,209龙堰乡\n411402:001前进街道,002长征街道,003八八街道,004东风街道,005中州街道,006白云街道,007平原街道,008建设街道,009解放街道,010平安街道,011平台街道,012陇海街道,101双八镇,102张阁镇,103谢集镇,104观堂镇,105刘口镇,106水池铺镇,107李庄镇,108王楼镇,200周集乡,205孙福集乡\n411403:001古城街道,002文化街道,003东方街道,004新城街道,005古宋街道,008宋城街道,009民欣街道,010金桥街道,100宋集镇,101郭村镇,102李口镇,103高辛镇,104坞墙镇,106冯桥镇,107路河镇,108闫集镇,109毛堌堆镇,110包公庙镇,111临河店镇,112勒马镇,113娄店镇\n411421:001绿洲街道,002南华街道,101人和镇,102龙塘镇,103北关镇,104程庄镇,105孙六镇,106王庄寨镇,107白云寺镇,108庄子镇,109王桥镇,110双塔镇,111野岗镇,112老颜集镇,113林七镇,114褚庙镇,200伯党回族乡,201花园乡,207胡集回族乡\n411422:001凤城街道,002董店街道,100长岗镇,101平岗镇,102周堂镇,103蓼堤镇,104西陵寺镇,105城关回族镇,106潮庄镇,107尚屯镇,108河堤镇,109匡城镇,200后台乡,202河集乡,203孙聚寨乡,204白楼乡,206白庙乡,207胡堂乡,208尤吉屯乡,211涧岗乡\n411423:100城关回族镇,101张弓镇,102柳河镇,103逻岗镇,104石桥镇,105黄岗镇,106华堡镇,107阳驿镇,203刘楼乡,204程楼乡,205乔楼乡,206城郊乡,209孔集乡,210赵村乡\n411424:001浦东街道,002凤凰街道,003春水街道,004双河街道,101陈青集镇,102起台镇,103胡襄镇,104慈圣镇,105安平镇,106远襄镇,107岗王镇,108伯岗镇,109张桥镇,110朱襄镇,111老王集镇,203洪恩乡,206马集乡,207牛城乡,208惠济乡,212申桥乡,213李原乡,214皇集乡\n411425:100城关镇,101界沟镇,102木兰镇,103杜集镇,104谷熟镇,105大杨集镇,106贾寨镇,107利民镇,108张集镇,109站集镇,110稍岗镇,111乔集镇,112大侯镇,113黄冢镇,114田庙镇,201沙集乡,202店集乡,204闻集乡,205芒种桥乡,207刘店乡,210城郊乡,211郑集乡,212李老家乡,214镇里堌乡,215古王集乡,219刘集乡\n411426:001栗城街道,002曹集街道,101会亭镇,102马头镇,103济阳镇,104李集镇,105车站镇,106杨集镇,107韩道口镇,108罗庄镇,109太平镇,110火店镇,111北岭镇,112郭店镇,113何营镇,114业庙镇,201胡桥乡,202歧河乡,205中峰乡,207桑堌乡,210王集乡,211刘店集乡,212骆集乡,214孔庄乡\n411481:001演集街道,002崇法寺街道,003侯岭街道,004沱滨街道,005日月湖街道,006雪枫街道,102芒山镇,103高庄镇,104酂城镇,105裴桥镇,106马桥镇,107薛湖镇,111太丘镇,112十八里镇,113陈集镇,114蒋口镇,115苗桥镇,116茴村镇,117顺和镇,118李寨镇,119龙岗镇,120酂阳镇,121马牧镇,122大王集镇,123刘河镇,124双桥镇,125卧龙镇,126黄口镇,127新桥镇,128条河镇,129陈官庄镇\n411502:001老城街道,002民权街道,003车站街道,004五里墩街道,005五星街道,006金牛山街道,007南湾街道,008湖东街道,009双井街道,101吴家店镇,102东双河镇,103李家寨镇,104董家河镇,105浉河港镇,106游河镇,206谭家河乡,207柳林乡,208十三里桥乡\n411503:001甘岸街道,002平桥街道,003前进街道,004羊山街道,005南京路街道,006五里店街道,007平西街道,008平东街道,009震雷山街道,010龙飞山街道,011城东街道,101明港镇,103邢集镇,105平昌关镇,106五里镇,107洋河镇,108肖王镇,202龙井乡,203胡店乡,205彭家湾乡,206长台关乡,207肖店乡,209王岗乡,210高梁店乡,211查山乡\n411521:001宝城街道,002龙山街道,003丽水街道,101周党镇,102竹竿镇,103灵山镇,104子路镇,105楠杆镇,106青山镇,107潘新镇,108彭新镇,109莽张镇,110东铺镇,111铁铺镇,112高店镇,202庙仙乡,204定远乡,205山店乡,207朱堂乡,208尤店乡\n411522:001弦山街道,002紫水街道,101十里镇,102寨河镇,103孙铁铺镇,104马畈镇,105泼陂河镇,106白雀园镇,107砖桥镇,201仙居乡,203北向店乡,204罗陈乡,206殷棚乡,207南向店乡,208晏河乡,210凉亭乡,212斛山乡,213槐店乡,215文殊乡\n411523:001金兰山街道,002新集街道,003香山街道,101沙窝镇,103吴陈河镇,104苏河镇,105八里畈镇,201周河乡,202陡山河乡,203浒湾乡,204千斤乡,205卡房乡,206郭家河乡,207陈店乡,208箭厂河乡,209泗店乡,210田铺乡\n411524:001赤城街道,002鲇鱼山街道,101上石桥镇,102鄢岗镇,103双椿铺镇,104汪桥镇,105余集镇,106达权店镇,107丰集镇,108观庙镇,109汪岗镇,110金刚台镇,111河凤桥镇,204李集乡,207苏仙石乡,209伏山乡,212吴河乡,213冯店乡,215长竹园乡\n411525:001蓼城街道,002番城街道,003秀水街道,004阳关街道,101陈淋子镇,102黎集镇,103蒋集镇,104往流镇,105郭陆滩镇,106胡族铺镇,107方集镇,108三河尖镇,109段集镇,110张广庙镇,111汪棚镇,112分水亭镇,113石佛店镇,114陈集镇,115武庙集镇,116泉河铺镇,117祖师庙镇,118李店镇,119沙河铺镇,120徐集镇,121马堽集镇,122草庙集镇,201洪埠乡,202杨集乡,206南大桥乡,208赵岗乡,211张老埠乡,222丰港乡,223柳树店乡,224观堂乡\n411526:001弋阳街道,002春申街道,003定城街道,004老城街道,005广济街道,101双柳树镇,102伞陂镇,103卜塔集镇,105仁和镇,106付店镇,107踅孜镇,108桃林铺镇,109黄寺岗镇,110江家集镇,111魏岗镇,201传流店乡,203张集乡,204来龙乡,205隆古乡,206谈店乡,207上油岗乡,209白店乡\n411527:001顺河街道,002滨湖街道,003栏杆街道,004桂花街道,101马集镇,103防胡镇,104新里镇,105期思镇,106赵集镇,200台头乡,201王家岗乡,202固城乡,203三空桥乡,204张里乡,206邓湾乡,207张庄乡,208王店乡,209谷堆乡,212芦集乡\n411528:001谯楼街道,002龙湖街道,003淮河街道,004澺河街道,101包信镇,102夏庄镇,103东岳镇,104项店镇,105小茴店镇,106曹黄林镇,201孙庙乡,202路口乡,203彭店乡,204杨店乡,205张陶乡,206白土店乡,207岗李店乡,208长陵乡,209陈棚乡,210临河乡,211关店乡,214八里岔乡\n411602:001陈州街回族街道,002七一路街道,003荷花路街道,004人和街街道,005小桥街街道,010城南街道,011城北街道,012文昌街道,013搬口街道,014华耀城街道,015太昊路街道,016淮河路街道,017金海路街道,018许湾街道,019李埠口街道,020永福街道\n411603:001柳湖街道,002王店街道,003淮宁街道,004白楼街道,101新站镇,102鲁台镇,103四通镇,104临蔡镇,105安岭镇,107刘振屯镇,200朱集乡,201豆门乡,202冯塘乡,205大连乡,206葛店乡,207黄集乡,208齐老乡,209郑集乡,210曹河乡\n411621:001桐丘街道,002扶亭街道,003帛亭街道,004大李庄街道,101崔桥镇,102江村镇,103白潭镇,104韭园镇,105练寺镇,106大新镇,107包屯镇,108汴岗镇,200曹里乡,201柴岗乡,202固城乡,203吕潭乡\n411622:001娲城街道,002箕子台街道,003昆山街道,004皮营街道,005华泰街道,101西夏亭镇,102逍遥镇,103奉母镇,104红花集镇,105聂堆镇,106东夏亭镇,107西华营镇,108址坊镇,109迟营镇,110大王庄镇,200田口乡,201清河驿乡,203东王营乡,205李大庄乡,206叶埠口乡,208黄桥乡,209艾岗乡\n411623:001东城街道,002新城街道,003老城街道,004阳城街道,101黄寨镇,102练集镇,103魏集镇,104固墙镇,105白寺镇,106巴村镇,107谭庄镇,108邓城镇,109胡吉镇,110姚集镇,111郝岗镇,112张庄镇,202平店乡,203袁老乡,204化河乡,206舒庄乡,207大武乡,208张明乡,211汤庄乡\n411624:001东城街道,002北城街道,100槐店回族镇,101刘庄店镇,102留福镇,103老城镇,104赵德营镇,105付井镇,106纸店镇,107新安集镇,108白集镇,109刘湾镇,110莲池镇,111洪山镇,112周营镇,113邢庄镇,114北杨集镇,115冯营镇,201石槽集乡,202范营乡,203李老庄乡,209卞路口乡\n411625:001洺南街道,002洺北街道,003新城街道,004丹阳街道,101吴台镇,102南丰镇,103白马镇,104宁平镇,105宜路镇,106钱店镇,107汲冢镇,108石槽镇,109汲水镇,110巴集镇,201虎岗乡,203张完集乡,204丁村乡,205双楼乡,206秋渠乡,207东风乡,209李楼乡,210胡集乡\n411627:001阳夏街道,002毛庄街道,101常营镇,102逊母口镇,103老冢镇,104朱口镇,105马头镇,106龙曲镇,107板桥镇,108符草楼镇,109马厂镇,111张集镇,112清集镇,113大许寨镇,114转楼镇,115高贤镇,200城郊乡,201杨庙乡,202王集乡,204芝麻洼乡,206独塘乡,208五里口乡,210高朗乡\n411628:001卫真街道,002鸣鹿街道,003谷阳街道,004真源街道,101玄武镇,102宋河镇,103太清宫镇,104王皮溜镇,105试量镇,106辛集镇,107马铺镇,108涡北镇,109杨湖口镇,110贾滩镇,111张店镇,112观堂镇,114生铁冢镇,201郑家集乡,205赵村乡,206任集乡,207唐集乡,208高集乡,209邱集乡,210穆店乡\n411681:001花园街道,002水寨街道,003东方街道,004莲花街道,005千佛阁街道,006光武街道,101南顿镇,102孙店镇,103李寨镇,104贾岭镇,105高寺镇,106新桥镇,107付集镇,108官会镇,109丁集镇,110郑郭镇,111秣陵镇,112王明口镇,113范集镇,114永丰镇,115三店镇\n411702:001人民街街道,002东风路街道,003西园街街道,004新华街街道,005南海街道,006雪松街道,007顺河街道,008老街街道,009橡林街道,010刘阁街道,012香山街道,013古城街道,100水屯镇,101蚁蜂镇,102沙河店镇,103板桥镇,104诸市镇,207朱古洞乡,208胡庙乡,211老河乡,212关王庙乡\n411721:001柏城街道,002柏亭街道,003柏苑街道,101五沟营镇,102权寨镇,103师灵镇,104出山镇,105盆尧镇,106嫘祖镇,107宋集镇,108二郎镇,109重渠镇,203人和乡,205谭店乡,208芦庙乡,209杨庄乡,210专探乡,212蔡寨回族乡,213焦庄乡\n411722:001蔡都街道,002芦岗街道,003卧龙街道,004重阳街道,101黄埠镇,102杨集镇,103洙湖镇,104党店镇,105朱里镇,106华陂镇,107塔桥镇,108东洪镇,109邵店镇,110和店镇,111五龙镇,112韩寨镇,113蔡沟镇,201大路李乡,202无量寺乡,205杨屯乡,209齐海乡,210崇礼乡,212东岸乡,215小岳寺乡,216西洪乡,217百尺乡\n411723:001古槐街道,002清河街道,003东皇街道,004郭楼街道,101杨埠镇,102东和店镇,103庙湾镇,104射桥镇,105西洋店镇,106阳城镇,108李屯镇,109万金店镇,110高杨店镇,111万冢镇,112双庙镇,202十字路乡,205玉皇庙乡,208老王岗乡,209辛店乡\n411724:001真阳街道,002清源街道,101寒冻镇,102汝南埠镇,103铜钟镇,104陡沟镇,105熊寨镇,106大林镇,107永兴镇,108袁寨镇,109雷寨镇,110兰青镇,200慎水乡,201傅寨乡,203新阮店乡,204油坊店乡,208王勿桥乡,210闾河乡,212皮店乡,213彭桥乡\n411725:001盘龙街道,002三里河街道,003朗陵街道,101竹沟镇,102任店镇,103新安店镇,104留庄镇,105刘店镇,107瓦岗镇,108双河镇,109石滚河镇,110李新店镇,111普会寺镇\n411726:001泌水街道,002花园街道,003古城街道,102羊册镇,103马谷田镇,105春水镇,106赊湾镇,107官庄镇,108郭集镇,109泰山庙镇,110王店镇,111杨家集镇,112高店镇,113高邑镇,114象河镇,201盘古乡,204铜山乡,206下碑寺乡,208付庄乡,209贾楼乡,210黄山口乡,215双庙街乡\n411727:001汝宁街道,002古塔街道,003三门闸街道,004宿鸭湖街道,101王岗镇,102梁祝镇,103和孝镇,104老君庙镇,105留盆镇,106金铺镇,107东官庄镇,108罗店镇,109常兴镇,110韩庄镇,111三桥镇,112张楼镇,204南余店乡,212板店乡\n411728:001莲花湖街道,002灈阳街道,003车站街道,004褚堂街道,005吴房街道,102玉山镇,103嵖岈山镇,104石寨铺镇,105和兴镇,106沈寨镇,107阳丰镇,108常庄镇,109花庄镇,204槐树乡,209文城乡\n411729:001古吕街道,002今是街道,003月亮湾街道,101砖店镇,102陈店镇,103佛阁寺镇,104练村镇,105棠村镇,106韩集镇,107龙口镇,108李桥回族镇,109黄楼镇,110孙召镇,111余店镇,112栎城镇,204河坞乡,205关津乡,206宋岗乡,207顿岗乡,208涧头乡,209杨庄户乡,210化庄乡,213弥陀寺乡\n419001:001沁园街道,002济水街道,003北海街道,004天坛街道,005玉泉街道,100克井镇,101五龙口镇,102轵城镇,103承留镇,104邵原镇,105坡头镇,106梨林镇,107大峪镇,108思礼镇,109王屋镇,110下冶镇\n420102:002大智街道,003一元街道,004车站街道,005四唯街道,006永清街道,007西马街道,008球场街道,009劳动街道,010二七街道,011新村街道,012丹水池街道,014台北街道,015花桥街道,016谌家矶街道,017后湖街道,018塔子湖街道\n420103:001民族街道,002花楼街道,003水塔街道,004民权街道,005满春街道,006民意街道,007新华街道,008万松街道,009唐家墩街道,010北湖街道,011前进街道,012常青街道,013汉兴街道\n420104:001古田街道,002韩家墩街道,003宗关街道,004汉水桥街道,005宝丰街道,006荣华街道,008汉中街道,009汉正街道,010六角亭街道,011长丰街道,012易家街道\n420105:002建桥街道,004晴川街道,005鹦鹉街道,006洲头街道,007五里墩街道,008琴断口街道,009江汉二桥街道,010永丰街道,011江堤街道,012四新街道,013龙阳街道\n420106:001积玉桥街道,002杨园街道,003徐家棚街道,005粮道街道,006中华路街道,007黄鹤楼街道,008紫阳街道,009白沙洲街道,010首义路街道,011中南路街道,012水果湖街道,013珞珈山街道,014石洞街道,015南湖街道\n420107:001红卫路街道,002冶金街道,003新沟桥街道,004红钢城街道,005工人村街道,006青山镇街道,008武东街道,009白玉山街道,010钢花村街道,011钢都花园街道\n420111:001珞南街道,002关山街道,003狮子山街道,004张家湾街道,005梨园街道,006卓刀泉街道,007洪山街道,008和平街道,011青菱街道,012九峰街道,013左岭街道,014花山街道,015八吉府街道,205天兴乡\n420112:001吴家山街道,002柏泉街道,004将军路街道,005慈惠街道,006走马岭街道,007径河街道,008长青街道,009新沟镇街道,011辛安渡街道,012东山街道,014金银湖街道\n420113:001纱帽街道,002东荆街道,003湘口街道,004邓南街道\n420114:001蔡甸街道,002奓山街道,003永安街道,004侏儒山街道,005大集街道,006张湾街道,007索河街道,008沌口街道,009军山街道,010沌阳街道,011玉贤街道,200消泗乡\n420115:001纸坊街道,002金口街道,003乌龙泉街道,005郑店街道,010五里界街道,011安山街道,013山坡街道,017法泗街道,018湖泗街道,019舒安街道,020关东街道,021佛祖岭街道,022豹澥街道,023龙泉街道,024滨湖街道\n420116:001前川街道,002祁家湾街道,003横店街道,004罗汉寺街道,005滠口街道,006六指街道,007天河街道,008武湖街道,009王家河街道,010长轩岭街道,011李家集街道,012姚家集街道,013蔡家榨街道,014三里桥街道,015蔡店街道,201木兰乡\n420117:001邾城街道,002阳逻街道,003仓埠街道,004汪集街道,005李集街道,006三店街道,007潘塘街道,008旧街街道,009双柳街道,010涨渡湖街道,012辛冲街道,013徐古街道,102凤凰镇\n420202:001沈家营街道,002黄石港街道,003胜阳港街道,005花湖街道\n420203:001八泉街道,002黄思湾街道,003澄月街道,004牧羊湖街道,007章山街道,100河口镇\n420204:001新下陆街道,002老下陆街道,003东方山街道,004团城山街道\n420205:001铁山街道\n420222:100兴国镇,101富池镇,102黄颡口镇,103韦源口镇,104太子镇,105大王镇,106陶港镇,107白沙镇,108浮屠镇,109三溪镇,110龙港镇,111洋港镇,112排市镇,113木港镇,114枫林镇,115王英镇\n420281:001东岳路街道,002东风路街道,003金湖街道,004罗家桥街道,005金山街道,100金牛镇,101保安镇,102灵乡镇,103金山店镇,106还地桥镇,107殷祖镇,109刘仁八镇,110陈贵镇,111大箕铺镇,112汪仁镇,202茗山乡\n420302:001武当路街道,002二堰街道,003五堰街道,005白浪街道,100大川镇,200茅塔乡,201鸳鸯乡\n420303:001花果街道,002红卫街道,003车城路街道,004汉江路街道,100黄龙镇,101柏林镇,200方滩乡,201西沟乡\n420304:100城关镇,101安阳镇,102杨溪铺镇,103青曲镇,104白桑关镇,105南化塘镇,106白浪镇,107刘洞镇,108谭山镇,109梅铺镇,110青山镇,111茶店镇,112柳陂镇,113鲍峡镇,114胡家营镇,115谭家湾镇,200大柳乡,201五峰乡,202叶大乡\n420322:100城关镇,101土门镇,102上津镇,103店子镇,104夹河镇,105羊尾镇,106观音镇,107马安镇,108河夹镇,200香口乡,201关防乡,202湖北口回族乡,203景阳乡,204六郎乡,205涧池乡,206安家乡\n420323:100城关镇,101溢水镇,102麻家渡镇,103宝丰镇,104擂鼓镇,105秦古镇,106得胜镇,107上庸镇,108官渡镇,200潘口乡,201竹坪乡,202大庙乡,203双台乡,204楼台乡,205文峰乡,206深河乡,207柳林乡\n420324:100城关镇,101蒋家堰镇,102中峰镇,103水坪镇,104县河镇,105泉溪镇,106丰溪镇,107龙坝镇,108兵营镇,109汇湾镇,110新洲镇,201鄂坪乡,203天宝乡,206桃源乡,207向坝乡\n420325:100城关镇,101军店镇,102化龙堰镇,103土城镇,104大木厂镇,105青峰镇,106门古寺镇,107白鹤镇,108野人谷镇,109红塔镇,110窑淮镇,111尹吉甫镇,203姚坪乡,205沙河乡,206万峪河乡,208上龛乡,209中坝乡,210九道乡,211回龙乡,212五台乡\n420381:001均州路街道,002大坝街道,003丹赵路街道,004武当山街道,005三官殿街道,100土关垭镇,101浪河镇,102丁家营镇,103六里坪镇,104盐池河镇,105均县镇,106习家店镇,107蒿坪镇,108石鼓镇,109凉水河镇,110官山镇,111龙山镇\n420502:001西陵街道,002学院街道,003云集街道,005西坝街道,006葛洲坝街道,007夜明珠街道,008东苑街道,009南苑街道,010北苑街道,011窑湾街道\n420503:001大公桥街道,002万寿桥街道,003宝塔河街道,004伍家岗街道,201伍家乡\n420504:001点军街道,101艾家镇,102桥边镇,202联棚乡,203土城乡\n420505:001古老背街道,002虎牙街道,003云池街道\n420506:001小溪塔街道,101樟村坪镇,102雾渡河镇,103太平溪镇,104三斗坪镇,105乐天溪镇,106分乡镇,107龙泉镇,108鸦鹊岭镇,109黄花镇,201下堡坪乡,203邓村乡\n420525:101鸣凤镇,102花林寺镇,103旧县镇,104洋坪镇,105茅坪场镇,106嫘祖镇,201河口乡\n420526:101昭君镇,102峡口镇,103南阳镇,104古夫镇,105黄粮镇,106水月寺镇,201高桥乡,202榛子乡\n420527:101茅坪镇,102归州镇,103屈原镇,104沙镇溪镇,105两河口镇,106郭家坝镇,107杨林桥镇,108九畹溪镇,201水田坝乡,202泄滩乡,203梅家河乡,204磨坪乡\n420528:101龙舟坪镇,102高家堰镇,103磨市镇,104都镇湾镇,105资丘镇,106渔峡口镇,107榔坪镇,108贺家坪镇,201大堰乡,202鸭子口乡,203火烧坪乡\n420529:101五峰镇,102长乐坪镇,103渔洋关镇,104仁和坪镇,105湾潭镇,201傅家堰乡,202牛庄乡,203采花乡\n420581:001陆城街道,101红花套镇,102高坝洲镇,103聂家河镇,104松木坪镇,105枝城镇,106姚家店镇,107五眼泉镇,108王家畈镇,203潘家湾土家族乡\n420582:001玉阳街道,002坝陵街道,003玉泉街道,101两河镇,102河溶镇,103淯溪镇,104庙前镇,105王店镇,106半月镇,107草埠湖镇\n420583:001马家店街道,101安福寺镇,102白洋镇,103顾家店镇,104董市镇,105仙女镇,106问安镇,107七星台镇,108百里洲镇\n420602:001古城街道,002真武山街道,003庞公街道,004檀溪街道,005隆中街道,006余家湖街道,100欧庙镇,101卧龙镇,200尹集乡\n420606:001汉江街道,002王寨街道,003中原街道,004定中门街道,005清河口街道,006屏襄门街道,007米公街道,008柿铺街道,009七里河街道,010紫贞街道,100牛首镇,101太平店镇,102团山镇\n420607:001张湾街道,002刘集街道,003肖湾街道,004六两河街道,005浩然街道,006金华街道,101龙王镇,102石桥镇,103黄集镇,104伙牌镇,105古驿镇,106朱集镇,107程河镇,108双沟镇,109张家集镇,110黄龙镇,111峪山镇,112东津镇,113米庄镇\n420624:100城关镇,101武安镇,102九集镇,103李庙镇,104长坪镇,105薛坪镇,106板桥镇,107巡检镇,108东巩镇,109肖堰镇\n420625:100城关镇,101石花镇,102盛康镇,103庙滩镇,104茨河镇,105南河镇,106紫金镇,107冷集镇,108五山镇,200赵湾乡\n420626:100城关镇,101黄堡镇,102后坪镇,103龙坪镇,104店垭镇,105马良镇,106歇马镇,107马桥镇,108寺坪镇,109过渡湾镇,200两峪乡\n420682:001光化街道,002酂阳街道,100孟楼镇,101竹林桥镇,102薛集镇,103张集镇,104仙人渡镇,105洪山嘴镇,106李楼镇,200袁冲乡\n420683:001北城街道,002南城街道,003环城街道,100琚湾镇,101七方镇,102杨垱镇,103太平镇,104新市镇,105鹿头镇,106刘升镇,107兴隆镇,108王城镇,109吴店镇,110熊集镇,111平林镇\n420684:001鄢城街道,002南营街道,003龙头街道,100郑集镇,101小河镇,102刘猴镇,103孔湾镇,104流水镇,105板桥店镇,106王集镇,107雷河镇\n420702:100太和镇,101东沟镇,102梁子镇,103涂家垴镇,104沼山镇\n420703:100华容镇,101葛店镇,102庙岭镇,103段店镇,200临江乡,201蒲团乡\n420704:001凤凰街道,002古楼街道,003西山街道,004樊口街道,100泽林镇,101杜山镇,102新庙镇,103碧石渡镇,104汀祖镇,105燕矶镇,106杨叶镇,107花湖镇,108长港镇,200沙窝乡\n420802:001龙泉街道,002泉口街道,100栗溪镇,101子陵铺镇,102漳河镇,103马河镇,104石桥驿镇,105牌楼镇,200仙居乡\n420804:001掇刀石街道,002白庙街道,003兴隆街道,004双喜街道,100团林铺镇,101麻城镇\n420822:100沙洋镇,101五里铺镇,102十里铺镇,103纪山镇,104拾回桥镇,105后港镇,107毛李镇,108官垱镇,109李市镇,110马良镇,111高阳镇,112沈集镇,113曾集镇\n420881:001郢中街道,002皇庄街道,100洋梓镇,101长寿镇,102丰乐镇,103胡集镇,104双河镇,105磷矿镇,106文集镇,107冷水镇,108石牌镇,109旧口镇,110柴湖镇,111长滩镇,112东桥镇,113客店镇,114张集镇,200九里回族乡\n420882:001新市街道,002永兴街道,003温泉街道,102曹武镇,103罗店镇,105宋河镇,106坪坝镇,107三阳镇,108绿林镇,109杨集镇,110孙桥镇,111石龙镇,112永漋镇,114雁门口镇,115钱场镇\n420902:001书院街道,002新华街道,003广场街道,004车站街道,100新铺镇,101西河镇,102杨店镇,103陡岗镇,104肖港镇,105毛陈镇,106三汊镇,107祝站镇,200朋兴乡,201卧龙乡,202闵集乡\n420921:100花园镇,101丰山镇,102周巷镇,103小河镇,104王店镇,105卫店镇,106白沙镇,107邹岗镇,200小悟乡,201季店乡,202花西乡,203陡山乡\n420922:100城关镇,101阳平镇,102芳畈镇,103新城镇,104夏店镇,105刘集镇,106河口镇,107四姑镇,108吕王镇,109黄站镇,110宣化店镇,111丰店镇,112大新镇,113三里城镇,201高店乡,202彭店乡,203东新乡\n420923:100城关镇,101义堂镇,102曾店镇,103吴铺镇,104伍洛镇,105下辛店镇,106道桥镇,107隔蒲潭镇,108胡金店镇,200倒店乡,201沙河乡,202清明河乡\n420981:001城中街道,002城北街道,003四里棚街道,004东马坊街道,005长江埠街道,100田店镇,101杨河镇,102三合镇,103郎君镇,105天鹅镇,106义和镇,107陈河镇,108杨岭镇,109汤池镇,110黄滩镇\n420982:001府城街道,002南城街道,100赵棚镇,101李店镇,102巡店镇,103棠棣镇,104雷公镇,105王义贞镇,106孛畈镇,107烟店镇,108洑水镇,200陈店乡,201辛榨乡,202木梓乡,203接官乡\n420984:001仙女山街道,002汈东街道,101马口镇,102脉旺镇,103城隍镇,104分水镇,105沉湖镇,106田二河镇,107回龙镇,108新堰镇,109垌塚镇,110麻河镇,111刘家隔镇,112新河镇,113庙头镇,114杨林沟镇,200西江乡,201湾潭乡,202南河乡,203马鞍乡,204里潭乡,205韩集乡\n421002:001中山路街道,002崇文街街道,003解放路街道,004胜利街街道,005朝阳路街道,006西湖街道,007立新街道,008鱼农桥街道,100锣场镇,101岑河镇,102观音垱镇,103关沮镇,202联合乡\n421003:001西城街道,002东城街道,003城南街道,004凤凰街道,005太湖港街道,100纪南镇,101川店镇,102马山镇,103八岭山镇,104李埠镇,105弥市镇,106郢城镇\n421022:100埠河镇,101斗湖堤镇,102夹竹园镇,103闸口镇,104杨家厂镇,105麻豪口镇,106藕池镇,107黄山头镇,108孟家溪镇,109南平镇,110章庄铺镇,111狮子口镇,112斑竹垱镇,113毛家港镇,200甘家厂乡,201章田寺乡\n421024:100资市镇,101滩桥镇,102熊河镇,103白马寺镇,104沙岗镇,105普济镇,106郝穴镇,200马家寨乡,201秦市乡\n421081:001绣林街道,002笔架山街道,100新厂镇,101横沟市镇,102小河口镇,103桃花山镇,104调关镇,105东升镇,106高基庙镇,107南口镇,108高陵镇,109团山寺镇,120大垸镇,202久合垸乡\n421083:001新堤街道,004滨湖街道,100螺山镇,101乌林镇,102龙口镇,103燕窝镇,104新滩镇,105峰口镇,106曹市镇,107府场镇,108戴家场镇,109瞿家湾镇,110沙口镇,111万全镇,112汊河镇,113黄家口镇,200老湾回族乡\n421087:001新江口街道,002乐乡街道,101南海镇,102八宝镇,103涴市镇,104老城镇,105陈店镇,106王家桥镇,107斯家场镇,108杨林市镇,109纸厂河镇,110街河市镇,111洈水镇,112刘家场镇,113沙道观镇,200万家乡,201卸甲坪土家族乡\n421088:100容城镇,101朱河镇,102新沟镇,103龚场镇,104周老嘴镇,105黄歇口镇,106汪桥镇,107程集镇,108分盐镇,109毛市镇,110福田寺镇,111上车湾镇,112汴河镇,113尺八镇,114白螺镇,115网市镇,116三洲镇,117桥市镇,200红城乡,201棋盘乡,202柘木乡\n421102:001赤壁街道,002东湖街道,003禹王街道,004南湖街道,005西湖街道,101路口镇,102堵城镇,103陈策楼镇,200陶店乡\n421121:100团风镇,101淋山河镇,102方高坪镇,103回龙山镇,104马曹庙镇,105上巴河镇,106总路咀镇,107但店镇,200贾庙乡,201杜皮乡\n421122:100城关镇,101七里坪镇,102华家河镇,103二程镇,104上新集镇,105高桥镇,106觅儿寺镇,107八里湾镇,108太平桥镇,109永佳河镇,200杏花乡\n421123:100凤山镇,101骆驼坳镇,103大河岸镇,104九资河镇,105胜利镇,106河铺镇,107三里畈镇,108匡河镇,109白庙河镇,110大崎镇,201白莲河乡,209平湖乡\n421124:100温泉镇,101南河镇,102红山镇,103金家铺镇,104石头咀镇,105草盘地镇,106雷家店镇,107杨柳湾镇,200方家咀乡,201孔家坊乡,202陶家河乡\n421125:100清泉镇,101巴河镇,102竹瓦镇,103汪岗镇,104团陂镇,105关口镇,106白莲镇,107蔡河镇,108洗马镇,109丁司垱镇,110散花镇,111兰溪镇,200绿杨乡\n421126:100漕河镇,101赤东镇,102蕲州镇,103管窑镇,104彭思镇,105横车镇,106株林镇,107刘河镇,108狮子镇,109青石镇,110张塝镇,111大同镇,112檀林镇,200向桥乡\n421127:100黄梅镇,101孔垄镇,102小池镇,103下新镇,104大河镇,105停前镇,106五祖镇,107濯港镇,108蔡山镇,109新开镇,110独山镇,111分路镇,200柳林乡,201杉木乡,202苦竹乡,203刘佐乡\n421181:002鼓楼街道,003南湖街道,004龙池桥街道,005黄金桥街道,100中馆驿镇,101宋埠镇,102歧亭镇,103白果镇,104夫子河镇,105阎家河镇,106张家畈镇,107木子店镇,108盐田河镇,109三河口镇,110黄土岗镇,111福田河镇,112乘马岗镇,113顺河镇,114龟山镇,200铁门岗乡\n421182:001武穴街道,002刊江街道,003田家镇街道,004万丈湖街道,100梅川镇,101余川镇,102花桥镇,103大金镇,104石佛寺镇,105四望镇,106大法寺镇,107龙坪镇\n421202:001温泉街道,002浮山街道,003永安街道,100汀泗桥镇,101向阳湖镇,102官埠桥镇,103横沟桥镇,104贺胜桥镇,105双溪桥镇,106马桥镇,107桂花镇,108高桥镇,200大幕乡\n421221:100陆溪镇,101高铁岭镇,102官桥镇,103鱼岳镇,104新街镇,105渡普镇,106潘家湾镇,107簰洲湾镇\n421222:100隽水镇,101麦市镇,102塘湖镇,103关刀镇,104沙堆镇,105五里镇,106石南镇,107北港镇,108马港镇,200四庄乡,201大坪乡\n421223:100天城镇,101沙坪镇,102石城镇,103桂花泉镇,104白霓镇,105路口镇,106金塘镇,107青山镇,200肖岭乡,201铜钟乡,202港口乡,203高枧乡\n421224:100通羊镇,101南林桥镇,102厦铺镇,103闯王镇,104九宫山镇,105洪港镇,106大畈镇,108黄沙铺镇,200大路乡,201杨芳林乡,202燕厦乡,203慈口乡\n421281:001蒲圻街道,002陆水湖街道,003赤马港街道,100新店镇,101赵李桥镇,102茶庵岭镇,103中伙铺镇,104官塘驿镇,105神山镇,106车埠镇,107周郎嘴回族镇,108柳山湖镇,109黄盖湖镇,200余家桥乡\n421303:001西城街道,002东城街道,003南郊街道,004北郊街道,005涢水街道,100淅河镇,101万店镇,122何店镇,123洛阳镇,124府河镇\n421321:100高城镇,101殷店镇,102草店镇,103小林镇,104淮河镇,105万和镇,106尚市镇,107厉山镇,108唐县镇,109吴山镇,110安居镇,111新街镇,112澴潭镇,113洪山镇,114长岗镇,115三里岗镇,116柳林镇,117均川镇,118万福镇\n421381:001应山街道,002十里街道,003广水街道,004城郊街道,100武胜关镇,101杨寨镇,102陈巷镇,104长岭镇,105马坪镇,106关庙镇,107余店镇,108吴店镇,109郝店镇,110蔡河镇,111太平镇,112李店镇,113骆店镇\n422801:001舞阳坝街道,002六角亭街道,003小渡船街道,004金子坝街道,005七里坪街道,100龙凤镇,101崔家坝镇,102板桥镇,103白杨坪镇,104三岔镇,105盛家坝镇,201新塘乡,202红土乡,203沙地乡,205太阳河乡,206屯堡乡,207白果乡,208芭蕉侗族乡\n422802:001都亭街道,002东城街道,101柏杨坝镇,102汪营镇,103建南镇,104忠路镇,105团堡镇,106谋道镇,107毛坝镇,108文斗镇,200凉雾乡,201元堡乡,202南坪乡,205沙溪乡\n422822:100业州镇,101高坪镇,102红岩寺镇,103景阳镇,104官店镇,105花坪镇,106长梁镇,201茅田乡,202龙坪乡,203三里乡\n422823:100信陵镇,101东瀼口镇,102沿渡河镇,103官渡口镇,104茶店子镇,105绿葱坡镇,106大支坪镇,107野三关镇,108水布垭镇,109清太坪镇,200溪丘湾乡,201金果坪乡\n422825:100珠山镇,101椒园镇,102沙道沟镇,103李家河镇,104高罗镇,200万寨乡,201长潭河侗族乡,203晓关侗族乡,205椿木营乡\n422826:100高乐山镇,101朝阳寺镇,102坪坝营镇,103忠堡镇,104清坪镇,105唐崖镇,106曲江镇,202活龙坪乡,203小村乡,204黄金洞乡\n422827:100翔凤镇,101百福司镇,102大河镇,103绿水镇,104旧司镇,105革勒车镇,201漫水乡,203三胡乡\n422828:100容美镇,101走马镇,102太平镇,103燕子镇,104中营镇,201铁炉白族乡,202五里乡,204下坪乡,205邬阳乡\n429004:001沙嘴街道,002干河街道,003龙华山街道,004杜湖街道,101郑场镇,102毛嘴镇,103剅河镇,104三伏潭镇,105胡场镇,106长埫口镇,107西流河镇,108沙湖镇,109杨林尾镇,110彭场镇,111张沟镇,112郭河镇,113沔城回族镇,114通海口镇,115陈场镇\n429005:001园林街道,002泽口街道,003广华寺街道,004周矶街道,005杨市街道,006泰丰街道,007高场街道,100竹根滩镇,101渔洋镇,102老新镇,103熊口镇,104王场镇,105高石碑镇,106积玉口镇,107浩口镇,108张金镇,109龙湾镇\n429006:001竟陵街道,002侯口街道,003杨林街道,100多宝镇,101拖市镇,102张港镇,103蒋场镇,104汪场镇,105渔薪镇,106黄潭镇,107岳口镇,108横林镇,109彭市镇,110麻洋镇,111多祥镇,112干驿镇,113马湾镇,114卢市镇,115小板镇,116九真镇,118皂市镇,119胡市镇,120石家河镇,121佛子山镇,201净潭乡\n429021:100松柏镇,101阳日镇,102木鱼镇,103红坪镇,104新华镇,105大九湖镇,201宋洛乡,203下谷坪土家族乡\n430102:001文艺路街道,002朝阳街街道,003韭菜园街道,008五里牌街道,009火星街道,010马王堆街道,011东屯渡街道,012湘湖街道,013东岸街道,014荷花园街道,015马坡岭街道,016东湖街道,017定王台街道\n430103:002坡子街街道,004城南路街道,005裕南街街道,006金盆岭街道,007新开铺街道,008青园街道,009桂花坪街道,010先锋街道,011赤岭路街道,012文源街道,013黑石铺街道,014大托铺街道,015暮云街道,016南托街道\n430104:001望月湖街道,002岳麓街道,003桔子洲街道,004银盆岭街道,005观沙岭街道,006望城坡街道,007西湖街道,008咸嘉湖街道,009望岳街道,010梅溪湖街道,011麓谷街道,012坪塘街道,013含浦街道,014天顶街道,015洋湖街道,016学士街道,017东方红街道,101莲花镇,104雨敞坪镇\n430105:001芙蓉北路街道,002东风路街道,003清水塘街道,004望麓园街道,005湘雅路街道,006伍家岭街道,009新河街道,010通泰街街道,012四方坪街道,013洪山街道,015捞刀河街道,016浏阳河街道,017月湖街道,018沙坪街道,019秀峰街道,020青竹湖街道\n430111:001侯家塘街道,002左家塘街道,003圭塘街道,004砂子塘街道,005东塘街道,006雨花亭街道,007高桥街道,008井湾子街道,009洞井街道,010黎托街道,011同升街道,012东山街道,100跳马镇\n430112:001高塘岭街道,006白沙洲街道,007大泽湖街道,008月亮岛街道,009丁字湾街道,011金山桥街道,012黄金园街道,014铜官街道,015乌山街道,016雷锋街道,017白马街道,101桥驿镇,103茶亭镇,106靖港镇,107乔口镇,115白箬铺镇\n430121:001星沙街道,002湘龙街道,003泉塘街道,004榔梨街道,005长龙街道,102黄兴镇,104江背镇,105黄花镇,106春华镇,107果园镇,108路口镇,109高桥镇,110金井镇,111福临镇,112青山铺镇,113安沙镇,114北山镇,117开慧镇\n430181:001淮川街道,002集里街道,003荷花街道,004关口街道,100沙市镇,101淳口镇,102社港镇,103大围山镇,104官渡镇,105张坊镇,106达浒镇,107沿溪镇,108古港镇,109永和镇,110大瑶镇,111金刚镇,112文家市镇,114枨冲镇,115镇头镇,116普迹镇,117永安镇,118北盛镇,120龙伏镇,121澄潭江镇,122中和镇,123柏加镇,124洞阳镇,125高坪镇,127官桥镇,128葛家镇,132蕉溪镇,201小河乡\n430182:001玉潭街道,002城郊街道,003白马桥街道,004历经铺街道,101道林镇,102花明楼镇,103东湖塘镇,104夏铎铺镇,105双江口镇,106煤炭坝镇,107坝塘镇,109灰汤镇,110双凫铺镇,111老粮仓镇,112流沙河镇,113巷子口镇,114龙田镇,115黄材镇,116横市镇,117回龙铺镇,118大成桥镇,119青山桥镇,120金洲镇,121大屯营镇,122资福镇,203菁华铺乡,209喻家坳乡,211沩山乡,213沙田乡\n430202:001月塘街道,002茨菇塘街道,003宋家桥街道,004金山街道,005桂花街道,006明照街道,100仙庾镇\n430203:001贺家土街道,002建设街道,003建宁街道,004董家塅街道,005庆云街道,006龙泉街道,007枫溪街道,100白关镇\n430204:001田心街道,002响石岭街道,003清水塘街道,004铜塘湾街道,005井龙街道,006学林街道,007龙头铺街道,101云田镇\n430211:001嵩山路街道,002泰山路街道,003栗雨街道,004马家河街道,101群丰镇,102雷打石镇,103三门镇\n430212:100渌口镇,101朱亭镇,102淦田镇,103古岳峰镇,104南洲镇,105龙潭镇,106龙船镇,107龙门镇\n430223:003春联街道,004谭桥街道,005联星街道,006江桥街道,102酒埠江镇,103桃水镇,104鸾山镇,108丫江桥镇,109渌田镇,115石羊塘镇,119皇图岭镇,120菜花坪镇,121莲塘坳镇,122黄丰桥镇,123新市镇,124宁家坪镇,125网岭镇\n430224:001云阳街道,002思聪街道,003洣江街道,004下东街道,101界首镇,102严塘镇,103湖口镇,105马江镇,106高陇镇,109虎踞镇,111枣市镇,112火田镇,113秩堂镇,114腰潞镇,201桃坑乡,203舲舫乡\n430225:100霞阳镇,101沔渡镇,102十都镇,103水口镇,105鹿原镇,200垄溪乡,202策源乡,203下村乡,207船形乡,208中村瑶族乡\n430281:002阳三石街道,006来龙门街道,008仙岳山街道,009国瓷街道,010长庆街道,102白兔潭镇,103浦口镇,105王仙镇,106东富镇,107泗汾镇,108沈潭镇,109船湾镇,116均楚镇,117石亭镇,120李畋镇,121明月镇,122茶山镇,123左权镇,124枫林镇,125沩山镇,126孙家湾镇,127嘉树镇,128板杉镇,129官庄镇\n430302:001雨湖路街道,002城正街街道,004云塘街道,005广场街道,007窑湾街道,009昭潭街道,010先锋街道,011万楼街道,012和平街道,013九华街道,100鹤岭镇,101楠竹山镇,102姜畲镇,202长城乡,205响水乡\n430304:001岳塘街道,002东坪街道,004书院路街道,005下摄司街道,006建设路街道,008五里堆街道,010宝塔街道,012霞城街道,013荷塘街道,014板塘街道,015双马街道,101昭山镇\n430321:100易俗河镇,102谭家山镇,103中路铺镇,104茶恩寺镇,105河口镇,106射埠镇,107花石镇,108青山桥镇,109石鼓镇,111云湖桥镇,112石潭镇,113杨嘉桥镇,114乌石镇,115白石镇,202分水乡,203排头乡,205锦石乡\n430381:001望春门街道,002新湘路街道,003昆仑桥街道,004东山街道,100山枣镇,101栗山镇,102中沙镇,103虞唐镇,104潭市镇,105棋梓镇,106壶天镇,107翻江镇,108金石镇,109白田镇,110月山镇,111泉塘镇,112梅桥镇,113毛田镇,114龙洞镇,200东郊乡,202金薮乡,203育塅乡\n430382:100清溪镇,101银田镇,200韶山乡,203杨林乡\n430405:001广东路街道,002东风街道,003冶金街道,004苗圃街道,005粤汉街道,007衡州路街道,008东阳渡街道,100茶山坳镇,200和平乡,201酃湖乡\n430406:001先锋街道,002雁峰街道,003天马山街道,004黄茶岭街道,005白沙洲街道,006金龙坪街道,100岳屏镇\n430407:001人民路街道,002青山街道,003潇湘街道,004五一街道,005合江街道,006黄沙湾街道,007金源街道,101角山镇\n430408:002红湘街道,003华兴街道,004联合街道,005蒸湘街道,100呆鹰岭镇,101雨母山镇\n430412:001祝融街道,100南岳镇,203寿岳乡\n430421:100西渡镇,101集兵镇,103杉桥镇,104井头镇,105演陂镇,106金兰镇,107洪市镇,108曲兰镇,109金溪镇,110界牌镇,111渣江镇,112三湖镇,113台源镇,114关市镇,115库宗桥镇,116岘山镇,117石市镇,200樟木乡,201岣嵝乡,205栏垅乡,207大安乡,208溪江乡,210长安乡,211板市乡,212樟树乡\n430422:001云集街道,002车江街道,003向阳桥街道,103茶市镇,104冠市镇,105江口镇,106宝盖镇,108铁丝塘镇,109泉溪镇,110洪山镇,112谭子山镇,114泉湖镇,115柞市镇,116茅市镇,117硫市镇,118栗江镇,119近尾洲镇,121咸塘镇,122松江镇,124三塘镇,125花桥镇,127岐山镇,200相市乡\n430423:104长江镇,105新桥镇,107店门镇,108东湖镇,109白果镇,110萱洲镇,111开云镇,201永和乡,203福田铺乡,207贯塘乡,208江东乡,209岭坡乡\n430424:101石湾镇,102新塘镇,103大浦镇,104吴集镇,105甘溪镇,106杨林镇,107草市镇,108杨桥镇,109霞流镇,110荣桓镇,111高湖镇,112白莲镇,114蓬源镇,115洣水镇,117三樟镇,204南湾乡,211石滩乡\n430426:001洪桥街道,002玉合街道,003永昌街道,004白鹤街道,102金桥镇,103鸟江镇,104粮市镇,105河洲镇,106归阳镇,107过水坪镇,108双桥镇,109灵官镇,110风石堰镇,111白地市镇,112黄土铺镇,113石亭子镇,114官家嘴镇,115步云桥镇,116砖塘镇,117蒋家桥镇,118太和堂镇,200马杜桥乡,201凤歧坪乡,202城连墟乡\n430481:001蔡子池街道,002灶市街街道,003水东江街道,004五里牌街道,006三架街道,007余庆街道,100黄市镇,101小水镇,102公平圩镇,104三都镇,105南阳镇,107夏塘镇,108龙塘镇,109哲桥镇,110永济镇,111遥田镇,112新市镇,113淝田镇,114仁义镇,115南京镇,116大市镇,117导子镇,118马水镇,119大义镇,120东湖圩镇,201亮源乡,203太平圩乡,213长坪乡,214大和圩乡,215坛下乡\n430482:001泉峰街道,002培元街道,003宜阳街道,005曲潭街道,101柏坊镇,103烟洲镇,104荫田镇,105白沙镇,106西岭镇,108三角塘镇,109洋泉镇,110庙前镇,111罗桥镇,112板桥镇,113胜桥镇,114官岭镇,115新河镇,116水口山镇,201蓬塘乡,202兰江乡,203大堡乡,206塔山瑶族乡\n430502:001兴隆街道,002龙须塘街道,003汽车站街道,004小江湖街道,005东风路街道,006桥头街道,007滨江街道,008石桥街道,009爱莲街道,100高崇山镇,101渡头桥镇,202火车站乡\n430503:001中心路街道,002红旗路街道,003城北路街道,004城西街道,005翠园街道,006百春园街道,007城南街道,008火车南站街道,009学院路街道,010雨溪街道,011檀江街道,101罗市镇,203蔡锷乡,204板桥乡\n430511:001新滩镇街道,002状元洲街道,003茶元头街道,004田江街道,101陈家桥镇\n430522:100酿溪镇,101严塘镇,102雀塘镇,103陈家坊镇,104潭溪镇,105寸石镇,106坪上镇,107龙溪铺镇,108巨口铺镇,109新田铺镇,110小塘镇,111太芝庙镇,112大新镇,200潭府乡,203迎光乡\n430523:100塘渡口镇,101白仓镇,102金称市镇,103塘田市镇,104黄亭市镇,105长阳铺镇,106岩口铺镇,107九公桥镇,108下花桥镇,109谷洲镇,110郦家坪镇,111五峰铺镇,112小溪市镇,203长乐乡,204蔡桥乡,205河伯乡,206黄荆乡,207诸甲亭乡,208罗城乡,209金江乡\n430524:001桃花坪街道,002花门街道,101小沙江镇,102金石桥镇,103司门前镇,104高平镇,105六都寨镇,106荷香桥镇,107横板桥镇,108周旺镇,109滩头镇,110鸭田镇,111西洋江镇,113岩口镇,114北山镇,115三阁司镇,116七江镇,117南岳庙镇,118罗洪镇,119羊古坳镇,200麻塘山乡,201虎形山瑶族乡,203大水田乡,207荷田乡,212山界回族乡\n430525:001文昌街道,002雪峰街道,003花古街道,101江口镇,102毓兰镇,103高沙镇,104竹市镇,105石江镇,106黄桥镇,107山门镇,108醪田镇,109花园镇,110岩山镇,111水东镇,112杨林镇,113石柱镇,114月溪镇,201古楼乡,202长塘瑶族乡,203挪溪瑶族乡,205渣坪乡,211桐山乡,212大屋瑶族乡\n430527:100长铺镇,101武阳镇,102李熙桥镇,103红岩镇,104唐家坊镇,105金屋塘镇,106瓦屋塘镇,107黄土矿镇,200东山侗族乡,201鹅公岭侗族苗族乡,203寨市苗族侗族乡,204乐安铺苗族侗族乡,206关峡苗族乡,207长铺子苗族侗族乡,210麻塘苗族瑶族乡,212河口苗族乡,217水口乡\n430528:101水庙镇,102崀山镇,104黄龙镇,105高桥镇,106回龙寺镇,107一渡水镇,108马头桥镇,109金石镇,200黄金瑶族乡,201麻林瑶族乡,203万塘乡,204清江桥乡,205安山乡,206丰田乡,208巡田乡,209靖位乡\n430529:100儒林镇,101茅坪镇,102西岩镇,103丹口镇,104五团镇,106长安营镇,107白毛坪镇,200威溪乡,203兰蓉乡,204汀坪乡,205蒋坊乡,206金紫乡\n430581:001辕门口街道,002迎春亭街道,003法相岩街道,004水西门街道,100邓元泰镇,101湾头桥镇,102文坪镇,103荆竹铺镇,104稠树塘镇,105邓家铺镇,106龙溪镇,107司马冲镇,108秦桥镇,109大甸镇,110双牌镇,204马坪乡,205晏田乡,207水浸坪乡\n430582:001两市塘街道,002宋家塘街道,003大禾塘街道,101牛马司镇,102廉桥镇,103火厂坪镇,104仙槎桥镇,105佘田桥镇,106砂石镇,107团山镇,108灵官殿镇,109九龙岭镇,110流光岭镇,111流泽镇,112魏家桥镇,113杨桥镇,114水东江镇,115野鸡坪镇,116黑田铺镇,117简家陇镇,118界岭镇,201双凤乡,202周官桥乡,203堡面前乡,204斫曹乡\n430602:001岳阳楼街道,002三眼桥街道,003吕仙亭街道,004金鹗山街道,005东茅岭街道,006五里牌街道,007望岳路街道,008城陵矶街道,009枫桥湖街道,010奇家岭街道,012洛王街道,014站前路街道,015王家河街道,016湖滨街道,017南湖街道,018求索街道,020梅溪街道,100西塘镇,201郭镇乡,202康王乡\n430603:001长岭街道,002云溪街道,003松杨湖街道,101陆城镇,102路口镇\n430611:002柳林洲街道,101广兴洲镇,102许市镇,103钱粮湖镇,104良心堡镇\n430621:001荣家湾街道,002麻塘街道,104黄沙街镇,105新墙镇,106柏祥镇,107筻口镇,108公田镇,109毛田镇,110月田镇,111张谷英镇,112新开镇,113步仙镇,114杨林街镇,202中洲乡,203长湖乡\n430623:101三封寺镇,102治河渡镇,103北景港镇,104鲇鱼须镇,106万庾镇,109梅田湖镇,110插旗镇,111注滋口镇,112操军镇,113东山镇,114章华镇,115禹山镇,201新河乡,207团洲乡\n430624:001文星街道,101东塘镇,104樟树镇,105鹤龙湖镇,107新泉镇,111南湖洲镇,114岭北镇,115湘滨镇,117三塘镇,120静河镇,124石塘镇,125洋沙湖镇,126金龙镇,201六塘乡,217杨林寨乡\n430626:001汉昌街道,002天岳街道,101安定镇,102三市镇,103加义镇,104长寿镇,105龙门镇,106虹桥镇,107南江镇,108梅仙镇,109浯口镇,110瓮江镇,111伍市镇,112向家镇,113童市镇,114岑川镇,115福寿山镇,116上塔市镇,117石牛寨镇,118余坪镇,200三阳乡,205木金乡,208板江乡,209大洲乡,211三墩乡\n430681:001天问街道,002归义街道,003新市街道,101汨罗镇,103古培镇,104白水镇,105川山坪镇,107弼时镇,111大荆镇,112桃林寺镇,113三江镇,118屈子祠镇,119白塘镇,120河市镇,121营田镇,124罗江镇,126神鼎山镇,127长乐镇,215凤凰乡\n430682:001长安街道,003桃矿街道,004五里牌街道,006云湖街道,101忠防镇,103聂市镇,105江南镇,106羊楼司镇,107桃林镇,108长塘镇,109白羊田镇,110詹桥镇,113黄盖镇,114坦渡镇\n430702:001启明街道,002府坪街道,003穿紫河街道,004丹阳街道,005白马湖街道,006长庚街道,007南坪街道,008东江街道,009永安街道,010芙蓉街道,011芷兰街道,012德山街道,013柳叶湖街道,014七里桥街道,015樟木桥街道,100河洑镇,104白鹤镇,200芦荻山乡,204丹洲乡\n430703:001玉霞街道,002红云街道,003郭家铺街道,004斗姆湖街道,005金凤街道,006龙泉街道,007灌溪街道,101蒿子港镇,102中河口镇,103十美堂镇,104牛鼻滩镇,105韩公渡镇,106石公桥镇,107镇德桥镇,108周家店镇,110双桥坪镇,112蔡家岗镇,114草坪镇,116谢家铺镇,117黄土店镇,118尧天坪镇,119花岩溪镇,121石板滩镇,122石门桥镇,123祝丰镇,204许家桥回族维吾尔族乡\n430721:100深柳镇,102黄山头镇,105下渔口镇,108大鲸港镇,109官垱镇,110陈家嘴镇,111三岔河镇,112大湖口镇,201安障乡,205安全乡,208安丰乡,210安康乡\n430722:001辰阳街道,002龙阳街道,003沧浪街道,004株木山街道,101蒋家嘴镇,102岩汪湖镇,103坡头镇,104酉港镇,105洲口镇,106罐头嘴镇,107沧港镇,108朱家铺镇,109太子庙镇,111崔家桥镇,112军山铺镇,113百禄桥镇,114西湖镇,115洋淘湖镇,116丰家铺镇,117龙潭桥镇,205聂家桥乡,206毛家滩回族维吾尔族乡,217西洲乡\n430723:001澧西街道,002澧阳街道,003澧浦街道,004澧澹街道,101城头山镇,102小渡口镇,103梦溪镇,104复兴镇,105盐井镇,107大堰垱镇,108王家厂镇,109金罗镇,110码头铺镇,112甘溪滩镇,113火连坡镇,114澧南镇,115如东镇,116涔南镇,117官垸镇\n430724:001安福街道,002望城街道,101合口镇,102新安镇,103佘市桥镇,104太浮镇,105四新岗镇,106停弦渡镇,107修梅镇,204烽火乡,209刻木山乡\n430725:001漳江街道,002浔阳街道,101陬市镇,102盘塘镇,103热市镇,104黄石镇,105漆河镇,106理公港镇,107观音寺镇,108龙潭镇,109三阳港镇,110剪市镇,111茶庵铺镇,112西安镇,113沙坪镇,114桃花源镇,115架桥镇,116马鬃岭镇,117夷望溪镇,118杨溪桥镇,119郑家驿镇,120双溪口镇,121牛车河镇,122九溪镇,123木塘垸镇,124佘家坪镇,200青林回族维吾尔族乡,202枫树维吾尔族回族乡,216泥窝潭乡\n430726:001楚江街道,002永兴街道,003宝峰街道,004二都街道,101蒙泉镇,102夹山镇,103易家渡镇,104新关镇,105皂市镇,106维新镇,107太平镇,108磨市镇,109壶瓶山镇,110南北镇,111白云镇,112子良镇,113新铺镇,203三圣乡,205所街乡,206雁池乡,207罗坪乡\n430781:001三洲驿街道,002汪家桥街道,003襄阳街街道,004金鱼岭街道,005嘉山街道,100新洲镇,101药山镇,102毛里湖镇,103白衣镇\n430802:001永定街道,002大庸桥街道,003西溪坪街道,004官黎坪街道,005崇文街道,006南庄坪街道,100新桥镇,101茅岩河镇,102教字垭镇,103天门山镇,104沅古坪镇,105尹家溪镇,108王家坪镇,201三家馆乡,204合作桥乡,206谢家垭乡,208罗塔坪乡,209罗水乡,210桥头乡,212四都坪乡\n430811:004军地坪街道,005锣鼓塔街道,201协合乡,202中湖乡\n430821:001零阳街道,002金慈街道,101岩泊渡镇,102溪口镇,103东岳观镇,104通津铺镇,105杉木桥镇,106象市镇,107江垭镇,108苗市镇,110高桥镇,112广福桥镇,113零溪镇,114二坊坪镇,115三合镇,116龙潭河镇,200南山坪乡,202洞溪乡,209杨柳铺乡,211三官寺土家族乡,212高峰土家族乡,213许家坊土家族乡,214金岩土家族乡,215赵家岗土家族乡,217阳和土家族乡,218甘堰土家族乡\n430822:100澧源镇,101瑞塔铺镇,102官地坪镇,103凉水口镇,104龙潭坪镇,105五道水镇,106陈家河镇,107廖家村镇,108利福塔镇,109人潮溪镇,110八大公山镇,111桥自弯镇,200空壳树乡,202竹叶坪乡,203走马坪白族乡,207刘家坪白族乡,208芙蓉桥白族乡,210马合口白族乡,213洪家关白族乡,216沙塔坪乡,224河口乡,225上河溪乡,228上洞街乡\n430902:001大码头街道,003汽车路街道,100长春镇,101新桥河镇,102迎风桥镇,104沙头镇,105茈湖口镇,203张家塞乡\n430903:001赫山街道,002桃花仑街道,003金银山街道,004会龙山街道,005鱼形山街道,006龙光桥街道,007朝阳街道,100兰溪镇,101八字哨镇,103泉交河镇,104欧江岔镇,105沧水铺镇,106衡龙桥镇,107岳家桥镇,108泥江口镇,110新市渡镇,111谢林港镇,203笔架山乡\n430921:100南洲镇,101华阁镇,102明山头镇,103青树嘴镇,104三仙湖镇,105茅草街镇,106厂窖镇,107武圣宫镇,108麻河口镇,125浪拔湖镇,126中鱼口镇,127金盆镇,128北洲子镇,129河坝镇,201乌嘴乡\n430922:100桃花江镇,101修山镇,102三堂街镇,103鸬鹚渡镇,104大栗港镇,105武潭镇,106马迹塘镇,107石牛江镇,108牛田镇,109松木塘镇,111灰山港镇,112沾溪镇,119高桥镇,202浮邱山乡,208鲊埠回族乡\n430923:100东坪镇,101清塘铺镇,102梅城镇,103仙溪镇,104大福镇,105长塘镇,106小淹镇,107江南镇,108羊角塘镇,109冷市镇,110马路镇,111奎溪镇,112烟溪镇,113渠江镇,114平口镇,115柘溪镇,116乐安镇,117滔溪镇,123龙塘镇,200高明乡,209田庄乡,211南金乡,212古楼乡\n430981:006琼湖街道,007胭脂湖街道,100南大膳镇,101黄茅洲镇,102四季红镇,103阳罗洲镇,104草尾镇,105泗湖山镇,106共华镇,107南嘴镇,108新湾镇,110茶盘洲镇,111千山红镇\n431002:001人民路街道,002北湖街道,003燕泉街道,004下湄桥街道,005郴江街道,006骆仙街道,007增福街道,008涌泉街道,009石盖塘街道,010安和街道,101华塘镇,102鲁塘镇,209仰天湖瑶族乡,210保和瑶族乡\n431003:001苏仙岭街道,002南塔街道,003白鹿洞街道,004王仙岭街道,005卜里坪街道,006观山洞街道,101白露塘镇,102良田镇,103栖凤渡镇,104坳上镇,108五盖山镇,110五里牌镇,111许家洞镇,112飞天山镇\n431021:001龙潭街道,002鹿峰街道,003黄沙坪街道,102仁义镇,103太和镇,104洋市镇,105和平镇,106流峰镇,107塘市镇,108莲塘镇,110荷叶镇,111方元镇,112樟市镇,113敖泉镇,114正和镇,116舂陵江镇,122雷坪镇,123四里镇,124欧阳海镇,125浩塘镇,209桥市乡,226白水瑶族乡\n431022:101白石渡镇,104梅田镇,106黄沙镇,107迎春镇,108一六镇,109栗源镇,110岩泉镇,111玉溪镇,112瑶岗仙镇,113杨梅山镇,114笆篱镇,115五岭镇,116里田镇,117天塘镇,201浆水乡,202长村乡,205莽山瑶族乡,208关溪乡,212赤石乡\n431023:001便江街道,002湘阴渡街道,101马田镇,104金龟镇,105柏林镇,106鲤鱼塘镇,108悦来镇,111黄泥镇,112樟树镇,113太和镇,115油麻镇,116高亭司镇,203洋塘乡,214大布江乡,215龙形市乡,216七甲乡\n431024:102塘村镇,103袁家镇,104行廊镇,106龙潭镇,107石桥镇,108珠泉镇,110坦坪镇,111广发镇,120晋屏镇,201普满乡\n431025:101金江镇,105南强镇,109麦市镇,110楚江镇,111香花镇,112舜峰镇,113汾市镇,114水东镇,115武水镇,208花塘乡,211万水乡,214镇南乡,217西山瑶族乡\n431026:102热水镇,104泉水镇,106大坪镇,107三江口镇,108卢阳镇,110马桥镇,111暖水镇,112土桥镇,113井坡镇,207南洞乡,209濠头乡,215集益乡,216延寿瑶族乡,217文明瑶族乡\n431027:101沙田镇,102清泉镇,103大塘镇,104四都镇,105沤江镇,106寨前镇,107普乐镇,200桥头乡,208新坊乡,210东洛乡,213青山乡\n431028:101安平镇,102龙海镇,105灵官镇,106永乐江镇,107金紫仙镇,201龙市乡,204渡口乡,205华王乡,206牌楼乡,207平背乡,209承坪乡,210竹山乡,214洋际乡\n431081:001唐洞街道,002东江街道,100滁口镇,102三都镇,103蓼江镇,105兴宁镇,106州门司镇,108黄草镇,110汤溪镇,112白廊镇,113清江镇,219回龙山瑶族乡,220八面山瑶族乡\n431102:001朝阳街道,002南津渡街道,003七里店街道,004徐家井街道,005接履桥街道,006石山脚街道,101水口山镇,102珠山镇,103黄田铺镇,104富家桥镇,105菱角塘镇,106邮亭圩镇,108石岩头镇,200大庆坪乡,201梳子铺乡,203凼底乡\n431103:001梅湾街道,002菱角山街道,003肖家园街道,004杨家桥街道,005凤凰街道,006梧桐街道,007珊瑚街道,008曲河街道,009岚角山街道,010仁湾街道,101花桥街镇,102普利桥镇,103牛角坝镇,104高溪市镇,105黄阳司镇,106上岭桥镇,108伊塘镇,110蔡市镇,201杨村甸乡\n431122:100白牙市镇,101大庙口镇,102紫溪市镇,103横塘镇,104石期市镇,105井头圩镇,106端桥铺镇,107鹿马桥镇,108芦洪市镇,109新圩江镇,110花桥镇,111大盛镇,112南桥镇,201川岩乡,202水岭乡\n431123:100泷泊镇,101江村镇,102五里牌镇,103茶林镇,104何家洞镇,105麻江镇,206塘底乡,207上梧江瑶族乡,208理家坪乡,209五星岭乡,210打鼓坪乡\n431124:001濂溪街道,002西洲街道,003上关街道,004营江街道,005东门街道,006富塘街道,007万家庄街道,101梅花镇,102寿雁镇,103仙子脚镇,104清塘镇,105祥霖铺镇,106蚣坝镇,107四马桥镇,108白马渡镇,109柑子园镇,111白芒铺镇,112桥头镇,113乐福堂镇,210审章塘瑶族乡,212横岭瑶族乡,213洪塘营瑶族乡\n431125:100潇浦镇,101上江圩镇,103夏层铺镇,104桃川镇,105粗石江镇,106回龙圩镇,200松柏瑶族乡,202千家峒瑶族乡,203兰溪瑶族乡,204源口瑶族乡\n431126:001文庙街道,002舜陵街道,003桐山街道,004东溪街道,101天堂镇,102水市镇,103湾井镇,104冷水镇,105太平镇,106禾亭镇,107仁和镇,108中和镇,109柏家坪镇,110清水桥镇,111鲤溪镇,112保安镇,200九疑瑶族乡,202五龙山瑶族乡,203棉花坪瑶族乡,204桐木漯瑶族乡\n431127:100塔峰镇,102毛俊镇,103楠市镇,104所城镇,105新圩镇,106土市镇,107太平圩镇,108祠堂圩镇,200汇源瑶族乡,201犁头瑶族乡,202浆洞瑶族乡,204大桥瑶族乡,205荆竹瑶族乡,209湘江源瑶族乡\n431128:001龙泉街道,002中山街道,101金陵镇,102骥村镇,103枧头镇,104新圩镇,105石羊镇,106新隆镇,108大坪塘镇,109陶岭镇,110金盆镇,111三井镇,202门楼下瑶族乡\n431129:100沱江镇,103大路铺镇,104白芒营镇,105涛圩镇,106河路口镇,108大圩镇,109水口镇,110码市镇,111涔天河镇,200界牌乡,201桥市乡,202大石桥乡,207湘江乡,209蔚竹口乡,210大锡乡,211小圩壮族乡\n431181:001龙山街道,002长虹街道,003浯溪街道,101观音滩镇,102茅竹镇,103三口塘镇,104大忠桥镇,105肖家镇,106八宝镇,107白水镇,108进宝塘镇,109黄泥塘镇,110羊角塘镇,111梅溪镇,112潘市镇,113七里桥镇,114下马渡镇,115黎家坪镇,116文富市镇,117大村甸镇,118文明铺镇,119龚家坪镇,120金洞镇,201凤凰乡,202石鼓源乡,203晒北滩瑶族乡\n431202:001城中街道,002城北街道,003红星街道,004迎丰街道,006河西街道,008城南街道,009坨院街道,010盈口街道,102黄金坳镇,206凉亭坳乡\n431221:105桐木镇,107新建镇,108接龙镇,109铜鼎镇,111中方镇,112泸阳镇,113花桥镇,114铜湾镇,115铁坡镇,116新路河镇,117袁家镇,214蒿吉坪瑶族乡\n431222:101明溪口镇,102麻溪铺镇,103凉水井镇,104官庄镇,105五强溪镇,107筲箕湾镇,108七甲坪镇,109沅陵镇,204盘古乡,207二酉苗族乡,215荔溪乡,223杜家坪乡,224楠木铺乡,225马底驿乡,228北溶乡,230肖家桥乡,232大合坪乡,234火场土家族乡,235借母溪乡,238陈家滩乡,239清浪乡\n431223:100辰阳镇,101孝坪镇,102田湾镇,103火马冲镇,104黄溪口镇,105潭湾镇,106安坪镇,107修溪镇,108锦滨镇,200船溪乡,204长田湾乡,205小龙门乡,206后塘瑶族乡,207苏木溪瑶族乡,208罗子山瑶族乡,209上蒲溪瑶族乡,210仙人湾瑶族乡,211龙头庵乡,215大水田乡,216桥头溪乡,218龙泉岩乡,221柿溪乡,222谭家场乡\n431224:100卢峰镇,101大江口镇,102低庄镇,103桥江镇,104龙潭镇,105均坪镇,106观音阁镇,107双井镇,108水东镇,109两丫坪镇,110黄茅园镇,111祖师殿镇,112葛竹坪镇,114深子湖镇,115三江镇,116北斗溪镇,117思蒙镇,118统溪河镇,204舒溶溪乡,213油洋乡,219小横垅乡,222淘金坪乡,223中都乡,224沿溪乡,230龙庄湾乡\n431225:100林城镇,101坪村镇,102堡子镇,103团河镇,104若水镇,106广坪镇,107马鞍镇,110金竹镇,200沙溪乡,201金子岩侗族苗族乡,204高椅乡,209宝田侗族苗族乡,210漠滨侗族苗族乡,211蒲稳侗族苗族乡,212青朗侗族苗族乡,213炮团侗族苗族乡,214地灵乡,215连山乡\n431226:100高村镇,101锦和镇,102江口墟镇,103岩门镇,104兰里镇,105吕家坪镇,106尧市镇,107郭公坪镇,204文昌阁乡,205大桥江乡,206舒家村乡,207隆家堡乡,208谭家寨乡,209石羊哨乡,210板栗树乡,213兰村乡,216和平溪乡,217黄桑乡\n431227:101波洲镇,103鱼市镇,106中寨镇,107晃州镇,108凉伞镇,109林冲镇,110禾滩镇,111贡溪镇,112扶罗镇,200步头降苗族乡,215米贝苗族乡\n431228:101罗旧镇,104公坪镇,105新店坪镇,106碧涌镇,107土桥镇,108三道坑镇,109岩桥镇,110楠木坪镇,111芷江镇,201牛牯坪乡,204水宽乡,212大树坳乡,215梨溪口乡,216洞下场乡,220禾梨坳乡,221冷水溪乡,223晓坪乡,224罗卜田乡\n431229:100渠阳镇,101甘棠镇,102大堡子镇,103坳上镇,104新厂镇,105平茶镇,200太阳坪乡,201三锹乡,202文溪乡,203寨牙乡,206藕团乡\n431230:102播阳镇,104牙屯堡镇,105菁芜洲镇,108双江镇,109陇城镇,110万佛山镇,111溪口镇,112县溪镇,113独坡镇,203大高坪苗族乡,220坪坦乡\n431281:001河滨路街道,002沅江路街道,003新街街道,004高坡街街道,101黔城镇,102安江镇,103托口镇,104雪峰镇,106江市镇,107沅河镇,108塘湾镇,202岔头乡,203茅渡乡,204大崇乡,205熟坪乡,206铁山乡,207群峰乡,208湾溪乡,209洗马乡,211沙湾乡,212深渡苗族乡,213龙船塘瑶族乡,214太平乡,217岩垅乡,218横岩乡,220桂花园乡\n431302:001乐坪街道,002花山街道,003黄泥塘街道,004长青街道,005大科街道,006大埠桥街道,007涟滨街道,100杉山镇,101万宝镇,104石井镇,105蛇形山镇,106水洞底镇,204双江乡\n431321:001永丰街道,002金开街道,101荷叶镇,102井字镇,103梓门桥镇,104杏子铺镇,105走马街镇,107洪山殿镇,108甘棠镇,109三塘铺镇,110青树坪镇,111花门镇,112锁石镇,200石牛乡,201沙塘乡,202印塘乡\n431322:001上梅街道,002上渡街道,003枫林街道,101石冲口镇,102洋溪镇,103槎溪镇,104水车镇,105文田镇,106奉家镇,107炉观镇,108游家镇,109西河镇,110孟公镇,111琅塘镇,112白溪镇,113圳上镇,114吉庆镇,115温塘镇,116田坪镇,117桑梓镇,118曹家镇,200科头乡,201维山乡,202天门乡,203荣华乡,204金凤乡,205油溪乡,206坐石乡\n431381:004布溪街道,005锡矿山街道,006沙塘湾街道,007冷水江街道,105三尖镇,106金竹山镇,107铎山镇,108渣渡镇,109禾青镇,205中连乡\n431382:001蓝田街道,002六亩塘街道,003石马山街道,102安平镇,103湄江镇,104伏口镇,105桥头河镇,106七星街镇,107杨市镇,108枫坪镇,109斗笠山镇,111白马镇,112茅塘镇,113荷塘镇,114金石镇,115龙塘镇,116渡头塘镇,117湖泉镇,200三甲乡,202古塘乡\n433101:005镇溪街道,006峒河街道,007乾州街道,008吉凤街道,009石家冲街道,010双塘街道,100矮寨镇,101马颈坳镇,102河溪镇,104丹青镇,105太平镇,203己略乡\n433122:101浦市镇,102达岚镇,103合水镇,104兴隆场镇,105潭溪镇,106洗溪镇,107武溪镇,203石榴坪乡,206解放岩乡,207小章乡,208白羊溪乡\n433123:100沱江镇,101廖家桥镇,102木江坪镇,103阿拉营镇,104茶田镇,105吉信镇,106山江镇,107腊尔山镇,108禾库镇,109新场镇,110竿子坪镇,111千工坪镇,112落潮井镇,204水打田乡,205林峰乡,216麻冲乡,220两林乡\n433124:100花垣镇,101边城镇,102龙潭镇,103民乐镇,105吉卫镇,106麻栗场镇,107雅酉镇,108双龙镇,109石栏镇,200长乐乡,206猫儿乡,208补抽乡\n433125:100迁陵镇,101水田河镇,102葫芦镇,103毛沟镇,104普戎镇,105比耳镇,106清水坪镇,108复兴镇,109碗米坡镇,110吕洞山镇,201阳朝乡,216长潭河乡\n433126:101默戎镇,103红石林镇,105断龙山镇,106古阳镇,107岩头寨镇,108高峰镇,109坪坝镇\n433127:101首车镇,102泽家镇,104永茂镇,105石堤镇,106塔卧镇,107万坪镇,109青坪镇,110砂坝镇,111松柏镇,112灵溪镇,113小溪镇,114芙蓉镇,200两岔乡,202西歧乡,203对山乡,210高坪乡,216朗溪乡,220润雅乡,222车坪乡,228毛坝乡,229万民乡,230盐井乡,236颗砂乡\n433130:001民安街道,002华塘街道,004石羔街道,005兴隆街道,102茨岩塘镇,103红岩溪镇,104洗车河镇,105苗儿滩镇,107里耶镇,108召市镇,109桂塘镇,110石牌镇,111靛房镇,112洗洛镇,113水田坝镇,114农车镇,200洛塔乡,210大安乡,215茅坪乡,222内溪乡,236咱果乡\n440103:001沙面街道,002岭南街道,003华林街道,004多宝街道,005昌华街道,006逢源街道,007龙津街道,008金花街道,009彩虹街道,010南源街道,011西村街道,012站前街道,013桥中街道,014白鹤洞街道,015冲口街道,016花地街道,017石围塘街道,018茶滘街道,019东漖街道,020海龙街道,021东沙街道,022中南街道\n440104:001洪桥街道,003北京街道,004六榕街道,005流花街道,007光塔街道,010人民街道,011东山街道,012农林街道,013梅花村街道,014黄花岗街道,015华乐街道,017大塘街道,018珠光街道,019大东街道,020白云街道,021登峰街道,022矿泉街道,024建设街道\n440105:001赤岗街道,002新港街道,003昌岗街道,004江南中街道,005滨江街道,006素社街道,007海幢街道,008南华西街道,009龙凤街道,010沙园街道,011南石头街道,012凤阳街道,013瑞宝街道,014江海街道,015琶洲街道,016南洲街道,017华洲街道,018官洲街道\n440106:001五山街道,002员村街道,003车陂街道,004沙河街道,006石牌街道,007沙东街道,008天河南街道,009林和街道,010兴华街道,011棠下街道,012天园街道,013猎德街道,014冼村街道,015元岗街道,016黄村街道,017凤凰街道,018龙洞街道,019长兴街道,020前进街道,021珠吉街道,022新塘街道\n440111:002三元里街道,003松洲街道,004景泰街道,005同德街道,006黄石街道,007棠景街道,008新市街道,009同和街道,010京溪街道,011永平街道,012嘉禾街道,013均禾街道,014石井街道,015金沙街道,016云城街道,017鹤龙街道,018白云湖街道,019石门街道,020龙归街道,021大源街道,103人和镇,107太和镇,108钟落潭镇,113江高镇\n440112:001黄埔街道,002红山街道,003鱼珠街道,005大沙街道,006文冲街道,007穗东街道,008南岗街道,010长洲街道,011夏港街道,012萝岗街道,014联和街道,015永和街道,016长岭街道,017云埔街道,018龙湖街道,019九佛街道,101新龙镇\n440113:002沙湾街道,003钟村街道,004大石街道,005市桥街道,006沙头街道,007东环街道,008桥南街道,009小谷围街道,010洛浦街道,011石壁街道,012大龙街道,102石碁镇,103南村镇,104新造镇,105化龙镇,106石楼镇\n440114:001新华街道,002新雅街道,003花城街道,004秀全街道,103梯面镇,104花山镇,105花东镇,107炭步镇,108赤坭镇,109狮岭镇\n440115:001南沙街道,002珠江街道,003龙穴街道,004港湾街道,101横沥镇,102万顷沙镇,103黄阁镇,104东涌镇,105大岗镇,106榄核镇\n440117:001街口街道,002城郊街道,003江埔街道,100温泉镇,101良口镇,102吕田镇,103太平镇,104鳌头镇\n440118:001荔城街道,002增江街道,003朱村街道,004永宁街道,005荔湖街道,006宁西街道,100正果镇,101石滩镇,102新塘镇,103中新镇,104派潭镇,105小楼镇,106仙村镇\n440203:001新华街道,002惠民街道,100西联镇,101西河镇,102重阳镇,103龙归镇,104江湾镇\n440204:001东河街道,002车站街道,006风采街道,100新韶镇,101乐园镇,102花坪镇,103犁市镇,104十里亭镇\n440205:001松山街道,100马坝镇,103大塘镇,104枫湾镇,105小坑镇,106沙溪镇,108乌石镇,109樟市镇,110白土镇,119罗坑镇\n440222:100太平镇,101马市镇,102澄江镇,103顿岗镇,104罗坝镇,105司前镇,106隘子镇,107城南镇,108沈所镇,203深渡水瑶族乡\n440224:001丹霞街道,102闻韶镇,103扶溪镇,104长江镇,105城口镇,106红山镇,107石塘镇,108董塘镇,109黄坑镇,110周田镇,111大桥镇\n440229:100龙仙镇,104坝仔镇,106江尾镇,109官渡镇,111周陂镇,113翁城镇,114新江镇,115铁龙镇\n440232:100乳城镇,103一六镇,104桂头镇,106洛阳镇,108大布镇,109大桥镇,111东坪镇,112游溪镇,113必背镇\n440233:001丰城街道,101黄磜镇,102马头镇,103梅坑镇,104沙田镇,105遥田镇,106回龙镇\n440281:001乐城街道,102北乡镇,103九峰镇,104廊田镇,105长来镇,106梅花镇,107三溪镇,108坪石镇,110黄圃镇,111五山镇,112两江镇,113沙坪镇,114云岩镇,115秀水镇,117大源镇,118庆云镇,119白石镇\n440282:001雄州街道,100乌迳镇,103界址镇,104坪田镇,105黄坑镇,106邓坊镇,107油山镇,109南亩镇,110水口镇,111江头镇,112湖口镇,113珠玑镇,115主田镇,116古市镇,118全安镇,120百顺镇,121澜河镇,122帽子峰镇\n440303:001桂园街道,002黄贝街道,003东门街道,004翠竹街道,005南湖街道,006笋岗街道,007东湖街道,008莲塘街道,009东晓街道,010清水河街道\n440304:001南园街道,002园岭街道,004福田街道,005沙头街道,006香蜜湖街道,007梅林街道,008莲花街道,009华富街道,010华强北街道,011福保街道\n440305:001南头街道,002南山街道,003沙河街道,005蛇口街道,006招商街道,007粤海街道,008桃源街道,009西丽街道\n440306:001新安街道,003西乡街道,004福永街道,005沙井街道,006松岗街道,008石岩街道,009航城街道,010福海街道,011新桥街道,012燕罗街道\n440307:003横岗街道,004布吉街道,005葵涌街道,006大鹏街道,007南澳街道,008平湖街道,009坪地街道,011龙岗街道,012龙城街道,013坂田街道,014南湾街道,015吉华街道,016园山街道,017宝龙街道\n440308:001梅沙街道,002盐田街道,003沙头角街道,004海山街道\n440309:001龙华街道,002大浪街道,003民治街道,004观澜街道,005观湖街道,006福城街道\n440310:001坪山街道,002坑梓街道,003马峦街道,004碧岭街道,005石井街道,006龙田街道\n440311:001公明街道,002光明街道,003新湖街道,004凤凰街道,005玉塘街道,006马田街道\n440402:001翠香街道,002梅华街道,003前山街道,004吉大街道,005拱北街道,006香湾街道,007狮山街道,008湾仔街道,009凤山街道,100唐家湾镇,102南屏镇,104横琴镇,105桂山镇,106担杆镇,107万山镇\n440403:001白藤街道,102莲洲镇,103斗门镇,105乾务镇,106白蕉镇,107井岸镇\n440404:100三灶镇,101南水镇,103红旗镇,104平沙镇\n440507:001金霞街道,002龙祥街道,003鸥汀街道,004新津街道,006龙华街道,007外砂街道,008珠池街道,009新溪街道,010新海街道,011龙腾街道\n440511:006鮀莲街道,007鮀江街道,009大华街道,010石炮台街道,011东方街道,013金砂街道,015广厦街道,016岐山街道,017月浦街道,018小公园街道,019金东街道,020光华街道\n440512:001礐石街道,002达濠街道,003马滘街道,004广澳街道,005河浦街道,006玉新街道,007滨海街道\n440513:001文光街道,002城南街道,003棉北街道,004金浦街道,101海门镇,102和平镇,103贵屿镇,104铜盂镇,105谷饶镇,106河溪镇,107西胪镇,108关埠镇,110金灶镇\n440514:001峡山街道,101井都镇,102陇田镇,104成田镇,105胪岗镇,107两英镇,108司马浦镇,109陈店镇,111仙城镇,112红场镇,113雷岭镇\n440515:001凤翔街道,002澄华街道,003广益街道,101东里镇,102盐鸿镇,103莲华镇,104溪南镇,105隆都镇,106莲上镇,107莲下镇,108上华镇\n440523:101后宅镇,102云澳镇,103深澳镇\n440604:001祖庙街道,002石湾镇街道,003张槎街道,100南庄镇\n440605:001桂城街道,100里水镇,101九江镇,102丹灶镇,104西樵镇,105大沥镇,106狮山镇\n440606:001容桂街道,002伦教街道,003勒流街道,004大良街道,100陈村镇,101北滘镇,102乐从镇,103龙江镇,104杏坛镇,105均安镇\n440607:001西南街道,004云东海街道,101大塘镇,103乐平镇,104白坭镇,105芦苞镇,106南山镇\n440608:001荷城街道,103明城镇,107杨和镇,108更合镇\n440703:002白沙街道,005潮连街道,006环市街道,101荷塘镇,102杜阮镇,103棠下镇\n440704:001江南街道,004外海街道,005礼乐街道\n440705:001会城街道,101大泽镇,103司前镇,110沙堆镇,111古井镇,112三江镇,113睦洲镇,114大鳌镇,119罗坑镇,120双水镇,121崖门镇\n440781:001台城街道,101大江镇,102水步镇,103四九镇,105白沙镇,106三合镇,107冲蒌镇,108斗山镇,109都斛镇,110赤溪镇,111端芬镇,112广海镇,113海宴镇,114汶村镇,115深井镇,117北陡镇,120川岛镇\n440783:001三埠街道,002长沙街道,101月山镇,102水口镇,103沙塘镇,104苍城镇,105龙胜镇,106大沙镇,107马冈镇,108塘口镇,109赤坎镇,110百合镇,111蚬冈镇,112金鸡镇,113赤水镇\n440784:001沙坪街道,101龙口镇,102雅瑶镇,103古劳镇,104桃源镇,105鹤城镇,106共和镇,107址山镇,108宅梧镇,110双合镇\n440785:001恩城街道,100横陂镇,101圣堂镇,102良西镇,103沙湖镇,104牛江镇,105君堂镇,106大田镇,107那吉镇,108大槐镇,109东成镇\n440802:001中华街道,002寸金街道,003民主街道,004中山街道,005调顺街道,006沙湾街道,007南桥街道,008北桥街道\n440803:001解放街道,002爱国街道,003工农街道,004友谊街道,005新兴街道,006海滨街道,009建设街道,010东新街道,011新园街道,012海头街道,013乐华街道,014泉庄街道\n440804:001南调街道,002麻斜街道,100南三镇,101坡头镇,102乾塘镇,103龙头镇,104官渡镇\n440811:001东山街道,002东简街道,003民安街道,100麻章镇,101太平镇,102湖光镇,106硇洲镇\n440823:001遂城街道,101黄略镇,102洋青镇,104界炮镇,106杨柑镇,107城月镇,108乌塘镇,109建新镇,110岭北镇,111北坡镇,112港门镇,113草潭镇,115河头镇,116乐民镇,117江洪镇,118附城镇\n440825:001徐城街道,102迈陈镇,103海安镇,104曲界镇,105前山镇,106西连镇,107下桥镇,108龙塘镇,109下洋镇,110锦和镇,111和安镇,112新寮镇,113南山镇,201城北乡,204角尾乡\n440881:001罗州街道,002城北街道,003城南街道,101石城镇,102新民镇,103吉水镇,104河唇镇,105石角镇,106良垌镇,109横山镇,110安铺镇,111营仔镇,112青平镇,113车板镇,114高桥镇,115石岭镇,117雅塘镇,118石颈镇,119长山镇,120塘蓬镇,121和寮镇\n440882:001雷城街道,002新城街道,003西湖街道,101附城镇,102白沙镇,103沈塘镇,104客路镇,105杨家镇,106唐家镇,107纪家镇,108企水镇,109南兴镇,110松竹镇,111调风镇,112雷高镇,113东里镇,114龙门镇,115英利镇,116北和镇,118覃斗镇,119乌石镇\n440883:001梅菉街道,002塘尾街道,003大山江街道,004博铺街道,005海滨街道,100浅水镇,101长岐镇,102覃巴镇,103王村港镇,104振文镇,105樟铺镇,106吴阳镇,107塘缀镇,109黄坡镇,111兰石镇\n440902:001红旗街道,002河西街道,003河东街道,004露天矿街道,005新华街道,006官渡街道,007站前街道,008城南街道,100金塘镇,101公馆镇,102新坡镇,103镇盛镇,104鳌头镇,105袂花镇,106高山镇,107山阁镇,108羊角镇\n440904:001南海街道,002高地街道,003水东街道,004电海街道,005陈村街道,101坡心镇,102小良镇,103沙院镇,104马踏镇,105岭门镇,106树仔镇,107麻岗镇,108旦场镇,109林头镇,110霞洞镇,111观珠镇,112沙琅镇,113黄岭镇,114望夫镇,115罗坑镇,116那霍镇,118电城镇,119博贺镇,120七迳镇\n440981:002石仔岭街道,003山美街道,006金山街道,007宝光街道,008潘州街道,100谢鸡镇,101新垌镇,102云潭镇,103分界镇,104根子镇,105泗水镇,106石鼓镇,107镇江镇,109沙田镇,110南塘镇,111荷花镇,112石板镇,113东岸镇,115大井镇,116潭头镇,117长坡镇,119大坡镇,120平山镇,121深镇镇,122马贵镇,123古丁镇,124曹江镇,126荷塘镇\n440982:001河西街道,002东山街道,003下郭街道,004南盛街道,005石湾街道,006鉴江街道,100长岐镇,101同庆镇,102杨梅镇,103良光镇,104笪桥镇,106丽岗镇,107新安镇,108官桥镇,110林尘镇,111中垌镇,112合江镇,113那务镇,114播扬镇,115宝圩镇,116平定镇,117文楼镇,118江湖镇\n440983:001东镇街道,002玉都街道,101镇隆镇,102水口镇,103北界镇,105丁堡镇,106池洞镇,107金垌镇,109朱砂镇,112贵子镇,113怀乡镇,114茶山镇,115洪冠镇,116白石镇,117大成镇,118钱排镇,119合水镇,120新宝镇,121平塘镇,122思贺镇\n441202:001城东街道,003城西街道,005黄岗街道,006睦岗街道\n441203:001坑口街道,002桂城街道,003广利街道,101永安镇,102沙浦镇,103凤凰镇,104莲花镇\n441204:001南岸街道,100河台镇,101乐城镇,102水南镇,103禄步镇,104小湘镇,105大湾镇,106新桥镇,107白诸镇,108莲塘镇,109活道镇,110蛟塘镇,111回龙镇,112白土镇,113金渡镇,114金利镇,115蚬岗镇\n441223:001南街街道,100排沙镇,102潭布镇,103江屯镇,105螺岗镇,106北市镇,107坑口镇,108赤坑镇,110宾亨镇,111五和镇,112横山镇,113木格镇,114石咀镇,115古水镇,116洲仔镇\n441224:001怀城街道,002幸福街道,102坳仔镇,103汶朗镇,104甘洒镇,105凤岗镇,106洽水镇,107梁村镇,108大岗镇,109岗坪镇,110冷坑镇,111马宁镇,112蓝钟镇,113永固镇,114诗洞镇,115桥头镇,116中洲镇,118连麦镇,200下帅壮族瑶族乡\n441225:001江口街道,101江川镇,102白垢镇,103大洲镇,104渔涝镇,105河儿口镇,106莲都镇,107杏花镇,108罗董镇,109长岗镇,110平凤镇,111南丰镇,112大玉口镇,113都平镇,114金装镇,115长安镇\n441226:001德城街道,101新圩镇,102回龙镇,103官圩镇,105马圩镇,106高良镇,107莫村镇,109永丰镇,110武垄镇,111播植镇,112凤村镇,113悦城镇,114九市镇\n441284:001城中街道,002东城街道,003贞山街道,004大旺街道,100龙甫镇,101地豆镇,102威整镇,103罗源镇,104迳口镇,105大沙镇,107石狗镇,108黄田镇,110江谷镇,113下茆镇\n441302:001桥东街道,002桥西街道,003江南街道,004江北街道,005龙丰街道,006小金口街道,007惠环街道,008河南岸街道,009陈江街道,010水口街道,100汝湖镇,103三栋镇,106沥林镇,107潼湖镇,108马安镇,110横沥镇,113芦洲镇,114潼侨镇\n441303:001淡水街道,002秋长街道,003三和街道,004西区街道,005澳头街道,006霞涌街道,101沙田镇,103新圩镇,104镇隆镇,108永湖镇,109良井镇,110平潭镇\n441322:001罗阳街道,002龙溪街道,100石坝镇,102麻陂镇,103观音阁镇,104公庄镇,105杨村镇,106柏塘镇,108泰美镇,113湖镇镇,117龙华镇,119园洲镇,121石湾镇,122杨侨镇,123横河镇,124长宁镇\n441323:001平山街道,002大岭街道,102白花镇,103梁化镇,104稔山镇,105铁涌镇,106平海镇,109吉隆镇,113多祝镇,115安墩镇,118高潭镇,120宝口镇,121白盆珠镇,124黄埠镇\n441324:001龙城街道,002平陵街道,100麻榨镇,101永汉镇,103龙华镇,105龙江镇,107龙田镇,109龙潭镇,110地派镇,200蓝田瑶族乡\n441402:004江南街道,006金山街道,007西郊街道,102三角镇,103长沙镇,105城北镇,106西阳镇\n441403:100松口镇,101城东镇,102石扇镇,103梅西镇,104大坪镇,105石坑镇,106南口镇,107畲江镇,108水车镇,109梅南镇,110丙村镇,111雁洋镇,112白渡镇,113松源镇,114隆文镇,115桃尧镇,116程江镇\n441422:100湖寮镇,101茶阳镇,102高陂镇,103青溪镇,105三河镇,107大麻镇,108银江镇,109洲瑞镇,112光德镇,113桃源镇,114枫朗镇,116百侯镇,117大东镇,118西河镇\n441423:100汤坑镇,103北斗镇,104汤西镇,105汤南镇,106埔寨镇,108八乡山镇,109丰良镇,110建桥镇,111龙岗镇,112潘田镇,114黄金镇,115留隍镇,118大龙华镇,120潭江镇,122小胜镇,123砂田镇\n441424:100水寨镇,101河东镇,103转水镇,104华城镇,106岐岭镇,108潭下镇,109长布镇,111周江镇,113横陂镇,117郭田镇,118双华镇,120安流镇,123棉洋镇,125梅林镇,126华阳镇,127龙村镇\n441426:100大柘镇,101石正镇,102东石镇,103仁居镇,104八尺镇,105差干镇,107河头镇,108中行镇,109上举镇,110泗水镇,114长田镇,115热柘镇\n441427:100蕉城镇,102长潭镇,103三圳镇,104新铺镇,106文福镇,107广福镇,108蓝坊镇,110南磜镇\n441481:001福兴街道,002兴田街道,003宁新街道,102宁中镇,104新陂镇,105刁坊镇,107永和镇,108径南镇,110坭陂镇,111新圩镇,112水口镇,115罗浮镇,116罗岗镇,117黄槐镇,118黄陂镇,122合水镇,123龙田镇,124石马镇,125大坪镇,126叶塘镇\n441502:001新港街道,002香洲街道,003凤山街道,004田墘街道,006遮浪街道,007马宫街道,100红草镇,102东涌镇,103捷胜镇\n441521:001小漠街道,002鹅埠街道,003赤石街道,004鲘门街道,100海城镇,101梅陇镇,106联安镇,107陶河镇,108赤坑镇,109大湖镇,110可塘镇,111公平镇,112黄羌镇,113平东镇,114附城镇,115城东镇\n441523:100河田镇,101水唇镇,102河口镇,103新田镇,104上护镇,105螺溪镇,106东坑镇,107南万镇\n441581:001东海街道,002城东街道,003河西街道,101甲子镇,102碣石镇,103湖东镇,104大安镇,105博美镇,106内湖镇,107南塘镇,108陂洋镇,109八万镇,110金厢镇,111潭西镇,112甲东镇,115河东镇,116上英镇,117桥冲镇,118甲西镇,119西南镇\n441602:001上城街道,002新江街道,003东埔街道,004源西街道,005高埔岗街道,006城东街道,100源南镇,101埔前镇\n441621:100紫城镇,102龙窝镇,103九和镇,104上义镇,105蓝塘镇,106凤安镇,107义容镇,108古竹镇,109临江镇,110柏埔镇,111黄塘镇,112敬梓镇,114水墩镇,116南岭镇,117苏区镇,119瓦溪镇,120好义镇,122中坝镇\n441622:100老隆镇,102义都镇,103佗城镇,104鹤市镇,105黄布镇,106紫市镇,107通衢镇,109登云镇,110丰稔镇,111四都镇,112铁场镇,114龙母镇,115田心镇,116黎咀镇,117黄石镇,118赤光镇,119廻龙镇,120新田镇,121车田镇,123岩镇,124麻布岗镇,125贝岭镇,126细坳镇,127上坪镇\n441623:100元善镇,101上坪镇,102内莞镇,104陂头镇,105溪山镇,107隆街镇,108田源镇,109油溪镇,110忠信镇,111高莞镇,113大湖镇,114三角镇,115绣缎镇\n441624:100阳明镇,102大坝镇,103长塘镇,104下车镇,105上陵镇,106优胜镇,107贝墩镇,108古寨镇,110彭寨镇,112合水镇,113公白镇,114青州镇,115浰源镇,116热水镇,117东水镇,118礼士镇,119林寨镇\n441625:100仙塘镇,101灯塔镇,102骆湖镇,103船塘镇,104顺天镇,105上莞镇,106曾田镇,107柳城镇,108义合镇,109蓝口镇,110黄田镇,111叶潭镇,112黄村镇,113康禾镇,114锡场镇,115新港镇,116双江镇,117涧头镇,121新回龙镇,122半江镇,200漳溪畲族乡\n441702:001南恩街道,002城南街道,005中洲街道,006城东街道,007城北街道,008白沙街道,009岗列街道,010城西街道,102埠场镇,103平冈镇,105闸坡镇,106双捷镇\n441704:100东城镇,101北惯镇,102那龙镇,103东平镇,104雅韶镇,105大沟镇,106新洲镇,107合山镇,108塘坪镇,109大八镇,110红丰镇\n441721:100织篢镇,101程村镇,102塘口镇,103上洋镇,104溪头镇,106儒洞镇,107新墟镇,108沙扒镇\n441781:001春城街道,002河西街道,101河朗镇,102松柏镇,103石望镇,105春湾镇,106合水镇,107陂面镇,108圭岗镇,109永宁镇,110马水镇,111岗美镇,112河口镇,113潭水镇,114三甲镇,116双滘镇,117八甲镇\n441802:001凤城街道,002东城街道,003洲心街道,004横荷街道,100源潭镇,101龙塘镇,102石角镇,103飞来峡镇\n441803:102太和镇,104太平镇,105山塘镇,106三坑镇,112龙颈镇,113禾云镇,117浸潭镇,118石潭镇\n441821:100石角镇,101水头镇,102汤塘镇,103龙山镇,104高岗镇,107迳头镇\n441823:100青莲镇,101江英镇,104杜步镇,105七拱镇,107太平镇,108杨梅镇,110大崀镇,111小江镇,113岭背镇,115黄坌镇,116黎埠镇,119阳城镇,201秤架瑶族乡\n441825:100永和镇,104吉田镇,105太保镇,106禾洞镇,108福堂镇,109小三江镇,111上帅镇\n441826:100三江镇,101大麦山镇,102寨岗镇,105三排镇,106涡水镇,108大坪镇,109香坪镇\n441881:001英城街道,101沙口镇,102望埠镇,103横石水镇,104东华镇,105桥头镇,106青塘镇,108白沙镇,109大站镇,110西牛镇,111九龙镇,112浛洸镇,114大湾镇,115石灰铺镇,116石牯塘镇,120下太镇,121黄花镇,124波罗镇,125横石塘镇,126大洞镇,129连江口镇,130黎溪镇,131水边镇,132英红镇\n441882:100连州镇,101星子镇,102大路边镇,103龙坪镇,104西岸镇,105保安镇,106丰阳镇,107东陂镇,109九陂镇,118西江镇,200瑶安瑶族乡,201三水瑶族乡\n441900:003东城街道,004南城街道,005万江街道,006莞城街道,101石碣镇,102石龙镇,103茶山镇,104石排镇,105企石镇,106横沥镇,107桥头镇,108谢岗镇,109东坑镇,110常平镇,111寮步镇,112樟木头镇,113大朗镇,114黄江镇,115清溪镇,116塘厦镇,117凤岗镇,118大岭山镇,119长安镇,121虎门镇,122厚街镇,123沙田镇,124道滘镇,125洪梅镇,126麻涌镇,127望牛墩镇,128中堂镇,129高埗镇\n442000:001石岐街道,002东区街道,003中山港街道,004西区街道,005南区街道,006五桂山街道,007民众街道,008南朗街道,101黄圃镇,103东凤镇,105古镇镇,106沙溪镇,107坦洲镇,108港口镇,109三角镇,110横栏镇,111南头镇,112阜沙镇,114三乡镇,115板芙镇,116大涌镇,117神湾镇,118小榄镇\n445102:007桥东街道,008城西街道,009凤新街道,010太平街道,011西新街道,100意溪镇,101磷溪镇,102官塘镇,103铁铺镇\n445103:100古巷镇,101登塘镇,102凤塘镇,103浮洋镇,104龙湖镇,105金石镇,106沙溪镇,107彩塘镇,108东凤镇,109庵埠镇,110江东镇,111归湖镇,112文祠镇,113凤凰镇,114赤凤镇,115枫溪镇\n445122:100黄冈镇,102上饶镇,103饶洋镇,104新丰镇,106建饶镇,107三饶镇,108新塘镇,109汤溪镇,110浮滨镇,112浮山镇,113东山镇,114新圩镇,116樟溪镇,117钱东镇,118高堂镇,119联饶镇,120所城镇,121大埕镇,122柘林镇,123汫洲镇,124海山镇\n445202:001榕华街道,002新兴街道,006榕东街道,008东阳街道,009东升街道,010东兴街道,011仙桥街道,012梅云街道,013渔湖街道,014溪南街道,015凤美街道,016京冈街道,017进贤门街道,102地都镇,103砲台镇,104登岗镇\n445203:001曲溪街道,002磐东街道,100云路镇,102霖磐镇,103月城镇,104白塔镇,105龙尾镇,106桂岭镇,107锡场镇,108新亨镇,109玉湖镇,110埔田镇,112玉滘镇\n445222:001河婆街道,102龙潭镇,103南山镇,104五经富镇,105京溪园镇,106灰寨镇,107塔头镇,108东园镇,109凤江镇,110棉湖镇,111金和镇,112大溪镇,113钱坑镇,114坪上镇,115五云镇,116上砂镇,201良田乡\n445224:100惠城镇,101靖海镇,102神泉镇,103仙庵镇,104周田镇,105华湖镇,106前詹镇,107葵潭镇,108隆江镇,109溪西镇,110鳌江镇,111东港镇,112东陇镇,113岐石镇,114侨园镇\n445281:001池尾街道,002流沙北街道,003流沙西街道,004流沙东街道,005流沙南街道,006燎原街道,007大南山街道,102赤岗镇,103大坝镇,104洪阳镇,105南溪镇,106广太镇,107麒麟镇,108南径镇,109占陇镇,110军埠镇,111下架山镇,113高埔镇,114云落镇,115大坪镇,116船埔镇,117梅林镇,119里湖镇,121梅塘镇,122普侨镇,201鲘溪乡\n445302:001云城街道,002高峰街道,003河口街道,004安塘街道,102腰古镇,103思劳镇,105前锋镇,106南盛镇\n445303:100六都镇,101高村镇,102白石镇,103镇安镇,104富林镇,107石城镇,108都杨镇\n445321:100新城镇,101车岗镇,103水台镇,104稔村镇,105东成镇,107太平镇,108里洞镇,110大江镇,112天堂镇,113河头镇,114簕竹镇,115六祖镇\n445322:100都城镇,101平台镇,102桂圩镇,104通门镇,105建城镇,106宝珠镇,108大方镇,110千官镇,111大湾镇,112河口镇,113宋桂镇,114东坝镇,115连滩镇,116历洞镇,117南江口镇\n445381:001罗城街道,002素龙街道,003附城街道,004双东街道,100罗镜镇,101太平镇,102分界镇,104罗平镇,105船步镇,106满塘镇,107苹塘镇,108金鸡镇,109围底镇,110华石镇,111榃滨镇,113黎少镇,114生江镇,115连州镇,116泗纶镇,118加益镇,119龙湾镇\n450102:001民生街道,002朝阳街道,003兴东街道,101三塘镇,107五塘镇,109昆仑镇\n450103:001新竹街道,002中山街道,003建政街道,004南湖街道,005津头街道,100刘圩镇,101南阳镇,102伶俐镇,103长塘镇\n450105:001福建园街道,002江南街道,003沙井街道,004那洪街道,005金凯街道,102吴圩镇,103苏圩镇,104延安镇,105江西镇\n450107:001衡阳街道,002北湖街道,003西乡塘街道,004安吉街道,005华强街道,006新阳街道,007上尧街道,008安宁街道,009石埠街道,010心圩街道,100金陵镇,101双定镇,105坛洛镇\n450108:001大沙田街道,002玉洞街道,100良庆镇,101那马镇,102那陈镇,103大塘镇,104南晓镇\n450109:100蒲庙镇,101那楼镇,102新江镇,103百济镇,104中和镇\n450110:100城厢镇,102太平镇,103双桥镇,104宁武镇,105锣圩镇,106仙湖镇,107府城镇,108陆斡镇,109两江镇,110罗波镇,111灵马镇,112甘圩镇,113马头镇\n450123:100城厢镇,101南圩镇,102雁江镇,103那桐镇,104乔建镇,105丁当镇,201古潭乡,203都结乡,204布泉乡,205屏山乡\n450124:100白山镇,101百龙滩镇,102林圩镇,103古零镇,104金钗镇,105周鹿镇,106永州镇,200乔利乡,201加方乡,202古寨瑶族乡,203里当瑶族乡\n450125:100大丰镇,101明亮镇,102巷贤镇,103白圩镇,104三里镇,105乔贤镇,106西燕镇,200澄泰乡,202木山乡,203塘红乡,205镇圩瑶族乡\n450126:100宾州镇,101黎塘镇,102甘棠镇,103思陇镇,104新桥镇,105新圩镇,106邹圩镇,107大桥镇,108武陵镇,109中华镇,110古辣镇,111露圩镇,112王灵镇,113和吉镇,114洋桥镇,115陈平镇\n450181:100横州镇,101百合镇,102那阳镇,103南乡镇,104新福镇,105莲塘镇,106平马镇,107峦城镇,108六景镇,110石塘镇,112陶圩镇,113校椅镇,114云表镇,115马岭镇,116马山镇,117平朗镇,204镇龙乡\n450202:001城中街道,002公园街道,003中南街道,004沿江街道,005潭中街道,006河东街道,007静兰街道\n450203:001天马街道,002驾鹤街道,003箭盘山街道,004五里亭街道,005荣军街道,007白莲街道,008麒麟街道,009阳和街道,100洛埠镇,101雒容镇,102里雍镇,103白沙镇\n450204:001河西街道,002柳南街道,003柳石街道,004南站街道,005鹅山街道,006银山街道,007潭西街道,008南环街道,100太阳村镇,101洛满镇,102流山镇\n450205:001解放街道,002雅儒街道,003胜利街道,004雀儿山街道,005钢城街道,006柳长街道,007锦绣街道,008白露街道,009跃进街道,100石碑坪镇,101沙塘镇,102长塘镇\n450206:100拉堡镇,102百朋镇,103成团镇,106三都镇,107里高镇,108进德镇,109穿山镇,110土博镇\n450222:100大埔镇,101龙头镇,102太平镇,103沙埔镇,104东泉镇,105凤山镇,106六塘镇,107冲脉镇,108寨隆镇,109马山镇,201社冲乡,202古砦仫佬族乡\n450223:100鹿寨镇,102中渡镇,103寨沙镇,104平山镇,105黄冕镇,106四排镇,202江口乡,203导江乡,205拉沟乡\n450224:100长安镇,101浮石镇,102泗顶镇,103板榄镇,104大将镇,105大良镇,202雅瑶乡,203大坡乡,204东起乡,205沙子乡,206桥板乡,207潭头乡\n450225:100融水镇,101和睦镇,102三防镇,103怀宝镇,104洞头镇,105大浪镇,106永乐镇,202四荣乡,203香粉乡,204安太乡,206汪洞乡,207同练瑶族乡,208滚贝侗族乡,209杆洞乡,210安陲乡,212白云乡,213红水乡,214拱洞乡,215良寨乡,216大年乡\n450226:100古宜镇,101丹洲镇,102斗江镇,103林溪镇,104八江镇,105独峒镇,201程村乡,202和平乡,203老堡乡,204高基瑶族乡,205良口乡,206洋溪乡,207富禄苗族乡,208梅林乡,212同乐苗族乡\n450302:001秀峰街道,002丽君街道,003甲山街道\n450303:001叠彩街道,002北门街道,200大河乡\n450304:001南门街道,002象山街道,003平山街道,200二塘乡\n450305:001七星街道,002东江街道,003穿山街道,004漓东街道,201朝阳乡\n450311:001良丰街道,100雁山镇,101柘木镇,200大埠乡,201草坪回族乡\n450312:100临桂镇,101六塘镇,102会仙镇,103两江镇,104五通镇,105四塘镇,106南边山镇,107中庸镇,108茶洞镇,203宛田瑶族乡,204黄沙瑶族乡\n450321:100阳朔镇,101白沙镇,102福利镇,103兴坪镇,104葡萄镇,105高田镇,200金宝乡,201普益乡,202杨堤乡\n450323:100灵川镇,101大圩镇,102定江镇,103三街镇,104潭下镇,106九屋镇,107灵田镇,200潮田乡,201大境瑶族乡,202海洋乡,206兰田瑶族乡,207公平乡\n450324:100全州镇,101黄沙河镇,102庙头镇,103文桥镇,104大西江镇,105龙水镇,106才湾镇,107绍水镇,108石塘镇,109安和镇,110两河镇,111凤凰镇,112咸水镇,113枧塘镇,114永岁镇,204蕉江瑶族乡,208白宝乡,209东山瑶族乡\n450325:100兴安镇,101湘漓镇,102界首镇,103高尚镇,104严关镇,105溶江镇,200漠川乡,201白石乡,202崔家乡,203华江瑶族乡\n450326:100永福镇,101罗锦镇,102百寿镇,103苏桥镇,104三皇镇,105堡里镇,202广福乡,204永安乡,205龙江乡\n450327:100灌阳镇,101黄关镇,102文市镇,103新街镇,104新圩镇,105水车镇,200洞井瑶族乡,201观音阁乡,202西山瑶族乡\n450328:100龙胜镇,101瓢里镇,102三门镇,103平等镇,104龙脊镇,105乐江镇,201泗水乡,202江底乡,203马堤乡,204伟江乡\n450329:101资源镇,102梅溪镇,103中峰镇,203瓜里乡,204车田苗族乡,205两水苗族乡,206河口瑶族乡\n450330:100平乐镇,101二塘镇,102沙子镇,103同安镇,104张家镇,105源头镇,201阳安乡,202青龙乡,203桥亭乡,205大发瑶族乡\n450332:100恭城镇,101栗木镇,102莲花镇,103嘉会镇,104西岭镇,105平安镇,201三江乡,204观音乡,205龙虎乡\n450381:100荔城镇,101东昌镇,102新坪镇,103杜莫镇,104青山镇,105修仁镇,106大塘镇,107花篢镇,108双江镇,109马岭镇,200龙怀乡,201茶城乡,202蒲芦瑶族乡\n450403:002城南街道,004城北街道,005角嘴街道,006东兴街道,007富民街道,105城东镇,107龙湖镇,108夏郢镇\n450405:001大塘街道,002兴龙街道,003红岭街道,101长洲镇,102倒水镇\n450406:100龙圩镇,101新地镇,102广平镇,103大坡镇\n450421:105岭脚镇,108京南镇,109狮寨镇,112六堡镇,113梨埠镇,114木双镇,115石桥镇,116沙头镇,117旺甫镇\n450422:100藤州镇,103塘步镇,104埌南镇,105同心镇,106金鸡镇,107新庆镇,108象棋镇,109岭景镇,110天平镇,111濛江镇,112和平镇,113太平镇,114古龙镇,115东荣镇,116大黎镇,200平福乡,201宁康乡\n450423:100蒙山镇,101西河镇,102新圩镇,103文圩镇,104黄村镇,105陈塘镇,200汉豪乡,201长坪瑶族乡,202夏宜瑶族乡\n450481:100岑城镇,102马路镇,103南渡镇,105水汶镇,106大隆镇,107梨木镇,108大业镇,109筋竹镇,110诚谏镇,111归义镇,112糯垌镇,113安平镇,114三堡镇,115波塘镇\n450502:001中街街道,002东街街道,003西街街道,004海角街道,005地角街道,006高德街道,007驿马街道,100涠洲镇\n450503:100福成镇,101银滩镇,102平阳镇,103侨港镇\n450512:100南康镇,101营盘镇,102兴港镇\n450521:100廉州镇,101党江镇,102西场镇,103沙岗镇,104乌家镇,105闸口镇,106公馆镇,107白沙镇,108山口镇,109沙田镇,110石湾镇,111石康镇,112常乐镇,113星岛湖镇,200曲樟乡\n450602:001渔洲坪街道,002白沙万街道,003沙潭江街道,004王府街道,100企沙镇,101光坡镇\n450603:001水营街道,002珠河街道,003文昌街道,101大菉镇,102华石镇,103那梭镇,104那良镇,105峒中镇,106茅岭镇,107江山镇,108扶隆镇,204滩营乡,209十万山瑶族乡\n450621:100思阳镇,101在妙镇,102华兰镇,103叫安镇,203南屏瑶族乡,204平福乡,206那琴乡,208公正乡\n450681:100东兴镇,101江平镇,102马路镇\n450702:001向阳街道,002水东街道,003文峰街道,004南珠街道,005尖山街道,100沙埠镇,101康熙岭镇,102黄屋屯镇,104大番坡镇,105龙门港镇,106犀牛脚镇,107久隆镇,108东场镇,109那丽镇,110那彭镇,111那思镇\n450703:001长田街道,002鸿亭街道,003子材街道,100大垌镇,101平吉镇,102青塘镇,103小董镇,104板城镇,106那蒙镇,107长滩镇,108新棠镇,109大直镇,110大寺镇,111贵台镇\n450721:001三海街道,002灵城街道,102新圩镇,103丰塘镇,104平山镇,105石塘镇,106佛子镇,107平南镇,108烟墩镇,109檀圩镇,110那隆镇,111三隆镇,112陆屋镇,113旧州镇,114太平镇,115沙坪镇,116武利镇,117文利镇,118伯劳镇\n450722:001小江街道,002江城街道,101泉水镇,102石埇镇,103安石镇,104张黄镇,105大成镇,106白石水镇,107北通镇,108三合镇,109龙门镇,111福旺镇,112寨圩镇,113乐民镇,114六硍镇,115平睦镇,116官垌镇\n450802:001贵城街道,002港城街道,003荷城街道,004布山街道,005西江街道,101大圩镇,102庆丰镇,103根竹镇,104武乐镇,200奇石乡,201中里乡\n450803:001江南街道,002八塘街道,100桥圩镇,101木格镇,102木梓镇,103湛江镇,104东津镇,106新塘镇,107瓦塘镇\n450804:001覃塘街道,101东龙镇,102三里镇,103黄练镇,104石卡镇,105五里镇,106樟木镇,107蒙公镇,200山北乡,203大岭乡\n450821:001平南街道,002上渡街道,101平山镇,102寺面镇,103六陈镇,104大新镇,105大安镇,106武林镇,107大坡镇,108大洲镇,109镇隆镇,112安怀镇,113丹竹镇,114官成镇,115思旺镇,116大鹏镇,117同和镇,118东华镇,202思界乡,203国安瑶族乡,204马练瑶族乡\n450881:100西山镇,101木乐镇,102木圭镇,103石咀镇,104油麻镇,105社坡镇,106罗秀镇,107麻垌镇,108社步镇,109下湾镇,110木根镇,111中沙镇,113大洋镇,114大湾镇,115白沙镇,116石龙镇,117蒙圩镇,118紫荆镇,119南木镇,120江口镇,121金田镇,200马皮乡,201垌心乡,202寻旺乡,203罗播乡,204厚禄乡\n450902:001玉城街道,002南江街道,003城西街道,004城北街道,005名山街道,101茂林镇,102仁东镇,103仁厚镇,104大塘镇\n450903:100福绵镇,101成均镇,102樟木镇,103新桥镇,104沙田镇,105石和镇\n450921:100容州镇,102杨梅镇,103灵山镇,104六王镇,105黎村镇,106杨村镇,107县底镇,108自良镇,109松山镇,110罗江镇,111石头镇,112石寨镇,113十里镇,114容西镇,115浪水镇\n450922:101温泉镇,102米场镇,103马坡镇,104珊罗镇,105平乐镇,106沙坡镇,107大桥镇,108乌石镇,109良田镇,110清湖镇,111古城镇,112横山镇,113滩面镇,114沙湖镇\n450923:100博白镇,101径口镇,102双凤镇,105顿谷镇,106水鸣镇,107那林镇,108江宁镇,109三滩镇,110黄凌镇,111亚山镇,112旺茂镇,114东平镇,115沙河镇,116菱角镇,117新田镇,118凤山镇,119宁潭镇,120文地镇,121英桥镇,122那卜镇,123大垌镇,124沙陂镇,125双旺镇,126松旺镇,127龙潭镇,128大坝镇,129永安镇,130浪平镇\n450924:100石南镇,101大平山镇,102葵阳镇,103城隍镇,104山心镇,105沙塘镇,106蒲塘镇,107北市镇,108龙安镇,109高峰镇,110小平山镇,111卖酒镇,124洛阳镇\n450981:001陵城街道,002城南街道,003城北街道,100北流镇,101新荣镇,102民安镇,103山围镇,104民乐镇,105西埌镇,106新圩镇,107大里镇,108塘岸镇,109清水口镇,110隆盛镇,111大坡外镇,112六麻镇,113新丰镇,114沙垌镇,115平政镇,116白马镇,117大伦镇,118扶新镇,119六靖镇,120石窝镇,122清湾镇\n451002:001百城街道,002龙景街道,101阳圩镇,102四塘镇,103龙川镇,104永乐镇,202汪甸瑶族乡,204大楞乡,206泮水乡\n451003:100田州镇,101那坡镇,102坡洪镇,103那满镇,104百育镇,105玉凤镇,106头塘镇,107五村镇,108洞靖镇,204巴别乡\n451022:100平马镇,101祥周镇,103林逢镇,105思林镇,106印茶镇,107江城镇,108朔良镇,109义圩镇,110那拔镇,201作登瑶族乡\n451024:100城关镇,101隆桑镇,102敬德镇,103足荣镇,122马隘镇,123东凌镇,124那甲镇,201都安乡,205荣华乡,207燕峒乡,208龙光乡,210巴头乡\n451026:100城厢镇,101平孟镇,102龙合镇,200坡荷乡,203德隆乡,204百合乡,205百南乡,207百省乡,208百都乡\n451027:100泗城镇,101逻楼镇,102加尤镇,103下甲镇,201伶站瑶族乡,202朝里瑶族乡,203沙里瑶族乡,205玉洪瑶族乡\n451028:100同乐镇,101甘田镇,102新化镇,103花坪镇,201逻沙乡,203逻西乡,204幼平乡,205雅长乡\n451029:100乐里镇,101旧州镇,102定安镇,103六隆镇,104浪平镇,200潞城瑶族乡,202利周瑶族乡,203平塘乡,206八桂瑶族乡,208八渡瑶族乡,210那比乡,211高龙乡,213百乐乡,215者苗乡\n451030:100八达镇,101古障镇,102那劳镇,103马蚌镇,203普合苗族乡,204西平乡,206那佐苗族乡,208足别瑶族苗族乡\n451031:100新州镇,101桠杈镇,102天生桥镇,103平班镇,104德峨镇,105隆或镇,200沙梨乡,203者保乡,204者浪乡,205革步乡,206金钟山乡,208猪场乡,210蛇场乡,211克长乡,213岩茶乡,215介廷乡\n451081:100新靖镇,101化峒镇,102湖润镇,103安德镇,104龙临镇,105渠洋镇,106岳圩镇,107龙邦镇,108武平镇,109禄峒镇,110地州镇,200同德乡,201壬庄乡,202安宁乡,206南坡乡,207吞盘乡,209果乐乡,210新甲乡,215魁圩乡\n451082:100马头镇,101新安镇,102果化镇,103太平镇,104坡造镇,105四塘镇,106旧城镇,107榜圩镇,108凤梧镇,202海城乡,205黎明乡,206同老乡\n451102:001八步街道,002城东街道,003江南街道,101贺街镇,102步头镇,103莲塘镇,104大宁镇,105南乡镇,106桂岭镇,107开山镇,109里松镇,114信都镇,115灵峰镇,116仁义镇,117铺门镇,200黄洞瑶族乡\n451103:001西湾街道,100黄田镇,101鹅塘镇,102沙田镇,103公会镇,104水口镇,105望高镇,106羊头镇,200大平瑶族乡\n451121:100昭平镇,101文竹镇,102黄姚镇,103富罗镇,104北陀镇,105马江镇,107五将镇,108走马镇,109樟木林镇,201仙回瑶族乡,206凤凰乡,208木格乡\n451122:100钟山镇,105回龙镇,106石龙镇,107凤翔镇,108珊瑚镇,109同古镇,110公安镇,112清塘镇,113燕塘镇,114红花镇,200花山瑶族乡,201两安瑶族乡\n451123:100富阳镇,101白沙镇,102莲山镇,103古城镇,104福利镇,105麦岭镇,106葛坡镇,107城北镇,108朝东镇,200新华乡,201石家乡,203柳家乡\n451202:001金城江街道,101东江镇,102六圩镇,103六甲镇,104河池镇,105拔贡镇,106九圩镇,107五圩镇,200白土乡,203侧岭乡,204保平乡,205长老乡\n451203:100庆远镇,101三岔镇,102洛西镇,103怀远镇,104德胜镇,105石别镇,106北山镇,107洛东镇,108刘三姐镇,200祥贝乡,203屏南乡,207福龙瑶族乡,208北牙瑶族乡,210同德乡,211安马乡,213龙头乡\n451221:100城关镇,101大厂镇,102车河镇,103芒场镇,104六寨镇,105月里镇,106吾隘镇,107罗富镇,202中堡苗族乡,203八圩瑶族乡,204里湖瑶族乡\n451222:100六排镇,101向阳镇,200岜暮乡,201八腊瑶族乡,203纳直乡,204更新乡,206下老乡,207坡结乡,208三堡乡\n451223:001思源街道,100凤城镇,101长洲镇,102三门海镇,201砦牙乡,203乔音乡,205金牙瑶族乡,207中亭乡,208平乐瑶族乡,209江洲瑶族乡\n451224:100东兰镇,101隘洞镇,102长乐镇,103三石镇,104武篆镇,105长江镇,200泗孟乡,201兰木乡,203巴畴乡,204金谷乡,205三弄瑶族乡,206大同乡,207花香乡,208切学乡\n451225:100东门镇,101龙岸镇,102黄金镇,103小长安镇,105四把镇,106天河镇,107怀群镇,200宝坛乡,202乔善乡,203纳翁乡,204兼爱乡\n451226:001城西街道,100思恩镇,101水源镇,102洛阳镇,103川山镇,104明伦镇,105东兴镇,200大才乡,202下南乡,204大安乡,205长美乡,206龙岩乡,207驯乐苗族乡\n451227:100巴马镇,101甲篆镇,102燕洞镇,202那社乡,203所略乡,205西山乡,207东山乡,208凤凰乡,209百林乡,210那桃乡\n451228:100安阳镇,101高岭镇,102地苏镇,103下坳镇,104拉烈镇,105百旺镇,106澄江镇,107大兴镇,108拉仁镇,109永安镇,204东庙乡,208隆福乡,209保安乡,210板岭乡,212三只羊乡,213龙湾乡,214菁盛乡,217加贵乡,219九渡乡\n451229:100大化镇,101都阳镇,102岩滩镇,103北景镇,200共和乡,201贡川乡,202百马乡,203古河乡,204古文乡,205江南乡,206羌圩乡,207乙圩乡,210板升乡,211七百弄乡,213雅龙乡,214六也乡\n451302:001城北街道,002城东街道,003河西街道,004来华街道,101凤凰镇,102良江镇,103小平阳镇,104迁江镇,105石陵镇,106平阳镇,107蒙村镇,108大湾镇,109桥巩镇,110寺山镇,111城厢镇,112三五镇,113陶邓镇,114石牙镇,115五山镇,116良塘镇,206七洞乡,213南泗乡,214高安乡,216正龙乡\n451321:100城关镇,101大塘镇,102思练镇,103红渡镇,104古蓬镇,105果遂镇,201马泗乡,202欧洞乡,203安东乡,205新圩乡,206遂意乡,207北更乡\n451322:100象州镇,101石龙镇,102运江镇,103寺村镇,104中平镇,105罗秀镇,106大乐镇,107马坪镇,201妙皇乡,202百丈乡,203水晶乡\n451323:100武宣镇,101桐岭镇,102通挽镇,103东乡镇,104三里镇,105二塘镇,106黄茆镇,107禄新镇,108思灵镇,205金鸡乡\n451324:100金秀镇,101桐木镇,102头排镇,200三角乡,201忠良乡,202罗香乡,203长垌乡,204大樟乡,205六巷乡,207三江乡\n451381:100岭南镇,101北泗镇,102河里镇\n451402:001太平街道,002江南街道,003石景林街道,101新和镇,102濑湍镇,103江州镇,104左州镇,105那隆镇,106驮卢镇,201罗白乡,202板利乡\n451421:100新宁镇,101渠黎镇,102渠旧镇,103柳桥镇,104东门镇,105山圩镇,106中东镇,107东罗镇,201龙头乡,202岜盆乡,203昌平乡\n451422:100城中镇,101爱店镇,102明江镇,103海渊镇,104那堪镇,105桐棉镇,106亭亮镇,202寨安乡,203峙浪乡,204东安乡,205板棍乡,206北江乡,209那楠乡\n451423:100龙州镇,101下冻镇,102水口镇,103金龙镇,104响水镇,201八角乡,202上降乡,203彬桥乡,204上龙乡,205武德乡,206逐卜乡,207上金乡\n451424:100桃城镇,101全茗镇,102雷平镇,103硕龙镇,104下雷镇,200五山乡,201龙门乡,202昌明乡,203福隆乡,204那岭乡,205恩城乡,206榄圩乡,207宝圩乡,208堪圩乡\n451425:100天等镇,101龙茗镇,102进结镇,103向都镇,104东平镇,105福新镇,200都康乡,201宁干乡,202驮堪乡,205进远乡,206上映乡,207把荷乡,208小山乡\n451481:100凭祥镇,101友谊镇,102上石镇,103夏石镇\n460105:001秀英街道,002海秀街道,100长流镇,101西秀镇,102海秀镇,103石山镇,104永兴镇,105东山镇\n460106:001中山街道,002滨海街道,003金贸街道,004大同街道,005海垦街道,006金宇街道,100城西镇,101龙桥镇,102新坡镇,103遵谭镇,104龙泉镇\n460107:001国兴街道,002府城街道,003滨江街道,004凤翔街道,101龙塘镇,102云龙镇,103红旗镇,104三门坡镇,105大坡镇,106甲子镇,107旧州镇\n460108:001海府路街道,002蓝天街道,003博爱街道,004海甸街道,005人民路街道,006白龙街道,007和平南街道,008白沙街道,009新埠街道,101灵山镇,102演丰镇,103三江镇,104大致坡镇\n460400:001三都街道,100那大镇,101和庆镇,102南丰镇,103大成镇,104雅星镇,105兰洋镇,106光村镇,107木棠镇,108海头镇,109峨蔓镇,111王五镇,112白马井镇,113中和镇,114排浦镇,115东成镇,116新州镇\n469001:100通什镇,101南圣镇,102毛阳镇,103番阳镇,200畅好乡,201毛道乡,202水满乡\n469002:100嘉积镇,101万泉镇,102石壁镇,103中原镇,104博鳌镇,105阳江镇,106龙江镇,107潭门镇,108塔洋镇,109长坡镇,110大路镇,111会山镇\n469005:100文城镇,101重兴镇,102蓬莱镇,103会文镇,104东路镇,105潭牛镇,106东阁镇,107文教镇,108东郊镇,109龙楼镇,110昌洒镇,111翁田镇,112抱罗镇,113冯坡镇,114锦山镇,115铺前镇,116公坡镇\n469006:100万城镇,101龙滚镇,102和乐镇,103后安镇,104大茂镇,105东澳镇,106礼纪镇,107长丰镇,108山根镇,109北大镇,110南桥镇,111三更罗镇\n469007:100八所镇,101东河镇,102大田镇,103感城镇,104板桥镇,105三家镇,106四更镇,107新龙镇,200天安乡,201江边乡\n469021:100定城镇,101新竹镇,102龙湖镇,103黄竹镇,104雷鸣镇,105龙门镇,106龙河镇,107岭口镇,108翰林镇,109富文镇\n469022:100屯城镇,101新兴镇,102枫木镇,103乌坡镇,104南吕镇,105南坤镇,106坡心镇,107西昌镇\n469023:100金江镇,101老城镇,102瑞溪镇,103永发镇,104加乐镇,105文儒镇,106中兴镇,107仁兴镇,108福山镇,109桥头镇,110大丰镇\n469024:100临城镇,101波莲镇,102东英镇,103博厚镇,104皇桐镇,105多文镇,106和舍镇,107南宝镇,108新盈镇,109调楼镇,110加来镇\n469025:100牙叉镇,101七坊镇,102邦溪镇,103打安镇,200细水乡,201元门乡,202南开乡,203阜龙乡,204青松乡,205金波乡,206荣邦乡\n469026:100石碌镇,101叉河镇,102十月田镇,103乌烈镇,104昌化镇,105海尾镇,106七叉镇,200王下乡\n469027:100抱由镇,101万冲镇,102大安镇,103志仲镇,104千家镇,105九所镇,106利国镇,107黄流镇,108佛罗镇,109尖峰镇,110莺歌海镇\n469028:100椰林镇,101光坡镇,102三才镇,103英州镇,104隆广镇,105文罗镇,106本号镇,107新村镇,108黎安镇,200提蒙乡,201群英乡\n469029:100保城镇,101什玲镇,102加茂镇,103响水镇,104新政镇,105三道镇,200六弓乡,201南林乡,202毛感乡\n469030:100营根镇,101湾岭镇,102黎母山镇,103和平镇,104长征镇,105红毛镇,106中平镇,200吊罗山乡,201上安乡,202什运乡\n500101:001高笋塘街道,002太白街道,003牌楼街道,004双河口街道,005龙都街道,006周家坝街道,007沙河街道,008钟鼓楼街道,009百安坝街道,010五桥街道,011陈家坝街道,012高峰街道,013天城街道,014九池街道,102龙沙镇,103响水镇,104武陵镇,105瀼渡镇,106甘宁镇,108熊家镇,109小周镇,110大周镇,111高梁镇,112李河镇,113分水镇,114孙家镇,115余家镇,116后山镇,117弹子镇,118长岭镇,119新田镇,120新乡镇,121走马镇,122罗田镇,123龙驹镇,124白土镇,125长滩镇,126太安镇,127白羊镇,128太龙镇,129郭村镇,201柱山乡,203铁峰乡,204茨竹乡,205溪口乡,206长坪乡,207燕山乡,208梨树乡,209恒合土家族乡,210普子乡,211地宝土家族乡,212黄柏乡\n500102:001敦仁街道,002崇义街道,003荔枝街道,004江北街道,005江东街道,006李渡街道,007龙桥街道,008白涛街道,009马鞍街道,010蔺市街道,011义和街道,100百胜镇,101珍溪镇,102清溪镇,103南沱镇,104焦石镇,106马武镇,107青羊镇,108龙潭镇,112新妙镇,113石沱镇,116同乐镇,117大顺镇,118增福镇,119罗云镇,128大木镇,129武陵山镇\n500103:001七星岗街道,003解放碑街道,004两路口街道,005上清寺街道,007菜园坝街道,008南纪门街道,010朝天门街道,011大溪沟街道,012大坪街道,013化龙桥街道,014石油路街道\n500104:001新山村街道,002跃进村街道,003九宫庙街道,004茄子溪街道,005春晖路街道,101八桥镇,102建胜镇,103跳磴镇\n500106:001小龙坎街道,002沙坪坝街道,003渝碚路街道,004磁器口街道,005童家桥街道,006石井坡街道,007双碑街道,008井口街道,009歌乐山街道,010山洞街道,011新桥街道,012天星桥街道,013土湾街道,014覃家岗街道,015陈家桥街道,016虎溪街道,017西永街道,018联芳街道,019丰文街道,020香炉山街道,021土主街道,104青木关镇,105凤凰镇,106回龙坝镇,108曾家镇,112中梁镇\n500107:001杨家坪街道,002黄桷坪街道,003谢家湾街道,004石坪桥街道,006中梁山街道,007渝州路街道,008石桥铺街道,009二郎街道,010九龙街道,102华岩镇,103含谷镇,104金凤镇,105白市驿镇,106走马镇,107石板镇,108巴福镇,109陶家镇,110西彭镇,111铜罐驿镇\n500108:001铜元局街道,002花园路街道,003南坪街道,004海棠溪街道,005龙门浩街道,006弹子石街道,007南山街道,008天文街道,101南坪镇,102涂山镇,103鸡冠石镇,105峡口镇,106长生桥镇,107迎龙镇,108广阳镇\n500109:001天生街道,002朝阳街道,003龙凤桥街道,004北温泉街道,005东阳街道,006蔡家岗街道,007歇马街道,008水土街道,009复兴街道,102澄江镇,104童家溪镇,105天府镇,106施家梁镇,108静观镇,109柳荫镇,111三圣镇,112金刀峡镇,123大湾镇,124统景镇,125大盛镇,126兴隆镇,127茨竹镇\n500110:001万盛街道,002东林街道,003古南街道,004文龙街道,005三江街道,006新盛街道,007通惠街道,100万东镇,101南桐镇,102青年镇,103关坝镇,104丛林镇,105石林镇,106金桥镇,107黑山镇,108石角镇,109东溪镇,110赶水镇,111打通镇,112石壕镇,113永新镇,114三角镇,115隆盛镇,116郭扶镇,117篆塘镇,118丁山镇,119安稳镇,120扶欢镇,121永城镇,123中峰镇,124横山镇\n500111:001龙滩子街道,002龙岗街道,003棠香街道,004双路街道,005通桥街道,006智凤街道,102龙水镇,104宝顶镇,105中敖镇,106三驱镇,107宝兴镇,108玉龙镇,109石马镇,110拾万镇,111回龙镇,112金山镇,113万古镇,114国梁镇,115雍溪镇,116珠溪镇,117龙石镇,118邮亭镇,119铁山镇,120高升镇,121季家镇,122古龙镇,123高坪镇\n500113:001鱼洞街道,002李家沱街道,003龙洲湾街道,004花溪街道,005南泉街道,006南彭街道,007一品街道,008惠民街道,009莲花街道,103界石镇,107安澜镇,108圣灯山镇,109木洞镇,110双河口镇,111麻柳嘴镇,112丰盛镇,113二圣镇,114东温泉镇,115姜家镇,116天星寺镇,117接龙镇,118石滩镇,119石龙镇\n500114:001城东街道,002城南街道,003城西街道,004正阳街道,005舟白街道,006冯家街道,102小南海镇,104邻鄂镇,105阿蓬江镇,106石会镇,107黑溪镇,108黄溪镇,109黎水镇,110金溪镇,111马喇镇,112濯水镇,113石家镇,114鹅池镇,115中塘镇,116沙坝镇,117白石镇,118太极镇,119五里镇,120水市镇,201蓬东乡,204杉岭乡,206水田乡,207白土乡,208金洞乡,211新华乡\n500115:001凤城街道,002晏家街道,003江南街道,004渡舟街道,005八颗街道,006新市街道,007菩提街道,101邻封镇,102但渡镇,103云集镇,104长寿湖镇,105双龙镇,106龙河镇,107石堰镇,108云台镇,109海棠镇,110葛兰镇,113洪湖镇,114万顺镇\n500116:001几江街道,002德感街道,004双福街道,005鼎山街道,006圣泉街道,100油溪镇,101吴滩镇,102石门镇,103朱杨镇,104石蟆镇,105永兴镇,106塘河镇,107白沙镇,108龙华镇,109李市镇,110慈云镇,111蔡家镇,112中山镇,113嘉平镇,114柏林镇,115先锋镇,116珞璜镇,117贾嗣镇,118夏坝镇,119西湖镇,120杜市镇,121广兴镇,122四面山镇,123支坪镇,124四屏镇\n500117:001合阳城街道,002钓鱼城街道,003南津街街道,004云门街道,005大石街道,006盐井街道,007草街街道,101钱塘镇,102沙鱼镇,103官渡镇,104涞滩镇,105龙市镇,106肖家镇,108古楼镇,109三庙镇,110燕窝镇,111二郎镇,112龙凤镇,113太和镇,114隆兴镇,115铜溪镇,116渭沱镇,119双凤镇,120狮滩镇,121清平镇,122土场镇,123小沔镇,124双槐镇,125三汇镇,126香龙镇\n500118:001中山路街道,002胜利路街道,003南大街街道,004茶山竹海街道,005卫星湖街道,006大安街道,007陈食街道,008永昌街道,102临江镇,104何埂镇,105松溉镇,106朱沱镇,107仙龙镇,108五间镇,109来苏镇,110宝峰镇,111红炉镇,112永荣镇,113双石镇,114三教镇,115板桥镇,116青峰镇,117金龙镇,118吉安镇\n500119:001东城街道,002南城街道,003西城街道,100三泉镇,101南平镇,102神童镇,103鸣玉镇,104大观镇,105兴隆镇,106太平场镇,107白沙镇,108水江镇,109石墙镇,110金山镇,111头渡镇,112大有镇,113合溪镇,114黎香湖镇,115山王坪镇,116木凉镇,117楠竹山镇,118石溪镇,119民主镇,120德隆镇,121福寿镇,122河图镇,123古花镇,124庆元镇,125乾丰镇,126石莲镇,127冷水关镇,128骑龙镇,207中桥乡,212峰岩乡\n500120:001璧城街道,002青杠街道,003璧泉街道,004来凤街道,005丁家街道,006大路街道,100河边镇,101福禄镇,102大兴镇,103广普镇,104三合镇,105正兴镇,106八塘镇,107七塘镇,108健龙镇\n500151:001东城街道,002南城街道,003巴川街道,004蒲吕街道,005旧县街道,100土桥镇,102二坪镇,103水口镇,104安居镇,105白羊镇,106平滩镇,107虎峰镇,108石鱼镇,109福果镇,110少云镇,111维新镇,112高楼镇,113大庙镇,114围龙镇,115华兴镇,117永嘉镇,118安溪镇,119西河镇,120侣俸镇,121太平镇,122小林镇,123双山镇,124庆隆镇\n500152:001梓潼街道,002桂林街道,003大佛街道,100上和镇,101龙形镇,102古溪镇,103宝龙镇,104玉溪镇,105米心镇,106群力镇,107双江镇,108花岩镇,109柏梓镇,110崇龛镇,111塘坝镇,112新胜镇,113太安镇,114小渡镇,115卧佛镇,116五桂镇,117田家镇,118别口镇,119寿桥镇\n500153:001昌元街道,002广顺街道,003昌州街道,004峰高街道,005安富街道,006双河街道,100直升镇,101万灵镇,102清江镇,103仁义镇,104河包镇,105古昌镇,106吴家镇,107观胜镇,108铜鼓镇,109清流镇,110盘龙镇,111远觉镇,112清升镇,113荣隆镇,114龙集镇\n500154:001汉丰街道,002丰乐街道,003镇东街道,004白鹤街道,005文峰街道,006云枫街道,007赵家街道,008正安街道,100大进镇,101厚坝镇,102长沙镇,103郭家镇,104临江镇,105天和镇,106温泉镇,107铁桥镇,108义和镇,109中和镇,110岳溪镇,111南门镇,112南雅镇,113河堰镇,114和谦镇,115九龙山镇,117敦好镇,118竹溪镇,119渠口镇,120高桥镇,121金峰镇,122大德镇,123白桥镇,124巫山镇,125谭家镇,126满月镇,127雪宝山镇,200三汇口乡,201五通乡,203关面乡,205麻柳乡,206紫水乡\n500155:001梁山街道,002双桂街道,003合兴街道,004仁贤街道,005金带街道,102礼让镇,103云龙镇,104屏锦镇,106袁驿镇,107新盛镇,108福禄镇,110聚奎镇,111明达镇,112荫平镇,113和林镇,114回龙镇,115碧山镇,116虎城镇,117七星镇,118龙门镇,119文化镇,121石安镇,122柏家镇,123大观镇,124竹山镇,125蟠龙镇,126星桥镇,127曲水镇,128安胜镇,129复平镇,130紫照镇,201铁门乡,202龙胜乡\n500156:001凤山街道,002芙蓉街道,003仙女山街道,004羊角街道,101桐梓镇,102火炉镇,103江口镇,106长坝镇,107白马镇,108鸭江镇,109平桥镇,111和顺镇,112双河镇,113凤来镇,201黄莺乡,207后坪苗族土家族乡,209接龙乡,210土地乡,213沧沟乡,216石桥苗族土家族乡,218浩口苗族仡佬族乡,219文复苗族土家族乡,225赵家乡,226白云乡,227大洞河乡,231庙垭乡\n500157:001人和街道,002大石坝街道,003大竹林街道,004寸滩街道,005水土街道,006双凤桥街道,007双龙湖街道,008五里店街道,009天宫殿街道,010王家街道,011龙山街道,012龙塔街道,013龙溪街道,014石马河街道,015仙桃街道,016礼嘉街道,017江北城街道,018回兴街道,019观音桥街道,020华新街街道,021两路街道,022金山街道,023宝圣湖街道,024复兴街道,025铁山坪街道,026悦来街道,027鸳鸯街道,028郭家沱街道,029康美街道,030翠云街道,031蔡家岗街道,100木耳镇,101五宝镇,102龙兴镇,103玉峰山镇,104石船镇,105古路镇,106鱼嘴镇,107施家梁镇,108复盛镇,109洛碛镇,110童家溪镇\n500229:001葛城街道,002复兴街道,102巴山镇,104坪坝镇,105庙坝镇,106明通镇,107修齐镇,108高观镇,109高燕镇,110东安镇,111咸宜镇,112高楠镇,118北屏镇,119龙田镇,205左岚乡,208沿河乡,210双河乡,211蓼子乡,212鸡鸣乡,214周溪乡,216明中乡,217治平乡,219岚天乡,220厚坪乡,221河鱼乡\n500230:001三合街道,002名山街道,101虎威镇,102社坛镇,103三元镇,104许明寺镇,105董家镇,106树人镇,107十直镇,109高家镇,110兴义镇,111双路镇,112江池镇,113龙河镇,114武平镇,115包鸾镇,116湛普镇,118保合镇,119南天湖镇,120仁沙镇,121兴龙镇,122龙孔镇,123暨龙镇,124双龙镇,125仙女湖镇,131三建镇,202青龙乡,206太平坝乡,207都督乡,209栗子乡\n500231:001桂溪街道,002桂阳街道,003澄溪街道,004桂东街道,101新民镇,102沙坪镇,103周嘉镇,104普顺镇,105永安镇,106高安镇,107高峰镇,108五洞镇,109太平镇,111砚台镇,112鹤游镇,113坪山镇,114曹回镇,115杠家镇,116包家镇,117白家镇,118裴兴镇,119三溪镇,120永平镇,204大石乡\n500233:001忠州街道,002白公街道,003新生街道,004乌杨街道,102任家镇,104洋渡镇,105东溪镇,106复兴镇,107石宝镇,108汝溪镇,109野鹤镇,110官坝镇,111石黄镇,112马灌镇,113金鸡镇,114新立镇,115双桂镇,116拔山镇,117花桥镇,118永丰镇,119三汇镇,120白石镇,122黄金镇,201善广乡,203石子乡,204磨子土家族乡,206涂井乡,208金声乡,210兴峰乡\n500235:001青龙街道,002双江街道,003人和街道,004盘龙街道,005黄石街道,100云阳镇,101云安镇,103凤鸣镇,105龙角镇,106宝坪镇,107故陵镇,108红狮镇,109南溪镇,111双土镇,112桑坪镇,113江口镇,115路阳镇,116农坝镇,117高阳镇,118渠马镇,122巴阳镇,124鱼泉镇,126平安镇,127沙市镇,128双龙镇,129栖霞镇,130水口镇,131蔈草镇,132泥溪镇,133养鹿镇,134后叶镇,135龙洞镇,136堰坪镇,137大阳镇,138耀灵镇,208外郎乡,215新津乡,216普安乡,218洞鹿乡,219石门乡,239上坝乡,241清水土家族乡\n500236:001夔门街道,002鱼复街道,003永安街道,004夔州街道,101白帝镇,102草堂镇,103汾河镇,104康乐镇,105大树镇,106竹园镇,107公平镇,108朱衣镇,109甲高镇,110羊市镇,111吐祥镇,112青龙镇,113兴隆镇,114新民镇,115永乐镇,116青莲镇,117五马镇,118安坪镇,200红土乡,201平安乡,203岩湾乡,204石岗乡,205康坪乡,207云雾土家族乡,208太和土家族乡,209龙桥土家族乡,210长安土家族乡,211冯坪乡,213鹤峰乡\n500237:001高唐街道,002龙门街道,100巫峡镇,101庙宇镇,102大昌镇,103福田镇,104龙溪镇,105双龙镇,106官阳镇,107骡坪镇,108抱龙镇,109官渡镇,110铜鼓镇,200红椿土家族乡,207两坪乡,208曲尺乡,210建平乡,211大溪乡,214金坪乡,216平河乡,219当阳乡,222竹贤乡,225三溪乡,227培石乡,229笃坪乡,231邓家土家族乡\n500238:001宁河街道,002柏杨街道,003凤凰街道,100城厢镇,102宁厂镇,103上磺镇,104古路镇,105文峰镇,106徐家镇,107白鹿镇,108尖山镇,109下堡镇,110峰灵镇,111塘坊镇,112朝阳镇,113田坝镇,114通城镇,115土城镇,116菱角镇,117蒲莲镇,118红池坝镇,200胜利乡,202大河乡,203天星乡,204长桂乡,209鱼鳞乡,210乌龙乡,214花台乡,215兰英乡,216双阳乡,217中梁乡,218天元乡\n500240:001南宾街道,002万安街道,003下路街道,101西沱镇,103悦崃镇,104临溪镇,105黄水镇,106马武镇,107沙子镇,108王场镇,109沿溪镇,110龙沙镇,111鱼池镇,112大歇镇,113三河镇,114万朝镇,115桥头镇,116冷水镇,117黄鹤镇,118枫木镇,124金铃镇,125新乐镇,203黎场乡,204三星乡,205六塘乡,207三益乡,208王家乡,209河嘴乡,210石家乡,213中益乡,216龙潭乡\n500241:001乌杨街道,002中和街道,003平凯街道,004官庄街道,005清溪场街道,103隘口镇,104溶溪镇,106龙池镇,107石堤镇,108峨溶镇,109洪安镇,110雅江镇,111石耶镇,112梅江镇,113兰桥镇,114膏田镇,115溪口镇,116妙泉镇,117宋农镇,118钟灵镇,119里仁镇,120龙凤坝镇,121涌洞镇,128大溪镇,207海洋乡,214中平乡,215岑溪乡\n500242:001钟多街道,002桃花源街道,101龙潭镇,102麻旺镇,103酉酬镇,104大溪镇,105兴隆镇,106黑水镇,107丁市镇,108龚滩镇,109李溪镇,110泔溪镇,111酉水河镇,112苍岭镇,113小河镇,114板溪镇,115涂市镇,116铜鼓镇,117万木镇,118五福镇,119南腰界镇,125宜居镇,126庙溪镇,204可大乡,205偏柏乡,207木叶乡,208毛坝乡,209花田乡,210后坪乡,211天馆乡,214两罾乡,215板桥乡,216官清乡,218车田乡,219腴地乡,220清泉乡,222浪坪乡,223双泉乡,224楠木乡\n500243:001汉葭街道,002绍庆街道,003靛水街道,101保家镇,102郁山镇,103高谷镇,104桑柘镇,105鹿角镇,106黄家镇,107普子镇,108龙射镇,109连湖镇,110万足镇,111新田镇,112鞍子镇,113平安镇,114长生镇,115梅子垭镇,116太原镇,117龙溪镇,118大同镇,201岩东乡,202鹿鸣乡,204棣棠乡,206三义乡,207联合乡,208石柳乡,210走马乡,211芦塘乡,213乔梓乡,217诸佛乡,219桐楼乡,222善感乡,223双龙乡,224石盘乡,225大垭乡,226润溪乡,227朗溪乡,228龙塘乡\n510104:003春熙路街道,004书院街街道,007牛市口街道,011沙河街道,013狮子山街道,014成龙路街道,015柳江街道,016三圣街道,017锦官驿街道,018东湖街道,019锦华路街道\n510105:002草市街街道,003西御河街道,007草堂街道,008府南街道,009光华街道,012黄田坝街道,014文家街道,015少城街道,016苏坡街道,017金沙街道,018蔡桥街道,019康河街道\n510106:002荷花池街道,007驷马桥街道,009茶店子街道,010营门口街道,012九里堤街道,013西安路街道,014抚琴街道,015五块石街道,016金泉街道,017沙河源街道,018天回镇街道,019西华街道,020凤凰山街道\n510107:001浆洗街街道,002红牌楼街道,003簇桥街道,004望江路街道,005玉林街道,007火车南站街道,011晋阳街道,012机投桥街道,013金花桥街道,016华兴街道,017簇锦街道,018肖家河街道,019芳草街街道,020石羊街道,021桂溪街道\n510108:001府青路街道,003双水碾街道,005万年场街道,006双桥子街道,007猛追湾街道,008跳蹬河街道,009二仙桥街道,012保和街道,013青龙街道,014龙潭街道,015白莲池街道\n510112:001龙泉街道,002大面街道,003同安街道,004十陵街道,005西河街道,006柏合街道,007东安街道,102洛带镇,108洪安镇,115山泉镇\n510113:002大弯街道,003大同街道,102弥牟镇,104城厢镇,106姚渡镇,107清泉镇,108福洪镇\n510114:001三河街道,002大丰街道,003新都街道,005新繁街道,006石板滩街道,007斑竹园街道,008桂湖街道,109清流镇,116军屯镇\n510115:001柳城街道,002公平街道,003天府街道,004涌泉街道,005金马街道,006永宁街道,101和盛镇,106万春镇,110寿安镇\n510116:001东升街道,002西航港街道,003中和街道,004华阳街道,005九江街道,006黄甲街道,017怡心街道,018万安街道,019正兴街道,020兴隆街道,021煎茶街道,022新兴街道,023籍田街道,024太平街道,025永兴街道,108彭镇,111黄龙溪镇,112永安镇,115黄水镇\n510117:001郫筒街道,002合作街道,003西园街道,004安德街道,005红光街道,006犀浦街道,007德源街道,008安靖街道,009团结街道,104唐昌镇,106三道堰镇,115友爱镇\n510118:001五津街道,002普兴街道,003花桥街道,004花源街道,101兴义镇,102安西镇,103永商镇,104宝墩镇\n510121:001赵镇街道,002官仓街道,003栖贤街道,004高板街道,005白果街道,006淮口街道,106五凤镇,109三溪镇,110福兴镇,111金龙镇,112赵家镇,113竹篙镇,116转龙镇,117土桥镇,118云合镇,119又新镇\n510129:001晋原街道,002沙渠街道,003青霞街道,101王泗镇,103新场镇,104悦来镇,105安仁镇,106出江镇,108西岭镇,118花水湾镇,119鹤鸣镇\n510131:001鹤山街道,002寿安街道,104西来镇,105大塘镇,106甘溪镇,107大兴镇,108成佳镇,109朝阳湖镇\n510181:001灌口街道,002幸福街道,003银杏街道,005奎光塔街道,006玉堂街道,007蒲阳街道,103聚源镇,105天马镇,106石羊镇,110青城山镇,111龙池镇\n510182:001天彭街道,002隆丰街道,003濛阳街道,004致和街道,101龙门山镇,103丽春镇,104九尺镇,106通济镇,107丹景山镇,109敖平镇,111桂花镇,121白鹿镇,122葛仙山镇\n510183:001临邛街道,002文君街道,003固驿街道,004羊安街道,005高埂街道,006孔明街道,103桑园镇,104平乐镇,105夹关镇,106火井镇,115临济镇,118天台山镇,120南宝山镇,122大同镇\n510184:001崇阳街道,002羊马街道,003三江街道,004江源街道,005大划街道,006崇庆街道,104廖家镇,105元通镇,106观胜镇,107怀远镇,109街子镇,112白头镇,113道明镇,114隆兴镇,120文井江镇\n510185:001简城街道,002射洪坝街道,003新市街道,005东溪街道,006平泉街道,007石桥街道,008赤水街道,009石盘街道,010养马街道,011贾家街道,012石板凳街道,013三岔街道,014草池街道,015福田街道,016玉成街道,017丹景街道,101杨家镇,105禾丰镇,106云龙镇,107三星镇,112镇金镇,113石钟镇,114施家镇,115三合镇,116平武镇,118踏水镇,119江源镇,120涌泉镇,121芦葭镇,124青龙镇,126高明镇,127武庙镇,128壮溪镇,129宏缘镇,130雷家镇,131董家埂镇,132海螺镇\n510302:001五星街街道,002东兴寺街道,003新街街道,004郭家坳街道,005丹桂街道,006学苑街道,007舒坪街道,008红旗街道,009高峰街道,101仲权镇,103荣边镇,105飞龙峡镇\n510303:001筱溪街道,002贡井街道,003长土街道,100艾叶镇,101建设镇,103成佳镇,105龙潭镇,106五宝镇,107桥头镇,108莲花镇\n510304:001大安街道,002龙井街道,003马冲口街道,004凉高山街道,005和平街道,006凤凰街道,100大山铺镇,101新民镇,102团结镇,103三多寨镇,104何市镇,105新店镇,106牛佛镇,107庙坝镇,108回龙镇\n510311:001卫坪街道,002邓关街道,100沿滩镇,102兴隆镇,105富全镇,106永安镇,107联络镇,109王井镇,110黄市镇,111瓦市镇,112仙市镇,204九洪乡\n510321:001梧桐街道,002青阳街道,100旭阳镇,102双石镇,107鼎新镇,110乐德镇,112古文镇,113河口镇,114新桥镇,115正紫镇,116度佳镇,117东佳镇,118长山镇,119保华镇,120留佳镇,121来牟镇,122双古镇,123观山镇,124高山镇,125东兴镇,126铁厂镇\n510322:001富世街道,002邓井关街道,003东湖街道,102琵琶镇,103狮市镇,104骑龙镇,111代寺镇,113童寺镇,114古佛镇,115永年镇,117兜山镇,118板桥镇,119福善镇,120李桥镇,121赵化镇,122安溪镇,124飞龙镇,125怀德镇,126长滩镇,200龙万乡\n510402:001大渡口街道,002炳草岗街道,005弄弄坪街道,009瓜子坪街道,010东华街道,100银江镇\n510403:001清香坪街道,002玉泉街道,003河门口街道,004陶家渡街道,006大宝鼎街道,100格里坪镇\n510411:001大河中路街道,100仁和镇,101平地镇,102大田镇,103福田镇,104同德镇,105金江镇,106布德镇,107前进镇,200大龙潭彝族乡,201啊喇彝族乡,203太平乡,204务本乡,205中坝乡\n510421:100攀莲镇,101丙谷镇,102得石镇,103撒莲镇,106普威镇,112白马镇,113草场镇,213麻陇彝族乡,219新山傈僳族乡,220湾丘彝族乡,221白坡彝族乡\n510422:100桐子林镇,101红格镇,102渔门镇,103永兴镇,104新九镇,105惠民镇,205红果彝族乡,212共和乡,215国胜乡,216红宝苗族彝族乡,224温泉彝族乡,226格萨拉彝族乡\n510502:001南城街道,002北城街道,003大山坪街道,004邻玉街道,005蓝田街道,006茜草街道,007华阳街道,009泰安街道,010况场街道,103黄舣镇,106通滩镇,107江北镇,108方山镇,109分水岭镇,111丹林镇\n510503:001安富街道,002永宁街道,003东升街道,100大渡口镇,101护国镇,102打古镇,103上马镇,104合面镇,106丰乐镇,107白节镇,108天仙镇,109新乐镇,111龙车镇\n510504:001小市街道,003红星街道,004莲花池街道,005罗汉街道,006鱼塘街道,007安宁街道,008石洞街道,009特兴街道,103胡市镇,106双加镇,107金龙镇\n510521:001玉蟾街道,100福集镇,101嘉明镇,102喻寺镇,103得胜镇,105牛滩镇,106兆雅镇,107玄滩镇,108太伏镇,109云龙镇,110石桥镇,111毗卢镇,112奇峰镇,113潮河镇,114云锦镇,115立石镇,116百和镇,117天兴镇,118方洞镇,119海潮镇\n510522:001符阳街道,002临港街道,101望龙镇,102白沙镇,104先市镇,105尧坝镇,106九支镇,108凤鸣镇,109榕山镇,110白鹿镇,111甘雨镇,112福宝镇,113先滩镇,115大桥镇,116车辋镇,117白米镇,119法王寺镇,121神臂城镇,124石龙镇,125真龙镇,126荔江镇\n510524:100叙永镇,101江门镇,102马岭镇,103天池镇,104水尾镇,105两河镇,106落卜镇,107后山镇,108分水镇,109摩尼镇,110赤水镇,111观兴镇,112正东镇,113龙凤镇,115麻城镇,116向林镇,118大石镇,119黄坭镇,210合乐苗族乡,211白腊苗族乡,212枧槽苗族乡,213水潦彝族乡,214石厢子彝族乡\n510525:001彰德街道,002金兰街道,003永乐街道,101龙山镇,103太平镇,104二郎镇,105大村镇,106石宝镇,107丹桂镇,108茅溪镇,109观文镇,110白沙场镇,111德耀镇,112石屏镇,113皇华镇,117东新镇,118马蹄镇,119椒园镇,121黄荆镇,122白泥镇,209马嘶苗族乡,212箭竹苗族乡,214大寨苗族乡\n510603:001旌阳街道,004旌东街道,006八角井街道,009东湖街道,010天元街道,011孝感街道,100黄许镇,101孝泉镇,103柏隆镇,108德新镇,110双东镇,111新中镇,117和新镇\n510604:100万安镇,101鄢家镇,102金山镇,103略坪镇,106调元镇,107新盛镇,109白马关镇\n510623:100凯江镇,101南华镇,102回龙镇,103通济镇,104永太镇,105黄鹿镇,106集凤镇,107富兴镇,108辑庆镇,109兴隆镇,110龙台镇,111永安镇,113玉兴镇,114永兴镇,115悦来镇,116继光镇,117仓山镇,118广福镇,119会龙镇,120万福镇,121普兴镇,122联合镇,123冯店镇,124积金镇,125太安镇,131东北镇,206柏树乡,207白果乡,214永丰乡,218通山乡\n510681:001雒城街道,002汉州街道,003金雁街道,101三水镇,102连山镇,103高坪镇,105向阳镇,106小汉镇,107金轮镇,114金鱼镇,116南丰镇,117三星堆镇\n510682:001方亭街道,002雍城街道,105洛水镇,106禾丰镇,108马祖镇,110马井镇,111蓥华镇,113南泉镇,114师古镇,116湔氐镇\n510683:001剑南街道,002紫岩街道,104九龙镇,106汉旺镇,109麓棠镇,110广济镇,112玉泉镇,115新市镇,116孝德镇,119富新镇,122什地镇,124清平镇\n510703:001城厢街道,003工区街道,007普明街道,009创业园街道,010城郊街道,011石塘街道,013塘汛街道,100丰谷镇,103青义镇,106吴家镇,107杨家镇,110新皂镇,113永兴镇\n510704:001涪江街道,003富乐街道,006科学城春雷街道,009游仙街道,101石马镇,102新桥镇,104魏城镇,105沉抗镇,106忠兴镇,112松垭镇,121小枧镇,122信义镇,123仙鹤镇,124盐泉镇\n510705:100花荄镇,102桑枣镇,103黄土镇,104塔水镇,105秀水镇,106河清镇,108界牌镇,110雎水镇,116千佛镇,204高川乡\n510722:101潼川镇,104塔山镇,106龙树镇,107石安镇,108富顺镇,109三元镇,110秋林镇,112新德镇,113新生镇,114鲁班镇,115景福镇,116紫河镇,118观桥镇,119郪江镇,120中新镇,121古井镇,123西平镇,124八洞镇,126乐安镇,127建平镇,131中太镇,132金石镇,133新鲁镇,135刘营镇,136灵兴镇,137芦溪镇,138立新镇,140永明镇,141建中镇,145老马镇,151北坝镇,201忠孝乡,204断石乡\n510723:002凤灵街道,100云溪镇,101玉龙镇,102富驿镇,103金孔镇,105黄甸镇,113巨龙镇,114高渠镇,115鹅溪镇,116岐伯镇,117文通镇,118永泰镇,119九龙镇,120西陵镇,121嫘祖镇,211大兴回族乡,222莲花湖乡\n510725:100文昌镇,101长卿镇,102许州镇,103黎雅镇,105卧龙镇,106观义镇,107玛瑙镇,108石牛镇,109自强镇,110仁和镇,111双板镇,112金龙镇,113文兴镇,114演武镇,118宏仁镇,217宝石乡\n510726:100曲山镇,101擂鼓镇,104永安镇,105永昌镇,106禹里镇,107桂溪镇,108小坝镇,109陈家坝镇,110通泉镇,206漩坪乡,207白坭乡,209桃龙藏族乡,210片口乡,211开坪乡,212坝底乡,214马槽乡,215白什乡,216青片乡,217都贯乡\n510727:100龙安镇,101古城镇,103响岩镇,107大桥镇,108水晶镇,109江油关镇,200高村乡,202坝子乡,206锁江羌族乡,207土城藏族乡,208旧堡羌族乡,209阔达藏族乡,210黄羊关藏族乡,211虎牙藏族乡,212泗耳藏族乡,213白马藏族乡,214木座藏族乡,215木皮藏族乡,216豆叩羌族乡,217平通羌族乡\n510781:006中坝街道,101太平镇,102三合镇,103含增镇,104青莲镇,105彰明镇,106龙凤镇,107武都镇,108大康镇,109新安镇,110战旗镇,111双河镇,112永胜镇,113小溪坝镇,114河口镇,115重华镇,116厚坝镇,117二郎庙镇,118马角镇,119雁门镇,122大堰镇,124西屏镇,125方水镇,219枫顺乡\n510802:001东坝街道,002嘉陵街道,004雪峰街道,007河西街道,009上西街道,010南河街道,011万缘街道,100荣山镇,101大石镇,102盘龙镇,103宝轮镇,105三堆镇,200白朝乡,201金洞乡,202龙潭乡\n510811:100元坝镇,101卫子镇,102王家镇,103磨滩镇,104柏林沟镇,105太公镇,106虎跳镇,107红岩镇,108昭化镇,111青牛镇,112射箭镇,113清水镇\n510812:100朝天镇,101大滩镇,102羊木镇,103曾家镇,104中子镇,105沙河镇,109两河口镇,110云雾山镇,111水磨沟镇,112李家镇,214麻柳乡,215临溪乡\n510821:100东河镇,101嘉川镇,102木门镇,103白水镇,105张华镇,106黄洋镇,107普济镇,108三江镇,110五权镇,111高阳镇,112双汇镇,113英萃镇,114国华镇,115九龙镇,116龙凤镇,117米仓山镇,118大德镇,119大两镇,120水磨镇,121盐河镇,122天星镇,204燕子乡,207檬子乡\n510822:100乔庄镇,101青溪镇,102房石镇,103关庄镇,104凉水镇,105竹园镇,106木鱼镇,107沙州镇,108姚渡镇,109三锅镇,111建峰镇,112乐安镇,203茶坝乡,207蒿溪回族乡,210曲河乡,212石坝乡,216大院回族乡,220七佛乡,224骑马乡,225观音店乡\n510823:100普安镇,101龙源镇,103盐店镇,104柳沟镇,105武连镇,106东宝镇,107开封镇,108元山镇,109演圣镇,110王河镇,111公兴镇,112金仙镇,113香沉镇,114白龙镇,115鹤龄镇,116杨村镇,117羊岭镇,118江口镇,119木马镇,120剑门关镇,121汉阳镇,122下寺镇,123张王镇,125店子镇,126涂山镇,127姚家镇,128义兴镇,210秀钟乡,228樵店乡\n510824:100陵江镇,102云峰镇,104东青镇,105白桥镇,107五龙镇,108永宁镇,109鸳溪镇,110三川镇,111龙王镇,112元坝镇,113唤马镇,114歧坪镇,115白驿镇,116漓江镇,117文昌镇,118岳东镇,119石马镇,120运山镇,121东溪镇,122高坡镇,123龙山镇,125亭子镇,126百利镇,127黄猫垭镇,128河地镇,208白鹤乡,209浙水乡,223月山乡,226白山乡,228彭店乡,229桥溪乡\n510903:001凯旋路街道,002南津路街道,004镇江寺街道,005育才路街道,006介福路街道,007嘉禾街道,008广德街道,009九莲街道,011富源路街道,012灵泉街道,013慈音街道,014南强街道,016西宁街道,017杨渡街道,101仁里镇,103河沙镇,104新桥镇,105桂花镇,110龙凤镇,111永兴镇,112老池镇,113保升镇,114北固镇,202唐家乡\n510904:001柔刚街道,002凤凰街道,101安居镇,102白马镇,103中兴镇,104横山镇,105会龙镇,106东禅镇,107分水镇,108石洞镇,109拦江镇,110保石镇,111三家镇,112玉丰镇,113西眉镇,114磨溪镇,115聚贤镇,116常理镇\n510921:001普安街道,100赤城镇,101新会镇,102文井镇,103明月镇,104常乐镇,105天福镇,106红江镇,107宝梵镇,108大石镇,109吉祥镇,110鸣凤镇,111任隆镇,112三凤镇,114蓬南镇,115群利镇,117金桥镇,118槐花镇,207荷叶乡,213高升乡\n510923:001盐井街道,101隆盛镇,102回马镇,103天保镇,104河边镇,105卓筒井镇,106玉峰镇,107象山镇,108蓬莱镇,112金元镇\n510981:001平安街道,002太和街道,101大榆镇,102广兴镇,103金华镇,104沱牌镇,105太乙镇,106金家镇,107复兴镇,108天仙镇,109仁和镇,110青岗镇,111洋溪镇,112香山镇,113明星镇,114涪西镇,117潼射镇,118曹碑镇,119官升镇,120文升镇,121东岳镇,122瞿河镇,123武安镇\n511002:001城东街道,003城西街道,004玉溪街道,005牌楼街道,006壕子口街道,007乐贤街道,100白马镇,101史家镇,102凌家镇,103朝阳镇,104永安镇,105全安镇,106靖民镇,110交通镇,113龙门镇\n511011:001东兴街道,002西林街道,003新江街道,004胜利街道,005高桥街道,100田家镇,101郭北镇,102高梁镇,103白合镇,104顺河镇,107双才镇,109杨家镇,110椑木镇,111石子镇,113永兴镇,114平坦镇,117双桥镇,118富溪镇,120永福镇\n511024:100严陵镇,102新店镇,103向义镇,104界牌镇,105龙会镇,106高石镇,107东联镇,109镇西镇,111山王镇,113观英滩镇,114新场镇,115连界镇,116越溪镇,119小河镇\n511025:100重龙镇,102归德镇,103鱼溪镇,105铁佛镇,106球溪镇,108龙结镇,109罗泉镇,110发轮镇,112银山镇,114太平镇,116水南镇,118新桥镇,119明心寺镇,120双河镇,121公民镇,122龙江镇,123双龙镇,124高楼镇,125陈家镇,128孟塘镇,129马鞍镇,130狮子镇\n511083:001古湖街道,002金鹅街道,101响石镇,102圣灯镇,103黄家镇,104双凤镇,105龙市镇,107界市镇,108石碾镇,111石燕桥镇,113胡家镇,114云顶镇,115普润镇\n511102:004大佛街道,007通江街道,008海棠街道,009绿心街道,010全福街道,101牟子镇,102土主镇,103白马镇,104茅桥镇,105青平镇,106苏稽镇,107水口镇,108安谷镇,109棉竹镇,116平兴镇,117悦来镇,118剑峰镇\n511111:002铜河街道,100沙湾镇,101嘉农镇,102太平镇,103福禄镇,104牛石镇,106葫芦镇,107踏水镇,108轸溪镇\n511112:100竹根镇,101牛华镇,104金粟镇,105金山镇,107西坝镇,108冠英镇,109蔡金镇,110石麟镇\n511113:100永和镇,101金河镇,200和平彝族乡,201共安彝族乡,203永胜乡\n511123:100玉津镇,101孝姑镇,102石溪镇,103清溪镇,105罗城镇,106芭沟镇,107龙孔镇,108定文镇,112舞雩镇,113玉屏镇,114大兴镇,115九井镇,116铁炉镇,117寿保镇,118双溪镇\n511124:001研城街道,101马踏镇,102竹园镇,103研经镇,104周坡镇,105千佛镇,106王村镇,107三江镇,108东林镇,110集益镇,111纯复镇,112宝五镇,113镇阳镇,114高凤镇,115门坎镇\n511126:001漹城街道,002青衣街道,101黄土镇,102甘江镇,106吴场镇,107木城镇,108华头镇,110新场镇,111马村镇\n511129:100沐溪镇,101永福镇,102大楠镇,103箭板镇,104舟坝镇,105黄丹镇,106利店镇,107富新镇,205底堡乡,206杨村乡,207高笋乡,208茨竹乡,210武圣乡\n511132:100沙坪镇,101大堡镇,102毛坪镇,103五渡镇,104新林镇,105黑竹沟镇,106红旗镇,201宜坪乡,206杨河乡,208新场乡,209平等乡,211金岩乡,212勒乌乡\n511133:100民建镇,101荣丁镇,102烟峰镇,103苏坝镇,104下溪镇,105劳动镇,106荍坝镇,107建设镇,108民主镇,109梅林镇,110雪口山镇,111三河口镇,211大竹堡乡,223高卓营乡,226永红乡\n511181:001胜利街道,002峨山街道,100绥山镇,101高桥镇,102罗目镇,103九里镇,104龙池镇,106符溪镇,108双福镇,109桂花桥镇,110大为镇,112黄湾镇,200龙门乡\n511302:001中城街道,002北城街道,003西城街道,004东南街道,005和平路街道,006舞凤街道,007新建街道,008华凤街道,009潆溪街道,010荆溪街道,011西山街道,012搬罾街道,104共兴镇,105金台镇,106芦溪镇,107李家镇,108双桥镇,109渔溪镇,200新复乡\n511303:001白塔街道,002清溪街道,004小龙街道,005青莲街道,006龙门街道,007都京街道,008螺溪街道,009老君街道,103江陵镇,104擦耳镇,106东观镇,107长乐镇,108胜观镇,110阙家镇,111石圭镇,112青居镇,115会龙镇,117走马镇,211佛门乡\n511304:001火花街道,002文峰街道,004都尉街道,005西兴街道,006南湖街道,101曲水镇,102李渡镇,103吉安镇,104龙岭镇,105金凤镇,106安福镇,107安平镇,108世阳镇,109大通镇,110一立镇,111龙蟠镇,112里坝镇,114金宝镇,115三会镇,117双桂镇,119七宝寺镇,122河西镇,215盐溪乡,220大兴乡\n511321:001滨江街道,002蜀北街道,003满福街道,004南隆街道,102老鸦镇,103永定镇,104碑院镇,105谢河镇,106盘龙镇,107铁佛塘镇,108石河镇,110王家镇,111富利镇,112楠木镇,113长坪镇,114东坝镇,115河坝镇,116定水镇,117大王镇,118黄金镇,119流马镇,120建兴镇,121三官镇,122伏虎镇,123双佛镇,124花罐镇,125大桥镇,126大河镇,127万年镇,128升钟镇,129升水镇,130大坪镇,131神坝镇,132八尔湖镇,133石龙镇,134西水镇,136桐坪镇,211五灵乡,230小元乡,234宏观乡,239双峰乡,244太霞乡\n511322:001绥安街道,002朗池街道,003城南街道,101渌井镇,102东升镇,103骆市镇,104黄渡镇,105小桥镇,106灵鹫镇,107老林镇,108木垭镇,109消水镇,110双流镇,111绿水镇,113蓼叶镇,114新店镇,115回龙镇,116星火镇,117西桥镇,120望龙湖镇,121青山镇,208木顶乡,212明德乡,215太蓬乡,216柏林乡,220悦中乡,223大庙乡,225安化乡,229清水乡\n511323:003相如街道,004周口街道,101锦屏镇,102巨龙镇,103正源镇,107河舒镇,108利溪镇,109龙蚕镇,110杨家镇,112福德镇,113银汉镇,114兴旺镇,116金溪镇,117罗家镇,118徐家镇,119睦坝镇,208平头乡,209鲜店乡,217新园乡,222石孔乡,232金甲乡\n511324:001度门街道,100金城镇,101新政镇,102马鞍镇,103永乐镇,104日兴镇,105土门镇,106复兴镇,107观紫镇,108先锋镇,109三蛟镇,110回春镇,111柳垭镇,112义路镇,113立山镇,114三河镇,115瓦子镇,116大寅镇,117二道镇,118赛金镇,119丁字桥镇,120大仪镇,121张公镇,122五福镇,124杨桥镇,125保平镇,126文星镇,127双胜镇,129永光镇,130思德镇,202铜鼓乡,207凤仪乡,210福临乡,212来仪乡,226板桥乡,230芭蕉乡,241柴井乡\n511325:001南台街道,002晋城街道,101太平镇,102大全镇,103仙林镇,104古楼镇,105义兴镇,106关文镇,107凤鸣镇,108青狮镇,109槐树镇,110鸣龙镇,111双凤镇,112高院镇,113仁和镇,114多扶镇,115莲池镇,116常林镇,203占山乡,220罐垭乡,226祥龙乡,227车龙乡,229东太乡\n511381:001保宁街道,002七里街道,003沙溪街道,004江南街道,005河溪街道,103彭城镇,104玉台镇,105柏垭镇,106飞凤镇,107思依镇,108文成镇,109二龙镇,110石滩镇,111老观镇,112龙泉镇,113千佛镇,114望垭镇,116妙高镇,117洪山镇,120水观镇,121金垭镇,124五马镇,125木兰镇,126天宫镇,207鹤峰乡,212桥楼乡,214峰占乡,219博树回族乡\n511402:001通惠街道,002大石桥街道,003苏祠街道,102太和镇,104尚义镇,105多悦镇,106秦家镇,110修文镇,112松江镇,113崇礼镇,114富牛镇,115永寿镇,118万胜镇,119思蒙镇,120三苏镇,121复兴镇\n511403:001凤鸣街道,003青龙街道,004观音街道,006谢家街道,007江口街道,103公义镇,107黄丰镇,110锦江镇\n511421:001文林街道,002普宁街道,003怀仁街道,004视高街道,101大化镇,102文宫镇,103高家镇,104富加镇,105汪洋镇,106钟祥镇,107始建镇,108彰加镇,109慈航镇,110龙正镇,111北斗镇,112禾加镇,114禄加镇,115宝飞镇,116龙马镇,117方家镇,120满井镇,121黑龙滩镇,125宝马镇,126珠嘉镇,128曹家镇,142谢安镇,143新店镇,144藕塘镇,145板桥镇,146贵平镇,202青岗乡,206虞丞乡\n511423:100洪川镇,101止戈镇,103余坪镇,105槽渔滩镇,106中保镇,107东岳镇,109柳江镇,110高庙镇,111瓦屋山镇,112七里坪镇,113将军镇,114中山镇\n511424:101杨场镇,102仁美镇,104张场镇,105齐乐镇,204顺龙乡\n511425:001青竹街道,101瑞峰镇,102汉阳镇,104西龙镇,108高台镇,202白果乡,208罗波乡\n511502:006西郊街道,007安阜街道,008白沙湾街道,009象鼻街道,011沙坪街道,013双城街道,014合江门街道,015大观楼街道,101李庄镇,102菜坝镇,104金坪镇,108牟坪镇,109李端镇,110宗场镇,112宋家镇,113思坡镇,118白花镇,119永兴镇,120双谊镇,121金秋湖镇\n511503:001南溪街道,002罗龙街道,003仙源街道,004裴石街道,102刘家镇,103江南镇,104大观镇,105汪家镇,106黄沙镇,107仙临镇,108长兴镇\n511504:001南岸街道,002赵场街道,003柏溪街道,102观音镇,103横江镇,104柳嘉镇,105泥溪镇,106蕨溪镇,107商州镇,108高场镇,109安边镇,110双龙镇,112合什镇,118南广镇,119樟海镇,201龙池乡,202凤仪乡\n511523:100江安镇,101红桥镇,104怡乐镇,105留耕镇,108五矿镇,109迎安镇,110夕佳山镇,113铁清镇,114四面山镇,115大井镇,116阳春镇,117下长镇,118大妙镇,119仁和镇\n511524:100长宁镇,101梅硐镇,102双河镇,103硐底镇,104花滩镇,105竹海镇,106老翁镇,107古河镇,110龙头镇,112井江镇,113铜鼓镇,119梅白镇,120铜锣镇\n511525:100文江镇,101庆符镇,102沙河镇,103嘉乐镇,105罗场镇,106蕉村镇,107可久镇,108来复镇,109月江镇,110胜天镇,111复兴镇,115落润镇,116庆岭镇\n511526:100珙泉镇,101巡场镇,102孝儿镇,103底洞镇,104上罗镇,105洛表镇,106洛亥镇,107王家镇,109沐滩镇,110曹营镇,205玉和苗族乡,209罗渡苗族乡,212观斗苗族乡\n511527:100筠连镇,101腾达镇,102巡司镇,104沐爱镇,106大雪山镇,107镇舟镇,108蒿坝镇,205乐义乡,208团林苗族乡,209联合苗族乡,210高坪苗族乡,211丰乐乡\n511528:100古宋镇,101僰王山镇,103共乐镇,105莲花镇,107九丝城镇,108石海镇,110周家镇,111五星镇,203大坝苗族乡,205大河苗族乡,206麒麟苗族乡,207仙峰苗族乡\n511529:100锦屏镇,101新市镇,102中都镇,103龙华镇,104大乘镇,107新安镇,108书楼镇,109屏山镇,208夏溪乡,210屏边彝族乡,211清平彝族乡\n511602:001浓洄街道,002北辰街道,004广福街道,005万盛街道,006中桥街道,007枣山街道,101官盛镇,102协兴镇,103浓溪镇,104悦来镇,105兴平镇,106井河镇,107花桥镇,108龙台镇,109肖溪镇,110恒升镇,111石笋镇,112白市镇,113大安镇,121穿石镇,122大龙镇,123东岳镇,207龙安乡,208彭家乡,216白马乡\n511603:001奎阁街道,002大佛寺街道,003龙塘街道,004新桥街道,101代市镇,102观塘镇,103护安镇,104广兴镇,105观阁镇,106桂兴镇,107虎城镇,108龙滩镇\n511621:001九龙街道,002朝阳街道,101花园镇,102坪滩镇,103龙孔镇,104镇裕镇,105白庙镇,106酉溪镇,107同兴镇,108兴隆镇,109秦溪镇,110顾县镇,111苟角镇,112天平镇,113石垭镇,114乔家镇,115罗渡镇,116裕民镇,117中和镇,118新场镇,119普安镇,121临溪镇,122西板镇,123齐福镇,124伏龙镇,212黄龙乡,216鱼峰乡\n511622:100沿口镇,101中心镇,102烈面镇,103飞龙镇,104乐善镇,105万善镇,106龙女镇,107三溪镇,108赛马镇,109胜利镇,110金牛镇,111清平镇,112街子镇,113万隆镇,114礼安镇,115华封镇,116宝箴塞镇,117石盘镇,118鸣钟镇,201真静乡,202猛山乡,203双星乡,208鼓匠乡\n511623:100鼎屏镇,101城北镇,102城南镇,103柑子镇,105观音桥镇,106牟家镇,107合流镇,108坛同镇,109高滩镇,110九龙镇,111御临镇,112袁市镇,113丰禾镇,114八耳镇,115石永镇,116兴仁镇,117王家镇,118石滓镇,119三古镇,120两河镇,121太和镇,122椿木镇,123梁板镇,124复盛镇,125黎家镇\n511681:001双河街道,002华龙街道,003古桥街道,101天池镇,102禄市镇,103永兴镇,104明月镇,105阳和镇,106高兴镇,108溪口镇,109庆华镇,200红岩乡\n511702:001东城街道,002西城街道,003朝阳街道,004凤西街道,005凤北街道,102罗江镇,103蒲家镇,104复兴镇,105双龙镇,107碑庙镇,108江陵镇,109东岳镇,110磐石镇,111北山镇,112金石镇,113梓桐镇,114青宁镇,205安云乡\n511703:001三里坪街道,002翠屏街道,003石板街道,004斌郎街道,005明月江街道,006杨柳街道,100亭子镇,101麻柳镇,103大树镇,104南岳镇,105景市镇,106赵家镇,107河市镇,109渡市镇,110管村镇,111石梯镇,112石桥镇,113堡子镇,114福善镇,115万家镇,116百节镇,117金垭镇,119双庙镇,120桥湾镇,121赵固镇,123平滩镇,125大堰镇,127罐子镇,203安仁乡,215幺塘乡,217龙会乡,234虎让乡,235米城乡\n511722:001东乡街道,002蒲江街道,101君塘镇,102清溪镇,103普光镇,104天生镇,105柏树镇,106芭蕉镇,107南坝镇,108五宝镇,109峰城镇,110土黄镇,111华景镇,112樊哙镇,113新华镇,114黄金镇,115胡家镇,116毛坝镇,118大成镇,120下八镇,122塔河镇,123茶河镇,124厂溪镇,126马渡关镇,127红峰镇,129白马镇,130桃花镇,131庙安镇,132上峡镇,133南坪镇,204老君乡,205黄石乡,222三墩土家族乡,223漆树土家族乡,224龙泉土家族乡,225渡口土家族乡,226石铁乡\n511723:001淙城街道,100新宁镇,101普安镇,102回龙镇,104永兴镇,105讲治镇,106甘棠镇,107任市镇,108广福镇,109长岭镇,110八庙镇,112灵岩镇,207梅家乡\n511724:001竹阳街道,002东柳街道,003白塔街道,101乌木镇,102团坝镇,103杨家镇,104清河镇,105柏林镇,106石河镇,108石桥铺镇,109观音镇,110周家镇,111石子镇,112文星镇,113妈妈镇,114高穴镇,115欧家镇,116庙坝镇,117清水镇,118月华镇,119高明镇,120童家镇,121天城镇,125四合镇,126永胜镇,128中华镇,204朝阳乡,218安吉乡,224八渡乡,228杨通乡,244川主乡\n511725:001渠江街道,002天星街道,003渠南街道,102临巴镇,103三汇镇,104涌兴镇,105有庆镇,106土溪镇,107文崇镇,108贵福镇,109岩峰镇,110静边镇,111清溪场镇,112宝城镇,113鲜渡镇,114琅琊镇,115李渡镇,116中滩镇,118三板镇,119丰乐镇,120李馥镇,123青龙镇,125卷硐镇,126望溪镇,128龙凤镇,129新市镇,131渠北镇,132定远镇,133合力镇,134万寿镇,135东安镇,227报恩乡,228安北乡,238大义乡,245巨光乡,255望江乡,263拱市乡\n511781:001古东关街道,100太平镇,101青花镇,102旧院镇,103罗文镇,104河口镇,105草坝镇,106竹峪镇,107大竹镇,108官渡镇,109黄钟镇,110白沙镇,111沙滩镇,112石塘镇,113八台镇,114石窝镇,115铁矿镇,116大沙镇,117魏家镇,118白果镇,119井溪镇,121长坝镇,122鹰背镇,123永宁镇,124固军镇,125黑宝山镇,208蜂桶乡,212曾家乡,218玉带乡,227紫溪乡,229庙子乡\n511802:001东城街道,002西城街道,003河北街道,004青江街道,005大兴街道,101草坝镇,107上里镇,109晏场镇,110多营镇,111碧峰峡镇,112望鱼镇,113周公山镇,114八步镇\n511803:001永兴街道,002蒙阳街道,101百丈镇,102车岭镇,104马岭镇,105新店镇,106蒙顶山镇,107黑竹镇,108红星镇,109中峰镇,112茅河镇,118前进镇,119万古镇\n511822:001严道街道,101花滩镇,102龙苍沟镇,103牛背山镇,104新添镇,105青龙镇,106荥河镇,107五宪镇,203安靖乡,205民建彝族乡,209泗坪乡,216宝峰彝族乡\n511823:100富林镇,101九襄镇,102乌斯河镇,103宜东镇,104富庄镇,105清溪镇,106大树镇,107皇木镇,108富泉镇,109唐家镇,110安乐镇,111前域镇,209富乡乡,220马烈乡,224河南乡,225晒经乡,227小堡藏族彝族乡,228片马彝族乡,229坭美彝族乡,230永利彝族乡,231顺河彝族乡\n511824:002新棉街道,101回隆镇,102美罗镇,106安顺场镇,202蟹螺藏族乡,203永和乡,207栗子坪彝族乡,209迎政乡,211丰乐乡,212新民藏族彝族乡,215草科藏族乡,216王岗坪彝族藏族乡\n511825:100城厢镇,101始阳镇,102思经镇,103喇叭河镇,104小河镇,105仁义镇,106新场镇,210乐英乡,216新华乡,219兴业乡\n511826:001芦阳街道,101飞仙关镇,102双石镇,103太平镇,104大川镇,105龙门镇,106思延镇,208宝盛乡\n511827:100穆坪镇,101灵关镇,102陇东镇,202硗碛藏族乡,205五龙乡,207大溪乡,208蜂桶寨乡\n511902:001东城街道,002西城街道,003回风街道,004宕梁街道,005玉堂街道,006江北街道,007兴文街道,008奇章街道,009时新街道,100大茅坪镇,101清江镇,103水宁寺镇,105曾口镇,106梁永镇,110鼎山镇,111大罗镇,118化成镇,121三江镇,122枣林镇,123平梁镇,125光辉镇,127凤溪镇,128天马山镇,203大和乡,205白庙乡\n511903:001登科街道,002文治街道,003司城街道,101玉山镇,102茶坝镇,104花丛镇,105柳林镇,106下八庙镇,107渔溪镇,111上八庙镇,112明阳镇,113兴隆镇,114群乐镇,115双胜镇,116关公镇,118尹家镇,119九镇,120雪山镇\n511921:001壁州街道,100诺江镇,101民胜镇,102火炬镇,103广纳镇,104铁佛镇,105麻石镇,106至诚镇,107洪口镇,108沙溪镇,109瓦室镇,110永安镇,111铁溪镇,112涪阳镇,113诺水河镇,114毛浴镇,115两河口镇,116泥溪镇,117板桥口镇,118新场镇,119龙凤场镇,120空山镇,121三溪镇,122春在镇,123杨柏镇,124唱歌镇,125陈河镇,126青峪镇,127兴隆镇,128烟溪镇,129长坪镇,214松溪乡,216胜利乡\n511922:001集州街道,101沙河镇,103长赤镇,104正直镇,105大河镇,106光雾山镇,108下两镇,109赶场镇,110杨坝镇,111关坝镇,112天池镇,113红光镇,114元潭镇,115八庙镇,116赤溪镇,117双流镇,118坪河镇,119仁和镇,120和平镇,121侯家镇,122桥亭镇,123高塔镇,125兴马镇,126关门镇,127石滩镇,128高桥镇,130贵民镇,131关路镇,132云顶镇,133公山镇,209团结乡,247神门乡\n511923:001同州街道,002金宝街道,003江口街道,101响滩镇,102西兴镇,103佛楼镇,104白衣镇,105涵水镇,106岳家镇,107兰草镇,108驷马镇,110元山镇,111云台镇,112邱家镇,113笔山镇,114镇龙镇,115得胜镇,118灵山镇,119望京镇,120土兴镇,122泥龙镇,123板庙镇,124龙岗镇,125青云镇,126大寨镇,127土垭镇,128澌岸镇,130粉壁镇,133三十二梁镇,134江家口镇,135岩口镇\n512002:001莲花街道,002三贤祠街道,003资溪街道,004狮子山街道,005宝莲街道,100雁江镇,101松涛镇,102宝台镇,103临江镇,104保和镇,105老君镇,106中和镇,107丹山镇,108小院镇,109堪嘉镇,110伍隍镇,111石岭镇,112东峰镇,113南津镇,116丰裕镇,117迎接镇,118祥符镇\n512021:001岳城街道,002石桥街道,100岳阳镇,101鸳大镇,103通贤镇,104龙台镇,105姚市镇,106林凤镇,107毛家镇,108永清镇,109永顺镇,110石羊镇,111两板桥镇,112护龙镇,113李家镇,114元坝镇,115兴隆镇,116天林镇,117镇子镇,118文化镇,119周礼镇,120驯龙镇,121华严镇,122长河源镇,123护建镇,124忠义镇,125卧佛镇,126南薰镇,127思贤镇,129协和镇,130清流镇,131朝阳镇,132乾龙镇,133大平镇,205来凤乡,206天马乡,212云峰乡,213岳新乡,215东胜乡,218高升乡,219横庙乡,221白塔寺乡,222双龙街乡,227合义乡,240千佛乡,241拱桥乡\n512022:001天池街道,002南塔街道,101石佛镇,102回澜镇,103石湍镇,104童家镇,105宝林镇,106大佛镇,107良安镇,108金顺镇,109中和场镇,110劳动镇,111中天镇,112佛星镇,113蟠龙镇,114东山镇,115通旅镇,116高寺镇,117龙门镇,118盛池镇,204双河场乡\n513201:100马尔康镇,102松岗镇,103沙尔宗镇,200梭磨乡,201白湾乡,202党坝乡,203木尔宗乡,204脚木足乡,206龙尔甲乡,207大藏乡,208康山乡,209草登乡,210日部乡\n513221:100威州镇,101绵虒镇,102映秀镇,103卧龙镇,104漩口镇,105水磨镇,106三江镇,107耿达镇,111灞州镇\n513222:100杂谷脑镇,101米亚罗镇,102古尔沟镇,103薛城镇,104桃坪镇,105朴头镇,202甘堡乡,203蒲溪乡,204上孟乡,205下孟乡,207通化乡\n513223:100凤仪镇,101南新镇,102叠溪镇,105富顺镇,107土门镇,109洼底镇,110沙坝镇,111渭门镇,112黑虎镇,113沟口镇,114赤不苏镇\n513224:100进安镇,101川主寺镇,102青云镇,103毛儿盖镇,104镇江关镇,105红土镇,106小河镇,201十里回族乡,203安宏乡,207镇坪乡,208岷江乡,209大姓乡,210白羊乡,213小姓乡,214燕云乡,219黄龙乡,221下八寨乡\n513225:101漳扎镇,102双河镇,103南坪镇,104黑河镇,105勿角镇,201永和乡,203白河乡,205保华乡,209郭元乡,210草地乡,213玉瓦乡,214大录乡\n513226:101观音桥镇,102安宁镇,103勒乌镇,104马奈镇,200沙耳乡,201庆宁乡,202咯尔乡,205河东乡,206河西乡,207集沐乡,208撒瓦脚乡,209卡拉脚乡,210俄热乡,212二嘎里乡,213阿科里乡,215卡撒乡,216曾达乡,217独松乡,220毛日乡\n513227:100美兴镇,101四姑娘山镇,103两河口镇,104达维镇,105沃日镇,106宅垄镇,107八角镇,201崇德乡,202新桥乡,203美沃乡,204沙龙乡,208日尔乡,209结斯乡,211木坡乡,213抚边乡,216窝底乡,217汗牛乡,218潘安乡\n513228:100芦花镇,101卡龙镇,102色尔古镇,103沙石多镇,104知木林镇,105扎窝镇,106西尔镇,107木苏镇,204瓦钵梁子乡,206石碉楼乡,207龙坝乡,208洛多乡,210维古乡,213晴朗乡,214慈坝乡\n513230:101南木达镇,102中壤塘镇,103岗木达镇,200蒲西乡,201宗科乡,202石里乡,203吾伊乡,205上杜柯乡,206茸木达乡,208尕多乡,210上壤塘乡\n513231:100阿坝镇,101贾洛镇,102麦尔玛镇,103河支镇,104各莫镇,105安羌镇,201麦昆乡,203龙藏乡,204求吉玛乡,208四洼乡,209安斗乡,210柯河乡,211垮沙乡,213查理乡,214茸安乡\n513232:100达扎寺镇,102唐克镇,103红星镇,104辖曼镇,105巴西镇,106阿西镇,107铁布镇,205麦溪乡,206嫩哇乡,207降扎乡,208占哇乡,214求吉乡,215包座乡\n513233:100邛溪镇,101刷经寺镇,102瓦切镇,103安曲镇,104色地镇,105龙日镇,202江茸乡,204阿木乡,206麦洼乡,208查尔玛乡\n513301:001榆林街道,002炉城街道,101姑咱镇,102新都桥镇,103金汤镇,104沙德镇,105塔公镇,106甲根坝镇,107贡嘎山镇,108鱼通镇,200雅拉乡,204麦崩乡,206捧塔乡,208普沙绒乡,209吉居乡,211呷巴乡,214孔玉乡\n513322:100泸桥镇,101冷碛镇,102兴隆镇,103磨西镇,104得妥镇,105烹坝镇,106燕子沟镇,107德威镇,200岚安乡\n513323:100章谷镇,101巴底镇,102革什扎镇,103东谷镇,104墨尔多山镇,105甲居镇,106格宗镇,107半扇门镇,108丹东镇,201巴旺乡,209梭坡乡,213太平桥乡\n513324:100呷尔镇,101烟袋镇,102三垭镇,103雪洼龙镇,104湾坝镇,105汤古镇,106乌拉溪镇,107魁多镇,108乃渠镇,202三岩龙乡,203上团乡,204八窝龙乡,209子耳彝族乡,212小金彝族乡,213朵洛彝族乡,216洪坝乡\n513325:100河口镇,101呷拉镇,102西俄洛镇,103红龙镇,104波斯河镇,105麻郎措镇,201八角楼乡,202普巴绒乡,203祝桑乡,204米龙乡,205八衣绒乡,208牙衣河乡,211德差乡,213柯拉乡,214瓦多乡,215木绒乡\n513326:100鲜水镇,101八美镇,102亚卓镇,104玉科镇,105仲尼镇,106泰宁镇,107瓦日镇,201麻孜乡,202孔色乡,203葛卡乡,207扎拖乡,208下拖乡,210木茹乡,211甲斯孔乡,213七美乡,214银恩乡,216龙灯乡,218色卡乡,219沙冲乡\n513327:100新都镇,101朱倭镇,103上罗科马镇,104虾拉沱镇,200泥巴乡,201雅德乡,202洛秋乡,205仁达乡,207旦都乡,208充古乡,209更知乡,210卡娘乡,211宗塔乡,212宗麦乡,214下罗科马乡\n513328:100甘孜镇,101查龙镇,102来马镇,200呷拉乡,201色西底乡,202南多乡,203生康乡,204贡隆乡,205扎科乡,207昔色乡,208卡攻乡,209仁果乡,210拖坝乡,212庭卡乡,213下雄乡,214四通达乡,215夺多乡,216泥柯乡,217茶扎乡,218大德乡,219卡龙乡\n513329:100如龙镇,101拉日马镇,102大盖镇,103色威镇,104通宵镇,105尤拉西镇,200沙堆乡,203绕鲁乡,207博美乡,209子拖西乡,210和平乡,211洛古乡,212雄龙西乡,213麻日乡,215友谊乡,217银多乡\n513330:100更庆镇,101马尼干戈镇,102竹庆镇,103阿须镇,105错阿镇,106龚垭镇,107温拖镇,108打滚镇,109麦宿镇,110中扎科镇,202岳巴乡,203八帮乡,205白垭乡,206汪布顶乡,207柯洛洞乡,208卡松渡乡,209俄南乡,211俄支乡,213玉隆乡,216上然姑乡,219年古乡,220浪多乡,223亚丁乡\n513331:100建设镇,101阿察镇,102河坡镇,103盖玉镇,201绒盖乡,202章都乡,203麻绒乡,205热加乡,206登龙乡,207赠科乡,210辽西乡,211纳塔乡,212麻邛乡,214沙马乡,215安孜乡,216金沙乡\n513332:100尼呷镇,101洛须镇,102色须镇,103虾扎镇,104温波镇,105蒙宜镇,106阿日扎镇,200真达乡,201奔达乡,202正科乡,204德荣马乡,206长沙贡马乡,207呷衣乡,208格孟乡,210新荣乡,211宜牛乡,213起坞乡,215长须贡马乡,216长沙干马乡,217长须干马乡,219瓦须乡\n513333:100色柯镇,101翁达镇,102洛若镇,103泥朵镇,104甲学镇,201克戈乡,202然充乡,203康勒乡,204大章乡,205大则乡,206亚龙乡,207塔子乡,208年龙乡,210霍西乡,211旭日乡,212杨各乡\n513334:100高城镇,101甲洼镇,102觉吾镇,103拉波镇,104君坝镇,105格聂镇,106木拉镇,201哈依乡,203莫坝乡,204亚火乡,205绒坝乡,206呷洼乡,207奔戈乡,208村戈乡,209禾尼乡,210曲登乡,213上木拉乡,216濯桑乡,218藏坝乡,219格木乡,221麦洼乡,222德巫乡\n513335:100夏邛镇,101中咱镇,102措拉镇,103甲英镇,104地巫镇,200拉哇乡,202竹巴龙乡,204苏哇龙乡,205昌波乡,208亚日贡乡,209波密乡,210莫多乡,211松多乡,212波戈溪乡,215茶洛乡,216列衣乡,217德达乡\n513336:100香巴拉镇,101青德镇,103热打镇,201沙贡乡,202水洼乡,205然乌乡,206洞松乡,208定波乡,209正斗乡,210白依乡\n513337:100金珠镇,101香格里拉镇,102桑堆镇,103吉呷镇,104噶通镇,201省母乡,204巨龙乡,205邓坡乡,206木拉乡,207赤土乡,209蒙自乡,210各卡乡,212俄牙同乡\n513338:101瓦卡镇,102白松镇,103日雨镇,104太阳谷镇,201徐龙乡,204奔都乡,205八日乡,206古学乡,208贡波乡,210茨巫乡\n513401:001西城街道,002东城街道,003北城街道,004长安街道,005新村街道,007海南街道,008马道街道,101礼州镇,102安宁镇,103川兴镇,104黄联关镇,105佑君镇,106太和镇,107安哈镇,108阿七镇,109樟木箐镇,110琅环镇,111巴汝镇,203四合乡,211开元乡,212大兴乡,215经久乡,219裕隆回族乡,220高草回族乡,228马鞍山乡\n513402:001城北街道,002城南街道,003古城街道,101鹿厂镇,102黎溪镇,103通安镇,104太平镇,105益门镇,106绿水镇,107云甸镇,108新发镇,109关河镇,110彰冠镇,111木古镇,112六华镇,113小黑箐镇,201内东乡,202树堡乡,203新安傣族乡,204槽元乡\n513422:100乔瓦镇,101瓦厂镇,102茶布朗镇,103雅砻江镇,104水洛镇,105列瓦镇,201博科乡,202宁朗乡,203依吉乡,204俄亚纳西族乡,206牦牛坪乡,207屋脚蒙古族乡,208项脚蒙古族乡,209李子坪乡,213西秋乡,214克尔乡,215白碉苗族乡,216三桷垭乡,217倮波乡,218卡拉乡,219后所乡,220沙湾乡,222固增苗族乡,223麦日乡,224东朗乡,225唐央乡,226博窝乡\n513423:001盐井街道,101卫城镇,102梅雨镇,103白乌镇,104树河镇,105黄草镇,106平川镇,107泸沽湖镇,108官地镇,109梅子坪镇,110润盐镇,111长柏镇,112甲米镇,113棉桠镇,114盐塘镇,115金河镇,116龙塘镇,117兴隆镇,206藤桥乡,207田湾乡,214右所乡,221沃底乡,222大坡蒙古族乡,223洼里乡\n513424:001德州街道,002昌州街道,101永郎镇,102乐跃镇,103麻栗镇,104茨达镇,109巴洞镇,113铁炉镇,114黑龙潭镇,115热河镇,217南山傈僳族乡,218金沙傈僳族乡\n513426:001鱼城街道,002金江街道,101铅锌镇,102乌东德镇,103姜州镇,104堵格镇,105淌塘镇,106铁柳镇,107嘎吉镇,108松坪镇,109新街镇,110满银沟镇,111大崇镇,112鲁吉镇,113鲹鱼河镇,235溜姑乡,246野租乡,251老君滩乡,252江西街乡\n513427:101松新镇,102竹寿镇,103华弹镇,104白鹤滩镇,106西瑶镇,108大同镇,109骑骡沟镇,110跑马镇,111幸福镇,112石梨镇,113六铁镇,116宁远镇,117俱乐镇\n513428:100普基镇,101荞窝镇,102螺髻山镇,103五道箐镇,104花山镇,105日都迪萨镇,106西洛镇,107夹铁镇,203黎安乡,206大坪乡,213特兹乡,218瓦洛乡,227大槽乡\n513429:100特木里镇,101龙潭镇,102拖觉镇,103九都镇,104乐安镇,105俄里坪镇,106地洛镇,107牛角湾镇,206补尔乡,209拉果乡,224委只洛乡,226基只乡\n513430:100天地坝镇,101派来镇,102芦稿镇,103对坪镇,104南瓦镇,105百草坡镇,106洛觉镇,107德溪镇,108丙底镇,201热水河乡,206甲依乡,210基觉乡,211小银木乡,214青松乡,217山江乡\n513431:100新城镇,101城北镇,102竹核镇,103谷曲镇,104比尔镇,105解放沟镇,106三岔河镇,107四开镇,108地莫镇,109古里镇,110俄尔镇,205美甘乡,210博洛乡,227特布洛乡,228庆恒乡,231补约乡,234金曲乡,238则普乡,244日哈乡,245哈甘乡\n513432:100光明镇,101冕山镇,102红莫镇,103两河口镇,104米市镇,105洛哈镇,106尼波镇,202贺波洛乡,203鲁基乡,204李子乡,205北山乡,208且拖乡,210沙马拉达乡\n513433:001高阳街道,101漫水湾镇,102大桥镇,103复兴镇,104泸沽镇,107石龙镇,108彝海镇,109河边镇,110锦屏镇,112里庄镇,113惠安镇,114宏模镇,115泽远镇,116若水镇,117棉沙镇,118磨房沟镇,226和爱藏族乡,230新兴乡,231健美乡\n513434:100越城镇,101中所镇,102新民镇,103乃托镇,104普雄镇,105大瑞镇,106竹阿觉镇,107书古镇,108依洛地坝镇,109南箐镇,110贡莫镇,111梅花镇,112尔觉镇,113拉普镇,114马拖镇,115大花镇,116板桥镇,211保安藏族乡,235拉吉乡,236申果庄乡\n513435:100新市坝镇,101田坝镇,102海棠镇,103吉米镇,104斯觉镇,105普昌镇,106玉田镇,107苏雄镇,108乌史大桥镇,202新茶乡,211团结乡,212嘎日乡,219沙岱乡\n513436:100巴普镇,101洪溪镇,102新桥镇,103牛牛坝镇,104拉马镇,105候播乃拖镇,106候古莫镇,200觉洛乡,201井叶特西乡,202合姑洛乡,208典补乡,217九口乡,218洛俄依甘乡,221柳洪乡,225峨曲古乡,229龙门乡,231洒库乡,235瓦候乡\n513437:100锦城镇,101西宁镇,102汶水镇,103黄琅镇,104金沙镇,105永盛镇,106渡口镇,107宝山镇,108马颈子镇,109瓦岗镇,110上田坝镇,203箐口乡,214柑子乡,217桂花乡,220山棱岗乡,222谷堆乡,224拉咪乡,227千万贯乡,233莫红乡,237巴姑乡,241卡哈洛乡\n520102:001五里冲街道,002小车河街道,003新华路街道,004西湖路街道,005中华南路街道,006河滨街道,007遵义路街道,008兴关路街道,009沙冲路街道,010太慈桥街道,011湘雅街道,012油榨街道,013中曹司街道,014二戈街道,015龙洞堡街道,016水口寺街道,017望城街道,018花果园街道,019兰花都街道,200后巢乡,201云关乡,202永乐乡,203小碧布依族苗族乡\n520103:001文昌阁街道,002毓秀路街道,003八鸽岩街道,004市西河街道,005普陀路街道,006大营路街道,007黔灵东路街道,008威清门街道,009头桥街道,010三桥路街道,011盐务街街道,012金关街道,013马王街道,014茶园路街道,015杨惠街道,016水东路街道,017渔安街道,100黔灵镇\n520111:001贵筑街道,002阳光街道,003清溪街道,004溪北街道,005黄河路街道,006平桥街道,007小孟街道,008金筑街道,009党武街道,101青岩镇,102石板镇,104麦坪镇,105燕楼镇,201孟关苗族布依族乡,204湖潮苗族布依族乡,205久安乡,207高坡苗族乡,208黔陶布依族苗族乡,209马铃布依族苗族乡\n520112:001龙广路街道,002新创路街道,003观溪路街道,004新光路街道,005高新路街道,101东风镇,102水田镇,103羊昌镇,104新场镇,105下坝镇,106百宜镇,203新堡布依族乡,206偏坡布依族乡\n520113:001泉湖街道,010大山洞街道,013云城街道,014龚家寨街道,015都拉营街道,101麦架镇,102沙文镇,103艳山红镇,202都拉布依族乡,204牛场布依族乡\n520115:001宾阳街道,002云潭街道,003观山街道,004金华园街道,005金阳街道,006世纪城街道,007长岭街道,100金华镇,101朱昌镇,102百花湖镇\n520121:001硒城街道,002云开街道,003紫兴街道,101双流镇,102金中镇,103冯三镇,104楠木渡镇,105龙岗镇,106花梨镇,107永温镇,200南龙乡,202宅吉乡,204龙水乡,205米坪乡,206禾丰布依族苗族乡,207南江布依族苗族乡,208高寨苗族布依族乡,209毛云乡\n520122:001永阳街道,100永靖镇,101温泉镇,102九庄镇,103小寨坝镇,104养龙司镇,105石硐镇,106西山镇,107鹿窝镇,108流长镇,200青山苗族乡\n520123:001龙场街道,002阳明洞街道,003景阳街道,004扎佐街道,005久长街道,103六广镇,104六桶镇,105洒坪镇,106六屯镇,107谷堡镇,108小箐镇,204大石布依族乡\n520181:002滨湖街道,003巢凤街道,004青龙山街道,100红枫湖镇,101站街镇,102卫城镇,103新店镇,104犁倭镇,105暗流镇,201麦格苗族布依族乡,203王庄布依族苗族乡,204流长苗族乡\n520201:001黄土坡街道,002荷城街道,003凤凰街道,004德坞街道,005荷泉街道,006红岩街道,007杨柳街道,008月照街道,009双戛街道,101大河镇,102汪家寨镇,103大湾镇,104木果镇,105保华镇,201青林苗族彝族乡,202金盆苗族彝族乡,203南开苗族彝族乡\n520203:001九龙街道,002银壶街道,003塔山街道,102岩脚镇,103木岗镇,104大用镇,105关寨镇,106牂牁镇,107新华镇,108龙河镇,109新窑镇,110郎岱镇,203梭戛苗族彝族回族乡,204牛场苗族彝族乡,205新场乡,208中寨苗族彝族布依族乡,213落别布依族彝族乡,214月亮河彝族布依族苗族乡\n520204:001尖山街道,002双水街道,003老鹰山街道,004董地街道,005海坪街道,006新桥街道,007以朵街道,008石龙街道,009红桥街道,100蟠龙镇,101发耳镇,102都格镇,103鸡场镇,104勺米镇,105化乐镇,106比德镇,107阿戛镇,108玉舍镇,109陡箐镇,110米箩镇,200坪寨彝族乡,201龙场苗族白族彝族乡,202营盘苗族彝族白族乡,203顺场苗族彝族布依族乡,204花戛苗族布依族彝族乡,205杨梅彝族苗族回族乡,206新街彝族苗族布依族乡,207野钟苗族彝族布依族乡,208果布戛彝族苗族布依族乡,209猴场苗族布依族乡\n520281:001亦资街道,002翰林街道,003两河街道,004刘官街道,005胜境街道,006红果街道,111响水镇,118民主镇,121新民镇,123柏果镇,124盘关镇,125石桥镇,126竹海镇,127保田镇,128英武镇,129大山镇,130鸡场坪镇,131双凤镇,132丹霞镇,133乌蒙镇,201坪地彝族乡,206羊场布依族白族苗族乡,207旧营白族彝族苗族乡,208保基苗族彝族乡,209淤泥彝族乡,210普古彝族苗族乡,214普田回族乡\n520302:001舟水桥街道,002老城街道,003万里路街道,005延安路街道,006中山路街道,007迎红街道,008中华路街道,009长征街道,010南关街道,011忠庄街道,012北京路街道,013新蒲街道,014新中街道,015礼仪街道,103巷口镇,105海龙镇,107深溪镇,108金鼎山镇,109新舟镇,110永乐镇,111喇叭镇,112虾子镇,113三渡镇\n520303:001上海路街道,002洗马路街道,003大连路街道,005董公寺街道,006高坪街道,007高桥街道,102团泽镇,104板桥镇,105泗渡镇,106沙湾镇,107松林镇,108毛石镇,109山盆镇,110芝麻镇\n520304:001南白街道,002播南街道,003影山湖街道,004桂花桥街道,005龙坑街道,102三岔镇,103苟江镇,104三合镇,105乌江镇,106龙坪镇,107团溪镇,108铁厂镇,109西坪镇,110尚嵇镇,111茅栗镇,112新民镇,113鸭溪镇,114石板镇,115乐山镇,116枫香镇,117泮水镇,118马蹄镇,200平正仡佬族乡,201洪关苗族乡\n520322:001娄山关街道,002海校街道,101楚米镇,102新站镇,103松坎镇,104高桥镇,105水坝塘镇,106官仓镇,107花秋镇,108羊磴镇,109九坝镇,110大河镇,111夜郎镇,112木瓜镇,113坡渡镇,114燎原镇,115狮溪镇,116茅石镇,117尧龙山镇,118风水镇,119容光镇,120芭蕉镇,203小水乡,205黄莲乡,207马鬃苗族乡\n520323:001洋川街道,101郑场镇,102旺草镇,103蒲场镇,104风华镇,105茅垭镇,106枧坝镇,107宽阔镇,108黄杨镇,109青杠塘镇,110太白镇,111温泉镇,112坪乐镇,200大路槽乡,201小关乡\n520324:001凤仪街道,002瑞濠街道,101瑞溪镇,102和溪镇,103安场镇,104土坪镇,105流渡镇,106格林镇,107新州镇,108庙塘镇,109小雅镇,110中观镇,111班竹镇,112芙蓉江镇,113碧峰镇,114乐俭镇,115杨兴镇,116桴焉镇,202谢坝仡佬族苗族乡,203市坪苗族仡佬族乡\n520325:001尹珍街道,100玉溪镇,101三江镇,102隆兴镇,103旧城镇,104忠信镇,105洛龙镇,106阳溪镇,107三桥镇,108大磏镇,109平模镇,110河口镇,200上坝土家族乡,201棕坪乡,202桃源乡\n520326:001都濡街道,002丹砂街道,003大坪街道,101丰乐镇,102黄都镇,103涪洋镇,104镇南镇,105砚山镇,106浞水镇,107茅天镇,108柏村镇,110蕉坝镇,111分水镇,112泥高镇,203红丝乡,204石朝乡\n520327:001龙泉街道,002何坝街道,003凤岭街道,004花坪街道,101进化镇,102琊川镇,103蜂岩镇,104永和镇,106绥阳镇,107土溪镇,108永安镇,109天桥镇,111新建镇,112王寨镇\n520328:004湄江街道,005黄家坝街道,006鱼泉街道,101永兴镇,102复兴镇,103马山镇,106高台镇,107茅坪镇,108兴隆镇,109新南镇,110石莲镇,111抄乐镇,112洗马镇,113西河镇,114天城镇\n520329:001子营街道,102龙溪镇,103构皮滩镇,104大乌江镇,105敖溪镇,106龙家镇,107松烟镇,108关兴镇,109白泥镇,200花山苗族乡\n520330:001东皇街道,002杉王街道,003九龙街道,004马临街道,101土城镇,102同民镇,103醒民镇,104隆兴镇,105习酒镇,106回龙镇,107桑木镇,108永安镇,109良村镇,110温水镇,111仙源镇,112官店镇,113寨坝镇,114民化镇,115二郎镇,116二里镇,117三岔河镇,118大坡镇,120桃林镇,122程寨镇,205双龙乡,207坭坝乡\n520381:001市中街道,002文华街道,003金华街道,100天台镇,101复兴镇,102大同镇,103旺隆镇,104葫市镇,105元厚镇,106官渡镇,107长期镇,108长沙镇,109丙安镇,110两河口镇,202宝源乡,203石堡乡,204白云乡\n520382:001中枢街道,002盐津街道,003苍龙街道,004坛厂街道,005鲁班街道,103长岗镇,105五马镇,106茅坝镇,107九仓镇,108喜头镇,109大坝镇,110三合镇,111合马镇,113火石镇,114学孔镇,115龙井镇,116美酒河镇,117高大坪镇,118茅台镇,201后山苗族布依族乡\n520402:001南街街道,002东街街道,003西街街道,004北街街道,005东关街道,006华西街道,007西航街道,010新安街道,100宋旗镇,101幺铺镇,102宁谷镇,103龙宫镇,104双堡镇,105大西桥镇,106七眼桥镇,107蔡官镇,108轿子山镇,109旧州镇,200新场布依族苗族乡,201岩腊苗族布依族乡,202鸡场布依族苗族乡,203杨武布依族苗族乡,204东屯乡,205黄腊布依族苗族乡,206刘官乡\n520403:001鼓楼街道,002安平街道,100白云镇,101天龙镇,102夏云镇,103乐平镇,104齐伯镇,105高峰镇,106马场镇,200十字回族苗族乡,201羊昌布依族苗族乡\n520422:001定南街道,002黄桶街道,003穿洞街道,004玉秀街道,101马官镇,102化处镇,103马场镇,104白岩镇,105坪上镇,106鸡场坡镇,203补郎苗族乡,204猴场苗族仡佬族乡,205猫洞苗族仡佬族乡\n520423:001白马湖街道,002环翠街道,003双龙山街道,004丁旗街道,005宁西街道,102黄果树镇,104马厂镇,107良田镇,108扁担山镇,109募役镇,110本寨镇,111江龙镇,112六马镇,204沙子乡,206革利乡,210简嘎乡\n520424:002顶云街道,003关索街道,004龙潭街道,005百合街道,102永宁镇,103白水镇,104坡贡镇,105上关镇,106岗乌镇,108沙营镇,109新铺镇,110断桥镇,111花江镇,204普利乡\n520425:001松山街道,002五峰街道,003云岭街道,101格凸河镇,102猴场镇,103猫营镇,104板当镇,105大营镇,106宗地镇,107坝羊镇,108火花镇,200白石岩乡,203四大寨乡\n520502:001市西街道,002市东街道,003三板桥街道,005大新桥街道,006观音桥街道,007洪山街道,008麻园街道,009碧海街道,010碧阳街道,011德溪街道,012青龙街道,013柏杨林街道,014甘河街道,100鸭池镇,101梨树镇,102岔河镇,103朱昌镇,104田坝镇,105长春堡镇,106撒拉溪镇,107杨家湾镇,108放珠镇,109青场镇,110水箐镇,111何官屯镇,112对坡镇,113大银镇,114林口镇,115生机镇,116清水铺镇,117亮岩镇,118燕子口镇,119八寨镇,120田坝桥镇,121海子街镇,122小坝镇,123层台镇,124小吉场镇,125普宜镇,126龙场营镇,200千溪彝族苗族白族乡,201阴底彝族苗族白族乡,202野角乡,203大河乡,204团结彝族苗族乡,205阿市苗族彝族乡,206大屯彝族乡,207田坎彝族乡\n520521:001慕俄格古城街道,002顺德街道,003红旗街道,004九驿街道,005归化街道,006鹏程街道,101双山镇,102猫场镇,103马场镇,104羊场镇,105黄泥塘镇,106六龙镇,107达溪镇,108瓢井镇,109长石镇,110对江镇,200东关乡,201竹园彝族苗族乡,202响水白族彝族仡佬族乡,203文阁乡,204绿塘乡,205鼎新彝族苗族乡,206牛场苗族彝族乡,208小屯乡,209理化苗族彝族乡,211凤山彝族蒙古族乡,212安乐彝族仡佬族乡,213核桃彝族白族乡,214八堡彝族苗族乡,215兴隆苗族乡,216果瓦乡,217大山苗族彝族乡,218雨冲乡,219黄泥彝族苗族满族乡,220大水彝族苗族布依族乡,221沙厂彝族乡,222普底彝族苗族白族乡,223百纳彝族乡,224三元彝族苗族白族乡,225星宿苗族彝族仡佬族乡\n520523:001鼓场街道,002岩孔街道,003西洛街道,004五龙街道,005民兴街道,101安底镇,102沙土镇,104禹谟镇,105岚头镇,106清池镇,107柳塘镇,108平坝镇,109源村镇,111木孔镇,112长坝镇,113茶园镇,114后山镇,115高坪镇,116化觉镇,202石场苗族彝族乡,203桂花乡,204太平彝族苗族乡,215安洛苗族彝族满族乡,216新化苗族彝族满族乡,217大田彝族苗族布依族乡,218马路彝族苗族乡\n520524:001金凤街道,002双堰街道,003文腾街道,004八步街道,005绮陌街道,006三甲街道,007惠民街道,101桂果镇,102牛场镇,103猫场镇,104化起镇,105龙场镇,107以那镇,108三塘镇,109阿弓镇,110珠藏镇,111马场镇,112少普镇,113熊家场镇,114白泥镇,115黑土镇,116板桥镇,117中寨镇,201自强苗族乡,202大平苗族彝族乡,203官寨苗族乡,204茶店布依族苗族彝族乡,205金龙苗族彝族布依族乡,206后寨苗族乡,207鸡场苗族彝族布依族乡,211实兴乡,213上坪寨乡,215纳雍乡\n520525:001雍熙街道,002文昌街道,003居仁街道,004宣慰街道,005利园街道,006珙桐街道,101鬃岭镇,102阳长镇,103维新镇,104龙场镇,105乐治镇,107百兴镇,108张家湾镇,109玉龙坝镇,110曙光镇,111水东镇,112沙包镇,113寨乐镇,114勺窝镇,201新房彝族苗族乡,202厍东关彝族苗族白族乡,203董地苗族彝族乡,205化作苗族彝族乡,210姑开苗族彝族乡,211羊场苗族彝族乡,212锅圈岩苗族彝族乡,213昆寨苗族彝族白族乡,214左鶂戛彝族苗族乡,215猪场苗族彝族乡\n520526:001五里岗街道,002六桥街道,003海边街道,004陕桥街道,005雄山街道,006开华街道,100草海镇,101么站镇,102金钟镇,103炉山镇,104龙场镇,105黑石头镇,106哲觉镇,107观风海镇,108牛棚镇,109迤那镇,110中水镇,111龙街镇,112雪山镇,113羊街镇,114小海镇,115盐仓镇,116东风镇,117二塘镇,118猴场镇,119秀水镇,120双龙镇,121麻乍镇,122玉龙镇,123兔街镇,124海拉镇,125岔河镇,126黑土河镇,127金斗镇,128哈喇河镇,129斗古镇,201新发布依族乡,210石门乡,211云贵乡,214板底乡,215大街乡\n520527:001双河街道,002白果街道,003汉阳街道,004金银山街道,005七家湾街道,102妈姑镇,103财神镇,104六曲河镇,105野马川镇,106德卓镇,107平山镇,108哲庄镇,109古基镇,110朱明镇,111罗州镇,200达依乡,201水塘堡彝族苗族乡,202兴发苗族彝族回族乡,203松林坡白族彝族苗族乡,204雉街彝族苗族乡,205珠市彝族乡,207双坪彝族苗族乡,208铁匠苗族乡,209辅处彝族苗族乡,210可乐彝族苗族乡,211河镇彝族苗族乡,213安乐溪乡,215结构彝族苗族乡,219古达苗族彝族乡,220威奢乡\n520581:001水西街道,002莲城街道,003文峰街道,004杜鹃街道,005锦绣街道,100金碧镇,101雨朵镇,102大关镇,103谷里镇,104素朴镇,105中坪镇,106重新镇,107林泉镇,108金兰镇,109锦星镇,110洪水镇,111甘棠镇,112钟山镇,113协和镇,114观音洞镇,200五里布依族苗族乡,201绿化白族彝族乡,202新仁苗族乡,203铁石苗族彝族乡,204太来彝族苗族乡,205永燊彝族苗族乡,206中建苗族彝族乡,207花溪彝族苗族乡,208定新彝族苗族乡,209金坡苗族彝族满族乡,210仁和彝族苗族乡,211红林彝族苗族乡\n520602:001锦江街道,002环北街道,003河西街道,005灯塔街道,006川硐街道,007铜兴街道,008正光街道,101坝黄镇,102云场坪镇,103漾头镇,200桐木坪侗族乡,201滑石侗族苗族土家族乡,202和平土家族侗族乡,203瓦屋侗族乡,204六龙山侗族土家族乡\n520603:001谢桥街道,002茶店街道,003仁山街道,004丹都街道,100万山镇,200高楼坪侗族乡,201黄道侗族乡,202敖寨侗族乡,203下溪侗族乡,205大坪侗族土家族苗族乡,206鱼塘侗族苗族乡\n520621:001双江街道,002凯德街道,101闵孝镇,102桃映镇,103民和镇,104怒溪镇,105太平镇,106坝盘镇,200德旺土家族苗族乡,201官和侗族土家族苗族乡\n520622:001平溪街道,002皂角坪街道,003麻音塘街道,004大龙街道,102朱家场镇,103田坪镇,104新店镇,201亚鱼乡\n520623:001汤山街道,002泉都街道,003中坝街道,004龙川街道,101本庄镇,102白沙镇,103龙塘镇,104花桥镇,105五德镇,106河坝镇,201国荣乡,202聚凤仡佬族侗族乡,203龙井侗族仡佬族乡,204大沙坝仡佬族侗族乡,205枫香侗族仡佬族乡,206青阳苗族仡佬族侗族乡,207石固仡佬族侗族乡,208坪地场仡佬族侗族乡,209甘溪仡佬族侗族乡,210坪山仡佬族侗族乡\n520624:001思唐街道,002关中坝街道,003双塘街道,101凉水井镇,102鹦鹉溪镇,103张家寨镇,104许家坝镇,105合朋溪镇,106塘头镇,107大坝场镇,108孙家坝镇,109邵家桥镇,110文家店镇,111瓮溪镇,112青杠坡镇,113长坝镇,114板桥镇,115大河坝镇,116香坝镇,117亭子坝镇,201思林土家族苗族乡,203胡家湾苗族土家族乡,204宽坪苗族土家族乡,206枫芸土家族苗族乡,210天桥土家族苗族乡,211兴隆土家族苗族乡,212杨家坳苗族土家族乡,213三道水土家族苗族乡\n520625:001峨岭街道,002龙津街道,003中兴街道,101板溪镇,102沙子坡镇,103天堂镇,105合水镇,106朗溪镇,107缠溪镇,108洋溪镇,109新寨镇,110杉树镇,111紫薇镇,112刀坝镇,113杨柳镇,114木黄镇,206罗场乡\n520626:001青龙街道,002玉水街道,003安化街道,101煎茶镇,102潮砥镇,103稳坪镇,104枫香溪镇,105复兴镇,106合兴镇,107高山镇,108泉口镇,109长堡镇,110共和镇,111平原镇,200堰塘土家族乡,203沙溪土家族乡,204钱家土家族乡,205龙泉土家族乡,209楠杆土家族乡,210桶井土家族乡,211荆角土家族乡,212长丰土家族乡\n520627:001和平街道,002团结街道,003沙子街道,004祐溪街道,102谯家镇,103夹石镇,104淇滩镇,105官舟镇,106土地坳镇,107思渠镇,108客田镇,109洪渡镇,110黑水镇,111甘溪镇,112中界镇,113泉坝镇,114中寨镇,115黄土镇,116新景镇,117板场镇,118塘坝镇,203晓景乡,211后坪乡\n520628:001大兴街道,002蓼皋街道,003世昌街道,004太平营街道,005九江街道,006松江街道,101盘石镇,102盘信镇,103大坪场镇,104普觉镇,105寨英镇,106孟溪镇,107乌罗镇,108甘龙镇,109长兴堡镇,110迓驾镇,112牛郎镇,114大路镇,115木树镇,116冷水溪镇,117黄板镇,118正大镇,119平头镇,203长坪乡,207妙隘乡,209石梁乡,210瓦溪乡,211永安乡,214沙坝河乡\n522301:001黄草街道,002桔山街道,003坪东街道,004下五屯街道,005兴泰街道,006丰都街道,007木贾街道,008万峰林街道,009马岭街道,010洒金街道,011顶效街道,012木陇街道,104敬南镇,105泥凼镇,106南盘江镇,107捧乍镇,108鲁布格镇,109三江口镇,110乌沙镇,111白碗窑镇,113威舍镇,114清水河镇,116郑屯镇,117万屯镇,118鲁屯镇,119仓更镇,120七舍镇,121猪场坪镇,122则戎镇,201沧江乡,202洛万乡,204雄武乡\n522302:001城北街道,002真武山街道,003城南街道,004东湖街道,005陆官街道,006薏品田园街道,101屯脚镇,103百德镇,104雨樟镇,105潘家庄镇,107下山镇,108新龙场镇,109大山镇,110波阳镇,111马马崖镇,112巴铃镇,113回龙镇,200鲁础营回族乡\n522323:001盘水街道,002南湖街道,003茶源街道,004九峰街道,101龙吟镇,103江西坡镇,105地瓜镇,107楼下镇,108罗汉镇,109新店镇,110兴中镇,111青山镇,200白沙乡,201高棉乡\n522324:001莲城街道,002东观街道,003三宝街道,004腾龙街道,101沙子镇,102碧痕镇,103大厂镇,104鸡场镇,105花贡镇,106中营镇,107光照镇,108茶马镇,200长流乡,204紫马乡,205安谷乡\n522325:001永丰街道,002珉谷街道,003丰茂街道,004双峰街道,005龙兴街道,101龙场镇,102者相镇,103北盘江镇,104白层镇,105鲁贡镇,106小屯镇,107长田镇,108沙坪镇,109挽澜镇,200连环乡,204平街乡,205鲁容乡\n522326:001王母街道,002平洞街道,003新屯街道,004蟠桃街道,101乐元镇,102打易镇,103乐旺镇,104桑郎镇,108郊纳镇,109蔗香镇,110大观镇,112石屯镇,113麻山镇,114边饶镇,115昂武镇,206油迈瑶族乡\n522327:001者楼街道,002纳福街道,003高洛街道,103丫他镇,104巧马镇,105秧坝镇,107岩架镇,108八渡镇,109双江镇,110坡妹镇,111冗渡镇,112弼佑镇,204百口乡\n522328:003钱相街道,004招堤街道,005栖凤街道,006五福街道,007春潭街道,101龙广镇,102德卧镇,103万峰湖镇,104海子镇,105洒雨镇,107龙山镇,110笃山镇,111普坪镇,112木咱镇,113新桥镇\n522601:001城西街道,002大十字街道,003西门街道,004洗马河街道,005湾溪街道,006鸭塘街道,007开怀街道,008白午街道,009白果井街道,100三棵树镇,101舟溪镇,103旁海镇,104湾水镇,105炉山镇,106万潮镇,107龙场镇,108下司镇,109碧波镇,110凯棠镇,111大风洞镇\n522622:100新州镇,101旧州镇,102重安镇,103谷陇镇,104平溪镇,105野洞河镇,106上塘镇,107浪洞镇,203一碗水乡,204纸房乡,206翁坪乡\n522623:100城关镇,101杨柳塘镇,102双井镇,103牛大场镇,104马号镇,200白垛乡,201甘溪乡,203马溪乡\n522624:001文笔街道,002武笔街道,100八弓镇,101台烈镇,102瓦寨镇,103桐林镇,104雪洞镇,105长吉镇,106良上镇,200滚马乡,202款场乡\n522625:100舞阳镇,101蕉溪镇,102青溪镇,103羊坪镇,104羊场镇,105都坪镇,106江古镇,107金堡镇,201涌溪乡,203报京乡,204大地乡,205尚寨土家族乡\n522626:001舞水街道,100思旸镇,101水尾镇,102天马镇,103龙田镇,104注溪镇,105大有镇,106凯本镇,107客楼镇,108平庄镇,202天星乡,203羊桥土家族乡\n522627:001凤城街道,002邦洞街道,003社学街道,004联山街道,102坪地镇,103蓝田镇,104瓮洞镇,105高酿镇,106石洞镇,107远口镇,108坌处镇,109白市镇,110渡马镇,111竹林镇,112江东镇,202注溪乡,203地湖乡\n522628:100三江镇,101茅坪镇,102敦寨镇,103启蒙镇,104平秋镇,105铜鼓镇,106平略镇,200大同乡,201新化乡,202隆里乡,203钟灵乡,204偶里乡,205固本乡,206河口乡,207彦洞乡\n522629:001仰阿莎街道,100柳川镇,101岑松镇,102南加镇,103南明镇,104革东镇,105磻溪镇,106太拥镇,107久仰镇,108南哨镇,109南寨镇,110观么镇,205敏洞乡\n522630:001台拱街道,002萃文街道,101施洞镇,102南宫镇,103革一镇,104方召镇,201排羊乡,202台盘乡,204老屯乡\n522631:001德凤街道,002高屯街道,003龙形街道,102中潮镇,103孟彦镇,104敖市镇,105九潮镇,106岩洞镇,107水口镇,108洪州镇,109尚重镇,110肇兴镇,111龙额镇,112双江镇,113永从镇,114茅贡镇,115地坪镇,200顺化瑶族乡,201雷洞瑶族水族乡,203罗里乡,205坝寨乡,206口江乡,211德顺乡,212大稼乡,213平寨乡,214德化乡\n522632:001车民街道,100古州镇,101忠诚镇,102寨蒿镇,103平永镇,104乐里镇,105朗洞镇,106栽麻镇,107平江镇,108八开镇,202崇义乡,204三江水族乡,205仁里水族乡,206塔石瑶族水族乡,208定威水族乡,209兴华水族乡,210计划乡,211水尾水族乡,212平阳乡,213两汪乡\n522633:001丙梅街道,101贯洞镇,102洛香镇,103下江镇,104宰便镇,105西山镇,106停洞镇,107往洞镇,108加鸠镇,109斗里镇,110庆云镇,111东朗镇,112丙妹镇,200高增乡,201谷坪乡,204刚边壮族乡,205加榜乡,206秀塘壮族乡,208翠里瑶族壮族乡,212加勉乡\n522634:001龙头街道,100丹江镇,101西江镇,102永乐镇,103郎德镇,104大塘镇,200望丰乡,203达地水族乡,204方祥乡\n522635:001杏山街道,002金竹街道,101谷硐镇,103宣威镇,105龙山镇,106贤昌镇,203坝芒布依族乡\n522636:001金泉街道,100龙泉镇,101兴仁镇,102排调镇,103扬武镇,202雅灰乡,203南皋乡\n522701:006文峰街道,007广惠街道,008小围寨街道,009沙包堡街道,010绿茵湖街道,108墨冲镇,109平浪镇,112毛尖镇,113匀东镇,208归兰水族乡\n522702:001金山街道,002马场坪街道,102凤山镇,103陆坪镇,105龙昌镇,106牛场镇,107道坪镇,203仙桥乡\n522722:001玉屏街道,101朝阳镇,102茂兰镇,104甲良镇,105佳荣镇,106小七孔镇,203瑶山瑶族乡,211黎明关水族乡\n522723:001宝山街道,002金南街道,101德新镇,102新巴镇,103盘江镇,104沿山镇,106昌明镇,107云雾镇\n522725:001瓮水街道,002雍阳街道,101平定营镇,102猴场镇,103中坪镇,104建中镇,105永和镇,106珠藏镇,107玉山镇,108天文镇,109江界河镇,110银盏镇,205岚关乡\n522726:002井城街道,102麻万镇,103基长镇,104上司镇,105下司镇,107麻尾镇,108百泉镇,109影山镇,110玉水镇\n522727:001金盆街道,100平舟镇,101牙舟镇,102通州镇,103大塘镇,104克度镇,105塘边镇,106甲茶镇,107者密镇,108掌布镇,200卡蒲毛南族乡\n522728:001斛兴街道,100龙坪镇,101边阳镇,102逢亭镇,103沫阳镇,104茂井镇,105罗悃镇,106红水河镇,107木引镇,212凤亭乡\n522729:001长寨街道,101广顺镇,103摆所镇,104代化镇,105白云山镇,106鼓扬镇,209敦操乡\n522730:001冠山街道,100龙山镇,102醒狮镇,103谷脚镇,105洗马镇,106湾滩河镇\n522731:001涟江街道,002濛江街道,003明田街道,103摆金镇,104雅水镇,105断杉镇,106芦山镇,107王佑镇,108好花红镇,109羡塘镇,110岗度镇\n522732:001三合街道,002凤羽街道,101大河镇,102普安镇,103都江镇,104中和镇,105周覃镇,106九阡镇\n530102:001护国街道,002大观街道,003华山街道,004龙翔街道,005莲华街道,006丰宁街道,007红云街道,008黑林铺街道,009普吉街道,010西翥街道\n530103:001拓东街道,002鼓楼街道,003东华街道,004联盟街道,005金辰街道,006青云街道,007龙泉街道,008茨坝街道,009双龙街道,010松华街道,012滇源街道,013阿子营街道\n530111:001吴井街道,002关上街道,003金马街道,004太和街道,005官渡街道,006小板桥街道,007大板桥街道,008矣六街道,009六甲街道,010阿拉街道,011长水街道,012小哨街道\n530112:001金碧街道,002永昌街道,003前卫街道,004福海街道,005棕树营街道,006马街街道,007西苑街道,008海口街道,009碧鸡街道,010团结街道\n530113:001铜都街道,002碧谷街道,003集义街道,102汤丹镇,103因民镇,104阿旺镇,106乌龙镇,107拖布卡镇,108红土地镇\n530114:001龙城街道,003斗南街道,005吴家营街道,008乌龙街道,009洛龙街道,010雨花街道,011马金铺街道,012洛羊街道,013大渔街道,014七甸街道\n530115:001昆阳街道,002宝峰街道,003晋城街道,101二街镇,102上蒜镇,103六街镇,200双河彝族乡,201夕阳彝族乡\n530124:001永定街道,002大营街道,102罗免镇,103赤鹫镇,104东村镇,105款庄镇,106散旦镇\n530125:001匡远街道,002汤池街道,003南羊街道,101北古城镇,103狗街镇,105马街镇,106竹山镇,204耿家营彝族苗族乡,205九乡彝族回族乡\n530126:001鹿阜街道,002石林街道,003板桥街道,104西街口镇,105长湖镇,106圭山镇,202大可乡\n530127:001嵩阳街道,002杨桥街道,101小街镇,102杨林镇,103牛栏江镇\n530128:001屏山街道,002崇德街道,101撒营盘镇,103茂山镇,104翠华镇,105团街镇,106中屏镇,107皎平渡镇,108乌东德镇,109九龙镇,110转龙镇,204云龙乡,208汤郎乡,209马鹿塘乡,212则黑乡,213乌蒙乡,214雪山乡\n530129:001仁德街道,002塘子街道,003金所街道,102羊街镇,103柯渡镇,105功山镇,106七星镇,107河口镇,108先锋镇,109鸡街镇,110倘甸镇,111凤合镇,205六哨乡,210甸沙乡,211联合乡,212金源乡\n530181:001连然街道,002金方街道,003八街街道,004县街街道,005太平新城街道,006温泉街道,007草铺街道,008青龙街道,009禄脿街道\n530302:001南宁街道,002建宁街道,003白石江街道,004寥廓街道,005西城街道,006珠街街道,007沿江街道,008三宝街道,009太和街道,010文华街道,011潇湘街道,012益宁街道,013翠峰街道,101越州镇,102东山镇,103茨营镇\n530303:001龙华街道,002金龙街道,003西平街道,004花山街道,100白水镇,101盘江镇,200炎方乡,201播乐乡,202大坡乡,203菱角乡,204德泽乡\n530304:001通泉街道,002鸡头村街道,003王家庄街道,004张安屯街道,005旧县街道,100马过河镇,101纳章镇,200马鸣乡,201大庄乡,202月望乡\n530322:001中枢街道,002同乐街道,101板桥镇,102三岔河镇,103马街镇,104召夸镇,105大莫古镇,106芳华镇,107小百户镇,200活水乡,202龙海乡\n530323:001丹凤街道,002漾月街道,003大同街道,101雄壁镇,103葵山镇,104彩云镇,105竹基镇,201龙庆彝族壮族乡,202五龙壮族乡,203高良壮族苗族瑶族乡\n530324:001罗雄街道,002腊山街道,003九龙街道,101板桥镇,102马街镇,103富乐镇,105阿岗镇,201大水井乡,202鲁布革布依族苗族乡,203旧屋基彝族乡,204钟山乡,205长底布依族乡,208老厂乡\n530325:001中安街道,002胜境街道,101营上镇,102黄泥河镇,103竹园镇,104后所镇,105大河镇,106墨红镇,107富村镇,109老厂镇,110十八连山镇,203古敢水族乡\n530326:001金钟街道,002古城街道,003宝云街道,007钟屏街道,008以礼街道,101娜姑镇,102迤车镇,104矿山镇,105者海镇,106待补镇,107乐业镇,108大井镇,200纸厂乡,202马路乡,203火红乡,206新街回族乡,208雨碌乡,209大海乡,210鲁纳乡,211老厂乡,212上村乡,213五星乡,214驾车乡,215大桥乡,216田坝乡\n530381:001宛水街道,002西宁街道,003双龙街道,004虹桥街道,005来宾街道,006板桥街道,007凤凰街道,008丰华街道,009复兴街道,102格宜镇,103田坝镇,104羊场镇,106倘塘镇,107落水镇,108务德镇,109海岱镇,110龙场镇,111龙潭镇,112宝山镇,113东山镇,114热水镇,115杨柳镇,201普立乡,204西泽乡,205得禄乡,207双河乡,208乐丰乡,209文兴乡,210阿都乡\n530402:001玉兴街道,002凤凰街道,003玉带街道,004北城街道,005春和街道,006李棋街道,007大营街街道,008研和街道,009高仓街道,200小石桥彝族乡,201洛河彝族乡\n530403:001星云街道,002宁海街道,101江城镇,102前卫镇,103九溪镇,104路居镇,200安化彝族乡,201雄关乡\n530423:001秀山街道,002九龙街道,101杨广镇,103河西镇,104四街镇,105纳古镇,200里山彝族乡,201高大傣族彝族乡,202兴蒙蒙古族乡\n530424:001宁州街道,101盘溪镇,102华溪镇,103青龙镇,200通红甸彝族苗族乡\n530425:001龙泉街道,002六街街道,102绿汁镇,200浦贝彝族乡,201十街彝族乡,202铜厂彝族乡,203小街乡\n530426:001双江街道,002小街街道,102甸中镇,103化念镇,104塔甸镇,200岔河乡,201大龙潭乡,202富良棚乡\n530427:001桂山街道,002古城街道,101扬武镇,102漠沙镇,103戛洒镇,104水塘镇,200平甸乡,201新化乡,202建兴乡,203老厂乡,204者竜乡,205平掌乡\n530428:001澧江街道,002红河街道,003甘庄街道,101因远镇,102曼来镇,201羊街乡,202那诺乡,203洼垤乡,204咪哩乡,205龙潭乡\n530481:001凤麓街道,002龙街街道,100阳宗镇,101右所镇,102海口镇,103九村镇\n530502:001兰城街道,002永昌街道,003河图街道,004永盛街道,005九隆街道,006青华街道,101板桥镇,103蒲缥镇,104汉庄镇,105潞江镇,106瓦窑镇,200金鸡乡,201辛街乡,202西邑乡,203丙麻乡,204瓦渡乡,205水寨乡,208瓦马彝族白族乡,210瓦房彝族苗族乡,211杨柳白族彝族乡,214芒宽彝族傣族乡\n530521:100甸阳镇,101由旺镇,102姚关镇,103太平镇,104仁和镇,202万兴乡,203摆榔彝族布朗族乡,204酒房乡,205旧城乡,206木老元布朗族彝族乡,207老麦乡,208何元乡,209水长乡\n530523:101镇安镇,102勐糯镇,103龙山镇,104腊勐镇,105象达镇,201龙江乡,204碧寨乡,205龙新乡,207平达乡,208木城彝族傈僳族乡\n530524:102漭水镇,103柯街镇,104卡斯镇,105勐统镇,106田园镇,107温泉镇,108鸡飞镇,109大田坝镇,110翁堵镇,204湾甸傣族乡,205更戛乡,206珠街彝族乡,207耈街彝族苗族乡\n530581:001腾越街道,002西源街道,101固东镇,103滇滩镇,104猴桥镇,105和顺镇,106界头镇,107曲石镇,108明光镇,109中和镇,110芒棒镇,111荷花镇,112北海镇,113清水镇,203马站乡,210五合乡,211新华乡,212蒲川乡,213团田乡\n530602:001龙泉街道,002凤凰街道,003太平街道,004北闸街道,101旧圃镇,102永丰镇,104大山包镇,106苏家院镇,107洒渔镇,108乐居镇,109盘河镇,110炎山镇,202布嘎回族乡,203守望回族乡,205小龙洞回族彝族乡,208青岗岭回族彝族乡,212苏甲乡,214大寨子乡,216田坝乡\n530621:001文屏街道,002砚池街道,101龙头山镇,102水磨镇,103小寨镇,104江底镇,105龙树镇,106新街镇,107火德红镇,108乐红镇,109梭山镇,200桃源回族乡,201茨院回族乡\n530622:001白鹤滩街道,002玉屏街道,101马树镇,102药山镇,103小河镇,104大寨镇,105老店镇,106蒙姑镇,107金塘镇,108新店镇,109茂租镇,110崇溪镇,111东坪镇,202红山乡,209包谷垴乡,212中寨乡,216炉房乡\n530623:100盐井镇,101普洱镇,102豆沙镇,103中和镇,104庙坝镇,105柿子镇,202兴隆乡,204落雁乡,205滩头乡,206牛寨乡\n530624:100翠华镇,101玉碗镇,102吉利镇,103天星镇,104木杆镇,105悦乐镇,106高桥镇,107寿山镇,108靖安镇,200上高桥回族彝族苗族乡\n530625:001溪洛渡街道,002永兴街道,102桧溪镇,103黄华镇,104茂林镇,105大兴镇,106莲峰镇,107码口镇,108务基镇,201团结乡,203细沙乡,204青胜乡,208马楠苗族彝族乡,209水竹乡,212墨翰乡,214伍寨彝族苗族乡\n530626:100中城镇,101南岸镇,103新滩镇,104会仪镇,105板栗镇\n530627:001乌峰街道,002南台街道,003旧府街道,101泼机镇,102黑树镇,103母享镇,104坡头镇,105大湾镇,106以勒镇,107赤水源镇,108芒部镇,109雨河镇,110罗坎镇,111牛场镇,112五德镇,113塘房镇,114场坝镇,115以古镇,116木卓镇,117坪上镇,118碗厂镇,119盐源镇,120中屯镇,202鱼洞乡,205花朗乡,207尖山乡,213杉树乡,214花山乡,219果珠彝族乡,221林口彝族苗族乡\n530628:001角奎街道,002发界街道,101洛泽河镇,102牛街镇,103小草坝镇,104龙安镇,105龙海镇,106荞山镇,107钟鸣镇,108海子镇,109两河镇,202龙街苗族彝族乡,203奎香苗族彝族乡,204树林彝族苗族乡,213柳溪苗族乡,214洛旺苗族乡\n530629:100扎西镇,101旧城镇,102罗布镇,103麟凤镇,104庙沟镇,105水田镇,106长安镇,201双河苗族彝族乡,202高田乡,207三桃乡\n530681:001云富街道,100向家坝镇,101太平镇,102两碗镇\n530702:001大研街道,002西安街道,003祥和街道,004束河街道,005金山街道,006开南街道,007文化街道,100金安镇,101七河镇,207金江白族乡,215大东乡\n530721:001黄山街道,101石鼓镇,102巨甸镇,104鸣音镇,105奉科镇,106白沙镇,107拉市镇,205太安乡,208石头白族乡,211黎明傈僳族乡,212鲁甸乡,213塔城乡,216大具乡,217宝山乡,219九河白族乡,220龙蟠乡\n530722:100永北镇,101仁和镇,102期纳镇,103三川镇,105程海镇,106涛源镇,107片角镇,108顺州镇,109鲁地拉镇,200羊坪彝族乡,201六德傈僳族彝族乡,202东山傈僳族彝族乡,207光华傈僳族彝族乡,208松坪傈僳族彝族乡,209大安彝族纳西族乡\n530723:100中心镇,101荣将镇,102兴泉镇,103石龙坝镇,205新庄傈僳族傣族乡,206通达傈僳族乡,207永兴傈僳族乡,208船房傈僳族傣族乡\n530724:001大兴街道,002紫玛街道,101永宁镇,102红桥镇,103战河镇,200拉伯乡,202翠玉傈僳族普米族乡,205宁利乡,206金棉乡,207西川乡,208西布河乡,210永宁坪乡,211跑马坪乡,212蝉战河乡,213新营盘乡,214烂泥箐乡\n530802:001思茅街道,101南屏镇,102倚象镇,103思茅港镇,104六顺镇,200龙潭彝族傣族乡,201云仙彝族乡\n530821:100宁洱镇,101磨黑镇,102勐先镇,103德化镇,104同心镇,105梅子镇,204普义乡,205黎明乡,207德安乡\n530822:100联珠镇,101通关镇,102鱼塘镇,103雅邑镇,104泗南江镇,105坝溜镇,106文武镇,107景星镇,108新抚镇,109新安镇,110团田镇,111龙坝镇,202孟弄彝族乡,207龙潭乡,211那哈乡\n530823:100锦屏镇,101文井镇,102漫湾镇,103大朝山东镇,104花山镇,105大街镇,106安定镇,107太忠镇,108文龙镇,109景福镇,204龙街乡,207林街乡,209曼等乡\n530824:100威远镇,101永平镇,102正兴镇,103民乐镇,104景谷镇,105凤山镇,205半坡乡,206勐班乡,207碧安乡,208益智乡\n530825:100恩乐镇,101按板镇,102勐大镇,103者东镇,104九甲镇,105振太镇,106古城镇,107和平镇,200田坝乡\n530826:100勐烈镇,101整董镇,102康平镇,103宝藏镇,104曲水镇,201国庆乡,202嘉禾乡\n530827:100娜允镇,101勐马镇,102芒信镇,103富岩镇,200景信乡,203公信乡\n530828:100勐朗镇,101上允镇,102糯扎渡镇,103东回镇,104惠民镇,201谦六彝族乡,203东河乡,204大山乡,205南岭乡,208酒井哈尼族乡,211拉巴乡,212竹塘乡,213富邦乡,214安康佤族乡,215文东佤族乡,216富东乡,217雪林佤族乡,218木戛乡,219发展河哈尼族乡,220糯福乡\n530829:100勐梭镇,101勐卡镇,102翁嘎科镇,103新厂镇,104中课镇,201力所拉祜族乡,202岳宋乡\n530902:001凤翔街道,002忙畔街道,101博尚镇,201南美拉祜族乡,202蚂蚁堆乡,203章驮乡,205圈内乡,206马台乡,207邦东乡,208平村彝族傣族乡\n530921:100凤山镇,101鲁史镇,102小湾镇,103营盘镇,104勐佑镇,107洛党镇,108雪山镇,109三岔河镇,200诗礼乡,201新华彝族苗族乡,203大寺乡,206腰街彝族乡,210郭大寨彝族白族乡\n530922:100爱华镇,101漫湾镇,102大朝山西镇,103茂兰镇,104大寨镇,105涌宝镇,106幸福镇,201忙怀彝族布朗族乡,202晓街乡,203茶房乡,206栗树彝族傣族乡,207后箐彝族乡\n530923:100德党镇,101小勐统镇,102永康镇,202勐板乡,203亚练乡,204乌木龙彝族乡,205大雪山彝族拉祜族傣族乡,206班卡乡,207崇岗乡,208大山乡\n530924:100凤尾镇,101勐捧镇,102南伞镇,200忙丙乡,201勐堆乡,203木场乡,204军赛佤族拉祜族傈僳族德昂族乡\n530925:100勐勐镇,101勐库镇,200沙河乡,201大文乡,202忙糯乡,204邦丙乡\n530926:100耿马镇,101勐永镇,102勐撒镇,103孟定镇,200大兴乡,201芒洪拉祜族布朗族乡,202四排山乡,203贺派乡,204勐简乡\n530927:100勐董镇,101岩帅镇,102勐省镇,103芒卡镇,201单甲乡,202糯良乡,203勐来乡,204勐角傣族彝族拉祜族乡,205班洪乡,207班老乡\n532301:001鹿城街道,002彝海街道,003东瓜街道,103吕合镇,104东华镇,105子午镇,108苍岭镇,109三街镇,110中山镇,111八角镇,112紫溪镇,113新村镇,114西舍路镇,201树苴乡,203大过口乡,205大地基乡\n532302:100金山镇,101仁兴镇,102碧城镇,103勤丰镇,104一平浪镇,105和平镇,106广通镇,107黑井镇,108土官镇,109彩云镇,110恐龙山镇,200中村乡,205高峰乡,206妥安乡\n532322:100妥甸镇,101大庄镇,102法脿镇,103鄂嘉镇,104大麦地镇,204安龙堡乡,206爱尼山乡,207独田乡\n532323:100共和镇,101新桥镇,102江坡镇,103凤屯镇,201蟠猫乡,202戌街乡,203安乐乡\n532324:100龙川镇,103红土坡镇,105沙桥镇,106五街镇,107马街镇,108兔街镇,201雨露白族乡,204一街乡,205罗武庄乡,207五顶山乡\n532325:100栋川镇,101光禄镇,102前场镇,103官屯镇,106弥兴镇,108太平镇,204适中乡,205左门乡,208大河口乡\n532326:100金碧镇,101石羊镇,102六苴镇,103龙街镇,104赵家店镇,105新街镇,106桂花镇,107三岔河镇,205昙华乡,207湾碧傣族傈僳族乡,208铁锁乡,209三台乡\n532327:100永定镇,101宜就镇,103中和镇,200莲池乡,201维的乡,202猛虎乡,205永兴傣族乡\n532328:100元马镇,102黄瓜园镇,103羊街镇,201老城乡,202物茂乡,203平田乡,204江边乡,205新华乡,206姜驿乡,209凉山乡\n532329:101高桥镇,102猫街镇,103狮山镇,104插甸镇,105白路镇,106己衣镇,107万德镇,202田心乡,203发窝乡,208环州乡,209东坡傣族乡\n532501:002大屯街道,003沙甸街道,004锡城街道,005金湖街道,006宝华街道,101鸡街镇,104老厂镇,105卡房镇,107蔓耗镇,201贾沙乡,202保和乡\n532502:002灵泉街道,003乐白道街道,101小龙潭镇,103中和营镇,200大庄回族乡,201羊街乡,204碑格乡\n532503:001文澜街道,002雨过铺街道,003观澜街道,004文萃街道,005新安所街道,101草坝镇,104芷村镇,106鸣鹫镇,109冷泉镇,200期路白苗族乡,201老寨苗族乡,202水田乡,203西北勒乡\n532504:001弥阳街道,002太平街道,003福城街道,004东风街道,101新哨镇,102虹溪镇,103竹园镇,105巡检司镇,107西一镇,108西二镇,109西三镇,110东山镇,201五山乡,202江边乡\n532523:100玉屏镇,101新现镇,102和平镇,103白河镇,204白云乡,205新华乡,206湾塘乡\n532524:100临安镇,101官厅镇,102西庄镇,103青龙镇,104南庄镇,105岔科镇,106曲江镇,107面甸镇,200普雄乡,202坡头乡,203盘江乡,205甸尾乡\n532525:100异龙镇,101宝秀镇,102坝心镇,103龙朋镇,106龙武镇,107哨冲镇,108牛街镇,200新城乡,202大桥乡\n532527:100中枢镇,101金马镇,103旧城镇,105午街铺镇,106白水镇,200向阳乡,201三塘乡,202永宁乡\n532528:100南沙镇,101新街镇,102牛角寨镇,202沙拉托乡,203嘎娘乡,204上新城乡,205小新街乡,206逢春岭乡,207大坪乡,208攀枝花乡,209黄茅岭乡,210黄草岭乡,211俄扎乡,212马街乡\n532529:100迤萨镇,101甲寅镇,102宝华镇,103乐育镇,104浪堤镇,203洛恩乡,204石头寨乡,205阿扎河乡,208大羊街乡,209车古乡,210架车乡,211垤玛乡,212三村乡\n532530:100金河镇,101金水河镇,102勐拉镇,103老勐镇,201铜厂乡,203老集寨乡,204者米拉祜族乡,205阿得博乡,206沙依坡乡,207大寨乡,208马鞍底乡,209勐桥乡,210营盘乡\n532531:100大兴镇,101牛孔镇,102大黑山镇,103平河镇,200戈奎乡,202大水沟乡,204半坡乡,205骑马坝乡,206三猛乡\n532532:100河口镇,101南溪镇,200老范寨乡,201桥头苗族壮族乡,202瑶山乡,203莲花滩乡\n532601:001开化街道,002卧龙街道,003新平街道,102古木镇,103平坝镇,104马塘镇,105德厚镇,106小街镇,107薄竹镇,108追栗街镇,200东山彝族乡,201柳井彝族乡,202新街乡,203喜古乡,204坝心彝族乡,205秉烈彝族乡,206红甸回族乡\n532622:100江那镇,101平远镇,102稼依镇,103阿猛镇,200阿舍彝族乡,201维摩彝族乡,202盘龙彝族乡,203八嘎乡,204者腊乡,205蚌峨乡,207干河彝族乡\n532623:100西洒镇,101兴街镇,200蚌谷乡,201莲花塘乡,202新马街乡,203柏林乡,204法斗乡,205董马乡,206鸡街乡\n532624:100麻栗镇,101大坪镇,102董干镇,103天保镇,201猛硐瑶族乡,202下金厂乡,203八布乡,204六河乡,205杨万乡,206铁厂乡,207马街乡\n532625:100马白镇,101八寨镇,102仁和镇,103木厂镇,104夹寒箐镇,105小坝子镇,106都龙镇,107金厂镇,108坡脚镇,200南捞乡,201大栗树乡,202篾厂乡,203古林箐乡\n532626:100锦屏镇,101曰者镇,102双龙营镇,200八道哨彝族乡,201天星乡,202平寨乡,203树皮彝族乡,204腻脚彝族乡,205新店彝族乡,206舍得彝族乡,207官寨乡,209温浏乡\n532627:100莲城镇,101八宝镇,102南屏镇,103珠街镇,104那洒镇,105珠琳镇,106坝美镇,201董堡乡,202旧莫乡,203杨柳井乡,204板蚌乡,205曙光乡,206黑支果乡,207篆角乡,208五珠乡,209者兔乡,210者太乡,211底圩乡\n532628:100新华镇,101归朝镇,102剥隘镇,103里达镇,104田蓬镇,105木央镇,200板仑乡,201谷拉乡,202者桑乡,203那能乡,204洞波瑶族乡,205阿用乡,206花甲乡\n532801:001允景洪街道,002江北街道,003嘎洒街道,004嘎栋街道,005曼弄枫街道,102勐龙镇,103勐罕镇,104勐养镇,105普文镇,106东风镇,202景哈哈尼族乡,203景讷乡,204大渡岗乡,205勐旺乡,206基诺山基诺族乡\n532822:100勐海镇,101打洛镇,103勐遮镇,104勐混镇,105勐满镇,106勐阿镇,201勐宋乡,203勐往乡,205格朗和哈尼族乡,206布朗山布朗族乡,209西定哈尼族布朗族乡\n532823:100勐腊镇,101勐捧镇,102勐满镇,103勐仑镇,104磨憨镇,105勐伴镇,106关累镇,107易武镇,204象明彝族乡,205瑶区瑶族乡\n532901:001下关街道,002太和街道,003满江街道,101大理镇,102凤仪镇,103喜洲镇,104海东镇,105挖色镇,106湾桥镇,107银桥镇,109双廊镇,110上关镇,200太邑彝族乡\n532922:101苍山西镇,102漾江镇,104平坡镇,105顺濞镇,201富恒乡,202太平乡,204瓦厂乡,205龙潭乡,206鸡街乡\n532923:100祥城镇,101云南驿镇,102下庄镇,103刘厂镇,104禾甸镇,105沙龙镇,106米甸镇,107普淜镇,203鹿鸣乡,204东山彝族乡\n532924:100金牛镇,101宾居镇,102州城镇,104鸡足山镇,105力角镇,107乔甸镇,108大营镇,109平川镇,200钟英傈僳族彝族乡,202拉乌彝族乡\n532925:100弥城镇,101红岩镇,102新街镇,103寅街镇,104苴力镇,105密祉镇,203德苴乡,204牛街彝族乡\n532926:100南涧镇,101小湾东镇,103宝华镇,104公郎镇,105无量山镇,201拥翠乡,202乐秋乡,203碧溪乡\n532927:100南诏镇,101庙街镇,102大仓镇,103永建镇,200巍宝山乡,201马鞍山乡,202紫金乡,203五印乡,204牛街乡,206青华乡\n532928:100博南镇,102杉阳镇,103龙街镇,200龙门乡,202厂街彝族乡,203水泄彝族乡,204北斗彝族乡\n532929:100诺邓镇,101功果桥镇,102漕涧镇,103白石镇,201宝丰乡,202关坪乡,203团结彝族乡,204长新乡,205检槽乡,206苗尾傈僳族乡,207民建乡\n532930:100茈碧湖镇,103邓川镇,104右所镇,105三营镇,106凤羽镇,107乔后镇,201牛街乡,202炼铁乡,203西山乡\n532931:100金华镇,102甸南镇,103马登镇,104沙溪镇,105老君山镇,200羊岑乡,202弥沙乡,203象图乡\n532932:100云鹤镇,101辛屯镇,102松桂镇,103黄坪镇,104草海镇,105西邑镇,106龙开口镇,200金墩乡,202六合彝族乡\n533102:001勐卯街道,101畹町镇,102弄岛镇,103姐相镇,202户育乡,203勐秀乡\n533103:001勐焕街道,107芒市镇,108风平镇,109勐戛镇,110芒海镇,111遮放镇,208三台山德昂族乡,210江东乡,211轩岗乡,212中山乡,213西山乡,214五岔路乡\n533122:100遮岛镇,101芒东镇,102勐养镇,200平山乡,201小厂乡,202大厂乡,204九保阿昌族乡,205曩宋阿昌族乡,206河西乡\n533123:100平原镇,101旧城镇,102那邦镇,103太平镇,104弄璋镇,105盏西镇,106卡场镇,107昔马镇,205新城乡,206油松岭乡,207芒章乡,209姐那乡,210苏典傈僳族乡,211勐弄乡,214铜壁关乡\n533124:100章凤镇,101陇把镇,102景罕镇,103城子镇,200户撒阿昌族乡,201护国乡,202清平乡,204王子树乡,207勐约乡\n533301:001六库街道,002大练地街道,100鲁掌镇,102片马镇,103上江镇,104老窝镇,105大兴地镇,200称杆乡,201古登乡,202洛本卓白族乡\n533323:100上帕镇,200匹河怒族乡,201子里甲乡,202架科底乡,203鹿马登乡,204石月亮乡,205马吉乡\n533324:100茨开镇,101丙中洛镇,201捧当乡,202普拉底乡,203独龙江乡\n533325:001金顶街道,002翠屏街道,101啦井镇,102营盘镇,103通甸镇,201河西乡,202中排乡,203石登乡,204兔峨乡\n533401:100建塘镇,101虎跳峡镇,102金江镇,103小中甸镇,200上江乡,202三坝纳西族乡,203洛吉乡,205尼西乡,206格咱乡,207东旺乡,208五境乡\n533422:100升平镇,101奔子栏镇,102叶枝镇,200佛山乡,201云岭乡,202燕门乡,203拖顶傈僳族乡,204霞若傈僳族乡,206羊拉乡,207巴迪乡\n533423:100保和镇,101塔城镇,200永春乡,201攀天阁乡,202白济汛乡,203康普乡,207中路乡,208维登乡\n540102:002八廓街道,003吉日街道,004吉崩岗街道,005扎细街道,006功德林街道,007嘎玛贡桑街道,008两岛街道,009金珠西路街道,010蔡公堂街道,011夺底街道,012娘热街道,013纳金街道,014慈觉林街道,015塔玛街道,016八一街道\n540103:001东嘎街道,002乃琼街道,003羊达街道,004柳梧街道,006热玛岗街道,007加玛街道,102古荣镇,103马镇,104德庆镇\n540104:100德庆镇,200塔杰乡,201章多乡,202唐嘎乡,203雪乡,204邦堆乡\n540121:100甘丹曲果镇,101强嘎镇,102边交林镇,103唐古镇,200春堆乡,201松盘乡,204江热夏乡,205卡孜乡,206旁多乡,208阿朗乡\n540122:100当曲卡镇,101羊八井镇,102纳木湖镇,200格达乡,201宁中乡,202公塘乡,203龙仁乡,204乌玛塘乡\n540123:100塔荣镇,101吞巴镇,200麻江乡,201普松乡,202卡如乡,203尼木乡,204续迈乡,205帕古乡\n540124:100曲水镇,101达嘎镇,102才纳镇,103聂当镇,202南木乡,204茶巴拉乡\n540127:100工卡镇,101甲玛镇,200唐加乡,202尼玛江热乡,203日多乡,204扎西岗乡,205门巴乡,206扎雪乡\n540202:001城南街道,002城北街道,003城东街道,004城西街道,200曲布雄乡,201曲美乡,202聂日雄乡,203甲措雄乡,204纳尔乡,205东嘎乡,206边雄乡,207江当乡,208年木乡,209联乡\n540221:100南木林镇,200达那乡,201卡孜乡,202多角乡,203秋木乡,204艾玛乡,205土布加乡,206查尔乡,207索金乡,208达孜乡,209奴玛乡,210热当乡,211拉布普乡,212普当乡,213仁堆乡,214芒热乡,215甲措乡\n540222:100江孜镇,200纳如乡,201卡麦乡,202卡堆乡,203藏改乡,204日朗乡,205达孜乡,206热索乡,207重孜乡,208龙马乡,209加克西乡,210紫金乡,211江热乡,212年堆乡,213康卓乡,214金嘎乡,215日星乡,216车仁乡,217热龙乡\n540223:100协格尔镇,101岗嘎镇,102扎西宗镇,103曲当镇,104扎果镇,105绒辖镇,203措果乡,204曲洛乡,205长所乡,206尼辖乡,208克玛乡,209盆吉乡,210加措乡\n540224:100萨迦镇,101吉定镇,200雄麦乡,201麻布加乡,202雄玛乡,203扎西岗乡,204扯休乡,205赛乡,206拉洛乡,207查荣乡,208木拉乡\n540225:100曲下镇,101拉孜镇,200扎西宗乡,201曲玛乡,202彭措林乡,203扎西岗乡,204柳乡,205热萨乡,206锡钦乡,207芒普乡,208查务乡\n540226:100卡嘎镇,101桑桑镇,200达若乡,201贡久布乡,202措迈乡,203雄巴乡,204查孜乡,205阿木雄乡,206如萨乡,207孔隆乡,208尼果乡,209日吾其乡,210多白乡,211切热乡,212秋窝乡,213达居乡,214亚木乡\n540227:100卡嘎镇,200达木夏乡,201查布乡,202春哲乡,203则许乡,204娘热乡,205措布西乡,206纳当乡,207青都乡,208切琼乡,209美巴切勤乡,210列巴乡,211塔丁乡,212荣玛乡,213通门乡,214达那普乡,215达那答乡,216南木切乡,217仁钦则乡\n540228:100洛江镇,101嘎东镇,200巴扎乡,201玛乡,202旺丹乡,203曲奴乡,204杜琼乡,205强堆乡,206嘎普乡,207者下乡,208东喜乡\n540229:100德吉林镇,200康雄乡,201普松乡,202帕当乡,203然巴乡,204查巴乡,205切娃乡,206姆乡,207仁布乡\n540230:100康马镇,200南尼乡,201少岗乡,202康如乡,203萨玛达乡,204嘎拉乡,205涅如堆乡,206涅如麦乡,207雄章乡\n540231:100江嘎镇,101陈塘镇,102日屋镇,201确布乡,202定结乡,203多布扎乡,204扎西岗乡,205琼孜乡,206萨尔乡,207郭加乡\n540232:100帕羊镇,101里孜镇,200拉让乡,201琼果乡,202亚热乡,203布多乡,204偏吉乡,205纳久乡,206吉拉乡,207霍尔巴乡,208隆格尔乡,209吉玛乡,211帕江乡\n540233:100下司马镇,101帕里镇,200下亚东乡,201上亚东乡,202康布乡,203堆纳乡,204吉汝乡\n540234:100宗嘎镇,101吉隆镇,200差那乡,201折巴乡,202贡当乡,203萨勒乡\n540235:100聂拉木镇,101樟木镇,200亚来乡,201琐作乡,202乃龙乡,203门布乡,204波绒乡\n540236:100加加镇,200昌果乡,201雄如乡,202拉藏乡,203如角乡,204达吉岭乡,205旦嘎乡,206夏如乡\n540237:100岗巴镇,200昌龙乡,201直克乡,202孔玛乡,203龙中乡\n540302:001四川桥街道,002玛塘街道,003马草坝街道,100城关镇,101俄洛镇,102卡若镇,200芒达乡,201约巴乡,202妥坝乡,203拉多乡,204面达乡,205嘎玛乡,206柴维乡,207日通乡,208如意乡,209埃西乡,210若巴乡,211沙贡乡\n540321:100江达镇,101岗托镇,200卡贡乡,201岩比乡,202邓柯乡,203生达乡,204娘西乡,205字呷乡,206青泥洞乡,207汪布顶乡,208德登乡,209同普乡,210波罗乡\n540322:100莫洛镇,200相皮乡,201哈加乡,202雄松乡,203拉妥乡,204阿旺乡,205木协乡,206罗麦乡,207沙东乡,208克日乡,209则巴乡,210敏都乡\n540323:100类乌齐镇,101桑多镇,200加桑卡乡,201长毛岭乡,202岗色乡,203吉多乡,204滨达乡,205卡玛多乡,206尚卡乡,207伊日乡\n540324:100丁青镇,101尺犊镇,200觉恩乡,201沙贡乡,202当堆乡,203桑多乡,204木塔乡,205布塔乡,206巴达乡,207甘岩乡,208嘎塔乡,209色扎乡,210协雄乡\n540325:100烟多镇,101香堆镇,102吉塘镇,200宗沙乡,201卡贡乡,202荣周乡,203巴日乡,204阿孜乡,205王卡乡,206新卡乡,207肯通乡,208扩达乡,209察拉乡\n540326:100白玛镇,101帮达镇,102然乌镇,103同卡镇,202郭庆乡,203拉根乡,204益庆乡,205吉中乡,206卡瓦白庆乡,207吉达乡,208夏里乡,209拥巴乡,210瓦乡,211林卡乡\n540327:100旺达镇,101田妥镇,102扎玉镇,203东坝乡,204仁果乡,207绕金乡,208碧土乡,210美玉乡,211中林卡乡,212下林卡乡\n540328:100嘎托镇,101如美镇,200索多西乡,201莽岭乡,202宗西乡,203昂多乡,204措瓦乡,205洛尼乡,206戈波乡,207帮达乡,208徐中乡,209曲登乡,210木许乡,211纳西民族乡,212朱巴龙乡,213曲孜卡乡\n540329:100孜托镇,101硕督镇,111康沙镇,112马利镇,200达龙乡,201新荣乡,202白达乡,203玉西乡,204腊久乡,205俄西乡,206中亦乡\n540330:100边坝镇,101草卡镇,201沙丁乡,202金岭乡,203加贡乡,204马武乡,205热玉乡,206尼木乡,207马秀乡,208拉孜乡,209都瓦乡\n540402:001白玛岗街道,002觉木街道,100林芝镇,101百巴镇,102八一镇,103鲁朗镇,200更章门巴民族乡,202布久乡,203米瑞乡\n540421:100工布江达镇,101金达镇,102巴河镇,200朱拉乡,201错高乡,202仲萨乡,203江达乡,204娘蒲乡,205加兴乡\n540423:100墨脱镇,200加热萨乡,201甘登乡,202达木珞巴民族乡,203帮辛乡,204格当乡,205德兴乡,206背崩乡\n540424:100扎木镇,101倾多镇,102松宗镇,200易贡乡,201玉普乡,202康玉乡,203多吉乡,204玉许乡,205八盖乡,207古乡\n540425:100竹瓦根镇,101上察隅镇,102下察隅镇,200察瓦龙乡,201古拉乡,202古玉乡\n540426:100朗镇,101仲达镇,102洞嘎镇,200拉多乡,201金东乡,202登木乡\n540481:100米林镇,101派镇,102卧龙镇,200丹娘乡,201南伊珞巴民族乡,202扎西绕登乡,203里龙乡,204羌纳乡\n540502:001泽当街道,002乃东街道,003结莎街道,101昌珠镇,200亚堆乡,201索珠乡,202多颇章乡,203结巴乡,204颇章乡\n540521:100扎塘镇,101桑耶镇,200扎其乡,201阿扎乡,202吉汝乡\n540522:100吉雄镇,101甲竹林镇,102杰德秀镇,103岗堆镇,104江塘镇,200朗杰学乡,201昌果乡,205东拉乡,206克西乡\n540523:100桑日镇,200增期乡,201白堆乡,202绒乡\n540524:100琼结镇,200加麻乡,201下水乡,202拉玉乡\n540525:100曲松镇,101罗布沙镇,200下江乡,201邱多江乡,202堆随乡\n540526:100措美镇,101哲古镇,200乃西乡,201古堆乡\n540527:100洛扎镇,101拉康镇,201扎日乡,202色乡,203生格乡,204边巴乡,205拉郊乡\n540528:100加查镇,101安绕镇,200拉绥乡,201崔久乡,202坝乡,203冷达乡,204洛林乡\n540529:100隆子镇,101日当镇,200列麦乡,201热荣乡,202三安曲林乡,203准巴乡,204雪萨乡,205扎日乡,206玉麦乡,207加玉乡,208斗玉珞巴民族乡\n540531:100浪卡子镇,101打隆镇,200张达乡,201伦布雪乡,202多却乡,203普玛江塘乡,204阿扎乡,205卡龙乡,206白地乡,207卡热乡\n540581:100错那镇,200卡达乡,201觉拉乡,202浪坡乡,203曲卓木乡,204库局乡,205麻麻门巴民族乡,206贡日门巴民族乡,207吉巴门巴民族乡,208勒门巴民族乡\n540602:001黑河街道,002团结街道,003幸福街道,004红旗街道,005羌塘街道,100那曲镇,101罗玛镇,102古露镇,200达萨乡,202油恰乡,203香茂乡,205那玛切乡,209达前乡,210洛麦乡,211孔玛乡,213尼玛乡,217色雄乡\n540621:100阿扎镇,101嘉黎镇,201尼屋乡,202藏比乡,203措多乡,204夏玛乡,206林堤乡,207麦地卡乡,209绒多乡,210鸽群乡\n540622:100比如镇,101夏曲镇,201白嘎乡,202达塘乡,203恰则乡,204扎拉乡,207羊秀乡,208香曲乡,209良曲乡,210茶曲乡\n540623:100聂荣镇,201尼玛乡,203色庆乡,205桑荣乡,206下曲乡,207白雄乡,208索雄乡,210当木江乡,211查当乡,212永曲乡\n540624:100帕那镇,101强玛镇,102扎仁镇,103雁石坪镇,201多玛乡,202玛曲乡,205滩堆乡,207帮麦乡,209玛荣乡,210扎曲乡,211色务乡,212措玛乡,213岗尼乡\n540625:100申扎镇,101雄梅镇,201下过乡,202恰乡,203巴扎乡,204塔尔玛乡,206买巴乡,207马跃乡\n540626:100亚拉镇,101荣布镇,201若达乡,202加勤乡,203赤多乡,205西昌乡,206江达乡,208热瓦乡,209嘎美乡,210嘎木乡\n540627:100普保镇,101北拉镇,102德庆镇,103佳琼镇,205尼玛乡,207保吉乡,209青龙乡,211马前乡,215门当乡,216新吉乡\n540628:100拉西镇,101杂色镇,102雅安镇,201江绵乡,202玛如乡,204阿秀乡,205贡日乡,206岗切乡,210巴青乡,211本塔乡\n540629:100尼玛镇,201卓尼乡,202达果乡,203阿索乡,204荣玛乡,205中仓乡,206来多乡,207申亚乡,208卓瓦乡,209俄久乡,210文部乡,211甲谷乡,212军仓乡,213吉瓦乡\n540630:101措折罗玛镇,200协德乡,201雅曲乡,202嘎措乡,203措折强玛乡,204多玛乡,205巴岭乡\n542521:100普兰镇,101巴嘎镇,102霍尔镇\n542522:100托林镇,200萨让乡,201达巴乡,202底雅乡,203香孜乡,204曲松乡,205楚鲁松杰乡\n542523:100狮泉河镇,200昆莎乡,201左左乡,202门士乡,203扎西岗乡\n542524:100日土镇,200多玛乡,201东汝乡,202热帮乡,203日松乡\n542525:100革吉镇,200雄巴乡,201亚热乡,202擦咔乡,203文布当桑乡\n542526:100改则镇,200物玛乡,201先遣乡,202麻米乡,203洞措乡,204古姆乡,205察布乡\n542527:100措勤镇,200磁石乡,201曲洛乡,202江让乡,203达雄乡\n610102:001西一路街道,002长乐中路街道,003中山门街道,004韩森寨街道,005解放门街道,006自强路街道,007太华路街道,008长乐西路街道,009胡家庙街道\n610103:001南院门街道,002柏树林街道,003长乐坊街道,004东关南街街道,005太乙路街道,006文艺路街道,007长安路街道,008张家村街道\n610104:001青年路街道,002北院门街道,003北关街道,004红庙坡街道,005环城西路街道,006西关街道,007土门街道,008桃园路街道,009枣园街道\n610111:001纺织城街道,002十里铺街道,003红旗街道,004席王街道,005洪庆街道,006狄寨街道,007灞桥街道,008新筑街道,009新合街道\n610112:001张家堡街道,002三桥街道,003辛家庙街道,004徐家湾街道,005大明宫街道,006谭家街道,007草滩街道,008六村堡街道,009未央宫街道,010汉城街道,011建章路街道,012未央湖街道\n610113:001小寨路街道,002大雁塔街道,003长延堡街道,004电子城街道,005等驾坡街道,006鱼化寨街道,007丈八街道,008曲江街道,009杜城街道,010漳浒寨街道\n610114:001凤凰路街道,002新华路街道,003振兴街道,004新兴街道,005北屯街道,006武屯街道,007关山街道\n610115:001骊山街道,002秦陵街道,003新丰街道,004代王街道,005斜口街道,006行者街道,007马额街道,008零口街道,009雨金街道,010栎阳街道,011相桥街道,012徐杨街道,013西泉街道,014新市街道,015交口街道,016北田街道,017油槐街道,018何寨街道,019铁炉街道,020任留街道,021穆寨街道,022小金街道,023仁宗街道\n610116:001韦曲街道,002郭杜街道,003马王街道,004滦镇街道,005子午街道,006太乙宫街道,007引镇街道,008斗门街道,009王寺街道,010东大街道,011王曲街道,012杜曲街道,013鸣犊街道,014细柳街道,015黄良街道,016兴隆街道,017大兆街道,018高桥街道,019五台街道,020王莽街道,021灵沼街道,022五星街道,023杨庄街道,024砲里街道,025魏寨街道\n610117:001鹿苑街道,002泾渭街道,003崇皇街道,004姬家街道,005通远街道,006耿镇街道,007张卜街道\n610118:001甘亭街道,002余下街道,003五竹街道,004玉蝉街道,005秦渡街道,006草堂街道,007庞光街道,008大王街道,009祖庵街道,010渭丰街道,011涝店街道,012甘河街道,013蒋村街道,014石井街道\n610122:001蓝关街道,101洩湖镇,102华胥镇,103前卫镇,104汤峪镇,105焦岱镇,106玉山镇,107三里镇,108普化镇,109葛牌镇,111蓝桥镇,112辋川镇,113灞源镇,114孟村镇,115安村镇,117小寨镇,118三官庙镇,120九间房镇,121厚镇\n610124:001二曲街道,101哑柏镇,102终南镇,103马召镇,104集贤镇,105楼观镇,106尚村镇,107广济镇,108厚畛子镇,109四屯镇,111竹峪镇,112青化镇,113翠峰镇,114九峰镇,115富仁镇,116司竹镇,118骆峪镇,119陈河镇,120板房子镇,121王家河镇\n610202:001七一路街道,002红旗街街道,003桃园街道,004青年路街道,005王家河街道,006王益街道,100黄堡镇\n610203:001城关街道,002三里洞街道,003王石凹街道,004印台街道,100陈炉镇,101红土镇,102广阳镇,104金锁关镇,106阿庄镇\n610204:001天宝路街道,002永安路街道,003咸丰路街道,004正阳路街道,005锦阳路街道,006坡头街道,101董家河镇,102庙湾镇,103瑶曲镇,104照金镇,107小丘镇,108孙塬镇,109关庄镇,113石柱镇\n610222:001宜阳街道,101彭镇,102五里镇,103太安镇,104棋盘镇,105尧生镇,106哭泉镇,201云梦乡\n610302:001金陵街道,002经二路街道,003清姜街道,004姜谭路街道,005桥南街道,100马营镇,101石鼓镇,102神农镇,103高家镇,105八鱼镇\n610303:001中山东路街道,002西关街道,003中山西路街道,004群众路街道,006东风路街道,007十里铺街道,008卧龙寺街道,100陈仓镇,101蟠龙镇,102金河镇,103硖石镇\n610304:001虢镇街道,002东关街道,003千渭街道,101阳平镇,102千河镇,103磻溪镇,104天王镇,105慕仪镇,106周原镇,107贾村镇,109县功镇,110新街镇,111坪头镇,112香泉镇,113赤沙镇,114拓石镇,115凤阁岭镇,116钓渭镇\n610305:100城关镇,101虢王镇,102彪角镇,103横水镇,104田家庄镇,105糜杆桥镇,107南指挥镇,108陈村镇,109长青镇,110柳林镇,111姚家沟镇,112范家寨镇\n610323:103益店镇,104蒲村镇,106青化镇,107枣林镇,108雍川镇,111凤鸣镇,112蔡家坡镇,113京当镇,114故郡镇\n610324:001城关街道,101天度镇,102午井镇,103绛帐镇,104段家镇,105杏林镇,106召公镇,107法门镇\n610326:001首善街道,101横渠镇,102槐芽镇,103汤峪镇,104常兴镇,105金渠镇,106营头镇,107齐镇\n610327:100城关镇,101东风镇,102八渡镇,106温水镇,107天成镇,108曹家湾镇,109固关镇,111东南镇,112河北镇,114新集川镇\n610328:100城关镇,101崔家头镇,102南寨镇,103张家塬镇,104水沟镇,105草碧镇,107高崖镇\n610329:100九成宫镇,101崔木镇,102招贤镇,103两亭镇,104常丰镇,105丈八镇,106酒房镇\n610330:100双石铺镇,101凤州镇,102黄牛铺镇,103红花铺镇,104河口镇,105唐藏镇,106平木镇,107坪坎镇,111留凤关镇\n610331:100嘴头镇,101桃川镇,103靖口镇,104太白河镇,105鹦鸽镇,106王家堎镇,107黄柏塬镇\n610402:001人民路街道,002西兰路街道,003吴家堡街道,004渭阳西路街道,005陈杨寨街道,006古渡街道,007上林街道,008钓台街道,009马泉街道,010渭滨街道,011双照街道,012马庄街道\n610403:001杨陵街道,002李台街道,003大寨街道,100五泉镇,102揉谷镇\n610404:001中山街街道,002文汇路街道,003新兴路街道,004渭阳街道,005渭城街道,006窑店街道,007正阳街道,008周陵街道,009底张街道,010北杜街道\n610422:001城关街道,102陂西镇,103独李镇,104大程镇,105西阳镇,106鲁桥镇,107陵前镇,109新兴镇,110嵯峨镇,111渠岸镇\n610423:001泾干街道,101永乐镇,102云阳镇,103桥底镇,104王桥镇,105口镇,107三渠镇,108高庄镇,111太平镇,112崇文镇,114安吴镇,115中张镇,116兴隆镇\n610424:001城关街道,101薛录镇,102梁村镇,103临平镇,104姜村镇,105王村镇,106马连镇,107阳峪镇,108峰阳镇,109注泔镇,110灵源镇,111阳洪镇,112梁山镇,113周城镇,114新阳镇,115大杨镇\n610425:001城关街道,101史德镇,102西张堡镇,103阡东镇,104烽火镇,105烟霞镇,106赵镇,107昭陵镇,108叱干镇,109南坊镇,110石潭镇,111骏马镇\n610426:001监军街道,101店头镇,102常宁镇,104甘井镇,105马坊镇,107渠子镇,110永平镇\n610428:001昭仁街道,101相公镇,102巨家镇,103丁家镇,104洪家镇,105亭口镇,106彭公镇,108枣园镇\n610429:001城关街道,101土桥镇,102职田镇,103张洪镇,104太村镇,105郑家镇,106湫坡头镇,107底庙镇,109马栏镇,110清塬镇\n610430:001城关街道,101官庄镇,103方里镇,104润镇,105车坞镇,106铁王镇,107石桥镇,109十里塬镇\n610431:001普集街道,101苏坊镇,102武功镇,103游凤镇,104贞元镇,105长宁镇,106小村镇,107大庄镇\n610481:001东城街道,002西城街道,003店张街道,004马嵬街道,005西吴街道,101赵村镇,102桑镇,104南市镇,105庄头镇,106南位镇,107汤坊镇,108丰仪镇,109阜寨镇\n610482:001城关街道,002豳风街道,100北极镇,101新民镇,102龙高镇,103永乐镇,104义门镇,105水口镇,106韩家镇,107太峪镇\n610502:001杜桥街道,002人民街道,003解放街道,004向阳街道,005站南街道,006双王街道,007崇业路街道,008良田街道,009辛市街道,010龙背街道,011阳曲街道,012信义街道,013白杨街道,100桥南镇,101阳郭镇,102故市镇,103下邽镇,104三张镇,105交斜镇,107崇凝镇,108孝义镇,109蔺店镇,111官底镇,112官路镇,113丰原镇,114阎村镇,116官道镇\n610503:001华州街道,100杏林镇,101赤水镇,102高塘镇,103大明镇,104瓜坡镇,105莲花寺镇,106柳枝镇,107下庙镇,108金堆镇\n610522:001城关街道,100桐峪镇,101太要镇,103秦东镇,104代字营镇\n610523:001城关街道,104两宜镇,107冯村镇,108双泉镇,112范家镇,113官池镇,114韦林镇,115羌白镇,116下寨镇,117安仁镇,118许庄镇,119朝邑镇,120埝桥镇,121段家镇,122苏村镇,125赵渡镇\n610524:001城关街道,101甘井镇,102坊镇,103洽川镇,104新池镇,105黑池镇,106路井镇,107和家庄镇,108王村镇,110同家庄镇,111百良镇,112金峪镇\n610525:001城关街道,101冯原镇,102王庄镇,103尧头镇,104赵庄镇,105交道镇,106寺前镇,107韦庄镇,108安里镇,109庄头镇\n610526:001城关街道,101罕井镇,102孙镇,103兴镇,104党睦镇,105高阳镇,106永丰镇,107荆姚镇,108苏坊镇,109龙阳镇,112洛滨镇,113陈庄镇,116龙池镇,117椿林镇,118桥陵镇,119尧山镇\n610527:001城关街道,102尧禾镇,103杜康镇,104西固镇,106林皋镇,107史官镇,108北塬镇,110雷牙镇\n610528:001城关街道,101庄里镇,102张桥镇,103美原镇,105淡村镇,107留古镇,108老庙镇,109薛镇,111曹村镇,112宫里镇,113梅家坪镇,114刘集镇,115齐村镇,118到贤镇,119流曲镇\n610581:001新城街道,002金城街道,100龙门镇,101桑树坪镇,103芝川镇,104西庄镇,106芝阳镇,108板桥镇\n610582:001太华路街道,002岳庙街道,100孟塬镇,103华西镇,104华山镇,105罗敷镇\n610602:001宝塔山街道,002南市街道,003凤凰山街道,004桥沟街道,005枣园街道,006新城街道,007肤施街道,102河庄坪镇,103李渠镇,105青化砭镇,107柳林镇,110甘谷驿镇,111临镇,112蟠龙镇,113姚店镇,114南泥湾镇,115川口镇,116麻洞川镇,117万花山镇,202冯庄乡\n610603:001真武洞街道,002金明街道,003白坪街道,101砖窑湾镇,102沿河湾镇,104化子坪镇,106建华镇,107招安镇,108高桥镇,109坪桥镇,110镰刀湾镇\n610621:001七里村街道,101黑家堡镇,102郑庄镇,103张家滩镇,104交口镇,106罗子山镇,107雷赤镇,108安沟镇\n610622:001大禹街道,101永坪镇,102延水关镇,103文安驿镇,104杨家圪坮镇,105贾家坪镇,107关庄镇,108乾坤湾镇\n610625:001保安街道,103旦八镇,104金鼎镇,105永宁镇,106杏河镇,107顺宁镇,108义正镇,109双河镇\n610626:001吴起街道,102周湾镇,103白豹镇,104长官庙镇,105长城镇,108铁边城镇,109吴仓堡镇,110庙沟镇,111五谷城镇\n610627:001美水街道,101下寺湾镇,102道镇,103石门镇,200桥镇乡,203劳山乡\n610628:001茶坊街道,102张村驿镇,103张家湾镇,104直罗镇,106牛武镇,110寺仙镇,111羊泉镇,204北道德乡\n610629:001凤栖街道,101旧县镇,102交口河镇,103老庙镇,104土基镇,105石头镇,106槐柏镇,107永乡镇,108菩提镇\n610630:001丹州街道,101秋林镇,104集义镇,105云岩镇,106壶口镇,200英旺乡,201交里乡\n610631:100石堡镇,101白马滩镇,102瓦子街镇,104界头庙镇,105三岔镇,205圪台乡,206崾崄乡\n610632:001桥山街道,101店头镇,102隆坊镇,103田庄镇,104阿党镇,105双龙镇\n610681:001瓦窑堡街道,002秀延街道,003栾家坪街道,102玉家湾镇,103安定镇,104马家砭镇,105南沟岔镇,106涧峪岔镇,107李家岔镇,108杨家园则镇,109余家坪镇\n610702:001北关街道,002东大街街道,003汉中路街道,004中山街街道,005东关街道,006龙江街道,007鑫源街道,008七里街道,100铺镇,101武乡镇,102河东店镇,104宗营镇,105老君镇,106汉王镇,107徐望镇\n610703:001汉山街道,002中所营街道,101圣水镇,102大河坎镇,103协税镇,104梁山镇,105阳春镇,106高台镇,107新集镇,108濂水镇,109黄官镇,110青树镇,111红庙镇,112牟家坝镇,113法镇,114湘水镇,115小南海镇,116碑坝镇,117黎坪镇,118福成镇,119两河镇,120胡家营镇\n610722:001莲花街道,002博望街道,101龙头镇,102沙河营镇,103文川镇,104柳林镇,105老庄镇,107桔园镇,108原公镇,109上元观镇,110天明镇,111二里镇,112五堵镇,114双溪镇,116小河镇,118三合镇,119董家营镇\n610723:001洋州街道,002戚氏街道,003纸坊街道,103龙亭镇,104谢村镇,105马畅镇,107溢水镇,108磨子桥镇,109黄家营镇,110黄安镇,111黄金峡镇,112槐树关镇,113金水镇,114华阳镇,115茅坪镇,119关帝镇,120桑溪镇,121八里关镇\n610724:001城北街道,002城南街道,101杨河镇,102柳树镇,103沙河镇,104私渡镇,105桑园镇,106白龙塘镇,108峡口镇,109堰口镇,110茶镇,111高川镇,112两河口镇,114大河镇,116骆家坝镇,117子午镇,118白勉峡镇\n610725:001勉阳街道,101武侯镇,102周家山镇,103同沟寺镇,105新街子镇,106老道寺镇,107褒城镇,109金泉镇,110定军山镇,111温泉镇,112元墩镇,113阜川镇,114新铺镇,116茶店镇,117镇川镇,118长沟河镇,119张家河镇,120漆树坝镇\n610726:001高寨子街道,002汉源街道,102大安镇,103代家坝镇,104阳平关镇,105燕子砭镇,106广坪镇,107青木川镇,108毛坝河镇,109铁锁关镇,110胡家坝镇,111巴山镇,112巨亭镇,113舒家坝镇,116太阳岭镇,118安乐河镇,119禅家岩镇,120二郎坝镇\n610727:001兴州街道,002横现河街道,101接官亭镇,103两河口镇,104金家河镇,105徐家坪镇,106白水江镇,107硖口驿镇,109乐素河镇,110郭镇,111黑河镇,112白雀寺镇,113西淮坝镇,114五龙洞镇,115观音寺镇,116马蹄湾镇,117仙台坝镇\n610728:001泾洋街道,101渔渡镇,102盐场镇,103观音镇,104巴庙镇,105兴隆镇,106长岭镇,107三元镇,108简池镇,109碾子镇,110小洋镇,111青水镇,112永乐镇,114杨家河镇,115赤南镇,116巴山镇,117大池镇,118平安镇,119仁村镇,120黎坝镇\n610729:001紫柏街道,101马道镇,102武关驿镇,103留侯镇,104江口镇,105青桥驿镇,106火烧店镇,107玉皇庙镇\n610730:001袁家庄街道,101陈家坝镇,102大河坝镇,103西岔河镇,104长角坝镇,106石墩河镇,107岳坝镇\n610802:001鼓楼街道,002青山路街道,003上郡路街道,004新明楼街道,005航宇路街道,006崇文路街道,007驼峰路街道,008长城路街道,009金沙路街道,010朝阳路街道,011沙河路街道,012明珠路街道,100鱼河镇,101上盐湾镇,102镇川镇,105麻黄梁镇,106牛家梁镇,107金鸡滩镇,108马合镇,109巴拉素镇,111鱼河峁镇,112大河塔镇,113古塔镇,114青云镇,118小纪汗镇,119芹河镇,205孟家湾乡,206小壕兔乡,207岔河则乡,208补浪河乡,209红石桥乡\n610803:001城关街道,002怀远街道,003夏州街道,004怀仁路街道,005崇德路街道,101石湾镇,102高镇,103武镇,104党岔镇,105响水镇,106波罗镇,107殿市镇,108塔湾镇,109赵石畔镇,110韩岔镇,111魏家楼镇,112雷龙湾镇,113白界镇\n610822:100府谷镇,101黄甫镇,103哈镇,104庙沟门镇,105新民镇,106孤山镇,108清水镇,109古城镇,110三道沟镇,112大昌汗镇,113老高川镇,114武家庄镇,115木瓜镇,116田家寨镇\n610824:001张家畔街道,101东坑镇,102青阳岔镇,103宁条梁镇,104周河镇,105红墩界镇,106杨桥畔镇,107王渠则镇,108中山涧镇,109杨米涧镇,110天赐湾镇,111龙洲镇,112海则滩镇,113黄蒿界镇,114席麻湾镇,115小河镇,116镇靖镇\n610825:001定边街道,101贺圈镇,102红柳沟镇,103砖井镇,104白泥井镇,105安边镇,106堆子梁镇,107白湾子镇,108姬塬镇,109杨井镇,110新安边镇,111张崾先镇,112樊学镇,113盐场堡镇,114郝滩镇,115石洞沟镇,116冯地坑镇,204油房庄乡,210学庄乡\n610826:101薛家峁镇,102崔家湾镇,103定仙墕镇,104枣林坪镇,105义合镇,106吉镇镇,107薛家河镇,109石家湾镇,110田庄镇,112中角镇,113四十里铺镇,114名州镇,115张家砭镇,116白家硷镇,117满堂川镇\n610827:001银州街道,101桃镇,102龙镇,103杨家沟镇,104杜家石沟镇,105沙家店镇,106印斗镇,107郭兴庄镇,108城郊镇\n610828:001佳州街道,101坑镇,102店镇,103乌镇,104金明寺镇,105通镇,106王家砭镇,107方塌镇,108朱官寨镇,109朱家坬镇,110螅镇,111刘国具镇,112木头峪镇\n610829:001宋家川街道,101辛家沟镇,102郭家沟镇,103寇家塬镇,104岔上镇,105张家山镇\n610830:100宽州镇,101石咀驿镇,102折家坪镇,103玉家河镇,104高杰村镇,105李家塔镇,106店则沟镇,107解家沟镇,108下廿里铺镇\n610831:001双湖峪街道,101何家集镇,102老君殿镇,103裴家湾镇,104苗家坪镇,105三川口镇,106马蹄沟镇,107周家硷镇,108电市镇,109砖庙镇,110淮宁湾镇,111马岔镇,200驼耳巷乡\n610881:001滨河新区街道,002西沙街道,003麟州街道,004迎宾路街道,005永兴街道,006西沟街道,101高家堡镇,102店塔镇,103孙家岔镇,104大柳塔镇,105花石崖镇,106中鸡镇,107贺家川镇,108尔林兔镇,109万镇,110大保当镇,111马镇,112栏杆堡镇,113沙峁镇,114锦界镇\n610902:001老城街道,002新城街道,003江北街道,004建民街道,100关庙镇,101张滩镇,102瀛湖镇,104五里镇,107恒口镇,109吉河镇,110流水镇,111大竹园镇,112洪山镇,114茨沟镇,115大河镇,116沈坝镇,117双龙镇,118叶坪镇,119中原镇,120早阳镇,122石梯镇,123关家镇,124县河镇,126晏坝镇,128谭坝镇,129坝河镇,131牛蹄镇,132紫荆镇\n610921:100城关镇,101涧池镇,102蒲溪镇,103平梁镇,104双乳镇,105铁佛寺镇,107漩涡镇,108汉阳镇,110双河口镇,112观音河镇\n610922:100城关镇,101饶峰镇,102两河镇,103迎丰镇,104池河镇,105后柳镇,106喜河镇,107熨斗镇,108云雾山镇,109曾溪镇,110中池镇\n610923:100城关镇,101四亩地镇,102江口回族镇,104广货街镇,105龙王镇,106筒车湾镇,108金川镇,109皇冠镇,111梅子镇,112新场镇,113太山庙镇\n610924:100城关镇,101蒿坪镇,102汉王镇,103焕古镇,104向阳镇,105洞河镇,106洄水镇,108双桥镇,109高桥镇,110红椿镇,111高滩镇,112毛坝镇,113瓦庙镇,114麻柳镇,115双安镇,116东木镇,122界岭镇\n610925:100城关镇,101佐龙镇,103滔河镇,104官元镇,105石门镇,106民主镇,107大道河镇,108蔺河镇,110四季镇,111孟石岭镇,113堰门镇,115南宫山镇\n610926:100城关镇,101兴隆镇,102老县镇,103大贵镇,104三阳镇,105洛河镇,106广佛镇,107八仙镇,108长安镇,109西河镇,110正阳镇\n610927:100城关镇,101曾家镇,102牛头店镇,103钟宝镇,105上竹镇,106曙坪镇,108华坪镇\n610929:100城关镇,101中厂镇,102构朳镇,103卡子镇,104茅坪镇,105宋家镇,106西营镇,107仓上镇,109双丰镇,111麻虎镇,112冷水镇\n610981:100城关镇,101棕溪镇,102关口镇,103蜀河镇,104双河镇,105小河镇,106赵湾镇,107麻坪镇,108甘溪镇,109白柳镇,110吕河镇,111神河镇,112铜钱关镇,113段家河镇,114金寨镇,115桐木镇,116仙河镇,117构元镇,118石门镇,119红军镇,120仁河口镇\n611002:001城关街道,002大赵峪街道,003陈塬街道,004刘湾街道,101夜村镇,104沙河子镇,105杨峪河镇,106金陵寺镇,107黑山镇,108杨斜镇,109麻街镇,111牧护关镇,112大荆镇,113腰市镇,114板桥镇,115北宽坪镇,119三岔河镇,121闫村镇\n611021:001城关街道,002四皓街道,101景村镇,102古城镇,103三要镇,104灵口镇,106寺耳镇,107巡检镇,108石坡镇,109石门镇,110麻坪镇,111洛源镇,112保安镇,114永丰镇,115高耀镇,116柏峪寺镇\n611022:001龙驹寨街道,101庾岭镇,102蔡川镇,103峦庄镇,104铁峪铺镇,105武关镇,106竹林关镇,107土门镇,108寺坪镇,109商镇,110棣花镇,114花瓶子镇\n611023:001城关街道,101富水镇,102湘河镇,104赵川镇,106金丝峡镇,107过风楼镇,108试马镇,109清油河镇,110十里坪镇,111青山镇\n611024:001城关街道,002十里铺街道,101高坝店镇,102天竺山镇,103中村镇,104银花镇,105西照川镇,106漫川关镇,107南宽坪镇,108户家塬镇,109杨地镇,111小河口镇,112色河铺镇,113板岩镇,116延坪镇,118两岭镇,119王阎镇,122法官镇\n611025:001永乐街道,101回龙镇,102铁厂镇,103大坪镇,104米粮镇,105茅坪回族镇,106西口回族镇,107高峰镇,108青铜关镇,109柴坪镇,110达仁镇,111木王镇,113云盖寺镇,114庙沟镇,117月河镇\n611026:001乾佑街道,101营盘镇,102下梁镇,104小岭镇,105凤凰镇,106红岩寺镇,107曹坪镇,109杏坪镇,110瓦房口镇\n620102:001酒泉路街道,002张掖路街道,003雁南街道,004临夏路街道,005雁北街道,006五泉街道,007白银路街道,008皋兰路街道,009广武门街道,010伏龙坪街道,011靖远路街道,012草场街街道,013火车站街道,014拱星墩街道,015东岗街道,016团结新村街道,017东岗西路街道,018铁路东村街道,019铁路西村街道,020渭源路街道,021盐场路街道,022嘉峪关路街道,023焦家湾街道,024青白石街道,025高新区街道,026雁园街道\n620103:001秀川街道,002西园街道,003西湖街道,004建兰路街道,005敦煌路街道,006西站街道,007晏家坪街道,008龚家湾街道,009土门墩街道,100阿干镇,101八里镇,102彭家坪镇,103西果园镇,104黄峪镇,201魏岭乡\n620104:001陈坪街道,002先锋路街道,003福利路街道,004西固城街道,005临洮街街道,006西柳沟街道,007四季青街道,100新城镇,101东川镇,102河口镇,103达川镇,104柳泉镇,203金沟乡\n620105:001培黎街道,002安宁西路街道,003沙井驿街道,004十里店街道,005孔家崖街道,006银滩路街道,007刘家堡街道,008安宁堡街道,100忠和镇,101九合镇\n620111:001窑街街道,003矿区街道,004华龙街道,100海石湾镇,101花庄镇,102平安镇,103红古镇\n620121:100城关镇,101红城镇,102中堡镇,103武胜驿镇,104河桥镇,105连城镇,106苦水镇,109大同镇,110龙泉寺镇,111树屏镇,113柳树镇,114通远镇,203坪城乡,205民乐乡,208七山乡\n620122:101西岔镇,103什川镇,104石洞镇,106水阜镇,107黑石镇,108中川镇,109秦川镇,110上川镇\n620123:100城关镇,101夏官营镇,102高崖镇,103金崖镇,104和平镇,105甘草店镇,106青城镇,107定远镇,108连搭镇,109新营镇,110贡井镇,200小康营乡,202马坡乡,204清水驿乡,205龙泉乡,206韦营乡,207中连川乡,209园子岔乡,210上花岔乡,211哈岘乡\n620200:001第一街道,002雄关街道,003钢城街道,100峪泉镇,101新城镇,102文殊镇\n620302:001滨河路街道,002桂林路街道,003北京路街道,004金川路街道,005新华路街道,006广州路街道,100宁远堡镇,101双湾镇\n620321:100城关镇,101河西堡镇,102新城子镇,103朱王堡镇,104东寨镇,105水源镇,106红山窑镇,107焦家庄镇,108六坝镇,203南坝乡\n620402:001人民路街道,002公园路街道,003四龙路街道,004工农路街道,005纺织路街道,100水川镇,101四龙镇,102王岘镇,201强湾乡,202武川乡\n620403:001长征街道,002电力路街道,003红会路街道,004兴平路街道,100王家山镇,101水泉镇,102共和镇,103宝积镇,104黄峤镇,204种田乡,205复兴乡\n620421:100乌兰镇,101北湾镇,102东湾镇,103刘川镇,104北滩镇,105平堡镇,106糜滩镇,107三滩镇,108大芦镇,109双龙镇,110东升镇,111高湾镇,112五合镇,206兴隆乡,208石门乡,211靖安乡,215永新乡,216若笠乡\n620422:100会师镇,101郭城驿镇,102河畔镇,103头寨子镇,104太平店镇,105甘沟驿镇,106柴家门镇,107侯家川镇,108中川镇,109汉家岔镇,110刘家寨子镇,111白草塬镇,112大沟镇,113四房吴镇,114老君坡镇,115平头川镇,116杨崖集镇,117丁家沟镇,118翟家所镇,119韩家集镇,120土门岘镇,121新塬镇,122草滩镇,123新庄镇,202新添堡回族乡,204党家岘乡,213八里湾乡,225土高山乡\n620423:100一条山镇,101芦阳镇,102上沙沃镇,103喜泉镇,104草窝滩镇,105红水镇,106正路镇,107中泉镇,108寺滩镇,205五佛乡,207漫水滩乡\n620502:001大城街道,002七里墩街道,003东关街道,004中城街道,005西关街道,006石马坪街道,007天水郡街道,100玉泉镇,101皂郊镇,102太京镇,103藉口镇,104关子镇,105牡丹镇,106天水镇,107平南镇,108娘娘坝镇,109汪川镇,110中梁镇,111大门镇,112杨家寺镇,113齐寿镇,114秦岭镇,115华岐镇\n620503:001道北街道,002北道埠街道,003桥南街道,100社棠镇,101马跑泉镇,102花牛镇,103渭南镇,104中滩镇,105新阳镇,106元龙镇,107伯阳镇,108甘泉镇,109麦积镇,110东岔镇,111石佛镇,112三岔镇,113利桥镇,114琥珀镇,115五龙镇,116党川镇\n620521:100永清镇,101红堡镇,102白驼镇,103金集镇,104秦亭镇,105山门镇,106白沙镇,107王河镇,108郭川镇,109黄门镇,110松树镇,111远门镇,112土门镇,113草川铺镇,114陇东镇,206贾川乡,207丰望乡,211新城乡\n620522:100兴国镇,101陇城镇,102莲花镇,103郭嘉镇,104西川镇,105五营镇,106叶堡镇,107魏店镇,108千户镇,109兴丰镇,110安伏镇,111王尹镇,112刘坪镇,113王窑镇,114中山镇,115王铺镇,116云山镇\n620523:100大像山镇,101新兴镇,102磐安镇,103六峰镇,104安远镇,105金山镇,106大石镇,107礼辛镇,108武家河镇,109大庄镇,110古坡镇,111八里湾镇,112西坪镇,200谢家湾乡,207白家湾乡\n620524:100城关镇,101鸳鸯镇,102洛门镇,103马力镇,104滩歌镇,105四门镇,106山丹镇,107温泉镇,108龙台镇,109桦林镇,110榆盘镇,111高楼镇,112杨河镇,206嘴头乡,208沿安乡\n620525:100张家川镇,101龙山镇,102恭门镇,103马鹿镇,104马关镇,105梁山镇,106刘堡镇,107胡川镇,108大阳镇,109川王镇,202张棉驿乡,204木河乡,205阎家乡,209连五乡,211平安乡\n620602:001东大街街道,002西大街街道,003东关街街道,004西关街街道,005火车站街街道,006地质新村街街道,007荣华街道,008黄羊河街道,009宣武街街道,100黄羊镇,101武南镇,102清源镇,103永昌镇,104双城镇,105丰乐镇,106高坝镇,107金羊镇,108和平镇,109羊下坝镇,110中坝镇,111永丰镇,112古城镇,113张义镇,114发放镇,115西营镇,116四坝镇,117洪祥镇,118谢河镇,119金沙镇,120怀安镇,121河东镇,122松树镇,123清水镇,124下双镇,125五和镇,126长城镇,127吴家井镇,128金河镇,129新华镇,130金塔镇,131大柳镇,132康宁镇,133九墩镇,134柏树镇,135韩佐镇,136金山镇\n620621:101东坝镇,102泉山镇,103西渠镇,104东湖镇,105三雷镇,106红砂岗镇,107昌宁镇,108重兴镇,109薛百镇,110大坝镇,111苏武镇,112大滩镇,113双茨科镇,114红沙梁镇,115蔡旗镇,116收成镇,117夹河镇,118南湖镇\n620622:100古浪镇,101泗水镇,102土门镇,103大靖镇,104裴家营镇,105海子滩镇,106定宁镇,107黄羊川镇,108黑松驿镇,109永丰滩镇,110黄花滩镇,111西靖镇,112民权镇,113直滩镇,114古丰镇,115新堡镇,116干城镇,117横梁镇,215十八里堡乡\n620623:100华藏寺镇,101打柴沟镇,102安远镇,103炭山岭镇,104哈溪镇,105松山镇,106赛什斯镇,107石门镇,108天堂镇,109朵什镇,110西大滩镇,120大红沟镇,130抓喜秀龙镇,140祁连镇,203东坪乡,205赛拉隆乡,206东大滩乡,213旦马乡,214毛藏乡\n620702:001东街街道,002南街街道,003西街街道,004北街街道,005火车站街道,100梁家墩镇,101上秦镇,102大满镇,103沙井镇,104乌江镇,105甘浚镇,106新墩镇,107党寨镇,108碱滩镇,109三闸镇,110小满镇,111长安镇,112明永镇,201平山湖蒙古族乡,202龙渠乡,203安阳乡,204花寨乡,207靖安乡\n620721:100红湾寺镇,101皇城镇,102康乐镇,103明花镇,200马蹄藏族乡,202白银蒙古族乡,203大河乡,205祁丰藏族乡\n620722:101洪水镇,102六坝镇,103新天镇,104南古镇,105永固镇,106三堡镇,107南丰镇,108民联镇,109顺化镇,110丰乐镇\n620723:101沙河镇,102新华镇,103蓼泉镇,104平川镇,105板桥镇,106鸭暖镇,107倪家营镇\n620724:100城关镇,101宣化镇,102南华镇,103巷道镇,104新坝镇,105骆驼城镇,106合黎镇,107黑泉镇,108罗城镇\n620725:101清泉镇,102位奇镇,103霍城镇,104陈户镇,105大马营镇,106东乐镇,203老军乡,204李桥乡\n620802:001东关街道,002中街街道,003西郊街道,100四十里铺镇,101崆峒镇,102草峰镇,103白水镇,104安国镇,105柳湖镇,106花所镇,206索罗乡,208西阳回族乡,209大秦回族乡,210白庙回族乡,211寨河回族乡,212香莲乡,214麻武乡,216峡门回族乡,217上杨回族乡,219大寨回族乡\n620821:100城关镇,101玉都镇,102高平镇,103荔堡镇,104王村镇,105窑店镇,106党原镇,107丰台镇,108飞云镇,109汭丰镇,110太平镇,204罗汉洞乡,205泾明乡,206红河乡\n620822:100中台镇,101什字镇,102朝那镇,103邵寨镇,104独店镇,105西屯镇,106上良镇,107百里镇,108蒲窝镇,206新开乡,207梁原乡,208龙门乡,210星火乡\n620823:100锦屏镇,101新窑镇,102柏树镇,103黄寨镇,205黄花乡,207木林乡\n620825:100水洛镇,101南湖镇,102朱店镇,103万泉镇,104韩店镇,105卧龙镇,106阳川镇,107盘安镇,108通化镇,109大庄镇,110永宁镇,111良邑镇,112岳堡镇,113柳梁镇,114南坪镇,201杨河乡,202赵墩乡,215郑河乡\n620826:100城关镇,101威戎镇,102界石铺镇,103李店镇,104八里镇,105甘沟镇,106古城镇,107仁大镇,108城川镇,109曹务镇,110雷大镇,111四河镇,112细巷镇,113治平镇,114原安镇,115红寺镇,116双岘镇,202司桥乡,209余湾乡,212贾河乡,214深沟乡,216新店乡,224三合乡,226灵芝乡\n620881:100东华镇,101安口镇,102西华镇,103马峡镇,104策底镇,105上关镇,106河西镇,200神峪回族乡,201山寨回族乡,202砚峡乡\n620902:001东北街道,002东南街道,003工业园街道,004西北街道,005西南街道,006新城街道,007玉门油田生活基地街道,100西洞镇,102总寨镇,103金佛寺镇,105三墩镇,106上坝镇,107清水镇,108银达镇,109泉湖镇,110果园镇,111西峰镇,112铧尖镇,113东洞镇,114丰乐镇,115下河清镇,207黄泥堡裕固族乡\n620921:100中东镇,101鼎新镇,102金塔镇,103东坝镇,105航天镇,106大庄子镇,107西坝镇,204古城乡,209羊井子湾乡\n620922:100渊泉镇,101柳园镇,102三道沟镇,103南岔镇,104锁阳城镇,105西湖镇,106河东镇,107腰站子东乡族镇,108双塔镇,109瓜州镇,201布隆吉乡,206七墩回族东乡族乡,207广至藏族乡,208梁湖乡,209沙河回族乡\n620923:101马鬃山镇,102党城湾镇,202石包城乡,203盐池湾乡\n620924:100红柳湾镇,205阿克旗乡,206阿勒腾乡,207阿伊纳乡\n620981:001新市区街道,101玉门镇,102赤金镇,103花海镇,104老君庙镇,105柳河镇,106黄闸湾镇,107下西号镇,108柳湖镇,109昌马镇,110六墩镇,206小金湾东乡族乡,208独山子东乡族乡\n620982:100沙州镇,101七里镇,102肃州镇,103莫高镇,104转渠口镇,105阳关镇,106月牙泉镇,107郭家堡镇,108黄渠镇\n621002:001北街街道,002南街街道,003西街街道,100肖金镇,101董志镇,102后官寨镇,103温泉镇,104彭原镇,205什社乡,207显胜乡\n621021:100驿马镇,101三十里铺镇,102马岭镇,103庆城镇,104玄马镇,105白马铺镇,106桐川镇,107赤城镇,108高楼镇,205太白梁乡,207土桥乡,208蔡口集乡,210南庄乡,212翟家河乡,213蔡家庙乡\n621022:100环城镇,101曲子镇,102甜水镇,103木钵镇,104洪德镇,105合道镇,106樊家川镇,107虎洞镇,108毛井镇,109车道镇,200天池乡,202演武乡,208八珠乡,211耿湾乡,213秦团庄乡,214山城乡,215南湫乡,216罗山川乡,218小南沟乡,221芦家湾乡\n621023:100悦乐镇,101柔远镇,102元城镇,103南梁镇,104城壕镇,105五蛟镇,205上里塬乡,206王咀子乡,208白马乡,209怀安乡,210乔川乡,211乔河乡,213山庄乡,215林镇乡,216紫坊畔乡\n621024:100西华池镇,101老城镇,102太白镇,103板桥镇,104何家畔镇,105吉岘镇,106肖咀镇,107固城镇,202段家集乡,204太莪乡,205店子乡,211蒿咀铺乡\n621025:100山河镇,101榆林子镇,102宫河镇,103永和镇,104永正镇,105周家镇,106湫头镇,107西坡镇,207五顷塬回族乡,208三嘉乡\n621026:100新宁镇,101平子镇,102早胜镇,103长庆桥镇,104和盛镇,105湘乐镇,107新庄镇,108盘克镇,109焦村镇,110中村镇,111米桥镇,112良平镇,113太昌镇,114春荣镇,208南义乡,210瓦斜乡,213金村乡,214九岘乡\n621027:100城关镇,101屯字镇,102孟坝镇,103三岔镇,104平泉镇,105太平镇,106开边镇,107临泾镇,108新城镇,109上肖镇,110新集镇,111马渠镇,112庙渠镇,201南川乡,208方山乡,209殷家城乡,213武沟乡,214郭原乡,216中原乡\n621102:001永定路街道,002中华路街道,003福台路街道,101凤翔镇,102内官营镇,103巉口镇,104称钩驿镇,105鲁家沟镇,106西巩驿镇,107宁远镇,108李家堡镇,109团结镇,110葛家岔镇,111符家川镇,112香泉镇,201白碌乡,202石峡湾乡,203新集乡,204青岚山乡,205高峰乡,206石泉乡,207杏园乡\n621121:101平襄镇,102马营镇,103鸡川镇,104榜罗镇,105常家河镇,106义岗川镇,115华家岭镇,116陇山镇,117陇川镇,118碧玉镇,119陇阳镇,120襄南镇,121北城铺镇,122什川镇,203新景乡,207李家店乡,209寺子川乡,212第三铺乡\n621122:100巩昌镇,101文峰镇,103首阳镇,104菜子镇,105云田镇,106通安驿镇,109碧岩镇,110福星镇,112马河镇,113柯寨镇,114双泉镇,115权家湾镇,201永吉乡,202和平乡,203渭阳乡,205宏伟乡,207德兴乡\n621123:100清源镇,101莲峰镇,102会川镇,103五竹镇,104路园镇,105北寨镇,106麻家集镇,107新寨镇,108庆坪镇,109祁家庙镇,110上湾镇,111锹峪镇,203大安乡,204秦祁乡,210峡城乡,211田家河乡\n621124:101洮阳镇,102八里铺镇,103新添镇,104辛店镇,105太石镇,106中铺镇,107峡口镇,108龙门镇,109窑店镇,110玉井镇,111衙下集镇,112南屏镇,201红旗乡,202上营乡,203康家集乡,204站滩乡,205连儿湾乡,206漫洼乡\n621125:101武阳镇,102三岔镇,103新寺镇,104金钟镇,105盐井镇,106殪虎桥镇,107大草滩镇,108四族镇,109石川镇,110贵清山镇,204马泉乡,208武当乡,209东泉乡\n621126:101岷阳镇,102西寨镇,103梅川镇,104西江镇,105闾井镇,106十里镇,107茶埠镇,108中寨镇,109蒲麻镇,110马坞镇,111清水镇,112寺沟镇,113麻子川镇,114禾驮镇,115维新镇,204秦许乡,207申都乡,208锁龙乡\n621202:001钟楼街道,002吉石坝街道,003江北街道,004江南街道,100城关镇,101安化镇,102东江镇,103两水镇,104汉王镇,105洛塘镇,106三河镇,107角弓镇,108马街镇,109鱼龙镇,110甘泉镇,111琵琶镇,112外纳镇,113马营镇,114柏林镇,115姚寨镇,116佛崖镇,117石门镇,118五马镇,119裕河镇,120汉林镇,121桔柑镇,122隆兴镇,123黄坪镇,124五库镇,125三仓镇,201坪垭藏族乡,203蒲池乡,211池坝乡,218龙坝乡,219龙凤乡,221磨坝藏族乡,225玉皇乡,226郭河乡,229枫相乡,233月照乡\n621221:100城关镇,101黄渚镇,102红川镇,103小川镇,104纸坊镇,105抛沙镇,106黄陈镇,107陈院镇,108鸡峰镇,109王磨镇,110店村镇,111沙坝镇,112索池镇,113苏元镇,203宋坪乡,206二郎乡,213镡河乡\n621222:100城关镇,101碧口镇,102尚德镇,103中寨镇,104桥头镇,105临江镇,106梨坪镇,107天池镇,108堡子坝镇,109石坊镇,110石鸡坝镇,111丹堡镇,112中庙镇,113范坝镇,200铁楼藏族乡,205刘家坪乡,206玉垒乡,211口头坝乡,212尖山乡,215舍书乡\n621223:100城关镇,101哈达铺镇,102理川镇,103南阳镇,104官亭镇,105沙湾镇,106阿坞镇,107南河镇,108八力镇,109临江铺镇,110两河口镇,206木耳乡,207庞家乡,209何家堡乡,211贾河乡,212将台乡,213车拉乡,214新城子藏族乡,216好梯乡,217韩院乡,218竹院乡,219兴化乡,220甘江头乡,223新寨乡,224狮子乡\n621224:100城关镇,101平洛镇,102大堡镇,103岸门口镇,104两河镇,105长坝镇,106云台镇,107阳坝镇,108周家坝镇,109望关镇,110王坝镇,111大南峪镇,112碾坝镇,113豆坝镇,114铜钱镇,115三河坝镇,116白杨镇,117寺台镇,204迷坝乡,209店子乡,214太石乡\n621225:100汉源镇,101长道镇,102姜席镇,103石峡镇,104何坝镇,105洛峪镇,106马元镇,107大桥镇,108西峪镇,109十里镇,110石堡镇,111兴隆镇,112苏合镇,113稍峪镇,114卢河镇,115西高山镇,206晒经乡,208六巷乡,209太石河乡,210蒿林乡\n621226:100城关镇,101盐官镇,102石桥镇,103白河镇,104红河镇,105宽川镇,106祁山镇,107永兴镇,108永坪镇,109中坝镇,110雷坝镇,111罗坝镇,112崖城镇,113洮坪镇,114龙林镇,115固城镇,116湫山镇,117江口镇,118白关镇,119王坝镇,120滩坪镇,121桥头镇,203马河乡,215上坪乡,219雷王乡,224沙金乡,228草坪乡,231肖良乡,232三峪乡\n621227:100城关镇,101伏家镇,102江洛镇,103泥阳镇,104柳林镇,105嘉陵镇,106永宁镇,107银杏树镇,108水阳镇,109栗川镇,110麻沿河镇,111大河店镇,112高桥镇,208榆树乡,211虞关乡\n621228:100城关镇,101站儿巷镇,102西坡镇,103杨店镇,104显龙镇,105云屏镇,201左家乡,203鱼池乡,204兴化乡,205张家乡,207泰山乡,208金洞乡\n622901:001城南街道,002城北街道,003东关街道,004西关街道,005八坊街道,006红园街道,007东区街道,100城郊镇,101枹罕镇,102南龙镇,103折桥镇\n622921:100韩集镇,101土桥镇,103马集镇,106尹集镇,119莲花镇,121新集镇,122黄泥湾镇,123刁祁镇,124北塬镇,200营滩乡,201掌子沟乡,202麻尼寺沟乡,204漠泥沟乡,208漫路乡,209榆林乡,210井沟东乡族乡,213坡头乡,214桥寺乡,215先锋乡,216河西乡,217安家坡东乡族乡,218南塬乡,220红台乡,223路盘乡,224民主乡\n622922:100附城镇,101苏集镇,108胭脂镇,112景古镇,113莲麓镇,200康丰乡,201虎关乡,202流川乡,203白王乡,204八松乡,205鸣鹿乡,206八丹乡,207上湾乡,210草滩乡,211五户乡\n622923:100刘家峡镇,101盐锅峡镇,102太极镇,103西河镇,104三塬镇,105岘塬镇,106陈井镇,107川城镇,108王台镇,109红泉镇,200关山乡,201徐顶乡,202三条岘乡,203坪沟乡,206新寺乡,207小岭乡,208杨塔乡\n622924:100城关镇,101三甲集镇,102祁家集镇,103庄窠集镇,104买家巷镇,105齐家镇,202水泉乡,203官坊乡,204阿力麻土东乡族乡\n622925:100城关镇,101三合镇,102三十里铺镇,103马家堡镇,105买家集镇,106松鸣镇,107陈家集镇,108新营镇,109罗家集镇,200梁家寺东乡族乡,203卜家庄乡,207新庄乡,209达浪乡\n622926:100锁南镇,101达板镇,103河滩镇,107那勒寺镇,118唐汪镇,119果园镇,120汪集镇,121龙泉镇,200春台乡,201柳树乡,202东塬乡,204坪庄乡,205百和乡,206关卜乡,208赵家乡,209五家乡,212沿岭乡,214凤山乡,215车家湾乡,219大树乡,220北岭乡,222考勒乡,223董岭乡\n622927:100吹麻滩镇,101大河家镇,108居集镇,113癿藏镇,114石塬镇,115安集镇,116银川镇,201刘集乡,203柳沟乡,204关家川乡,205胡林家乡,207寨子沟乡,209郭干乡,210徐扈家乡,211中咀岭乡,212小关乡,214铺川乡\n623001:001当周街道,002伊合昂街道,003坚木克尔街道,004通钦街道,100佐盖曼玛镇,101那吾镇,102勒秀镇,200卡加曼乡,201卡加道乡,202佐盖多玛乡\n623021:101城关镇,102新城镇,103冶力关镇,104羊永镇,105王旗镇,106古战镇,107洮滨镇,108八角镇,109流顺镇,110店子镇,111羊沙镇,201术布乡,203卓洛回族乡,204长川回族乡,209三岔乡,211石门乡\n623022:100柳林镇,101木耳镇,102扎古录镇,103喀尔钦镇,104藏巴哇镇,105纳浪镇,106洮砚镇,107阿子滩镇,108申藏镇,109完冒镇,110尼巴镇,204刀告乡,208恰盖乡,209康多乡,210杓哇土族乡\n623023:100城关镇,101大川镇,102峰迭镇,103立节镇,104东山镇,105曲告纳镇,106博峪镇,107巴藏镇,108憨班镇,109坪定镇,110果耶镇,111武坪镇,112大峪镇,113江盘镇,114拱坝镇,200曲瓦乡,209南峪乡,211八楞乡,213插岗乡\n623024:101电尕镇,102益哇镇,103旺藏镇,104腊子口镇,105洛大镇,201卡坝乡,202达拉乡,203桑坝乡,204尼傲乡,206阿夏乡,207多儿乡\n623025:101尼玛镇,102阿万仓镇,103齐哈玛镇,104曼日玛镇,105欧拉镇,106采日玛镇,202欧拉秀玛乡,204木西合乡\n623026:101郎木寺镇,102玛艾镇,103尕海镇,104西仓镇,105双岔镇,203拉仁关乡,205阿拉乡\n623027:100拉卜楞镇,101王格尔塘镇,102阿木去乎镇,103桑科镇,104甘加镇,105麻当镇,106博拉镇,107科才镇,203达麦乡,205曲奥乡,206唐尕昂乡,207扎油乡,208吉仓乡\n630102:001东关大街街道,002清真巷街道,003大众街街道,004周家泉街道,005火车站街道,006八一路街道,007林家崖街道,100乐家湾镇,101韵家口镇\n630103:001人民街街道,002南滩街道,003仓门街街道,004礼让街街道,005饮马街街道,006南川东路街道,007南川西路街道,100总寨镇\n630104:001西关大街街道,002古城台街道,003虎台街道,004胜利路街道,005兴海路街道,006文汇路街道,007通海路街道,100彭家寨镇\n630105:001朝阳街道,002小桥大街街道,003马坊街道,004火车西站街道,100大堡子镇,101二十里铺镇\n630106:001康川街道,100田家寨镇,101上新庄镇,102鲁沙尔镇,103甘河滩镇,104共和镇,105多巴镇,106拦隆口镇,107上五庄镇,108李家山镇,109西堡镇,200群加藏族乡,201土门关乡,202汉东回族乡,203大才回族乡,204海子沟乡\n630121:100桥头镇,101城关镇,102塔尔镇,103东峡镇,104黄家寨镇,105长宁镇,106景阳镇,107多林镇,108新庄镇,200青林乡,201青山乡,202逊让乡,203极乐乡,205宝库乡,206斜沟乡,207良教乡,208向化藏族乡,209桦林乡,210朔北藏族乡,212石山乡\n630123:100城关镇,101大华镇,201东峡乡,202日月藏族乡,203和平乡,204波航乡,205申中乡,207巴燕乡,208寺寨乡\n630202:001碾伯街道,002岗沟街道,101高庙镇,102瞿昙镇,103洪水镇,104雨润镇,105高店镇,106寿乐镇,200下营藏族乡,201城台乡,202峰堆乡,203达拉土族乡,204共和乡,205中岭乡,206李家乡,207芦花乡,208马营乡,209马厂乡,210中坝藏族乡,211蒲台乡\n630203:001平安街道,002小峡街道,102三合镇,200洪水泉回族乡,201石灰窑回族乡,202古城回族乡,203沙沟回族乡,204巴藏沟回族乡\n630222:100川口镇,101古鄯镇,102马营镇,103官亭镇,104巴州镇,105满坪镇,106李二堡镇,107峡门镇,200马场垣乡,201北山乡,202西沟乡,203总堡乡,204隆治乡,205大庄乡,206转导乡,207前河乡,208甘沟乡,209中川乡,210杏儿藏族乡,211核桃庄乡,212新民乡,213松树乡\n630223:001高寨街道,100威远镇,101丹麻镇,103南门峡镇,104加定镇,105塘川镇,106五十镇,107五峰镇,200红崖子沟乡,201哈拉直沟乡,202松多藏族乡,203东山乡,204东和乡,205东沟乡,206林川乡,207台子乡,208西山乡,209蔡家堡乡,210巴扎藏族乡\n630224:100巴燕镇,101群科镇,102牙什尕镇,103甘都镇,104扎巴镇,105昂思多镇,200雄先藏族乡,201查甫藏族乡,202二塘乡,203谢家滩乡,204德恒隆乡,205沙连堡乡,206阿什努乡,207石大仓乡,208初麻乡,209金源藏族乡,210塔加藏族乡\n630225:100积石镇,101白庄镇,102街子镇,200道帏藏族乡,201清水乡,202查汗都斯乡,203文都藏族乡,204尕楞藏族乡,205岗察藏族乡\n632221:100浩门镇,101青石嘴镇,102泉口镇,103东川镇,200皇城蒙古族乡,201苏吉滩乡,202北山乡,203西滩乡,204麻莲乡,205阴田乡,206仙米乡,207珠固乡\n632222:100八宝镇,101峨堡镇,102默勒镇,200扎麻什乡,201阿柔乡,202野牛沟乡,203央隆乡\n632223:100三角城镇,101西海镇,200金滩乡,201哈勒景蒙古族乡,202青海湖乡,203甘子河乡\n632224:100沙柳河镇,101哈尔盖镇,201伊克乌兰乡,202泉吉乡,203吉尔孟乡\n632301:100隆务镇,101保安镇,102多哇镇,200兰采乡,201双朋西乡,202扎毛乡,203黄乃亥乡,204曲库乎乡,205年都乎乡,206瓜什则乡,207加吾乡\n632322:100马克唐镇,101康杨镇,102坎布拉镇,200贾加乡,201措周乡,202昂拉乡,203能科乡,204当顺乡,205尖扎滩乡\n632323:100泽曲镇,102和日镇,105麦秀镇,106宁秀镇,203王家乡,206西卜沙乡,207多禾茂乡\n632324:100优干宁镇,101宁木特镇,202赛尔龙乡,203柯生乡,204多松乡,205托叶玛乡\n632521:100恰卜恰镇,101塘格木镇,102倒淌河镇,103龙羊峡镇,104江西沟镇,105黑马河镇,106石乃亥镇,201廿地乡,202沙珠玉乡,204铁盖乡,211切吉乡\n632522:100尕巴松多镇,101唐谷镇,200巴沟乡,203秀麻乡,204河北乡\n632523:101河阴镇,102河西镇,103拉西瓦镇,104常牧镇,201河东乡,203尕让乡,204新街回族乡\n632524:100子科滩镇,101河卡镇,102曲什安镇,200唐乃亥乡,202中铁乡,204龙藏乡,205温泉乡\n632525:100茫曲镇,101过马营镇,102森多镇,200沙沟乡,202茫拉乡,203塔秀乡\n632621:100大武镇,101拉加镇,200大武乡,201东倾沟乡,202雪山乡,203下大武乡,204当洛乡,205优云乡\n632622:100赛来塘镇,200多贡麻乡,201马可河乡,202吉卡乡,203达卡乡,204知钦乡,205江日堂乡,206亚尔堂乡,207灯塔乡\n632623:100柯曲镇,200上贡麻乡,201下贡麻乡,202岗龙乡,203江千乡,204青珍乡,205下藏科乡\n632624:100吉迈镇,200下红科乡,201上红科乡,202莫坝乡,203桑日麻乡,204特合土乡,205建设乡,206窝赛乡,207德昂乡,208满掌乡\n632625:100智青松多镇,200白玉乡,201哇尔依乡,202哇赛乡,203索乎日麻乡,204门堂乡\n632626:100玛查理镇,101花石峡镇,200黄河乡,201扎陵湖乡\n632701:001结古街道,002西杭街道,003扎西科街道,004新寨街道,101隆宝镇,102下拉秀镇,200仲达乡,201巴塘乡,202小苏莽乡,203上拉秀乡,204安冲乡\n632722:100萨呼腾镇,200查旦乡,201昂赛乡,202结多乡,203阿多乡,204苏鲁乡,206莫云乡,207扎青乡\n632723:100称文镇,101歇武镇,102扎朵镇,103清水河镇,104珍秦镇,200尕朵乡,201拉布乡\n632724:100加吉博洛镇,200索加乡,201扎河乡,202多彩乡,203治渠乡,205立新乡\n632725:100香达镇,201白扎乡,202娘拉乡,203毛庄乡,204觉拉乡,205东坝乡,206吉曲乡,207尕羊乡,208吉尼赛乡,209着晓乡\n632726:100约改镇,200巴干乡,202秋智乡,203叶格乡,204麻多乡,205曲麻河乡\n632801:001昆仑路街道,002金峰路街道,003河西街道,004黄河路街道,005西藏路街道,100郭勒木德镇,101唐古拉山镇,200大格勒乡,201乌图美仁乡\n632802:001火车站街道,002河东街道,003河西街道,100尕海镇,101怀头他拉镇,102柯鲁柯镇,200蓄集乡\n632803:100茫崖镇,101花土沟镇,102冷湖镇\n632821:100希里沟镇,101茶卡镇,102柯柯镇,103铜普镇\n632822:100察汗乌苏镇,101香日德镇,102夏日哈镇,103宗加镇,200热水乡,201香加乡,202沟里乡,203巴隆乡\n632823:100新源镇,101江河镇,102木里镇,200阳康乡,201织合玛乡,202龙门乡,203快尔玛乡,204苏里乡,205生格乡,206舟群乡\n640104:001凤凰北街街道,002解放西街街道,003文化街街道,004富宁街街道,005新华街街道,006玉皇阁北街街道,007前进街街道,008中山南街街道,009银古路街道,010胜利街街道,011丽景街街道,012星河街街道,100掌政镇,101大新镇,200通贵乡,201月牙湖乡\n640105:001西花园路街道,002北京西路街道,003文昌路街道,004朔方路街道,005宁华路街道,006贺兰山西路街道,007怀远路街道,100兴泾镇,101镇北堡镇\n640106:001满城北街街道,002黄河东路街道,003长城中路街道,004北京中路街道,005上海西路街道,006贺兰山中路街道,100良田镇,101丰登镇\n640121:001团结西路街道,100杨和镇,101李俊镇,102望远镇,103望洪镇,104闽宁镇,200胜利乡\n640122:001富兴街街道,100习岗镇,101金贵镇,102立岗镇,103洪广镇,200常信乡\n640181:001城区街道,100东塔镇,101郝家桥镇,102崇兴镇,103宁东镇,104马家滩镇,105临河镇,200梧桐树乡,201白土岗乡\n640202:001长胜街道,002朝阳街道,003人民路街道,004长城街道,005青山街道,006石炭井街道,007白芨沟街道,008沟口街道,010长兴街道,011锦林街道,100星海镇\n640205:001育才路街道,002南街街道,003中街街道,004北街街道,005河滨街街道,006火车站街道,100红果子镇,101尾闸镇,102园艺镇,200庙台乡,201礼和乡,202燕子墩乡\n640221:100城关镇,101黄渠桥镇,102宝丰镇,103头闸镇,104姚伏镇,105崇岗镇,106陶乐镇,200高庄乡,201灵沙乡,202渠口乡,203通伏乡,204高仁乡,205红崖子乡\n640302:100金积镇,101金银滩镇,102高闸镇,103扁担沟镇,104上桥镇,105古城镇,106金星镇,107胜利镇,200东塔寺乡,201板桥乡,202马莲渠乡,203郭家桥乡\n640303:001新民街道,100红寺堡镇,101太阳山镇,200大河乡,201新庄集乡,202柳泉乡\n640323:001盐州路街道,100花马池镇,101大水坑镇,102惠安堡镇,103高沙窝镇,200王乐井乡,201冯记沟乡,202青山乡,203麻黄山乡\n640324:100豫海镇,101河西镇,102韦州镇,103下马关镇,104预旺镇,105王团镇,106丁塘镇,201田老庄乡,202马高庄乡,203张家塬乡,204兴隆乡\n640381:001裕民街道,100小坝镇,101大坝镇,102青铜峡镇,103叶盛镇,104瞿靖镇,105峡口镇,106邵岗镇,107陈袁滩镇\n640402:001南关街道,002古雁街道,003北塬街道,100三营镇,103官厅镇,104开城镇,105张易镇,106彭堡镇,107头营镇,108黄铎堡镇,200中河乡,201河川乡,204炭山乡,205寨科乡\n640422:100吉强镇,101兴隆镇,102平峰镇,103将台堡镇,200新营乡,201红耀乡,202田坪乡,203马建乡,204震湖乡,205兴平乡,206西滩乡,207王民乡,208什字乡,209马莲乡,211硝河乡,212偏城乡,213沙沟乡,214白崖乡,215火石寨乡\n640423:100城关镇,101沙塘镇,102联财镇,200陈靳乡,201好水乡,202观庄乡,203杨河乡,204神林乡,205张程乡,206凤岭乡,207山河乡,208温堡乡,209奠安乡\n640424:100香水镇,101泾河源镇,102六盘山镇,200新民乡,201兴盛乡,202黄花乡,203大湾乡\n640425:100白阳镇,101王洼镇,102古城镇,103红河镇,200新集乡,201城阳乡,203冯庄乡,204小岔乡,205孟塬乡,206罗洼乡,207交岔乡,208草庙乡\n640502:100滨河镇,101文昌镇,102东园镇,103柔远镇,104镇罗镇,105宣和镇,106永康镇,107常乐镇,108迎水桥镇,109兴仁镇,200香山乡\n640521:100宁安镇,101鸣沙镇,102石空镇,103新堡镇,104恩和镇,105大战场镇,200舟塔乡,201白马乡,202余丁乡,204喊叫水乡,205徐套乡,206太阳梁乡\n640522:100海城镇,101李旺镇,103西安镇,104三河镇,105七营镇,200史店乡,201树台乡,202关桥乡,206高崖乡,207郑旗乡,208贾塘乡,209曹洼乡,210九彩乡,211李俊乡,212红羊乡,213关庄乡,214甘城乡\n650102:002燕儿窝街道,003胜利路街道,004团结路街道,005解放南路街道,006新华南路街道,007和平路街道,008解放北路街道,009幸福路街道,010东门街道,011新华北路街道,012青年路街道,013碱泉街道,014延安路街道,015红雁街道,016南草滩街道,017东泉路街道,018黑甲山街道,019二道桥街道,020大湾街道,021赛马场街道,022南湾街街道\n650103:001长江路街道,002和田街街道,003扬子江路街道,004友好南路街道,005友好北路街道,006八一街道,007炉院街街道,008西山街道,009雅玛里克山街道,010红庙子街道,012平顶山街道,013长胜东街道,016骑马山街道,017环卫路街道,018仓房沟街道,100永丰镇\n650104:001北京路街道,002二工街道,003三工街道,004石油新村街道,005迎宾路街道,006喀什东路街道,009南纬路街道,010杭州路街道,011天津路街道,012银川路街道,013高新街街道,014长春中路街道,017友谊路街道,019百园路街道,021正扬路街道,022鲤鱼山街道,023天山机场街道,100安宁渠镇,200二工乡,201地窝堡乡,202六十户乡,203青格达湖乡\n650105:001水磨沟街道,002六道湾街道,003苇湖梁街道,004八道湾街道,005新民路街道,006南湖南路街道,007南湖北路街道,008七道湾街道,009榆树沟街道,010石人子沟街道,011振安街街道,012华光街街道,013水塔山街道,014龙盛街街道,015河马泉街道\n650106:001头屯河街道,002火车西站街道,003王家沟街道,005北站西路街道,016中亚南路街道,017中亚北路街道,018北站东路街道,019嵩山街街道,020高铁街道,021白鸟湖街道,022西湖街道\n650107:001乌拉泊街道,002艾维尔沟街道,003盐湖街道,004柴窝堡街道,100达坂城镇,200东沟乡,201西沟乡,202阿克苏乡\n650109:001石化街道,002地磅街道,003卡子湾街道,004古牧地东路街道,005古牧地西路街道,006米东南路街道,007永祥街街道,008广兴街街道,100古牧地镇,101铁厂沟镇,102长山子镇,103羊毛工镇,104三道坝镇,200芦草沟乡,300柏杨河哈萨克族乡\n650121:100水西沟镇,102板房沟镇,207萨尔达坂乡,208甘沟乡,213托里乡\n650202:001金山路街道,002西宁路街道,003新北区街道\n650203:001天山路街道,002胜利路街道,003昆仑路街道,004银河路街道,006五五新镇街道,007迎宾街道,008古海街道,200小拐乡\n650204:001中兴路街道,002三平路街道,003金龙镇街道\n650205:001柳树街街道,100乌尔禾镇\n650402:001老城路街道,002高昌路街道,003葡萄沟街道,100七泉湖镇,101大河沿镇,102亚尔镇,103葡萄镇,104艾丁湖镇,105火焰山镇,202恰特喀勒乡,204三堡乡,205胜金乡\n650421:100鄯善镇,101七克台镇,102鄯善火车站镇,103连木沁镇,104鲁克沁镇,105迪坎镇,106辟展镇,201东巴扎回族乡,202吐峪沟乡,203达朗坎乡\n650422:100托克逊镇,101库米什镇,102克尔碱镇,103阿乐惠镇,104伊拉湖镇,105夏镇,106博斯坦镇,107石泉镇,201郭勒布依乡\n650502:001东河街道,002西河街道,003城北街道,004丽园街道,005石油新城街道,100雅满苏镇,101七角井镇,102星星峡镇,103二堡镇,104五堡镇,105陶家宫镇,106三道岭镇,200沁城乡,201乌拉台哈萨克族乡,202双井子乡,203大泉湾乡,205回城乡,206花园乡,207南湖乡,209德外里都如克哈萨克族乡,210西山乡,211天山乡,212白石头乡,214柳树沟乡\n650521:100巴里坤镇,101博尔羌吉镇,102大河镇,103奎苏镇,104三塘湖镇,200萨尔乔克乡,201海子沿乡,202下涝坝乡,205石人子乡,206花园乡,208大红柳峡乡,209八墙子乡\n650522:100伊吾镇,101淖毛湖镇,102盐池镇,201苇子峡乡,202下马崖乡,204吐葫芦乡,205前山哈萨克族乡\n652301:001宁边路街道,002延安北路街道,003北京南路街道,004绿洲路街道,005中山路街道,016建国路街道,101硫磺沟镇,102三工镇,103榆树沟镇,104六工镇,105二六工镇,106大西渠镇,107滨湖镇,108佃坝镇,204庙尔沟乡,205阿什里哈萨克族乡\n652302:001博峰街道,002阜新街道,004准东街道,005石油基地街道,100甘河子镇,101城关镇,102九运街镇,103滋泥泉子镇,200三工河哈萨克族乡,201上户沟哈萨克族乡,202水磨沟乡\n652323:100呼图壁镇,101大丰镇,102雀尔沟镇,103二十里店镇,104园户村镇,105五工台镇,201石梯子哈萨克族乡\n652324:100玛纳斯镇,101乐土驿镇,102包家店镇,103凉州户镇,104北五岔镇,105六户地镇,106兰州湾镇,201广东地乡,202清水河哈萨克族乡,203塔西河哈萨克族乡,204旱卡子滩哈萨克族乡\n652325:100奇台镇,101老奇台镇,102半截沟镇,103吉布库镇,104东湾镇,105西地镇,106碧流河镇,107三个庄子镇,108西北湾镇,109芨芨湖镇,202坎尔孜乡,203五马场哈萨克族乡,204古城乡,205乔仁哈萨克族乡,206七户乡,208大泉塔塔尔族乡\n652327:100吉木萨尔镇,101三台镇,102泉子街镇,103北庭镇,104二工镇,105大有镇,106五彩湾镇,202庆阳湖乡,203老台乡,205新地乡\n652328:100木垒镇,103西吉尔镇,104东城镇,105新户镇,200英格堡乡,205照壁山乡,209大南沟乌孜别克族乡,210雀仁乡,211白杨河乡,212大石头乡,213博斯坦乡\n652701:001青得里街道,002顾里木图街道,005南城区街道,006克尔根卓街道,007青达拉街道,100小营盘镇,101达勒特镇,102乌图布拉格镇,103青得里镇,201贝林哈日莫墩乡\n652702:002阿拉套街道,100艾比湖镇\n652722:100精河镇,101大河沿子镇,102托里镇,103托托镇,200茫丁乡\n652723:100博格达尔镇,101哈日布呼镇,102安格里格镇,201查干屯格乡,202扎勒木特乡,203塔秀乡\n652801:001团结街道,002萨依巴格街道,003天山街道,004新城街道,005建设街道,006梨香街道,007朝阳街道,008思源街道,009文华街道,010康都街道,011鸿雁街道,012丝路街道,013腾飞街道,014永乐街道,100塔什店镇,101上户镇,102西尼尔镇,103哈拉玉宫镇,104渠犁镇,200铁克其乡,201恰尔巴格乡,202英下乡,203兰干乡,204和什力克乡,206阿瓦提乡,207托布力其乡,208普惠乡\n652822:100轮台镇,101轮南镇,102群巴克镇,103阳霞镇,201哈尔巴克乡,202野云沟乡,203阿克萨来乡,204塔尔拉克乡,205草湖乡,206铁热克巴扎乡,207策大雅乡\n652823:100尉犁镇,101团结镇,102兴平镇,200塔里木乡,203墩阔坦乡,204喀尔曲尕乡,205阿克苏甫乡,206古勒巴格乡\n652824:100若羌镇,101依吞布拉克镇,102罗布泊镇,103瓦石峡镇,104铁干里克镇,201吾塔木乡,203铁木里克乡,204祁曼塔格乡\n652825:100且末镇,101奥依亚依拉克镇,102塔提让镇,103塔中镇,104阿羌镇,105阿热勒镇,201琼库勒乡,202托格拉克勒克乡,203巴格艾日克乡,204英吾斯塘乡,205阿克提坎墩乡,206阔什萨特玛乡,209库拉木勒克乡\n652826:100焉耆镇,101七个星镇,102永宁镇,103四十里城子镇,200北大渠乡,201五号渠乡,203查汗采开乡,204包尔海乡\n652827:100和静镇,101巴仑台镇,102巴润哈尔莫墩镇,103哈尔莫墩镇,104巴音布鲁克镇,105巩乃斯镇,106乃门莫敦镇,107协比乃尔布呼镇,203克尔古提乡,204阿拉沟乡,205额勒再特乌鲁乡,206巴音郭楞乡\n652828:100特吾里克镇,101塔哈其镇,102曲惠镇,200乌什塔拉回族乡,203苏哈特乡,204乃仁克尔乡,205新塔热乡\n652829:100博湖镇,101本布图镇,102乌兰再格森镇,200塔温觉肯乡,203才坎诺尔乡,204查干诺尔乡,205博斯腾湖乡\n652901:001兰干街道,002英巴扎街道,003红桥街道,004新城街道,005南城街道,006柯柯牙街道,007多浪街道,100喀拉塔勒镇,101阿依库勒镇,102依干其镇,103柳源镇,201拜什吐格曼乡,202托普鲁克乡,203库木巴什乡\n652902:001热斯坦街道,002萨克萨克街道,003新城街道,004东城街道,005城南街道,006兴化街道,100乌恰镇,101阿拉哈格镇,102齐满镇,103墩阔坦镇,104牙哈镇,105乌尊镇,106伊西哈拉镇,107雅克拉镇,108塔里木镇,200玉奇吾斯塘乡,201比西巴格乡,202哈尼喀塔木乡,203阿克吾斯塘乡,204阿格乡\n652922:100温宿镇,101吐木秀克镇,102克孜勒镇,103阿热勒镇,104佳木镇,200托乎拉乡,202恰格拉克乡,204依希来木其乡,206古勒阿瓦提乡,207博孜墩柯尔克孜族乡\n652924:100沙雅镇,101托依堡勒迪镇,102红旗镇,103英买力镇,104哈德墩镇,105古勒巴格镇,106海楼镇,107塔兴镇,205努尔巴格乡,206塔里木乡,207盖孜库木乡,208央塔克协海尔乡\n652925:100新和镇,101尤鲁都斯巴格镇,102依其艾日克镇,103塔什艾日克镇,104排先拜巴扎镇,105玉奇喀特镇,106永和镇,203渭干乡,205塔木托格拉克乡\n652926:100拜城镇,101铁热克镇,102察尔齐镇,103赛里木镇,104康其镇,200黑英山乡,201克孜尔乡,203托克逊乡,204亚吐尔乡,206布隆乡,207米吉克乡,208温巴什乡,209大桥乡,210老虎台乡\n652927:100乌什镇,101阿合雅镇,102依麻木镇,103阿克托海镇,201亚科瑞克乡,202阿恰塔格乡,205英阿瓦提乡,206亚曼苏柯尔克孜族乡,207奥特贝希乡\n652928:100阿瓦提镇,101乌鲁却勒镇,102拜什艾日克镇,103塔木托格拉克镇,104英艾日克镇,105阿依巴格镇,106三河镇,203多浪乡,204巴格托格拉克乡\n652929:100柯坪镇,101盖孜力克镇,102阿恰勒镇,201玉尔其乡,203启浪乡\n653001:001幸福街道,002光明街道,003新城街道,100上阿图什镇,101松他克镇,102阿扎克镇,202阿湖乡,204格达良乡,205哈拉峻乡,206吐古买提乡\n653022:100阿克陶镇,101奥依塔克镇,102克孜勒陶镇,103恰尔隆镇,104玉麦镇,201皮拉勒乡,202巴仁乡,203喀热开其克乡,204加马铁热克乡,205木吉乡,206布伦口乡,210塔尔塔吉克族乡\n653023:100阿合奇镇,200库兰萨日克乡,201色帕巴依乡,202苏木塔什乡,203哈拉奇乡,204哈拉布拉克乡\n653024:100乌恰镇,101康苏镇,102巴音库鲁提镇,200乌鲁克恰提乡,201吾合沙鲁乡,202膘尔托阔依乡,203黑孜苇乡,204托云乡,205铁列克乡,207波斯坦铁列克乡,208吉根乡\n653101:001恰萨街道,002亚瓦格街道,003吾斯塘博依街道,005库木代尔瓦扎街道,006东湖街道,007西域大道街道,008西公园街道,009迎宾大道街道,010和谐街道,011学府街道,100夏马勒巴格镇,101乃则尔巴格镇,102兰干镇,202多来特巴格乡,203浩罕乡,204色满乡,205荒地乡,206帕哈太克里乡,207伯什克然木乡,208阿瓦提乡,209英吾斯坦乡,210阿克喀什乡,211红河乡,212太平乡,213广济乡\n653121:100托克扎克镇,102吾库萨克镇,103乌帕尔镇,104石园镇,105辽园镇,201塔什米里克乡,202铁日木乡,203布拉克苏乡,211木什乡\n653122:100疏勒镇,101罕南力克镇,102牙甫泉镇,103锦安镇,203巴合齐乡,205英尔力克乡,206库木西力克乡,207塔尕尔其乡,208艾尔木东乡,209阿拉力乡,210阿拉甫乡,211英阿瓦提乡\n653123:100英吉沙镇,101乌恰镇,102芒辛镇,103萨罕镇,200城关乡,201乔勒潘乡,202龙甫乡,204色提力乡,206英也尔乡,207克孜勒乡,208托普鲁克乡,209苏盖提乡,211艾古斯乡,212依格孜也尔乡\n653124:100泽普镇,101奎依巴格镇,200波斯喀木乡,201依玛乡,202古勒巴格乡,203赛力乡,204依克苏乡,205图呼其乡,206奎依巴格乡,207阿克塔木乡,208阿依库勒乡,209布依鲁克塔吉克族乡,210桐安乡,400奎依巴格区公所\n653125:001叶尔羌街道,002城中街道,003城东街道,004城西街道,005城北街道,100莎车镇,101恰热克镇,102艾力西湖镇,103荒地镇,104阿瓦提镇,105白什坎特镇,106依盖尔其镇,107古勒巴格镇,108米夏镇,109托木吾斯塘镇,110塔尕尔其镇,111乌达力克镇,112阿拉买提镇,113阿扎特巴格镇,114广安镇,201阿热勒乡,202恰尔巴格乡,204英吾斯塘乡,206阿尔斯兰巴格乡,207孜热甫夏提塔吉克族乡,208亚喀艾日克乡,209喀群乡,210霍什拉甫乡,211达木斯乡,213伊什库力乡,214拍克其乡,216阔什艾日克乡,217墩巴格乡,220巴格阿瓦提乡,221喀拉苏乡\n653126:100喀格勒克镇,101恰尔巴格镇,102乌夏克巴什镇,103阿克塔什镇,104金果镇,105依提木孔镇,106白杨镇,107伯西热克镇,108河园镇,109新华镇,110宝玉镇,111永康镇,112玉叶镇,200洛克乡,202铁提乡,204吐古其乡,205江格勒斯乡,207巴仁乡,208乌吉热克乡,209夏合甫乡,210依力克其乡,212宗朗乡,213柯克亚乡,215棋盘乡\n653127:100麦盖提镇,101巴扎结米镇,201希依提墩乡,202央塔克乡,203吐曼塔勒乡,204尕孜库勒乡,205克孜勒阿瓦提乡,206库木库萨尔乡,207昂格特勒克乡,208库尔玛乡\n653128:100岳普湖镇,101艾西曼镇,102铁热木镇,103也克先拜巴扎镇,200岳普湖乡,203阿其克乡,204色也克乡,206巴依阿瓦提乡,207阿洪鲁库木乡\n653129:100巴仁镇,101西克尔库勒镇,102夏普吐勒镇,103卧里托格拉克镇,104克孜勒博依镇,105和夏阿瓦提镇,106英买里镇,107居仁镇,200铁日木乡,205米夏乡,208克孜勒苏乡,209古勒鲁克乡,210玉代克力克乡\n653130:100巴楚镇,101色力布亚镇,102阿瓦提镇,103三岔口镇,200恰尔巴格乡,201多来提巴格乡,202阿纳库勒乡,203夏玛勒乡,204阿克萨克马热勒乡,205阿拉格尔乡,206琼库尔恰克乡,207英吾斯塘乡\n653131:100塔什库尔干镇,101塔吉克阿巴提镇,200塔什库尔干乡,201塔合曼乡,202科克亚尔柯尔克孜族乡,203提孜那甫乡,204达布达尔乡,205马尔洋乡,206瓦恰乡,207班迪尔乡,208库科西鲁格乡,210大同乡,212布伦木沙乡\n653201:001奴尔巴格街道,002古江巴格街道,003古勒巴格街道,004纳尔巴格街道,005玉河街道,100拉斯奎镇,101玉龙喀什镇,102吐沙拉镇,200肖尔巴格乡,201伊里其乡,202古江巴格乡,204吉亚乡,205阿克恰勒乡\n653221:100巴格其镇,101罕艾日克镇,103百和镇,202英阿瓦提乡,203英艾日克乡,204布扎克乡,205拉依喀乡,206朗如乡,207塔瓦库勒乡,208伊斯拉木阿瓦提乡,209色格孜库勒乡,210喀什塔什乡,211吾宗肖乡\n653222:100喀拉喀什镇,101扎瓦镇,102奎牙镇,103喀尔赛镇,104普恰克其镇,203阿克萨拉依乡,204乌尔其乡,205托胡拉乡,206萨依巴格乡,207加汗巴格乡,209芒来乡,210阔依其乡,211雅瓦乡,212吐外特乡,213英也尔乡,214喀瓦克乡\n653223:100固玛镇,101杜瓦镇,102赛图拉镇,103木吉镇,104阔什塔格镇,105桑株镇,106科克铁热克镇,201克里阳乡,205乔达乡,206木奎拉乡,207藏桂乡,208皮亚勒玛乡,209皮西那乡,210巴什兰干乡,211垴阿巴提塔吉克族乡,212康克尔柯尔克孜族乡\n653224:100洛浦镇,101山普鲁镇,102杭桂镇,103恰尔巴格镇,104多鲁镇,201布亚乡,206纳瓦乡,207拜什托格拉克乡,208阿其克乡\n653225:100策勒镇,101固拉合玛镇,200策勒乡,202达玛沟乡,203恰哈乡,204乌鲁克萨依乡,205奴尔乡,206博斯坦乡\n653226:100木尕拉镇,101先拜巴扎镇,200加依乡,201科克亚乡,202阿热勒乡,203阿日希乡,204兰干乡,205斯也克乡,206托格日尕孜乡,207喀拉克尔乡,208奥依托格拉克乡,209阿羌乡,210英巴格乡,211希吾勒乡,212达里雅布依乡\n653227:100尼雅镇,200尼雅乡,201若克雅乡,202萨勒吾则克乡,203叶亦克乡,204安迪尔乡,205亚瓦通古孜乡\n654002:001萨依布依街道,002墩买里街道,003伊犁河路街道,004喀赞其街道,005都来提巴格街道,006琼科瑞克街道,007艾兰木巴格街道,008解放路街道,009北京路街道,010上海路街道,011重庆路街道,012宁远街道,013伊水街道,100巴彦岱镇,101潘津镇,102英也尔镇,103达达木图镇,104胡地亚于孜镇,105阿热吾斯塘镇,201汉宾乡,202塔什库勒克乡,203喀尔墩乡,204托格拉克乡,205克伯克于孜乡\n654003:001团结路街道,002乌鲁木齐东路街道,003北京路街道,004乌鲁木齐西路街道,005火车站街道,006北京西路街道,200开干齐乡\n654004:001卡拉苏街道,002亚欧西路街道,003亚欧东路街道,004工业园区街道,005兴城街道,200伊车嘎善锡伯族乡\n654021:100吉里于孜镇,101墩麻扎镇,102英塔木镇,104巴依托海镇,106萨木于孜镇,107喀什镇,108维吾尔玉其温镇,109温亚尔镇,201吐鲁番于孜乡,202喀拉亚尕奇乡,205愉群翁回族乡,212麻扎乡,214阿乌利亚乡,215曲鲁海乡,216武功乡,217萨地克于孜乡\n654022:100察布查尔镇,101爱新色里镇,102孙扎齐牛录镇,103加尕斯台镇,104琼博拉镇,105绰霍尔镇,106海努克镇,200堆齐牛录乡,203纳达齐牛录乡,204扎库齐牛录乡,205米粮泉回族乡,206坎乡,207阔洪奇乡\n654023:100水定镇,101清水河镇,102芦草沟镇,103惠远镇,104萨尔布拉克镇,105兰干镇,106大西沟镇,201三道河乡,204三宫回族乡\n654024:100巩留镇,101阿克吐别克镇,102库尔德宁镇,103阿尕尔森镇,104东买里镇,105提克阿热克镇,201吉尔格郎乡,204塔斯托别乡\n654025:100新源镇,102阿热勒托别镇,103塔勒德镇,104那拉提镇,105肖尔布拉克镇,106喀拉布拉镇,107阿勒玛勒镇,108坎苏镇,204吐尔根乡\n654026:100昭苏镇,101喀夏加尔镇,102阿克达拉镇,103喀拉苏镇,104洪纳海镇,105乌尊布拉克镇,106萨尔阔布镇,206察汗乌苏蒙古族乡,207夏特柯尔克孜族乡,208胡松图喀尔逊蒙古族乡\n654027:100特克斯镇,101乔拉克铁热克镇,102喀拉达拉镇,103齐勒乌泽克镇,104喀拉托海镇,105科克苏镇,200呼吉尔特蒙古族乡,203阔克铁热克柯尔克孜族乡\n654028:100尼勒克镇,101木斯镇,102乌拉斯台镇,103乌赞镇,104克令镇,200苏布台乡,201喀拉苏乡,202加哈乌拉斯台乡,204科克浩特浩尔蒙古族乡,207喀拉托别乡,208胡吉尔台乡\n654201:001和平街道,002杜别克街道,003新城街道,100二工镇,101恰夏镇,102博孜达克镇,200喀拉哈巴克乡,202阿西尔达斡尔族乡,203阿不都拉乡,204也门勒乡\n654202:001新市区街道,002南苑街道,003西城区街道,004虹桥街道,005奎河街道,100白杨沟镇,101哈图布呼镇,102皇宫镇,103车排子镇,104甘河子镇,105百泉镇,106四棵树镇,107古尔图镇,108西湖镇,109西大沟镇,200八十四户乡,201夹河子乡,202九间楼乡,203石桥乡,204头台乡,205吉尔格勒特郭楞蒙古族乡,206塔布勒合特蒙古族乡\n654203:001桃园街道,002团结街道,003书香街道,004凯旋街道,101四道河子镇,102老沙湾镇,103乌兰乌苏镇,104安集海镇,105东湾镇,106西戈壁镇,107柳毛湾镇,108金沟河镇,200商户地乡,201大泉乡,202博尔通古乡\n654221:100额敏镇,101玉什喀拉苏镇,102杰勒阿尕什镇,103上户镇,104玛热勒苏镇,105喀拉也木勒镇,200郊区乡,202额玛勒郭楞蒙古族乡,207喇嘛昭乡,208霍吉尔特蒙古族乡,209二道桥乡\n654224:100托里镇,101铁厂沟镇,102庙尔沟镇,103哈图镇,201多拉特乡,202乌雪特乡,203库普乡,204阿克别里斗乡\n654225:100哈拉布拉镇,101吉也克镇,200哈拉布拉乡,201新地乡,202阿勒腾也木勒乡,204江格斯乡\n654226:100和布克赛尔镇,101和什托洛盖镇,200夏孜盖乡,201铁布肯乌散乡,202查干库勒乡,203巴音敖瓦乡,204莫特格乡,205查和特乡\n654301:001金山路街道,002解放路街道,003团结路街道,004恰秀路街道,100北屯镇,101阿苇滩镇,102红墩镇,103切木尔切克镇,104阿拉哈克镇,202汗德尕特蒙古族乡,203拉斯特乡,204喀拉希力克乡,205萨尔胡松乡,206巴里巴盖乡,207切尔克齐乡\n654321:100布尔津镇,101冲乎尔镇,102窝依莫克镇,103阔斯特克镇,201杜来提乡,204也格孜托别乡,205禾木喀纳斯蒙古族乡\n654322:100库额尔齐斯镇,101可可托海镇,102恰库尔图镇,103喀拉通克镇,104杜热镇,200吐尔洪乡,202库尔特乡,203克孜勒希力克乡,204铁买克乡,205喀拉布勒根乡\n654323:100福海镇,101喀拉玛盖镇,102解特阿热勒镇,201阔克阿尕什乡,202齐干吉迭乡,204阿尔达乡\n654324:100阿克齐镇,101萨尔布拉克镇,102齐巴尔镇,103库勒拜镇,200萨尔塔木乡,201加依勒玛乡,204铁热克提乡\n654325:100青河镇,101塔克什肯镇,102阿热勒托别镇,103阿热勒镇,104阿格达拉镇,202萨尔托海乡,203查干郭勒乡,204阿尕什敖包乡\n654326:100托普铁热克镇,101吉木乃镇,102喀尔交镇,103乌拉斯特镇,201托斯特乡,202恰勒什海乡,204别斯铁热克乡\n659001:001新城街道,002向阳街道,003红山街道,004老街街道,005东城街道,100石总场北泉镇,101石河子镇,400一二一团,401一三三团,402一三四团,403一三六团,404一四一团,405一四二团,406一四三团,407一四四团,408一四七团,409一四八团,410一四九团,411一五〇团,412一五二团\n659002:001幸福路街道,002金银川路街道,003青松路街道,004南口街道,100一团金银川镇,101六团双城镇,102五团沙河镇,103四团永宁镇,104二团新井子镇,105三团甘泉镇,106十一团花桥镇,107十三团幸福镇,108十四团金杨镇,109七团玛滩镇,110八团塔门镇,111九团梨花镇,112十团昌安镇,113十二团塔南镇,114十六团新开岭镇,201托喀依乡\n659003:001锦绣街道,002前海街道,003永安坝街道,100四十一团草湖镇,101四十二团龙口镇,102四十五团前海镇,103四十六团永兴镇,104五十四团兴安镇,105伽师总场嘉和镇,106四十八团河东镇,107五十团夏河镇,108四十四团永安镇,109四十九团海安镇,110五十一团唐驿镇,111五十三团金胡杨镇,112东风农场东风镇,113叶城二牧场杏花镇,114托云牧场兴边镇,115红旗农场红石榴镇\n659004:001军垦路街道,002青湖路街道,003人民路街道,100一〇二团梧桐镇,101一〇三团蔡家湖镇,102一〇一团青湖镇,400一〇五团,401一〇六团,402北塔山牧场,403新湖农场,404六运湖农场,405芳草湖农场,406奇台农场,407红旗农场,408土墩子农场,409军户农场,410共青团农场\n659005:001天骄街道,002龙疆街道,003军垦街道,100一八三团双渠镇,101一八七团丰庆镇,102一八八团海川镇,400一八一团,401一八二团,402一八四团,403一八五团,404一八六团\n659006:001迎宾街道,100二十九团博古其镇,101三十团双丰镇,102二十二团河畔镇,103二十四团高桥镇,104二十七团天湖镇,105二二三团开泽镇,106三十六团米兰镇,107三十七团金山镇,108三十八团南屯镇,109二十一团开来镇,110二十五团西海镇,111三十一团罗杨镇,112三十三团营盘镇,113三十四团蒲昌镇\n659007:001明珠街道,100八十一团双桥镇,101八十四团石峪镇,102八十六团博河镇,103九十团双乐镇,104八十九团友谊镇,400八十三团,401八十七团,402八十八团,403九十一团\n659008:001金山街道,002花城街道,100六十三团榆树庄镇,101六十四团苇湖镇,102六十八团长丰镇,103六十六团金梁镇,104六十七团金屯镇,400六十一团,401六十二团,402六十九团,403七十团,404七十一团,405七十二团,406七十三团,407七十四团,408七十五团,409七十六团,410七十七团,411七十八团,412七十九团\n659009:001玉都街道,100四十七团老兵镇,101皮山农场昆泉镇,102一牧场昆牧镇,103二二五团玉泉镇,104二二四团玉园镇\n659010:001胡杨街道,100一三〇团共青镇,400一二三团,401一二四团,402一二五团,403一二六团,404一二七团,405一二八团,406一二九团,407一三一团,408一三七团,409奎东农场\n659011:100红星一场二道湖镇,101红星四场骆驿镇,102黄田农场黄田镇,400红星二场,401红山农场,402淖毛湖农场,403火箭农场,404柳树泉农场\n659012:100一六一团小白杨镇,101一六三团富兴镇,102一六四团金玉镇,103一六五团锦绣镇,401一六二团,405一六六团,406一六七团,407一六八团,408一七〇团,409团结农场";
var _M0FPB4seed = _M0FPB12random__seed();
const _tmp = _M0MP28Cici02216cnaddr8TrieNode3new();
const _bind = [];
var _M0FP28Cici02216cnaddr19standard__gazetteer = new _M0TP28Cici02216cnaddr9Gazetteer(_tmp, _M0MPB3Map3MapGsRP28Cici02216cnaddr6RegionE(new _M0TPB9ArrayViewGUsRP28Cici02216cnaddr6RegionEE(_bind, 0, 0), undefined), false);
var _M0FP28Cici02216cnaddr17normalize__adcodeN6recordS4053 = new _M0TPC16string10StringView("000000", 0, 6);
var _M0FP28Cici02216cnaddr17level__of__adcodeN6recordS4021 = new _M0TPC16string10StringView("0000", 0, 4);
var _M0FP28Cici02216cnaddr17level__of__adcodeN6recordS4022 = new _M0TPC16string10StringView("00", 0, 2);
var _M0MPC16string10StringView4findN6constrS876 = 0;
var _M0FPC28internal7strconv17parse__scientificN8exp__numS3030 = 0n;
var _M0FP28Cici02216cnaddr15build__registryN6recordS4036 = new _M0TPC16string10StringView("\n", 0, 1);
var _M0FP28Cici02216cnaddr15build__registryN6recordS4037 = new _M0TPC16string10StringView(",", 0, 1);
var _M0FP28Cici02216cnaddr8registry = _M0FP28Cici02216cnaddr15build__registry(_M0FP28Cici02216cnaddr16divisions__table);
var _M0FP28Cici02216cnaddr17is__generic__nameN6recordS3952 = new _M0TPC16string10StringView("|", 0, 1);
var _M0FP28Cici02216cnaddr18is__everyday__wordN6recordS3955 = new _M0TPC16string10StringView("|", 0, 1);
var _M0FP28Cici02216cnaddr19aliases__of__formerN6recordS4024 = new _M0TPC16string10StringView("市", 0, 1);
var _M0FP28Cici02216cnaddr13ethnic__namesN6recordS3838 = new _M0TPC16string10StringView("|", 0, 1);
var _M0FP28Cici02216cnaddr13ethnic__namesN5namesS3839 = "蒙古|回|藏|维吾尔|苗|彝|壮|布依|朝鲜|满|侗|瑶|白|土家|哈尼|哈萨克|傣|黎|傈僳|佤|畲|拉祜|水|东乡|纳西|景颇|柯尔克孜|土|达斡尔|仫佬|羌|布朗|撒拉|毛南|仡佬|锡伯|阿昌|普米|塔吉克|怒|乌孜别克|俄罗斯|鄂温克|德昂|保安|裕固|京|塔塔尔|独龙|鄂伦春|赫哲|门巴|珞巴|基诺|高山";
const out = new _M0TPB5ArrayGsE(["各族"], 1);
const _it = _M0MPC16string6String5split(_M0FP28Cici02216cnaddr13ethnic__namesN5namesS3839, _M0FP28Cici02216cnaddr13ethnic__namesN6recordS3838);
while (true) {
  const _bind$2 = _M0MPB4Iter4nextGUsRPC14json4JsonEE(_it);
  if (_bind$2 === undefined) {
    break;
  } else {
    const _Some = _bind$2;
    const _name = _Some;
    const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    _M0MPB13StringBuilder13write__objectGRPC16string10StringViewE(_string_builder, _name);
    const _p = "族";
    _string_builder.val = `${_string_builder.val}${_p}`;
    _M0MPC15array5Array4pushGRP28Cici02216cnaddr5AliasE(out, _string_builder.val);
    if ((_name.end - _name.start | 0) > 1) {
      _M0MPC15array5Array4pushGRP28Cici02216cnaddr5AliasE(out, _M0MPC16string10StringView9to__owned(_name));
    }
    continue;
  }
}
_M0MPC15array5Array13sort__by__keyGsiE(out, (name) => -name.length | 0);
var _M0FP28Cici02216cnaddr13ethnic__names = out;
var _M0FP28Cici02216cnaddr26special__province__aliasesN5tupleS3834 = { _0: "广西壮族自治区", _1: "广西" };
var _M0FP28Cici02216cnaddr26special__province__aliasesN5tupleS3835 = { _0: "新疆维吾尔自治区", _1: "新疆" };
var _M0FP28Cici02216cnaddr26special__province__aliasesN5tupleS3836 = { _0: "宁夏回族自治区", _1: "宁夏" };
var _M0FP28Cici02216cnaddr26special__province__aliasesN7_2abindS3837 = [_M0FP28Cici02216cnaddr26special__province__aliasesN5tupleS3834, _M0FP28Cici02216cnaddr26special__province__aliasesN5tupleS3835, _M0FP28Cici02216cnaddr26special__province__aliasesN5tupleS3836];
var _M0FP28Cici02216cnaddr26special__province__aliases = _M0MPB3Map3MapGssE(new _M0TPB9ArrayViewGUssEE(_M0FP28Cici02216cnaddr26special__province__aliasesN7_2abindS3837, 0, 3), undefined);
var _M0FP28Cici02216cnaddr11aliases__ofN6recordS3968 = new _M0TPC16string10StringView("自治区", 0, 3);
var _M0FP28Cici02216cnaddr11aliases__ofN6recordS3969 = new _M0TPC16string10StringView("自治州", 0, 3);
var _M0FP28Cici02216cnaddr11aliases__ofN6recordS3970 = new _M0TPC16string10StringView("市", 0, 1);
var _M0FP28Cici02216cnaddr11aliases__ofN6recordS3971 = new _M0TPC16string10StringView("地区", 0, 2);
var _M0FP28Cici02216cnaddr11aliases__ofN6recordS3972 = new _M0TPC16string10StringView("盟", 0, 1);
var _M0FP28Cici02216cnaddr11aliases__ofN6recordS3973 = new _M0TPC16string10StringView("自治县", 0, 3);
var _M0FP28Cici02216cnaddr11aliases__ofN6recordS3974 = new _M0TPC16string10StringView("自治旗", 0, 3);
var _M0FP28Cici02216cnaddr11aliases__ofN6recordS3975 = new _M0TPC16string10StringView("市", 0, 1);
var _M0FPC28internal7strconv20parse__int64_2einnerN6recordS3164 = new _M0TPC16string10StringView("", 0, 0);
var _M0FP28Cici02216cnaddr16retired__recordsN6recordS3848 = new _M0TPC16string10StringView("\n", 0, 1);
var _M0FP28Cici02216cnaddr16retired__recordsN6recordS3849 = new _M0TPC16string10StringView(",", 0, 1);
var _M0FP28Cici02216cnaddr16retired__recordsN6recordS3850 = new _M0TPC16string10StringView(";", 0, 1);
const out$2 = new _M0TPB5ArrayGRP28Cici02216cnaddr7RetiredE([], 0);
const _it$2 = _M0MPC16string6String5split(_M0FP28Cici02216cnaddr14history__table, _M0FP28Cici02216cnaddr16retired__recordsN6recordS3848);
while (true) {
  const _bind$2 = _M0MPB4Iter4nextGUsRPC14json4JsonEE(_it$2);
  if (_bind$2 === undefined) {
    break;
  } else {
    const _Some = _bind$2;
    const _line = _Some;
    const _bind$3 = _M0MPC15array5Array10from__iterGRPC16string10StringViewE(_M0MPC16string10StringView5split(_line, _M0FP28Cici02216cnaddr16retired__recordsN6recordS3849));
    if (_bind$3.len === 6) {
      const _code = _bind$3.buf[0];
      const _name = _bind$3.buf[1];
      const _from = _bind$3.buf[2];
      const _until = _bind$3.buf[3];
      const _target = _bind$3.buf[4];
      const _others = _bind$3.buf[5];
      const _bind$4 = _M0FP28Cici02216cnaddr6lookup(_target);
      if (_bind$4 === undefined) {
        continue;
      } else {
        const _Some$2 = _bind$4;
        const _region = _Some$2;
        let years;
        let _try_err;
        _L: {
          _L$2: {
            const _bind$5 = _M0FPC28internal7strconv18parse__int_2einner(_from, 0);
            let _tmp$2;
            if (_bind$5.$tag === 1) {
              const _ok = _bind$5;
              _tmp$2 = _ok._0;
            } else {
              const _err = _bind$5;
              _try_err = _err._0;
              break _L$2;
            }
            const _tmp$3 = _tmp$2;
            const _bind$6 = _M0FPC28internal7strconv18parse__int_2einner(_until, 0);
            let _tmp$4;
            if (_bind$6.$tag === 1) {
              const _ok = _bind$6;
              _tmp$4 = _ok._0;
            } else {
              const _err = _bind$6;
              _try_err = _err._0;
              break _L$2;
            }
            years = { _0: _tmp$3, _1: _tmp$4 };
            break _L;
          }
          years = undefined;
        }
        if (years === undefined) {
          continue;
        } else {
          const _Some$3 = years;
          const _x = _Some$3;
          const _from$2 = _x._0;
          const _until$2 = _x._1;
          _M0MPC15array5Array4pushGRP28Cici02216cnaddr5AliasE(out$2, new _M0TP28Cici02216cnaddr7Retired(new _M0TP28Cici02216cnaddr10FormerName(_M0MPC16string10StringView9to__owned(_name), _M0MPC16string10StringView9to__owned(_code), _from$2, _until$2), _region, _M0MPB4Iter9to__arrayGRPC16string10StringViewE(_M0MPB4Iter11filter__mapGRPC16string10StringViewRP28Cici02216cnaddr6RegionE(_M0MPC16string10StringView5split(_others, _M0FP28Cici02216cnaddr16retired__recordsN6recordS3850), (part) => _M0FP28Cici02216cnaddr6lookup(part)))));
        }
      }
    } else {
      continue;
    }
    continue;
  }
}
var _M0FP28Cici02216cnaddr16retired__records = out$2;
const root = _M0MP28Cici02216cnaddr8TrieNode3new();
const _bind$2 = _M0FP28Cici02216cnaddr8registry.regions;
const _bind$3 = _bind$2.len;
const _bind$4 = _bind$2.buf;
let _tmp$2 = 0;
while (true) {
  const _ = _tmp$2;
  if (_ < _bind$3) {
    const region = _bind$4[_];
    const _bind$5 = _M0FP28Cici02216cnaddr11aliases__of(region);
    const _bind$6 = _bind$5.len;
    const _bind$7 = _bind$5.buf;
    let _tmp$3 = 0;
    while (true) {
      const _$2 = _tmp$3;
      if (_$2 < _bind$6) {
        const known = _bind$7[_$2];
        _M0MP28Cici02216cnaddr8TrieNode6insert(root, known.text, new _M0TP28Cici02216cnaddr9NameEntry(region, known.trust, undefined, new _M0TPB5ArrayGRP28Cici02216cnaddr6RegionE([], 0)));
        _tmp$3 = _$2 + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    _tmp$2 = _ + 1 | 0;
    continue;
  } else {
    break;
  }
}
const _p = new _M0TPB5ArrayGRP28Cici02216cnaddr7RetiredE([], 0);
const _p$2 = _M0FP28Cici02216cnaddr16retired__records.len;
const _p$3 = _M0FP28Cici02216cnaddr16retired__records.buf;
let _bind$5;
let _tmp$3 = 0;
while (true) {
  const _p$4 = _tmp$3;
  if (_p$4 < _p$2) {
    const _p$5 = _p$3[_p$4];
    if (_M0MP28Cici02216cnaddr7Retired15names__a__place(_p$5)) {
      _M0MPC15array5Array4pushGRP28Cici02216cnaddr5AliasE(_p, _p$5);
    }
    _tmp$3 = _p$4 + 1 | 0;
    continue;
  } else {
    _bind$5 = _p;
    break;
  }
}
const _bind$6 = _bind$5.len;
const _bind$7 = _bind$5.buf;
let _tmp$4 = 0;
while (true) {
  const _ = _tmp$4;
  if (_ < _bind$6) {
    const record = _bind$7[_];
    const _bind$8 = _M0FP28Cici02216cnaddr19aliases__of__former(record.former);
    const _bind$9 = _bind$8.len;
    const _bind$10 = _bind$8.buf;
    let _tmp$5 = 0;
    while (true) {
      const _$2 = _tmp$5;
      if (_$2 < _bind$9) {
        const known = _bind$10[_$2];
        _M0MP28Cici02216cnaddr8TrieNode6insert(root, known.text, new _M0TP28Cici02216cnaddr9NameEntry(record.target, known.trust, record.former, record.parts));
        _tmp$5 = _$2 + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    _tmp$4 = _ + 1 | 0;
    continue;
  } else {
    break;
  }
}
var _M0FP28Cici02216cnaddr10name__trie = root;
var _M0FP28Cici02216cnaddr12name__priorsN6recordS3901 = new _M0TPC16string10StringView("\n", 0, 1);
var _M0FP28Cici02216cnaddr12name__priorsN6recordS3902 = new _M0TPC16string10StringView(",", 0, 1);
const _bind$8 = [];
const priors = _M0MPB3Map3MapGsRPB5ArrayGsEE(new _M0TPB9ArrayViewGUsRPB5ArrayGsEEE(_bind$8, 0, 0), undefined);
const _it$3 = _M0MPC16string6String5split(_M0FP28Cici02216cnaddr19name__priors__table, _M0FP28Cici02216cnaddr12name__priorsN6recordS3901);
while (true) {
  const _bind$9 = _M0MPB4Iter4nextGUsRPC14json4JsonEE(_it$3);
  if (_bind$9 === undefined) {
    break;
  } else {
    const _Some = _bind$9;
    const _line = _Some;
    const _bind$10 = _M0MPC16string10StringView11split__once(_line, _M0FP28Cici02216cnaddr12name__priorsN6recordS3902);
    if (_bind$10 === undefined) {
      continue;
    } else {
      const _Some$2 = _bind$10;
      const _x = _Some$2;
      const _name = _x._0;
      const _adcode = _x._1;
      _M0MPC15array5Array4pushGRP28Cici02216cnaddr5AliasE(_M0MPB3Map13get__or__initGsRPB5ArrayGsEE(priors, _M0MPC16string10StringView9to__owned(_name), () => new _M0TPB5ArrayGsE([], 0)), _M0MPC16string10StringView9to__owned(_adcode));
    }
    continue;
  }
}
var _M0FP28Cici02216cnaddr12name__priors = priors;
var _M0FP38Cici02216cnaddr5towns11all__placesN6recordS4599 = new _M0TPC16string10StringView("\n", 0, 1);
var _M0FP38Cici02216cnaddr5towns11all__placesN6recordS4600 = new _M0TPC16string10StringView(":", 0, 1);
var _M0FP38Cici02216cnaddr5towns11all__placesN6recordS4601 = new _M0TPC16string10StringView(",", 0, 1);
var _M0FPC15debug14print__contentN6recordS3721 = new _M0TPC16string10StringView("\n", 0, 1);
var _M0MPC16string6String4trimN6recordS1239 = new _M0TPC16string10StringView("\t\n\r ", 0, 4);
var _M0FPC15debug15compact__middleN6recordS3600 = new _M0TPC16string10StringView("", 0, 0);
var _M0FPC15debug15compact__middleN6recordS3601 = new _M0TPC16string10StringView(" ", 0, 1);
var _M0FPC15debug15compact__middleN6recordS3602 = new _M0TPC16string10StringView(",", 0, 1);
var _M0FPC15debug14compact__linesN6recordS3612 = new _M0TPC16string10StringView(" ", 0, 1);
var _M0FPC15debug14compact__linesN6recordS3613 = new _M0TPC16string10StringView(" ", 0, 1);
var _M0FPC15debug14compact__linesN6recordS3614 = new _M0TPC16string10StringView("", 0, 0);
var _M0FPC15debug14compact__linesN6recordS3615 = new _M0TPC16string10StringView("(", 0, 1);
var _M0FPC15debug14compact__linesN6recordS3616 = new _M0TPC16string10StringView(" ", 0, 1);
var _M0FPC15debug19bracket__seq__linesN6recordS3664 = new _M0TPC16string10StringView("", 0, 0);
var _M0IP28Cici02216cnaddr10PlaceErrorPC15debug5Debug8to__reprN6constrS3928 = "adcode";
var _M0IP28Cici02216cnaddr10PlaceErrorPC15debug5Debug8to__reprN6constrS3929 = "adcode";
var _M0IP28Cici02216cnaddr10PlaceErrorPC15debug5Debug8to__reprN6constrS3930 = "adcode";
let _tmp$5;
let _try_err;
_L: {
  _L$2: {
    const _bind$9 = _M0MP28Cici02216cnaddr9Gazetteer12with__places(_M0FP28Cici02216cnaddr19standard__gazetteer, _M0FP38Cici02216cnaddr5towns11all__places());
    if (_bind$9.$tag === 1) {
      const _ok = _bind$9;
      _tmp$5 = _ok._0;
    } else {
      const _err = _bind$9;
      _try_err = _err._0;
      break _L$2;
    }
    break _L;
  }
  const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _p$4 = "towns table does not match the divisions: ";
  _string_builder.val = `${_string_builder.val}${_p$4}`;
  _M0MPB13StringBuilder13write__objectGRPC15debug4ReprE(_string_builder, _M0MPC15debug4Repr4ReprGRP28Cici02216cnaddr10PlaceErrorE(_try_err));
  _tmp$5 = $panic(_string_builder.val);
}
var _M0FP38Cici02216cnaddr5towns11with__towns = _tmp$5;
const _bind$9 = [];
const out$3 = _M0MPB3Map3MapGsRPB5ArrayGiEE(new _M0TPB9ArrayViewGUsRPB5ArrayGiEEE(_bind$9, 0, 0), undefined);
const _bind$10 = _M0FP28Cici02216cnaddr16retired__records.len;
const _bind$11 = _M0FP28Cici02216cnaddr16retired__records.buf;
let _tmp$6 = 0;
while (true) {
  const i = _tmp$6;
  if (i < _bind$10) {
    const record = _bind$11[i];
    _M0MPC15array5Array4pushGiE(_M0MPB3Map13get__or__initGsRPB5ArrayGiEE(out$3, record.former.adcode, () => new _M0TPB5ArrayGiE([], 0)), i);
    _tmp$6 = i + 1 | 0;
    continue;
  } else {
    break;
  }
}
var _M0FP28Cici02216cnaddr17retired__by__code = out$3;
function _M0MPC16string10StringView12unsafe__view(self, start, end) {
  return new _M0TPC16string10StringView(self.str, self.start + start | 0, self.start + end | 0);
}
function _M0FPB13consume4__acc(acc, input) {
  const _p$4 = (acc >>> 0) + ((Math.imul(input, -1028477379) | 0) >>> 0) | 0;
  return Math.imul(_p$4 << 17 | (_p$4 >>> 15 | 0), 668265263) | 0;
}
function _M0MPC15array10FixedArray12unsafe__blitGRPB17UnsafeMaybeUninitGRPC16string10StringViewEE(dst, dst_offset, src, src_offset, len) {
  if (dst === src && dst_offset < src_offset) {
    let _tmp$7 = 0;
    while (true) {
      const i = _tmp$7;
      if (i < len) {
        const _tmp$8 = dst_offset + i | 0;
        const _tmp$9 = src_offset + i | 0;
        if (_tmp$8 >>> 0 < dst.length) {
          dst[_tmp$8] = _tmp$9 >>> 0 < src.length ? src[_tmp$9] : $oob();
        } else {
          $oob();
        }
        _tmp$7 = i + 1 | 0;
        continue;
      } else {
        return;
      }
    }
  } else {
    let _tmp$7 = len - 1 | 0;
    let _tmp$8 = len > 0;
    while (true) {
      const i = _tmp$7;
      const _more = _tmp$8;
      if (_more) {
        const _tmp$9 = dst_offset + i | 0;
        const _tmp$10 = src_offset + i | 0;
        if (_tmp$9 >>> 0 < dst.length) {
          dst[_tmp$9] = _tmp$10 >>> 0 < src.length ? src[_tmp$10] : $oob();
        } else {
          $oob();
        }
        _tmp$7 = i - 1 | 0;
        _tmp$8 = i > 0;
        continue;
      } else {
        return;
      }
    }
  }
}
function _M0MPC15array10FixedArray12unsafe__blitGRPB17UnsafeMaybeUninitGcEE(dst, dst_offset, src, src_offset, len) {
  if (dst === src && dst_offset < src_offset) {
    let _tmp$7 = 0;
    while (true) {
      const i = _tmp$7;
      if (i < len) {
        const _tmp$8 = dst_offset + i | 0;
        const _tmp$9 = src_offset + i | 0;
        if (_tmp$8 >>> 0 < dst.length) {
          dst[_tmp$8] = _tmp$9 >>> 0 < src.length ? src[_tmp$9] : $oob();
        } else {
          $oob();
        }
        _tmp$7 = i + 1 | 0;
        continue;
      } else {
        return;
      }
    }
  } else {
    let _tmp$7 = len - 1 | 0;
    let _tmp$8 = len > 0;
    while (true) {
      const i = _tmp$7;
      const _more = _tmp$8;
      if (_more) {
        const _tmp$9 = dst_offset + i | 0;
        const _tmp$10 = src_offset + i | 0;
        if (_tmp$9 >>> 0 < dst.length) {
          dst[_tmp$9] = _tmp$10 >>> 0 < src.length ? src[_tmp$10] : $oob();
        } else {
          $oob();
        }
        _tmp$7 = i - 1 | 0;
        _tmp$8 = i > 0;
        continue;
      } else {
        return;
      }
    }
  }
}
function _M0MPC15array10FixedArray12unsafe__blitGRPB17UnsafeMaybeUninitGiEE(dst, dst_offset, src, src_offset, len) {
  if (dst === src && dst_offset < src_offset) {
    let _tmp$7 = 0;
    while (true) {
      const i = _tmp$7;
      if (i < len) {
        const _tmp$8 = dst_offset + i | 0;
        const _tmp$9 = src_offset + i | 0;
        if (_tmp$8 >>> 0 < dst.length) {
          dst[_tmp$8] = _tmp$9 >>> 0 < src.length ? src[_tmp$9] : $oob();
        } else {
          $oob();
        }
        _tmp$7 = i + 1 | 0;
        continue;
      } else {
        return;
      }
    }
  } else {
    let _tmp$7 = len - 1 | 0;
    let _tmp$8 = len > 0;
    while (true) {
      const i = _tmp$7;
      const _more = _tmp$8;
      if (_more) {
        const _tmp$9 = dst_offset + i | 0;
        const _tmp$10 = src_offset + i | 0;
        if (_tmp$9 >>> 0 < dst.length) {
          dst[_tmp$9] = _tmp$10 >>> 0 < src.length ? src[_tmp$10] : $oob();
        } else {
          $oob();
        }
        _tmp$7 = i - 1 | 0;
        _tmp$8 = i > 0;
        continue;
      } else {
        return;
      }
    }
  }
}
function _M0MPB18UninitializedArray12unsafe__blitGRP28Cici02216cnaddr5AliasE(dst, dst_offset, src, src_offset, len) {
  _M0MPC15array10FixedArray12unsafe__blitGRPB17UnsafeMaybeUninitGRPC16string10StringViewEE(dst, dst_offset, src, src_offset, len);
}
function _M0MPB18UninitializedArray12unsafe__blitGcE(dst, dst_offset, src, src_offset, len) {
  _M0MPC15array10FixedArray12unsafe__blitGRPB17UnsafeMaybeUninitGcEE(dst, dst_offset, src, src_offset, len);
}
function _M0MPB18UninitializedArray12unsafe__blitGiE(dst, dst_offset, src, src_offset, len) {
  _M0MPC15array10FixedArray12unsafe__blitGRPB17UnsafeMaybeUninitGiEE(dst, dst_offset, src, src_offset, len);
}
function _M0MPB18UninitializedArray23unsafe__make__and__blitGRP28Cici02216cnaddr5AliasE(src, allocate_len, src_offset, dst_offset, blit_len) {
  const dst = new Array(allocate_len);
  _M0MPB18UninitializedArray12unsafe__blitGRP28Cici02216cnaddr5AliasE(dst, dst_offset, src, src_offset, blit_len);
  return dst;
}
function _M0MPB18UninitializedArray23unsafe__make__and__blitGcE(src, allocate_len, src_offset, dst_offset, blit_len) {
  const dst = new Array(allocate_len);
  _M0MPB18UninitializedArray12unsafe__blitGcE(dst, dst_offset, src, src_offset, blit_len);
  return dst;
}
function _M0MPB18UninitializedArray23unsafe__make__and__blitGiE(src, allocate_len, src_offset, dst_offset, blit_len) {
  const dst = new Array(allocate_len);
  _M0MPB18UninitializedArray12unsafe__blitGiE(dst, dst_offset, src, src_offset, blit_len);
  return dst;
}
function _M0MPB13StringBuilder13write__objectGRPC16string10StringViewE(self, obj) {
  const _p$4 = { self: self, method_table: _M0FP092moonbitlang_2fcore_2fbuiltin_2fStringBuilder_24as_24_40moonbitlang_2fcore_2fbuiltin_2eLogger };
  _p$4.method_table.method_2(_p$4.self, obj);
}
function _M0MPB13StringBuilder13write__objectGRPC15debug4ReprE(self, obj) {
  _M0IPC15debug4ReprPB4Show6output(obj, { self: self, method_table: _M0FP092moonbitlang_2fcore_2fbuiltin_2fStringBuilder_24as_24_40moonbitlang_2fcore_2fbuiltin_2eLogger });
}
function _M0MPB13StringBuilder13write__objectGcE(self, obj) {
  _M0IP016_24default__implPB4Show6outputGcE(obj, { self: self, method_table: _M0FP092moonbitlang_2fcore_2fbuiltin_2fStringBuilder_24as_24_40moonbitlang_2fcore_2fbuiltin_2eLogger });
}
function _M0MPB13StringBuilder13write__objectGiE(self, obj) {
  _M0IP016_24default__implPB4Show6outputGiE(obj, { self: self, method_table: _M0FP092moonbitlang_2fcore_2fbuiltin_2fStringBuilder_24as_24_40moonbitlang_2fcore_2fbuiltin_2eLogger });
}
function _M0MPB13StringBuilder13write__objectGsE(self, obj) {
  _M0IP016_24default__implPB4Show6outputGsE(obj, { self: self, method_table: _M0FP092moonbitlang_2fcore_2fbuiltin_2fStringBuilder_24as_24_40moonbitlang_2fcore_2fbuiltin_2eLogger });
}
function _M0MPB13StringBuilder13write__objectGdE(self, obj) {
  _M0IP016_24default__implPB4Show6outputGdE(obj, { self: self, method_table: _M0FP092moonbitlang_2fcore_2fbuiltin_2fStringBuilder_24as_24_40moonbitlang_2fcore_2fbuiltin_2eLogger });
}
function _M0MPB13StringBuilder13write__objectGRPB13StringBuilderE(self, obj) {
  const _p$4 = { self: self, method_table: _M0FP092moonbitlang_2fcore_2fbuiltin_2fStringBuilder_24as_24_40moonbitlang_2fcore_2fbuiltin_2eLogger };
  _p$4.method_table.method_0(_p$4.self, obj.val);
}
function _M0MPB18UninitializedArray23make__and__blit_2einnerGRP28Cici02216cnaddr5AliasE(src, allocate_len, len, src_offset, dst_offset) {
  let _tmp$7;
  if (allocate_len >= 0) {
    let _tmp$8;
    if (len >= 0) {
      let _tmp$9;
      const _p$4 = src.length;
      if (src_offset >= 0 && src_offset <= (_p$4 - len | 0)) {
        _tmp$9 = dst_offset >= 0 && dst_offset <= (allocate_len - len | 0);
      } else {
        _tmp$9 = false;
      }
      _tmp$8 = _tmp$9;
    } else {
      _tmp$8 = false;
    }
    _tmp$7 = _tmp$8;
  } else {
    _tmp$7 = false;
  }
  if (_tmp$7) {
    return _M0MPB18UninitializedArray23unsafe__make__and__blitGRP28Cici02216cnaddr5AliasE(src, allocate_len, src_offset, dst_offset, len);
  } else {
    const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    const _p$4 = "bounds check failed: allocate_len = ";
    _string_builder.val = `${_string_builder.val}${_p$4}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, allocate_len);
    const _p$5 = ", src_offset = ";
    _string_builder.val = `${_string_builder.val}${_p$5}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, src_offset);
    const _p$6 = ", dst_offset = ";
    _string_builder.val = `${_string_builder.val}${_p$6}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, dst_offset);
    const _p$7 = ", len = ";
    _string_builder.val = `${_string_builder.val}${_p$7}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, len);
    const _p$8 = ", src.length = ";
    _string_builder.val = `${_string_builder.val}${_p$8}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, src.length);
    return $panic(_string_builder.val);
  }
}
function _M0MPB18UninitializedArray23make__and__blit_2einnerGcE(src, allocate_len, len, src_offset, dst_offset) {
  let _tmp$7;
  if (allocate_len >= 0) {
    let _tmp$8;
    if (len >= 0) {
      let _tmp$9;
      const _p$4 = src.length;
      if (src_offset >= 0 && src_offset <= (_p$4 - len | 0)) {
        _tmp$9 = dst_offset >= 0 && dst_offset <= (allocate_len - len | 0);
      } else {
        _tmp$9 = false;
      }
      _tmp$8 = _tmp$9;
    } else {
      _tmp$8 = false;
    }
    _tmp$7 = _tmp$8;
  } else {
    _tmp$7 = false;
  }
  if (_tmp$7) {
    return _M0MPB18UninitializedArray23unsafe__make__and__blitGcE(src, allocate_len, src_offset, dst_offset, len);
  } else {
    const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    const _p$4 = "bounds check failed: allocate_len = ";
    _string_builder.val = `${_string_builder.val}${_p$4}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, allocate_len);
    const _p$5 = ", src_offset = ";
    _string_builder.val = `${_string_builder.val}${_p$5}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, src_offset);
    const _p$6 = ", dst_offset = ";
    _string_builder.val = `${_string_builder.val}${_p$6}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, dst_offset);
    const _p$7 = ", len = ";
    _string_builder.val = `${_string_builder.val}${_p$7}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, len);
    const _p$8 = ", src.length = ";
    _string_builder.val = `${_string_builder.val}${_p$8}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, src.length);
    return $panic(_string_builder.val);
  }
}
function _M0MPB18UninitializedArray23make__and__blit_2einnerGiE(src, allocate_len, len, src_offset, dst_offset) {
  let _tmp$7;
  if (allocate_len >= 0) {
    let _tmp$8;
    if (len >= 0) {
      let _tmp$9;
      const _p$4 = src.length;
      if (src_offset >= 0 && src_offset <= (_p$4 - len | 0)) {
        _tmp$9 = dst_offset >= 0 && dst_offset <= (allocate_len - len | 0);
      } else {
        _tmp$9 = false;
      }
      _tmp$8 = _tmp$9;
    } else {
      _tmp$8 = false;
    }
    _tmp$7 = _tmp$8;
  } else {
    _tmp$7 = false;
  }
  if (_tmp$7) {
    return _M0MPB18UninitializedArray23unsafe__make__and__blitGiE(src, allocate_len, src_offset, dst_offset, len);
  } else {
    const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    const _p$4 = "bounds check failed: allocate_len = ";
    _string_builder.val = `${_string_builder.val}${_p$4}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, allocate_len);
    const _p$5 = ", src_offset = ";
    _string_builder.val = `${_string_builder.val}${_p$5}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, src_offset);
    const _p$6 = ", dst_offset = ";
    _string_builder.val = `${_string_builder.val}${_p$6}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, dst_offset);
    const _p$7 = ", len = ";
    _string_builder.val = `${_string_builder.val}${_p$7}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, len);
    const _p$8 = ", src.length = ";
    _string_builder.val = `${_string_builder.val}${_p$8}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, src.length);
    return $panic(_string_builder.val);
  }
}
function _M0MPB13StringBuilder21StringBuilder_2einner(capacity) {
  return capacity >= 0 ? new _M0TPB13StringBuilder("") : $panic("capacity must be non-negative");
}
function _M0IPB13StringBuilderPB6Logger11write__char(self, ch) {
  self.val = `${self.val}${String.fromCodePoint(ch)}`;
}
function _M0IPB13StringBuilderPB6Logger13write__string(self, str) {
  self.val = `${self.val}${str}`;
}
function _M0FPB32code__point__of__surrogate__pair(leading, trailing) {
  return (((Math.imul(leading - 55296 | 0, 1024) | 0) + trailing | 0) - 56320 | 0) + 65536 | 0;
}
function _M0MPC16string6String16unsafe__char__at(self, index) {
  const c1 = self.charCodeAt(index);
  if (c1 >= 55296 && c1 <= 56319) {
    const c2 = self.charCodeAt(index + 1 | 0);
    return _M0FPB32code__point__of__surrogate__pair(c1, c2);
  } else {
    return c1;
  }
}
function _M0MPC14byte4Byte7to__hexN14to__hex__digitS487(i) {
  if (i < 10) {
    const _p$4 = (i + 48 | 0) & 255;
    return _p$4;
  } else {
    const _p$4 = (i + 97 | 0) & 255;
    const _p$5 = (_p$4 - 10 | 0) & 255;
    return _p$5;
  }
}
function _M0MPC14byte4Byte7to__hex(b) {
  const _self = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  _M0IPB13StringBuilderPB6Logger11write__char(_self, _M0MPC14byte4Byte7to__hexN14to__hex__digitS487((b / 16 | 0) & 255));
  _M0IPB13StringBuilderPB6Logger11write__char(_self, _M0MPC14byte4Byte7to__hexN14to__hex__digitS487((b % 16 | 0) & 255));
  const _p$4 = _self;
  return _p$4.val;
}
function _M0MPC16string6String26unsafe__clamp__end__offset(self, base, lo, end_bound, end) {
  const rel_lo = lo - base | 0;
  const len = end_bound - base | 0;
  if (end <= rel_lo) {
    return lo;
  } else {
    if (end >= len) {
      return end_bound;
    } else {
      const pos = base + end | 0;
      let _tmp$7;
      const _p$4 = self.charCodeAt(pos);
      if (_p$4 >= 56320 && _p$4 <= 57343) {
        const _p$5 = self.charCodeAt(pos - 1 | 0);
        _tmp$7 = _p$5 >= 55296 && _p$5 <= 56319;
      } else {
        _tmp$7 = false;
      }
      if (_tmp$7) {
        return pos - 1 | 0;
      } else {
        return pos;
      }
    }
  }
}
function _M0MPC16string6String28unsafe__clamp__start__offset(self, base, end_bound, start) {
  const len = end_bound - base | 0;
  if (start <= 0) {
    return base;
  } else {
    if (start >= len) {
      return end_bound;
    } else {
      const pos = base + start | 0;
      let _tmp$7;
      const _p$4 = self.charCodeAt(pos);
      if (_p$4 >= 56320 && _p$4 <= 57343) {
        const _p$5 = self.charCodeAt(pos - 1 | 0);
        _tmp$7 = _p$5 >= 55296 && _p$5 <= 56319;
      } else {
        _tmp$7 = false;
      }
      if (_tmp$7) {
        return pos + 1 | 0;
      } else {
        return pos;
      }
    }
  }
}
function _M0MPC16string10StringView18escape__to_2einnerN14flush__segmentS505(self, logger, seg, i) {
  if (i > seg) {
    const _bind$12 = self.str;
    const _bind$13 = self.start;
    const _bind$14 = self.end;
    const _bind$15 = _M0MPC16string6String28unsafe__clamp__start__offset(_bind$12, _bind$13, _bind$14, seg);
    const _bind$16 = _M0MPC16string6String26unsafe__clamp__end__offset(_bind$12, _bind$13, _bind$15, _bind$14, i);
    logger.method_table.method_2(logger.self, new _M0TPC16string10StringView(_bind$12, _bind$15, _bind$16));
    return;
  } else {
    return;
  }
}
function _M0MPC16string10StringView18escape__to_2einner(self, logger, quote) {
  if (quote) {
    logger.method_table.method_3(logger.self, 34);
  }
  const len = self.end - self.start | 0;
  let _tmp$7 = 0;
  let _tmp$8 = 0;
  _L$2: while (true) {
    const i = _tmp$7;
    const seg = _tmp$8;
    if (i >= len) {
      _M0MPC16string10StringView18escape__to_2einnerN14flush__segmentS505(self, logger, seg, i);
      break;
    }
    const code = self.str.charCodeAt(self.start + i | 0);
    let c;
    _L$3: {
      switch (code) {
        case 34: {
          c = code;
          break _L$3;
        }
        case 92: {
          c = code;
          break _L$3;
        }
        case 10: {
          _M0MPC16string10StringView18escape__to_2einnerN14flush__segmentS505(self, logger, seg, i);
          logger.method_table.method_0(logger.self, "\\n");
          _tmp$7 = i + 1 | 0;
          _tmp$8 = i + 1 | 0;
          continue _L$2;
        }
        case 13: {
          _M0MPC16string10StringView18escape__to_2einnerN14flush__segmentS505(self, logger, seg, i);
          logger.method_table.method_0(logger.self, "\\r");
          _tmp$7 = i + 1 | 0;
          _tmp$8 = i + 1 | 0;
          continue _L$2;
        }
        case 8: {
          _M0MPC16string10StringView18escape__to_2einnerN14flush__segmentS505(self, logger, seg, i);
          logger.method_table.method_0(logger.self, "\\b");
          _tmp$7 = i + 1 | 0;
          _tmp$8 = i + 1 | 0;
          continue _L$2;
        }
        case 9: {
          _M0MPC16string10StringView18escape__to_2einnerN14flush__segmentS505(self, logger, seg, i);
          logger.method_table.method_0(logger.self, "\\t");
          _tmp$7 = i + 1 | 0;
          _tmp$8 = i + 1 | 0;
          continue _L$2;
        }
        default: {
          if (code < 32) {
            _M0MPC16string10StringView18escape__to_2einnerN14flush__segmentS505(self, logger, seg, i);
            logger.method_table.method_0(logger.self, "\\u{");
            logger.method_table.method_4(logger.self, { self: _M0MPC14byte4Byte7to__hex(code & 255), method_table: _M0FP052String_24as_24_40moonbitlang_2fcore_2fbuiltin_2eShow });
            logger.method_table.method_0(logger.self, "}");
            _tmp$7 = i + 1 | 0;
            _tmp$8 = i + 1 | 0;
            continue _L$2;
          } else {
            _tmp$7 = i + 1 | 0;
            continue _L$2;
          }
        }
      }
    }
    _M0MPC16string10StringView18escape__to_2einnerN14flush__segmentS505(self, logger, seg, i);
    logger.method_table.method_3(logger.self, 92);
    logger.method_table.method_3(logger.self, c);
    _tmp$7 = i + 1 | 0;
    _tmp$8 = i + 1 | 0;
    continue;
  }
  if (quote) {
    logger.method_table.method_3(logger.self, 34);
    return;
  } else {
    return;
  }
}
function _M0MPC16string6String14escape_2einner(self, quote) {
  const buf = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  _M0MPC16string10StringView18escape__to_2einner(new _M0TPC16string10StringView(self, 0, self.length), { self: buf, method_table: _M0FP092moonbitlang_2fcore_2fbuiltin_2fStringBuilder_24as_24_40moonbitlang_2fcore_2fbuiltin_2eLogger }, quote);
  return buf.val;
}
function _M0MPC16uint646UInt647mul__hi(self, other) {
  const a_lo = BigInt.asUintN(64, self & _M0MPC16uint646UInt647mul__hiN4maskS529);
  const a_hi = BigInt.asUintN(64, BigInt.asUintN(64, self) >> BigInt(32 & 63));
  const b_lo = BigInt.asUintN(64, other & _M0MPC16uint646UInt647mul__hiN4maskS529);
  const b_hi = BigInt.asUintN(64, BigInt.asUintN(64, other) >> BigInt(32 & 63));
  const x = BigInt.asUintN(64, a_lo * b_lo);
  const y = BigInt.asUintN(64, BigInt.asUintN(64, a_hi * b_lo) + BigInt.asUintN(64, BigInt.asUintN(64, x) >> BigInt(32 & 63)));
  const z = BigInt.asUintN(64, BigInt.asUintN(64, a_lo * b_hi) + BigInt.asUintN(64, y & _M0MPC16uint646UInt647mul__hiN4maskS529));
  return BigInt.asUintN(64, BigInt.asUintN(64, BigInt.asUintN(64, a_hi * b_hi) + BigInt.asUintN(64, BigInt.asUintN(64, y) >> BigInt(32 & 63))) + BigInt.asUintN(64, BigInt.asUintN(64, z) >> BigInt(32 & 63)));
}
function _M0IPC15tuple6Tuple4PB7Compare7compareGbRP28Cici02216cnaddr5LevelisE(self, other) {
  const t0 = $compare_int(self._0, other._0);
  if (t0 === 0) {
    const t1 = _M0IP28Cici02216cnaddr5LevelPB7Compare7compare(self._1, other._1);
    if (t1 === 0) {
      const t2 = $compare_int(self._2, other._2);
      return t2 === 0 ? _M0IPC16string6StringPB7Compare7compare(self._3, other._3) : t2;
    } else {
      return t1;
    }
  } else {
    return t0;
  }
}
function _M0IP016_24default__implPB2Eq10not__equalGRPC16string10StringViewE(x, y) {
  return !_M0IPC16string10StringViewPB2Eq5equal(x, y);
}
function _M0IP016_24default__implPB7Compare2gtGRP28Cici02216cnaddr5LevelE(x, y) {
  return _M0IP28Cici02216cnaddr5LevelPB7Compare7compare(x, y) > 0;
}
function _M0FPB14avalanche__acc(acc) {
  let acc$2 = acc;
  acc$2 = acc$2 ^ (acc$2 >>> 15 | 0);
  acc$2 = Math.imul(acc$2, -2048144777) | 0;
  acc$2 = acc$2 ^ (acc$2 >>> 13 | 0);
  acc$2 = Math.imul(acc$2, -1028477379) | 0;
  acc$2 = acc$2 ^ (acc$2 >>> 16 | 0);
  return acc$2;
}
function _M0FPB13finalize__acc(acc) {
  return _M0FPB14avalanche__acc(acc);
}
function _M0IP016_24default__implPB6Logger28write__string__interpolationGRPB13StringBuilderE(self, show) {
  show.method_table.method_0(show.self, { self: self, method_table: _M0FP092moonbitlang_2fcore_2fbuiltin_2fStringBuilder_24as_24_40moonbitlang_2fcore_2fbuiltin_2eLogger });
}
function _M0IP016_24default__implPB6Logger5writeGRPB13StringBuilderE(self, show) {
  show.method_table.method_0(show.self, { self: self, method_table: _M0FP092moonbitlang_2fcore_2fbuiltin_2fStringBuilder_24as_24_40moonbitlang_2fcore_2fbuiltin_2eLogger });
}
function _M0IP016_24default__implPB6Logger16write__substringGRPB13StringBuilderE(self, value, start, len) {
  const _bind$12 = start + len | 0;
  const _bind$13 = value.length;
  const _bind$14 = _M0MPC16string6String28unsafe__clamp__start__offset(value, 0, _bind$13, start);
  const _bind$15 = _M0MPC16string6String26unsafe__clamp__end__offset(value, 0, _bind$14, _bind$13, _bind$12);
  _M0IPB13StringBuilderPB6Logger11write__view(self, new _M0TPC16string10StringView(value, _bind$14, _bind$15));
}
function _M0IP016_24default__implPB4Show6outputGcE(self, logger) {
  logger.method_table.method_0(logger.self, _M0IPC14char4CharPB4Show10to__string(self));
}
function _M0IP016_24default__implPB4Show6outputGiE(self, logger) {
  logger.method_table.method_0(logger.self, _M0IPC13int3IntPB4Show10to__string(self));
}
function _M0IP016_24default__implPB4Show6outputGsE(self, logger) {
  logger.method_table.method_0(logger.self, self);
}
function _M0IP016_24default__implPB4Show6outputGdE(self, logger) {
  logger.method_table.method_0(logger.self, _M0IPC16double6DoublePB4Show10to__string(self));
}
function _M0MPB4Iter4nextGUsRPC14json4JsonEE(self) {
  const _func = self.f;
  const result = _func();
  const _bind$12 = self.size_hint;
  if (result === undefined) {
    self.size_hint = _M0MPB4Iter4nextN6constrS578GUsRPC14json4JsonEE;
  } else {
    if (_bind$12 === undefined) {
    } else {
      const _Some = _bind$12;
      const _n = _Some;
      self.size_hint = _n > 0 ? _n - 1 | 0 : _M0MPB4Iter4nextN6constrS577GUsRPC14json4JsonEE;
    }
  }
  return result;
}
function _M0MPB4Iter4nextGcE(self) {
  const _func = self.f;
  const result = _func();
  const _bind$12 = self.size_hint;
  if (result === -1) {
    self.size_hint = _M0MPB4Iter4nextN6constrS594GcE;
  } else {
    if (_bind$12 === undefined) {
    } else {
      const _Some = _bind$12;
      const _n = _Some;
      self.size_hint = _n > 0 ? _n - 1 | 0 : _M0MPB4Iter4nextN6constrS593GcE;
    }
  }
  return result;
}
function _M0MPC13int3Int18to__string_2einner(self, radix) {
  return _M0FPB19int__to__string__js(self, radix);
}
function _M0MPC14uint4UInt18to__string_2einner(self, radix) {
  return _M0FPB20uint__to__string__js(self, radix);
}
function _M0MPB4Iter4IterGUsRPC14json4JsonEE(f, size_hint) {
  let size_hint$2;
  if (size_hint === undefined) {
    size_hint$2 = undefined;
  } else {
    const _Some = size_hint;
    const _n = _Some;
    size_hint$2 = _n > 0 ? _n : _M0MPB4Iter4IterN6constrS645GUsRPC14json4JsonEE;
  }
  return new _M0TPB4IterGUsRPC14json4JsonEE(f, size_hint$2);
}
function _M0MPB4Iter4IterGcE(f, size_hint) {
  let size_hint$2;
  if (size_hint === undefined) {
    size_hint$2 = undefined;
  } else {
    const _Some = size_hint;
    const _n = _Some;
    size_hint$2 = _n > 0 ? _n : _M0MPB4Iter4IterN6constrS657GcE;
  }
  return new _M0TPB4IterGcE(f, size_hint$2);
}
function _M0MPC16string10StringView9to__owned(self) {
  return self.str.substring(self.start, self.end);
}
function _M0MPC16string10StringView4iter(self) {
  const start = self.start;
  const end = self.end;
  const index = new _M0TPB8MutLocalGiE(start);
  return _M0MPB4Iter4IterGcE(() => {
    if (index.val < end) {
      const c1 = self.str.charCodeAt(index.val);
      if (c1 >= 55296 && c1 <= 56319 && (index.val + 1 | 0) < self.end) {
        const c2 = self.str.charCodeAt(index.val + 1 | 0);
        if (c2 >= 56320 && c2 <= 57343) {
          index.val = index.val + 2 | 0;
          return _M0FPB32code__point__of__surrogate__pair(c1, c2);
        }
      }
      index.val = index.val + 1 | 0;
      return c1;
    } else {
      return -1;
    }
  }, undefined);
}
function _M0MPC16string6String20unsafe__range__equal(self, start, other, other_start, len) {
  let _tmp$7 = 0;
  while (true) {
    const i = _tmp$7;
    if (i < len) {
      if (self.charCodeAt(start + i | 0) === other.charCodeAt(other_start + i | 0)) {
      } else {
        return false;
      }
      _tmp$7 = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return true;
}
function _M0IPC16string10StringViewPB2Eq5equal(self, other) {
  const len = self.end - self.start | 0;
  if (len === (other.end - other.start | 0)) {
    if (self.str === other.str && self.start === other.start) {
      return true;
    }
    return _M0MPC16string6String20unsafe__range__equal(self.str, self.start, other.str, other.start, len);
  } else {
    return false;
  }
}
function _M0MPC16string6String10from__iter(iter) {
  const buf = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  while (true) {
    const _bind$12 = _M0MPB4Iter4nextGcE(iter);
    if (_bind$12 === -1) {
      break;
    } else {
      const _Some = _bind$12;
      const _c = _Some;
      _M0IPB13StringBuilderPB6Logger11write__char(buf, _c);
      continue;
    }
  }
  return buf.val;
}
function _M0MPC16string6String28unsafe__exact__start__offset(self, base, end_bound, start) {
  const len = end_bound - base | 0;
  if (start >= 0 && start <= len) {
    const pos = base + start | 0;
    if (start > 0 && start < len) {
      const _p$4 = self.charCodeAt(pos);
      if (!(_p$4 >= 56320 && _p$4 <= 57343)) {
      } else {
        $panic();
      }
    }
    return pos;
  } else {
    return $panic();
  }
}
function _M0MPC16string6String26unsafe__exact__end__offset(self, base, lo, end_bound, end) {
  const rel_lo = lo - base | 0;
  const len = end_bound - base | 0;
  if (end >= rel_lo && end <= len) {
    const pos = base + end | 0;
    if (end > rel_lo && end < len) {
      const _p$4 = self.charCodeAt(pos);
      if (!(_p$4 >= 56320 && _p$4 <= 57343)) {
      } else {
        $panic();
      }
    }
    return pos;
  } else {
    return $panic();
  }
}
function _M0MPC16string6String24char__length__ge_2einner(self, len, start, end) {
  let end$2;
  if (end === undefined) {
    end$2 = self.length;
  } else {
    const _Some = end;
    end$2 = _Some;
  }
  let _tmp$7 = start;
  let _tmp$8 = 0;
  while (true) {
    const index = _tmp$7;
    const count = _tmp$8;
    if (index < end$2 && count < len) {
      const c1 = self.charCodeAt(index);
      if (c1 >= 55296 && c1 <= 56319 && (index + 1 | 0) < end$2) {
        const c2 = self.charCodeAt(index + 1 | 0);
        if (c2 >= 56320 && c2 <= 57343) {
          _tmp$7 = index + 2 | 0;
          _tmp$8 = count + 1 | 0;
          continue;
        } else {
          $panic("invalid surrogate pair");
        }
      }
      _tmp$7 = index + 1 | 0;
      _tmp$8 = count + 1 | 0;
      continue;
    } else {
      return count >= len;
    }
  }
}
function _M0MPC16string6String31offset__of__nth__char__backward(self, n, start_offset, end_offset) {
  let _tmp$7 = end_offset;
  let _tmp$8 = 0;
  while (true) {
    const utf16_offset = _tmp$7;
    const char_count = _tmp$8;
    if ((utf16_offset - 1 | 0) >= start_offset && char_count < n) {
      const c = self.charCodeAt(utf16_offset - 1 | 0);
      if (c >= 56320 && c <= 57343) {
        _tmp$7 = utf16_offset - 2 | 0;
        _tmp$8 = char_count + 1 | 0;
        continue;
      } else {
        _tmp$7 = utf16_offset - 1 | 0;
        _tmp$8 = char_count + 1 | 0;
        continue;
      }
    } else {
      return char_count < n || utf16_offset < start_offset ? undefined : utf16_offset;
    }
  }
}
function _M0MPC16string6String30offset__of__nth__char__forward(self, n, start_offset, end_offset) {
  if (start_offset >= 0 && start_offset <= end_offset) {
    let _tmp$7 = start_offset;
    let _tmp$8 = 0;
    while (true) {
      const utf16_offset = _tmp$7;
      const char_count = _tmp$8;
      if (utf16_offset < end_offset && char_count < n) {
        const c = self.charCodeAt(utf16_offset);
        if (c >= 55296 && c <= 56319) {
          _tmp$7 = utf16_offset + 2 | 0;
          _tmp$8 = char_count + 1 | 0;
          continue;
        } else {
          _tmp$7 = utf16_offset + 1 | 0;
          _tmp$8 = char_count + 1 | 0;
          continue;
        }
      } else {
        return char_count < n || utf16_offset >= end_offset ? undefined : utf16_offset;
      }
    }
  } else {
    return $panic("Invalid start index");
  }
}
function _M0MPC16string6String29offset__of__nth__char_2einner(self, i, start, end) {
  let end$2;
  if (end === undefined) {
    end$2 = self.length;
  } else {
    const _Some = end;
    end$2 = _Some;
  }
  return i >= 0 ? _M0MPC16string6String30offset__of__nth__char__forward(self, i, start, end$2) : i < (start - end$2 | 0) ? undefined : _M0MPC16string6String31offset__of__nth__char__backward(self, -i | 0, start, end$2);
}
function _M0IPB13StringBuilderPB6Logger11write__view(self, str) {
  self.val = `${self.val}${_M0MPC16string10StringView9to__owned(str)}`;
}
function _M0FPB19kmp__failure__table(pattern) {
  const m = pattern.end - pattern.start | 0;
  const table = $make_array_len_and_init(m, 0);
  let k = 0;
  let _tmp$7 = 1;
  while (true) {
    const i = _tmp$7;
    if (i < m) {
      const c = pattern.str.charCodeAt(pattern.start + i | 0);
      while (true) {
        if (k > 0 && c !== pattern.str.charCodeAt(pattern.start + k | 0)) {
          const _tmp$8 = k - 1 | 0;
          k = _tmp$8 >>> 0 < table.length ? table[_tmp$8] : $oob();
          continue;
        } else {
          break;
        }
      }
      if (c === pattern.str.charCodeAt(pattern.start + k | 0)) {
        k = k + 1 | 0;
      }
      if (i >>> 0 < table.length) {
        table[i] = k;
      } else {
        $oob();
      }
      _tmp$7 = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return table;
}
function _M0FPB24find__pattern__kmp__from(target, pattern, start) {
  const n = target.end - target.start | 0;
  const m = pattern.end - pattern.start | 0;
  const table = _M0FPB19kmp__failure__table(pattern);
  let k = 0;
  let _tmp$7 = start;
  while (true) {
    const i = _tmp$7;
    if (i < n) {
      const c = target.str.charCodeAt(target.start + i | 0);
      while (true) {
        if (k > 0 && c !== pattern.str.charCodeAt(pattern.start + k | 0)) {
          const _tmp$8 = k - 1 | 0;
          k = _tmp$8 >>> 0 < table.length ? table[_tmp$8] : $oob();
          continue;
        } else {
          break;
        }
      }
      if (c === pattern.str.charCodeAt(pattern.start + k | 0)) {
        k = k + 1 | 0;
      }
      if (k === m) {
        return (i - m | 0) + 1 | 0;
      }
      _tmp$7 = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return undefined;
}
function _M0FPB36find__two__anchor__candidate__scalar(data, start, candidate_end, first, last_offset, last) {
  let _tmp$7 = start;
  while (true) {
    const pos = _tmp$7;
    if (pos < candidate_end) {
      if (data.charCodeAt(pos) === first && data.charCodeAt(pos + last_offset | 0) === last) {
        return pos;
      }
      _tmp$7 = pos + 1 | 0;
      continue;
    } else {
      return -1;
    }
  }
}
function _M0FPB42find__two__anchor__candidate__from__string(data, start, candidate_end, first, last_offset, last) {
  return _M0FPB36find__two__anchor__candidate__scalar(data, start, candidate_end, first, last_offset, last);
}
function _M0FPB21string__ranges__equal(left, left_start, right, right_start, length) {
  let _tmp$7 = 0;
  while (true) {
    const i = _tmp$7;
    if (i < length) {
      if (left.charCodeAt(left_start + i | 0) !== right.charCodeAt(right_start + i | 0)) {
        return false;
      }
      _tmp$7 = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return true;
}
function _M0FPB22find__by__two__anchors(target, pattern) {
  const target_len = target.end - target.start | 0;
  const pattern_len = pattern.end - pattern.start | 0;
  const target_start = target.start;
  const pattern_start = pattern.start;
  const last_offset = pattern_len - 1 | 0;
  const candidate_end = ((target_start + target_len | 0) - pattern_len | 0) + 1 | 0;
  const first = pattern.str.charCodeAt(pattern.start);
  const last = pattern.str.charCodeAt(pattern.start + last_offset | 0);
  const middle_len = last_offset - 1 | 0;
  let _tmp$7 = target_start;
  let _tmp$8 = 0;
  while (true) {
    const pos = _tmp$7;
    const failures = _tmp$8;
    if (pos < candidate_end) {
      const found = _M0FPB42find__two__anchor__candidate__from__string(target.str, pos, candidate_end, first, last_offset, last);
      if (found < 0) {
        return undefined;
      }
      if (_M0FPB21string__ranges__equal(target.str, found + 1 | 0, pattern.str, pattern_start + 1 | 0, middle_len)) {
        return found - target_start | 0;
      }
      const failures$2 = failures + 1 | 0;
      const scanned = found - target_start | 0;
      if (failures$2 > 64 || failures$2 > (4 + (scanned / 8 | 0) | 0)) {
        return _M0FPB24find__pattern__kmp__from(target, pattern, scanned + 1 | 0);
      }
      _tmp$7 = found + 1 | 0;
      _tmp$8 = failures$2;
      continue;
    } else {
      return undefined;
    }
  }
}
function _M0FPB13find__pattern(target, pattern) {
  if ((pattern.end - pattern.start | 0) <= 250) {
    const target_start = target.start;
    const pattern_start = pattern.start;
    const found = _M0FPB13js__index__of(target.str, target_start, target_start + (target.end - target.start | 0) | 0, _M0FPB13js__substring(pattern.str, pattern_start, pattern_start + (pattern.end - pattern.start | 0) | 0));
    return found < 0 ? undefined : found - target_start | 0;
  } else {
    return _M0FPB22find__by__two__anchors(target, pattern);
  }
}
function _M0FPB24find__code__unit__scalar(data, start, end, code) {
  let _tmp$7 = start;
  while (true) {
    const pos = _tmp$7;
    if (pos < end) {
      if (data.charCodeAt(pos) === code) {
        return pos;
      }
      _tmp$7 = pos + 1 | 0;
      continue;
    } else {
      return -1;
    }
  }
}
function _M0FPB30find__code__unit__from__string(data, start, end, code) {
  return (end - start | 0) <= 8 ? _M0FPB24find__code__unit__scalar(data, start, end, code) : _M0FPB13js__index__of(data, start, end, _M0FPB22js__code__unit__string(code));
}
function _M0FPB28find__code__unit__from__view(target, start, end, code) {
  const target_start = target.start;
  const found = _M0FPB30find__code__unit__from__string(target.str, target_start + start | 0, target_start + end | 0, code);
  return found < 0 ? -1 : found - target_start | 0;
}
function _M0MPC16string10StringView16find__code__unit(self, code) {
  const found = _M0FPB28find__code__unit__from__view(self, 0, self.end - self.start | 0, code);
  return found < 0 ? undefined : found;
}
function _M0MPC16string10StringView4find(self, str) {
  const pattern_len = str.end - str.start | 0;
  switch (pattern_len) {
    case 0: {
      return _M0MPC16string10StringView4findN6constrS876;
    }
    case 1: {
      return _M0MPC16string10StringView16find__code__unit(self, str.str.charCodeAt(str.start));
    }
    default: {
      return pattern_len > (self.end - self.start | 0) ? undefined : _M0FPB13find__pattern(self, str);
    }
  }
}
function _M0IPC16string6StringPB4Show10to__string(self) {
  return self;
}
function _M0MPC16string6String6repeat(self, n) {
  if (n < 0) {
    return $panic("negative repeat count");
  } else {
    if (n === 0) {
      return "";
    } else {
      if (n === 1) {
        return self;
      } else {
        const len = self.length;
        const total = Math.imul(len, n) | 0;
        if (len === 0 || (total / n | 0) === len) {
          const buf = _M0MPB13StringBuilder21StringBuilder_2einner(total);
          const str = self;
          let _tmp$7 = 0;
          while (true) {
            const _ = _tmp$7;
            if (_ < n) {
              buf.val = `${buf.val}${str}`;
              _tmp$7 = _ + 1 | 0;
              continue;
            } else {
              break;
            }
          }
          return buf.val;
        } else {
          return $panic("repeat result too large");
        }
      }
    }
  }
}
function _M0MPC16string10StringView11has__suffix(self, str) {
  const self_len = self.end - self.start | 0;
  const str_len = str.end - str.start | 0;
  if (str_len <= self_len) {
    const start = self_len - str_len | 0;
    return str_len === 0 || self.str.charCodeAt(self.start + start | 0) === str.str.charCodeAt(str.start) ? _M0MPC16string6String20unsafe__range__equal(self.str, self.start + start | 0, str.str, str.start, str_len) : false;
  } else {
    return false;
  }
}
function _M0MPC16string6String11has__suffix(self, str) {
  return _M0MPC16string10StringView11has__suffix(new _M0TPC16string10StringView(self, 0, self.length), str);
}
function _M0MPC16string10StringView11has__prefix(self, str) {
  const str_len = str.end - str.start | 0;
  return str_len <= (self.end - self.start | 0) ? (str_len === 0 || self.str.charCodeAt(self.start) === str.str.charCodeAt(str.start) ? _M0MPC16string6String20unsafe__range__equal(self.str, self.start, str.str, str.start, str_len) : false) : false;
}
function _M0MPC16string6String11has__prefix(self, str) {
  return _M0MPC16string10StringView11has__prefix(new _M0TPC16string10StringView(self, 0, self.length), str);
}
function _M0MPC16string10StringView13strip__suffix(self, suffix) {
  const self_len = self.end - self.start | 0;
  const suffix_len = suffix.end - suffix.start | 0;
  return self_len >= suffix_len && _M0IPC16string10StringViewPB2Eq5equal(_M0MPC16string10StringView12unsafe__view(self, self_len - suffix_len | 0, self.end - self.start | 0), suffix) ? _M0MPC16string10StringView12unsafe__view(self, 0, self_len - suffix_len | 0) : undefined;
}
function _M0MPC16string6String13strip__suffix(self, suffix) {
  return _M0MPC16string10StringView13strip__suffix(new _M0TPC16string10StringView(self, 0, self.length), suffix);
}
function _M0MPC16string10StringView13strip__prefix(self, prefix) {
  const prefix_len = prefix.end - prefix.start | 0;
  return (self.end - self.start | 0) >= prefix_len && _M0IPC16string10StringViewPB2Eq5equal(_M0MPC16string10StringView12unsafe__view(self, 0, prefix_len), prefix) ? _M0MPC16string10StringView12unsafe__view(self, prefix_len, self.end - self.start | 0) : undefined;
}
function _M0MPC15array5Array13Array_2einnerGRPC16string10StringViewE(capacity) {
  return capacity >= 0 ? (capacity === 0 ? new _M0TPB5ArrayGRPC16string10StringViewE([], 0) : new _M0TPB5ArrayGRPC16string10StringViewE(new Array(capacity), 0)) : $panic("capacity must be non-negative");
}
function _M0FPB23array__growth__capacity(current, len, required) {
  if (required < len) {
    $panic("Array capacity overflow");
  }
  const start = current === 0 ? 8 : current;
  let _tmp$7 = start;
  while (true) {
    const space = _tmp$7;
    if (space < required) {
      const next = Math.imul(space, 2) | 0;
      if (next <= space) {
        return required;
      }
      _tmp$7 = next;
      continue;
    } else {
      return space;
    }
  }
}
function _M0MPC15array5Array8capacityGRP28Cici02216cnaddr5AliasE(self) {
  return self.buf.length;
}
function _M0MPC15array5Array8capacityGcE(self) {
  return self.buf.length;
}
function _M0MPC15array5Array8capacityGiE(self) {
  return self.buf.length;
}
function _M0MPC15array5Array14resize__bufferGRP28Cici02216cnaddr5AliasE(self, new_capacity) {
  const old_buf = self.buf;
  self.buf = [];
  const len = self.len;
  const copy_len = len < new_capacity ? len : new_capacity;
  const new_buf = _M0MPB18UninitializedArray23make__and__blit_2einnerGRP28Cici02216cnaddr5AliasE(old_buf, new_capacity, copy_len, 0, 0);
  self.buf = new_buf;
}
function _M0MPC15array5Array14resize__bufferGcE(self, new_capacity) {
  const old_buf = self.buf;
  self.buf = [];
  const len = self.len;
  const copy_len = len < new_capacity ? len : new_capacity;
  const new_buf = _M0MPB18UninitializedArray23make__and__blit_2einnerGcE(old_buf, new_capacity, copy_len, 0, 0);
  self.buf = new_buf;
}
function _M0MPC15array5Array14resize__bufferGiE(self, new_capacity) {
  const old_buf = self.buf;
  self.buf = [];
  const len = self.len;
  const copy_len = len < new_capacity ? len : new_capacity;
  const new_buf = _M0MPB18UninitializedArray23make__and__blit_2einnerGiE(old_buf, new_capacity, copy_len, 0, 0);
  self.buf = new_buf;
}
function _M0MPC15array5Array7reallocGRP28Cici02216cnaddr5AliasE(self, required) {
  const old_cap = _M0MPC15array5Array8capacityGRP28Cici02216cnaddr5AliasE(self);
  const new_cap = _M0FPB23array__growth__capacity(old_cap, self.len, required);
  _M0MPC15array5Array14resize__bufferGRP28Cici02216cnaddr5AliasE(self, new_cap);
}
function _M0MPC15array5Array7reallocGcE(self, required) {
  const old_cap = _M0MPC15array5Array8capacityGcE(self);
  const new_cap = _M0FPB23array__growth__capacity(old_cap, self.len, required);
  _M0MPC15array5Array14resize__bufferGcE(self, new_cap);
}
function _M0MPC15array5Array7reallocGiE(self, required) {
  const old_cap = _M0MPC15array5Array8capacityGiE(self);
  const new_cap = _M0FPB23array__growth__capacity(old_cap, self.len, required);
  _M0MPC15array5Array14resize__bufferGiE(self, new_cap);
}
function _M0MPC15array5Array4pushGRP28Cici02216cnaddr5AliasE(self, value) {
  if (self.len === self.buf.length) {
    _M0MPC15array5Array7reallocGRP28Cici02216cnaddr5AliasE(self, self.len + 1 | 0);
  }
  const length = self.len;
  self.buf[length] = value;
  self.len = length + 1 | 0;
}
function _M0MPC15array5Array4pushGcE(self, value) {
  if (self.len === self.buf.length) {
    _M0MPC15array5Array7reallocGcE(self, self.len + 1 | 0);
  }
  const length = self.len;
  self.buf[length] = value;
  self.len = length + 1 | 0;
}
function _M0MPC15array5Array4pushGiE(self, value) {
  if (self.len === self.buf.length) {
    _M0MPC15array5Array7reallocGiE(self, self.len + 1 | 0);
  }
  const length = self.len;
  self.buf[length] = value;
  self.len = length + 1 | 0;
}
function _M0FPB36string__contains__code__unit__scalar(str, start, end, code) {
  let _tmp$7 = start;
  while (true) {
    const i = _tmp$7;
    if (i < end) {
      if (str.charCodeAt(i) === code) {
        return true;
      }
      _tmp$7 = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return false;
}
function _M0FPB28string__contains__code__unit(str, start, end, code) {
  return _M0FPB36string__contains__code__unit__scalar(str, start, end, code);
}
function _M0MPC16string10StringView20contains__code__unit(self, code) {
  return _M0FPB28string__contains__code__unit(self.str, self.start, self.end, code);
}
function _M0FPB23build__ascii__char__set(chars) {
  let bits0 = 0;
  let bits1 = 0;
  let bits2 = 0;
  let bits3 = 0;
  const _bind$12 = chars.str;
  const _bind$13 = chars.start;
  const _bind$14 = chars.end;
  let _tmp$7 = _bind$13;
  while (true) {
    const _string_index = _tmp$7;
    if (_string_index < _bind$14) {
      let _decoded_next_string_index;
      let _decoded_char;
      _L$2: {
        const _bind$15 = _bind$12.charCodeAt(_string_index);
        if (_bind$15 >= 55296 && _bind$15 <= 56319 && (_string_index + 1 | 0) < _bind$14) {
          const _bind$16 = _bind$12.charCodeAt(_string_index + 1 | 0);
          if (_bind$16 >= 56320 && _bind$16 <= 57343) {
            const _tmp$8 = _string_index + 2 | 0;
            const _p$4 = (((Math.imul(_bind$15 - 55296 | 0, 1024) | 0) + _bind$16 | 0) - 56320 | 0) + 65536 | 0;
            _decoded_next_string_index = _tmp$8;
            _decoded_char = _p$4;
            break _L$2;
          } else {
            const _tmp$8 = _string_index + 1 | 0;
            const _p$4 = _bind$15;
            _decoded_next_string_index = _tmp$8;
            _decoded_char = _p$4;
            break _L$2;
          }
        } else {
          const _tmp$8 = _string_index + 1 | 0;
          const _p$4 = _bind$15;
          _decoded_next_string_index = _tmp$8;
          _decoded_char = _p$4;
          break _L$2;
        }
      }
      const code = _decoded_char;
      if (code >>> 0 < 128 >>> 0) {
        const bit = 1 << (code & 31);
        const _bind$15 = code >>> 5 | 0;
        switch (_bind$15) {
          case 0: {
            bits0 = bits0 | bit;
            break;
          }
          case 1: {
            bits1 = bits1 | bit;
            break;
          }
          case 2: {
            bits2 = bits2 | bit;
            break;
          }
          default: {
            bits3 = bits3 | bit;
          }
        }
      } else {
        return undefined;
      }
      _tmp$7 = _decoded_next_string_index;
      continue;
    } else {
      break;
    }
  }
  return { _0: bits0, _1: bits1, _2: bits2, _3: bits3 };
}
function _M0FPB26ascii__char__set__contains(bits0, bits1, bits2, bits3, code) {
  if (code >>> 0 < 128 >>> 0) {
    const bit = 1 << (code & 31);
    const _bind$12 = code >>> 5 | 0;
    switch (_bind$12) {
      case 0: {
        return (bits0 & bit) !== 0;
      }
      case 1: {
        return (bits1 & bit) !== 0;
      }
      case 2: {
        return (bits2 & bit) !== 0;
      }
      default: {
        return (bits3 & bit) !== 0;
      }
    }
  } else {
    return false;
  }
}
function _M0FPB34string__trim__start__ascii__scalar(str, start, end, bits0, bits1, bits2, bits3) {
  let _tmp$7 = start;
  while (true) {
    const pos = _tmp$7;
    let _tmp$8;
    if (pos < end) {
      const _p$4 = str.charCodeAt(pos);
      _tmp$8 = _M0FPB26ascii__char__set__contains(bits0, bits1, bits2, bits3, _p$4);
    } else {
      _tmp$8 = false;
    }
    if (_tmp$8) {
      _tmp$7 = pos + 1 | 0;
      continue;
    } else {
      return pos;
    }
  }
}
function _M0FPB32string__trim__end__ascii__scalar(str, start, end, bits0, bits1, bits2, bits3) {
  let _tmp$7 = end;
  while (true) {
    const pos = _tmp$7;
    let _tmp$8;
    if (pos > start) {
      const _p$4 = str.charCodeAt(pos - 1 | 0);
      _tmp$8 = _M0FPB26ascii__char__set__contains(bits0, bits1, bits2, bits3, _p$4);
    } else {
      _tmp$8 = false;
    }
    if (_tmp$8) {
      _tmp$7 = pos - 1 | 0;
      continue;
    } else {
      return pos;
    }
  }
}
function _M0FPB26string__trim__start__ascii(str, start, end, _chars, bits0, bits1, bits2, bits3) {
  return _M0FPB34string__trim__start__ascii__scalar(str, start, end, bits0, bits1, bits2, bits3);
}
function _M0FPB24string__trim__end__ascii(str, start, end, _chars, bits0, bits1, bits2, bits3) {
  return _M0FPB32string__trim__end__ascii__scalar(str, start, end, bits0, bits1, bits2, bits3);
}
function _M0MPC16string10StringView14contains__char(self, c) {
  const len = self.end - self.start | 0;
  if (len > 0) {
    const c$2 = c;
    if (c$2 >= 0 && c$2 <= 65535) {
      return _M0MPC16string10StringView20contains__code__unit(self, c$2 & 65535);
    } else {
      if (c$2 < 0) {
        return false;
      } else {
        if (len >= 2) {
          const adj = c$2 - 65536 | 0;
          const high = 55296 + (adj >> 10) | 0;
          if (high <= 65535) {
            const high$2 = high & 65535;
            const low = (56320 + (adj & 1023) | 0) & 65535;
            let _tmp$7 = 0;
            while (true) {
              const i = _tmp$7;
              if (i < (len - 1 | 0)) {
                if (self.str.charCodeAt(self.start + i | 0) === high$2) {
                  if (self.str.charCodeAt(self.start + (i + 1 | 0) | 0) === low) {
                    return true;
                  }
                  _tmp$7 = i + 2 | 0;
                  continue;
                }
                _tmp$7 = i + 1 | 0;
                continue;
              } else {
                break;
              }
            }
          } else {
            return false;
          }
        } else {
          return false;
        }
      }
    }
    return false;
  } else {
    return false;
  }
}
function _M0MPC16string10StringView24trim__start__with__chars(self, chars) {
  let _tmp$7 = self;
  while (true) {
    const x = _tmp$7;
    if ((x.end - x.start | 0) === 0) {
      return x;
    } else {
      const _c = _M0MPC16string6String16unsafe__char__at(x.str, _M0MPC16string6String29offset__of__nth__char_2einner(x.str, 0, x.start, x.end));
      const _tmp$8 = x.str;
      const _bind$12 = _M0MPC16string6String29offset__of__nth__char_2einner(x.str, 1, x.start, x.end);
      let _tmp$9;
      if (_bind$12 === undefined) {
        _tmp$9 = x.end;
      } else {
        const _Some = _bind$12;
        _tmp$9 = _Some;
      }
      const _x = new _M0TPC16string10StringView(_tmp$8, _tmp$9, x.end);
      if (_M0MPC16string10StringView14contains__char(chars, _c)) {
        _tmp$7 = _x;
        continue;
      } else {
        return x;
      }
    }
  }
}
function _M0MPC16string10StringView22trim__end__with__chars(self, chars) {
  let _tmp$7 = self;
  while (true) {
    const x = _tmp$7;
    if ((x.end - x.start | 0) === 0) {
      return x;
    } else {
      const _c = _M0MPC16string6String16unsafe__char__at(x.str, _M0MPC16string6String29offset__of__nth__char_2einner(x.str, -1, x.start, x.end));
      const _x = new _M0TPC16string10StringView(x.str, x.start, _M0MPC16string6String29offset__of__nth__char_2einner(x.str, -1, x.start, x.end));
      if (_M0MPC16string10StringView14contains__char(chars, _c)) {
        _tmp$7 = _x;
        continue;
      } else {
        return x;
      }
    }
  }
}
function _M0MPC16string10StringView12trim_2einner(self, chars) {
  const _bind$12 = _M0FPB23build__ascii__char__set(chars);
  if (_bind$12 === undefined) {
    return _M0MPC16string10StringView22trim__end__with__chars(_M0MPC16string10StringView24trim__start__with__chars(self, chars), chars);
  } else {
    const _Some = _bind$12;
    const _x = _Some;
    const _bits0 = _x._0;
    const _bits1 = _x._1;
    const _bits2 = _x._2;
    const _bits3 = _x._3;
    const start = _M0FPB26string__trim__start__ascii(self.str, self.start, self.end, chars, _bits0, _bits1, _bits2, _bits3);
    const end = _M0FPB24string__trim__end__ascii(self.str, start, self.end, chars, _bits0, _bits1, _bits2, _bits3);
    return new _M0TPC16string10StringView(self.str, start, end);
  }
}
function _M0MPC16string6String12trim_2einner(self, chars) {
  return _M0MPC16string10StringView12trim_2einner(new _M0TPC16string10StringView(self, 0, self.length), chars);
}
function _M0MPC16string6String4trim(self, chars$46$opt) {
  let chars;
  if (chars$46$opt === undefined) {
    chars = _M0MPC16string6String4trimN6recordS1239;
  } else {
    const _Some = chars$46$opt;
    chars = _Some;
  }
  return _M0MPC16string6String12trim_2einner(self, chars);
}
function _M0MPC16string6String4iter(self) {
  const len = self.length;
  const index = new _M0TPB8MutLocalGiE(0);
  return _M0MPB4Iter4IterGcE(() => {
    if (index.val < len) {
      const c1 = self.charCodeAt(index.val);
      if (c1 >= 55296 && c1 <= 56319 && (index.val + 1 | 0) < len) {
        const c2 = self.charCodeAt(index.val + 1 | 0);
        if (c2 >= 56320 && c2 <= 57343) {
          const c = _M0FPB32code__point__of__surrogate__pair(c1, c2);
          index.val = index.val + 2 | 0;
          return c;
        }
      }
      index.val = index.val + 1 | 0;
      return c1;
    } else {
      return -1;
    }
  }, undefined);
}
function _M0MPB4Iter3mapGcRPC16string10StringViewE(self, f) {
  return new _M0TPB4IterGRPC16string10StringViewE(() => {
    const _bind$12 = _M0MPB4Iter4nextGcE(self);
    if (_bind$12 === -1) {
      return undefined;
    } else {
      const _Some = _bind$12;
      const _x = _Some;
      return f(_x);
    }
  }, self.size_hint);
}
function _M0IPC14char4CharPB4Show10to__string(self) {
  return String.fromCodePoint(self);
}
function _M0MPC16string10StringView5split(self, sep) {
  const sep_len = sep.end - sep.start | 0;
  if (sep_len === 0) {
    return _M0MPB4Iter3mapGcRPC16string10StringViewE(_M0MPC16string10StringView4iter(self), (c) => {
      const _bind$12 = _M0IPC14char4CharPB4Show10to__string(c);
      return new _M0TPC16string10StringView(_bind$12, 0, _bind$12.length);
    });
  }
  const remaining = new _M0TPB8MutLocalGORPC16string10StringViewE(self);
  return _M0MPB4Iter4IterGUsRPC14json4JsonEE(() => {
    const _bind$12 = remaining.val;
    if (_bind$12 === undefined) {
      return undefined;
    } else {
      const _Some = _bind$12;
      const _view = _Some;
      const _bind$13 = _M0MPC16string10StringView4find(_view, sep);
      if (_bind$13 === undefined) {
        remaining.val = undefined;
        return _view;
      } else {
        const _Some$2 = _bind$13;
        const _end = _Some$2;
        remaining.val = _M0MPC16string10StringView12unsafe__view(_view, _end + sep_len | 0, _view.end - _view.start | 0);
        return _M0MPC16string10StringView12unsafe__view(_view, 0, _end);
      }
    }
  }, undefined);
}
function _M0MPC16string6String5split(self, sep) {
  return _M0MPC16string10StringView5split(new _M0TPC16string10StringView(self, 0, self.length), sep);
}
function _M0MPC16string10StringView11split__once(self, needle) {
  const _bind$12 = _M0MPC16string10StringView4find(self, needle);
  if (_bind$12 === undefined) {
    return undefined;
  } else {
    const _Some = _bind$12;
    const _index = _Some;
    return { _0: _M0MPC16string10StringView12unsafe__view(self, 0, _index), _1: _M0MPC16string10StringView12unsafe__view(self, _index + (needle.end - needle.start | 0) | 0, self.end - self.start | 0) };
  }
}
function _M0MPB4Iter9to__arrayGRPC16string10StringViewE(self) {
  const _bind$12 = self.size_hint;
  let result;
  if (_bind$12 === undefined) {
    result = new _M0TPB5ArrayGRPC16string10StringViewE([], 0);
  } else {
    const _Some = _bind$12;
    const _n = _Some;
    result = _M0MPC15array5Array13Array_2einnerGRPC16string10StringViewE(_n);
  }
  while (true) {
    const _bind$13 = _M0MPB4Iter4nextGUsRPC14json4JsonEE(self);
    if (_bind$13 === undefined) {
      break;
    } else {
      const _Some = _bind$13;
      const _x = _Some;
      _M0MPC15array5Array4pushGRP28Cici02216cnaddr5AliasE(result, _x);
      continue;
    }
  }
  return result;
}
function _M0IPC16string6StringPB12ToStringView16to__string__view(self) {
  return new _M0TPC16string10StringView(self, 0, self.length);
}
function _M0FPB19join__string__viewsGRPC16string10StringViewE(parts, separator) {
  if ((parts.end - parts.start | 0) === 0) {
    return "";
  } else {
    if ((parts.end - parts.start | 0) === 1) {
      const _one = parts.buf[parts.start];
      return _M0MPC16string10StringView9to__owned(_one);
    } else {
      const _first = parts.buf[parts.start];
      const _x_buf = parts.buf;
      const _x_start = 1 + parts.start | 0;
      const _x_end = parts.end;
      const separator$2 = _M0MPC16string10StringView9to__owned(separator);
      let result = _M0MPC16string10StringView9to__owned(_first);
      const _bind$12 = _x_end - _x_start | 0;
      let _tmp$7 = 0;
      while (true) {
        const _ = _tmp$7;
        if (_ < _bind$12) {
          const part = _x_buf[_x_start + _ | 0];
          result = `${result}${separator$2}`;
          result = `${result}${_M0MPC16string10StringView9to__owned(part)}`;
          _tmp$7 = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      return result;
    }
  }
}
function _M0FPB19join__string__viewsGsE(parts, separator) {
  if ((parts.end - parts.start | 0) === 0) {
    return "";
  } else {
    if ((parts.end - parts.start | 0) === 1) {
      const _one = parts.buf[parts.start];
      return _M0MPC16string10StringView9to__owned(_M0IPC16string6StringPB12ToStringView16to__string__view(_one));
    } else {
      const _first = parts.buf[parts.start];
      const _x_buf = parts.buf;
      const _x_start = 1 + parts.start | 0;
      const _x_end = parts.end;
      const separator$2 = _M0MPC16string10StringView9to__owned(separator);
      let result = _M0MPC16string10StringView9to__owned(_M0IPC16string6StringPB12ToStringView16to__string__view(_first));
      const _bind$12 = _x_end - _x_start | 0;
      let _tmp$7 = 0;
      while (true) {
        const _ = _tmp$7;
        if (_ < _bind$12) {
          const part = _x_buf[_x_start + _ | 0];
          result = `${result}${separator$2}`;
          result = `${result}${_M0MPC16string10StringView9to__owned(_M0IPC16string6StringPB12ToStringView16to__string__view(part))}`;
          _tmp$7 = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      return result;
    }
  }
}
function _M0IPC16string6StringPB7Compare7compare(self, other) {
  const len = self.length;
  const _bind$12 = $compare_int(len, other.length);
  if (_bind$12 === 0) {
    let _tmp$7 = 0;
    while (true) {
      const i = _tmp$7;
      if (i < len) {
        const x = self.charCodeAt(i);
        const y = other.charCodeAt(i);
        if (x !== y) {
          return x < y ? -1 : 1;
        }
        _tmp$7 = i + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    return 0;
  } else {
    return _bind$12;
  }
}
function _M0IPC13int3IntPB4Show10to__string(self) {
  return _M0MPC13int3Int18to__string_2einner(self, 10);
}
function _M0MPC15array9ArrayView4iterGcE(self) {
  const i = new _M0TPB8MutLocalGiE(0);
  const len = self.end - self.start | 0;
  return _M0MPB4Iter4IterGcE(() => {
    if (i.val < len) {
      const elem = self.buf[self.start + i.val | 0];
      i.val = i.val + 1 | 0;
      return elem;
    } else {
      return -1;
    }
  }, len);
}
function _M0MPC15array9ArrayView4iterGRP28Cici02216cnaddr9CandidateE(self) {
  const i = new _M0TPB8MutLocalGiE(0);
  const len = self.end - self.start | 0;
  return _M0MPB4Iter4IterGUsRPC14json4JsonEE(() => {
    if (i.val < len) {
      const elem = self.buf[self.start + i.val | 0];
      i.val = i.val + 1 | 0;
      return elem;
    } else {
      return undefined;
    }
  }, len);
}
function _M0MPC15array5Array4iterGRP28Cici02216cnaddr9CandidateE(self) {
  return _M0MPC15array9ArrayView4iterGRP28Cici02216cnaddr9CandidateE(new _M0TPB9ArrayViewGRP28Cici02216cnaddr9CandidateE(self.buf, 0, self.len));
}
function _M0MPC15array9ArrayView6searchGsE(self, value) {
  const _bind$12 = self.end - self.start | 0;
  let _tmp$7 = 0;
  while (true) {
    const i = _tmp$7;
    if (i < _bind$12) {
      const x = self.buf[self.start + i | 0];
      if (x === value) {
        return i;
      }
      _tmp$7 = i + 1 | 0;
      continue;
    } else {
      return undefined;
    }
  }
}
function _M0MPC15array5Array20unsafe__make__uninitGRP28Cici02216cnaddr9NameMatchE(len) {
  return new _M0TPB5ArrayGRP28Cici02216cnaddr9NameMatchE(new Array(len), len);
}
function _M0MPC15array9ArrayView4joinGRPC16string10StringViewE(self, separator) {
  return _M0FPB19join__string__viewsGRPC16string10StringViewE(self, separator);
}
function _M0MPC15array9ArrayView4joinGsE(self, separator) {
  return _M0FPB19join__string__viewsGsE(self, separator);
}
function _M0IPC16option6OptionPB2Eq5equalGsE(self, other) {
  if (self === undefined) {
    return other === undefined;
  } else {
    const _Some = self;
    const _x = _Some;
    if (other === undefined) {
      return false;
    } else {
      const _Some$2 = other;
      const _y = _Some$2;
      return _x === _y;
    }
  }
}
function _M0MPC16option6Option10unwrap__orGRPC16string10StringViewE(self, default$$) {
  if (self === undefined) {
    return default$$;
  } else {
    const _Some = self;
    const _t = _Some;
    return _t;
  }
}
function _M0MPC16option6Option10unwrap__orGiE(self, default$$) {
  if (self === undefined) {
    return default$$;
  } else {
    const _Some = self;
    const _t = _Some;
    return _t;
  }
}
function _M0MPC16option6Option3mapGRPC16string10StringViewsE(self, f) {
  if (self === undefined) {
    return undefined;
  } else {
    const _Some = self;
    const _t = _Some;
    return f(_t);
  }
}
function _M0MPC16option6Option3mapGRP28Cici02216cnaddr6ChoiceRP28Cici02216cnaddr7ReadingE(self, f) {
  if (self === undefined) {
    return undefined;
  } else {
    const _Some = self;
    const _t = _Some;
    return f(_t);
  }
}
function _M0MPC16option6Option3mapGRP28Cici02216cnaddr6RegionRPB5ArrayGRP28Cici02216cnaddr6RegionEE(self, f) {
  if (self === undefined) {
    return undefined;
  } else {
    const _Some = self;
    const _t = _Some;
    return f(_t);
  }
}
function _M0MPC16option6Option3mapGRP28Cici02216cnaddr6RegionsE(self, f) {
  if (self === undefined) {
    return undefined;
  } else {
    const _Some = self;
    const _t = _Some;
    return f(_t);
  }
}
function _M0MPC16option6Option3mapGiRP28Cici02216cnaddr6RegionE(self, f) {
  if (self === undefined) {
    return undefined;
  } else {
    const _Some = self;
    const _t = _Some;
    return f(_t);
  }
}
function _M0MPC15array5Array31unsafe__make__and__blit_2einnerGRP28Cici02216cnaddr9CandidateE(src, allocate_len, len, src_offset, dst_offset) {
  return new _M0TPB5ArrayGRP28Cici02216cnaddr9CandidateE(_M0MPB18UninitializedArray23make__and__blit_2einnerGRP28Cici02216cnaddr5AliasE(src, allocate_len, len, src_offset, dst_offset), allocate_len);
}
function _M0MPC15array9ArrayView9to__ownedGRP28Cici02216cnaddr9CandidateE(self) {
  const len = self.end - self.start | 0;
  return len === 0 ? new _M0TPB5ArrayGRP28Cici02216cnaddr9CandidateE([], 0) : _M0MPC15array5Array31unsafe__make__and__blit_2einnerGRP28Cici02216cnaddr9CandidateE(self.buf, len, len, self.start, 0);
}
function _M0FPB21calc__grow__threshold(capacity) {
  return (Math.imul(capacity / 16 | 0, 13) | 0) + ((Math.imul(capacity % 16 | 0, 13) | 0) / 16 | 0) | 0;
}
function _M0MPC13int3Int20next__power__of__two(self) {
  if (self >= 0) {
    if (self <= 1) {
      return 1;
    }
    if (self > 1073741824) {
      return 1073741824;
    }
    return (2147483647 >> (Math.clz32(self - 1 | 0) - 1 | 0)) + 1 | 0;
  } else {
    return $panic();
  }
}
function _M0FPB8new__mapGsiE(capacity) {
  const capacity$2 = _M0MPC13int3Int20next__power__of__two(capacity);
  const _bind$12 = capacity$2 - 1 | 0;
  const _bind$13 = _M0FPB21calc__grow__threshold(capacity$2);
  const _bind$14 = $make_array_len_and_init(capacity$2, undefined);
  const _bind$15 = undefined;
  return new _M0TPB3MapGsiE(_bind$14, 0, capacity$2, _bind$12, _bind$13, _bind$15, -1);
}
function _M0FPB8new__mapGsRPC14json4JsonE(capacity) {
  const capacity$2 = _M0MPC13int3Int20next__power__of__two(capacity);
  const _bind$12 = capacity$2 - 1 | 0;
  const _bind$13 = _M0FPB21calc__grow__threshold(capacity$2);
  const _bind$14 = $make_array_len_and_init(capacity$2, undefined);
  const _bind$15 = undefined;
  return new _M0TPB3MapGsRPC14json4JsonE(_bind$14, 0, capacity$2, _bind$12, _bind$13, _bind$15, -1);
}
function _M0FPB8new__mapGcRP28Cici02216cnaddr8TrieNodeE(capacity) {
  const capacity$2 = _M0MPC13int3Int20next__power__of__two(capacity);
  const _bind$12 = capacity$2 - 1 | 0;
  const _bind$13 = _M0FPB21calc__grow__threshold(capacity$2);
  const _bind$14 = $make_array_len_and_init(capacity$2, undefined);
  const _bind$15 = undefined;
  return new _M0TPB3MapGcRP28Cici02216cnaddr8TrieNodeE(_bind$14, 0, capacity$2, _bind$12, _bind$13, _bind$15, -1);
}
function _M0FPB21capacity__for__length(length) {
  if (length <= _M0FPB21calc__grow__threshold(1073741824)) {
    let capacity = _M0MPC13int3Int20next__power__of__two(length);
    if (length > _M0FPB21calc__grow__threshold(capacity)) {
      capacity = Math.imul(capacity, 2) | 0;
    }
    return capacity;
  } else {
    return $panic("Map capacity overflow");
  }
}
function _M0MPB3Map20add__entry__to__tailGsiE(self, idx, entry) {
  const _bind$12 = self.tail;
  if (_bind$12 === -1) {
    self.head = entry;
  } else {
    const _tmp$7 = self.entries;
    const _p$4 = _bind$12 >>> 0 < _tmp$7.length ? _tmp$7[_bind$12] : $oob();
    let _tmp$8;
    if (_p$4 === undefined) {
      _tmp$8 = $panic();
    } else {
      const _p$5 = _p$4;
      _tmp$8 = _p$5;
    }
    _tmp$8.next = entry;
  }
  self.tail = idx;
  self.entries[idx] = entry;
  self.size = self.size + 1 | 0;
}
function _M0MPB3Map20add__entry__to__tailGsRPC14json4JsonE(self, idx, entry) {
  const _bind$12 = self.tail;
  if (_bind$12 === -1) {
    self.head = entry;
  } else {
    const _tmp$7 = self.entries;
    const _p$4 = _bind$12 >>> 0 < _tmp$7.length ? _tmp$7[_bind$12] : $oob();
    let _tmp$8;
    if (_p$4 === undefined) {
      _tmp$8 = $panic();
    } else {
      const _p$5 = _p$4;
      _tmp$8 = _p$5;
    }
    _tmp$8.next = entry;
  }
  self.tail = idx;
  self.entries[idx] = entry;
  self.size = self.size + 1 | 0;
}
function _M0MPB3Map20add__entry__to__tailGcRP28Cici02216cnaddr8TrieNodeE(self, idx, entry) {
  const _bind$12 = self.tail;
  if (_bind$12 === -1) {
    self.head = entry;
  } else {
    const _tmp$7 = self.entries;
    const _p$4 = _bind$12 >>> 0 < _tmp$7.length ? _tmp$7[_bind$12] : $oob();
    let _tmp$8;
    if (_p$4 === undefined) {
      _tmp$8 = $panic();
    } else {
      const _p$5 = _p$4;
      _tmp$8 = _p$5;
    }
    _tmp$8.next = entry;
  }
  self.tail = idx;
  self.entries[idx] = entry;
  self.size = self.size + 1 | 0;
}
function _M0MPB3Map10set__entryGsiE(self, entry, new_idx) {
  const _bind$12 = entry.next;
  if (_bind$12 === undefined) {
    self.tail = new_idx;
  } else {
    const _Some = _bind$12;
    const _next = _Some;
    _next.prev = new_idx;
  }
  self.entries[new_idx] = entry;
}
function _M0MPB3Map10set__entryGsRPC14json4JsonE(self, entry, new_idx) {
  const _bind$12 = entry.next;
  if (_bind$12 === undefined) {
    self.tail = new_idx;
  } else {
    const _Some = _bind$12;
    const _next = _Some;
    _next.prev = new_idx;
  }
  self.entries[new_idx] = entry;
}
function _M0MPB3Map10set__entryGcRP28Cici02216cnaddr8TrieNodeE(self, entry, new_idx) {
  const _bind$12 = entry.next;
  if (_bind$12 === undefined) {
    self.tail = new_idx;
  } else {
    const _Some = _bind$12;
    const _next = _Some;
    _next.prev = new_idx;
  }
  self.entries[new_idx] = entry;
}
function _M0MPB3Map10push__awayGsiE(self, idx, entry) {
  let _tmp$7 = entry.psl + 1 | 0;
  let _tmp$8 = idx + 1 & self.capacity_mask;
  let _tmp$9 = entry;
  while (true) {
    const psl = _tmp$7;
    const idx$2 = _tmp$8;
    const entry$2 = _tmp$9;
    const _bind$12 = self.entries[idx$2];
    if (_bind$12 === undefined) {
      entry$2.psl = psl;
      _M0MPB3Map10set__entryGsiE(self, entry$2, idx$2);
      return;
    } else {
      const _Some = _bind$12;
      const _curr_entry = _Some;
      if (psl > _curr_entry.psl) {
        entry$2.psl = psl;
        _M0MPB3Map10set__entryGsiE(self, entry$2, idx$2);
        _tmp$7 = _curr_entry.psl + 1 | 0;
        _tmp$8 = idx$2 + 1 & self.capacity_mask;
        _tmp$9 = _curr_entry;
        continue;
      } else {
        _tmp$7 = psl + 1 | 0;
        _tmp$8 = idx$2 + 1 & self.capacity_mask;
        continue;
      }
    }
  }
}
function _M0MPB3Map10push__awayGsRPC14json4JsonE(self, idx, entry) {
  let _tmp$7 = entry.psl + 1 | 0;
  let _tmp$8 = idx + 1 & self.capacity_mask;
  let _tmp$9 = entry;
  while (true) {
    const psl = _tmp$7;
    const idx$2 = _tmp$8;
    const entry$2 = _tmp$9;
    const _bind$12 = self.entries[idx$2];
    if (_bind$12 === undefined) {
      entry$2.psl = psl;
      _M0MPB3Map10set__entryGsRPC14json4JsonE(self, entry$2, idx$2);
      return;
    } else {
      const _Some = _bind$12;
      const _curr_entry = _Some;
      if (psl > _curr_entry.psl) {
        entry$2.psl = psl;
        _M0MPB3Map10set__entryGsRPC14json4JsonE(self, entry$2, idx$2);
        _tmp$7 = _curr_entry.psl + 1 | 0;
        _tmp$8 = idx$2 + 1 & self.capacity_mask;
        _tmp$9 = _curr_entry;
        continue;
      } else {
        _tmp$7 = psl + 1 | 0;
        _tmp$8 = idx$2 + 1 & self.capacity_mask;
        continue;
      }
    }
  }
}
function _M0MPB3Map10push__awayGcRP28Cici02216cnaddr8TrieNodeE(self, idx, entry) {
  let _tmp$7 = entry.psl + 1 | 0;
  let _tmp$8 = idx + 1 & self.capacity_mask;
  let _tmp$9 = entry;
  while (true) {
    const psl = _tmp$7;
    const idx$2 = _tmp$8;
    const entry$2 = _tmp$9;
    const _bind$12 = self.entries[idx$2];
    if (_bind$12 === undefined) {
      entry$2.psl = psl;
      _M0MPB3Map10set__entryGcRP28Cici02216cnaddr8TrieNodeE(self, entry$2, idx$2);
      return;
    } else {
      const _Some = _bind$12;
      const _curr_entry = _Some;
      if (psl > _curr_entry.psl) {
        entry$2.psl = psl;
        _M0MPB3Map10set__entryGcRP28Cici02216cnaddr8TrieNodeE(self, entry$2, idx$2);
        _tmp$7 = _curr_entry.psl + 1 | 0;
        _tmp$8 = idx$2 + 1 & self.capacity_mask;
        _tmp$9 = _curr_entry;
        continue;
      } else {
        _tmp$7 = psl + 1 | 0;
        _tmp$8 = idx$2 + 1 & self.capacity_mask;
        continue;
      }
    }
  }
}
function _M0MPB3Map20rehash__place__entryGsiE(self, outer) {
  const hash = outer.hash;
  let _tmp$7 = 0;
  let _tmp$8 = hash & self.capacity_mask;
  while (true) {
    const psl = _tmp$7;
    const idx = _tmp$8;
    const _bind$12 = self.entries[idx];
    if (_bind$12 === undefined) {
      outer.psl = psl;
      outer.prev = self.tail;
      _M0MPB3Map20add__entry__to__tailGsiE(self, idx, outer);
      return undefined;
    } else {
      const _Some = _bind$12;
      const _curr = _Some;
      if (psl > _curr.psl) {
        _M0MPB3Map10push__awayGsiE(self, idx, _curr);
        outer.psl = psl;
        outer.prev = self.tail;
        _M0MPB3Map20add__entry__to__tailGsiE(self, idx, outer);
        return undefined;
      } else {
        _tmp$7 = psl + 1 | 0;
        _tmp$8 = idx + 1 & self.capacity_mask;
        continue;
      }
    }
  }
}
function _M0MPB3Map20rehash__place__entryGsRPC14json4JsonE(self, outer) {
  const hash = outer.hash;
  let _tmp$7 = 0;
  let _tmp$8 = hash & self.capacity_mask;
  while (true) {
    const psl = _tmp$7;
    const idx = _tmp$8;
    const _bind$12 = self.entries[idx];
    if (_bind$12 === undefined) {
      outer.psl = psl;
      outer.prev = self.tail;
      _M0MPB3Map20add__entry__to__tailGsRPC14json4JsonE(self, idx, outer);
      return undefined;
    } else {
      const _Some = _bind$12;
      const _curr = _Some;
      if (psl > _curr.psl) {
        _M0MPB3Map10push__awayGsRPC14json4JsonE(self, idx, _curr);
        outer.psl = psl;
        outer.prev = self.tail;
        _M0MPB3Map20add__entry__to__tailGsRPC14json4JsonE(self, idx, outer);
        return undefined;
      } else {
        _tmp$7 = psl + 1 | 0;
        _tmp$8 = idx + 1 & self.capacity_mask;
        continue;
      }
    }
  }
}
function _M0MPB3Map20rehash__place__entryGcRP28Cici02216cnaddr8TrieNodeE(self, outer) {
  const hash = outer.hash;
  let _tmp$7 = 0;
  let _tmp$8 = hash & self.capacity_mask;
  while (true) {
    const psl = _tmp$7;
    const idx = _tmp$8;
    const _bind$12 = self.entries[idx];
    if (_bind$12 === undefined) {
      outer.psl = psl;
      outer.prev = self.tail;
      _M0MPB3Map20add__entry__to__tailGcRP28Cici02216cnaddr8TrieNodeE(self, idx, outer);
      return undefined;
    } else {
      const _Some = _bind$12;
      const _curr = _Some;
      if (psl > _curr.psl) {
        _M0MPB3Map10push__awayGcRP28Cici02216cnaddr8TrieNodeE(self, idx, _curr);
        outer.psl = psl;
        outer.prev = self.tail;
        _M0MPB3Map20add__entry__to__tailGcRP28Cici02216cnaddr8TrieNodeE(self, idx, outer);
        return undefined;
      } else {
        _tmp$7 = psl + 1 | 0;
        _tmp$8 = idx + 1 & self.capacity_mask;
        continue;
      }
    }
  }
}
function _M0MPB3Map4growGsiE(self) {
  const old_head = self.head;
  const new_capacity = self.capacity << 1;
  self.entries = $make_array_len_and_init(new_capacity, undefined);
  self.capacity = new_capacity;
  self.capacity_mask = new_capacity - 1 | 0;
  self.grow_at = _M0FPB21calc__grow__threshold(self.capacity);
  self.size = 0;
  self.head = undefined;
  self.tail = -1;
  let _tmp$7 = old_head;
  while (true) {
    const x = _tmp$7;
    if (x === undefined) {
      return;
    } else {
      const _Some = x;
      const _e = _Some;
      const next_in_chain = _e.next;
      _e.next = undefined;
      _M0MPB3Map20rehash__place__entryGsiE(self, _e);
      _tmp$7 = next_in_chain;
      continue;
    }
  }
}
function _M0MPB3Map4growGsRPC14json4JsonE(self) {
  const old_head = self.head;
  const new_capacity = self.capacity << 1;
  self.entries = $make_array_len_and_init(new_capacity, undefined);
  self.capacity = new_capacity;
  self.capacity_mask = new_capacity - 1 | 0;
  self.grow_at = _M0FPB21calc__grow__threshold(self.capacity);
  self.size = 0;
  self.head = undefined;
  self.tail = -1;
  let _tmp$7 = old_head;
  while (true) {
    const x = _tmp$7;
    if (x === undefined) {
      return;
    } else {
      const _Some = x;
      const _e = _Some;
      const next_in_chain = _e.next;
      _e.next = undefined;
      _M0MPB3Map20rehash__place__entryGsRPC14json4JsonE(self, _e);
      _tmp$7 = next_in_chain;
      continue;
    }
  }
}
function _M0MPB3Map4growGcRP28Cici02216cnaddr8TrieNodeE(self) {
  const old_head = self.head;
  const new_capacity = self.capacity << 1;
  self.entries = $make_array_len_and_init(new_capacity, undefined);
  self.capacity = new_capacity;
  self.capacity_mask = new_capacity - 1 | 0;
  self.grow_at = _M0FPB21calc__grow__threshold(self.capacity);
  self.size = 0;
  self.head = undefined;
  self.tail = -1;
  let _tmp$7 = old_head;
  while (true) {
    const x = _tmp$7;
    if (x === undefined) {
      return;
    } else {
      const _Some = x;
      const _e = _Some;
      const next_in_chain = _e.next;
      _e.next = undefined;
      _M0MPB3Map20rehash__place__entryGcRP28Cici02216cnaddr8TrieNodeE(self, _e);
      _tmp$7 = next_in_chain;
      continue;
    }
  }
}
function _M0MPB3Map15set__with__hashGsiE(self, key, value, hash) {
  let _tmp$7 = 0;
  let _tmp$8 = hash & self.capacity_mask;
  while (true) {
    const psl = _tmp$7;
    const idx = _tmp$8;
    const _bind$12 = self.entries[idx];
    if (_bind$12 === undefined) {
      if (self.size >= self.grow_at) {
        _M0MPB3Map4growGsiE(self);
        _tmp$7 = 0;
        _tmp$8 = hash & self.capacity_mask;
        continue;
      }
      const _bind$13 = self.tail;
      const _bind$14 = undefined;
      const entry = new _M0TPB5EntryGsiE(_bind$13, _bind$14, psl, hash, key, value);
      _M0MPB3Map20add__entry__to__tailGsiE(self, idx, entry);
      return undefined;
    } else {
      const _Some = _bind$12;
      const _curr_entry = _Some;
      if (_curr_entry.hash === hash && _curr_entry.key === key) {
        _curr_entry.value = value;
        return undefined;
      }
      if (psl > _curr_entry.psl) {
        if (self.size >= self.grow_at) {
          _M0MPB3Map4growGsiE(self);
          _tmp$7 = 0;
          _tmp$8 = hash & self.capacity_mask;
          continue;
        }
        _M0MPB3Map10push__awayGsiE(self, idx, _curr_entry);
        const _bind$13 = self.tail;
        const _bind$14 = undefined;
        const entry = new _M0TPB5EntryGsiE(_bind$13, _bind$14, psl, hash, key, value);
        _M0MPB3Map20add__entry__to__tailGsiE(self, idx, entry);
        return undefined;
      }
      _tmp$7 = psl + 1 | 0;
      _tmp$8 = idx + 1 & self.capacity_mask;
      continue;
    }
  }
}
function _M0MPB3Map15set__with__hashGsRPC14json4JsonE(self, key, value, hash) {
  let _tmp$7 = 0;
  let _tmp$8 = hash & self.capacity_mask;
  while (true) {
    const psl = _tmp$7;
    const idx = _tmp$8;
    const _bind$12 = self.entries[idx];
    if (_bind$12 === undefined) {
      if (self.size >= self.grow_at) {
        _M0MPB3Map4growGsRPC14json4JsonE(self);
        _tmp$7 = 0;
        _tmp$8 = hash & self.capacity_mask;
        continue;
      }
      const _bind$13 = self.tail;
      const _bind$14 = undefined;
      const entry = new _M0TPB5EntryGsRPC14json4JsonE(_bind$13, _bind$14, psl, hash, key, value);
      _M0MPB3Map20add__entry__to__tailGsRPC14json4JsonE(self, idx, entry);
      return undefined;
    } else {
      const _Some = _bind$12;
      const _curr_entry = _Some;
      if (_curr_entry.hash === hash && _curr_entry.key === key) {
        _curr_entry.value = value;
        return undefined;
      }
      if (psl > _curr_entry.psl) {
        if (self.size >= self.grow_at) {
          _M0MPB3Map4growGsRPC14json4JsonE(self);
          _tmp$7 = 0;
          _tmp$8 = hash & self.capacity_mask;
          continue;
        }
        _M0MPB3Map10push__awayGsRPC14json4JsonE(self, idx, _curr_entry);
        const _bind$13 = self.tail;
        const _bind$14 = undefined;
        const entry = new _M0TPB5EntryGsRPC14json4JsonE(_bind$13, _bind$14, psl, hash, key, value);
        _M0MPB3Map20add__entry__to__tailGsRPC14json4JsonE(self, idx, entry);
        return undefined;
      }
      _tmp$7 = psl + 1 | 0;
      _tmp$8 = idx + 1 & self.capacity_mask;
      continue;
    }
  }
}
function _M0MPB3Map15set__with__hashGssE(self, key, value, hash) {
  let _tmp$7 = 0;
  let _tmp$8 = hash & self.capacity_mask;
  while (true) {
    const psl = _tmp$7;
    const idx = _tmp$8;
    const _bind$12 = self.entries[idx];
    if (_bind$12 === undefined) {
      if (self.size >= self.grow_at) {
        _M0MPB3Map4growGsRPC14json4JsonE(self);
        _tmp$7 = 0;
        _tmp$8 = hash & self.capacity_mask;
        continue;
      }
      const _bind$13 = self.tail;
      const _bind$14 = undefined;
      const entry = new _M0TPB5EntryGssE(_bind$13, _bind$14, psl, hash, key, value);
      _M0MPB3Map20add__entry__to__tailGsRPC14json4JsonE(self, idx, entry);
      return undefined;
    } else {
      const _Some = _bind$12;
      const _curr_entry = _Some;
      if (_curr_entry.hash === hash && _curr_entry.key === key) {
        _curr_entry.value = value;
        return undefined;
      }
      if (psl > _curr_entry.psl) {
        if (self.size >= self.grow_at) {
          _M0MPB3Map4growGsRPC14json4JsonE(self);
          _tmp$7 = 0;
          _tmp$8 = hash & self.capacity_mask;
          continue;
        }
        _M0MPB3Map10push__awayGsRPC14json4JsonE(self, idx, _curr_entry);
        const _bind$13 = self.tail;
        const _bind$14 = undefined;
        const entry = new _M0TPB5EntryGssE(_bind$13, _bind$14, psl, hash, key, value);
        _M0MPB3Map20add__entry__to__tailGsRPC14json4JsonE(self, idx, entry);
        return undefined;
      }
      _tmp$7 = psl + 1 | 0;
      _tmp$8 = idx + 1 & self.capacity_mask;
      continue;
    }
  }
}
function _M0MPB3Map15set__with__hashGcRP28Cici02216cnaddr8TrieNodeE(self, key, value, hash) {
  let _tmp$7 = 0;
  let _tmp$8 = hash & self.capacity_mask;
  while (true) {
    const psl = _tmp$7;
    const idx = _tmp$8;
    const _bind$12 = self.entries[idx];
    if (_bind$12 === undefined) {
      if (self.size >= self.grow_at) {
        _M0MPB3Map4growGcRP28Cici02216cnaddr8TrieNodeE(self);
        _tmp$7 = 0;
        _tmp$8 = hash & self.capacity_mask;
        continue;
      }
      const _bind$13 = self.tail;
      const _bind$14 = undefined;
      const entry = new _M0TPB5EntryGcRP28Cici02216cnaddr8TrieNodeE(_bind$13, _bind$14, psl, hash, key, value);
      _M0MPB3Map20add__entry__to__tailGcRP28Cici02216cnaddr8TrieNodeE(self, idx, entry);
      return undefined;
    } else {
      const _Some = _bind$12;
      const _curr_entry = _Some;
      if (_curr_entry.hash === hash && _curr_entry.key === key) {
        _curr_entry.value = value;
        return undefined;
      }
      if (psl > _curr_entry.psl) {
        if (self.size >= self.grow_at) {
          _M0MPB3Map4growGcRP28Cici02216cnaddr8TrieNodeE(self);
          _tmp$7 = 0;
          _tmp$8 = hash & self.capacity_mask;
          continue;
        }
        _M0MPB3Map10push__awayGcRP28Cici02216cnaddr8TrieNodeE(self, idx, _curr_entry);
        const _bind$13 = self.tail;
        const _bind$14 = undefined;
        const entry = new _M0TPB5EntryGcRP28Cici02216cnaddr8TrieNodeE(_bind$13, _bind$14, psl, hash, key, value);
        _M0MPB3Map20add__entry__to__tailGcRP28Cici02216cnaddr8TrieNodeE(self, idx, entry);
        return undefined;
      }
      _tmp$7 = psl + 1 | 0;
      _tmp$8 = idx + 1 & self.capacity_mask;
      continue;
    }
  }
}
function _M0MPB3Map15set__with__hashGsRPB5ArrayGsEE(self, key, value, hash) {
  let _tmp$7 = 0;
  let _tmp$8 = hash & self.capacity_mask;
  while (true) {
    const psl = _tmp$7;
    const idx = _tmp$8;
    const _bind$12 = self.entries[idx];
    if (_bind$12 === undefined) {
      if (self.size >= self.grow_at) {
        _M0MPB3Map4growGsRPC14json4JsonE(self);
        _tmp$7 = 0;
        _tmp$8 = hash & self.capacity_mask;
        continue;
      }
      const _bind$13 = self.tail;
      const _bind$14 = undefined;
      const entry = new _M0TPB5EntryGsRPB5ArrayGsEE(_bind$13, _bind$14, psl, hash, key, value);
      _M0MPB3Map20add__entry__to__tailGsRPC14json4JsonE(self, idx, entry);
      return undefined;
    } else {
      const _Some = _bind$12;
      const _curr_entry = _Some;
      if (_curr_entry.hash === hash && _curr_entry.key === key) {
        _curr_entry.value = value;
        return undefined;
      }
      if (psl > _curr_entry.psl) {
        if (self.size >= self.grow_at) {
          _M0MPB3Map4growGsRPC14json4JsonE(self);
          _tmp$7 = 0;
          _tmp$8 = hash & self.capacity_mask;
          continue;
        }
        _M0MPB3Map10push__awayGsRPC14json4JsonE(self, idx, _curr_entry);
        const _bind$13 = self.tail;
        const _bind$14 = undefined;
        const entry = new _M0TPB5EntryGsRPB5ArrayGsEE(_bind$13, _bind$14, psl, hash, key, value);
        _M0MPB3Map20add__entry__to__tailGsRPC14json4JsonE(self, idx, entry);
        return undefined;
      }
      _tmp$7 = psl + 1 | 0;
      _tmp$8 = idx + 1 & self.capacity_mask;
      continue;
    }
  }
}
function _M0MPB3Map15set__with__hashGsRPB5ArrayGiEE(self, key, value, hash) {
  let _tmp$7 = 0;
  let _tmp$8 = hash & self.capacity_mask;
  while (true) {
    const psl = _tmp$7;
    const idx = _tmp$8;
    const _bind$12 = self.entries[idx];
    if (_bind$12 === undefined) {
      if (self.size >= self.grow_at) {
        _M0MPB3Map4growGsRPC14json4JsonE(self);
        _tmp$7 = 0;
        _tmp$8 = hash & self.capacity_mask;
        continue;
      }
      const _bind$13 = self.tail;
      const _bind$14 = undefined;
      const entry = new _M0TPB5EntryGsRPB5ArrayGiEE(_bind$13, _bind$14, psl, hash, key, value);
      _M0MPB3Map20add__entry__to__tailGsRPC14json4JsonE(self, idx, entry);
      return undefined;
    } else {
      const _Some = _bind$12;
      const _curr_entry = _Some;
      if (_curr_entry.hash === hash && _curr_entry.key === key) {
        _curr_entry.value = value;
        return undefined;
      }
      if (psl > _curr_entry.psl) {
        if (self.size >= self.grow_at) {
          _M0MPB3Map4growGsRPC14json4JsonE(self);
          _tmp$7 = 0;
          _tmp$8 = hash & self.capacity_mask;
          continue;
        }
        _M0MPB3Map10push__awayGsRPC14json4JsonE(self, idx, _curr_entry);
        const _bind$13 = self.tail;
        const _bind$14 = undefined;
        const entry = new _M0TPB5EntryGsRPB5ArrayGiEE(_bind$13, _bind$14, psl, hash, key, value);
        _M0MPB3Map20add__entry__to__tailGsRPC14json4JsonE(self, idx, entry);
        return undefined;
      }
      _tmp$7 = psl + 1 | 0;
      _tmp$8 = idx + 1 & self.capacity_mask;
      continue;
    }
  }
}
function _M0MPB3Map15set__with__hashGsRP28Cici02216cnaddr6RegionE(self, key, value, hash) {
  let _tmp$7 = 0;
  let _tmp$8 = hash & self.capacity_mask;
  while (true) {
    const psl = _tmp$7;
    const idx = _tmp$8;
    const _bind$12 = self.entries[idx];
    if (_bind$12 === undefined) {
      if (self.size >= self.grow_at) {
        _M0MPB3Map4growGsRPC14json4JsonE(self);
        _tmp$7 = 0;
        _tmp$8 = hash & self.capacity_mask;
        continue;
      }
      const _bind$13 = self.tail;
      const _bind$14 = undefined;
      const entry = new _M0TPB5EntryGsRP28Cici02216cnaddr6RegionE(_bind$13, _bind$14, psl, hash, key, value);
      _M0MPB3Map20add__entry__to__tailGsRPC14json4JsonE(self, idx, entry);
      return undefined;
    } else {
      const _Some = _bind$12;
      const _curr_entry = _Some;
      if (_curr_entry.hash === hash && _curr_entry.key === key) {
        _curr_entry.value = value;
        return undefined;
      }
      if (psl > _curr_entry.psl) {
        if (self.size >= self.grow_at) {
          _M0MPB3Map4growGsRPC14json4JsonE(self);
          _tmp$7 = 0;
          _tmp$8 = hash & self.capacity_mask;
          continue;
        }
        _M0MPB3Map10push__awayGsRPC14json4JsonE(self, idx, _curr_entry);
        const _bind$13 = self.tail;
        const _bind$14 = undefined;
        const entry = new _M0TPB5EntryGsRP28Cici02216cnaddr6RegionE(_bind$13, _bind$14, psl, hash, key, value);
        _M0MPB3Map20add__entry__to__tailGsRPC14json4JsonE(self, idx, entry);
        return undefined;
      }
      _tmp$7 = psl + 1 | 0;
      _tmp$8 = idx + 1 & self.capacity_mask;
      continue;
    }
  }
}
function _M0MPB3Map3setGsiE(self, key, value) {
  _M0MPB3Map15set__with__hashGsiE(self, key, value, _M0IPC16string6StringPB4Hash4hash(key));
}
function _M0MPB3Map3setGsRPC14json4JsonE(self, key, value) {
  _M0MPB3Map15set__with__hashGsRPC14json4JsonE(self, key, value, _M0IPC16string6StringPB4Hash4hash(key));
}
function _M0MPB3Map3setGssE(self, key, value) {
  _M0MPB3Map15set__with__hashGssE(self, key, value, _M0IPC16string6StringPB4Hash4hash(key));
}
function _M0MPB3Map3setGcRP28Cici02216cnaddr8TrieNodeE(self, key, value) {
  _M0MPB3Map15set__with__hashGcRP28Cici02216cnaddr8TrieNodeE(self, key, value, _M0IPC14char4CharPB4Hash4hash(key));
}
function _M0MPB3Map3setGsRPB5ArrayGsEE(self, key, value) {
  _M0MPB3Map15set__with__hashGsRPB5ArrayGsEE(self, key, value, _M0IPC16string6StringPB4Hash4hash(key));
}
function _M0MPB3Map3setGsRPB5ArrayGiEE(self, key, value) {
  _M0MPB3Map15set__with__hashGsRPB5ArrayGiEE(self, key, value, _M0IPC16string6StringPB4Hash4hash(key));
}
function _M0MPB3Map3setGsRP28Cici02216cnaddr6RegionE(self, key, value) {
  _M0MPB3Map15set__with__hashGsRP28Cici02216cnaddr6RegionE(self, key, value, _M0IPC16string6StringPB4Hash4hash(key));
}
function _M0MPB3Map3MapGsiE(arr, capacity) {
  const length = arr.end - arr.start | 0;
  let capacity$2;
  if (capacity === undefined) {
    capacity$2 = length === 0 ? 8 : _M0FPB21capacity__for__length(length);
  } else {
    const _Some = capacity;
    const _capacity = _Some;
    capacity$2 = _capacity >= 0 ? _M0FPB21capacity__for__length(_capacity > length ? _capacity : length) : $panic("capacity must be non-negative");
  }
  const m = _M0FPB8new__mapGsiE(capacity$2);
  const _bind$12 = arr.end - arr.start | 0;
  let _tmp$7 = 0;
  while (true) {
    const _ = _tmp$7;
    if (_ < _bind$12) {
      const e = arr.buf[arr.start + _ | 0];
      _M0MPB3Map3setGsiE(m, e._0, e._1);
      _tmp$7 = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return m;
}
function _M0MPB3Map3MapGsRPC14json4JsonE(arr, capacity) {
  const length = arr.end - arr.start | 0;
  let capacity$2;
  if (capacity === undefined) {
    capacity$2 = length === 0 ? 8 : _M0FPB21capacity__for__length(length);
  } else {
    const _Some = capacity;
    const _capacity = _Some;
    capacity$2 = _capacity >= 0 ? _M0FPB21capacity__for__length(_capacity > length ? _capacity : length) : $panic("capacity must be non-negative");
  }
  const m = _M0FPB8new__mapGsRPC14json4JsonE(capacity$2);
  const _bind$12 = arr.end - arr.start | 0;
  let _tmp$7 = 0;
  while (true) {
    const _ = _tmp$7;
    if (_ < _bind$12) {
      const e = arr.buf[arr.start + _ | 0];
      _M0MPB3Map3setGsRPC14json4JsonE(m, e._0, e._1);
      _tmp$7 = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return m;
}
function _M0MPB3Map3MapGssE(arr, capacity) {
  const length = arr.end - arr.start | 0;
  let capacity$2;
  if (capacity === undefined) {
    capacity$2 = length === 0 ? 8 : _M0FPB21capacity__for__length(length);
  } else {
    const _Some = capacity;
    const _capacity = _Some;
    capacity$2 = _capacity >= 0 ? _M0FPB21capacity__for__length(_capacity > length ? _capacity : length) : $panic("capacity must be non-negative");
  }
  const m = _M0FPB8new__mapGsRPC14json4JsonE(capacity$2);
  const _bind$12 = arr.end - arr.start | 0;
  let _tmp$7 = 0;
  while (true) {
    const _ = _tmp$7;
    if (_ < _bind$12) {
      const e = arr.buf[arr.start + _ | 0];
      _M0MPB3Map3setGssE(m, e._0, e._1);
      _tmp$7 = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return m;
}
function _M0MPB3Map3MapGcRP28Cici02216cnaddr8TrieNodeE(arr, capacity) {
  const length = arr.end - arr.start | 0;
  let capacity$2;
  if (capacity === undefined) {
    capacity$2 = length === 0 ? 8 : _M0FPB21capacity__for__length(length);
  } else {
    const _Some = capacity;
    const _capacity = _Some;
    capacity$2 = _capacity >= 0 ? _M0FPB21capacity__for__length(_capacity > length ? _capacity : length) : $panic("capacity must be non-negative");
  }
  const m = _M0FPB8new__mapGcRP28Cici02216cnaddr8TrieNodeE(capacity$2);
  const _bind$12 = arr.end - arr.start | 0;
  let _tmp$7 = 0;
  while (true) {
    const _ = _tmp$7;
    if (_ < _bind$12) {
      const e = arr.buf[arr.start + _ | 0];
      _M0MPB3Map3setGcRP28Cici02216cnaddr8TrieNodeE(m, e._0, e._1);
      _tmp$7 = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return m;
}
function _M0MPB3Map3MapGsRPB5ArrayGsEE(arr, capacity) {
  const length = arr.end - arr.start | 0;
  let capacity$2;
  if (capacity === undefined) {
    capacity$2 = length === 0 ? 8 : _M0FPB21capacity__for__length(length);
  } else {
    const _Some = capacity;
    const _capacity = _Some;
    capacity$2 = _capacity >= 0 ? _M0FPB21capacity__for__length(_capacity > length ? _capacity : length) : $panic("capacity must be non-negative");
  }
  const m = _M0FPB8new__mapGsRPC14json4JsonE(capacity$2);
  const _bind$12 = arr.end - arr.start | 0;
  let _tmp$7 = 0;
  while (true) {
    const _ = _tmp$7;
    if (_ < _bind$12) {
      const e = arr.buf[arr.start + _ | 0];
      _M0MPB3Map3setGsRPB5ArrayGsEE(m, e._0, e._1);
      _tmp$7 = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return m;
}
function _M0MPB3Map3MapGsRPB5ArrayGiEE(arr, capacity) {
  const length = arr.end - arr.start | 0;
  let capacity$2;
  if (capacity === undefined) {
    capacity$2 = length === 0 ? 8 : _M0FPB21capacity__for__length(length);
  } else {
    const _Some = capacity;
    const _capacity = _Some;
    capacity$2 = _capacity >= 0 ? _M0FPB21capacity__for__length(_capacity > length ? _capacity : length) : $panic("capacity must be non-negative");
  }
  const m = _M0FPB8new__mapGsRPC14json4JsonE(capacity$2);
  const _bind$12 = arr.end - arr.start | 0;
  let _tmp$7 = 0;
  while (true) {
    const _ = _tmp$7;
    if (_ < _bind$12) {
      const e = arr.buf[arr.start + _ | 0];
      _M0MPB3Map3setGsRPB5ArrayGiEE(m, e._0, e._1);
      _tmp$7 = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return m;
}
function _M0MPB3Map3MapGsRP28Cici02216cnaddr6RegionE(arr, capacity) {
  const length = arr.end - arr.start | 0;
  let capacity$2;
  if (capacity === undefined) {
    capacity$2 = length === 0 ? 8 : _M0FPB21capacity__for__length(length);
  } else {
    const _Some = capacity;
    const _capacity = _Some;
    capacity$2 = _capacity >= 0 ? _M0FPB21capacity__for__length(_capacity > length ? _capacity : length) : $panic("capacity must be non-negative");
  }
  const m = _M0FPB8new__mapGsRPC14json4JsonE(capacity$2);
  const _bind$12 = arr.end - arr.start | 0;
  let _tmp$7 = 0;
  while (true) {
    const _ = _tmp$7;
    if (_ < _bind$12) {
      const e = arr.buf[arr.start + _ | 0];
      _M0MPB3Map3setGsRP28Cici02216cnaddr6RegionE(m, e._0, e._1);
      _tmp$7 = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return m;
}
function _M0MPB3Map3getGssE(self, key) {
  const hash = _M0IPC16string6StringPB4Hash4hash(key);
  let _tmp$7 = 0;
  let _tmp$8 = hash & self.capacity_mask;
  while (true) {
    const i = _tmp$7;
    const idx = _tmp$8;
    const _bind$12 = self.entries[idx];
    if (_bind$12 === undefined) {
      return undefined;
    } else {
      const _Some = _bind$12;
      const _entry = _Some;
      if (_entry.hash === hash && _entry.key === key) {
        return _entry.value;
      }
      if (i > _entry.psl) {
        return undefined;
      }
      _tmp$7 = i + 1 | 0;
      _tmp$8 = idx + 1 & self.capacity_mask;
      continue;
    }
  }
}
function _M0MPB3Map3getGsiE(self, key) {
  const hash = _M0IPC16string6StringPB4Hash4hash(key);
  let _tmp$7 = 0;
  let _tmp$8 = hash & self.capacity_mask;
  while (true) {
    const i = _tmp$7;
    const idx = _tmp$8;
    const _bind$12 = self.entries[idx];
    if (_bind$12 === undefined) {
      return undefined;
    } else {
      const _Some = _bind$12;
      const _entry = _Some;
      if (_entry.hash === hash && _entry.key === key) {
        return _entry.value;
      }
      if (i > _entry.psl) {
        return undefined;
      }
      _tmp$7 = i + 1 | 0;
      _tmp$8 = idx + 1 & self.capacity_mask;
      continue;
    }
  }
}
function _M0MPB3Map3getGcRP28Cici02216cnaddr8TrieNodeE(self, key) {
  const hash = _M0IPC14char4CharPB4Hash4hash(key);
  let _tmp$7 = 0;
  let _tmp$8 = hash & self.capacity_mask;
  while (true) {
    const i = _tmp$7;
    const idx = _tmp$8;
    const _bind$12 = self.entries[idx];
    if (_bind$12 === undefined) {
      return undefined;
    } else {
      const _Some = _bind$12;
      const _entry = _Some;
      if (_entry.hash === hash && _entry.key === key) {
        return _entry.value;
      }
      if (i > _entry.psl) {
        return undefined;
      }
      _tmp$7 = i + 1 | 0;
      _tmp$8 = idx + 1 & self.capacity_mask;
      continue;
    }
  }
}
function _M0MPB3Map3getGsRPB5ArrayGsEE(self, key) {
  const hash = _M0IPC16string6StringPB4Hash4hash(key);
  let _tmp$7 = 0;
  let _tmp$8 = hash & self.capacity_mask;
  while (true) {
    const i = _tmp$7;
    const idx = _tmp$8;
    const _bind$12 = self.entries[idx];
    if (_bind$12 === undefined) {
      return undefined;
    } else {
      const _Some = _bind$12;
      const _entry = _Some;
      if (_entry.hash === hash && _entry.key === key) {
        return _entry.value;
      }
      if (i > _entry.psl) {
        return undefined;
      }
      _tmp$7 = i + 1 | 0;
      _tmp$8 = idx + 1 & self.capacity_mask;
      continue;
    }
  }
}
function _M0MPB3Map16get__or__defaultGsRPB5ArrayGiEE(self, key, default$$) {
  const hash = _M0IPC16string6StringPB4Hash4hash(key);
  let _tmp$7 = 0;
  let _tmp$8 = hash & self.capacity_mask;
  while (true) {
    const i = _tmp$7;
    const idx = _tmp$8;
    const _bind$12 = self.entries[idx];
    if (_bind$12 === undefined) {
      return default$$;
    } else {
      const _Some = _bind$12;
      const _entry = _Some;
      if (_entry.hash === hash && _entry.key === key) {
        return _entry.value;
      }
      if (i > _entry.psl) {
        return default$$;
      }
      _tmp$7 = i + 1 | 0;
      _tmp$8 = idx + 1 & self.capacity_mask;
      continue;
    }
  }
}
function _M0MPB3Map13get__or__initGcRP28Cici02216cnaddr8TrieNodeE(self, key, default$$) {
  const hash = _M0IPC14char4CharPB4Hash4hash(key);
  let _tmp$7 = 0;
  let _tmp$8 = hash & self.capacity_mask;
  while (true) {
    const i = _tmp$7;
    const idx = _tmp$8;
    const _bind$12 = self.entries[idx];
    if (_bind$12 === undefined) {
      break;
    } else {
      const _Some = _bind$12;
      const _entry = _Some;
      if (_entry.hash === hash && _entry.key === key) {
        return _entry.value;
      }
      if (i > _entry.psl) {
        break;
      }
      _tmp$7 = i + 1 | 0;
      _tmp$8 = idx + 1 & self.capacity_mask;
      continue;
    }
  }
  const new_value = default$$();
  _M0MPB3Map15set__with__hashGcRP28Cici02216cnaddr8TrieNodeE(self, key, new_value, hash);
  return new_value;
}
function _M0MPB3Map13get__or__initGsRPB5ArrayGsEE(self, key, default$$) {
  const hash = _M0IPC16string6StringPB4Hash4hash(key);
  let _tmp$7 = 0;
  let _tmp$8 = hash & self.capacity_mask;
  while (true) {
    const i = _tmp$7;
    const idx = _tmp$8;
    const _bind$12 = self.entries[idx];
    if (_bind$12 === undefined) {
      break;
    } else {
      const _Some = _bind$12;
      const _entry = _Some;
      if (_entry.hash === hash && _entry.key === key) {
        return _entry.value;
      }
      if (i > _entry.psl) {
        break;
      }
      _tmp$7 = i + 1 | 0;
      _tmp$8 = idx + 1 & self.capacity_mask;
      continue;
    }
  }
  const new_value = default$$();
  _M0MPB3Map15set__with__hashGsRPB5ArrayGsEE(self, key, new_value, hash);
  return new_value;
}
function _M0MPB3Map13get__or__initGsRPB5ArrayGiEE(self, key, default$$) {
  const hash = _M0IPC16string6StringPB4Hash4hash(key);
  let _tmp$7 = 0;
  let _tmp$8 = hash & self.capacity_mask;
  while (true) {
    const i = _tmp$7;
    const idx = _tmp$8;
    const _bind$12 = self.entries[idx];
    if (_bind$12 === undefined) {
      break;
    } else {
      const _Some = _bind$12;
      const _entry = _Some;
      if (_entry.hash === hash && _entry.key === key) {
        return _entry.value;
      }
      if (i > _entry.psl) {
        break;
      }
      _tmp$7 = i + 1 | 0;
      _tmp$8 = idx + 1 & self.capacity_mask;
      continue;
    }
  }
  const new_value = default$$();
  _M0MPB3Map15set__with__hashGsRPB5ArrayGiEE(self, key, new_value, hash);
  return new_value;
}
function _M0MPB3Map4iterGsRPC14json4JsonE(self) {
  const curr_entry = new _M0TPB8MutLocalGORPB5EntryGsRPC14json4JsonEE(self.head);
  const len = self.size;
  const remaining = new _M0TPB8MutLocalGiE(len);
  return _M0MPB4Iter4IterGUsRPC14json4JsonEE(() => {
    _L$2: {
      if (remaining.val > 0) {
        const _bind$12 = curr_entry.val;
        if (_bind$12 === undefined) {
          break _L$2;
        } else {
          const _Some = _bind$12;
          const _x = _Some;
          const _key = _x.key;
          const _value = _x.value;
          const _next = _x.next;
          curr_entry.val = _next;
          remaining.val = remaining.val - 1 | 0;
          return { _0: _key, _1: _value };
        }
      } else {
        break _L$2;
      }
    }
    return undefined;
  }, len);
}
function _M0MPB3Map5iter2GsRP28Cici02216cnaddr6RegionE(self) {
  return _M0MPB3Map4iterGsRPC14json4JsonE(self);
}
function _M0MPB3Map4copyGsRP28Cici02216cnaddr6RegionE(self) {
  const _bind$12 = self.capacity;
  const _bind$13 = $make_array_len_and_init(self.capacity, undefined);
  const _bind$14 = self.size;
  const _bind$15 = self.capacity_mask;
  const _bind$16 = self.grow_at;
  const _bind$17 = undefined;
  const _bind$18 = self.tail;
  const other = new _M0TPB3MapGsRP28Cici02216cnaddr6RegionE(_bind$13, _bind$14, _bind$12, _bind$15, _bind$16, _bind$17, _bind$18);
  if (self.size === 0) {
    return other;
  }
  const _tmp$7 = self.entries;
  const _tmp$8 = self.tail;
  const _bind$19 = _tmp$8 >>> 0 < _tmp$7.length ? _tmp$7[_tmp$8] : $oob();
  if (_bind$19 === undefined) {
    return $panic();
  } else {
    const _Some = _bind$19;
    const _last = _Some;
    let _tmp$9 = _last;
    let _tmp$10 = self.tail;
    let _tmp$11 = undefined;
    while (true) {
      const entry = _tmp$9;
      const idx = _tmp$10;
      const next = _tmp$11;
      const _prev = entry.prev;
      const _psl = entry.psl;
      const _hash = entry.hash;
      const _key = entry.key;
      const _value = entry.value;
      const new_entry = new _M0TPB5EntryGsRP28Cici02216cnaddr6RegionE(_prev, next, _psl, _hash, _key, _value);
      const _tmp$12 = other.entries;
      if (idx >>> 0 < _tmp$12.length) {
        _tmp$12[idx] = new_entry;
      } else {
        $oob();
      }
      if (_prev !== -1) {
        const _tmp$13 = self.entries;
        const _p$4 = _prev >>> 0 < _tmp$13.length ? _tmp$13[_prev] : $oob();
        if (_p$4 === undefined) {
          _tmp$9 = $panic();
        } else {
          const _p$5 = _p$4;
          _tmp$9 = _p$5;
        }
        _tmp$10 = _prev;
        _tmp$11 = new_entry;
        continue;
      } else {
        other.head = new_entry;
        break;
      }
    }
    return other;
  }
}
function _M0MPB4Iter6filterGRP28Cici02216cnaddr6RegionE(self, f) {
  return _M0MPB4Iter4IterGUsRPC14json4JsonEE(() => {
    while (true) {
      const _bind$12 = _M0MPB4Iter4nextGUsRPC14json4JsonEE(self);
      if (_bind$12 === undefined) {
        return undefined;
      } else {
        const _Some = _bind$12;
        const _x = _Some;
        if (f(_x)) {
          return _x;
        }
        continue;
      }
    }
  }, undefined);
}
function _M0MPB4Iter11filter__mapGRPC16string10StringViewRP28Cici02216cnaddr6RegionE(self, f) {
  return _M0MPB4Iter4IterGUsRPC14json4JsonEE(() => {
    while (true) {
      const _bind$12 = _M0MPB4Iter4nextGUsRPC14json4JsonEE(self);
      if (_bind$12 === undefined) {
        return undefined;
      } else {
        const _Some = _bind$12;
        const _x = _Some;
        const _bind$13 = f(_x);
        if (_bind$13 === undefined) {
        } else {
          const _Some$2 = _bind$13;
          return _Some$2;
        }
        continue;
      }
    }
  }, undefined);
}
function _M0MPB5Iter24nextGsRP28Cici02216cnaddr6RegionE(self) {
  return _M0MPB4Iter4nextGUsRPC14json4JsonEE(self);
}
function _M0IPC16string6StringPB4Hash4hash(self) {
  let acc = (_M0FPB4seed >>> 0) + (374761393 >>> 0) | 0;
  const _bind$12 = self.length;
  let _tmp$7 = 0;
  while (true) {
    const _ = _tmp$7;
    if (_ < _bind$12) {
      const cu = self.charCodeAt(_);
      acc = (acc >>> 0) + (4 >>> 0) | 0;
      acc = _M0FPB13consume4__acc(acc, cu);
      _tmp$7 = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return _M0FPB13finalize__acc(acc);
}
function _M0IPC14uint4UIntPB4Hash4hash(self) {
  const acc = (((_M0FPB4seed >>> 0) + (374761393 >>> 0) | 0) >>> 0) + (4 >>> 0) | 0;
  return _M0FPB13finalize__acc(_M0FPB13consume4__acc(acc, self));
}
function _M0IPC16double6DoublePB4Show10to__string(self) {
  return String(self);
}
function _M0MPC14char4Char7to__hex(char) {
  const code = char;
  return code >= 0 && code <= 255 ? _M0MPC14byte4Byte7to__hex(code & 255) : code <= 65535 ? `${_M0MPC14byte4Byte7to__hex(code >> 8 & 255)}${_M0MPC14byte4Byte7to__hex(code & 255)}` : `${_M0MPC14byte4Byte7to__hex(code >> 16 & 255)}${_M0MPC14byte4Byte7to__hex(code >> 8 & 255)}${_M0MPC14byte4Byte7to__hex(code & 255)}`;
}
function _M0IPC14char4CharPB4Hash4hash(self) {
  return _M0IPC14uint4UIntPB4Hash4hash(self);
}
function _M0MPC14char4Char11is__control(self) {
  return self >= 0 && self <= 31 ? true : self >= 127 && self <= 159;
}
function _M0MPC14char4Char13is__printable(self) {
  if (_M0MPC14char4Char11is__control(self)) {
    return false;
  }
  const self$2 = self;
  _L$2: {
    _L$3: {
      if (self$2 >= 57344 && self$2 <= 63743) {
        break _L$3;
      } else {
        if (self$2 >= 983040 && self$2 <= 1048573) {
          break _L$3;
        } else {
          if (self$2 >= 1048576 && self$2 <= 1114109) {
            break _L$3;
          }
        }
      }
      break _L$2;
    }
    return false;
  }
  _L$3: {
    _L$4: {
      if (self$2 === 173) {
        break _L$4;
      } else {
        if (self$2 >= 1536 && self$2 <= 1541) {
          break _L$4;
        } else {
          if (self$2 === 1564) {
            break _L$4;
          } else {
            if (self$2 === 1757) {
              break _L$4;
            } else {
              if (self$2 === 1807) {
                break _L$4;
              } else {
                if (self$2 >= 2192 && self$2 <= 2193) {
                  break _L$4;
                } else {
                  if (self$2 === 2274) {
                    break _L$4;
                  } else {
                    if (self$2 === 6158) {
                      break _L$4;
                    } else {
                      if (self$2 >= 8203 && self$2 <= 8207) {
                        break _L$4;
                      } else {
                        if (self$2 >= 8234 && self$2 <= 8238) {
                          break _L$4;
                        } else {
                          if (self$2 >= 8288 && self$2 <= 8292) {
                            break _L$4;
                          } else {
                            if (self$2 >= 8294 && self$2 <= 8303) {
                              break _L$4;
                            } else {
                              if (self$2 === 65279) {
                                break _L$4;
                              } else {
                                if (self$2 >= 65529 && self$2 <= 65531) {
                                  break _L$4;
                                } else {
                                  if (self$2 === 69821) {
                                    break _L$4;
                                  } else {
                                    if (self$2 === 69837) {
                                      break _L$4;
                                    } else {
                                      if (self$2 >= 78896 && self$2 <= 78911) {
                                        break _L$4;
                                      } else {
                                        if (self$2 >= 113824 && self$2 <= 113827) {
                                          break _L$4;
                                        } else {
                                          if (self$2 >= 119155 && self$2 <= 119162) {
                                            break _L$4;
                                          } else {
                                            if (self$2 === 917505) {
                                              break _L$4;
                                            } else {
                                              if (self$2 >= 917536 && self$2 <= 917631) {
                                                break _L$4;
                                              }
                                            }
                                          }
                                        }
                                      }
                                    }
                                  }
                                }
                              }
                            }
                          }
                        }
                      }
                    }
                  }
                }
              }
            }
          }
        }
      }
      break _L$3;
    }
    return false;
  }
  if (55296 <= self$2 && self$2 <= 57343) {
    return false;
  }
  if (self$2 === 8232 || self$2 === 8233) {
    return false;
  }
  _L$4: {
    _L$5: {
      if (self$2 >= 64976 && self$2 <= 65007) {
        break _L$5;
      } else {
        if (self$2 >= 65534 && self$2 <= 65535) {
          break _L$5;
        } else {
          if (self$2 >= 131070 && self$2 <= 131071) {
            break _L$5;
          } else {
            if (self$2 >= 196606 && self$2 <= 196607) {
              break _L$5;
            } else {
              if (self$2 >= 262142 && self$2 <= 262143) {
                break _L$5;
              } else {
                if (self$2 >= 327678 && self$2 <= 327679) {
                  break _L$5;
                } else {
                  if (self$2 >= 393214 && self$2 <= 393215) {
                    break _L$5;
                  } else {
                    if (self$2 >= 458750 && self$2 <= 458751) {
                      break _L$5;
                    } else {
                      if (self$2 >= 524286 && self$2 <= 524287) {
                        break _L$5;
                      } else {
                        if (self$2 >= 589822 && self$2 <= 589823) {
                          break _L$5;
                        } else {
                          if (self$2 >= 655358 && self$2 <= 655359) {
                            break _L$5;
                          } else {
                            if (self$2 >= 720894 && self$2 <= 720895) {
                              break _L$5;
                            } else {
                              if (self$2 >= 786430 && self$2 <= 786431) {
                                break _L$5;
                              } else {
                                if (self$2 >= 851966 && self$2 <= 851967) {
                                  break _L$5;
                                } else {
                                  if (self$2 >= 917502 && self$2 <= 917503) {
                                    break _L$5;
                                  } else {
                                    if (self$2 >= 983038 && self$2 <= 983039) {
                                      break _L$5;
                                    } else {
                                      if (self$2 >= 1048574 && self$2 <= 1048575) {
                                        break _L$5;
                                      } else {
                                        if (self$2 >= 1114110 && self$2 <= 1114111) {
                                          break _L$5;
                                        }
                                      }
                                    }
                                  }
                                }
                              }
                            }
                          }
                        }
                      }
                    }
                  }
                }
              }
            }
          }
        }
      }
      break _L$4;
    }
    return false;
  }
  return true;
}
function _M0MPC14char4Char18escape__to_2einner(self, logger, quote) {
  if (quote) {
    logger.method_table.method_3(logger.self, 39);
  }
  _L$2: {
    _L$3: {
      if (self === 39) {
        break _L$3;
      } else {
        if (self === 92) {
          break _L$3;
        } else {
          if (self === 10) {
            logger.method_table.method_0(logger.self, "\\n");
          } else {
            if (self === 13) {
              logger.method_table.method_0(logger.self, "\\r");
            } else {
              if (self === 8) {
                logger.method_table.method_0(logger.self, "\\b");
              } else {
                if (self === 9) {
                  logger.method_table.method_0(logger.self, "\\t");
                } else {
                  if (self >= 32 && self <= 126) {
                    logger.method_table.method_3(logger.self, self);
                  } else {
                    if (!_M0MPC14char4Char13is__printable(self)) {
                      logger.method_table.method_0(logger.self, "\\u{");
                      logger.method_table.method_4(logger.self, { self: _M0MPC14char4Char7to__hex(self), method_table: _M0FP052String_24as_24_40moonbitlang_2fcore_2fbuiltin_2eShow });
                      logger.method_table.method_0(logger.self, "}");
                    } else {
                      logger.method_table.method_3(logger.self, self);
                    }
                  }
                }
              }
            }
          }
        }
      }
      break _L$2;
    }
    logger.method_table.method_3(logger.self, 92);
    logger.method_table.method_3(logger.self, self);
  }
  if (quote) {
    logger.method_table.method_3(logger.self, 39);
    return;
  } else {
    return;
  }
}
function _M0MPC14char4Char14escape_2einner(self, quote) {
  const buf = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  _M0MPC14char4Char18escape__to_2einner(self, { self: buf, method_table: _M0FP092moonbitlang_2fcore_2fbuiltin_2fStringBuilder_24as_24_40moonbitlang_2fcore_2fbuiltin_2eLogger }, quote);
  return buf.val;
}
function _M0MPC15array12MutArrayView4swapGRP28Cici02216cnaddr9NameMatchE(arr, i, j) {
  const temp = arr.buf[arr.start + i | 0];
  arr.buf[arr.start + i | 0] = arr.buf[arr.start + j | 0];
  arr.buf[arr.start + j | 0] = temp;
}
function _M0MPC15array12MutArrayView5sliceGRP28Cici02216cnaddr9NameMatchE(arr, start, end) {
  const _bind$12 = arr.end - arr.start | 0;
  if (start < 0 || (start > end || end > _bind$12)) {
    $panic();
  }
  return new _M0TPB12MutArrayViewGRP28Cici02216cnaddr9NameMatchE(arr.buf, start + arr.start | 0, end + arr.start | 0);
}
function _M0MPC15array12MutArrayView14rev__in__placeGRP28Cici02216cnaddr9NameMatchE(arr) {
  const len = arr.end - arr.start | 0;
  const mid_len = len / 2 | 0;
  let _tmp$7 = 0;
  while (true) {
    const i = _tmp$7;
    if (i < mid_len) {
      const j = (len - i | 0) - 1 | 0;
      const temp = arr.buf[arr.start + i | 0];
      arr.buf[arr.start + i | 0] = arr.buf[arr.start + j | 0];
      arr.buf[arr.start + j | 0] = temp;
      _tmp$7 = i + 1 | 0;
      continue;
    } else {
      return;
    }
  }
}
function _M0FPB17fixed__get__limit(len) {
  let _tmp$7 = len;
  let _tmp$8 = 0;
  while (true) {
    const len$2 = _tmp$7;
    const limit = _tmp$8;
    if (len$2 > 0) {
      _tmp$7 = len$2 / 2 | 0;
      _tmp$8 = limit + 1 | 0;
      continue;
    } else {
      return limit;
    }
  }
}
function _M0FPB23fixed__bubble__sort__byGRP28Cici02216cnaddr9NameMatchE(arr, cmp) {
  const _bind$12 = arr.end - arr.start | 0;
  let _tmp$7 = 1;
  while (true) {
    const i = _tmp$7;
    if (i < _bind$12) {
      let _tmp$8 = i;
      while (true) {
        const j = _tmp$8;
        if (j > 0 && cmp(arr.buf[arr.start + (j - 1 | 0) | 0], arr.buf[arr.start + j | 0]) > 0) {
          _M0MPC15array12MutArrayView4swapGRP28Cici02216cnaddr9NameMatchE(arr, j, j - 1 | 0);
          _tmp$8 = j - 1 | 0;
          continue;
        } else {
          break;
        }
      }
      _tmp$7 = i + 1 | 0;
      continue;
    } else {
      return;
    }
  }
}
function _M0FPB24fixed__choose__pivot__byN7sort__2S2256GRP28Cici02216cnaddr9NameMatchE(arr, cmp, swaps, a, b) {
  if (cmp(arr.buf[arr.start + a | 0], arr.buf[arr.start + b | 0]) > 0) {
    _M0MPC15array12MutArrayView4swapGRP28Cici02216cnaddr9NameMatchE(arr, a, b);
    swaps.val = swaps.val + 1 | 0;
    return;
  } else {
    return;
  }
}
function _M0FPB24fixed__choose__pivot__byN7sort__3S2257GRP28Cici02216cnaddr9NameMatchE(arr, cmp, swaps, a, b, c) {
  _M0FPB24fixed__choose__pivot__byN7sort__2S2256GRP28Cici02216cnaddr9NameMatchE(arr, cmp, swaps, a, b);
  _M0FPB24fixed__choose__pivot__byN7sort__2S2256GRP28Cici02216cnaddr9NameMatchE(arr, cmp, swaps, b, c);
  _M0FPB24fixed__choose__pivot__byN7sort__2S2256GRP28Cici02216cnaddr9NameMatchE(arr, cmp, swaps, a, b);
}
function _M0FPB24fixed__choose__pivot__byGRP28Cici02216cnaddr9NameMatchE(arr, cmp) {
  const len = arr.end - arr.start | 0;
  const swaps = new _M0TPB8MutLocalGiE(0);
  const b = Math.imul(len / 4 | 0, 2) | 0;
  if (len >= 8) {
    const a = Math.imul(len / 4 | 0, 1) | 0;
    const c = Math.imul(len / 4 | 0, 3) | 0;
    if (len > 50) {
      _M0FPB24fixed__choose__pivot__byN7sort__3S2257GRP28Cici02216cnaddr9NameMatchE(arr, cmp, swaps, a - 1 | 0, a, a + 1 | 0);
      _M0FPB24fixed__choose__pivot__byN7sort__3S2257GRP28Cici02216cnaddr9NameMatchE(arr, cmp, swaps, b - 1 | 0, b, b + 1 | 0);
      _M0FPB24fixed__choose__pivot__byN7sort__3S2257GRP28Cici02216cnaddr9NameMatchE(arr, cmp, swaps, c - 1 | 0, c, c + 1 | 0);
    }
    _M0FPB24fixed__choose__pivot__byN7sort__3S2257GRP28Cici02216cnaddr9NameMatchE(arr, cmp, swaps, a, b, c);
  }
  if (swaps.val === 12) {
    _M0MPC15array12MutArrayView14rev__in__placeGRP28Cici02216cnaddr9NameMatchE(arr);
    return { _0: (len - b | 0) - 1 | 0, _1: true };
  } else {
    return { _0: b, _1: swaps.val === 0 };
  }
}
function _M0FPB21fixed__sift__down__byGRP28Cici02216cnaddr9NameMatchE(arr, index, cmp) {
  const len = arr.end - arr.start | 0;
  const half = len / 2 | 0;
  let _tmp$7 = index;
  while (true) {
    const index$2 = _tmp$7;
    if (index$2 < half) {
      const left = (Math.imul(index$2, 2) | 0) + 1 | 0;
      const right = left + 1 | 0;
      const child = right < len && cmp(arr.buf[arr.start + left | 0], arr.buf[arr.start + right | 0]) < 0 ? right : left;
      if (cmp(arr.buf[arr.start + index$2 | 0], arr.buf[arr.start + child | 0]) >= 0) {
        return undefined;
      }
      _M0MPC15array12MutArrayView4swapGRP28Cici02216cnaddr9NameMatchE(arr, index$2, child);
      _tmp$7 = child;
      continue;
    } else {
      return;
    }
  }
}
function _M0FPB21fixed__heap__sort__byGRP28Cici02216cnaddr9NameMatchE(arr, cmp) {
  const len = arr.end - arr.start | 0;
  const _bind$12 = len / 2 | 0;
  let _tmp$7 = _bind$12 - 1 | 0;
  let _tmp$8 = _bind$12 > 0;
  while (true) {
    const i = _tmp$7;
    const _more = _tmp$8;
    if (_more) {
      _M0FPB21fixed__sift__down__byGRP28Cici02216cnaddr9NameMatchE(arr, i, cmp);
      _tmp$7 = i - 1 | 0;
      _tmp$8 = i > 0;
      continue;
    } else {
      break;
    }
  }
  let _tmp$9 = len - 1 | 0;
  let _tmp$10 = len > 1;
  while (true) {
    const i = _tmp$9;
    const _more = _tmp$10;
    if (_more) {
      _M0MPC15array12MutArrayView4swapGRP28Cici02216cnaddr9NameMatchE(arr, 0, i);
      _M0FPB21fixed__sift__down__byGRP28Cici02216cnaddr9NameMatchE(_M0MPC15array12MutArrayView5sliceGRP28Cici02216cnaddr9NameMatchE(arr, 0, i), 0, cmp);
      _tmp$9 = i - 1 | 0;
      _tmp$10 = i > 1;
      continue;
    } else {
      return;
    }
  }
}
function _M0FPB20fixed__partition__byGRP28Cici02216cnaddr9NameMatchE(arr, cmp, pivot_index) {
  _M0MPC15array12MutArrayView4swapGRP28Cici02216cnaddr9NameMatchE(arr, pivot_index, (arr.end - arr.start | 0) - 1 | 0);
  const pivot = arr.buf[arr.start + ((arr.end - arr.start | 0) - 1 | 0) | 0];
  const _bind$12 = (arr.end - arr.start | 0) - 1 | 0;
  let _tmp$7 = 0;
  let _tmp$8 = 0;
  let _tmp$9 = true;
  while (true) {
    const j = _tmp$7;
    const i = _tmp$8;
    const partitioned = _tmp$9;
    if (j < _bind$12) {
      if (cmp(arr.buf[arr.start + j | 0], pivot) < 0) {
        if (i !== j) {
          _M0MPC15array12MutArrayView4swapGRP28Cici02216cnaddr9NameMatchE(arr, i, j);
          _tmp$7 = j + 1 | 0;
          _tmp$8 = i + 1 | 0;
          _tmp$9 = false;
          continue;
        } else {
          _tmp$7 = j + 1 | 0;
          _tmp$8 = i + 1 | 0;
          continue;
        }
      } else {
        _tmp$7 = j + 1 | 0;
        continue;
      }
    } else {
      _M0MPC15array12MutArrayView4swapGRP28Cici02216cnaddr9NameMatchE(arr, i, (arr.end - arr.start | 0) - 1 | 0);
      return { _0: i, _1: partitioned };
    }
  }
}
function _M0FPB28fixed__try__bubble__sort__byGRP28Cici02216cnaddr9NameMatchE(arr, cmp) {
  const _bind$12 = arr.end - arr.start | 0;
  let _tmp$7 = 1;
  let _tmp$8 = 0;
  while (true) {
    const i = _tmp$7;
    const tries = _tmp$8;
    if (i < _bind$12) {
      let sorted;
      let _tmp$9 = i;
      let _tmp$10 = true;
      while (true) {
        const j = _tmp$9;
        const sorted$2 = _tmp$10;
        if (j > 0 && cmp(arr.buf[arr.start + (j - 1 | 0) | 0], arr.buf[arr.start + j | 0]) > 0) {
          _M0MPC15array12MutArrayView4swapGRP28Cici02216cnaddr9NameMatchE(arr, j, j - 1 | 0);
          _tmp$9 = j - 1 | 0;
          _tmp$10 = false;
          continue;
        } else {
          sorted = sorted$2;
          break;
        }
      }
      if (!sorted) {
        const tries$2 = tries + 1 | 0;
        if (tries$2 > 8) {
          return false;
        }
        _tmp$7 = i + 1 | 0;
        _tmp$8 = tries$2;
        continue;
      } else {
        _tmp$7 = i + 1 | 0;
        continue;
      }
    } else {
      return true;
    }
  }
}
function _M0FPB22fixed__quick__sort__byGRP28Cici02216cnaddr9NameMatchE(arr, cmp, pred, limit) {
  let _tmp$7 = limit;
  let _tmp$8 = arr;
  let _tmp$9 = pred;
  let _tmp$10 = true;
  let _tmp$11 = true;
  while (true) {
    const limit$2 = _tmp$7;
    const arr$2 = _tmp$8;
    const pred$2 = _tmp$9;
    const was_partitioned = _tmp$10;
    const balanced = _tmp$11;
    const len = arr$2.end - arr$2.start | 0;
    if (len <= 16) {
      if (len >= 2) {
        _M0FPB23fixed__bubble__sort__byGRP28Cici02216cnaddr9NameMatchE(arr$2, cmp);
      }
      return undefined;
    }
    if (limit$2 === 0) {
      _M0FPB21fixed__heap__sort__byGRP28Cici02216cnaddr9NameMatchE(arr$2, cmp);
      return undefined;
    }
    const _bind$12 = _M0FPB24fixed__choose__pivot__byGRP28Cici02216cnaddr9NameMatchE(arr$2, cmp);
    const _pivot_index = _bind$12._0;
    const _likely_sorted = _bind$12._1;
    if (was_partitioned && (balanced && _likely_sorted)) {
      if (_M0FPB28fixed__try__bubble__sort__byGRP28Cici02216cnaddr9NameMatchE(arr$2, cmp)) {
        return undefined;
      }
    }
    const _bind$13 = _M0FPB20fixed__partition__byGRP28Cici02216cnaddr9NameMatchE(arr$2, cmp, _pivot_index);
    const _pivot = _bind$13._0;
    const _partitioned = _bind$13._1;
    const _p$4 = len - _pivot | 0;
    const balanced$2 = (_pivot > _p$4 ? _p$4 : _pivot) >= (len / 8 | 0);
    const limit$3 = !balanced$2 ? limit$2 - 1 | 0 : limit$2;
    if (pred$2 === undefined) {
    } else {
      const _Some = pred$2;
      const _p$5 = _Some;
      if (cmp(_p$5, arr$2.buf[arr$2.start + _pivot | 0]) === 0) {
        let i;
        let _tmp$12 = _pivot;
        while (true) {
          const i$2 = _tmp$12;
          if (i$2 < len && cmp(_p$5, arr$2.buf[arr$2.start + i$2 | 0]) === 0) {
            _tmp$12 = i$2 + 1 | 0;
            continue;
          } else {
            i = i$2;
            break;
          }
        }
        _tmp$7 = limit$3;
        _tmp$8 = _M0MPC15array12MutArrayView5sliceGRP28Cici02216cnaddr9NameMatchE(arr$2, i, len);
        _tmp$10 = _partitioned;
        _tmp$11 = balanced$2;
        continue;
      }
    }
    const left = _M0MPC15array12MutArrayView5sliceGRP28Cici02216cnaddr9NameMatchE(arr$2, 0, _pivot);
    const right = _M0MPC15array12MutArrayView5sliceGRP28Cici02216cnaddr9NameMatchE(arr$2, _pivot + 1 | 0, len);
    if ((left.end - left.start | 0) < (right.end - right.start | 0)) {
      _M0FPB22fixed__quick__sort__byGRP28Cici02216cnaddr9NameMatchE(left, cmp, pred$2, limit$3);
      _tmp$7 = limit$3;
      _tmp$8 = right;
      _tmp$9 = arr$2.buf[arr$2.start + _pivot | 0];
      _tmp$10 = _partitioned;
      _tmp$11 = balanced$2;
      continue;
    } else {
      _M0FPB22fixed__quick__sort__byGRP28Cici02216cnaddr9NameMatchE(right, cmp, arr$2.buf[arr$2.start + _pivot | 0], limit$3);
      _tmp$7 = limit$3;
      _tmp$8 = left;
      _tmp$10 = _partitioned;
      _tmp$11 = balanced$2;
      continue;
    }
  }
}
function _M0MPC15array12MutArrayView13sort__by__keyGsiE(self, map) {
  _M0FPB22fixed__quick__sort__byGRP28Cici02216cnaddr9NameMatchE(self, (a, b) => $compare_int(map(a), map(b)), undefined, _M0FPB17fixed__get__limit(self.end - self.start | 0));
}
function _M0MPC15array12MutArrayView13sort__by__keyGRP28Cici02216cnaddr9NameMatchiE(self, map) {
  _M0FPB22fixed__quick__sort__byGRP28Cici02216cnaddr9NameMatchE(self, (a, b) => $compare_int(map(a), map(b)), undefined, _M0FPB17fixed__get__limit(self.end - self.start | 0));
}
function _M0MPC15array12MutArrayView13sort__by__keyGRP28Cici02216cnaddr9CandidateUbRP28Cici02216cnaddr5LevelisEE(self, map) {
  _M0FPB22fixed__quick__sort__byGRP28Cici02216cnaddr9NameMatchE(self, (a, b) => _M0IPC15tuple6Tuple4PB7Compare7compareGbRP28Cici02216cnaddr5LevelisE(map(a), map(b)), undefined, _M0FPB17fixed__get__limit(self.end - self.start | 0));
}
function _M0MPC15array5Array13sort__by__keyGsiE(self, map) {
  const _bind$12 = self.len;
  _M0MPC15array12MutArrayView13sort__by__keyGsiE(new _M0TPB12MutArrayViewGsE(self.buf, 0, _bind$12), map);
}
function _M0MPC15array5Array13sort__by__keyGRP28Cici02216cnaddr9NameMatchiE(self, map) {
  const _bind$12 = self.len;
  _M0MPC15array12MutArrayView13sort__by__keyGRP28Cici02216cnaddr9NameMatchiE(new _M0TPB12MutArrayViewGRP28Cici02216cnaddr9NameMatchE(self.buf, 0, _bind$12), map);
}
function _M0MPC15array5Array13sort__by__keyGRP28Cici02216cnaddr9CandidateUbRP28Cici02216cnaddr5LevelisEE(self, map) {
  const _bind$12 = self.len;
  _M0MPC15array12MutArrayView13sort__by__keyGRP28Cici02216cnaddr9CandidateUbRP28Cici02216cnaddr5LevelisEE(new _M0TPB12MutArrayViewGRP28Cici02216cnaddr9CandidateE(self.buf, 0, _bind$12), map);
}
function _M0MPC15array5Array12unsafe__blitGRP28Cici02216cnaddr6RegionE(dst, dst_offset, src, src_offset, len) {
  _M0MPC15array10FixedArray12unsafe__blitGRPB17UnsafeMaybeUninitGRPC16string10StringViewEE(dst.buf, dst_offset, src.buf, src_offset, len);
}
function _M0MPC15array5Array17reserve__capacityGRP28Cici02216cnaddr9CandidateE(self, capacity) {
  if (_M0MPC15array5Array8capacityGRP28Cici02216cnaddr5AliasE(self) >= capacity) {
    return undefined;
  }
  _M0MPC15array5Array14resize__bufferGRP28Cici02216cnaddr5AliasE(self, capacity);
}
function _M0MPC15array5Array6appendGsE(self, other) {
  const src = other.buf;
  const src_offset = other.start;
  const append_len = other.end - other.start | 0;
  const old_len = self.len;
  const new_len = old_len + append_len | 0;
  if (new_len >= old_len) {
    if (new_len > self.buf.length) {
      _M0MPC15array5Array7reallocGRP28Cici02216cnaddr5AliasE(self, new_len);
    }
    self.len = new_len;
    _M0MPB18UninitializedArray12unsafe__blitGRP28Cici02216cnaddr5AliasE(self.buf, old_len, src, src_offset, append_len);
    return;
  } else {
    $panic();
    return;
  }
}
function _M0MPC15array5Array3popGRPC14json10WriteFrameE(self) {
  const len = self.len;
  if (len === 0) {
    return undefined;
  } else {
    const index = len - 1 | 0;
    const v = self.buf[index];
    self.len = index;
    return v;
  }
}
function _M0MPC15array5Array4copyGRP28Cici02216cnaddr6RegionE(self) {
  const len = self.len;
  if (len === 0) {
    return new _M0TPB5ArrayGRP28Cici02216cnaddr6RegionE([], 0);
  }
  const arr = _M0MPC15array5Array20unsafe__make__uninitGRP28Cici02216cnaddr9NameMatchE(len);
  _M0MPC15array5Array12unsafe__blitGRP28Cici02216cnaddr6RegionE(arr, 0, self, 0, len);
  return arr;
}
function _M0MPC15array5Array3getGRP28Cici02216cnaddr7ReadingE(self, index) {
  const len = self.len;
  return index >= 0 && index < len ? self.buf[index] : undefined;
}
function _M0MPC15array5Array3getGcE(self, index) {
  const len = self.len;
  return index >= 0 && index < len ? self.buf[index] : -1;
}
function _M0IPC15array5ArrayPB3Add3addGsE(self, other) {
  const len_self = self.len;
  const len_other = other.len;
  if (len_self === 0) {
    return _M0MPC15array5Array31unsafe__make__and__blit_2einnerGRP28Cici02216cnaddr9CandidateE(other.buf, len_other, len_other, 0, 0);
  } else {
    const result = _M0MPC15array5Array31unsafe__make__and__blit_2einnerGRP28Cici02216cnaddr9CandidateE(self.buf, len_self + len_other | 0, len_self, 0, 0);
    _M0MPB18UninitializedArray12unsafe__blitGRP28Cici02216cnaddr5AliasE(result.buf, len_self, other.buf, 0, len_other);
    return result;
  }
}
function _M0MPC15array5Array3revGRP28Cici02216cnaddr9NameMatchE(self) {
  const len = self.len;
  const arr = _M0MPC15array5Array20unsafe__make__uninitGRP28Cici02216cnaddr9NameMatchE(len);
  let _tmp$7 = 0;
  while (true) {
    const i = _tmp$7;
    if (i < len) {
      const _bind$12 = (len - i | 0) - 1 | 0;
      const _bind$13 = self.buf[_bind$12];
      arr.buf[i] = _bind$13;
      _tmp$7 = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return arr;
}
function _M0MPC15array5Array6searchGsE(self, value) {
  return _M0MPC15array9ArrayView6searchGsE(new _M0TPB9ArrayViewGsE(self.buf, 0, self.len), value);
}
function _M0MPC15array5Array10from__iterGRPC16string10StringViewE(iter) {
  return _M0MPB4Iter9to__arrayGRPC16string10StringViewE(iter);
}
function _M0MPC15array5Array10push__iterGRP28Cici02216cnaddr9CandidateE(self, iter) {
  const _bind$12 = iter.size_hint;
  if (_bind$12 === undefined) {
  } else {
    const _Some = _bind$12;
    const _n = _Some;
    _M0MPC15array5Array17reserve__capacityGRP28Cici02216cnaddr9CandidateE(self, self.len + _n | 0);
  }
  while (true) {
    const _bind$13 = _M0MPB4Iter4nextGUsRPC14json4JsonEE(iter);
    if (_bind$13 === undefined) {
      return;
    } else {
      const _Some = _bind$13;
      const _x = _Some;
      _M0MPC15array5Array4pushGRP28Cici02216cnaddr5AliasE(self, _x);
      continue;
    }
  }
}
function _M0MPC15array5Array4joinGRPC16string10StringViewE(self, separator) {
  return _M0MPC15array9ArrayView4joinGRPC16string10StringViewE(new _M0TPB9ArrayViewGRPC16string10StringViewE(self.buf, 0, self.len), separator);
}
function _M0MPC15array5Array4joinGsE(self, separator) {
  return _M0MPC15array9ArrayView4joinGsE(new _M0TPB9ArrayViewGsE(self.buf, 0, self.len), separator);
}
function _M0FPC15float35f2s__multiple__of__power__of__5__32(value, p) {
  let value$2 = value;
  let count = 0;
  while (true) {
    if (((value$2 >>> 0) % (5 >>> 0) | 0) === 0) {
      value$2 = (value$2 >>> 0) / (5 >>> 0) | 0;
      count = count + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return count >= p;
}
function _M0FPC15float19f2s__mul__shift__32(m, factor, shift) {
  const factor_lo = BigInt.asUintN(64, factor & 4294967295n);
  const factor_hi = BigInt.asUintN(64, BigInt.asUintN(64, factor) >> BigInt(32 & 63));
  const m$2 = BigInt.asUintN(64, BigInt(m >>> 0));
  const bits0 = BigInt.asUintN(64, m$2 * factor_lo);
  const bits1 = BigInt.asUintN(64, m$2 * factor_hi);
  const sum = BigInt.asUintN(64, BigInt.asUintN(64, BigInt.asUintN(64, bits0) >> BigInt(32 & 63)) + bits1);
  return Number(BigInt.asUintN(32, BigInt.asUintN(64, BigInt.asUintN(64, sum) >> BigInt(shift - 32 & 63)))) | 0;
}
function _M0FPC15float30f2s__mul__pow5__inv__div__pow2(m, q, j) {
  return _M0FPC15float19f2s__mul__shift__32(m, BigInt.asUintN(64, (q >>> 0 < _M0FPC15float25f2s__pow5__inv__split__hi.length ? _M0FPC15float25f2s__pow5__inv__split__hi[q] : $oob()) + 1n), j);
}
function _M0FPC15float25f2s__mul__pow5__div__pow2(m, i, j) {
  return _M0FPC15float19f2s__mul__shift__32(m, i >>> 0 < _M0FPC15float20f2s__pow5__split__hi.length ? _M0FPC15float20f2s__pow5__split__hi[i] : $oob(), j);
}
function _M0FPC15float3f2d(ieee_mantissa, ieee_exponent) {
  const e2 = ieee_exponent === 0 ? -151 : ((ieee_exponent - 127 | 0) - 23 | 0) - 2 | 0;
  const m2 = ieee_exponent === 0 ? ieee_mantissa : 8388608 | ieee_mantissa;
  const even = (m2 & 1) === 0;
  const mv = Math.imul(4, m2) | 0;
  const mp = ((Math.imul(4, m2) | 0) >>> 0) + (2 >>> 0) | 0;
  const mm_shift = ieee_mantissa !== 0 || ieee_exponent >>> 0 <= 1 >>> 0 ? 1 : 0;
  const mm = ((((Math.imul(4, m2) | 0) >>> 0) - (1 >>> 0) | 0) >>> 0) - (mm_shift >>> 0) | 0;
  let vr = 0;
  let vp = 0;
  let vm = 0;
  let e10 = 0;
  let vm_is_trailing_zeros = false;
  let vr_is_trailing_zeros = false;
  let last_removed_digit = 0;
  if (e2 >= 0) {
    const q = Math.imul(e2, 78913) >> 18;
    e10 = q;
    const k = (61 + ((Math.imul(q, 1217359) >> 19) + 1 | 0) | 0) - 1 | 0;
    const i = ((-e2 | 0) + q | 0) + k | 0;
    vr = _M0FPC15float30f2s__mul__pow5__inv__div__pow2(mv, q, i);
    vp = _M0FPC15float30f2s__mul__pow5__inv__div__pow2(mp, q, i);
    vm = _M0FPC15float30f2s__mul__pow5__inv__div__pow2(mm, q, i);
    if (q !== 0 && ((((vp >>> 0) - (1 >>> 0) | 0) >>> 0) / (10 >>> 0) | 0) >>> 0 <= ((vm >>> 0) / (10 >>> 0) | 0) >>> 0) {
      const _p$4 = q - 1 | 0;
      const l = (61 + ((Math.imul(_p$4, 1217359) >> 19) + 1 | 0) | 0) - 1 | 0;
      last_removed_digit = (_M0FPC15float30f2s__mul__pow5__inv__div__pow2(mv, q - 1 | 0, (((-e2 | 0) + q | 0) - 1 | 0) + l | 0) >>> 0) % (10 >>> 0) | 0;
    }
    if (q <= 9) {
      if (((mv >>> 0) % (5 >>> 0) | 0) === 0) {
        vr_is_trailing_zeros = _M0FPC15float35f2s__multiple__of__power__of__5__32(mv, q);
      } else {
        if (even) {
          vm_is_trailing_zeros = _M0FPC15float35f2s__multiple__of__power__of__5__32(mm, q);
        } else {
          if (_M0FPC15float35f2s__multiple__of__power__of__5__32(mp, q)) {
            vp = (vp >>> 0) - (1 >>> 0) | 0;
          }
        }
      }
    }
  } else {
    const _p$4 = -e2 | 0;
    const q = Math.imul(_p$4, 732923) >> 20;
    e10 = q + e2 | 0;
    const i = (-e2 | 0) - q | 0;
    const k = ((Math.imul(i, 1217359) >> 19) + 1 | 0) - 61 | 0;
    let j = q - k | 0;
    vr = _M0FPC15float25f2s__mul__pow5__div__pow2(mv, i, j);
    vp = _M0FPC15float25f2s__mul__pow5__div__pow2(mp, i, j);
    vm = _M0FPC15float25f2s__mul__pow5__div__pow2(mm, i, j);
    if (q !== 0 && ((((vp >>> 0) - (1 >>> 0) | 0) >>> 0) / (10 >>> 0) | 0) >>> 0 <= ((vm >>> 0) / (10 >>> 0) | 0) >>> 0) {
      const _tmp$7 = q - 1 | 0;
      const _p$5 = i + 1 | 0;
      j = _tmp$7 - (((Math.imul(_p$5, 1217359) >> 19) + 1 | 0) - 61 | 0) | 0;
      last_removed_digit = (_M0FPC15float25f2s__mul__pow5__div__pow2(mv, i + 1 | 0, j) >>> 0) % (10 >>> 0) | 0;
    }
    if (q <= 1) {
      vr_is_trailing_zeros = true;
      if (even) {
        vm_is_trailing_zeros = mm_shift === 1;
      } else {
        vp = (vp >>> 0) - (1 >>> 0) | 0;
      }
    } else {
      if (q < 31) {
        const _p$5 = q - 1 | 0;
        vr_is_trailing_zeros = (mv & ((1 << _p$5 >>> 0) - (1 >>> 0) | 0)) === 0;
      }
    }
  }
  let removed = 0;
  let output;
  if (vm_is_trailing_zeros || vr_is_trailing_zeros) {
    while (true) {
      if (((vp >>> 0) / (10 >>> 0) | 0) >>> 0 > ((vm >>> 0) / (10 >>> 0) | 0) >>> 0) {
        vm_is_trailing_zeros = vm_is_trailing_zeros && ((vm >>> 0) - ((Math.imul((vm >>> 0) / (10 >>> 0) | 0, 10) | 0) >>> 0) | 0) === 0;
        vr_is_trailing_zeros = vr_is_trailing_zeros && last_removed_digit === 0;
        last_removed_digit = (vr >>> 0) % (10 >>> 0) | 0;
        vr = (vr >>> 0) / (10 >>> 0) | 0;
        vp = (vp >>> 0) / (10 >>> 0) | 0;
        vm = (vm >>> 0) / (10 >>> 0) | 0;
        removed = removed + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    if (vm_is_trailing_zeros) {
      while (true) {
        if (((vm >>> 0) % (10 >>> 0) | 0) === 0) {
          vr_is_trailing_zeros = vr_is_trailing_zeros && last_removed_digit === 0;
          last_removed_digit = (vr >>> 0) % (10 >>> 0) | 0;
          vr = (vr >>> 0) / (10 >>> 0) | 0;
          vm = (vm >>> 0) / (10 >>> 0) | 0;
          removed = removed + 1 | 0;
          continue;
        } else {
          break;
        }
      }
    }
    if (vr_is_trailing_zeros && (last_removed_digit === 5 && ((vr >>> 0) % (2 >>> 0) | 0) === 0)) {
      last_removed_digit = 4;
    }
    output = vr === vm && (!even || !vm_is_trailing_zeros) || last_removed_digit >>> 0 >= 5 >>> 0 ? (vr >>> 0) + (1 >>> 0) | 0 : vr;
  } else {
    while (true) {
      if (((vp >>> 0) / (10 >>> 0) | 0) >>> 0 > ((vm >>> 0) / (10 >>> 0) | 0) >>> 0) {
        last_removed_digit = (vr >>> 0) % (10 >>> 0) | 0;
        vr = (vr >>> 0) / (10 >>> 0) | 0;
        vp = (vp >>> 0) / (10 >>> 0) | 0;
        vm = (vm >>> 0) / (10 >>> 0) | 0;
        removed = removed + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    output = vr === vm || last_removed_digit >>> 0 >= 5 >>> 0 ? (vr >>> 0) + (1 >>> 0) | 0 : vr;
  }
  return new _M0TPC15float17FloatingDecimal32(output, e10 + removed | 0);
}
function _M0IPC15float5FloatPB4Show10to__string(self) {
  const bits = $i32_reinterpret_f32(self);
  const ieee_mantissa = bits & 8388607;
  const ieee_exponent = bits >>> 23 & 255;
  if (ieee_exponent === 255 || ieee_exponent === 0 && ieee_mantissa === 0) {
    return String(self);
  }
  const decimal = _M0FPC15float3f2d(ieee_mantissa, ieee_exponent);
  let mantissa = decimal.mantissa;
  let exponent = decimal.exponent;
  while (true) {
    if (((mantissa >>> 0) % (10 >>> 0) | 0) === 0) {
      mantissa = (mantissa >>> 0) / (10 >>> 0) | 0;
      exponent = exponent + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const digits = _M0MPC14uint4UInt18to__string_2einner(mantissa, 10);
  const length = digits.length;
  const exp = (exponent + length | 0) - 1 | 0;
  const builder = _M0MPB13StringBuilder21StringBuilder_2einner(16);
  if ((bits >>> 31 | 0) !== 0) {
    _M0IPB13StringBuilderPB6Logger11write__char(builder, 45);
  }
  if (!(exp >= -6 && exp < 21)) {
    const _bind$12 = digits.length;
    const _bind$13 = _M0MPC16string6String26unsafe__clamp__end__offset(digits, 0, 0, _bind$12, 1);
    _M0IPB13StringBuilderPB6Logger11write__view(builder, new _M0TPC16string10StringView(digits, 0, _bind$13));
    if (length > 1) {
      const _p$4 = ".";
      builder.val = `${builder.val}${_p$4}`;
      const _bind$14 = digits.length;
      const _bind$15 = _M0MPC16string6String28unsafe__clamp__start__offset(digits, 0, _bind$14, 1);
      _M0MPB13StringBuilder13write__objectGRPC16string10StringViewE(builder, new _M0TPC16string10StringView(digits, _bind$15, _bind$14));
    }
    const _p$4 = "e";
    builder.val = `${builder.val}${_p$4}`;
    _M0MPB13StringBuilder13write__objectGcE(builder, exp < 0 ? 45 : 43);
    _M0MPB13StringBuilder13write__objectGiE(builder, exp < 0 ? -exp | 0 : exp);
  } else {
    if (exp < 0) {
      const _p$4 = "0.";
      builder.val = `${builder.val}${_p$4}`;
      const _bind$12 = (-exp | 0) - 1 | 0;
      let _tmp$7 = 0;
      while (true) {
        const _ = _tmp$7;
        if (_ < _bind$12) {
          _M0IPB13StringBuilderPB6Logger11write__char(builder, 48);
          _tmp$7 = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      builder.val = `${builder.val}${digits}`;
    } else {
      if ((exp + 1 | 0) >= length) {
        builder.val = `${builder.val}${digits}`;
        const _bind$12 = (exp + 1 | 0) - length | 0;
        let _tmp$7 = 0;
        while (true) {
          const _ = _tmp$7;
          if (_ < _bind$12) {
            _M0IPB13StringBuilderPB6Logger11write__char(builder, 48);
            _tmp$7 = _ + 1 | 0;
            continue;
          } else {
            break;
          }
        }
      } else {
        const _bind$12 = exp + 1 | 0;
        const _bind$13 = digits.length;
        const _bind$14 = _M0MPC16string6String26unsafe__clamp__end__offset(digits, 0, 0, _bind$13, _bind$12);
        _M0MPB13StringBuilder13write__objectGRPC16string10StringViewE(builder, new _M0TPC16string10StringView(digits, 0, _bind$14));
        const _p$4 = ".";
        builder.val = `${builder.val}${_p$4}`;
        const _bind$15 = exp + 1 | 0;
        const _bind$16 = digits.length;
        const _bind$17 = _M0MPC16string6String28unsafe__clamp__start__offset(digits, 0, _bind$16, _bind$15);
        _M0MPB13StringBuilder13write__objectGRPC16string10StringViewE(builder, new _M0TPC16string10StringView(digits, _bind$17, _bind$16));
      }
    }
  }
  return builder.val;
}
function _M0FPC28internal7strconv9base__errGUiRPC16string10StringViewbEE() {
  return new _M0DTPC16result6ResultGUiRPC16string10StringViewbERPB7FailureE3Err(new _M0DTPC15error5Error48moonbitlang_2fcore_2fbuiltin_2eFailure_2eFailure(_M0FPC28internal7strconv14base__err__str));
}
function _M0FPC28internal7strconv25check__and__consume__base(view, base) {
  if (base === 0) {
    _L$2: {
      let rest;
      _L$3: {
        let rest$2;
        _L$4: {
          let rest$3;
          _L$5: {
            if ((view.end - view.start | 0) >= 2) {
              const _x = view.str.charCodeAt(view.start);
              if (_x === 48) {
                const _x$2 = view.str.charCodeAt(view.start + 1 | 0);
                switch (_x$2) {
                  case 120: {
                    const _x$3 = new _M0TPC16string10StringView(view.str, view.start + 2 | 0, view.end);
                    rest$3 = _x$3;
                    break _L$5;
                  }
                  case 88: {
                    const _x$4 = new _M0TPC16string10StringView(view.str, view.start + 2 | 0, view.end);
                    rest$3 = _x$4;
                    break _L$5;
                  }
                  case 111: {
                    const _x$5 = new _M0TPC16string10StringView(view.str, view.start + 2 | 0, view.end);
                    rest$2 = _x$5;
                    break _L$4;
                  }
                  case 79: {
                    const _x$6 = new _M0TPC16string10StringView(view.str, view.start + 2 | 0, view.end);
                    rest$2 = _x$6;
                    break _L$4;
                  }
                  case 98: {
                    const _x$7 = new _M0TPC16string10StringView(view.str, view.start + 2 | 0, view.end);
                    rest = _x$7;
                    break _L$3;
                  }
                  case 66: {
                    const _x$8 = new _M0TPC16string10StringView(view.str, view.start + 2 | 0, view.end);
                    rest = _x$8;
                    break _L$3;
                  }
                  default: {
                    break _L$2;
                  }
                }
              } else {
                break _L$2;
              }
            } else {
              break _L$2;
            }
          }
          return new _M0DTPC16result6ResultGUiRPC16string10StringViewbERPC15error5ErrorE2Ok({ _0: 16, _1: rest$3, _2: true });
        }
        return new _M0DTPC16result6ResultGUiRPC16string10StringViewbERPC15error5ErrorE2Ok({ _0: 8, _1: rest$2, _2: true });
      }
      return new _M0DTPC16result6ResultGUiRPC16string10StringViewbERPC15error5ErrorE2Ok({ _0: 2, _1: rest, _2: true });
    }
    return new _M0DTPC16result6ResultGUiRPC16string10StringViewbERPC15error5ErrorE2Ok({ _0: 10, _1: view, _2: false });
  } else {
    _L$2: {
      let rest;
      _L$3: {
        let rest$2;
        _L$4: {
          let rest$3;
          _L$5: {
            if ((view.end - view.start | 0) >= 2) {
              const _x = view.str.charCodeAt(view.start);
              if (_x === 48) {
                const _x$2 = view.str.charCodeAt(view.start + 1 | 0);
                switch (_x$2) {
                  case 120: {
                    const _x$3 = new _M0TPC16string10StringView(view.str, view.start + 2 | 0, view.end);
                    if (base === 16) {
                      rest$3 = _x$3;
                      break _L$5;
                    } else {
                      break _L$2;
                    }
                  }
                  case 88: {
                    const _x$4 = new _M0TPC16string10StringView(view.str, view.start + 2 | 0, view.end);
                    if (base === 16) {
                      rest$3 = _x$4;
                      break _L$5;
                    } else {
                      break _L$2;
                    }
                  }
                  case 111: {
                    const _x$5 = new _M0TPC16string10StringView(view.str, view.start + 2 | 0, view.end);
                    if (base === 8) {
                      rest$2 = _x$5;
                      break _L$4;
                    } else {
                      break _L$2;
                    }
                  }
                  case 79: {
                    const _x$6 = new _M0TPC16string10StringView(view.str, view.start + 2 | 0, view.end);
                    if (base === 8) {
                      rest$2 = _x$6;
                      break _L$4;
                    } else {
                      break _L$2;
                    }
                  }
                  case 98: {
                    const _x$7 = new _M0TPC16string10StringView(view.str, view.start + 2 | 0, view.end);
                    if (base === 2) {
                      rest = _x$7;
                      break _L$3;
                    } else {
                      break _L$2;
                    }
                  }
                  case 66: {
                    const _x$8 = new _M0TPC16string10StringView(view.str, view.start + 2 | 0, view.end);
                    if (base === 2) {
                      rest = _x$8;
                      break _L$3;
                    } else {
                      break _L$2;
                    }
                  }
                  default: {
                    break _L$2;
                  }
                }
              } else {
                break _L$2;
              }
            } else {
              break _L$2;
            }
          }
          return new _M0DTPC16result6ResultGUiRPC16string10StringViewbERPC15error5ErrorE2Ok({ _0: 16, _1: rest$3, _2: true });
        }
        return new _M0DTPC16result6ResultGUiRPC16string10StringViewbERPC15error5ErrorE2Ok({ _0: 8, _1: rest$2, _2: true });
      }
      return new _M0DTPC16result6ResultGUiRPC16string10StringViewbERPC15error5ErrorE2Ok({ _0: 2, _1: rest, _2: true });
    }
    return base >= 2 && base <= 36 ? new _M0DTPC16result6ResultGUiRPC16string10StringViewbERPC15error5ErrorE2Ok({ _0: base, _1: view, _2: false }) : _M0FPC28internal7strconv9base__errGUiRPC16string10StringViewbEE();
  }
}
function _M0FPC28internal7strconv10range__errGuE() {
  return new _M0DTPC16result6ResultGuRPB7FailureE3Err(new _M0DTPC15error5Error48moonbitlang_2fcore_2fbuiltin_2eFailure_2eFailure(_M0FPC28internal7strconv15range__err__str));
}
function _M0FPC28internal7strconv11syntax__errGlE() {
  return new _M0DTPC16result6ResultGlRPB7FailureE3Err(new _M0DTPC15error5Error48moonbitlang_2fcore_2fbuiltin_2eFailure_2eFailure(_M0FPC28internal7strconv16syntax__err__str));
}
function _M0FPC28internal7strconv11syntax__errGiE() {
  return new _M0DTPC16result6ResultGiRPB7FailureE3Err(new _M0DTPC15error5Error48moonbitlang_2fcore_2fbuiltin_2eFailure_2eFailure(_M0FPC28internal7strconv16syntax__err__str));
}
function _M0FPC28internal7strconv11syntax__errGORPC28internal7strconv6NumberE() {
  return new _M0DTPC16result6ResultGORPC28internal7strconv6NumberRPB7FailureE3Err(new _M0DTPC15error5Error48moonbitlang_2fcore_2fbuiltin_2eFailure_2eFailure(_M0FPC28internal7strconv16syntax__err__str));
}
function _M0FPC28internal7strconv11syntax__errGdE() {
  return new _M0DTPC16result6ResultGdRPB7FailureE3Err(new _M0DTPC15error5Error48moonbitlang_2fcore_2fbuiltin_2eFailure_2eFailure(_M0FPC28internal7strconv16syntax__err__str));
}
function _M0FPC28internal7strconv11syntax__errGuE() {
  return new _M0DTPC16result6ResultGuRPB7FailureE3Err(new _M0DTPC15error5Error48moonbitlang_2fcore_2fbuiltin_2eFailure_2eFailure(_M0FPC28internal7strconv16syntax__err__str));
}
function _M0EPC16string10StringViewPC28internal7strconv12fold__digitsGlE(self, init, f) {
  let _tmp$7 = self;
  let _tmp$8 = init;
  let _tmp$9 = 0;
  while (true) {
    const str = _tmp$7;
    const ret = _tmp$8;
    const len = _tmp$9;
    _L$2: {
      if ((str.end - str.start | 0) >= 1) {
        const _x = str.str.charCodeAt(str.start);
        if (_x >= 48 && _x <= 57) {
          const _x$2 = new _M0TPC16string10StringView(str.str, str.start + 1 | 0, str.end);
          _tmp$7 = _x$2;
          _tmp$8 = f(_x - 48 | 0, ret);
          _tmp$9 = len + 1 | 0;
          continue;
        } else {
          if (_x === 95) {
            const _x$2 = new _M0TPC16string10StringView(str.str, str.start + 1 | 0, str.end);
            _tmp$7 = _x$2;
            continue;
          } else {
            break _L$2;
          }
        }
      } else {
        break _L$2;
      }
    }
    return { _0: str, _1: ret, _2: len };
  }
}
function _M0FPC28internal7strconv13parse__digits(s, x) {
  return _M0EPC16string10StringViewPC28internal7strconv12fold__digitsGlE(s, x, (digit, acc) => BigInt.asUintN(64, BigInt.asUintN(64, acc * 10n) + BigInt.asUintN(64, BigInt(digit >>> 0))));
}
function _M0FPC28internal7strconv20try__parse__19digits(s, x) {
  let _tmp$7 = s;
  let _tmp$8 = x;
  let _tmp$9 = 0;
  while (true) {
    const s$2 = _tmp$7;
    const x$2 = _tmp$8;
    const len = _tmp$9;
    let s$3;
    _L$2: {
      if ((s$2.end - s$2.start | 0) >= 1) {
        const _x = s$2.str.charCodeAt(s$2.start);
        if (_x >= 48 && _x <= 57) {
          const _x$2 = new _M0TPC16string10StringView(s$2.str, s$2.start + 1 | 0, s$2.end);
          if (BigInt.asUintN(64, x$2) < BigInt.asUintN(64, _M0FPC28internal7strconv17min__19digit__int)) {
            _tmp$7 = _x$2;
            _tmp$8 = BigInt.asUintN(64, BigInt.asUintN(64, x$2 * 10n) + BigInt.asUintN(64, BigInt((_x - 48 | 0) >>> 0)));
            _tmp$9 = len + 1 | 0;
            continue;
          } else {
            s$3 = s$2;
            break _L$2;
          }
        } else {
          if (_x === 95) {
            const _x$2 = new _M0TPC16string10StringView(s$2.str, s$2.start + 1 | 0, s$2.end);
            _tmp$7 = _x$2;
            continue;
          } else {
            s$3 = s$2;
            break _L$2;
          }
        }
      } else {
        s$3 = s$2;
        break _L$2;
      }
    }
    return { _0: s$3, _1: x$2, _2: len };
  }
}
function _M0FPC28internal7strconv17parse__scientific(s) {
  let s$2 = s;
  let neg_exp = false;
  let rest;
  let ch;
  _L$2: {
    _L$3: {
      const _bind$12 = s$2;
      if ((_bind$12.end - _bind$12.start | 0) >= 1) {
        const _x = _bind$12.str.charCodeAt(_bind$12.start);
        switch (_x) {
          case 43: {
            const _x$2 = new _M0TPC16string10StringView(_bind$12.str, _bind$12.start + 1 | 0, _bind$12.end);
            rest = _x$2;
            ch = _x;
            break _L$3;
          }
          case 45: {
            const _x$3 = new _M0TPC16string10StringView(_bind$12.str, _bind$12.start + 1 | 0, _bind$12.end);
            rest = _x$3;
            ch = _x;
            break _L$3;
          }
        }
      }
      break _L$2;
    }
    neg_exp = ch === 45;
    s$2 = rest;
  }
  _L$3: {
    const _bind$12 = s$2;
    if ((_bind$12.end - _bind$12.start | 0) >= 1) {
      const _x = _bind$12.str.charCodeAt(_bind$12.start);
      if (_x >= 48 && _x <= 57) {
        const _bind$13 = _M0EPC16string10StringViewPC28internal7strconv12fold__digitsGlE(s$2, _M0FPC28internal7strconv17parse__scientificN8exp__numS3030, (digit, exp_num) => BigInt.asIntN(64, exp_num) < BigInt.asIntN(64, 65536n) ? BigInt.asUintN(64, BigInt.asUintN(64, 10n * exp_num) + BigInt.asUintN(64, BigInt(digit))) : exp_num);
        const _s = _bind$13._0;
        const _exp_num = _bind$13._1;
        return neg_exp ? { _0: _s, _1: BigInt.asUintN(64, -_exp_num) } : { _0: _s, _1: _exp_num };
      } else {
        break _L$3;
      }
    } else {
      break _L$3;
    }
  }
  return undefined;
}
function _M0FPC28internal7strconv13parse__number(s) {
  let s$2;
  let negative;
  _L$2: {
    let rest;
    _L$3: {
      if ((s.end - s.start | 0) >= 1) {
        const _x = s.str.charCodeAt(s.start);
        switch (_x) {
          case 45: {
            const _x$2 = new _M0TPC16string10StringView(s.str, s.start + 1 | 0, s.end);
            s$2 = _x$2;
            negative = true;
            break _L$2;
          }
          case 43: {
            const _x$3 = new _M0TPC16string10StringView(s.str, s.start + 1 | 0, s.end);
            rest = _x$3;
            break _L$3;
          }
          default: {
            rest = s;
            break _L$3;
          }
        }
      } else {
        rest = s;
        break _L$3;
      }
    }
    s$2 = rest;
    negative = false;
    break _L$2;
  }
  if ((s$2.end - s$2.start | 0) === 0) {
    return new _M0DTPC16result6ResultGORPC28internal7strconv6NumberRPC15error5ErrorE2Ok(undefined);
  }
  const _bind$12 = _M0FPC28internal7strconv13parse__digits(s$2, 0n);
  const _s = _bind$12._0;
  const _mantissa = _bind$12._1;
  const _consumed = _bind$12._2;
  let mantissa = _mantissa;
  let s$3 = _s;
  let n_digits = _consumed;
  let n_after_dot = 0;
  let exponent = 0n;
  const _bind$13 = s$3;
  if ((_bind$13.end - _bind$13.start | 0) >= 1) {
    const _x = _bind$13.str.charCodeAt(_bind$13.start);
    if (_x === 46) {
      const _x$2 = new _M0TPC16string10StringView(_bind$13.str, _bind$13.start + 1 | 0, _bind$13.end);
      s$3 = _x$2;
      const _bind$14 = _M0FPC28internal7strconv13parse__digits(s$3, mantissa);
      const _new_s = _bind$14._0;
      const _new_mantissa = _bind$14._1;
      const _consumed_digit = _bind$14._2;
      s$3 = _new_s;
      mantissa = _new_mantissa;
      n_after_dot = _consumed_digit;
      exponent = BigInt.asUintN(64, -BigInt.asUintN(64, BigInt(n_after_dot)));
    }
  }
  n_digits = n_digits + n_after_dot | 0;
  if (n_digits === 0) {
    return new _M0DTPC16result6ResultGORPC28internal7strconv6NumberRPC15error5ErrorE2Ok(undefined);
  }
  let exp_number = 0n;
  let rest;
  _L$3: {
    _L$4: {
      const _bind$14 = s$3;
      if ((_bind$14.end - _bind$14.start | 0) >= 1) {
        const _x = _bind$14.str.charCodeAt(_bind$14.start);
        switch (_x) {
          case 101: {
            const _x$2 = new _M0TPC16string10StringView(_bind$14.str, _bind$14.start + 1 | 0, _bind$14.end);
            rest = _x$2;
            break _L$4;
          }
          case 69: {
            const _x$3 = new _M0TPC16string10StringView(_bind$14.str, _bind$14.start + 1 | 0, _bind$14.end);
            rest = _x$3;
            break _L$4;
          }
        }
      }
      break _L$3;
    }
    const _bind$14 = _M0FPC28internal7strconv17parse__scientific(rest);
    let _bind$15;
    if (_bind$14 === undefined) {
      return new _M0DTPC16result6ResultGORPC28internal7strconv6NumberRPC15error5ErrorE2Ok(undefined);
    } else {
      const _Some = _bind$14;
      _bind$15 = _Some;
    }
    const _new_s = _bind$15._0;
    const _exp_number_val = _bind$15._1;
    s$3 = _new_s;
    exp_number = _exp_number_val;
    exponent = BigInt.asUintN(64, exponent + exp_number);
  }
  const _bind$14 = s$3;
  if ((_bind$14.end - _bind$14.start | 0) === 0) {
    if (n_digits <= 19) {
      return new _M0DTPC16result6ResultGORPC28internal7strconv6NumberRPC15error5ErrorE2Ok(new _M0TPC28internal7strconv6Number(exponent, mantissa, negative, false));
    }
    n_digits = n_digits - 19 | 0;
    let many_digits = false;
    let _tmp$7 = s.str;
    let _tmp$8 = s.start;
    let _tmp$9 = s.end;
    _L$4: while (true) {
      const s_str = _tmp$7;
      const s_start = _tmp$8;
      const s_end = _tmp$9;
      _L$5: {
        let rest$2;
        let ch;
        _L$6: {
          if ((s_end - s_start | 0) >= 1) {
            const _x = s_str.charCodeAt(s_start);
            switch (_x) {
              case 48: {
                const _x$2 = new _M0TPC16string10StringView(s_str, s_start + 1 | 0, s_end);
                rest$2 = _x$2;
                ch = _x;
                break _L$6;
              }
              case 46: {
                const _x$3 = new _M0TPC16string10StringView(s_str, s_start + 1 | 0, s_end);
                rest$2 = _x$3;
                ch = _x;
                break _L$6;
              }
              default: {
                break _L$5;
              }
            }
          } else {
            break _L$5;
          }
        }
        n_digits = n_digits - ((ch - 46 | 0) / 2 | 0) | 0;
        _tmp$7 = rest$2.str;
        _tmp$8 = rest$2.start;
        _tmp$9 = rest$2.end;
        continue;
      }
      break;
    }
    if (n_digits > 0) {
      many_digits = true;
      mantissa = 0n;
      const _bind$15 = _M0FPC28internal7strconv20try__parse__19digits(s, mantissa);
      const _s$2 = _bind$15._0;
      const _new_mantissa = _bind$15._1;
      const _consumed_digit = _bind$15._2;
      mantissa = _new_mantissa;
      let _tmp$10;
      if (BigInt.asUintN(64, mantissa) >= BigInt.asUintN(64, _M0FPC28internal7strconv17min__19digit__int)) {
        _tmp$10 = _consumed_digit;
      } else {
        if (_M0MPC16string6String24char__length__ge_2einner(_s$2.str, 1, _s$2.start, _s$2.end)) {
          const _tmp$11 = _s$2.str;
          const _bind$16 = _M0MPC16string6String29offset__of__nth__char_2einner(_s$2.str, 1, _s$2.start, _s$2.end);
          let _tmp$12;
          if (_bind$16 === undefined) {
            _tmp$12 = _s$2.end;
          } else {
            const _Some = _bind$16;
            _tmp$12 = _Some;
          }
          const _x = new _M0TPC16string10StringView(_tmp$11, _tmp$12, _s$2.end);
          const _bind$17 = _M0FPC28internal7strconv20try__parse__19digits(_x, mantissa);
          const _new_mantissa$2 = _bind$17._1;
          const _consumed_digit$2 = _bind$17._2;
          mantissa = _new_mantissa$2;
          _tmp$10 = _consumed_digit$2;
        } else {
          return new _M0DTPC16result6ResultGORPC28internal7strconv6NumberRPC15error5ErrorE2Ok(undefined);
        }
      }
      exponent = BigInt.asUintN(64, BigInt(_tmp$10));
      exponent = BigInt.asUintN(64, exponent + exp_number);
    }
    return new _M0DTPC16result6ResultGORPC28internal7strconv6NumberRPC15error5ErrorE2Ok(new _M0TPC28internal7strconv6Number(exponent, mantissa, negative, many_digits));
  } else {
    return _M0FPC28internal7strconv11syntax__errGORPC28internal7strconv6NumberE();
  }
}
function _M0FPC28internal7strconv15parse__inf__nan(rest) {
  let pos;
  let rest$2;
  _L$2: {
    let rest$3;
    _L$3: {
      if ((rest.end - rest.start | 0) >= 1) {
        const _x = rest.str.charCodeAt(rest.start);
        switch (_x) {
          case 45: {
            const _x$2 = new _M0TPC16string10StringView(rest.str, rest.start + 1 | 0, rest.end);
            pos = false;
            rest$2 = _x$2;
            break _L$2;
          }
          case 43: {
            const _x$3 = new _M0TPC16string10StringView(rest.str, rest.start + 1 | 0, rest.end);
            rest$3 = _x$3;
            break _L$3;
          }
          default: {
            rest$3 = rest;
            break _L$3;
          }
        }
      } else {
        rest$3 = rest;
        break _L$3;
      }
    }
    pos = true;
    rest$2 = rest$3;
    break _L$2;
  }
  let _cursor_297 = 0;
  const _input_end_299 = rest$2.end - rest$2.start | 0;
  let _accept_state_300 = -1;
  let _match_end_301 = -1;
  let _labelled_block_result;
  _L$3: {
    let _labelled_block_result$2;
    _L$4: {
      if ((_cursor_297 + 2 | 0) < _input_end_299) {
        let _labelled_block_result$3;
        _L$5: {
          let _labelled_block_result$4;
          _L$6: {
            const _next_char_322 = rest$2.str.charCodeAt(rest$2.start + _cursor_297 | 0);
            _cursor_297 = _cursor_297 + 1 | 0;
            if (_next_char_322 < 79) {
              if (_next_char_322 < 74) {
                if (_next_char_322 < 73) {
                  _labelled_block_result = undefined;
                  break _L$3;
                } else {
                  _labelled_block_result$3 = undefined;
                  break _L$5;
                }
              } else {
                if (_next_char_322 > 77) {
                  _labelled_block_result$4 = undefined;
                  break _L$6;
                } else {
                  _labelled_block_result = undefined;
                  break _L$3;
                }
              }
            } else {
              if (_next_char_322 > 104) {
                if (_next_char_322 < 110) {
                  if (_next_char_322 < 106) {
                    _labelled_block_result$3 = undefined;
                    break _L$5;
                  } else {
                    _labelled_block_result = undefined;
                    break _L$3;
                  }
                } else {
                  if (_next_char_322 > 110) {
                    _labelled_block_result = undefined;
                    break _L$3;
                  } else {
                    _labelled_block_result$4 = undefined;
                    break _L$6;
                  }
                }
              } else {
                _labelled_block_result = undefined;
                break _L$3;
              }
            }
          }
          let _labelled_block_result$5;
          _L$7: {
            const _next_char_320 = rest$2.str.charCodeAt(rest$2.start + _cursor_297 | 0);
            _cursor_297 = _cursor_297 + 1 | 0;
            if (_next_char_320 < 66) {
              if (_next_char_320 < 65) {
                _labelled_block_result = undefined;
                break _L$3;
              } else {
                _labelled_block_result$5 = undefined;
                break _L$7;
              }
            } else {
              if (_next_char_320 > 96) {
                if (_next_char_320 < 98) {
                  _labelled_block_result$5 = undefined;
                  break _L$7;
                } else {
                  _labelled_block_result = undefined;
                  break _L$3;
                }
              } else {
                _labelled_block_result = undefined;
                break _L$3;
              }
            }
          }
          let _labelled_block_result$6;
          _L$8: {
            const _next_char_318 = rest$2.str.charCodeAt(rest$2.start + _cursor_297 | 0);
            _cursor_297 = _cursor_297 + 1 | 0;
            if (_next_char_318 < 79) {
              if (_next_char_318 < 78) {
                _labelled_block_result = undefined;
                break _L$3;
              } else {
                _labelled_block_result$6 = undefined;
                break _L$8;
              }
            } else {
              if (_next_char_318 > 109) {
                if (_next_char_318 < 111) {
                  _labelled_block_result$6 = undefined;
                  break _L$8;
                } else {
                  _labelled_block_result = undefined;
                  break _L$3;
                }
              } else {
                _labelled_block_result = undefined;
                break _L$3;
              }
            }
          }
          if (_cursor_297 < _input_end_299) {
            _labelled_block_result = undefined;
            break _L$3;
          } else {
            _accept_state_300 = 0;
            _match_end_301 = _cursor_297;
            _labelled_block_result = undefined;
            break _L$3;
          }
        }
        let _labelled_block_result$4;
        _L$6: {
          const _next_char_316 = rest$2.str.charCodeAt(rest$2.start + _cursor_297 | 0);
          _cursor_297 = _cursor_297 + 1 | 0;
          if (_next_char_316 < 79) {
            if (_next_char_316 < 78) {
              _labelled_block_result = undefined;
              break _L$3;
            } else {
              _labelled_block_result$4 = undefined;
              break _L$6;
            }
          } else {
            if (_next_char_316 > 109) {
              if (_next_char_316 < 111) {
                _labelled_block_result$4 = undefined;
                break _L$6;
              } else {
                _labelled_block_result = undefined;
                break _L$3;
              }
            } else {
              _labelled_block_result = undefined;
              break _L$3;
            }
          }
        }
        let _labelled_block_result$5;
        _L$7: {
          const _next_char_314 = rest$2.str.charCodeAt(rest$2.start + _cursor_297 | 0);
          _cursor_297 = _cursor_297 + 1 | 0;
          if (_next_char_314 < 71) {
            if (_next_char_314 < 70) {
              _labelled_block_result = undefined;
              break _L$3;
            } else {
              _labelled_block_result$5 = undefined;
              break _L$7;
            }
          } else {
            if (_next_char_314 > 101) {
              if (_next_char_314 < 103) {
                _labelled_block_result$5 = undefined;
                break _L$7;
              } else {
                _labelled_block_result = undefined;
                break _L$3;
              }
            } else {
              _labelled_block_result = undefined;
              break _L$3;
            }
          }
        }
        if (_cursor_297 < _input_end_299) {
          let _labelled_block_result$6;
          _L$8: {
            const _next_char_312 = rest$2.str.charCodeAt(rest$2.start + _cursor_297 | 0);
            _cursor_297 = _cursor_297 + 1 | 0;
            if (_next_char_312 < 74) {
              if (_next_char_312 < 73) {
                _labelled_block_result = undefined;
                break _L$3;
              } else {
                _labelled_block_result$6 = undefined;
                break _L$8;
              }
            } else {
              if (_next_char_312 > 104) {
                if (_next_char_312 < 106) {
                  _labelled_block_result$6 = undefined;
                  break _L$8;
                } else {
                  _labelled_block_result = undefined;
                  break _L$3;
                }
              } else {
                _labelled_block_result = undefined;
                break _L$3;
              }
            }
          }
          if ((_cursor_297 + 3 | 0) < _input_end_299) {
            let _labelled_block_result$7;
            _L$9: {
              const _next_char_310 = rest$2.str.charCodeAt(rest$2.start + _cursor_297 | 0);
              _cursor_297 = _cursor_297 + 1 | 0;
              if (_next_char_310 < 79) {
                if (_next_char_310 < 78) {
                  _labelled_block_result = undefined;
                  break _L$3;
                } else {
                  _labelled_block_result$7 = undefined;
                  break _L$9;
                }
              } else {
                if (_next_char_310 > 109) {
                  if (_next_char_310 < 111) {
                    _labelled_block_result$7 = undefined;
                    break _L$9;
                  } else {
                    _labelled_block_result = undefined;
                    break _L$3;
                  }
                } else {
                  _labelled_block_result = undefined;
                  break _L$3;
                }
              }
            }
            let _labelled_block_result$8;
            _L$10: {
              const _next_char_308 = rest$2.str.charCodeAt(rest$2.start + _cursor_297 | 0);
              _cursor_297 = _cursor_297 + 1 | 0;
              if (_next_char_308 < 74) {
                if (_next_char_308 < 73) {
                  _labelled_block_result = undefined;
                  break _L$3;
                } else {
                  _labelled_block_result$8 = undefined;
                  break _L$10;
                }
              } else {
                if (_next_char_308 > 104) {
                  if (_next_char_308 < 106) {
                    _labelled_block_result$8 = undefined;
                    break _L$10;
                  } else {
                    _labelled_block_result = undefined;
                    break _L$3;
                  }
                } else {
                  _labelled_block_result = undefined;
                  break _L$3;
                }
              }
            }
            let _labelled_block_result$9;
            _L$11: {
              const _next_char_306 = rest$2.str.charCodeAt(rest$2.start + _cursor_297 | 0);
              _cursor_297 = _cursor_297 + 1 | 0;
              if (_next_char_306 < 85) {
                if (_next_char_306 < 84) {
                  _labelled_block_result = undefined;
                  break _L$3;
                } else {
                  _labelled_block_result$9 = undefined;
                  break _L$11;
                }
              } else {
                if (_next_char_306 > 115) {
                  if (_next_char_306 < 117) {
                    _labelled_block_result$9 = undefined;
                    break _L$11;
                  } else {
                    _labelled_block_result = undefined;
                    break _L$3;
                  }
                } else {
                  _labelled_block_result = undefined;
                  break _L$3;
                }
              }
            }
            let _labelled_block_result$10;
            _L$12: {
              const _next_char_304 = rest$2.str.charCodeAt(rest$2.start + _cursor_297 | 0);
              _cursor_297 = _cursor_297 + 1 | 0;
              if (_next_char_304 < 90) {
                if (_next_char_304 < 89) {
                  _labelled_block_result = undefined;
                  break _L$3;
                } else {
                  _labelled_block_result$10 = undefined;
                  break _L$12;
                }
              } else {
                if (_next_char_304 > 120) {
                  if (_next_char_304 < 122) {
                    _labelled_block_result$10 = undefined;
                    break _L$12;
                  } else {
                    _labelled_block_result = undefined;
                    break _L$3;
                  }
                } else {
                  _labelled_block_result = undefined;
                  break _L$3;
                }
              }
            }
            if (_cursor_297 < _input_end_299) {
              _labelled_block_result = undefined;
              break _L$3;
            } else {
              _labelled_block_result$2 = undefined;
              break _L$4;
            }
          } else {
            _labelled_block_result = undefined;
            break _L$3;
          }
        } else {
          _labelled_block_result$2 = undefined;
          break _L$4;
        }
      } else {
        _labelled_block_result = undefined;
        break _L$3;
      }
    }
    _accept_state_300 = 1;
    _match_end_301 = _cursor_297;
    _labelled_block_result = undefined;
    break _L$3;
  }
  const _bind$12 = _accept_state_300;
  switch (_bind$12) {
    case 0: {
      return new _M0DTPC16result6ResultGdRPC15error5ErrorE2Ok(_M0FPC16double14not__a__number);
    }
    case 1: {
      return pos ? new _M0DTPC16result6ResultGdRPC15error5ErrorE2Ok(_M0FPC16double8infinity) : new _M0DTPC16result6ResultGdRPC15error5ErrorE2Ok(_M0FPC16double13neg__infinity);
    }
    default: {
      return _M0FPC28internal7strconv11syntax__errGdE();
    }
  }
}
function _M0FPC28internal7strconv12checked__mul(a, b) {
  if (BigInt.asUintN(64, a) === BigInt.asUintN(64, 0n) || BigInt.asUintN(64, b) === BigInt.asUintN(64, 0n)) {
    return _M0FPC28internal7strconv12checked__mulN6constrS3158;
  }
  if (BigInt.asUintN(64, a) === BigInt.asUintN(64, 1n)) {
    return b;
  }
  if (BigInt.asUintN(64, b) === BigInt.asUintN(64, 1n)) {
    return a;
  }
  if ($i64_clz(b) === 0 || $i64_clz(a) === 0) {
    return undefined;
  }
  if (b === 0n) {
    $panic();
  }
  const quotient = BigInt.asUintN(64, BigInt.asUintN(64, 18446744073709551615n) / BigInt.asUintN(64, b));
  if (BigInt.asUintN(64, a) > BigInt.asUintN(64, quotient)) {
    return undefined;
  }
  return BigInt.asUintN(64, a * b);
}
function _M0FPC28internal7strconv19overflow__threshold(base, neg) {
  if (!neg) {
    if (base === 10) {
      return 922337203685477581n;
    } else {
      if (base === 16) {
        return 576460752303423488n;
      } else {
        const _tmp$7 = BigInt.asUintN(64, BigInt(base));
        if (_tmp$7 === 0n) {
          $panic();
        }
        return BigInt.asUintN(64, BigInt.asUintN(64, BigInt.asIntN(64, 9223372036854775807n) / BigInt.asIntN(64, _tmp$7)) + 1n);
      }
    }
  } else {
    if (base === 10) {
      return 17524406870024074036n;
    } else {
      if (base === 16) {
        return 17870283321406128128n;
      } else {
        const _tmp$7 = BigInt.asUintN(64, BigInt(base));
        if (_tmp$7 === 0n) {
          $panic();
        }
        return BigInt.asUintN(64, BigInt.asIntN(64, 9223372036854775808n) / BigInt.asIntN(64, _tmp$7));
      }
    }
  }
}
function _M0FPC28internal7strconv20parse__int64_2einner(str, radix) {
  if (_M0IP016_24default__implPB2Eq10not__equalGRPC16string10StringViewE(str, _M0FPC28internal7strconv20parse__int64_2einnerN6recordS3164)) {
    let neg;
    let rest;
    _L$2: {
      let rest$2;
      _L$3: {
        if ((str.end - str.start | 0) >= 1) {
          const _x = str.str.charCodeAt(str.start);
          switch (_x) {
            case 43: {
              const _x$2 = new _M0TPC16string10StringView(str.str, str.start + 1 | 0, str.end);
              neg = false;
              rest = _x$2;
              break _L$2;
            }
            case 45: {
              const _x$3 = new _M0TPC16string10StringView(str.str, str.start + 1 | 0, str.end);
              neg = true;
              rest = _x$3;
              break _L$2;
            }
            default: {
              rest$2 = str;
              break _L$3;
            }
          }
        } else {
          rest$2 = str;
          break _L$3;
        }
      }
      neg = false;
      rest = rest$2;
      break _L$2;
    }
    const _bind$12 = _M0FPC28internal7strconv25check__and__consume__base(rest, radix);
    let _bind$13;
    if (_bind$12.$tag === 1) {
      const _ok = _bind$12;
      _bind$13 = _ok._0;
    } else {
      return _bind$12;
    }
    const _num_base = _bind$13._0;
    const _rest = _bind$13._1;
    const _allow_underscore = _bind$13._2;
    const overflow_threshold = _M0FPC28internal7strconv19overflow__threshold(_num_base, neg);
    let has_digit;
    if ((_rest.end - _rest.start | 0) >= 1) {
      const _x = _rest.str.charCodeAt(_rest.start);
      if (_x >= 48 && _x <= 57) {
        has_digit = true;
      } else {
        if (_x >= 97 && _x <= 122) {
          has_digit = true;
        } else {
          if (_x >= 65 && _x <= 90) {
            has_digit = true;
          } else {
            if ((_rest.end - _rest.start | 0) >= 2) {
              if (_x === 95) {
                const _x$2 = _rest.str.charCodeAt(_rest.start + 1 | 0);
                has_digit = _x$2 >= 48 && _x$2 <= 57 ? true : _x$2 >= 97 && _x$2 <= 122 ? true : _x$2 >= 65 && _x$2 <= 90;
              } else {
                has_digit = false;
              }
            } else {
              has_digit = false;
            }
          }
        }
      }
    } else {
      has_digit = false;
    }
    if (has_digit) {
      let _break_value;
      _L$3: {
        let _tmp$7 = _rest;
        let _tmp$8 = 0n;
        let _tmp$9 = _allow_underscore;
        while (true) {
          const rest$2 = _tmp$7;
          const acc = _tmp$8;
          const allow_underscore = _tmp$9;
          let acc$2;
          let rest$3;
          let c;
          _L$4: {
            _L$5: {
              if ((rest$2.end - rest$2.start | 0) === 1) {
                const _x = rest$2.str.charCodeAt(rest$2.start);
                if (_x === 95) {
                  const _bind$14 = _M0FPC28internal7strconv11syntax__errGuE();
                  if (_bind$14.$tag === 1) {
                    const _ok = _bind$14;
                    _ok._0;
                  } else {
                    return _bind$14;
                  }
                } else {
                  const _c = _M0MPC16string6String16unsafe__char__at(rest$2.str, _M0MPC16string6String29offset__of__nth__char_2einner(rest$2.str, 0, rest$2.start, rest$2.end));
                  const _tmp$10 = rest$2.str;
                  const _bind$14 = _M0MPC16string6String29offset__of__nth__char_2einner(rest$2.str, 1, rest$2.start, rest$2.end);
                  let _tmp$11;
                  if (_bind$14 === undefined) {
                    _tmp$11 = rest$2.end;
                  } else {
                    const _Some = _bind$14;
                    _tmp$11 = _Some;
                  }
                  const _x$2 = new _M0TPC16string10StringView(_tmp$10, _tmp$11, rest$2.end);
                  acc$2 = acc;
                  rest$3 = _x$2;
                  c = _c;
                  break _L$5;
                }
              } else {
                if ((rest$2.end - rest$2.start | 0) >= 1) {
                  const _x = rest$2.str.charCodeAt(rest$2.start);
                  if (_x === 95) {
                    if (allow_underscore === false) {
                      const _bind$14 = _M0FPC28internal7strconv11syntax__errGuE();
                      if (_bind$14.$tag === 1) {
                        const _ok = _bind$14;
                        _ok._0;
                      } else {
                        return _bind$14;
                      }
                    } else {
                      const _x$2 = new _M0TPC16string10StringView(rest$2.str, rest$2.start + 1 | 0, rest$2.end);
                      _tmp$7 = _x$2;
                      _tmp$9 = false;
                      continue;
                    }
                  } else {
                    const _c = _M0MPC16string6String16unsafe__char__at(rest$2.str, _M0MPC16string6String29offset__of__nth__char_2einner(rest$2.str, 0, rest$2.start, rest$2.end));
                    const _tmp$10 = rest$2.str;
                    const _bind$14 = _M0MPC16string6String29offset__of__nth__char_2einner(rest$2.str, 1, rest$2.start, rest$2.end);
                    let _tmp$11;
                    if (_bind$14 === undefined) {
                      _tmp$11 = rest$2.end;
                    } else {
                      const _Some = _bind$14;
                      _tmp$11 = _Some;
                    }
                    const _x$2 = new _M0TPC16string10StringView(_tmp$10, _tmp$11, rest$2.end);
                    acc$2 = acc;
                    rest$3 = _x$2;
                    c = _c;
                    break _L$5;
                  }
                } else {
                  _break_value = acc;
                  break _L$3;
                }
              }
              break _L$4;
            }
            const c$2 = c;
            let d;
            if (c$2 >= 48 && c$2 <= 57) {
              d = c$2 - 48 | 0;
            } else {
              if (c$2 >= 97 && c$2 <= 122) {
                d = c$2 + -87 | 0;
              } else {
                if (c$2 >= 65 && c$2 <= 90) {
                  d = c$2 + -55 | 0;
                } else {
                  const _bind$14 = _M0FPC28internal7strconv11syntax__errGiE();
                  if (_bind$14.$tag === 1) {
                    const _ok = _bind$14;
                    d = _ok._0;
                  } else {
                    return _bind$14;
                  }
                }
              }
            }
            if (d < _num_base) {
              if (neg) {
                if (BigInt.asIntN(64, acc$2) >= BigInt.asIntN(64, overflow_threshold)) {
                  const next_acc = BigInt.asUintN(64, BigInt.asUintN(64, acc$2 * BigInt.asUintN(64, BigInt(_num_base))) - BigInt.asUintN(64, BigInt(d)));
                  if (BigInt.asIntN(64, next_acc) <= BigInt.asIntN(64, acc$2)) {
                    _tmp$7 = rest$3;
                    _tmp$8 = next_acc;
                    _tmp$9 = true;
                    continue;
                  } else {
                    const _bind$14 = _M0FPC28internal7strconv10range__errGuE();
                    if (_bind$14.$tag === 1) {
                      const _ok = _bind$14;
                      _ok._0;
                    } else {
                      return _bind$14;
                    }
                  }
                } else {
                  const _bind$14 = _M0FPC28internal7strconv10range__errGuE();
                  if (_bind$14.$tag === 1) {
                    const _ok = _bind$14;
                    _ok._0;
                  } else {
                    return _bind$14;
                  }
                }
              } else {
                if (BigInt.asIntN(64, acc$2) < BigInt.asIntN(64, overflow_threshold)) {
                  const next_acc = BigInt.asUintN(64, BigInt.asUintN(64, acc$2 * BigInt.asUintN(64, BigInt(_num_base))) + BigInt.asUintN(64, BigInt(d)));
                  if (BigInt.asIntN(64, next_acc) >= BigInt.asIntN(64, acc$2)) {
                    _tmp$7 = rest$3;
                    _tmp$8 = next_acc;
                    _tmp$9 = true;
                    continue;
                  } else {
                    const _bind$14 = _M0FPC28internal7strconv10range__errGuE();
                    if (_bind$14.$tag === 1) {
                      const _ok = _bind$14;
                      _ok._0;
                    } else {
                      return _bind$14;
                    }
                  }
                } else {
                  const _bind$14 = _M0FPC28internal7strconv10range__errGuE();
                  if (_bind$14.$tag === 1) {
                    const _ok = _bind$14;
                    _ok._0;
                  } else {
                    return _bind$14;
                  }
                }
              }
            } else {
              const _bind$14 = _M0FPC28internal7strconv11syntax__errGuE();
              if (_bind$14.$tag === 1) {
                const _ok = _bind$14;
                _ok._0;
              } else {
                return _bind$14;
              }
            }
          }
          continue;
        }
      }
      return new _M0DTPC16result6ResultGlRPC15error5ErrorE2Ok(_break_value);
    } else {
      return _M0FPC28internal7strconv11syntax__errGlE();
    }
  } else {
    return _M0FPC28internal7strconv11syntax__errGlE();
  }
}
function _M0FPC28internal7strconv18parse__int_2einner(str, radix) {
  const _bind$12 = _M0FPC28internal7strconv20parse__int64_2einner(str, radix);
  let n;
  if (_bind$12.$tag === 1) {
    const _ok = _bind$12;
    n = _ok._0;
  } else {
    return _bind$12;
  }
  if (BigInt.asIntN(64, n) < BigInt.asIntN(64, 18446744071562067968n) || BigInt.asIntN(64, n) > BigInt.asIntN(64, 2147483647n)) {
    const _bind$13 = _M0FPC28internal7strconv10range__errGuE();
    if (_bind$13.$tag === 1) {
      const _ok = _bind$13;
      _ok._0;
    } else {
      return _bind$13;
    }
  }
  return new _M0DTPC16result6ResultGiRPC15error5ErrorE2Ok(Number(BigInt.asIntN(32, n)) | 0);
}
function _M0FPC28internal7strconv17check__underscore(str) {
  if (_M0MPC16string10StringView20contains__code__unit(str, 95)) {
    let rest;
    if ((str.end - str.start | 0) >= 1) {
      const _x = str.str.charCodeAt(str.start);
      switch (_x) {
        case 43: {
          const _x$2 = new _M0TPC16string10StringView(str.str, str.start + 1 | 0, str.end);
          rest = _x$2;
          break;
        }
        case 45: {
          const _x$3 = new _M0TPC16string10StringView(str.str, str.start + 1 | 0, str.end);
          rest = _x$3;
          break;
        }
        default: {
          rest = str;
        }
      }
    } else {
      rest = str;
    }
    let rest$2;
    let allow_underscore;
    let hex;
    _L$2: {
      let _cursor_216 = 0;
      const _input_end_218 = rest.end - rest.start | 0;
      let _accept_state_219 = -1;
      let _match_end_220 = -1;
      let _labelled_block_result;
      _L$3: {
        if ((_cursor_216 + 1 | 0) < _input_end_218) {
          if (rest.str.charCodeAt(rest.start + _cursor_216 | 0) === 48) {
            _cursor_216 = _cursor_216 + 1 | 0;
            let _labelled_block_result$2;
            _L$4: {
              let _labelled_block_result$3;
              _L$5: {
                let _labelled_block_result$4;
                _L$6: {
                  const _next_char_222 = rest.str.charCodeAt(rest.start + _cursor_216 | 0);
                  _cursor_216 = _cursor_216 + 1 | 0;
                  if (_next_char_222 < 89) {
                    if (_next_char_222 < 79) {
                      if (_next_char_222 === 66) {
                        _labelled_block_result$2 = undefined;
                        break _L$4;
                      } else {
                        _labelled_block_result = undefined;
                        break _L$3;
                      }
                    } else {
                      if (_next_char_222 > 79) {
                        if (_next_char_222 < 88) {
                          _labelled_block_result = undefined;
                          break _L$3;
                        } else {
                          _labelled_block_result$4 = undefined;
                          break _L$6;
                        }
                      } else {
                        _labelled_block_result$3 = undefined;
                        break _L$5;
                      }
                    }
                  } else {
                    if (_next_char_222 > 97) {
                      if (_next_char_222 < 112) {
                        if (_next_char_222 < 99) {
                          _labelled_block_result$2 = undefined;
                          break _L$4;
                        } else {
                          if (_next_char_222 > 110) {
                            _labelled_block_result$3 = undefined;
                            break _L$5;
                          } else {
                            _labelled_block_result = undefined;
                            break _L$3;
                          }
                        }
                      } else {
                        if (_next_char_222 > 119) {
                          if (_next_char_222 < 121) {
                            _labelled_block_result$4 = undefined;
                            break _L$6;
                          } else {
                            _labelled_block_result = undefined;
                            break _L$3;
                          }
                        } else {
                          _labelled_block_result = undefined;
                          break _L$3;
                        }
                      }
                    } else {
                      _labelled_block_result = undefined;
                      break _L$3;
                    }
                  }
                }
                _accept_state_219 = 2;
                _match_end_220 = _cursor_216;
                _labelled_block_result = undefined;
                break _L$3;
              }
              _accept_state_219 = 1;
              _match_end_220 = _cursor_216;
              _labelled_block_result = undefined;
              break _L$3;
            }
            _accept_state_219 = 0;
            _match_end_220 = _cursor_216;
            _labelled_block_result = undefined;
            break _L$3;
          } else {
            _labelled_block_result = undefined;
            break _L$3;
          }
        } else {
          _labelled_block_result = undefined;
          break _L$3;
        }
      }
      const _bind$12 = _accept_state_219;
      switch (_bind$12) {
        case 2: {
          const rest$3 = _M0MPC16string10StringView12unsafe__view(rest, _match_end_220, _input_end_218);
          rest$2 = rest$3;
          allow_underscore = true;
          hex = true;
          break _L$2;
        }
        case 1: {
          const rest$4 = _M0MPC16string10StringView12unsafe__view(rest, _match_end_220, _input_end_218);
          rest$2 = rest$4;
          allow_underscore = true;
          hex = false;
          break _L$2;
        }
        case 0: {
          const rest$5 = _M0MPC16string10StringView12unsafe__view(rest, _match_end_220, _input_end_218);
          rest$2 = rest$5;
          allow_underscore = true;
          hex = false;
          break _L$2;
        }
        default: {
          rest$2 = rest;
          allow_underscore = false;
          hex = false;
          break _L$2;
        }
      }
    }
    let _tmp$7 = rest$2.str;
    let _tmp$8 = rest$2.start;
    let _tmp$9 = rest$2.end;
    let _tmp$10 = allow_underscore;
    let _tmp$11 = false;
    while (true) {
      const rest_str = _tmp$7;
      const rest_start = _tmp$8;
      const rest_end = _tmp$9;
      const allow_underscore$2 = _tmp$10;
      const follow_underscore = _tmp$11;
      let rest$3;
      _L$3: {
        _L$4: {
          let rest$4;
          _L$5: {
            _L$6: {
              let rest$5;
              _L$7: {
                let rest$6;
                _L$8: {
                  if ((rest_end - rest_start | 0) === 0) {
                    return true;
                  } else {
                    if ((rest_end - rest_start | 0) === 1) {
                      const _x = rest_str.charCodeAt(rest_start);
                      if (_x === 95) {
                        return false;
                      } else {
                        if (_x >= 48 && _x <= 57) {
                          const _x$2 = new _M0TPC16string10StringView(rest_str, rest_start + 1 | 0, rest_end);
                          rest$6 = _x$2;
                          break _L$8;
                        } else {
                          if (_x >= 97 && _x <= 102) {
                            const _x$2 = new _M0TPC16string10StringView(rest_str, rest_start + 1 | 0, rest_end);
                            if (hex) {
                              rest$5 = _x$2;
                              break _L$7;
                            } else {
                              if (_x === 101) {
                                if (follow_underscore === true) {
                                  break _L$6;
                                } else {
                                  rest$4 = _x$2;
                                  break _L$5;
                                }
                              } else {
                                if (follow_underscore === true) {
                                  break _L$4;
                                } else {
                                  rest$3 = _x$2;
                                  break _L$3;
                                }
                              }
                            }
                          } else {
                            if (_x >= 65 && _x <= 70) {
                              const _x$2 = new _M0TPC16string10StringView(rest_str, rest_start + 1 | 0, rest_end);
                              if (hex) {
                                rest$5 = _x$2;
                                break _L$7;
                              } else {
                                if (_x === 69) {
                                  if (follow_underscore === true) {
                                    break _L$6;
                                  } else {
                                    rest$4 = _x$2;
                                    break _L$5;
                                  }
                                } else {
                                  if (follow_underscore === true) {
                                    break _L$4;
                                  } else {
                                    rest$3 = _x$2;
                                    break _L$3;
                                  }
                                }
                              }
                            } else {
                              if (_x === 46) {
                                if (follow_underscore === true) {
                                  break _L$6;
                                } else {
                                  const _x$2 = new _M0TPC16string10StringView(rest_str, rest_start + 1 | 0, rest_end);
                                  rest$4 = _x$2;
                                  break _L$5;
                                }
                              } else {
                                if (_x === 43) {
                                  if (follow_underscore === true) {
                                    break _L$6;
                                  } else {
                                    const _x$2 = new _M0TPC16string10StringView(rest_str, rest_start + 1 | 0, rest_end);
                                    rest$4 = _x$2;
                                    break _L$5;
                                  }
                                } else {
                                  if (_x === 45) {
                                    if (follow_underscore === true) {
                                      break _L$6;
                                    } else {
                                      const _x$2 = new _M0TPC16string10StringView(rest_str, rest_start + 1 | 0, rest_end);
                                      rest$4 = _x$2;
                                      break _L$5;
                                    }
                                  } else {
                                    if (follow_underscore === true) {
                                      break _L$4;
                                    } else {
                                      const _bind$12 = _M0MPC16string6String29offset__of__nth__char_2einner(rest_str, 1, rest_start, rest_end);
                                      let _tmp$12;
                                      if (_bind$12 === undefined) {
                                        _tmp$12 = rest_end;
                                      } else {
                                        const _Some = _bind$12;
                                        _tmp$12 = _Some;
                                      }
                                      const _x$2 = new _M0TPC16string10StringView(rest_str, _tmp$12, rest_end);
                                      rest$3 = _x$2;
                                      break _L$3;
                                    }
                                  }
                                }
                              }
                            }
                          }
                        }
                      }
                    } else {
                      const _x = rest_str.charCodeAt(rest_start);
                      if (_x === 95) {
                        if (allow_underscore$2 === false) {
                          return false;
                        } else {
                          const _bind$12 = rest_start + 1 | 0;
                          _tmp$8 = _bind$12;
                          _tmp$10 = false;
                          _tmp$11 = true;
                          continue;
                        }
                      } else {
                        if (_x >= 48 && _x <= 57) {
                          const _x$2 = new _M0TPC16string10StringView(rest_str, rest_start + 1 | 0, rest_end);
                          rest$6 = _x$2;
                          break _L$8;
                        } else {
                          if (_x >= 97 && _x <= 102) {
                            const _x$2 = new _M0TPC16string10StringView(rest_str, rest_start + 1 | 0, rest_end);
                            if (hex) {
                              rest$5 = _x$2;
                              break _L$7;
                            } else {
                              if (_x === 101) {
                                if (follow_underscore === true) {
                                  break _L$6;
                                } else {
                                  rest$4 = _x$2;
                                  break _L$5;
                                }
                              } else {
                                if (follow_underscore === true) {
                                  break _L$4;
                                } else {
                                  rest$3 = _x$2;
                                  break _L$3;
                                }
                              }
                            }
                          } else {
                            if (_x >= 65 && _x <= 70) {
                              const _x$2 = new _M0TPC16string10StringView(rest_str, rest_start + 1 | 0, rest_end);
                              if (hex) {
                                rest$5 = _x$2;
                                break _L$7;
                              } else {
                                if (_x === 69) {
                                  if (follow_underscore === true) {
                                    break _L$6;
                                  } else {
                                    rest$4 = _x$2;
                                    break _L$5;
                                  }
                                } else {
                                  if (follow_underscore === true) {
                                    break _L$4;
                                  } else {
                                    rest$3 = _x$2;
                                    break _L$3;
                                  }
                                }
                              }
                            } else {
                              if (_x === 46) {
                                if (follow_underscore === true) {
                                  break _L$6;
                                } else {
                                  const _x$2 = new _M0TPC16string10StringView(rest_str, rest_start + 1 | 0, rest_end);
                                  rest$4 = _x$2;
                                  break _L$5;
                                }
                              } else {
                                if (_x === 43) {
                                  if (follow_underscore === true) {
                                    break _L$6;
                                  } else {
                                    const _x$2 = new _M0TPC16string10StringView(rest_str, rest_start + 1 | 0, rest_end);
                                    rest$4 = _x$2;
                                    break _L$5;
                                  }
                                } else {
                                  if (_x === 45) {
                                    if (follow_underscore === true) {
                                      break _L$6;
                                    } else {
                                      const _x$2 = new _M0TPC16string10StringView(rest_str, rest_start + 1 | 0, rest_end);
                                      rest$4 = _x$2;
                                      break _L$5;
                                    }
                                  } else {
                                    if (follow_underscore === true) {
                                      break _L$4;
                                    } else {
                                      const _bind$12 = _M0MPC16string6String29offset__of__nth__char_2einner(rest_str, 1, rest_start, rest_end);
                                      let _tmp$12;
                                      if (_bind$12 === undefined) {
                                        _tmp$12 = rest_end;
                                      } else {
                                        const _Some = _bind$12;
                                        _tmp$12 = _Some;
                                      }
                                      const _x$2 = new _M0TPC16string10StringView(rest_str, _tmp$12, rest_end);
                                      rest$3 = _x$2;
                                      break _L$3;
                                    }
                                  }
                                }
                              }
                            }
                          }
                        }
                      }
                    }
                  }
                }
                _tmp$7 = rest$6.str;
                _tmp$8 = rest$6.start;
                _tmp$9 = rest$6.end;
                _tmp$10 = true;
                _tmp$11 = false;
                continue;
              }
              _tmp$7 = rest$5.str;
              _tmp$8 = rest$5.start;
              _tmp$9 = rest$5.end;
              _tmp$10 = true;
              _tmp$11 = false;
              continue;
            }
            return false;
          }
          _tmp$7 = rest$4.str;
          _tmp$8 = rest$4.start;
          _tmp$9 = rest$4.end;
          _tmp$10 = false;
          _tmp$11 = false;
          continue;
        }
        return false;
      }
      _tmp$7 = rest$3.str;
      _tmp$8 = rest$3.start;
      _tmp$9 = rest$3.end;
      _tmp$10 = false;
      _tmp$11 = false;
      continue;
    }
  } else {
    return true;
  }
}
function _M0FPC28internal7strconv14eisel__umul128(a, b) {
  return new _M0TPC28internal7strconv12EiselProduct(BigInt.asUintN(64, a * b), _M0MPC16uint646UInt647mul__hi(a, b));
}
function _M0FPC28internal7strconv20try__eisel__lemire64(mantissa, exponent, negative) {
  if (BigInt.asUintN(64, mantissa) === BigInt.asUintN(64, 0n)) {
    return negative ? $i64_reinterpret_f64(9223372036854775808n) : 0;
  }
  if (BigInt.asIntN(64, exponent) < BigInt.asIntN(64, 18446744073709551268n) || BigInt.asIntN(64, exponent) > BigInt.asIntN(64, 347n)) {
    return _M0FPC16double14not__a__number;
  }
  const exponent$2 = Number(BigInt.asIntN(32, exponent)) | 0;
  const table_index = Math.imul(exponent$2 - -348 | 0, 2) | 0;
  const pow_hi = table_index >>> 0 < _M0FPC28internal7strconv27eisel__lemire__pow10__table.length ? _M0FPC28internal7strconv27eisel__lemire__pow10__table[table_index] : $oob();
  const _p$4 = table_index + 1 | 0;
  const pow_lo = _p$4 >>> 0 < _M0FPC28internal7strconv27eisel__lemire__pow10__table.length ? _M0FPC28internal7strconv27eisel__lemire__pow10__table[_p$4] : $oob();
  const pow_exp2 = 1 + (Math.imul(exponent$2, 108853) >> 15) | 0;
  const leading_zeros = $i64_clz(mantissa);
  const normalized = BigInt.asUintN(64, mantissa << BigInt(leading_zeros & 63));
  let result_exp2 = ((pow_exp2 + 63 | 0) + 1023 | 0) - leading_zeros | 0;
  const product = _M0FPC28internal7strconv14eisel__umul128(normalized, pow_hi);
  let product_hi = product.hi;
  let product_lo = product.lo;
  if (BigInt.asUintN(64, BigInt.asUintN(64, product_hi & 511n)) === BigInt.asUintN(64, 511n) && BigInt.asUintN(64, BigInt.asUintN(64, product_lo + normalized)) < BigInt.asUintN(64, normalized)) {
    const wider = _M0FPC28internal7strconv14eisel__umul128(normalized, pow_lo);
    let merged_hi = product_hi;
    const merged_lo = BigInt.asUintN(64, product_lo + wider.hi);
    if (BigInt.asUintN(64, merged_lo) < BigInt.asUintN(64, product_lo)) {
      merged_hi = BigInt.asUintN(64, merged_hi + 1n);
    }
    if (BigInt.asUintN(64, BigInt.asUintN(64, merged_hi & 511n)) === BigInt.asUintN(64, 511n) && (BigInt.asUintN(64, BigInt.asUintN(64, merged_lo + 1n)) === BigInt.asUintN(64, 0n) && BigInt.asUintN(64, BigInt.asUintN(64, wider.lo + normalized)) < BigInt.asUintN(64, normalized))) {
      return _M0FPC16double14not__a__number;
    }
    product_hi = merged_hi;
    product_lo = merged_lo;
  }
  const top_bit = Number(BigInt.asIntN(32, BigInt.asUintN(64, BigInt.asUintN(64, product_hi) >> BigInt(63 & 63)))) | 0;
  let result_mantissa = BigInt.asUintN(64, BigInt.asUintN(64, product_hi) >> BigInt(top_bit + 9 & 63));
  result_exp2 = result_exp2 - (1 - top_bit | 0) | 0;
  if (BigInt.asUintN(64, product_lo) === BigInt.asUintN(64, 0n) && (BigInt.asUintN(64, BigInt.asUintN(64, product_hi & 511n)) === BigInt.asUintN(64, 0n) && BigInt.asUintN(64, BigInt.asUintN(64, result_mantissa & 3n)) === BigInt.asUintN(64, 1n))) {
    return _M0FPC16double14not__a__number;
  }
  result_mantissa = BigInt.asUintN(64, result_mantissa + BigInt.asUintN(64, result_mantissa & 1n));
  result_mantissa = BigInt.asUintN(64, BigInt.asUintN(64, result_mantissa) >> BigInt(1 & 63));
  if (BigInt.asUintN(64, BigInt.asUintN(64, BigInt.asUintN(64, result_mantissa) >> BigInt(53 & 63))) > BigInt.asUintN(64, 0n)) {
    result_mantissa = BigInt.asUintN(64, BigInt.asUintN(64, result_mantissa) >> BigInt(1 & 63));
    result_exp2 = result_exp2 + 1 | 0;
  }
  if (result_exp2 <= 0 || result_exp2 >= 2047) {
    return _M0FPC16double14not__a__number;
  }
  const exponent_bits = BigInt.asUintN(64, BigInt.asUintN(64, BigInt(result_exp2 >>> 0)) << BigInt(52 & 63));
  let result_bits = BigInt.asUintN(64, exponent_bits | BigInt.asUintN(64, result_mantissa & 4503599627370495n));
  if (negative) {
    result_bits = BigInt.asUintN(64, result_bits | 9223372036854775808n);
  }
  return $i64_reinterpret_f64(result_bits);
}
function _M0MPC28internal7strconv7Decimal9new__priv() {
  return new _M0TPC28internal7strconv7Decimal($makebytes(800, 0), 0, 0, false, false, 0);
}
function _M0MPC28internal7strconv7Decimal4trim(self) {
  while (true) {
    let _tmp$7;
    if (self.digits_num > 0) {
      const _tmp$8 = self.digits;
      const _tmp$9 = self.digits_num - 1 | 0;
      _tmp$7 = (_tmp$9 >>> 0 < _tmp$8.length ? _tmp$8[_tmp$9] : $oob()) === 0;
    } else {
      _tmp$7 = false;
    }
    if (_tmp$7) {
      self.digits_num = self.digits_num - 1 | 0;
      continue;
    } else {
      break;
    }
  }
  if (self.digits_num === 0) {
    self.decimal_point = 0;
    return;
  } else {
    return;
  }
}
function _M0FPC28internal7strconv26parse__decimal__from__view(str) {
  const d = _M0MPC28internal7strconv7Decimal9new__priv();
  let has_dp = false;
  let has_digits = false;
  let rest;
  _L$2: {
    _L$3: {
      if ((str.end - str.start | 0) >= 1) {
        const _x = str.str.charCodeAt(str.start);
        switch (_x) {
          case 45: {
            const _x$2 = new _M0TPC16string10StringView(str.str, str.start + 1 | 0, str.end);
            d.negative = true;
            rest = _x$2;
            break;
          }
          case 43: {
            rest = new _M0TPC16string10StringView(str.str, str.start + 1 | 0, str.end);
            break;
          }
          default: {
            break _L$3;
          }
        }
      } else {
        break _L$3;
      }
      break _L$2;
    }
    rest = str;
  }
  let rest$2;
  let _tmp$7 = rest;
  while (true) {
    const rest$3 = _tmp$7;
    let rest$4;
    _L$3: {
      _L$4: {
        if ((rest$3.end - rest$3.start | 0) >= 1) {
          const _x = rest$3.str.charCodeAt(rest$3.start);
          if (_x === 95) {
            const _x$2 = new _M0TPC16string10StringView(rest$3.str, rest$3.start + 1 | 0, rest$3.end);
            _tmp$7 = _x$2;
            continue;
          } else {
            if (_x === 46) {
              const _x$2 = new _M0TPC16string10StringView(rest$3.str, rest$3.start + 1 | 0, rest$3.end);
              if (!has_dp) {
                has_dp = true;
                d.decimal_point = d.digits_num;
                _tmp$7 = _x$2;
                continue;
              } else {
                const _bind$12 = _M0FPC28internal7strconv11syntax__errGuE();
                if (_bind$12.$tag === 1) {
                  const _ok = _bind$12;
                  _ok._0;
                } else {
                  return _bind$12;
                }
              }
            } else {
              if (_x >= 48 && _x <= 57) {
                const _x$2 = new _M0TPC16string10StringView(rest$3.str, rest$3.start + 1 | 0, rest$3.end);
                has_digits = true;
                if (_x === 48 && d.digits_num === 0) {
                  d.decimal_point = d.decimal_point - 1 | 0;
                  _tmp$7 = _x$2;
                  continue;
                }
                if (d.digits_num < d.digits.length) {
                  const _tmp$8 = d.digits;
                  const _tmp$9 = d.digits_num;
                  if (_tmp$9 >>> 0 < _tmp$8.length) {
                    _tmp$8[_tmp$9] = (_x - 48 | 0) & 255;
                  } else {
                    $oob();
                  }
                  d.digits_num = d.digits_num + 1 | 0;
                } else {
                  if (!has_dp) {
                    d.overflowed = d.overflowed + 1 | 0;
                  }
                  if (_x !== 48) {
                    d.truncated = true;
                  }
                }
                _tmp$7 = _x$2;
                continue;
              } else {
                rest$4 = rest$3;
                break _L$4;
              }
            }
          }
        } else {
          rest$4 = rest$3;
          break _L$4;
        }
        break _L$3;
      }
      rest$2 = rest$4;
      break;
    }
    continue;
  }
  if (has_digits) {
    if (!has_dp) {
      d.decimal_point = d.digits_num;
    }
    let rest$3;
    let rest$4;
    _L$3: {
      _L$4: {
        if ((rest$2.end - rest$2.start | 0) >= 1) {
          const _x = rest$2.str.charCodeAt(rest$2.start);
          switch (_x) {
            case 101: {
              const _x$2 = new _M0TPC16string10StringView(rest$2.str, rest$2.start + 1 | 0, rest$2.end);
              rest$4 = _x$2;
              break _L$4;
            }
            case 69: {
              const _x$3 = new _M0TPC16string10StringView(rest$2.str, rest$2.start + 1 | 0, rest$2.end);
              rest$4 = _x$3;
              break _L$4;
            }
            default: {
              rest$3 = rest$2;
            }
          }
        } else {
          rest$3 = rest$2;
        }
        break _L$3;
      }
      let exp_sign = 1;
      let rest$5;
      if ((rest$4.end - rest$4.start | 0) >= 1) {
        const _x = rest$4.str.charCodeAt(rest$4.start);
        switch (_x) {
          case 43: {
            rest$5 = new _M0TPC16string10StringView(rest$4.str, rest$4.start + 1 | 0, rest$4.end);
            break;
          }
          case 45: {
            const _x$2 = new _M0TPC16string10StringView(rest$4.str, rest$4.start + 1 | 0, rest$4.end);
            exp_sign = -1;
            rest$5 = _x$2;
            break;
          }
          default: {
            rest$5 = rest$4;
          }
        }
      } else {
        rest$5 = rest$4;
      }
      _L$5: {
        _L$6: {
          if ((rest$5.end - rest$5.start | 0) >= 1) {
            const _x = rest$5.str.charCodeAt(rest$5.start);
            if (_x >= 48 && _x <= 57) {
              const effective_dp = d.decimal_point + d.overflowed | 0;
              const exp_limit = exp_sign > 0 ? (effective_dp < 311 ? 311 - effective_dp | 0 : 0) : effective_dp > -331 ? effective_dp + 331 | 0 : 0;
              let exp = 0;
              let rest$6;
              let _tmp$8 = rest$5;
              while (true) {
                const rest$7 = _tmp$8;
                let rest$8;
                _L$7: {
                  if ((rest$7.end - rest$7.start | 0) >= 1) {
                    const _x$2 = rest$7.str.charCodeAt(rest$7.start);
                    if (_x$2 === 95) {
                      const _x$3 = new _M0TPC16string10StringView(rest$7.str, rest$7.start + 1 | 0, rest$7.end);
                      _tmp$8 = _x$3;
                      continue;
                    } else {
                      if (_x$2 >= 48 && _x$2 <= 57) {
                        const _x$3 = new _M0TPC16string10StringView(rest$7.str, rest$7.start + 1 | 0, rest$7.end);
                        if (exp < exp_limit) {
                          exp = (Math.imul(exp, 10) | 0) + (_x$2 - 48 | 0) | 0;
                          if (exp > exp_limit) {
                            exp = exp_limit;
                          }
                        }
                        _tmp$8 = _x$3;
                        continue;
                      } else {
                        rest$8 = rest$7;
                        break _L$7;
                      }
                    }
                  } else {
                    rest$8 = rest$7;
                    break _L$7;
                  }
                }
                rest$6 = rest$8;
                break;
              }
              d.decimal_point = d.decimal_point + (Math.imul(exp_sign, exp) | 0) | 0;
              rest$3 = rest$6;
            } else {
              break _L$6;
            }
          } else {
            break _L$6;
          }
          break _L$5;
        }
        const _bind$12 = _M0FPC28internal7strconv11syntax__errGlE();
        if (_bind$12.$tag === 1) {
          const _ok = _bind$12;
          rest$3 = _ok._0;
        } else {
          return _bind$12;
        }
      }
    }
    if ((rest$3.end - rest$3.start | 0) === 0) {
      _M0MPC28internal7strconv7Decimal4trim(d);
      return new _M0DTPC16result6ResultGRPC28internal7strconv7DecimalRPC15error5ErrorE2Ok(d);
    } else {
      return _M0FPC28internal7strconv11syntax__errGlE();
    }
  } else {
    return _M0FPC28internal7strconv11syntax__errGlE();
  }
}
function _M0FPC28internal7strconv20parse__decimal__priv(str) {
  return _M0FPC28internal7strconv26parse__decimal__from__view(str);
}
function _M0FPC28internal7strconv14assemble__bits(mantissa, exponent, negative) {
  const biased_exp = exponent - _M0FPC28internal7strconv12double__info.bias | 0;
  let bits = BigInt.asUintN(64, mantissa & BigInt.asUintN(64, BigInt.asUintN(64, 1n << BigInt(_M0FPC28internal7strconv12double__info.mantissa_bits & 63)) - 1n));
  const exp_bits = BigInt.asUintN(64, BigInt(biased_exp & ((1 << _M0FPC28internal7strconv12double__info.exponent_bits) - 1 | 0)));
  bits = BigInt.asUintN(64, bits | BigInt.asUintN(64, exp_bits << BigInt(_M0FPC28internal7strconv12double__info.mantissa_bits & 63)));
  if (negative) {
    bits = BigInt.asUintN(64, bits | BigInt.asUintN(64, BigInt.asUintN(64, 1n << BigInt(_M0FPC28internal7strconv12double__info.mantissa_bits & 63)) << BigInt(_M0FPC28internal7strconv12double__info.exponent_bits & 63)));
  }
  return bits;
}
function _M0MPC28internal7strconv7Decimal17should__round__up(self, d) {
  if (d < 0 || d >= self.digits_num) {
    return false;
  }
  let _tmp$7;
  const _tmp$8 = self.digits;
  if ((d >>> 0 < _tmp$8.length ? _tmp$8[d] : $oob()) === 5) {
    _tmp$7 = (d + 1 | 0) === self.digits_num;
  } else {
    _tmp$7 = false;
  }
  if (_tmp$7) {
    if (self.truncated) {
      return true;
    }
    let _tmp$9;
    if (d > 0) {
      const _tmp$10 = self.digits;
      const _tmp$11 = d - 1 | 0;
      _tmp$9 = ((_tmp$11 >>> 0 < _tmp$10.length ? _tmp$10[_tmp$11] : $oob()) % 2 | 0) !== 0;
    } else {
      _tmp$9 = false;
    }
    return _tmp$9;
  }
  const _tmp$9 = self.digits;
  return (d >>> 0 < _tmp$9.length ? _tmp$9[d] : $oob()) >= 5;
}
function _M0MPC28internal7strconv7Decimal16rounded__integer(self) {
  if (self.decimal_point > 20) {
    return 18446744073709551615n;
  }
  let _tmp$7 = 0n;
  let _tmp$8 = 0;
  while (true) {
    const n = _tmp$7;
    const i = _tmp$8;
    if (i < self.decimal_point && i < self.digits_num) {
      const _tmp$9 = BigInt.asUintN(64, n * 10n);
      const _tmp$10 = self.digits;
      const _p$4 = i >>> 0 < _tmp$10.length ? _tmp$10[i] : $oob();
      _tmp$7 = BigInt.asUintN(64, _tmp$9 + BigInt.asUintN(64, BigInt(_p$4)));
      _tmp$8 = i + 1 | 0;
      continue;
    } else {
      let n$2;
      let _tmp$9 = n;
      let _tmp$10 = i;
      while (true) {
        const n$3 = _tmp$9;
        const i$2 = _tmp$10;
        if (i$2 < self.decimal_point) {
          _tmp$9 = BigInt.asUintN(64, n$3 * 10n);
          _tmp$10 = i$2 + 1 | 0;
          continue;
        } else {
          n$2 = n$3;
          break;
        }
      }
      return _M0MPC28internal7strconv7Decimal17should__round__up(self, self.decimal_point) ? BigInt.asUintN(64, n$2 + 1n) : n$2;
    }
  }
}
function _M0MPC28internal7strconv7Decimal11new__digits(self, s) {
  const new_digits = (s >>> 0 < _M0FPC28internal7strconv19left__shift__cheats.length ? _M0FPC28internal7strconv19left__shift__cheats[s] : $oob())._0;
  const cheat_num = (s >>> 0 < _M0FPC28internal7strconv19left__shift__cheats.length ? _M0FPC28internal7strconv19left__shift__cheats[s] : $oob())._1;
  const _bind$12 = cheat_num.length;
  let less;
  let _tmp$7 = 0;
  while (true) {
    const i = _tmp$7;
    if (i < _bind$12) {
      const code_unit = cheat_num.charCodeAt(i);
      if (i >= self.digits_num) {
        less = true;
        break;
      }
      const d = code_unit - 48 | 0;
      const _tmp$8 = self.digits;
      if ((i >>> 0 < _tmp$8.length ? _tmp$8[i] : $oob()) !== d) {
        const _tmp$9 = self.digits;
        less = (i >>> 0 < _tmp$9.length ? _tmp$9[i] : $oob()) < d;
        break;
      }
      _tmp$7 = i + 1 | 0;
      continue;
    } else {
      less = false;
      break;
    }
  }
  return less ? new_digits - 1 | 0 : new_digits;
}
function _M0MPC28internal7strconv7Decimal11left__shift(self, s) {
  const new_digits = _M0MPC28internal7strconv7Decimal11new__digits(self, s);
  let read_index = self.digits_num - 1 | 0;
  let write_index = self.digits_num + new_digits | 0;
  let acc = 0n;
  while (true) {
    if (read_index >= 0) {
      const _tmp$7 = self.digits;
      const _tmp$8 = read_index;
      const _p$4 = _tmp$8 >>> 0 < _tmp$7.length ? _tmp$7[_tmp$8] : $oob();
      const d = BigInt.asUintN(64, BigInt(_p$4));
      acc = BigInt.asUintN(64, acc + BigInt.asUintN(64, d << BigInt(s & 63)));
      const _tmp$9 = acc;
      if (10n === 0n) {
        $panic();
      }
      const quo = BigInt.asUintN(64, BigInt.asIntN(64, _tmp$9) / BigInt.asIntN(64, 10n));
      const rem = Number(BigInt.asIntN(32, BigInt.asUintN(64, acc - BigInt.asUintN(64, quo * 10n)))) | 0;
      write_index = write_index - 1 | 0;
      if (write_index < self.digits.length) {
        const _tmp$10 = self.digits;
        const _tmp$11 = write_index;
        if (_tmp$11 >>> 0 < _tmp$10.length) {
          _tmp$10[_tmp$11] = rem & 255;
        } else {
          $oob();
        }
      } else {
        if (rem !== 0) {
          self.truncated = true;
        }
      }
      acc = quo;
      read_index = read_index - 1 | 0;
      continue;
    } else {
      break;
    }
  }
  while (true) {
    if (BigInt.asIntN(64, acc) > BigInt.asIntN(64, 0n)) {
      const _tmp$7 = acc;
      if (10n === 0n) {
        $panic();
      }
      const quo = BigInt.asUintN(64, BigInt.asIntN(64, _tmp$7) / BigInt.asIntN(64, 10n));
      const rem = Number(BigInt.asIntN(32, BigInt.asUintN(64, acc - BigInt.asUintN(64, 10n * quo)))) | 0;
      write_index = write_index - 1 | 0;
      if (write_index < self.digits.length) {
        const _tmp$8 = self.digits;
        const _tmp$9 = write_index;
        if (_tmp$9 >>> 0 < _tmp$8.length) {
          _tmp$8[_tmp$9] = rem & 255;
        } else {
          $oob();
        }
      } else {
        if (rem !== 0) {
          self.truncated = true;
        }
      }
      acc = quo;
      continue;
    } else {
      break;
    }
  }
  self.digits_num = self.digits_num + new_digits | 0;
  if (self.digits_num > self.digits.length) {
    self.digits_num = self.digits.length;
  }
  self.decimal_point = self.decimal_point + new_digits | 0;
  _M0MPC28internal7strconv7Decimal4trim(self);
}
function _M0MPC28internal7strconv7Decimal12right__shift(self, s) {
  let read_index = 0;
  let write_index = 0;
  let acc = 0n;
  while (true) {
    if (BigInt.asUintN(64, BigInt.asUintN(64, BigInt.asUintN(64, acc) >> BigInt(s & 63))) === BigInt.asUintN(64, 0n)) {
      if (read_index >= self.digits_num) {
        while (true) {
          if (BigInt.asUintN(64, BigInt.asUintN(64, BigInt.asUintN(64, acc) >> BigInt(s & 63))) === BigInt.asUintN(64, 0n)) {
            acc = BigInt.asUintN(64, acc * 10n);
            read_index = read_index + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        break;
      }
      const _tmp$7 = self.digits;
      const _tmp$8 = read_index;
      const d = _tmp$8 >>> 0 < _tmp$7.length ? _tmp$7[_tmp$8] : $oob();
      acc = BigInt.asUintN(64, BigInt.asUintN(64, acc * 10n) + BigInt.asUintN(64, BigInt(d)));
      read_index = read_index + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  self.decimal_point = self.decimal_point - (read_index - 1 | 0) | 0;
  const mask = BigInt.asUintN(64, BigInt.asUintN(64, 1n << BigInt(s & 63)) - 1n);
  while (true) {
    if (read_index < self.digits_num) {
      const out$4 = BigInt.asUintN(64, BigInt.asUintN(64, acc) >> BigInt(s & 63));
      const _tmp$7 = self.digits;
      const _tmp$8 = write_index;
      if (_tmp$8 >>> 0 < _tmp$7.length) {
        _tmp$7[_tmp$8] = (Number(BigInt.asIntN(32, out$4)) | 0) & 255;
      } else {
        $oob();
      }
      write_index = write_index + 1 | 0;
      acc = BigInt.asUintN(64, acc & mask);
      const _tmp$9 = self.digits;
      const _tmp$10 = read_index;
      const d = _tmp$10 >>> 0 < _tmp$9.length ? _tmp$9[_tmp$10] : $oob();
      acc = BigInt.asUintN(64, BigInt.asUintN(64, acc * 10n) + BigInt.asUintN(64, BigInt(d)));
      read_index = read_index + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  while (true) {
    if (BigInt.asUintN(64, acc) > BigInt.asUintN(64, 0n)) {
      const out$4 = BigInt.asUintN(64, BigInt.asUintN(64, acc) >> BigInt(s & 63));
      if (write_index < self.digits.length) {
        const _tmp$7 = self.digits;
        const _tmp$8 = write_index;
        if (_tmp$8 >>> 0 < _tmp$7.length) {
          _tmp$7[_tmp$8] = (Number(BigInt.asIntN(32, out$4)) | 0) & 255;
        } else {
          $oob();
        }
        write_index = write_index + 1 | 0;
      } else {
        if (BigInt.asUintN(64, out$4) > BigInt.asUintN(64, 0n)) {
          self.truncated = true;
        }
      }
      acc = BigInt.asUintN(64, acc & mask);
      acc = BigInt.asUintN(64, acc * 10n);
      continue;
    } else {
      break;
    }
  }
  self.digits_num = write_index;
  _M0MPC28internal7strconv7Decimal4trim(self);
}
function _M0MPC28internal7strconv7Decimal11shift__priv(self, s) {
  if (self.digits_num === 0) {
    return undefined;
  }
  let s$2 = s;
  if (s$2 > 0) {
    while (true) {
      if (s$2 > 59) {
        _M0MPC28internal7strconv7Decimal11left__shift(self, 59);
        s$2 = s$2 - 59 | 0;
        continue;
      } else {
        break;
      }
    }
    _M0MPC28internal7strconv7Decimal11left__shift(self, s$2);
  }
  if (s$2 < 0) {
    while (true) {
      if (s$2 < -59) {
        _M0MPC28internal7strconv7Decimal12right__shift(self, 59);
        s$2 = s$2 + 59 | 0;
        continue;
      } else {
        break;
      }
    }
    _M0MPC28internal7strconv7Decimal12right__shift(self, -s$2 | 0);
    return;
  } else {
    return;
  }
}
function _M0MPC28internal7strconv7Decimal16to__double__priv(self) {
  let exponent = 0;
  let mantissa = 0n;
  const effective_dp = self.decimal_point + self.overflowed | 0;
  if (self.digits_num === 0 || effective_dp < -330) {
    mantissa = 0n;
    exponent = _M0FPC28internal7strconv12double__info.bias;
    const bits = _M0FPC28internal7strconv14assemble__bits(mantissa, exponent, self.negative);
    return new _M0DTPC16result6ResultGdRPC15error5ErrorE2Ok($i64_reinterpret_f64(bits));
  }
  if (self.decimal_point > 310) {
    const _bind$12 = _M0FPC28internal7strconv10range__errGuE();
    if (_bind$12.$tag === 1) {
      const _ok = _bind$12;
      _ok._0;
    } else {
      return _bind$12;
    }
  }
  self.decimal_point = self.decimal_point + self.overflowed | 0;
  while (true) {
    if (self.decimal_point > 0) {
      let n;
      if (self.decimal_point >= _M0FPC28internal7strconv6powtab.length) {
        n = 60;
      } else {
        const _p$4 = self.decimal_point;
        n = _p$4 >>> 0 < _M0FPC28internal7strconv6powtab.length ? _M0FPC28internal7strconv6powtab[_p$4] : $oob();
      }
      _M0MPC28internal7strconv7Decimal11shift__priv(self, -n | 0);
      exponent = exponent + n | 0;
      continue;
    } else {
      break;
    }
  }
  while (true) {
    let _tmp$7;
    if (self.decimal_point < 0) {
      _tmp$7 = true;
    } else {
      let _tmp$8;
      if (self.decimal_point === 0) {
        const _tmp$9 = self.digits;
        _tmp$8 = (0 >>> 0 < _tmp$9.length ? _tmp$9[0] : $oob()) < 5;
      } else {
        _tmp$8 = false;
      }
      _tmp$7 = _tmp$8;
    }
    if (_tmp$7) {
      let n;
      if ((-self.decimal_point | 0) >= _M0FPC28internal7strconv6powtab.length) {
        n = 60;
      } else {
        const _p$4 = -self.decimal_point | 0;
        n = _p$4 >>> 0 < _M0FPC28internal7strconv6powtab.length ? _M0FPC28internal7strconv6powtab[_p$4] : $oob();
      }
      _M0MPC28internal7strconv7Decimal11shift__priv(self, n);
      exponent = exponent - n | 0;
      continue;
    } else {
      break;
    }
  }
  exponent = exponent - 1 | 0;
  if (exponent < (_M0FPC28internal7strconv12double__info.bias + 1 | 0)) {
    const n = (_M0FPC28internal7strconv12double__info.bias + 1 | 0) - exponent | 0;
    _M0MPC28internal7strconv7Decimal11shift__priv(self, -n | 0);
    exponent = exponent + n | 0;
  }
  if ((exponent - _M0FPC28internal7strconv12double__info.bias | 0) >= ((1 << _M0FPC28internal7strconv12double__info.exponent_bits) - 1 | 0)) {
    const _bind$12 = _M0FPC28internal7strconv10range__errGuE();
    if (_bind$12.$tag === 1) {
      const _ok = _bind$12;
      _ok._0;
    } else {
      return _bind$12;
    }
  }
  _M0MPC28internal7strconv7Decimal11shift__priv(self, _M0FPC28internal7strconv12double__info.mantissa_bits + 1 | 0);
  mantissa = _M0MPC28internal7strconv7Decimal16rounded__integer(self);
  if (BigInt.asUintN(64, mantissa) === BigInt.asUintN(64, BigInt.asUintN(64, 2n << BigInt(_M0FPC28internal7strconv12double__info.mantissa_bits & 63)))) {
    mantissa = BigInt.asUintN(64, BigInt.asIntN(64, mantissa) >> BigInt(1 & 63));
    exponent = exponent + 1 | 0;
    if ((exponent - _M0FPC28internal7strconv12double__info.bias | 0) >= ((1 << _M0FPC28internal7strconv12double__info.exponent_bits) - 1 | 0)) {
      const _bind$12 = _M0FPC28internal7strconv10range__errGuE();
      if (_bind$12.$tag === 1) {
        const _ok = _bind$12;
        _ok._0;
      } else {
        return _bind$12;
      }
    }
  }
  if (BigInt.asUintN(64, BigInt.asUintN(64, mantissa & BigInt.asUintN(64, 1n << BigInt(_M0FPC28internal7strconv12double__info.mantissa_bits & 63)))) === BigInt.asUintN(64, 0n)) {
    exponent = _M0FPC28internal7strconv12double__info.bias;
  }
  const bits = _M0FPC28internal7strconv14assemble__bits(mantissa, exponent, self.negative);
  return new _M0DTPC16result6ResultGdRPC15error5ErrorE2Ok($i64_reinterpret_f64(bits));
}
function _M0FPC28internal7strconv17pow10__fast__path(exponent) {
  const _p$4 = exponent & 31;
  return _p$4 >>> 0 < _M0FPC28internal7strconv5table.length ? _M0FPC28internal7strconv5table[_p$4] : $oob();
}
function _M0MPC28internal7strconv6Number14is__fast__path(self) {
  return BigInt.asIntN(64, _M0FPC28internal7strconv25min__exponent__fast__path) <= BigInt.asIntN(64, self.exponent) && (BigInt.asIntN(64, self.exponent) <= BigInt.asIntN(64, _M0FPC28internal7strconv36max__exponent__disguised__fast__path) && (BigInt.asUintN(64, self.mantissa) <= BigInt.asUintN(64, _M0FPC28internal7strconv25max__mantissa__fast__path) && !self.many_digits));
}
function _M0MPC28internal7strconv6Number15try__fast__path(self) {
  if (_M0MPC28internal7strconv6Number14is__fast__path(self)) {
    let value;
    if (BigInt.asIntN(64, self.exponent) <= BigInt.asIntN(64, _M0FPC28internal7strconv25max__exponent__fast__path)) {
      const value$2 = $f64_convert_i64_u(BigInt.asUintN(64, self.mantissa));
      value = BigInt.asIntN(64, self.exponent) < BigInt.asIntN(64, 0n) ? value$2 / _M0FPC28internal7strconv17pow10__fast__path(-(Number(BigInt.asIntN(32, self.exponent)) | 0) | 0) : value$2 * _M0FPC28internal7strconv17pow10__fast__path(Number(BigInt.asIntN(32, self.exponent)) | 0);
    } else {
      const shift = BigInt.asUintN(64, self.exponent - _M0FPC28internal7strconv25max__exponent__fast__path);
      const _tmp$7 = self.mantissa;
      const _p$4 = Number(BigInt.asIntN(32, shift)) | 0;
      const _bind$12 = _M0FPC28internal7strconv12checked__mul(_tmp$7, _p$4 >>> 0 < _M0FPC28internal7strconv10int__pow10.length ? _M0FPC28internal7strconv10int__pow10[_p$4] : $oob());
      if (_bind$12 === undefined) {
        return _M0DTPC16option6OptionGdE4None__;
      } else {
        const _Some = _bind$12;
        const _mantissa = _Some;
        if (BigInt.asUintN(64, _mantissa) > BigInt.asUintN(64, _M0FPC28internal7strconv25max__mantissa__fast__path)) {
          return _M0DTPC16option6OptionGdE4None__;
        }
        value = $f64_convert_i64_u(BigInt.asUintN(64, _mantissa)) * _M0FPC28internal7strconv17pow10__fast__path(Number(BigInt.asIntN(32, _M0FPC28internal7strconv25max__exponent__fast__path)) | 0);
      }
    }
    return new _M0DTPC16option6OptionGdE4Some(self.negative ? -value : value);
  } else {
    return _M0DTPC16option6OptionGdE4None__;
  }
}
function _M0FPC28internal7strconv13parse__double(str) {
  if (!((str.end - str.start | 0) === 0)) {
    if (_M0FPC28internal7strconv17check__underscore(str)) {
      const _bind$12 = _M0FPC28internal7strconv13parse__number(str);
      let _bind$13;
      if (_bind$12.$tag === 1) {
        const _ok = _bind$12;
        _bind$13 = _ok._0;
      } else {
        return _bind$12;
      }
      if (_bind$13 === undefined) {
        return _M0FPC28internal7strconv15parse__inf__nan(str);
      } else {
        const _Some = _bind$13;
        const _num = _Some;
        const _bind$14 = _M0MPC28internal7strconv6Number15try__fast__path(_num);
        if (_bind$14.$tag === 1) {
          const _Some$2 = _bind$14;
          const _value = _Some$2._0;
          return new _M0DTPC16result6ResultGdRPC15error5ErrorE2Ok(_value);
        } else {
          const fast = _num.many_digits ? _M0FPC16double14not__a__number : _M0FPC28internal7strconv20try__eisel__lemire64(_num.mantissa, _num.exponent, _num.negative);
          if (fast !== fast) {
            const _bind$15 = _M0FPC28internal7strconv20parse__decimal__priv(str);
            let _tmp$7;
            if (_bind$15.$tag === 1) {
              const _ok = _bind$15;
              _tmp$7 = _ok._0;
            } else {
              return _bind$15;
            }
            return _M0MPC28internal7strconv7Decimal16to__double__priv(_tmp$7);
          } else {
            return new _M0DTPC16result6ResultGdRPC15error5ErrorE2Ok(fast);
          }
        }
      }
    } else {
      return _M0FPC28internal7strconv11syntax__errGdE();
    }
  } else {
    return _M0FPC28internal7strconv11syntax__errGdE();
  }
}
function _M0MPC14json4Json4JsonGdE(value) {
  return _M0IPC16double6DoublePC14json6ToJson8to__json(value);
}
function _M0IPC13int3IntPC14json6ToJson8to__json(self) {
  const _p$4 = self + 0;
  const _p$5 = undefined;
  return new _M0DTPC14json4Json6Number(_p$4, _p$5);
}
function _M0IPC16double6DoublePC14json6ToJson8to__json(self) {
  if (self !== self) {
    const _p$4 = "NaN";
    return new _M0DTPC14json4Json6String(_p$4);
  } else {
    if (self > $i64_reinterpret_f64(9218868437227405311n)) {
      const _p$4 = "Infinity";
      return new _M0DTPC14json4Json6String(_p$4);
    } else {
      if (self < $i64_reinterpret_f64(18442240474082181119n)) {
        const _p$4 = "-Infinity";
        return new _M0DTPC14json4Json6String(_p$4);
      } else {
        const _p$4 = undefined;
        return new _M0DTPC14json4Json6Number(self, _p$4);
      }
    }
  }
}
function _M0IPC15array5ArrayPC14json6ToJson8to__jsonGRPC14json4JsonE(self) {
  const _p$4 = _M0MPC15array5Array20unsafe__make__uninitGRP28Cici02216cnaddr9NameMatchE(self.len);
  const _p$5 = self.len;
  const _p$6 = self.buf;
  let _tmp$7 = 0;
  while (true) {
    const _p$7 = _tmp$7;
    if (_p$7 < _p$5) {
      const _p$8 = _p$6[_p$7];
      const _p$9 = _p$8;
      _p$4.buf[_p$7] = _p$9;
      _tmp$7 = _p$7 + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return new _M0DTPC14json4Json5Array(_p$4);
}
function _M0FPC14json21first__escape__scalar(str, escape_slash, start, end) {
  let _tmp$7 = start;
  while (true) {
    const i = _tmp$7;
    if (i < end) {
      const _p$4 = str.charCodeAt(i);
      if (_p$4 === 34 || (_p$4 === 92 || (_p$4 < 32 || escape_slash && _p$4 === 47))) {
        return i;
      }
      _tmp$7 = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return end;
}
function _M0FPC14json13first__escape(str, escape_slash) {
  return _M0FPC14json21first__escape__scalar(str, escape_slash, 0, str.length);
}
function _M0FPC14json13write__escape(buf, code) {
  switch (code) {
    case 34: {
      const _p$4 = "\\\"";
      buf.val = `${buf.val}${_p$4}`;
      return;
    }
    case 92: {
      const _p$5 = "\\\\";
      buf.val = `${buf.val}${_p$5}`;
      return;
    }
    case 47: {
      const _p$6 = "\\/";
      buf.val = `${buf.val}${_p$6}`;
      return;
    }
    case 10: {
      const _p$7 = "\\n";
      buf.val = `${buf.val}${_p$7}`;
      return;
    }
    case 13: {
      const _p$8 = "\\r";
      buf.val = `${buf.val}${_p$8}`;
      return;
    }
    case 8: {
      const _p$9 = "\\b";
      buf.val = `${buf.val}${_p$9}`;
      return;
    }
    case 9: {
      const _p$10 = "\\t";
      buf.val = `${buf.val}${_p$10}`;
      return;
    }
    case 12: {
      const _p$11 = "\\f";
      buf.val = `${buf.val}${_p$11}`;
      return;
    }
    default: {
      const _p$12 = "\\u00";
      buf.val = `${buf.val}${_p$12}`;
      _M0MPB13StringBuilder13write__objectGsE(buf, _M0MPC14byte4Byte7to__hex(code & 255));
      return;
    }
  }
}
function _M0FPC14json14write__escaped(buf, str, escape_slash) {
  const first = _M0FPC14json13first__escape(str, escape_slash);
  if (first === str.length) {
    buf.val = `${buf.val}${str}`;
    return undefined;
  }
  let run_start = 0;
  const _bind$12 = str.length;
  let _tmp$7 = first;
  while (true) {
    const i = _tmp$7;
    if (i < _bind$12) {
      const code = str.charCodeAt(i);
      if (code === 34 || (code === 92 || (code < 32 || escape_slash && code === 47))) {
        const _bind$13 = run_start;
        const _bind$14 = str.length;
        const _bind$15 = _M0MPC16string6String28unsafe__exact__start__offset(str, 0, _bind$14, _bind$13);
        const _bind$16 = _M0MPC16string6String26unsafe__exact__end__offset(str, 0, _bind$15, _bind$14, i);
        _M0IPB13StringBuilderPB6Logger11write__view(buf, new _M0TPC16string10StringView(str, _bind$15, _bind$16));
        _M0FPC14json13write__escape(buf, code);
        run_start = i + 1 | 0;
      }
      _tmp$7 = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const _bind$13 = run_start;
  const _bind$14 = str.length;
  const _bind$15 = _M0MPC16string6String28unsafe__exact__start__offset(str, 0, _bind$14, _bind$13);
  _M0IPB13StringBuilderPB6Logger11write__view(buf, new _M0TPC16string10StringView(str, _bind$15, _bind$14));
}
function _M0FPC14json13write__indent(buf, cache, level, indent) {
  while (true) {
    if (cache.len <= level) {
      if (cache.len >= 1) {
        const _bind$12 = cache.len - 1 | 0;
        const _last = cache.buf[_bind$12];
        _M0MPC15array5Array4pushGRP28Cici02216cnaddr5AliasE(cache, `${_last}${_M0MPC16string6String6repeat(" ", indent)}`);
      } else {
        _M0MPC15array5Array4pushGRP28Cici02216cnaddr5AliasE(cache, "\n");
      }
      continue;
    } else {
      break;
    }
  }
  if (level < 0 || level >= cache.len) {
    $panic();
  }
  const _p$4 = cache.buf[level];
  buf.val = `${buf.val}${_p$4}`;
}
function _M0MPC14json4Json17stringify_2einner(self, escape_slash, indent, replacer) {
  const buf = _M0MPB13StringBuilder21StringBuilder_2einner(0);
  const indent_cache = new _M0TPB5ArrayGsE([], 0);
  const stack = new _M0TPB5ArrayGRPC14json10WriteFrameE([], 0);
  let depth = 0;
  let _tmp$7 = self;
  _L$2: while (true) {
    const x = _tmp$7;
    if (x === undefined) {
      if (stack.len === 0) {
        break;
      } else {
        const _bind$12 = stack.len - 1 | 0;
        const _x = stack.buf[_bind$12];
        if (_x.$tag === 0) {
          const _Array = _x;
          const _arr = _Array._0;
          const _i = _Array._1;
          if (_i < _arr.len) {
            if (_i < 0 || _i >= _arr.len) {
              $panic();
            }
            const element = _arr.buf[_i];
            _Array._1 = _i + 1 | 0;
            if (_i > 0) {
              _M0IPB13StringBuilderPB6Logger11write__char(buf, 44);
              if (indent > 0) {
                _M0FPC14json13write__indent(buf, indent_cache, depth, indent);
              }
            }
            _tmp$7 = element;
            continue;
          } else {
            depth = depth - 1 | 0;
            _M0MPC15array5Array3popGRPC14json10WriteFrameE(stack);
            if (indent > 0) {
              _M0FPC14json13write__indent(buf, indent_cache, depth, indent);
            }
            _M0IPB13StringBuilderPB6Logger11write__char(buf, 93);
            _tmp$7 = undefined;
            continue;
          }
        } else {
          const _Object = _x;
          const _iterator = _Object._0;
          const _first = _Object._1;
          const _bind$13 = _M0MPB4Iter4nextGUsRPC14json4JsonEE(_iterator);
          if (_bind$13 === undefined) {
            depth = depth - 1 | 0;
            _M0MPC15array5Array3popGRPC14json10WriteFrameE(stack);
            if (indent > 0 && !_first) {
              _M0FPC14json13write__indent(buf, indent_cache, depth, indent);
            }
            _M0IPB13StringBuilderPB6Logger11write__char(buf, 125);
            _tmp$7 = undefined;
            continue;
          } else {
            const _Some = _bind$13;
            const _x$2 = _Some;
            const _k = _x$2._0;
            const _v = _x$2._1;
            let v2 = _v;
            if (replacer === undefined) {
            } else {
              const _Some$2 = replacer;
              const _replacer = _Some$2;
              const _func = _replacer.f;
              const _bind$14 = _func(_k, _v);
              if (_bind$14 === undefined) {
                _tmp$7 = undefined;
                continue;
              } else {
                const _Some$3 = _bind$14;
                const _v$2 = _Some$3;
                v2 = _v$2;
              }
            }
            if (!_first) {
              _M0IPB13StringBuilderPB6Logger11write__char(buf, 44);
            }
            if (indent > 0) {
              _M0FPC14json13write__indent(buf, indent_cache, depth, indent);
            }
            _M0IPB13StringBuilderPB6Logger11write__char(buf, 34);
            _M0FPC14json14write__escaped(buf, _k, escape_slash);
            const _p$4 = "\":";
            buf.val = `${buf.val}${_p$4}`;
            if (indent > 0) {
              _M0IPB13StringBuilderPB6Logger11write__char(buf, 32);
            }
            _Object._1 = false;
            _tmp$7 = v2;
            continue;
          }
        }
      }
    } else {
      const _Some = x;
      const _value = _Some;
      switch (_value.$tag) {
        case 6: {
          const _Object = _value;
          const _members = _Object._0;
          if (_members.size === 0) {
            const _p$4 = "{}";
            buf.val = `${buf.val}${_p$4}`;
          } else {
            depth = depth + 1 | 0;
            _M0IPB13StringBuilderPB6Logger11write__char(buf, 123);
            _M0MPC15array5Array4pushGRP28Cici02216cnaddr5AliasE(stack, new _M0DTPC14json10WriteFrame6Object(_M0MPB3Map4iterGsRPC14json4JsonE(_members), true));
          }
          break;
        }
        case 5: {
          const _Array = _value;
          const _arr = _Array._0;
          if (_arr.len === 0) {
            const _p$4 = "[]";
            buf.val = `${buf.val}${_p$4}`;
          } else {
            depth = depth + 1 | 0;
            _M0IPB13StringBuilderPB6Logger11write__char(buf, 91);
            if (indent > 0) {
              _M0FPC14json13write__indent(buf, indent_cache, depth, indent);
            }
            _M0MPC15array5Array4pushGRP28Cici02216cnaddr5AliasE(stack, new _M0DTPC14json10WriteFrame5Array(_arr, 0));
          }
          break;
        }
        case 4: {
          const _String = _value;
          const _s = _String._0;
          _M0IPB13StringBuilderPB6Logger11write__char(buf, 34);
          _M0FPC14json14write__escaped(buf, _s, escape_slash);
          _M0IPB13StringBuilderPB6Logger11write__char(buf, 34);
          break;
        }
        case 3: {
          const _Number = _value;
          const _n = _Number._0;
          const _repr = _Number._1;
          if (_repr === undefined) {
            if (!(_n >= _M0FPB18double__min__value && _n <= _M0FPB18double__max__value)) {
              _tmp$7 = _M0MPC14json4Json4JsonGdE(_n);
              continue _L$2;
            } else {
              _M0MPB13StringBuilder13write__objectGdE(buf, _n);
            }
          } else {
            const _Some$2 = _repr;
            const _r = _Some$2;
            buf.val = `${buf.val}${_r}`;
          }
          break;
        }
        case 1: {
          const _p$4 = "true";
          buf.val = `${buf.val}${_p$4}`;
          break;
        }
        case 2: {
          const _p$5 = "false";
          buf.val = `${buf.val}${_p$5}`;
          break;
        }
        default: {
          const _p$6 = "null";
          buf.val = `${buf.val}${_p$6}`;
        }
      }
      _tmp$7 = undefined;
      continue;
    }
  }
  return buf.val;
}
function _M0MPC15debug4Repr4ReprGRP28Cici02216cnaddr10PlaceErrorE(value) {
  return _M0IP28Cici02216cnaddr10PlaceErrorPC15debug5Debug8to__repr(value);
}
function _M0MPC15debug4Repr8children(self) {
  let value;
  _L$2: {
    _L$3: {
      switch (self.$tag) {
        case 0: {
          break _L$3;
        }
        case 1: {
          break _L$3;
        }
        case 2: {
          break _L$3;
        }
        case 3: {
          break _L$3;
        }
        case 4: {
          break _L$3;
        }
        case 5: {
          break _L$3;
        }
        case 6: {
          break _L$3;
        }
        case 15: {
          break _L$3;
        }
        case 17: {
          break _L$3;
        }
        case 7: {
          const _Tuple = self;
          const _xs = _Tuple._0;
          return _xs;
        }
        case 8: {
          const _Array = self;
          const _xs$2 = _Array._0;
          return _xs$2;
        }
        case 9: {
          const _Record = self;
          const _xs$3 = _Record._0;
          return _xs$3;
        }
        case 10: {
          const _Enum = self;
          const _xs$4 = _Enum._1;
          return _xs$4;
        }
        case 11: {
          const _Map = self;
          const _xs$5 = _Map._0;
          return _xs$5;
        }
        case 14: {
          const _Opaque = self;
          const _value = _Opaque._1;
          value = _value;
          break _L$2;
        }
        case 12: {
          const _RecordField = self;
          const _value$2 = _RecordField._1;
          value = _value$2;
          break _L$2;
        }
        case 13: {
          const _EnumLabeledArg = self;
          const _value$3 = _EnumLabeledArg._1;
          value = _value$3;
          break _L$2;
        }
        default: {
          const _MapEntry = self;
          const _key = _MapEntry._0;
          const _value$4 = _MapEntry._1;
          return new _M0TPB5ArrayGRPC15debug4ReprE([_key, _value$4], 2);
        }
      }
    }
    return new _M0TPB5ArrayGRPC15debug4ReprE([], 0);
  }
  return new _M0TPB5ArrayGRPC15debug4ReprE([value], 1);
}
function _M0MPC15debug4Repr14with__children(self, children) {
  _L$2: {
    switch (self.$tag) {
      case 0: {
        break _L$2;
      }
      case 1: {
        break _L$2;
      }
      case 2: {
        break _L$2;
      }
      case 3: {
        break _L$2;
      }
      case 4: {
        break _L$2;
      }
      case 5: {
        break _L$2;
      }
      case 6: {
        break _L$2;
      }
      case 15: {
        break _L$2;
      }
      case 17: {
        break _L$2;
      }
      case 7: {
        return new _M0DTPC15debug4Repr5Tuple(children);
      }
      case 8: {
        return new _M0DTPC15debug4Repr5Array(children);
      }
      case 9: {
        return new _M0DTPC15debug4Repr6Record(children);
      }
      case 10: {
        const _Enum = self;
        const _name = _Enum._0;
        return new _M0DTPC15debug4Repr4Enum(_name, children);
      }
      case 11: {
        return new _M0DTPC15debug4Repr3Map(children);
      }
      case 12: {
        const _RecordField = self;
        const _name$2 = _RecordField._0;
        if (children.len === 1) {
          const _value = children.buf[0];
          return new _M0DTPC15debug4Repr11RecordField(_name$2, _value);
        } else {
          return new _M0DTPC15debug4Repr11RecordField(_name$2, _M0DTPC15debug4Repr7Omitted__);
        }
      }
      case 13: {
        const _EnumLabeledArg = self;
        const _label = _EnumLabeledArg._0;
        if (children.len === 1) {
          const _value = children.buf[0];
          return new _M0DTPC15debug4Repr14EnumLabeledArg(_label, _value);
        } else {
          return new _M0DTPC15debug4Repr14EnumLabeledArg(_label, _M0DTPC15debug4Repr7Omitted__);
        }
      }
      case 16: {
        if (children.len === 2) {
          const _key = children.buf[0];
          const _value = children.buf[1];
          return new _M0DTPC15debug4Repr8MapEntry(_key, _value);
        } else {
          return new _M0DTPC15debug4Repr8MapEntry(_M0DTPC15debug4Repr7Omitted__, _M0DTPC15debug4Repr7Omitted__);
        }
      }
      default: {
        const _Opaque = self;
        const _name$3 = _Opaque._0;
        if (children.len === 1) {
          const _value = children.buf[0];
          return new _M0DTPC15debug4Repr6Opaque(_name$3, _value);
        } else {
          return new _M0DTPC15debug4Repr6Opaque(_name$3, _M0DTPC15debug4Repr7Omitted__);
        }
      }
    }
  }
  return self;
}
function _M0MPC15debug4Repr4ctor(name, args) {
  const _p$4 = _M0MPC15array5Array20unsafe__make__uninitGRP28Cici02216cnaddr9NameMatchE(args.len);
  const _p$5 = args.len;
  const _p$6 = args.buf;
  let _tmp$7 = 0;
  while (true) {
    const _p$7 = _tmp$7;
    if (_p$7 < _p$5) {
      const _p$8 = _p$6[_p$7];
      const _p$9 = _p$8._0;
      const _p$10 = _p$8._1;
      let _p$11;
      if (_p$9 === undefined) {
        _p$11 = _p$10;
      } else {
        const _p$12 = _p$9;
        const _p$13 = _p$12;
        _p$11 = new _M0DTPC15debug4Repr14EnumLabeledArg(_p$13, _p$10);
      }
      _p$4.buf[_p$7] = _p$11;
      _tmp$7 = _p$7 + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return new _M0DTPC15debug4Repr4Enum(name, _p$4);
}
function _M0MPC15debug4Repr7shallow(self) {
  return _M0MPC15debug4Repr14with__children(self, new _M0TPB5ArrayGRPC15debug4ReprE([], 0));
}
function _M0IPC15debug13ContentParensPB3Add3add(self, other) {
  return new _M0TPC15debug13ContentParens(self.size + other.size | 0, _M0IPC15array5ArrayPB3Add3addGsE(self.lines, other.lines));
}
function _M0FPC15debug14empty__content() {
  return new _M0TPC15debug7Content(0, new _M0TPB5ArrayGsE([], 0), false);
}
function _M0FPC15debug8verbatim(x) {
  return new _M0TPC15debug13ContentParens(1, new _M0TPB5ArrayGsE([x], 1));
}
function _M0FPC15debug15content__parens(size, lines) {
  return new _M0TPC15debug13ContentParens(size, lines);
}
function _M0FPC15debug12leaf_2einner(x, needs_parens) {
  return new _M0TPC15debug7Content(1, new _M0TPB5ArrayGsE([x], 1), needs_parens);
}
function _M0FPC15debug11with__lines(r, f) {
  return new _M0TPC15debug13ContentParens(r.size, f(r.lines));
}
function _M0MPC15debug7Content20with__lines__content(r, f) {
  return new _M0TPC15debug7Content(r.size, f(r.lines), r.needs_parens);
}
function _M0FPC15debug15surround__lines(start, finish, lines) {
  if (lines.len === 0) {
    return new _M0TPB5ArrayGsE([`${start}${finish}`], 1);
  } else {
    if (lines.len === 1) {
      const _item = lines.buf[0];
      const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
      _M0MPB13StringBuilder13write__objectGsE(_string_builder, start);
      _M0MPB13StringBuilder13write__objectGsE(_string_builder, _item);
      _M0MPB13StringBuilder13write__objectGsE(_string_builder, finish);
      return new _M0TPB5ArrayGsE([_string_builder.val], 1);
    } else {
      const _first = lines.buf[0];
      const _bind$12 = lines.len - 1 | 0;
      const _last = lines.buf[_bind$12];
      const _x = new _M0TPB9ArrayViewGsE(lines.buf, 1, lines.len - 1 | 0);
      const _self = new _M0TPB5ArrayGsE([], 0);
      _M0MPC15array5Array4pushGRP28Cici02216cnaddr5AliasE(_self, `${start}${_first}`);
      _M0MPC15array5Array10push__iterGRP28Cici02216cnaddr9CandidateE(_self, _M0MPC15array9ArrayView4iterGRP28Cici02216cnaddr9CandidateE(_x));
      _M0MPC15array5Array4pushGRP28Cici02216cnaddr5AliasE(_self, `${_last}${finish}`);
      return _self;
    }
  }
}
function _M0FPC15debug8surround(start, finish, r) {
  return _M0FPC15debug11with__lines(r, (lines) => _M0FPC15debug15surround__lines(start, finish, lines));
}
function _M0MPC15debug7Content8no__wrap(c) {
  return new _M0TPC15debug13ContentParens(c.size, c.lines);
}
function _M0FPC15debug6parens(r) {
  return new _M0TPC15debug7Content(r.size, r.lines, true);
}
function _M0FPC15debug10no__parens(r) {
  return new _M0TPC15debug7Content(r.size, r.lines, false);
}
function _M0FPC15debug15compact__middle(middle) {
  const _acc = new _M0TPB5ArrayGRPC16string10StringViewE([], 0);
  const _bind$12 = middle.end - middle.start | 0;
  let parts;
  let _tmp$7 = 0;
  while (true) {
    const _ = _tmp$7;
    if (_ < _bind$12) {
      const m = middle.buf[middle.start + _ | 0];
      const _bind$13 = _M0MPC16string6String4trim(m, undefined);
      if (_M0IP016_24default__implPB2Eq10not__equalGRPC16string10StringViewE(_bind$13, _M0FPC15debug15compact__middleN6recordS3600)) {
        _M0MPC15array5Array4pushGRP28Cici02216cnaddr5AliasE(_acc, _bind$13);
      }
      _tmp$7 = _ + 1 | 0;
      continue;
    } else {
      parts = _acc;
      break;
    }
  }
  const joined0 = _M0MPC15array5Array4joinGRPC16string10StringViewE(parts, _M0FPC15debug15compact__middleN6recordS3601);
  return _M0MPC16option6Option10unwrap__orGRPC16string10StringViewE(_M0MPC16string6String13strip__suffix(joined0, _M0FPC15debug15compact__middleN6recordS3602), new _M0TPC16string10StringView(joined0, 0, joined0.length));
}
function _M0FPC15debug14compact__lines(lines) {
  if (lines.len === 0) {
    return new _M0TPB5ArrayGsE([], 0);
  } else {
    if (lines.len === 1) {
      const _x = lines.buf[0];
      return new _M0TPB5ArrayGsE([_x], 1);
    } else {
      const _first = lines.buf[0];
      const _bind$12 = lines.len - 1 | 0;
      const _last = lines.buf[_bind$12];
      const _bind$13 = lines.buf;
      const _bind$14 = lines.len - 1 | 0;
      const _x = new _M0TPB9ArrayViewGsE(_bind$13, 1, _bind$14);
      if (_first === "[" && _last === "]" || _first === "{" && _last === "}") {
        const joined = _M0FPC15debug15compact__middle(_x);
        if (_first === "{") {
          const s1 = _M0MPC16option6Option10unwrap__orGRPC16string10StringViewE(_M0MPC16string10StringView13strip__prefix(joined, _M0FPC15debug14compact__linesN6recordS3612), joined);
          const inner = _M0MPC16option6Option10unwrap__orGRPC16string10StringViewE(_M0MPC16string10StringView13strip__suffix(s1, _M0FPC15debug14compact__linesN6recordS3613), s1);
          if (_M0IPC16string10StringViewPB2Eq5equal(inner, _M0FPC15debug14compact__linesN6recordS3614)) {
            return new _M0TPB5ArrayGsE(["{}"], 1);
          } else {
            const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
            const _p$4 = "{ ";
            _string_builder.val = `${_string_builder.val}${_p$4}`;
            _M0MPB13StringBuilder13write__objectGRPC16string10StringViewE(_string_builder, inner);
            const _p$5 = " }";
            _string_builder.val = `${_string_builder.val}${_p$5}`;
            return new _M0TPB5ArrayGsE([_string_builder.val], 1);
          }
        } else {
          const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
          const _p$4 = "[";
          _string_builder.val = `${_string_builder.val}${_p$4}`;
          _M0MPB13StringBuilder13write__objectGRPC16string10StringViewE(_string_builder, joined);
          const _p$5 = "]";
          _string_builder.val = `${_string_builder.val}${_p$5}`;
          return new _M0TPB5ArrayGsE([_string_builder.val], 1);
        }
      } else {
        if (_M0MPC16string6String11has__suffix(_first, _M0FPC15debug14compact__linesN6recordS3615) && _last === ")") {
          const joined = _M0FPC15debug15compact__middle(_x);
          const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
          _M0MPB13StringBuilder13write__objectGsE(_string_builder, _first);
          _M0MPB13StringBuilder13write__objectGRPC16string10StringViewE(_string_builder, joined);
          _M0MPB13StringBuilder13write__objectGsE(_string_builder, _last);
          return new _M0TPB5ArrayGsE([_string_builder.val], 1);
        } else {
          const parts = new _M0TPB5ArrayGRPC16string10StringViewE([new _M0TPC16string10StringView(_first, 0, _first.length)], 1);
          const _bind$15 = _bind$14 - 1 | 0;
          let _tmp$7 = 0;
          while (true) {
            const _ = _tmp$7;
            if (_ < _bind$15) {
              const m = _bind$13[1 + _ | 0];
              _M0MPC15array5Array4pushGRP28Cici02216cnaddr5AliasE(parts, _M0MPC16string6String4trim(m, undefined));
              _tmp$7 = _ + 1 | 0;
              continue;
            } else {
              break;
            }
          }
          _M0MPC15array5Array4pushGRP28Cici02216cnaddr5AliasE(parts, _M0MPC16string6String4trim(_last, undefined));
          return new _M0TPB5ArrayGsE([_M0MPC15array5Array4joinGRPC16string10StringViewE(parts, _M0FPC15debug14compact__linesN6recordS3616)], 1);
        }
      }
    }
  }
}
function _M0MPC15debug7Content7compact(r) {
  return _M0MPC15debug7Content20with__lines__content(r, _M0FPC15debug14compact__lines);
}
function _M0FPC15debug6indent(prefix, r) {
  return _M0FPC15debug11with__lines(r, (lines) => {
    const _p$4 = _M0MPC15array5Array20unsafe__make__uninitGRP28Cici02216cnaddr9NameMatchE(lines.len);
    const _p$5 = lines.len;
    const _p$6 = lines.buf;
    let _tmp$7 = 0;
    while (true) {
      const _p$7 = _tmp$7;
      if (_p$7 < _p$5) {
        const _p$8 = _p$6[_p$7];
        const _p$9 = `${prefix}${_p$8}`;
        _p$4.buf[_p$7] = _p$9;
        _tmp$7 = _p$7 + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    return _p$4;
  });
}
function _M0FPC15debug14indent__spaces(n, r) {
  return _M0FPC15debug6indent(_M0MPC16string6String6repeat(" ", n), r);
}
function _M0FPC15debug21push__indented__items(out$4, indent_by, contents) {
  const _bind$12 = contents.len;
  const _bind$13 = contents.buf;
  let _tmp$7 = 0;
  while (true) {
    const _ = _tmp$7;
    if (_ < _bind$12) {
      const item = _bind$13[_];
      const _p$4 = new _M0TPB5ArrayGsE([], 0);
      const _p$5 = item.len;
      const _p$6 = item.buf;
      let item_lines;
      let _tmp$8 = 0;
      while (true) {
        const _p$7 = _tmp$8;
        if (_p$7 < _p$5) {
          const _p$8 = _p$6[_p$7];
          const _p$9 = "";
          if (!(_p$8 === _p$9)) {
            _M0MPC15array5Array4pushGRP28Cici02216cnaddr5AliasE(_p$4, _p$8);
          }
          _tmp$8 = _p$7 + 1 | 0;
          continue;
        } else {
          item_lines = _p$4;
          break;
        }
      }
      if (item_lines.len === 0) {
      } else {
        if (item_lines.len === 1) {
          const _x = item_lines.buf[0];
          _M0MPC15array5Array4pushGRP28Cici02216cnaddr5AliasE(out$4, `${_M0MPC16string6String6repeat(" ", indent_by)}${_x},`);
        } else {
          const _first = item_lines.buf[0];
          const _bind$14 = item_lines.len - 1 | 0;
          const _last = item_lines.buf[_bind$14];
          const _x_buf = item_lines.buf;
          const _x_end = item_lines.len - 1 | 0;
          _M0MPC15array5Array4pushGRP28Cici02216cnaddr5AliasE(out$4, `${_M0MPC16string6String6repeat(" ", indent_by)}${_first}`);
          const _bind$15 = _x_end - 1 | 0;
          let _tmp$9 = 0;
          while (true) {
            const _$2 = _tmp$9;
            if (_$2 < _bind$15) {
              const mid = _x_buf[1 + _$2 | 0];
              _M0MPC15array5Array4pushGRP28Cici02216cnaddr5AliasE(out$4, `${_M0MPC16string6String6repeat(" ", indent_by)}${mid}`);
              _tmp$9 = _$2 + 1 | 0;
              continue;
            } else {
              break;
            }
          }
          _M0MPC15array5Array4pushGRP28Cici02216cnaddr5AliasE(out$4, `${_M0MPC16string6String6repeat(" ", indent_by)}${_last},`);
        }
      }
      _tmp$7 = _ + 1 | 0;
      continue;
    } else {
      return;
    }
  }
}
function _M0FPC15debug19bracket__seq__lines(open, close, indent_by, contents) {
  if (contents.len === 0) {
    return new _M0TPB5ArrayGsE([`${open}${close}`], 1);
  } else {
    if (contents.len === 1) {
      const _item = contents.buf[0];
      if (_item.len > 1) {
        const lines = _M0FPC15debug14indent__spaces(indent_by, new _M0TPC15debug13ContentParens(0, _item)).lines;
        if (!(lines.len === 0)) {
          const last_i = lines.len - 1 | 0;
          if (last_i < 0 || last_i >= lines.len) {
            $panic();
          }
          const _bind$12 = `${lines.buf[last_i]},`;
          if (last_i < 0 || last_i >= lines.len) {
            $panic();
          }
          lines.buf[last_i] = _bind$12;
        }
        const _self = new _M0TPB5ArrayGsE([], 0);
        _M0MPC15array5Array4pushGRP28Cici02216cnaddr5AliasE(_self, open);
        _M0MPC15array5Array10push__iterGRP28Cici02216cnaddr9CandidateE(_self, _M0MPC15array5Array4iterGRP28Cici02216cnaddr9CandidateE(lines));
        _M0MPC15array5Array4pushGRP28Cici02216cnaddr5AliasE(_self, close);
        return _self;
      } else {
        const inner = _M0FPC15debug14compact__lines(_item);
        if (inner.len === 0) {
          return new _M0TPB5ArrayGsE([`${open}${close}`], 1);
        } else {
          if (inner.len === 1) {
            const _x = inner.buf[0];
            if (open === "{" && close === "}") {
              const inner$2 = _M0MPC16string6String4trim(_x, undefined);
              if (_M0IPC16string10StringViewPB2Eq5equal(inner$2, _M0FPC15debug19bracket__seq__linesN6recordS3664)) {
                return new _M0TPB5ArrayGsE(["{}"], 1);
              } else {
                const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
                const _p$4 = "{ ";
                _string_builder.val = `${_string_builder.val}${_p$4}`;
                _M0MPB13StringBuilder13write__objectGRPC16string10StringViewE(_string_builder, inner$2);
                const _p$5 = " }";
                _string_builder.val = `${_string_builder.val}${_p$5}`;
                return new _M0TPB5ArrayGsE([_string_builder.val], 1);
              }
            } else {
              const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
              _M0MPB13StringBuilder13write__objectGsE(_string_builder, open);
              _M0MPB13StringBuilder13write__objectGsE(_string_builder, _x);
              _M0MPB13StringBuilder13write__objectGsE(_string_builder, close);
              return new _M0TPB5ArrayGsE([_string_builder.val], 1);
            }
          } else {
            const _self = new _M0TPB5ArrayGsE([], 0);
            _M0MPC15array5Array4pushGRP28Cici02216cnaddr5AliasE(_self, open);
            _M0MPC15array5Array10push__iterGRP28Cici02216cnaddr9CandidateE(_self, _M0MPC15array5Array4iterGRP28Cici02216cnaddr9CandidateE(_M0FPC15debug14indent__spaces(indent_by, new _M0TPC15debug13ContentParens(0, _item)).lines));
            _M0MPC15array5Array4pushGRP28Cici02216cnaddr5AliasE(_self, close);
            return _self;
          }
        }
      }
    } else {
      const out$4 = new _M0TPB5ArrayGsE([open], 1);
      _M0FPC15debug21push__indented__items(out$4, indent_by, contents);
      _M0MPC15array5Array4pushGRP28Cici02216cnaddr5AliasE(out$4, close);
      return out$4;
    }
  }
}
function _M0FPC15debug17comma__seq__lines(begin, end, contents) {
  if (begin === "[" && end === "]") {
    return _M0FPC15debug19bracket__seq__lines("[", "]", 2, contents);
  } else {
    if (begin === "{" && end === "}") {
      return _M0FPC15debug19bracket__seq__lines("{", "}", 2, contents);
    } else {
      if (begin === "" && end === "") {
        let lines;
        if (contents.len === 0) {
          lines = new _M0TPB5ArrayGsE([`${begin}${end}`], 1);
        } else {
          if (contents.len === 1) {
            const _item = contents.buf[0];
            lines = _M0FPC15debug15surround__lines(begin, end, _item);
          } else {
            const _first = contents.buf[0];
            const _bind$12 = contents.len - 1 | 0;
            const _last = contents.buf[_bind$12];
            const _x_buf = contents.buf;
            const _x_end = contents.len - 1 | 0;
            const space = _M0MPC16string6String6repeat(" ", begin.length);
            const middle_lines = new _M0TPB5ArrayGsE([], 0);
            const _bind$13 = _x_end - 1 | 0;
            let _tmp$7 = 0;
            while (true) {
              const _ = _tmp$7;
              if (_ < _bind$13) {
                const item = _x_buf[1 + _ | 0];
                const _bind$14 = _M0FPC15debug15surround__lines(space, ",", item);
                _M0MPC15array5Array6appendGsE(middle_lines, new _M0TPB9ArrayViewGsE(_bind$14.buf, 0, _bind$14.len));
                _tmp$7 = _ + 1 | 0;
                continue;
              } else {
                break;
              }
            }
            const _self = new _M0TPB5ArrayGsE([], 0);
            _M0MPC15array5Array10push__iterGRP28Cici02216cnaddr9CandidateE(_self, _M0MPC15array5Array4iterGRP28Cici02216cnaddr9CandidateE(_M0FPC15debug15surround__lines(begin, ",", _first)));
            _M0MPC15array5Array10push__iterGRP28Cici02216cnaddr9CandidateE(_self, _M0MPC15array5Array4iterGRP28Cici02216cnaddr9CandidateE(middle_lines));
            _M0MPC15array5Array10push__iterGRP28Cici02216cnaddr9CandidateE(_self, _M0MPC15array5Array4iterGRP28Cici02216cnaddr9CandidateE(_M0FPC15debug15surround__lines(space, end, _last)));
            lines = _self;
          }
        }
        const _p$4 = new _M0TPB5ArrayGsE([], 0);
        const _p$5 = lines.len;
        const _p$6 = lines.buf;
        let _tmp$7 = 0;
        while (true) {
          const _p$7 = _tmp$7;
          if (_p$7 < _p$5) {
            const _p$8 = _p$6[_p$7];
            const _p$9 = "";
            if (!(_p$8 === _p$9)) {
              _M0MPC15array5Array4pushGRP28Cici02216cnaddr5AliasE(_p$4, _p$8);
            }
            _tmp$7 = _p$7 + 1 | 0;
            continue;
          } else {
            return _p$4;
          }
        }
      } else {
        if (contents.len === 0) {
          return new _M0TPB5ArrayGsE([`${begin}${end}`], 1);
        } else {
          if (contents.len === 1) {
            const _item = contents.buf[0];
            const _p$4 = new _M0TPB5ArrayGsE([], 0);
            const _p$5 = _item.len;
            const _p$6 = _item.buf;
            let item_lines;
            let _tmp$7 = 0;
            while (true) {
              const _p$7 = _tmp$7;
              if (_p$7 < _p$5) {
                const _p$8 = _p$6[_p$7];
                const _p$9 = "";
                if (!(_p$8 === _p$9)) {
                  _M0MPC15array5Array4pushGRP28Cici02216cnaddr5AliasE(_p$4, _p$8);
                }
                _tmp$7 = _p$7 + 1 | 0;
                continue;
              } else {
                item_lines = _p$4;
                break;
              }
            }
            if (item_lines.len === 0) {
              return new _M0TPB5ArrayGsE([`${begin}${end}`], 1);
            } else {
              if (item_lines.len === 1) {
                const _x = item_lines.buf[0];
                const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
                _M0MPB13StringBuilder13write__objectGsE(_string_builder, begin);
                _M0MPB13StringBuilder13write__objectGsE(_string_builder, _x);
                _M0MPB13StringBuilder13write__objectGsE(_string_builder, end);
                return new _M0TPB5ArrayGsE([_string_builder.val], 1);
              } else {
                const _bind$12 = item_lines.len - 1 | 0;
                const _last_line = item_lines.buf[_bind$12];
                const _x = new _M0TPB9ArrayViewGsE(item_lines.buf, 0, item_lines.len - 1 | 0);
                const _self = new _M0TPB5ArrayGsE([], 0);
                _M0MPC15array5Array4pushGRP28Cici02216cnaddr5AliasE(_self, begin);
                const _p$7 = _M0MPC15array5Array20unsafe__make__uninitGRP28Cici02216cnaddr9NameMatchE(_x.end - _x.start | 0);
                const _p$8 = _x.end - _x.start | 0;
                let _tmp$8 = 0;
                while (true) {
                  const _p$9 = _tmp$8;
                  if (_p$9 < _p$8) {
                    const _p$10 = _x.buf[_x.start + _p$9 | 0];
                    const _p$11 = `${_M0MPC16string6String6repeat(" ", 2)}${_p$10}`;
                    _p$7.buf[_p$9] = _p$11;
                    _tmp$8 = _p$9 + 1 | 0;
                    continue;
                  } else {
                    break;
                  }
                }
                _M0MPC15array5Array10push__iterGRP28Cici02216cnaddr9CandidateE(_self, _M0MPC15array5Array4iterGRP28Cici02216cnaddr9CandidateE(_p$7));
                _M0MPC15array5Array4pushGRP28Cici02216cnaddr5AliasE(_self, `${_M0MPC16string6String6repeat(" ", 2)}${_last_line},`);
                _M0MPC15array5Array4pushGRP28Cici02216cnaddr5AliasE(_self, end);
                return _self;
              }
            }
          } else {
            const out$4 = new _M0TPB5ArrayGsE([begin], 1);
            _M0FPC15debug21push__indented__items(out$4, 2, contents);
            _M0MPC15array5Array4pushGRP28Cici02216cnaddr5AliasE(out$4, end);
            return out$4;
          }
        }
      }
    }
  }
}
function _M0FPC15debug10comma__seq(begin, end, contents) {
  const _bind$12 = contents.len;
  const _bind$13 = contents.buf;
  let _tmp$7 = 0;
  let _tmp$8 = 0;
  while (true) {
    const _ = _tmp$7;
    const size = _tmp$8;
    if (_ < _bind$12) {
      const c = _bind$13[_];
      _tmp$7 = _ + 1 | 0;
      _tmp$8 = size + c.size | 0;
      continue;
    } else {
      const _p$4 = _M0MPC15array5Array20unsafe__make__uninitGRP28Cici02216cnaddr9NameMatchE(contents.len);
      const _p$5 = contents.len;
      const _p$6 = contents.buf;
      let _tmp$9 = 0;
      while (true) {
        const _p$7 = _tmp$9;
        if (_p$7 < _p$5) {
          const _p$8 = _p$6[_p$7];
          const _p$9 = _p$8.lines;
          _p$4.buf[_p$7] = _p$9;
          _tmp$9 = _p$7 + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      return new _M0TPC15debug7Content(size, _M0FPC15debug17comma__seq__lines(begin, end, _p$4), false);
    }
  }
}
function _M0FPC15debug14print__content(r) {
  return _M0MPC15array5Array4joinGsE(r.lines, _M0FPC15debug14print__contentN6recordS3721);
}
function _M0FPC15debug14with__resizing(threshold, rendered_children) {
  if (threshold <= 0) {
    return rendered_children;
  } else {
    const compacted = _M0MPC15debug7Content7compact(rendered_children);
    const _p$4 = compacted.lines;
    let _tmp$7;
    let _p$5;
    _L$2: {
      _L$3: {
        const _p$6 = _p$4.len;
        const _p$7 = _p$4.buf;
        let _tmp$8 = 0;
        while (true) {
          const _p$8 = _tmp$8;
          if (_p$8 < _p$6) {
            const _p$9 = _p$7[_p$8];
            if (!(_p$9.length <= threshold)) {
              _p$5 = false;
              break _L$3;
            }
            _tmp$8 = _p$8 + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        _tmp$7 = true;
        break _L$2;
      }
      _tmp$7 = _p$5;
    }
    if (_tmp$7) {
      return compacted;
    } else {
      return rendered_children;
    }
  }
}
function _M0MPC15debug4Repr17info__adds__depth(info) {
  let _tmp$7;
  switch (info.$tag) {
    case 12: {
      _tmp$7 = true;
      break;
    }
    case 13: {
      _tmp$7 = true;
      break;
    }
    case 16: {
      _tmp$7 = true;
      break;
    }
    default: {
      _tmp$7 = false;
    }
  }
  return !_tmp$7;
}
function _M0MPC15debug4Repr19prune__info_2einnerN2goS3728(replacement, d, node) {
  const children = _M0MPC15debug4Repr8children(node);
  if (d <= 0) {
    if (children.len === 0) {
      return node;
    } else {
      if (!_M0MPC15debug4Repr17info__adds__depth(node)) {
        const _p$4 = _M0MPC15array5Array20unsafe__make__uninitGRP28Cici02216cnaddr9NameMatchE(children.len);
        const _p$5 = children.len;
        const _p$6 = children.buf;
        let _tmp$7 = 0;
        while (true) {
          const _p$7 = _tmp$7;
          if (_p$7 < _p$5) {
            const _p$8 = _p$6[_p$7];
            const _p$9 = _M0MPC15debug4Repr19prune__info_2einnerN2goS3728(replacement, d, _p$8);
            _p$4.buf[_p$7] = _p$9;
            _tmp$7 = _p$7 + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        return _M0MPC15debug4Repr14with__children(node, _p$4);
      } else {
        return replacement;
      }
    }
  } else {
    if (children.len === 0) {
      return node;
    } else {
      const next_depth = _M0MPC15debug4Repr17info__adds__depth(node) ? d - 1 | 0 : d;
      const _p$4 = _M0MPC15array5Array20unsafe__make__uninitGRP28Cici02216cnaddr9NameMatchE(children.len);
      const _p$5 = children.len;
      const _p$6 = children.buf;
      let _tmp$7 = 0;
      while (true) {
        const _p$7 = _tmp$7;
        if (_p$7 < _p$5) {
          const _p$8 = _p$6[_p$7];
          const _p$9 = _M0MPC15debug4Repr19prune__info_2einnerN2goS3728(replacement, next_depth, _p$8);
          _p$4.buf[_p$7] = _p$9;
          _tmp$7 = _p$7 + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      return _M0MPC15debug4Repr14with__children(node, _p$4);
    }
  }
}
function _M0MPC15debug4Repr19prune__info_2einner(self, replacement, max_depth) {
  if (max_depth === undefined) {
    return self;
  } else {
    const _Some = max_depth;
    const _depth = _Some;
    return _M0MPC15debug4Repr19prune__info_2einnerN2goS3728(replacement, 1 > _depth ? 1 : _depth, self);
  }
}
function _M0MPC15debug4Repr11prune__info(self, replacement$46$opt, max_depth) {
  let replacement;
  if (replacement$46$opt === undefined) {
    replacement = _M0DTPC15debug4Repr7Omitted__;
  } else {
    const _Some = replacement$46$opt;
    replacement = _Some;
  }
  return _M0MPC15debug4Repr19prune__info_2einner(self, replacement, max_depth);
}
function _M0FPC15debug17is__unquoted__key(key) {
  const _target_227_end = key.length;
  let _cursor_228 = 0;
  let _accept_state_231 = -1;
  let _match_end_232 = -1;
  let _labelled_block_result;
  _L$2: {
    if (_cursor_228 < _target_227_end) {
      let _labelled_block_result$2;
      _L$3: {
        const _next_char_237 = key.charCodeAt(_cursor_228);
        _cursor_228 = _cursor_228 + 1 | 0;
        if (_next_char_237 < 96) {
          if (_next_char_237 < 95) {
            _labelled_block_result = undefined;
            break _L$2;
          } else {
            _labelled_block_result$2 = undefined;
            break _L$3;
          }
        } else {
          if (_next_char_237 > 96) {
            if (_next_char_237 < 123) {
              _labelled_block_result$2 = undefined;
              break _L$3;
            } else {
              _labelled_block_result = undefined;
              break _L$2;
            }
          } else {
            _labelled_block_result = undefined;
            break _L$2;
          }
        }
      }
      while (true) {
        if (_cursor_228 < _target_227_end) {
          let _labelled_block_result$3;
          _L$4: {
            const _next_char_235 = key.charCodeAt(_cursor_228);
            _cursor_228 = _cursor_228 + 1 | 0;
            if (_next_char_235 < 91) {
              if (_next_char_235 < 58) {
                if (_next_char_235 < 48) {
                  _labelled_block_result = undefined;
                  break _L$2;
                } else {
                  _labelled_block_result$3 = undefined;
                  break _L$4;
                }
              } else {
                if (_next_char_235 > 64) {
                  _labelled_block_result$3 = undefined;
                  break _L$4;
                } else {
                  _labelled_block_result = undefined;
                  break _L$2;
                }
              }
            } else {
              if (_next_char_235 > 94) {
                if (_next_char_235 < 97) {
                  if (_next_char_235 < 96) {
                    _labelled_block_result$3 = undefined;
                    break _L$4;
                  } else {
                    _labelled_block_result = undefined;
                    break _L$2;
                  }
                } else {
                  if (_next_char_235 > 122) {
                    _labelled_block_result = undefined;
                    break _L$2;
                  } else {
                    _labelled_block_result$3 = undefined;
                    break _L$4;
                  }
                }
              } else {
                _labelled_block_result = undefined;
                break _L$2;
              }
            }
          }
          continue;
        } else {
          _accept_state_231 = 0;
          _match_end_232 = _cursor_228;
          _labelled_block_result = undefined;
          break _L$2;
        }
      }
    } else {
      _labelled_block_result = undefined;
      break _L$2;
    }
  }
  const _bind$12 = _accept_state_231;
  let _bind$13;
  if (_bind$12 === 0) {
    _bind$13 = undefined;
  } else {
    _bind$13 = -1;
  }
  return !(_bind$13 === -1);
}
function _M0FPC15debug20pretty__print__label(name) {
  return _M0FPC15debug17is__unquoted__key(name) ? name : _M0MPC16string6String14escape_2einner(name, true);
}
function _M0MPC15debug4Repr13pretty__print(self, children) {
  switch (self.$tag) {
    case 0: {
      return _M0FPC15debug10comma__seq("(", ")", new _M0TPB5ArrayGRPC15debug13ContentParensE([], 0));
    }
    case 1: {
      const _Integer = self;
      const _s = _Integer._0;
      let _tmp$7;
      if (_s.length >= 1) {
        const _x = _s.charCodeAt(0);
        if (_x === 45) {
          _tmp$7 = 1;
        } else {
          _tmp$7 = 0;
        }
      } else {
        _tmp$7 = 0;
      }
      return _M0FPC15debug10no__parens(_M0FPC15debug15content__parens(_tmp$7, new _M0TPB5ArrayGsE([_s], 1)));
    }
    case 2: {
      const _DoubleLit = self;
      const _x = _DoubleLit._0;
      const needs_parens = 1 / _x < 0;
      return _M0FPC15debug12leaf_2einner(String(_x), needs_parens);
    }
    case 3: {
      const _FloatLit = self;
      const _x$2 = _FloatLit._0;
      const needs_parens$2 = Math.fround(Math.fround(1) / _x$2) < Math.fround(0);
      return _M0FPC15debug12leaf_2einner(_M0IPC15float5FloatPB4Show10to__string(_x$2), needs_parens$2);
    }
    case 4: {
      const _BoolLit = self;
      const _x$3 = _BoolLit._0;
      return _M0FPC15debug12leaf_2einner(_x$3 ? "true" : "false", false);
    }
    case 5: {
      const _CharLit = self;
      const _x$4 = _CharLit._0;
      return _M0FPC15debug12leaf_2einner(_M0MPC14char4Char14escape_2einner(_x$4, true), false);
    }
    case 6: {
      const _StringLit = self;
      const _x$5 = _StringLit._0;
      return _M0FPC15debug10no__parens(_M0FPC15debug8verbatim(_M0MPC16string6String14escape_2einner(_x$5, true)));
    }
    case 7: {
      const _p$4 = _M0MPC15array5Array20unsafe__make__uninitGRP28Cici02216cnaddr9NameMatchE(children.len);
      const _p$5 = children.len;
      const _p$6 = children.buf;
      let _tmp$8 = 0;
      while (true) {
        const _p$7 = _tmp$8;
        if (_p$7 < _p$5) {
          const _p$8 = _p$6[_p$7];
          const _p$9 = _M0MPC15debug7Content8no__wrap(_p$8);
          _p$4.buf[_p$7] = _p$9;
          _tmp$8 = _p$7 + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      return _M0FPC15debug10comma__seq("(", ")", _p$4);
    }
    case 10: {
      const _Enum = self;
      const _name = _Enum._0;
      if (children.len === 0) {
        return _M0FPC15debug10no__parens(_M0FPC15debug8verbatim(_name));
      } else {
        if (_name === "Tuple") {
          const _p$7 = _M0MPC15array5Array20unsafe__make__uninitGRP28Cici02216cnaddr9NameMatchE(children.len);
          const _p$8 = children.len;
          const _p$9 = children.buf;
          let _tmp$9 = 0;
          while (true) {
            const _p$10 = _tmp$9;
            if (_p$10 < _p$8) {
              const _p$11 = _p$9[_p$10];
              const _p$12 = _M0MPC15debug7Content8no__wrap(_p$11);
              _p$7.buf[_p$10] = _p$12;
              _tmp$9 = _p$10 + 1 | 0;
              continue;
            } else {
              break;
            }
          }
          return _M0FPC15debug10comma__seq("(", ")", _p$7);
        } else {
          const _tmp$9 = `${_name}(`;
          const _p$7 = _M0MPC15array5Array20unsafe__make__uninitGRP28Cici02216cnaddr9NameMatchE(children.len);
          const _p$8 = children.len;
          const _p$9 = children.buf;
          let _tmp$10 = 0;
          while (true) {
            const _p$10 = _tmp$10;
            if (_p$10 < _p$8) {
              const _p$11 = _p$9[_p$10];
              const _p$12 = _M0MPC15debug7Content8no__wrap(_p$11);
              _p$7.buf[_p$10] = _p$12;
              _tmp$10 = _p$10 + 1 | 0;
              continue;
            } else {
              break;
            }
          }
          return _M0FPC15debug10comma__seq(_tmp$9, ")", _p$7);
        }
      }
    }
    case 8: {
      const _p$7 = _M0MPC15array5Array20unsafe__make__uninitGRP28Cici02216cnaddr9NameMatchE(children.len);
      const _p$8 = children.len;
      const _p$9 = children.buf;
      let _tmp$9 = 0;
      while (true) {
        const _p$10 = _tmp$9;
        if (_p$10 < _p$8) {
          const _p$11 = _p$9[_p$10];
          const _p$12 = _M0MPC15debug7Content8no__wrap(_p$11);
          _p$7.buf[_p$10] = _p$12;
          _tmp$9 = _p$10 + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      return _M0FPC15debug10comma__seq("[", "]", _p$7);
    }
    case 9: {
      const _p$10 = _M0MPC15array5Array20unsafe__make__uninitGRP28Cici02216cnaddr9NameMatchE(children.len);
      const _p$11 = children.len;
      const _p$12 = children.buf;
      let _tmp$10 = 0;
      while (true) {
        const _p$13 = _tmp$10;
        if (_p$13 < _p$11) {
          const _p$14 = _p$12[_p$13];
          const _p$15 = _M0MPC15debug7Content8no__wrap(_p$14);
          _p$10.buf[_p$13] = _p$15;
          _tmp$10 = _p$13 + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      return _M0FPC15debug10comma__seq("{", "}", _p$10);
    }
    case 14: {
      const _Opaque = self;
      const _name$2 = _Opaque._0;
      if (children.len === 0) {
        return _M0FPC15debug10no__parens(_M0FPC15debug8surround("<", ">", _M0FPC15debug8verbatim(_name$2)));
      } else {
        const _tmp$11 = _M0FPC15debug8verbatim(`${_name$2}:`);
        const _p$13 = _M0MPC15array5Array20unsafe__make__uninitGRP28Cici02216cnaddr9NameMatchE(children.len);
        const _p$14 = children.len;
        const _p$15 = children.buf;
        let _tmp$12 = 0;
        while (true) {
          const _p$16 = _tmp$12;
          if (_p$16 < _p$14) {
            const _p$17 = _p$15[_p$16];
            const _p$18 = _M0MPC15debug7Content8no__wrap(_p$17);
            _p$13.buf[_p$16] = _p$18;
            _tmp$12 = _p$16 + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        const body = _M0IPC15debug13ContentParensPB3Add3add(_tmp$11, _M0FPC15debug6indent("  ", _M0MPC15debug7Content8no__wrap(_M0FPC15debug10comma__seq("", "", _p$13))));
        return _M0FPC15debug10no__parens(_M0FPC15debug8surround("<", ">", body));
      }
    }
    case 15: {
      const _Literal = self;
      const _str = _Literal._0;
      return _M0FPC15debug10no__parens(_M0FPC15debug8verbatim(_str));
    }
    case 11: {
      const _p$13 = _M0MPC15array5Array20unsafe__make__uninitGRP28Cici02216cnaddr9NameMatchE(children.len);
      const _p$14 = children.len;
      const _p$15 = children.buf;
      let _tmp$11 = 0;
      while (true) {
        const _p$16 = _tmp$11;
        if (_p$16 < _p$14) {
          const _p$17 = _p$15[_p$16];
          const _p$18 = _M0MPC15debug7Content8no__wrap(_p$17);
          _p$13.buf[_p$16] = _p$18;
          _tmp$11 = _p$16 + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      return _M0FPC15debug10comma__seq("{", "}", _p$13);
    }
    case 16: {
      if (children.len === 2) {
        const _key = children.buf[0];
        const _val = children.buf[1];
        const k = _M0MPC15debug7Content8no__wrap(_key);
        const v = _M0MPC15debug7Content8no__wrap(_val);
        const _bind$12 = v.lines;
        if (_bind$12.len === 0) {
          return _M0FPC15debug14empty__content();
        } else {
          const _first = _bind$12.buf[0];
          const _x$6 = new _M0TPB9ArrayViewGsE(_bind$12.buf, 1, _bind$12.len);
          const head = `${_M0FPC15debug14print__content(_M0FPC15debug8surround("", ": ", k))}${_first}`;
          const _tmp$12 = (1 + k.size | 0) + v.size | 0;
          const _self = new _M0TPB5ArrayGsE([], 0);
          _M0MPC15array5Array4pushGRP28Cici02216cnaddr5AliasE(_self, head);
          _M0MPC15array5Array10push__iterGRP28Cici02216cnaddr9CandidateE(_self, _M0MPC15array9ArrayView4iterGRP28Cici02216cnaddr9CandidateE(_x$6));
          return _M0FPC15debug10no__parens(_M0FPC15debug15content__parens(_tmp$12, _self));
        }
      } else {
        return _M0FPC15debug14empty__content();
      }
    }
    case 13: {
      const _EnumLabeledArg = self;
      const _name$3 = _EnumLabeledArg._0;
      if (children.len === 1) {
        const _val = children.buf[0];
        const _bind$12 = _val.lines;
        if (_bind$12.len === 0) {
          return _M0FPC15debug14empty__content();
        } else {
          const _first = _bind$12.buf[0];
          const _x$6 = new _M0TPB9ArrayViewGsE(_bind$12.buf, 1, _bind$12.len);
          const _tmp$12 = 1 + _val.size | 0;
          const _self = new _M0TPB5ArrayGsE([], 0);
          const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
          _M0MPB13StringBuilder13write__objectGsE(_string_builder, _name$3);
          const _p$16 = "=";
          _string_builder.val = `${_string_builder.val}${_p$16}`;
          _M0MPB13StringBuilder13write__objectGsE(_string_builder, _first);
          _M0MPC15array5Array4pushGRP28Cici02216cnaddr5AliasE(_self, _string_builder.val);
          _M0MPC15array5Array10push__iterGRP28Cici02216cnaddr9CandidateE(_self, _M0MPC15array9ArrayView4iterGRP28Cici02216cnaddr9CandidateE(_x$6));
          return _M0FPC15debug10no__parens(_M0FPC15debug15content__parens(_tmp$12, _self));
        }
      } else {
        return _M0FPC15debug14empty__content();
      }
    }
    case 12: {
      const _RecordField = self;
      const _name$4 = _RecordField._0;
      if (children.len === 1) {
        const _val = children.buf[0];
        const label = _M0FPC15debug20pretty__print__label(_name$4);
        const v = _M0MPC15debug7Content8no__wrap(_val);
        const _bind$12 = v.lines;
        if (_bind$12.len === 0) {
          return _M0FPC15debug14empty__content();
        } else {
          const _first = _bind$12.buf[0];
          const _x$6 = new _M0TPB9ArrayViewGsE(_bind$12.buf, 1, _bind$12.len);
          const _tmp$12 = 1 + v.size | 0;
          const _self = new _M0TPB5ArrayGsE([], 0);
          const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
          _M0MPB13StringBuilder13write__objectGsE(_string_builder, label);
          const _p$16 = ": ";
          _string_builder.val = `${_string_builder.val}${_p$16}`;
          _M0MPB13StringBuilder13write__objectGsE(_string_builder, _first);
          _M0MPC15array5Array4pushGRP28Cici02216cnaddr5AliasE(_self, _string_builder.val);
          _M0MPC15array5Array10push__iterGRP28Cici02216cnaddr9CandidateE(_self, _M0MPC15array9ArrayView4iterGRP28Cici02216cnaddr9CandidateE(_x$6));
          return _M0FPC15debug10no__parens(_M0FPC15debug15content__parens(_tmp$12, _self));
        }
      } else {
        return _M0FPC15debug14empty__content();
      }
    }
    default: {
      return _M0FPC15debug6parens(_M0FPC15debug8verbatim("..."));
    }
  }
}
function _M0MPC15debug4Repr12render__repr(self, threshold) {
  const label = _M0MPC15debug4Repr7shallow(self);
  const _p$4 = _M0MPC15debug4Repr8children(self);
  const _p$5 = _M0MPC15array5Array20unsafe__make__uninitGRP28Cici02216cnaddr9NameMatchE(_p$4.len);
  const _p$6 = _p$4.len;
  const _p$7 = _p$4.buf;
  let _tmp$7 = 0;
  while (true) {
    const _p$8 = _tmp$7;
    if (_p$8 < _p$6) {
      const _p$9 = _p$7[_p$8];
      const _p$10 = _M0MPC15debug4Repr12render__repr(_p$9, threshold);
      _p$5.buf[_p$8] = _p$10;
      _tmp$7 = _p$8 + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const children = _p$5;
  return _M0FPC15debug14with__resizing(threshold, _M0MPC15debug4Repr13pretty__print(label, children));
}
function _M0FPC15debug14render__pruned(r, max_depth) {
  const info = _M0MPC15debug4Repr11prune__info(r, undefined, max_depth);
  return _M0FPC15debug14print__content(_M0MPC15debug7Content8no__wrap(_M0MPC15debug4Repr12render__repr(info, 70)));
}
function _M0FPC15debug6render(r, max_depth) {
  return _M0FPC15debug14render__pruned(r, _M0MPC16option6Option10unwrap__orGiE(max_depth, 16));
}
function _M0IPC15debug4ReprPB4Show6output(self, logger) {
  logger.method_table.method_0(logger.self, _M0FPC15debug6render(self, undefined));
}
function _M0IPC16string6StringPC15debug5Debug8to__repr(self) {
  return new _M0DTPC15debug4Repr9StringLit(self);
}
function _M0IP28Cici02216cnaddr5LevelPB2Eq5equal(_x_430, _x_431) {
  switch (_x_430) {
    case 0: {
      if (_x_431 === 0) {
        return true;
      } else {
        return false;
      }
    }
    case 1: {
      if (_x_431 === 1) {
        return true;
      } else {
        return false;
      }
    }
    case 2: {
      if (_x_431 === 2) {
        return true;
      } else {
        return false;
      }
    }
    default: {
      if (_x_431 === 3) {
        return true;
      } else {
        return false;
      }
    }
  }
}
function _M0IP28Cici02216cnaddr5LevelPB7Compare7compare(_x_426, _x_427) {
  switch (_x_426) {
    case 0: {
      if (_x_427 === 0) {
        return 0;
      } else {
        return -1;
      }
    }
    case 1: {
      switch (_x_427) {
        case 0: {
          return 1;
        }
        case 1: {
          return 0;
        }
        default: {
          return -1;
        }
      }
    }
    case 2: {
      switch (_x_427) {
        case 0: {
          return 1;
        }
        case 1: {
          return 1;
        }
        case 2: {
          return 0;
        }
        default: {
          return -1;
        }
      }
    }
    default: {
      switch (_x_427) {
        case 0: {
          return 1;
        }
        case 1: {
          return 1;
        }
        case 2: {
          return 1;
        }
        default: {
          return 0;
        }
      }
    }
  }
}
function _M0IP28Cici02216cnaddr5LevelPC14json6ToJson8to__json(_x_420) {
  switch (_x_420) {
    case 0: {
      const _p$4 = "Province";
      return new _M0DTPC14json4Json6String(_p$4);
    }
    case 1: {
      const _p$5 = "City";
      return new _M0DTPC14json4Json6String(_p$5);
    }
    case 2: {
      const _p$6 = "County";
      return new _M0DTPC14json4Json6String(_p$6);
    }
    default: {
      const _p$7 = "Town";
      return new _M0DTPC14json4Json6String(_p$7);
    }
  }
}
function _M0IP28Cici02216cnaddr10PlaceErrorPC15debug5Debug8to__repr(_x_399) {
  switch (_x_399.$tag) {
    case 3: {
      const _MalformedCode = _x_399;
      const _$42$arg_400 = _MalformedCode._0;
      return _M0MPC15debug4Repr4ctor("MalformedCode", new _M0TPB5ArrayGUOsRPC15debug4ReprEE([{ _0: _M0IP28Cici02216cnaddr10PlaceErrorPC15debug5Debug8to__reprN6constrS3928, _1: _M0IPC16string6StringPC15debug5Debug8to__repr(_$42$arg_400) }], 1));
    }
    case 2: {
      const _UnknownParent = _x_399;
      const _$42$arg_401 = _UnknownParent._0;
      return _M0MPC15debug4Repr4ctor("UnknownParent", new _M0TPB5ArrayGUOsRPC15debug4ReprEE([{ _0: _M0IP28Cici02216cnaddr10PlaceErrorPC15debug5Debug8to__reprN6constrS3929, _1: _M0IPC16string6StringPC15debug5Debug8to__repr(_$42$arg_401) }], 1));
    }
    default: {
      const _EmptyName = _x_399;
      const _$42$arg_402 = _EmptyName._0;
      return _M0MPC15debug4Repr4ctor("EmptyName", new _M0TPB5ArrayGUOsRPC15debug4ReprEE([{ _0: _M0IP28Cici02216cnaddr10PlaceErrorPC15debug5Debug8to__reprN6constrS3930, _1: _M0IPC16string6StringPC15debug5Debug8to__repr(_$42$arg_402) }], 1));
    }
  }
}
function _M0MP28Cici02216cnaddr8TrieNode3new() {
  const _bind$12 = [];
  return new _M0TP28Cici02216cnaddr8TrieNode(_M0MPB3Map3MapGcRP28Cici02216cnaddr8TrieNodeE(new _M0TPB9ArrayViewGUcRP28Cici02216cnaddr8TrieNodeEE(_bind$12, 0, 0), undefined), new _M0TPB5ArrayGRP28Cici02216cnaddr9NameEntryE([], 0));
}
function _M0MP28Cici02216cnaddr8TrieNode6insert(self, name, entry) {
  const _bind$12 = name.length;
  let node;
  let _tmp$7 = 0;
  let _tmp$8 = self;
  while (true) {
    const _string_index = _tmp$7;
    const node$2 = _tmp$8;
    if (_string_index < _bind$12) {
      let _decoded_next_string_index;
      let _decoded_char;
      _L$2: {
        const _bind$13 = name.charCodeAt(_string_index);
        if (_bind$13 >= 55296 && _bind$13 <= 56319 && (_string_index + 1 | 0) < _bind$12) {
          const _bind$14 = name.charCodeAt(_string_index + 1 | 0);
          if (_bind$14 >= 56320 && _bind$14 <= 57343) {
            const _tmp$9 = _string_index + 2 | 0;
            const _p$4 = (((Math.imul(_bind$13 - 55296 | 0, 1024) | 0) + _bind$14 | 0) - 56320 | 0) + 65536 | 0;
            _decoded_next_string_index = _tmp$9;
            _decoded_char = _p$4;
            break _L$2;
          } else {
            const _tmp$9 = _string_index + 1 | 0;
            const _p$4 = _bind$13;
            _decoded_next_string_index = _tmp$9;
            _decoded_char = _p$4;
            break _L$2;
          }
        } else {
          const _tmp$9 = _string_index + 1 | 0;
          const _p$4 = _bind$13;
          _decoded_next_string_index = _tmp$9;
          _decoded_char = _p$4;
          break _L$2;
        }
      }
      _tmp$7 = _decoded_next_string_index;
      _tmp$8 = _M0MPB3Map13get__or__initGcRP28Cici02216cnaddr8TrieNodeE(node$2.children, _decoded_char, _M0MP28Cici02216cnaddr8TrieNode3new);
      continue;
    } else {
      node = node$2;
      break;
    }
  }
  _M0MPC15array5Array4pushGRP28Cici02216cnaddr5AliasE(node.entries, entry);
}
function _M0FP28Cici02216cnaddr17is__generic__name(name) {
  const _p$4 = _M0MPC16string6String5split("城区|郊区|矿区|东区|西区|市区|新区", _M0FP28Cici02216cnaddr17is__generic__nameN6recordS3952);
  while (true) {
    const _p$5 = _M0MPB4Iter4nextGUsRPC14json4JsonEE(_p$4);
    if (_p$5 === undefined) {
      return false;
    } else {
      const _p$6 = _p$5;
      const _p$7 = _p$6;
      if (_M0IPC16string10StringViewPB2Eq5equal(_p$7, new _M0TPC16string10StringView(name, 0, name.length))) {
        return true;
      }
      continue;
    }
  }
}
function _M0FP28Cici02216cnaddr18is__everyday__word(name) {
  const _p$4 = _M0MPC16string6String5split("东方|合作|大理|东兴|大安|永安|新民|新乐|永康|福安|高安|高平|开平|安宁|文山|江山|灯塔|磐石|龙泉|龙井|龙口|石狮|长乐|明光|文昌|凤城|海城|兴城|南安|北安|宁安|天门|玉门|津市|界首|赤壁|沙河|三河|临江|东港|平湖|四会|庐山|韶山|峨眉山|武夷山|井冈山|五指山|三明|日照|白银|黄山|大同|安康|来宾|朝阳|白山|白城|黑河|海东|山南|清远|北海|丽水|金昌|平凉|四平|通化|保山|安顺|中山", _M0FP28Cici02216cnaddr18is__everyday__wordN6recordS3955);
  while (true) {
    const _p$5 = _M0MPB4Iter4nextGUsRPC14json4JsonEE(_p$4);
    if (_p$5 === undefined) {
      return false;
    } else {
      const _p$6 = _p$5;
      const _p$7 = _p$6;
      if (_M0IPC16string10StringViewPB2Eq5equal(_p$7, name)) {
        return true;
      }
      continue;
    }
  }
}
function _M0FP28Cici02216cnaddr18short__form__trust(bare) {
  return _M0FP28Cici02216cnaddr18is__everyday__word(bare) ? 3 : 1;
}
function _M0FP28Cici02216cnaddr20strip__ethnic__names(name) {
  let _tmp$7 = name;
  while (true) {
    const rest = _tmp$7;
    const _bind$12 = _M0MPB4Iter4nextGUsRPC14json4JsonEE(_M0MPB4Iter11filter__mapGRPC16string10StringViewRP28Cici02216cnaddr6RegionE(_M0MPC15array5Array4iterGRP28Cici02216cnaddr9CandidateE(_M0FP28Cici02216cnaddr13ethnic__names), (e) => _M0MPC16string10StringView13strip__suffix(rest, new _M0TPC16string10StringView(e, 0, e.length))));
    if (_bind$12 === undefined) {
      return rest;
    } else {
      const _Some = _bind$12;
      const _shorter = _Some;
      _tmp$7 = _shorter;
      continue;
    }
  }
}
function _M0MP28Cici02216cnaddr5Alias3new(text, trust) {
  return new _M0TP28Cici02216cnaddr5Alias(_M0MPC16string10StringView9to__owned(text), trust);
}
function _M0FP28Cici02216cnaddr11aliases__of(region) {
  const name = region.name;
  if (_M0FP28Cici02216cnaddr17is__generic__name(name)) {
    return new _M0TPB5ArrayGRP28Cici02216cnaddr5AliasE([_M0MP28Cici02216cnaddr5Alias3new(new _M0TPC16string10StringView(name, 0, name.length), 4)], 1);
  }
  const _bind$12 = region.level;
  if (_bind$12 === 2) {
    if (name.length === 2) {
      return new _M0TPB5ArrayGRP28Cici02216cnaddr5AliasE([_M0MP28Cici02216cnaddr5Alias3new(new _M0TPC16string10StringView(name, 0, name.length), 2)], 1);
    }
  }
  const out$4 = new _M0TPB5ArrayGRP28Cici02216cnaddr5AliasE([_M0MP28Cici02216cnaddr5Alias3new(new _M0TPC16string10StringView(name, 0, name.length), 0)], 1);
  const _bind$13 = region.level;
  switch (_bind$13) {
    case 0: {
      const _bind$14 = _M0MPB3Map3getGssE(_M0FP28Cici02216cnaddr26special__province__aliases, name);
      let bare;
      if (_bind$14 === undefined) {
        bare = _M0MPC16option6Option3mapGRPC16string10StringViewsE(_M0MPB4Iter4nextGUsRPC14json4JsonEE(_M0MPB4Iter11filter__mapGRPC16string10StringViewRP28Cici02216cnaddr6RegionE(_M0MPC15array5Array4iterGRP28Cici02216cnaddr9CandidateE(new _M0TPB5ArrayGsE(["特别行政区", "自治区", "省", "市"], 4)), (suffix) => _M0MPC16string6String13strip__suffix(name, new _M0TPC16string10StringView(suffix, 0, suffix.length)))), (rest) => _M0MPC16string10StringView9to__owned(rest));
      } else {
        const _Some = _bind$14;
        const _bare = _Some;
        bare = _bare;
      }
      if (bare === undefined) {
      } else {
        const _Some = bare;
        const _bare = _Some;
        _M0MPC15array5Array4pushGRP28Cici02216cnaddr5AliasE(out$4, _M0MP28Cici02216cnaddr5Alias3new(new _M0TPC16string10StringView(_bare, 0, _bare.length), 1));
        if (_M0MPC16string6String11has__suffix(name, _M0FP28Cici02216cnaddr11aliases__ofN6recordS3968)) {
          const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
          _M0MPB13StringBuilder13write__objectGsE(_string_builder, _bare);
          const _p$4 = "省";
          _string_builder.val = `${_string_builder.val}${_p$4}`;
          const _bind$15 = _string_builder.val;
          _M0MPC15array5Array4pushGRP28Cici02216cnaddr5AliasE(out$4, _M0MP28Cici02216cnaddr5Alias3new(new _M0TPC16string10StringView(_bind$15, 0, _bind$15.length), 0));
        }
      }
      break;
    }
    case 1: {
      const _bind$15 = _M0MPC16string6String13strip__suffix(name, _M0FP28Cici02216cnaddr11aliases__ofN6recordS3969);
      if (_bind$15 === undefined) {
        const _bind$16 = _M0MPC16string6String13strip__suffix(name, _M0FP28Cici02216cnaddr11aliases__ofN6recordS3970);
        if (_bind$16 === undefined) {
          const _bind$17 = _M0MPC16string6String13strip__suffix(name, _M0FP28Cici02216cnaddr11aliases__ofN6recordS3971);
          if (_bind$17 === undefined) {
            const _bind$18 = _M0MPC16string6String13strip__suffix(name, _M0FP28Cici02216cnaddr11aliases__ofN6recordS3972);
            if (_bind$18 === undefined) {
            } else {
              const _Some = _bind$18;
              const _bare = _Some;
              _M0MPC15array5Array4pushGRP28Cici02216cnaddr5AliasE(out$4, _M0MP28Cici02216cnaddr5Alias3new(_bare, 3));
            }
          } else {
            const _Some = _bind$17;
            const _bare = _Some;
            _M0MPC15array5Array4pushGRP28Cici02216cnaddr5AliasE(out$4, _M0MP28Cici02216cnaddr5Alias3new(_bare, 3));
          }
        } else {
          const _Some = _bind$16;
          const _bare = _Some;
          _M0MPC15array5Array4pushGRP28Cici02216cnaddr5AliasE(out$4, _M0MP28Cici02216cnaddr5Alias3new(_bare, _M0FP28Cici02216cnaddr18short__form__trust(_bare)));
        }
      } else {
        const _Some = _bind$15;
        const _rest = _Some;
        const base = _M0FP28Cici02216cnaddr20strip__ethnic__names(_rest);
        if ((base.end - base.start | 0) >= 2) {
          const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
          _M0MPB13StringBuilder13write__objectGRPC16string10StringViewE(_string_builder, base);
          const _p$4 = "州";
          _string_builder.val = `${_string_builder.val}${_p$4}`;
          const _bind$16 = _string_builder.val;
          _M0MPC15array5Array4pushGRP28Cici02216cnaddr5AliasE(out$4, _M0MP28Cici02216cnaddr5Alias3new(new _M0TPC16string10StringView(_bind$16, 0, _bind$16.length), 0));
          _M0MPC15array5Array4pushGRP28Cici02216cnaddr5AliasE(out$4, _M0MP28Cici02216cnaddr5Alias3new(base, 3));
        }
      }
      break;
    }
    case 2: {
      const _bind$16 = _M0MPC16string6String13strip__suffix(name, _M0FP28Cici02216cnaddr11aliases__ofN6recordS3973);
      if (_bind$16 === undefined) {
        const _bind$17 = _M0MPC16string6String13strip__suffix(name, _M0FP28Cici02216cnaddr11aliases__ofN6recordS3974);
        if (_bind$17 === undefined) {
          const _bind$18 = _M0MPC16string6String13strip__suffix(name, _M0FP28Cici02216cnaddr11aliases__ofN6recordS3975);
          if (_bind$18 === undefined) {
          } else {
            const _Some = _bind$18;
            const _bare = _Some;
            if ((_bare.end - _bare.start | 0) >= 2) {
              _M0MPC15array5Array4pushGRP28Cici02216cnaddr5AliasE(out$4, _M0MP28Cici02216cnaddr5Alias3new(_bare, _M0FP28Cici02216cnaddr18short__form__trust(_bare)));
            }
          }
        } else {
          const _Some = _bind$17;
          const _rest = _Some;
          const base = _M0FP28Cici02216cnaddr20strip__ethnic__names(_rest);
          if ((base.end - base.start | 0) >= 2) {
            const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
            _M0MPB13StringBuilder13write__objectGRPC16string10StringViewE(_string_builder, base);
            const _p$4 = "旗";
            _string_builder.val = `${_string_builder.val}${_p$4}`;
            const _bind$18 = _string_builder.val;
            _M0MPC15array5Array4pushGRP28Cici02216cnaddr5AliasE(out$4, _M0MP28Cici02216cnaddr5Alias3new(new _M0TPC16string10StringView(_bind$18, 0, _bind$18.length), 0));
          }
        }
      } else {
        const _Some = _bind$16;
        const _rest = _Some;
        const base = _M0FP28Cici02216cnaddr20strip__ethnic__names(_rest);
        if ((base.end - base.start | 0) >= 2) {
          const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
          _M0MPB13StringBuilder13write__objectGRPC16string10StringViewE(_string_builder, base);
          const _p$4 = "县";
          _string_builder.val = `${_string_builder.val}${_p$4}`;
          const _bind$17 = _string_builder.val;
          _M0MPC15array5Array4pushGRP28Cici02216cnaddr5AliasE(out$4, _M0MP28Cici02216cnaddr5Alias3new(new _M0TPC16string10StringView(_bind$17, 0, _bind$17.length), 0));
          _M0MPC15array5Array4pushGRP28Cici02216cnaddr5AliasE(out$4, _M0MP28Cici02216cnaddr5Alias3new(base, 3));
        }
      }
      break;
    }
  }
  return out$4;
}
function _M0FP28Cici02216cnaddr17level__of__adcode(adcode) {
  return (adcode.end - adcode.start | 0) > 6 ? 3 : _M0MPC16string10StringView11has__suffix(adcode, _M0FP28Cici02216cnaddr17level__of__adcodeN6recordS4021) ? 0 : _M0MPC16string10StringView11has__suffix(adcode, _M0FP28Cici02216cnaddr17level__of__adcodeN6recordS4022) ? 1 : 2;
}
function _M0FP28Cici02216cnaddr19aliases__of__former(former) {
  const name = former.name;
  if (_M0FP28Cici02216cnaddr17is__generic__name(name)) {
    return new _M0TPB5ArrayGRP28Cici02216cnaddr5AliasE([_M0MP28Cici02216cnaddr5Alias3new(new _M0TPC16string10StringView(name, 0, name.length), 4)], 1);
  }
  const _bind$12 = former.adcode;
  const level = _M0FP28Cici02216cnaddr17level__of__adcode(new _M0TPC16string10StringView(_bind$12, 0, _bind$12.length));
  if (level === 2) {
    if (name.length === 2) {
      return new _M0TPB5ArrayGRP28Cici02216cnaddr5AliasE([_M0MP28Cici02216cnaddr5Alias3new(new _M0TPC16string10StringView(name, 0, name.length), 2)], 1);
    }
  }
  const out$4 = new _M0TPB5ArrayGRP28Cici02216cnaddr5AliasE([_M0MP28Cici02216cnaddr5Alias3new(new _M0TPC16string10StringView(name, 0, name.length), 0)], 1);
  if (level === 1) {
    const _bind$13 = _M0MPC16string6String13strip__suffix(name, _M0FP28Cici02216cnaddr19aliases__of__formerN6recordS4024);
    if (_bind$13 === undefined) {
    } else {
      const _Some = _bind$13;
      const _bare = _Some;
      if ((_bare.end - _bare.start | 0) >= 2) {
        _M0MPC15array5Array4pushGRP28Cici02216cnaddr5AliasE(out$4, _M0MP28Cici02216cnaddr5Alias3new(_bare, _M0FP28Cici02216cnaddr18short__form__trust(_bare)));
      }
    }
  }
  return out$4;
}
function _M0FP28Cici02216cnaddr17parse__coordinate(text) {
  if ((text.end - text.start | 0) === 0) {
    return _M0DTPC16option6OptionGdE4None__;
  }
  let _try_err$2;
  _L$2: {
    const _bind$12 = _M0FPC28internal7strconv13parse__double(text);
    let _tmp$7;
    if (_bind$12.$tag === 1) {
      const _ok = _bind$12;
      _tmp$7 = _ok._0;
    } else {
      const _err = _bind$12;
      _try_err$2 = _err._0;
      break _L$2;
    }
    return new _M0DTPC16option6OptionGdE4Some(_tmp$7);
  }
  return _M0DTPC16option6OptionGdE4None__;
}
function _M0FP28Cici02216cnaddr15build__registry(table) {
  const regions = new _M0TPB5ArrayGRP28Cici02216cnaddr6RegionE([], 0);
  const _bind$12 = [];
  const index = _M0MPB3Map3MapGsiE(new _M0TPB9ArrayViewGUsiEE(_bind$12, 0, 0), undefined);
  const _it$4 = _M0MPC16string6String5split(table, _M0FP28Cici02216cnaddr15build__registryN6recordS4036);
  while (true) {
    const _bind$13 = _M0MPB4Iter4nextGUsRPC14json4JsonEE(_it$4);
    if (_bind$13 === undefined) {
      break;
    } else {
      const _Some = _bind$13;
      const _line = _Some;
      const _bind$14 = _M0MPC15array5Array10from__iterGRPC16string10StringViewE(_M0MPC16string10StringView5split(_line, _M0FP28Cici02216cnaddr15build__registryN6recordS4037));
      if (_bind$14.len === 4) {
        const _adcode = _bind$14.buf[0];
        const _name = _bind$14.buf[1];
        const _lng = _bind$14.buf[2];
        const _lat = _bind$14.buf[3];
        const adcode = _M0MPC16string10StringView9to__owned(_adcode);
        _M0MPB3Map3setGsiE(index, adcode, regions.len);
        _M0MPC15array5Array4pushGRP28Cici02216cnaddr5AliasE(regions, new _M0TP28Cici02216cnaddr6Region(adcode, _M0MPC16string10StringView9to__owned(_name), _M0FP28Cici02216cnaddr17level__of__adcode(new _M0TPC16string10StringView(adcode, 0, adcode.length)), _M0FP28Cici02216cnaddr17parse__coordinate(_lng), _M0FP28Cici02216cnaddr17parse__coordinate(_lat)));
      } else {
        continue;
      }
      continue;
    }
  }
  return new _M0TP28Cici02216cnaddr8Registry(regions, index);
}
function _M0FP28Cici02216cnaddr17normalize__adcode(code) {
  const _p$4 = _M0MPC16string10StringView4iter(code);
  let _tmp$7;
  while (true) {
    const _p$5 = _M0MPB4Iter4nextGcE(_p$4);
    if (_p$5 === -1) {
      _tmp$7 = true;
      break;
    } else {
      const _p$6 = _p$5;
      const _p$7 = _p$6;
      if (_p$7 >= 48 && _p$7 <= 57) {
      } else {
        _tmp$7 = false;
        break;
      }
      continue;
    }
  }
  if (!_tmp$7) {
    return undefined;
  }
  const _bind$12 = code.end - code.start | 0;
  switch (_bind$12) {
    case 2: {
      const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
      _M0MPB13StringBuilder13write__objectGRPC16string10StringViewE(_string_builder, code);
      const _p$5 = "0000";
      _string_builder.val = `${_string_builder.val}${_p$5}`;
      return _string_builder.val;
    }
    case 4: {
      const _string_builder$2 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
      _M0MPB13StringBuilder13write__objectGRPC16string10StringViewE(_string_builder$2, code);
      const _p$6 = "00";
      _string_builder$2.val = `${_string_builder$2.val}${_p$6}`;
      return _string_builder$2.val;
    }
    case 6: {
      return _M0MPC16string10StringView9to__owned(code);
    }
    case 12: {
      if (_M0MPC16string10StringView11has__suffix(code, _M0FP28Cici02216cnaddr17normalize__adcodeN6recordS4053)) {
        const _bind$13 = code.str;
        const _bind$14 = code.start;
        const _bind$15 = code.end;
        const _bind$16 = _M0MPC16string6String28unsafe__clamp__start__offset(_bind$13, _bind$14, _bind$15, 0);
        const _bind$17 = _M0MPC16string6String26unsafe__clamp__end__offset(_bind$13, _bind$14, _bind$16, _bind$15, 6);
        return _M0MPC16string10StringView9to__owned(new _M0TPC16string10StringView(_bind$13, _bind$16, _bind$17));
      } else {
        return undefined;
      }
    }
    default: {
      return undefined;
    }
  }
}
function _M0FP28Cici02216cnaddr6lookup(adcode) {
  const _bind$12 = _M0FP28Cici02216cnaddr17normalize__adcode(adcode);
  if (_bind$12 === undefined) {
    return undefined;
  } else {
    const _Some = _bind$12;
    const _code = _Some;
    return _M0MPC16option6Option3mapGiRP28Cici02216cnaddr6RegionE(_M0MPB3Map3getGsiE(_M0FP28Cici02216cnaddr8registry.index, _code), (i) => {
      const _bind$13 = _M0FP28Cici02216cnaddr8registry.regions;
      if (i < 0 || i >= _bind$13.len) {
        $panic();
      }
      return _bind$13.buf[i];
    });
  }
}
function _M0MP28Cici02216cnaddr6Region6parent(self) {
  const _bind$12 = self.level;
  switch (_bind$12) {
    case 0: {
      return undefined;
    }
    case 1: {
      const _bind$13 = self.adcode;
      const _bind$14 = _bind$13.length;
      const _bind$15 = _M0MPC16string6String28unsafe__clamp__start__offset(_bind$13, 0, _bind$14, 0);
      const _bind$16 = _M0MPC16string6String26unsafe__clamp__end__offset(_bind$13, 0, _bind$15, _bind$14, 2);
      return _M0FP28Cici02216cnaddr6lookup(new _M0TPC16string10StringView(_bind$13, _bind$15, _bind$16));
    }
    case 2: {
      const _bind$17 = self.adcode;
      const _bind$18 = _bind$17.length;
      const _bind$19 = _M0MPC16string6String28unsafe__clamp__start__offset(_bind$17, 0, _bind$18, 0);
      const _bind$20 = _M0MPC16string6String26unsafe__clamp__end__offset(_bind$17, 0, _bind$19, _bind$18, 4);
      const _bind$21 = _M0FP28Cici02216cnaddr6lookup(new _M0TPC16string10StringView(_bind$17, _bind$19, _bind$20));
      if (_bind$21 === undefined) {
        const _bind$22 = self.adcode;
        const _bind$23 = _bind$22.length;
        const _bind$24 = _M0MPC16string6String28unsafe__clamp__start__offset(_bind$22, 0, _bind$23, 0);
        const _bind$25 = _M0MPC16string6String26unsafe__clamp__end__offset(_bind$22, 0, _bind$24, _bind$23, 2);
        return _M0FP28Cici02216cnaddr6lookup(new _M0TPC16string10StringView(_bind$22, _bind$24, _bind$25));
      } else {
        const _Some = _bind$21;
        const _city = _Some;
        return _city;
      }
    }
    default: {
      const _bind$22 = self.adcode;
      const _bind$23 = _bind$22.length;
      const _bind$24 = _M0MPC16string6String28unsafe__clamp__start__offset(_bind$22, 0, _bind$23, 0);
      const _bind$25 = _M0MPC16string6String26unsafe__clamp__end__offset(_bind$22, 0, _bind$24, _bind$23, 6);
      return _M0FP28Cici02216cnaddr6lookup(new _M0TPC16string10StringView(_bind$22, _bind$24, _bind$25));
    }
  }
}
function _M0MP28Cici02216cnaddr7Retired15names__a__place(self) {
  const _p$4 = self.parts;
  const _p$5 = _p$4.len;
  const _p$6 = _p$4.buf;
  let _tmp$7 = 0;
  while (true) {
    const _p$7 = _tmp$7;
    if (_p$7 < _p$5) {
      const _p$8 = _p$6[_p$7];
      if (!_M0IPC16option6OptionPB2Eq5equalGsE(_M0MPC16option6Option3mapGRP28Cici02216cnaddr6RegionsE(_M0MP28Cici02216cnaddr6Region6parent(_p$8), (_p$9) => _p$9.adcode), self.target.adcode)) {
        return false;
      }
      _tmp$7 = _p$7 + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return true;
}
function _M0MP28Cici02216cnaddr8TrieNode11matches__at(self, chars, start) {
  const found = new _M0TPB5ArrayGRP28Cici02216cnaddr9NameMatchE([], 0);
  let _tmp$7 = start;
  let _tmp$8 = self.children;
  let _tmp$9 = self.entries;
  while (true) {
    const i = _tmp$7;
    const node_children = _tmp$8;
    if (i < chars.len) {
      if (i < 0 || i >= chars.len) {
        $panic();
      }
      const _bind$12 = _M0MPB3Map3getGcRP28Cici02216cnaddr8TrieNodeE(node_children, chars.buf[i]);
      if (_bind$12 === undefined) {
        break;
      } else {
        const _Some = _bind$12;
        const _next = _Some;
        const _p$4 = _next.entries;
        if (!(_p$4.len === 0)) {
          _M0MPC15array5Array4pushGRP28Cici02216cnaddr5AliasE(found, new _M0TP28Cici02216cnaddr9NameMatch(i + 1 | 0, _next.entries));
        }
        const _bind$13 = i + 1 | 0;
        _tmp$7 = _bind$13;
        _tmp$8 = _next.children;
        _tmp$9 = _next.entries;
        continue;
      }
    } else {
      break;
    }
  }
  return _M0MPC15array5Array3revGRP28Cici02216cnaddr9NameMatchE(found);
}
function _M0MP28Cici02216cnaddr6Source3new(text, hints, gazetteer) {
  const chars = new _M0TPB5ArrayGcE([], 0);
  const offsets = new _M0TPB5ArrayGiE([0], 1);
  const _bind$12 = text.str;
  const _bind$13 = text.start;
  const _bind$14 = text.end;
  let _tmp$7 = _bind$13;
  while (true) {
    const _string_index = _tmp$7;
    if (_string_index < _bind$14) {
      let _decoded_next_string_index;
      let _decoded_char;
      _L$2: {
        const _bind$15 = _bind$12.charCodeAt(_string_index);
        if (_bind$15 >= 55296 && _bind$15 <= 56319 && (_string_index + 1 | 0) < _bind$14) {
          const _bind$16 = _bind$12.charCodeAt(_string_index + 1 | 0);
          if (_bind$16 >= 56320 && _bind$16 <= 57343) {
            const _tmp$8 = _string_index + 2 | 0;
            const _p$4 = (((Math.imul(_bind$15 - 55296 | 0, 1024) | 0) + _bind$16 | 0) - 56320 | 0) + 65536 | 0;
            _decoded_next_string_index = _tmp$8;
            _decoded_char = _p$4;
            break _L$2;
          } else {
            const _tmp$8 = _string_index + 1 | 0;
            const _p$4 = _bind$15;
            _decoded_next_string_index = _tmp$8;
            _decoded_char = _p$4;
            break _L$2;
          }
        } else {
          const _tmp$8 = _string_index + 1 | 0;
          const _p$4 = _bind$15;
          _decoded_next_string_index = _tmp$8;
          _decoded_char = _p$4;
          break _L$2;
        }
      }
      _M0MPC15array5Array4pushGcE(chars, _decoded_char);
      const _bind$15 = offsets.len - 1 | 0;
      if (_bind$15 < 0 || _bind$15 >= offsets.len) {
        $panic();
      }
      const _tmp$8 = offsets.buf[_bind$15];
      const _p$4 = _decoded_char;
      _M0MPC15array5Array4pushGiE(offsets, _tmp$8 + (_p$4 <= 65535 ? 1 : 2) | 0);
      _tmp$7 = _decoded_next_string_index;
      continue;
    } else {
      break;
    }
  }
  return new _M0TP28Cici02216cnaddr6Source(chars, offsets, hints, gazetteer);
}
function _M0MP28Cici02216cnaddr6Source11is__deepest(self, region) {
  const _bind$12 = region.level;
  switch (_bind$12) {
    case 3: {
      return true;
    }
    case 2: {
      return !self.gazetteer.has_places;
    }
    case 0: {
      return false;
    }
    default: {
      return false;
    }
  }
}
function _M0MP28Cici02216cnaddr6Source5slice(self, start, end) {
  const _bind$12 = self.chars;
  const _bind$13 = _bind$12.len;
  const _bind$14 = start < 0 ? 0 : start > _bind$13 ? _bind$13 : start;
  const _bind$15 = end < 0 ? 0 : end > _bind$13 ? _bind$13 : end;
  return _M0MPC16string6String10from__iter(_M0MPC15array9ArrayView4iterGcE(new _M0TPB9ArrayViewGcE(_bind$12.buf, _bind$14, _bind$15 > _bind$14 ? _bind$15 : _bind$14)));
}
function _M0MP28Cici02216cnaddr9Candidate12named__level(self) {
  const _bind$12 = self.former;
  if (_bind$12 === undefined) {
    return self.region.level;
  } else {
    const _Some = _bind$12;
    const _former = _Some;
    const _bind$13 = _former.adcode;
    return _M0FP28Cici02216cnaddr17level__of__adcode(new _M0TPC16string10StringView(_bind$13, 0, _bind$13.length));
  }
}
function _M0FP28Cici02216cnaddr19significant__digits(adcode) {
  _L$2: {
    const _bind$12 = _M0FP28Cici02216cnaddr17level__of__adcode(new _M0TPC16string10StringView(adcode, 0, adcode.length));
    switch (_bind$12) {
      case 0: {
        const _bind$13 = adcode.length;
        const _bind$14 = _M0MPC16string6String28unsafe__clamp__start__offset(adcode, 0, _bind$13, 0);
        const _bind$15 = _M0MPC16string6String26unsafe__clamp__end__offset(adcode, 0, _bind$14, _bind$13, 2);
        return new _M0TPC16string10StringView(adcode, _bind$14, _bind$15);
      }
      case 1: {
        const _bind$16 = adcode.length;
        const _bind$17 = _M0MPC16string6String28unsafe__clamp__start__offset(adcode, 0, _bind$16, 0);
        const _bind$18 = _M0MPC16string6String26unsafe__clamp__end__offset(adcode, 0, _bind$17, _bind$16, 4);
        return new _M0TPC16string10StringView(adcode, _bind$17, _bind$18);
      }
      case 2: {
        break _L$2;
      }
      default: {
        break _L$2;
      }
    }
  }
  return new _M0TPC16string10StringView(adcode, 0, adcode.length);
}
function _M0MP28Cici02216cnaddr6Region11belongs__to(self, other) {
  return _M0MPC16string6String11has__prefix(self.adcode, _M0FP28Cici02216cnaddr19significant__digits(other.adcode));
}
function _M0MP28Cici02216cnaddr9Candidate11can__follow(self, parent) {
  if (_M0IP016_24default__implPB7Compare2gtGRP28Cici02216cnaddr5LevelE(self.region.level, parent.level) && _M0MP28Cici02216cnaddr6Region11belongs__to(self.region, parent)) {
    return true;
  }
  const _bind$12 = self.former;
  if (_bind$12 === undefined) {
    return false;
  } else {
    const _Some = _bind$12;
    const _former = _Some;
    return _M0IP016_24default__implPB7Compare2gtGRP28Cici02216cnaddr5LevelE(_M0MP28Cici02216cnaddr9Candidate12named__level(self), parent.level) && (_M0MPC16string6String11has__prefix(_former.adcode, _M0FP28Cici02216cnaddr19significant__digits(parent.adcode)) && !_M0MP28Cici02216cnaddr6Region11belongs__to(parent, self.region));
  }
}
function _M0MP28Cici02216cnaddr6Choice12alternatives(self) {
  const found = _M0MPC15array5Array4copyGRP28Cici02216cnaddr6RegionE(self.parts);
  const _bind$12 = self.others;
  const _bind$13 = _bind$12.len;
  const _bind$14 = _bind$12.buf;
  let _tmp$7 = 0;
  while (true) {
    const _ = _tmp$7;
    if (_ < _bind$13) {
      const other = _bind$14[_];
      const _bind$15 = other.former;
      const contains_choice = _bind$15 === undefined ? false : _M0MP28Cici02216cnaddr6Region11belongs__to(self.region, other.region);
      let _tmp$8;
      if (!contains_choice) {
        let _tmp$9;
        let _p$4;
        _L$2: {
          _L$3: {
            const _p$5 = found.len;
            const _p$6 = found.buf;
            let _tmp$10 = 0;
            while (true) {
              const _p$7 = _tmp$10;
              if (_p$7 < _p$5) {
                const _p$8 = _p$6[_p$7];
                if (_p$8.adcode === other.region.adcode) {
                  _p$4 = true;
                  break _L$3;
                }
                _tmp$10 = _p$7 + 1 | 0;
                continue;
              } else {
                break;
              }
            }
            _tmp$9 = false;
            break _L$2;
          }
          _tmp$9 = _p$4;
        }
        _tmp$8 = !_tmp$9;
      } else {
        _tmp$8 = false;
      }
      if (_tmp$8) {
        _M0MPC15array5Array4pushGRP28Cici02216cnaddr5AliasE(found, other.region);
      }
      _tmp$7 = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return found;
}
function _M0FP28Cici02216cnaddr16one__per__region(candidates) {
  const kept = new _M0TPB5ArrayGRP28Cici02216cnaddr9CandidateE([], 0);
  const _bind$12 = candidates.len;
  const _bind$13 = candidates.buf;
  let _tmp$7 = 0;
  while (true) {
    const _ = _tmp$7;
    if (_ < _bind$12) {
      const candidate = _bind$13[_];
      const _p$4 = kept.len;
      const _p$5 = kept.buf;
      let _bind$14;
      let _tmp$8 = 0;
      while (true) {
        const _p$6 = _tmp$8;
        if (_p$6 < _p$4) {
          const _p$7 = _p$5[_p$6];
          if (_p$7.region.adcode === candidate.region.adcode) {
            _bind$14 = _p$6;
            break;
          }
          _tmp$8 = _p$6 + 1 | 0;
          continue;
        } else {
          _bind$14 = undefined;
          break;
        }
      }
      if (_bind$14 === undefined) {
        _M0MPC15array5Array4pushGRP28Cici02216cnaddr5AliasE(kept, candidate);
      } else {
        const _Some = _bind$14;
        const _i = _Some;
        if (_i < 0 || _i >= kept.len) {
          $panic();
        }
        const _bind$15 = kept.buf[_i].former;
        const _bind$16 = candidate.former;
        if (_bind$15 === undefined) {
        } else {
          const _Some$2 = _bind$15;
          if (_bind$16 === undefined) {
            if (_i < 0 || _i >= kept.len) {
              $panic();
            }
            kept.buf[_i] = candidate;
          } else {
            const _old = _Some$2;
            const _Some$3 = _bind$16;
            const _new = _Some$3;
            if (_new.until > _old.until) {
              if (_i < 0 || _i >= kept.len) {
                $panic();
              }
              kept.buf[_i] = candidate;
            }
          }
        }
      }
      _tmp$7 = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return kept;
}
function _M0FP28Cici02216cnaddr19unambiguous__places(candidates, context) {
  const is_direct = (c) => _M0IPC16option6OptionPB2Eq5equalGsE(_M0MPC16option6Option3mapGRP28Cici02216cnaddr6RegionsE(_M0MP28Cici02216cnaddr6Region6parent(c.region), (p) => p.adcode), _M0MPC16option6Option3mapGRP28Cici02216cnaddr6RegionsE(context, (p) => p.adcode));
  const _p$4 = new _M0TPB5ArrayGRP28Cici02216cnaddr9CandidateE([], 0);
  const _p$5 = candidates.len;
  const _p$6 = candidates.buf;
  let towns;
  let _tmp$7 = 0;
  while (true) {
    const _p$7 = _tmp$7;
    if (_p$7 < _p$5) {
      const _p$8 = _p$6[_p$7];
      const _p$9 = _p$8.region.level;
      let _tmp$8;
      if (_p$9 === 3) {
        _tmp$8 = true;
      } else {
        _tmp$8 = false;
      }
      if (_tmp$8) {
        _M0MPC15array5Array4pushGRP28Cici02216cnaddr5AliasE(_p$4, _p$8);
      }
      _tmp$7 = _p$7 + 1 | 0;
      continue;
    } else {
      towns = _p$4;
      break;
    }
  }
  let _tmp$8;
  if (towns.len <= 1) {
    _tmp$8 = true;
  } else {
    let _tmp$9;
    let _p$7;
    _L$2: {
      _L$3: {
        const _p$8 = towns.len;
        const _p$9 = towns.buf;
        let _tmp$10 = 0;
        while (true) {
          const _p$10 = _tmp$10;
          if (_p$10 < _p$8) {
            const _p$11 = _p$9[_p$10];
            if (!is_direct(_p$11)) {
              _p$7 = false;
              break _L$3;
            }
            _tmp$10 = _p$10 + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        _tmp$9 = true;
        break _L$2;
      }
      _tmp$9 = _p$7;
    }
    _tmp$8 = _tmp$9;
  }
  if (_tmp$8) {
    return candidates;
  } else {
    const _p$7 = new _M0TPB5ArrayGRP28Cici02216cnaddr9CandidateE([], 0);
    const _p$8 = candidates.len;
    const _p$9 = candidates.buf;
    let _tmp$9 = 0;
    while (true) {
      const _p$10 = _tmp$9;
      if (_p$10 < _p$8) {
        const _p$11 = _p$9[_p$10];
        const _p$12 = _p$11.region.level;
        let _tmp$10;
        if (_p$12 === 3) {
          _tmp$10 = true;
        } else {
          _tmp$10 = false;
        }
        if (!_tmp$10) {
          _M0MPC15array5Array4pushGRP28Cici02216cnaddr5AliasE(_p$7, _p$11);
        }
        _tmp$9 = _p$10 + 1 | 0;
        continue;
      } else {
        return _p$7;
      }
    }
  }
}
function _M0FP28Cici02216cnaddr11prior__rank(region) {
  const _bind$12 = _M0MPB3Map3getGsRPB5ArrayGsEE(_M0FP28Cici02216cnaddr12name__priors, region.name);
  if (_bind$12 === undefined) {
    return 0;
  } else {
    const _Some = _bind$12;
    const _adcodes = _Some;
    return _M0MPC16option6Option10unwrap__orGiE(_M0MPC15array5Array6searchGsE(_adcodes, region.adcode), _adcodes.len);
  }
}
function _M0FP28Cici02216cnaddr6choose(candidates, context, hint) {
  let _tmp$7;
  if (context === undefined) {
    _tmp$7 = candidates;
  } else {
    const _Some = context;
    const _parent = _Some;
    const _p$4 = new _M0TPB5ArrayGRP28Cici02216cnaddr9CandidateE([], 0);
    const _p$5 = candidates.len;
    const _p$6 = candidates.buf;
    let _tmp$8 = 0;
    while (true) {
      const _p$7 = _tmp$8;
      if (_p$7 < _p$5) {
        const _p$8 = _p$6[_p$7];
        if (_M0MP28Cici02216cnaddr9Candidate11can__follow(_p$8, _parent)) {
          _M0MPC15array5Array4pushGRP28Cici02216cnaddr5AliasE(_p$4, _p$8);
        }
        _tmp$8 = _p$7 + 1 | 0;
        continue;
      } else {
        _tmp$7 = _p$4;
        break;
      }
    }
  }
  const possible = _M0FP28Cici02216cnaddr16one__per__region(_tmp$7);
  if (hint === undefined) {
  } else {
    const _Some = hint;
    const _code = _Some;
    const _p$4 = possible.len;
    const _p$5 = possible.buf;
    let _bind$12;
    let _tmp$8 = 0;
    while (true) {
      const _p$6 = _tmp$8;
      if (_p$6 < _p$4) {
        const _p$7 = _p$5[_p$6];
        if (_p$7.region.adcode === _code) {
          _bind$12 = _p$6;
          break;
        }
        _tmp$8 = _p$6 + 1 | 0;
        continue;
      } else {
        _bind$12 = undefined;
        break;
      }
    }
    if (_bind$12 === undefined) {
    } else {
      const _Some$2 = _bind$12;
      const _i = _Some$2;
      if (_i < 0 || _i >= possible.len) {
        $panic();
      }
      const _tmp$9 = possible.buf[_i].region;
      if (_i < 0 || _i >= possible.len) {
        $panic();
      }
      return new _M0TP28Cici02216cnaddr6Choice(_tmp$9, possible.buf[_i].former, new _M0TPB5ArrayGRP28Cici02216cnaddr6RegionE([], 0), new _M0TPB5ArrayGRP28Cici02216cnaddr9CandidateE([], 0));
    }
  }
  const possible$2 = _M0FP28Cici02216cnaddr19unambiguous__places(possible, context);
  _M0MPC15array5Array13sort__by__keyGRP28Cici02216cnaddr9CandidateUbRP28Cici02216cnaddr5LevelisEE(possible$2, (c) => {
    const _bind$12 = c.former;
    return { _0: !(_bind$12 === undefined), _1: _M0MP28Cici02216cnaddr9Candidate12named__level(c), _2: _M0FP28Cici02216cnaddr11prior__rank(c.region), _3: c.region.adcode };
  });
  if (possible$2.len === 0) {
    return undefined;
  } else {
    const _chosen = possible$2.buf[0];
    const _x = new _M0TPB9ArrayViewGRP28Cici02216cnaddr9CandidateE(possible$2.buf, 1, possible$2.len);
    return new _M0TP28Cici02216cnaddr6Choice(_chosen.region, _chosen.former, _chosen.parts, _M0MPC15array9ArrayView9to__ownedGRP28Cici02216cnaddr9CandidateE(_x));
  }
}
function _M0MP28Cici02216cnaddr5Draft3new() {
  return new _M0TP28Cici02216cnaddr5Draft(undefined, new _M0TPB5ArrayGRP28Cici02216cnaddr6RegionE([], 0), new _M0TPB5ArrayGRP28Cici02216cnaddr7MentionE([], 0), _M0MPB13StringBuilder21StringBuilder_2einner(8));
}
function _M0MP28Cici02216cnaddr6Region4path(self) {
  const _bind$12 = _M0MP28Cici02216cnaddr6Region6parent(self);
  if (_bind$12 === undefined) {
    return new _M0TPB5ArrayGRP28Cici02216cnaddr6RegionE([self], 1);
  } else {
    const _Some = _bind$12;
    const _parent = _Some;
    const _self = new _M0TPB5ArrayGRP28Cici02216cnaddr6RegionE([], 0);
    _M0MPC15array5Array10push__iterGRP28Cici02216cnaddr9CandidateE(_self, _M0MPC15array5Array4iterGRP28Cici02216cnaddr9CandidateE(_M0MP28Cici02216cnaddr6Region4path(_parent)));
    _M0MPC15array5Array4pushGRP28Cici02216cnaddr5AliasE(_self, self);
    return _self;
  }
}
function _M0MP28Cici02216cnaddr5Draft6finishN2atS4219(path, level) {
  return _M0MPB4Iter4nextGUsRPC14json4JsonEE(_M0MPB4Iter6filterGRP28Cici02216cnaddr6RegionE(_M0MPC15array5Array4iterGRP28Cici02216cnaddr9CandidateE(path), (r) => _M0IP28Cici02216cnaddr5LevelPB2Eq5equal(r.level, level)));
}
function _M0MP28Cici02216cnaddr5Draft6finish(self, rest, with_detail) {
  const path = _M0MPC16option6Option10unwrap__orGRPC16string10StringViewE(_M0MPC16option6Option3mapGRP28Cici02216cnaddr6RegionRPB5ArrayGRP28Cici02216cnaddr6RegionEE(self.region, (r) => _M0MP28Cici02216cnaddr6Region4path(r)), new _M0TPB5ArrayGRP28Cici02216cnaddr6RegionE([], 0));
  const _tmp$7 = _M0MP28Cici02216cnaddr5Draft6finishN2atS4219(path, 0);
  const _tmp$8 = _M0MP28Cici02216cnaddr5Draft6finishN2atS4219(path, 1);
  const _tmp$9 = _M0MP28Cici02216cnaddr5Draft6finishN2atS4219(path, 2);
  const _tmp$10 = _M0MP28Cici02216cnaddr5Draft6finishN2atS4219(path, 3);
  let _tmp$11;
  if (with_detail) {
    const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    _M0MPB13StringBuilder13write__objectGRPB13StringBuilderE(_string_builder, self.skipped);
    _M0MPB13StringBuilder13write__objectGsE(_string_builder, rest);
    _tmp$11 = _string_builder.val;
  } else {
    _tmp$11 = "";
  }
  return new _M0TP28Cici02216cnaddr7Address(_tmp$7, _tmp$8, _tmp$9, _tmp$10, _tmp$11, self.mentions, self.alternatives);
}
function _M0FP28Cici02216cnaddr9is__digit(c) {
  return c >= 48 && c <= 57 ? true : c >= 65296 && c <= 65305;
}
function _M0FP28Cici02216cnaddr20is__chinese__numeral(c) {
  switch (c) {
    case 19968: {
      return true;
    }
    case 20108: {
      return true;
    }
    case 19977: {
      return true;
    }
    case 22235: {
      return true;
    }
    case 20116: {
      return true;
    }
    case 20845: {
      return true;
    }
    case 19971: {
      return true;
    }
    case 20843: {
      return true;
    }
    case 20061: {
      return true;
    }
    case 21313: {
      return true;
    }
    default: {
      return false;
    }
  }
}
function _M0FP28Cici02216cnaddr7is__han(c) {
  return c >= 19968 && c <= 40959;
}
function _M0FP28Cici02216cnaddr21continues__as__street(chars, start, numbered) {
  let after_direction;
  _L$2: {
    _L$3: {
      _L$4: {
        const _bind$12 = _M0MPC15array5Array3getGcE(chars, start);
        if (_bind$12 === -1) {
          break _L$3;
        } else {
          const _Some = _bind$12;
          const _x = _Some;
          switch (_x) {
            case 19996: {
              break _L$4;
            }
            case 35199: {
              break _L$4;
            }
            case 21335: {
              break _L$4;
            }
            case 21271: {
              break _L$4;
            }
            case 20013: {
              break _L$4;
            }
            default: {
              break _L$3;
            }
          }
        }
      }
      after_direction = start + 1 | 0;
      break _L$2;
    }
    after_direction = start;
  }
  let after_number;
  let _tmp$7 = after_direction;
  while (true) {
    const i = _tmp$7;
    _L$3: {
      const _bind$12 = _M0MPC15array5Array3getGcE(chars, i);
      if (_bind$12 === -1) {
        break _L$3;
      } else {
        const _Some = _bind$12;
        const _c = _Some;
        if (numbered && (_M0FP28Cici02216cnaddr9is__digit(_c) || _M0FP28Cici02216cnaddr20is__chinese__numeral(_c))) {
          _tmp$7 = i + 1 | 0;
          continue;
        } else {
          break _L$3;
        }
      }
    }
    after_number = i;
    break;
  }
  const _bind$12 = _M0MPC15array5Array3getGcE(chars, after_number);
  const _bind$13 = _M0MPC15array5Array3getGcE(chars, after_number + 1 | 0);
  if (_bind$12 === -1) {
    return false;
  } else {
    const _Some = _bind$12;
    const _x = _Some;
    switch (_x) {
      case 36335: {
        return true;
      }
      case 34903: {
        return true;
      }
      case 24055: {
        return true;
      }
      case 22823: {
        if (_bind$13 === -1) {
          return false;
        } else {
          const _Some$2 = _bind$13;
          const _x$2 = _Some$2;
          switch (_x$2) {
            case 36947: {
              return true;
            }
            case 34903: {
              return true;
            }
            default: {
              return false;
            }
          }
        }
      }
      case 36947: {
        if (_bind$13 === -1) {
          return true;
        } else {
          const _Some$2 = _bind$13;
          const _next = _Some$2;
          return !_M0FP28Cici02216cnaddr7is__han(_next);
        }
      }
      default: {
        return false;
      }
    }
  }
}
function _M0FP28Cici02216cnaddr11is__trustedN6streetS4256(chars, end, context) {
  return _M0FP28Cici02216cnaddr21continues__as__street(chars, end, context === undefined);
}
function _M0FP28Cici02216cnaddr11is__trusted(trust, chars, start, end, context, after_gap) {
  switch (trust) {
    case 0: {
      return true;
    }
    case 1: {
      return !_M0FP28Cici02216cnaddr11is__trustedN6streetS4256(chars, end, context);
    }
    case 3: {
      return context === undefined ? false : !_M0FP28Cici02216cnaddr11is__trustedN6streetS4256(chars, end, context);
    }
    case 4: {
      return context === undefined ? false : !after_gap;
    }
    default: {
      let at_boundary;
      if (start === 0) {
        at_boundary = true;
      } else {
        const _bind$12 = start - 1 | 0;
        if (_bind$12 < 0 || _bind$12 >= chars.len) {
          $panic();
        }
        at_boundary = !_M0FP28Cici02216cnaddr7is__han(chars.buf[_bind$12]);
      }
      return at_boundary || (context === undefined ? false : !after_gap);
    }
  }
}
function _M0FP28Cici02216cnaddr15normalize__hint(code) {
  let _tmp$7;
  if ((code.end - code.start | 0) === 9) {
    const _p$4 = _M0MPC16string10StringView4iter(code);
    let _tmp$8;
    while (true) {
      const _p$5 = _M0MPB4Iter4nextGcE(_p$4);
      if (_p$5 === -1) {
        _tmp$8 = true;
        break;
      } else {
        const _p$6 = _p$5;
        const _p$7 = _p$6;
        if (_p$7 >= 48 && _p$7 <= 57) {
        } else {
          _tmp$8 = false;
          break;
        }
        continue;
      }
    }
    _tmp$7 = _tmp$8;
  } else {
    _tmp$7 = false;
  }
  if (_tmp$7) {
    return _M0MPC16string10StringView9to__owned(code);
  } else {
    return _M0FP28Cici02216cnaddr17normalize__adcode(code);
  }
}
function _M0MP28Cici02216cnaddr9Gazetteer11matches__at(self, chars, start) {
  const found = _M0MP28Cici02216cnaddr8TrieNode11matches__at(_M0FP28Cici02216cnaddr10name__trie, chars, start);
  if (!self.has_places) {
    return found;
  }
  const _bind$12 = _M0MP28Cici02216cnaddr8TrieNode11matches__at(self.places, chars, start);
  const _bind$13 = _bind$12.len;
  const _bind$14 = _bind$12.buf;
  let _tmp$7 = 0;
  while (true) {
    const _ = _tmp$7;
    if (_ < _bind$13) {
      const extra = _bind$14[_];
      const _p$4 = found.len;
      const _p$5 = found.buf;
      let _bind$15;
      let _tmp$8 = 0;
      while (true) {
        const _p$6 = _tmp$8;
        if (_p$6 < _p$4) {
          const _p$7 = _p$5[_p$6];
          if (_p$7.end === extra.end) {
            _bind$15 = _p$6;
            break;
          }
          _tmp$8 = _p$6 + 1 | 0;
          continue;
        } else {
          _bind$15 = undefined;
          break;
        }
      }
      if (_bind$15 === undefined) {
        _M0MPC15array5Array4pushGRP28Cici02216cnaddr5AliasE(found, extra);
      } else {
        const _Some = _bind$15;
        const _i = _Some;
        const _tmp$9 = extra.end;
        const _self = new _M0TPB5ArrayGRP28Cici02216cnaddr9NameEntryE([], 0);
        if (_i < 0 || _i >= found.len) {
          $panic();
        }
        _M0MPC15array5Array10push__iterGRP28Cici02216cnaddr9CandidateE(_self, _M0MPC15array5Array4iterGRP28Cici02216cnaddr9CandidateE(found.buf[_i].entries));
        _M0MPC15array5Array10push__iterGRP28Cici02216cnaddr9CandidateE(_self, _M0MPC15array5Array4iterGRP28Cici02216cnaddr9CandidateE(extra.entries));
        const _bind$16 = new _M0TP28Cici02216cnaddr9NameMatch(_tmp$9, _self);
        if (_i < 0 || _i >= found.len) {
          $panic();
        }
        found.buf[_i] = _bind$16;
      }
      _tmp$7 = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  _M0MPC15array5Array13sort__by__keyGRP28Cici02216cnaddr9NameMatchiE(found, (m) => -m.end | 0);
  return found;
}
function _M0FP28Cici02216cnaddr20readings__at_2einner(source, start, context, after_gap) {
  const chars = source.chars;
  const _p$4 = _M0MP28Cici02216cnaddr9Gazetteer11matches__at(source.gazetteer, chars, start);
  const _p$5 = new _M0TPB5ArrayGRP28Cici02216cnaddr7ReadingE([], 0);
  const _p$6 = _p$4.len;
  const _p$7 = _p$4.buf;
  let _tmp$7 = 0;
  while (true) {
    const _p$8 = _tmp$7;
    if (_p$8 < _p$6) {
      const _p$9 = _p$7[_p$8];
      const _p$10 = _p$9.entries;
      const _p$11 = new _M0TPB5ArrayGRP28Cici02216cnaddr9CandidateE([], 0);
      const _p$12 = _p$10.len;
      const _p$13 = _p$10.buf;
      let _p$14;
      let _tmp$8 = 0;
      while (true) {
        const _p$15 = _tmp$8;
        if (_p$15 < _p$12) {
          const _p$16 = _p$13[_p$15];
          const _p$17 = _M0FP28Cici02216cnaddr11is__trusted(_p$16.trust, chars, start, _p$9.end, context, after_gap) ? new _M0TP28Cici02216cnaddr9Candidate(_p$16.region, _p$16.former, _p$16.parts) : undefined;
          if (_p$17 === undefined) {
          } else {
            const _p$18 = _p$17;
            const _p$19 = _p$18;
            _M0MPC15array5Array4pushGRP28Cici02216cnaddr5AliasE(_p$11, _p$19);
          }
          _tmp$8 = _p$15 + 1 | 0;
          continue;
        } else {
          _p$14 = _p$11;
          break;
        }
      }
      const _p$15 = _M0MPB3Map3getGssE(source.hints, _M0MP28Cici02216cnaddr6Source5slice(source, start, _p$9.end));
      let _p$16;
      if (_p$15 === undefined) {
        _p$16 = undefined;
      } else {
        const _p$17 = _p$15;
        const _p$18 = _p$17;
        _p$16 = _M0FP28Cici02216cnaddr15normalize__hint(new _M0TPC16string10StringView(_p$18, 0, _p$18.length));
      }
      const _p$17 = _M0MPC16option6Option3mapGRP28Cici02216cnaddr6ChoiceRP28Cici02216cnaddr7ReadingE(_M0FP28Cici02216cnaddr6choose(_p$14, context, _p$16), (_p$18) => new _M0TP28Cici02216cnaddr7Reading(_p$9.end, _p$18));
      if (_p$17 === undefined) {
      } else {
        const _p$18 = _p$17;
        const _p$19 = _p$18;
        _M0MPC15array5Array4pushGRP28Cici02216cnaddr5AliasE(_p$5, _p$19);
      }
      _tmp$7 = _p$8 + 1 | 0;
      continue;
    } else {
      return _p$5;
    }
  }
}
function _M0FP28Cici02216cnaddr18skip__filler__word(chars, start) {
  _L$2: {
    if (start >= 0) {
      if (start < chars.len) {
        const _bind$12 = chars.buf[start];
        if (_bind$12 === 24066) {
          _L$3: {
            const _bind$13 = _M0MPC15array5Array3getGcE(chars, start + 1 | 0);
            if (_bind$13 === -1) {
              break _L$3;
            } else {
              const _Some = _bind$13;
              const _x = _Some;
              if (_x === 36758) {
                _L$4: {
                  const _bind$14 = _M0MPC15array5Array3getGcE(chars, start + 2 | 0);
                  if (_bind$14 === -1) {
                    break _L$4;
                  } else {
                    const _Some$2 = _bind$14;
                    const _x$2 = _Some$2;
                    if (_x$2 === 21306) {
                      return start + 3 | 0;
                    } else {
                      break _L$4;
                    }
                  }
                }
                break _L$2;
              } else {
                break _L$3;
              }
            }
          }
          break _L$2;
        } else {
          break _L$2;
        }
      } else {
        break _L$2;
      }
    } else {
      break _L$2;
    }
  }
  return start;
}
function _M0FP28Cici02216cnaddr16skip__separators(chars, start) {
  let _tmp$7 = start;
  _L$2: while (true) {
    const i = _tmp$7;
    _L$3: {
      _L$4: {
        const _bind$12 = _M0MPC15array5Array3getGcE(chars, i);
        if (_bind$12 === -1) {
          break _L$3;
        } else {
          const _Some = _bind$12;
          const _x = _Some;
          switch (_x) {
            case 32: {
              break _L$4;
            }
            case 9: {
              break _L$4;
            }
            case 10: {
              break _L$4;
            }
            case 13: {
              break _L$4;
            }
            case 12288: {
              break _L$4;
            }
            case 44: {
              break _L$4;
            }
            case 65292: {
              break _L$4;
            }
            case 12289: {
              break _L$4;
            }
            case 45: {
              break _L$4;
            }
            case 47: {
              break _L$4;
            }
            case 183: {
              break _L$4;
            }
            default: {
              break _L$3;
            }
          }
        }
      }
      _tmp$7 = i + 1 | 0;
      continue;
    }
    const after_word = _M0FP28Cici02216cnaddr18skip__filler__word(chars, i);
    if (after_word === i) {
      return i;
    }
    _tmp$7 = after_word;
    continue;
  }
}
function _M0FP28Cici02216cnaddr9continues(source, end, region) {
  if (!_M0MP28Cici02216cnaddr6Source11is__deepest(source, region)) {
    const _p$4 = _M0FP28Cici02216cnaddr20readings__at_2einner(source, _M0FP28Cici02216cnaddr16skip__separators(source.chars, end), region, false);
    return !(_p$4.len === 0);
  } else {
    return false;
  }
}
function _M0FP28Cici02216cnaddr17level__of__choice(choice) {
  return _M0MP28Cici02216cnaddr9Candidate12named__level(new _M0TP28Cici02216cnaddr9Candidate(choice.region, choice.former, choice.parts));
}
function _M0MP28Cici02216cnaddr7Reading18prefer__continuing(self, source) {
  const choice = self.choice;
  let _tmp$7;
  const _p$4 = choice.others;
  if (_p$4.len === 0) {
    _tmp$7 = true;
  } else {
    _tmp$7 = _M0FP28Cici02216cnaddr9continues(source, self.end, choice.region);
  }
  if (_tmp$7) {
    return self;
  }
  const _p$5 = choice.others;
  const _p$6 = _p$5.len;
  const _p$7 = _p$5.buf;
  let _bind$12;
  let _tmp$8 = 0;
  while (true) {
    const _p$8 = _tmp$8;
    if (_p$8 < _p$6) {
      const _p$9 = _p$7[_p$8];
      if (_M0IP28Cici02216cnaddr5LevelPB2Eq5equal(_M0MP28Cici02216cnaddr9Candidate12named__level(_p$9), _M0FP28Cici02216cnaddr17level__of__choice(choice)) && _M0FP28Cici02216cnaddr9continues(source, self.end, _p$9.region)) {
        _bind$12 = _p$8;
        break;
      }
      _tmp$8 = _p$8 + 1 | 0;
      continue;
    } else {
      _bind$12 = undefined;
      break;
    }
  }
  if (_bind$12 === undefined) {
    return self;
  } else {
    const _Some = _bind$12;
    const _i = _Some;
    const _bind$13 = choice.others;
    if (_i < 0 || _i >= _bind$13.len) {
      $panic();
    }
    const better = _bind$13.buf[_i];
    const _p$8 = choice.others;
    const _p$9 = new _M0TPB5ArrayGRP28Cici02216cnaddr9CandidateE([], 0);
    const _p$10 = _p$8.len;
    const _p$11 = _p$8.buf;
    let rest;
    let _tmp$9 = 0;
    while (true) {
      const _p$12 = _tmp$9;
      if (_p$12 < _p$10) {
        const _p$13 = _p$11[_p$12];
        const _p$14 = _p$13.region.adcode;
        const _p$15 = better.region.adcode;
        if (!(_p$14 === _p$15)) {
          _M0MPC15array5Array4pushGRP28Cici02216cnaddr5AliasE(_p$9, _p$13);
        }
        _tmp$9 = _p$12 + 1 | 0;
        continue;
      } else {
        rest = _p$9;
        break;
      }
    }
    const _tmp$10 = self.end;
    const _tmp$11 = better.region;
    const _tmp$12 = better.former;
    const _tmp$13 = better.parts;
    const _self = new _M0TPB5ArrayGRP28Cici02216cnaddr9CandidateE([], 0);
    _M0MPC15array5Array4pushGRP28Cici02216cnaddr5AliasE(_self, new _M0TP28Cici02216cnaddr9Candidate(choice.region, choice.former, choice.parts));
    _M0MPC15array5Array10push__iterGRP28Cici02216cnaddr9CandidateE(_self, _M0MPC15array5Array4iterGRP28Cici02216cnaddr9CandidateE(rest));
    return new _M0TP28Cici02216cnaddr7Reading(_tmp$10, new _M0TP28Cici02216cnaddr6Choice(_tmp$11, _tmp$12, _tmp$13, _self));
  }
}
function _M0FP28Cici02216cnaddr21best__reading_2einner(source, start, context, after_gap) {
  const _p$4 = _M0FP28Cici02216cnaddr20readings__at_2einner(source, start, context, after_gap);
  const _p$5 = _M0MPC15array5Array20unsafe__make__uninitGRP28Cici02216cnaddr9NameMatchE(_p$4.len);
  const _p$6 = _p$4.len;
  const _p$7 = _p$4.buf;
  let _tmp$7 = 0;
  while (true) {
    const _p$8 = _tmp$7;
    if (_p$8 < _p$6) {
      const _p$9 = _p$7[_p$8];
      const _p$10 = _M0MP28Cici02216cnaddr7Reading18prefer__continuing(_p$9, source);
      _p$5.buf[_p$8] = _p$10;
      _tmp$7 = _p$8 + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const readings = _p$5;
  const _p$8 = readings.len;
  const _p$9 = readings.buf;
  let _bind$12;
  let _tmp$8 = 0;
  while (true) {
    const _p$10 = _tmp$8;
    if (_p$10 < _p$8) {
      const _p$11 = _p$9[_p$10];
      if (_M0FP28Cici02216cnaddr9continues(source, _p$11.end, _p$11.choice.region)) {
        _bind$12 = _p$10;
        break;
      }
      _tmp$8 = _p$10 + 1 | 0;
      continue;
    } else {
      _bind$12 = undefined;
      break;
    }
  }
  if (_bind$12 === undefined) {
    return _M0MPC15array5Array3getGRP28Cici02216cnaddr7ReadingE(readings, 0);
  } else {
    const _Some = _bind$12;
    const _i = _Some;
    if (_i < 0 || _i >= readings.len) {
      $panic();
    }
    return readings.buf[_i];
  }
}
function _M0FP28Cici02216cnaddr14repeated__name(source, start, current) {
  const _bind$12 = _M0MP28Cici02216cnaddr8TrieNode11matches__at(_M0FP28Cici02216cnaddr10name__trie, source.chars, start);
  const _bind$13 = _bind$12.len;
  const _bind$14 = _bind$12.buf;
  let _tmp$7 = 0;
  while (true) {
    const _ = _tmp$7;
    if (_ < _bind$13) {
      const found = _bind$14[_];
      const _bind$15 = found.entries;
      const _bind$16 = _bind$15.len;
      const _bind$17 = _bind$15.buf;
      let _tmp$8 = 0;
      while (true) {
        const _$2 = _tmp$8;
        if (_$2 < _bind$16) {
          const entry = _bind$17[_$2];
          _L$2: {
            if (!_M0MP28Cici02216cnaddr6Region11belongs__to(current, entry.region)) {
              break _L$2;
            }
            _L$3: {
              _L$4: {
                const _bind$18 = entry.trust;
                if (_bind$18 === 0) {
                  break _L$4;
                } else {
                  const next = _M0FP28Cici02216cnaddr16skip__separators(source.chars, found.end);
                  const _bind$19 = _M0FP28Cici02216cnaddr21best__reading_2einner(source, next, current, false);
                  let _tmp$9;
                  if (_bind$19 === undefined) {
                    const _bind$20 = _M0FP28Cici02216cnaddr14repeated__name(source, next, current);
                    _tmp$9 = !(_bind$20 === undefined);
                  } else {
                    _tmp$9 = true;
                  }
                  if (_tmp$9) {
                    break _L$4;
                  }
                }
                break _L$3;
              }
              const parts = entry.region.adcode === current.adcode ? entry.parts : new _M0TPB5ArrayGRP28Cici02216cnaddr6RegionE([], 0);
              return new _M0TP28Cici02216cnaddr6Repeat(found.end, entry.former, parts);
            }
            break _L$2;
          }
          _tmp$8 = _$2 + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      _tmp$7 = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return undefined;
}
function _M0FP28Cici02216cnaddr18former__prefecture(source, start, current) {
  const _bind$12 = _M0MP28Cici02216cnaddr8TrieNode11matches__at(_M0FP28Cici02216cnaddr10name__trie, source.chars, start);
  const _bind$13 = _bind$12.len;
  const _bind$14 = _bind$12.buf;
  let _tmp$7 = 0;
  while (true) {
    const _ = _tmp$7;
    if (_ < _bind$13) {
      const found = _bind$14[_];
      const _bind$15 = found.entries;
      const _bind$16 = _bind$15.len;
      const _bind$17 = _bind$15.buf;
      let _tmp$8 = 0;
      while (true) {
        const _$2 = _tmp$8;
        if (_$2 < _bind$16) {
          const entry = _bind$17[_$2];
          _L$2: {
            const _bind$18 = entry.former;
            if (_bind$18 === undefined) {
              break _L$2;
            } else {
              const _Some = _bind$18;
              const _former = _Some;
              const _bind$19 = _former.adcode;
              const _bind$20 = _M0FP28Cici02216cnaddr17level__of__adcode(new _M0TPC16string10StringView(_bind$19, 0, _bind$19.length));
              if (_bind$20 === 1) {
                const was_below = _M0MPC16string6String11has__prefix(_former.adcode, _M0FP28Cici02216cnaddr19significant__digits(current.adcode));
                const next = _M0FP28Cici02216cnaddr16skip__separators(source.chars, found.end);
                _L$3: {
                  _L$4: {
                    if (was_below) {
                      break _L$4;
                    } else {
                      if (_M0MP28Cici02216cnaddr6Region11belongs__to(current, entry.region)) {
                        break _L$4;
                      }
                    }
                    break _L$3;
                  }
                  const _bind$21 = _M0FP28Cici02216cnaddr21best__reading_2einner(source, next, current, false);
                  if (_bind$21 === undefined) {
                  } else {
                    return new _M0TP28Cici02216cnaddr6Repeat(found.end, _former, new _M0TPB5ArrayGRP28Cici02216cnaddr6RegionE([], 0));
                  }
                }
              } else {
                break _L$2;
              }
            }
            break _L$2;
          }
          _tmp$8 = _$2 + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      _tmp$7 = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return undefined;
}
function _M0MP28Cici02216cnaddr5Draft6accept(self, source, start, reading) {
  const _tmp$7 = self.mentions;
  const _tmp$8 = reading.choice.region;
  const _tmp$9 = _M0MP28Cici02216cnaddr6Source5slice(source, start, reading.end);
  const _bind$12 = source.offsets;
  if (start < 0 || start >= _bind$12.len) {
    $panic();
  }
  const _tmp$10 = _bind$12.buf[start];
  const _bind$13 = source.offsets;
  const _bind$14 = reading.end;
  if (_bind$14 < 0 || _bind$14 >= _bind$13.len) {
    $panic();
  }
  _M0MPC15array5Array4pushGRP28Cici02216cnaddr5AliasE(_tmp$7, new _M0TP28Cici02216cnaddr7Mention(_tmp$8, _tmp$9, _tmp$10, _bind$13.buf[_bind$14], reading.choice.former));
  self.region = reading.choice.region;
  self.alternatives = _M0MP28Cici02216cnaddr6Choice12alternatives(reading.choice);
}
function _M0FP28Cici02216cnaddr19reading__after__gap(source, start, current) {
  const _p$4 = start + 8 | 0;
  const _p$5 = source.chars.len - 1 | 0;
  const last = _p$4 < _p$5 ? _p$4 : _p$5;
  const _bind$12 = start + 1 | 0;
  let _tmp$7 = _bind$12;
  let _tmp$8 = _bind$12 <= last;
  while (true) {
    const i = _tmp$7;
    const _more = _tmp$8;
    if (_more) {
      const _bind$13 = _M0FP28Cici02216cnaddr21best__reading_2einner(source, i, current, true);
      if (_bind$13 === undefined) {
      } else {
        const _Some = _bind$13;
        const _reading = _Some;
        return { _0: i, _1: _reading };
      }
      const _bind$14 = _M0FP28Cici02216cnaddr21best__reading_2einner(source, i, undefined, false);
      if (_bind$14 === undefined) {
      } else {
        const _Some = _bind$14;
        const _other = _Some;
        if (!_M0MP28Cici02216cnaddr6Region11belongs__to(current, _other.choice.region)) {
          return undefined;
        }
      }
      _tmp$7 = i + 1 | 0;
      _tmp$8 = i < last;
      continue;
    } else {
      break;
    }
  }
  return undefined;
}
function _M0MP28Cici02216cnaddr5Draft12note__repeat(self, source, start, repeat, current) {
  const _p$4 = repeat.parts;
  if (!(_p$4.len === 0)) {
    self.alternatives = repeat.parts;
  }
  const _bind$12 = repeat.former;
  if (_bind$12 === undefined) {
    return;
  } else {
    const _tmp$7 = self.mentions;
    const _tmp$8 = _M0MP28Cici02216cnaddr6Source5slice(source, start, repeat.end);
    const _bind$13 = source.offsets;
    if (start < 0 || start >= _bind$13.len) {
      $panic();
    }
    const _tmp$9 = _bind$13.buf[start];
    const _bind$14 = source.offsets;
    const _bind$15 = repeat.end;
    if (_bind$15 < 0 || _bind$15 >= _bind$14.len) {
      $panic();
    }
    _M0MPC15array5Array4pushGRP28Cici02216cnaddr5AliasE(_tmp$7, new _M0TP28Cici02216cnaddr7Mention(current, _tmp$8, _tmp$9, _bind$14.buf[_bind$15], repeat.former));
    return;
  }
}
function _M0MP28Cici02216cnaddr5Draft9read__run(self, source, start) {
  let _tmp$7 = start;
  while (true) {
    const end = _tmp$7;
    const _bind$12 = self.region;
    if (_bind$12 === undefined) {
      return end;
    } else {
      const _Some = _bind$12;
      const _current = _Some;
      const next = _M0FP28Cici02216cnaddr16skip__separators(source.chars, end);
      if (!_M0MP28Cici02216cnaddr6Source11is__deepest(source, _current)) {
        const _bind$13 = _M0FP28Cici02216cnaddr18former__prefecture(source, next, _current);
        if (_bind$13 === undefined) {
        } else {
          const _Some$2 = _bind$13;
          const _passed = _Some$2;
          _M0MP28Cici02216cnaddr5Draft12note__repeat(self, source, next, _passed, _current);
          _tmp$7 = _passed.end;
          continue;
        }
        const _bind$14 = _M0FP28Cici02216cnaddr21best__reading_2einner(source, next, _current, false);
        if (_bind$14 === undefined) {
        } else {
          const _Some$2 = _bind$14;
          const _reading = _Some$2;
          _M0MP28Cici02216cnaddr5Draft6accept(self, source, next, _reading);
          _tmp$7 = _reading.end;
          continue;
        }
      }
      const _bind$13 = _M0FP28Cici02216cnaddr14repeated__name(source, next, _current);
      if (_bind$13 === undefined) {
      } else {
        const _Some$2 = _bind$13;
        const _repeat = _Some$2;
        _M0MP28Cici02216cnaddr5Draft12note__repeat(self, source, next, _repeat, _current);
        _tmp$7 = _repeat.end;
        continue;
      }
      if (_M0MP28Cici02216cnaddr6Source11is__deepest(source, _current)) {
        return end;
      }
      const _bind$14 = _M0FP28Cici02216cnaddr19reading__after__gap(source, end, _current);
      if (_bind$14 === undefined) {
        return _M0FP28Cici02216cnaddr18skip__filler__word(source.chars, end);
      } else {
        const _Some$2 = _bind$14;
        const _x = _Some$2;
        const _at = _x._0;
        const _reading = _x._1;
        const _p$4 = self.skipped;
        const _p$5 = _M0MP28Cici02216cnaddr6Source5slice(source, end, _at);
        _p$4.val = `${_p$4.val}${_p$5}`;
        _M0MP28Cici02216cnaddr5Draft6accept(self, source, _at, _reading);
        _tmp$7 = _reading.end;
        continue;
      }
    }
  }
}
function _M0FP28Cici02216cnaddr19leading__prefecture(source, start) {
  const chars = source.chars;
  const _bind$12 = _M0MP28Cici02216cnaddr8TrieNode11matches__at(_M0FP28Cici02216cnaddr10name__trie, chars, start);
  const _bind$13 = _bind$12.len;
  const _bind$14 = _bind$12.buf;
  let _tmp$7 = 0;
  while (true) {
    const _ = _tmp$7;
    if (_ < _bind$13) {
      const found = _bind$14[_];
      const _bind$15 = found.entries;
      const _bind$16 = _bind$15.len;
      const _bind$17 = _bind$15.buf;
      let _tmp$8 = 0;
      while (true) {
        const _$2 = _tmp$8;
        if (_$2 < _bind$16) {
          const entry = _bind$17[_$2];
          _L$2: {
            const _bind$18 = entry.former;
            if (_bind$18 === undefined) {
              break _L$2;
            } else {
              const _Some = _bind$18;
              const _former = _Some;
              const _bind$19 = _former.adcode;
              const _bind$20 = _M0FP28Cici02216cnaddr17level__of__adcode(new _M0TPC16string10StringView(_bind$19, 0, _bind$19.length));
              if (_bind$20 === 1) {
                if (_M0FP28Cici02216cnaddr11is__trusted(entry.trust, chars, start, found.end, undefined, false)) {
                  const next = _M0FP28Cici02216cnaddr16skip__separators(chars, found.end);
                  const _bind$21 = _M0FP28Cici02216cnaddr21best__reading_2einner(source, next, entry.region, false);
                  if (_bind$21 === undefined) {
                  } else {
                    return new _M0TP28Cici02216cnaddr7Reading(found.end, new _M0TP28Cici02216cnaddr6Choice(entry.region, _former, new _M0TPB5ArrayGRP28Cici02216cnaddr6RegionE([], 0), new _M0TPB5ArrayGRP28Cici02216cnaddr9CandidateE([], 0)));
                  }
                } else {
                  break _L$2;
                }
              } else {
                break _L$2;
              }
            }
            break _L$2;
          }
          _tmp$8 = _$2 + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      _tmp$7 = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return undefined;
}
function _M0FP28Cici02216cnaddr13next__address(source, from) {
  const _bind$12 = source.chars.len;
  let _tmp$7 = from;
  while (true) {
    const i = _tmp$7;
    if (i < _bind$12) {
      _L$2: {
        const usual = _M0FP28Cici02216cnaddr21best__reading_2einner(source, i, undefined, false);
        let first;
        _L$3: {
          _L$4: {
            const _bind$13 = _M0FP28Cici02216cnaddr19leading__prefecture(source, i);
            if (_bind$13 === undefined) {
              break _L$4;
            } else {
              const _Some = _bind$13;
              const _old = _Some;
              if (usual === undefined) {
                first = _old;
              } else {
                const _Some$2 = usual;
                const _now = _Some$2;
                const _p$4 = _old.choice.region.adcode;
                const _p$5 = _now.choice.region.adcode;
                if (!(_p$4 === _p$5)) {
                  first = _old;
                } else {
                  break _L$4;
                }
              }
            }
            break _L$3;
          }
          first = usual;
        }
        if (first === undefined) {
          break _L$2;
        } else {
          const _Some = first;
          const _reading = _Some;
          const draft = _M0MP28Cici02216cnaddr5Draft3new();
          _M0MP28Cici02216cnaddr5Draft6accept(draft, source, i, _reading);
          return { _0: draft, _1: _M0MP28Cici02216cnaddr5Draft9read__run(draft, source, _reading.end) };
        }
      }
      _tmp$7 = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return undefined;
}
function _M0FP28Cici02216cnaddr13parse_2einner(text, hints, gazetteer) {
  const source = _M0MP28Cici02216cnaddr6Source3new(text, hints, gazetteer);
  const _bind$12 = _M0FP28Cici02216cnaddr13next__address(source, 0);
  if (_bind$12 === undefined) {
    return _M0MP28Cici02216cnaddr5Draft6finish(_M0MP28Cici02216cnaddr5Draft3new(), _M0MPC16string10StringView9to__owned(text), true);
  } else {
    const _Some = _bind$12;
    const _x = _Some;
    const _draft = _x._0;
    const _end = _x._1;
    return _M0MP28Cici02216cnaddr5Draft6finish(_draft, _M0MP28Cici02216cnaddr6Source5slice(source, _end, source.chars.len), true);
  }
}
function _M0FP28Cici02216cnaddr5parse(text, hints$46$opt, gazetteer$46$opt) {
  let hints;
  if (hints$46$opt === undefined) {
    const _bind$12 = [];
    hints = _M0MPB3Map3MapGssE(new _M0TPB9ArrayViewGUssEE(_bind$12, 0, 0), undefined);
  } else {
    const _Some = hints$46$opt;
    hints = _Some;
  }
  let gazetteer;
  if (gazetteer$46$opt === undefined) {
    gazetteer = _M0FP28Cici02216cnaddr19standard__gazetteer;
  } else {
    const _Some = gazetteer$46$opt;
    gazetteer = _Some;
  }
  return _M0FP28Cici02216cnaddr13parse_2einner(text, hints, gazetteer);
}
function _M0FP28Cici02216cnaddr15extract_2einner(text, hints, gazetteer) {
  const source = _M0MP28Cici02216cnaddr6Source3new(text, hints, gazetteer);
  const results = new _M0TPB5ArrayGRP28Cici02216cnaddr7AddressE([], 0);
  let _tmp$7 = 0;
  while (true) {
    const from = _tmp$7;
    const _bind$12 = _M0FP28Cici02216cnaddr13next__address(source, from);
    if (_bind$12 === undefined) {
      break;
    } else {
      const _Some = _bind$12;
      const _x = _Some;
      const _draft = _x._0;
      const _end = _x._1;
      _M0MPC15array5Array4pushGRP28Cici02216cnaddr5AliasE(results, _M0MP28Cici02216cnaddr5Draft6finish(_draft, "", false));
      _tmp$7 = _end;
      continue;
    }
  }
  return results;
}
function _M0FP28Cici02216cnaddr7extract(text, hints$46$opt, gazetteer$46$opt) {
  let hints;
  if (hints$46$opt === undefined) {
    const _bind$12 = [];
    hints = _M0MPB3Map3MapGssE(new _M0TPB9ArrayViewGUssEE(_bind$12, 0, 0), undefined);
  } else {
    const _Some = hints$46$opt;
    hints = _Some;
  }
  let gazetteer;
  if (gazetteer$46$opt === undefined) {
    gazetteer = _M0FP28Cici02216cnaddr19standard__gazetteer;
  } else {
    const _Some = gazetteer$46$opt;
    gazetteer = _Some;
  }
  return _M0FP28Cici02216cnaddr15extract_2einner(text, hints, gazetteer);
}
function _M0MP28Cici02216cnaddr6Region10full__name(self) {
  const out$4 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _bind$12 = _M0MP28Cici02216cnaddr6Region4path(self);
  const _bind$13 = _bind$12.len;
  const _bind$14 = _bind$12.buf;
  let _tmp$7 = 0;
  while (true) {
    const _ = _tmp$7;
    if (_ < _bind$13) {
      const region = _bind$14[_];
      const _p$4 = region.name;
      out$4.val = `${out$4.val}${_p$4}`;
      _tmp$7 = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return out$4.val;
}
function _M0FP28Cici02216cnaddr10successors(adcode) {
  const _bind$12 = _M0FP28Cici02216cnaddr17normalize__adcode(adcode);
  if (_bind$12 === undefined) {
    return new _M0TPB5ArrayGRP28Cici02216cnaddr6RegionE([], 0);
  } else {
    const _Some = _bind$12;
    const _code = _Some;
    const _bind$13 = _M0FP28Cici02216cnaddr6lookup(new _M0TPC16string10StringView(_code, 0, _code.length));
    if (_bind$13 === undefined) {
    } else {
      const _Some$2 = _bind$13;
      const _region = _Some$2;
      return new _M0TPB5ArrayGRP28Cici02216cnaddr6RegionE([_region], 1);
    }
    const found = new _M0TPB5ArrayGRP28Cici02216cnaddr6RegionE([], 0);
    const _bind$14 = _M0MPB3Map16get__or__defaultGsRPB5ArrayGiEE(_M0FP28Cici02216cnaddr17retired__by__code, _code, new _M0TPB5ArrayGiE([], 0));
    const _bind$15 = _bind$14.len;
    const _bind$16 = _bind$14.buf;
    let _tmp$7 = 0;
    while (true) {
      const _ = _tmp$7;
      if (_ < _bind$15) {
        const i = _bind$16[_];
        if (i < 0 || i >= _M0FP28Cici02216cnaddr16retired__records.len) {
          $panic();
        }
        const record = _M0FP28Cici02216cnaddr16retired__records.buf[i];
        let regions;
        const _p$4 = record.parts;
        if (_p$4.len === 0) {
          regions = new _M0TPB5ArrayGRP28Cici02216cnaddr6RegionE([record.target], 1);
        } else {
          regions = record.parts;
        }
        const _bind$17 = regions.len;
        const _bind$18 = regions.buf;
        let _tmp$8 = 0;
        while (true) {
          const _$2 = _tmp$8;
          if (_$2 < _bind$17) {
            const region = _bind$18[_$2];
            let _tmp$9;
            let _p$5;
            _L$2: {
              _L$3: {
                const _p$6 = found.len;
                const _p$7 = found.buf;
                let _tmp$10 = 0;
                while (true) {
                  const _p$8 = _tmp$10;
                  if (_p$8 < _p$6) {
                    const _p$9 = _p$7[_p$8];
                    if (_p$9.adcode === region.adcode) {
                      _p$5 = true;
                      break _L$3;
                    }
                    _tmp$10 = _p$8 + 1 | 0;
                    continue;
                  } else {
                    break;
                  }
                }
                _tmp$9 = false;
                break _L$2;
              }
              _tmp$9 = _p$5;
            }
            if (!_tmp$9) {
              _M0MPC15array5Array4pushGRP28Cici02216cnaddr5AliasE(found, region);
            }
            _tmp$8 = _$2 + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        _tmp$7 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    return found;
  }
}
function _M0MP28Cici02216cnaddr9Gazetteer12with__places(self, places) {
  const by_code = _M0MPB3Map4copyGsRP28Cici02216cnaddr6RegionE(self.by_code);
  const _bind$12 = places.len;
  const _bind$13 = places.buf;
  let _tmp$7 = 0;
  while (true) {
    const _ = _tmp$7;
    if (_ < _bind$12) {
      const place = _bind$13[_];
      const adcode = place.adcode;
      let _tmp$8;
      if (adcode.length !== 9) {
        _tmp$8 = true;
      } else {
        const _p$4 = _M0MPC16string6String4iter(adcode);
        let _tmp$9;
        while (true) {
          const _p$5 = _M0MPB4Iter4nextGcE(_p$4);
          if (_p$5 === -1) {
            _tmp$9 = true;
            break;
          } else {
            const _p$6 = _p$5;
            const _p$7 = _p$6;
            if (_p$7 >= 48 && _p$7 <= 57) {
            } else {
              _tmp$9 = false;
              break;
            }
            continue;
          }
        }
        _tmp$8 = !_tmp$9;
      }
      if (_tmp$8) {
        return new _M0DTPC16result6ResultGRP28Cici02216cnaddr9GazetteerRP28Cici02216cnaddr10PlaceErrorE3Err(new _M0DTPC15error5Error46Cici0221_2fcnaddr_2ePlaceError_2eMalformedCode(adcode));
      }
      const _bind$14 = adcode.length;
      const _bind$15 = _M0MPC16string6String28unsafe__clamp__start__offset(adcode, 0, _bind$14, 0);
      const _bind$16 = _M0MPC16string6String26unsafe__clamp__end__offset(adcode, 0, _bind$15, _bind$14, 6);
      const _bind$17 = _M0FP28Cici02216cnaddr6lookup(new _M0TPC16string10StringView(adcode, _bind$15, _bind$16));
      if (_bind$17 === undefined) {
        return new _M0DTPC16result6ResultGRP28Cici02216cnaddr9GazetteerRP28Cici02216cnaddr10PlaceErrorE3Err(new _M0DTPC15error5Error46Cici0221_2fcnaddr_2ePlaceError_2eUnknownParent(adcode));
      }
      if (place.name.length === 0) {
        return new _M0DTPC16result6ResultGRP28Cici02216cnaddr9GazetteerRP28Cici02216cnaddr10PlaceErrorE3Err(new _M0DTPC15error5Error42Cici0221_2fcnaddr_2ePlaceError_2eEmptyName(adcode));
      }
      _M0MPB3Map3setGsRP28Cici02216cnaddr6RegionE(by_code, adcode, new _M0TP28Cici02216cnaddr6Region(adcode, place.name, 3, _M0DTPC16option6OptionGdE4None__, _M0DTPC16option6OptionGdE4None__));
      _tmp$7 = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const trie = _M0MP28Cici02216cnaddr8TrieNode3new();
  const _it$4 = _M0MPB3Map5iter2GsRP28Cici02216cnaddr6RegionE(by_code);
  while (true) {
    const _bind$14 = _M0MPB5Iter24nextGsRP28Cici02216cnaddr6RegionE(_it$4);
    if (_bind$14 === undefined) {
      break;
    } else {
      const _Some = _bind$14;
      const _x = _Some;
      const _region = _x._1;
      _M0MP28Cici02216cnaddr8TrieNode6insert(trie, _region.name, new _M0TP28Cici02216cnaddr9NameEntry(_region, 3, undefined, new _M0TPB5ArrayGRP28Cici02216cnaddr6RegionE([], 0)));
      continue;
    }
  }
  return new _M0DTPC16result6ResultGRP28Cici02216cnaddr9GazetteerRP28Cici02216cnaddr10PlaceErrorE2Ok(new _M0TP28Cici02216cnaddr9Gazetteer(trie, by_code, !(by_code.size === 0)));
}
function _M0MP28Cici02216cnaddr7Address6region(self) {
  let r;
  _L$2: {
    const _x = self.town;
    if (_x === undefined) {
      const _x$2 = self.county;
      if (_x$2 === undefined) {
        const _x$3 = self.city;
        if (_x$3 === undefined) {
          const _x$4 = self.province;
          if (_x$4 === undefined) {
            return undefined;
          } else {
            const _Some = _x$4;
            const _r = _Some;
            r = _r;
            break _L$2;
          }
        } else {
          const _Some = _x$3;
          const _r = _Some;
          r = _r;
          break _L$2;
        }
      } else {
        const _Some = _x$2;
        const _r = _Some;
        r = _r;
        break _L$2;
      }
    } else {
      const _Some = _x;
      const _r = _Some;
      r = _r;
      break _L$2;
    }
  }
  return r;
}
function _M0MP28Cici02216cnaddr7Address6format(self) {
  const _bind$12 = _M0MP28Cici02216cnaddr7Address6region(self);
  if (_bind$12 === undefined) {
    return self.detail;
  } else {
    const _Some = _bind$12;
    const _region = _Some;
    const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    _M0MPB13StringBuilder13write__objectGsE(_string_builder, _M0MP28Cici02216cnaddr6Region10full__name(_region));
    _M0MPB13StringBuilder13write__objectGsE(_string_builder, self.detail);
    return _string_builder.val;
  }
}
function _M0FP38Cici02216cnaddr5towns11all__places() {
  const places = new _M0TPB5ArrayGRP28Cici02216cnaddr5PlaceE([], 0);
  const _it$4 = _M0MPC16string6String5split(_M0FP38Cici02216cnaddr5towns12towns__table, _M0FP38Cici02216cnaddr5towns11all__placesN6recordS4599);
  while (true) {
    const _bind$12 = _M0MPB4Iter4nextGUsRPC14json4JsonEE(_it$4);
    if (_bind$12 === undefined) {
      break;
    } else {
      const _Some = _bind$12;
      const _line = _Some;
      const _bind$13 = _M0MPC16string10StringView11split__once(_line, _M0FP38Cici02216cnaddr5towns11all__placesN6recordS4600);
      if (_bind$13 === undefined) {
        continue;
      } else {
        const _Some$2 = _bind$13;
        const _x = _Some$2;
        const _county = _x._0;
        const _towns = _x._1;
        const _it$5 = _M0MPC16string10StringView5split(_towns, _M0FP38Cici02216cnaddr5towns11all__placesN6recordS4601);
        while (true) {
          const _bind$14 = _M0MPB4Iter4nextGUsRPC14json4JsonEE(_it$5);
          if (_bind$14 === undefined) {
            break;
          } else {
            const _Some$3 = _bind$14;
            const _town = _Some$3;
            if ((_town.end - _town.start | 0) > 3) {
              const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
              _M0MPB13StringBuilder13write__objectGRPC16string10StringViewE(_string_builder, _county);
              const _bind$15 = _town.str;
              const _bind$16 = _town.start;
              const _bind$17 = _town.end;
              const _bind$18 = _M0MPC16string6String28unsafe__clamp__start__offset(_bind$15, _bind$16, _bind$17, 0);
              const _bind$19 = _M0MPC16string6String26unsafe__clamp__end__offset(_bind$15, _bind$16, _bind$18, _bind$17, 3);
              _M0MPB13StringBuilder13write__objectGRPC16string10StringViewE(_string_builder, new _M0TPC16string10StringView(_bind$15, _bind$18, _bind$19));
              const _tmp$7 = _string_builder.val;
              const _bind$20 = _town.str;
              const _bind$21 = _town.start;
              const _bind$22 = _town.end;
              const _bind$23 = _M0MPC16string6String28unsafe__clamp__start__offset(_bind$20, _bind$21, _bind$22, 3);
              _M0MPC15array5Array4pushGRP28Cici02216cnaddr5AliasE(places, new _M0TP28Cici02216cnaddr5Place(_tmp$7, _M0MPC16string10StringView9to__owned(new _M0TPC16string10StringView(_bind$20, _bind$23, _bind$22))));
            }
            continue;
          }
        }
      }
      continue;
    }
  }
  return places;
}
function _M0FP38Cici02216cnaddr3web12region__json(region) {
  const _p$4 = region.adcode;
  const _tmp$7 = { _0: "adcode", _1: new _M0DTPC14json4Json6String(_p$4) };
  const _p$5 = region.name;
  const _tmp$8 = { _0: "name", _1: new _M0DTPC14json4Json6String(_p$5) };
  const _p$6 = _M0MP28Cici02216cnaddr6Region10full__name(region);
  const _bind$12 = [_tmp$7, _tmp$8, { _0: "full_name", _1: new _M0DTPC14json4Json6String(_p$6) }, { _0: "level", _1: _M0IP28Cici02216cnaddr5LevelPC14json6ToJson8to__json(region.level) }];
  const _p$7 = _M0MPB3Map3MapGsRPC14json4JsonE(new _M0TPB9ArrayViewGUsRPC14json4JsonEE(_bind$12, 0, 4), undefined);
  return new _M0DTPC14json4Json6Object(_p$7);
}
function _M0FP38Cici02216cnaddr3web16optional__region(region) {
  if (region === undefined) {
    return _M0DTPC14json4Json4Null__;
  } else {
    const _Some = region;
    const _r = _Some;
    return _M0FP38Cici02216cnaddr3web12region__json(_r);
  }
}
function _M0FP38Cici02216cnaddr3web13address__json(address) {
  const _p$4 = address.mentions;
  const _p$5 = _M0MPC15array5Array20unsafe__make__uninitGRP28Cici02216cnaddr9NameMatchE(_p$4.len);
  const _p$6 = _p$4.len;
  const _p$7 = _p$4.buf;
  let _tmp$7 = 0;
  while (true) {
    const _p$8 = _tmp$7;
    if (_p$8 < _p$6) {
      const _p$9 = _p$7[_p$8];
      const _p$10 = _p$9.former;
      let _p$11;
      if (_p$10 === undefined) {
        _p$11 = _M0DTPC14json4Json4Null__;
      } else {
        const _p$12 = _p$10;
        const _p$13 = _p$12;
        const _p$14 = _p$13.name;
        const _tmp$8 = { _0: "name", _1: new _M0DTPC14json4Json6String(_p$14) };
        const _p$15 = _p$13.adcode;
        const _p$16 = [_tmp$8, { _0: "adcode", _1: new _M0DTPC14json4Json6String(_p$15) }, { _0: "from", _1: _M0IPC13int3IntPC14json6ToJson8to__json(_p$13.from) }, { _0: "until", _1: _M0IPC13int3IntPC14json6ToJson8to__json(_p$13.until) }];
        const _p$17 = _M0MPB3Map3MapGsRPC14json4JsonE(new _M0TPB9ArrayViewGUsRPC14json4JsonEE(_p$16, 0, 4), undefined);
        _p$11 = new _M0DTPC14json4Json6Object(_p$17);
      }
      const _p$12 = _p$9.text;
      const _p$13 = [{ _0: "text", _1: new _M0DTPC14json4Json6String(_p$12) }, { _0: "start", _1: _M0IPC13int3IntPC14json6ToJson8to__json(_p$9.start) }, { _0: "end", _1: _M0IPC13int3IntPC14json6ToJson8to__json(_p$9.end) }, { _0: "former", _1: _p$11 }];
      const _p$14 = _M0MPB3Map3MapGsRPC14json4JsonE(new _M0TPB9ArrayViewGUsRPC14json4JsonEE(_p$13, 0, 4), undefined);
      const _p$15 = new _M0DTPC14json4Json6Object(_p$14);
      _p$5.buf[_p$8] = _p$15;
      _tmp$7 = _p$8 + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const mentions = _p$5;
  const _p$8 = address.alternatives;
  const _p$9 = _M0MPC15array5Array20unsafe__make__uninitGRP28Cici02216cnaddr9NameMatchE(_p$8.len);
  const _p$10 = _p$8.len;
  const _p$11 = _p$8.buf;
  let _tmp$8 = 0;
  while (true) {
    const _p$12 = _tmp$8;
    if (_p$12 < _p$10) {
      const _p$13 = _p$11[_p$12];
      const _p$14 = _M0FP38Cici02216cnaddr3web12region__json(_p$13);
      _p$9.buf[_p$12] = _p$14;
      _tmp$8 = _p$12 + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const alternatives = _p$9;
  const _tmp$9 = { _0: "province", _1: _M0FP38Cici02216cnaddr3web16optional__region(address.province) };
  const _tmp$10 = { _0: "city", _1: _M0FP38Cici02216cnaddr3web16optional__region(address.city) };
  const _tmp$11 = { _0: "county", _1: _M0FP38Cici02216cnaddr3web16optional__region(address.county) };
  const _tmp$12 = { _0: "town", _1: _M0FP38Cici02216cnaddr3web16optional__region(address.town) };
  const _tmp$13 = { _0: "region", _1: _M0FP38Cici02216cnaddr3web16optional__region(_M0MP28Cici02216cnaddr7Address6region(address)) };
  const _p$12 = address.detail;
  const _tmp$14 = { _0: "detail", _1: new _M0DTPC14json4Json6String(_p$12) };
  const _p$13 = _M0MP28Cici02216cnaddr7Address6format(address);
  const _bind$12 = [_tmp$9, _tmp$10, _tmp$11, _tmp$12, _tmp$13, _tmp$14, { _0: "formatted", _1: new _M0DTPC14json4Json6String(_p$13) }, { _0: "mentions", _1: _M0IPC15array5ArrayPC14json6ToJson8to__jsonGRPC14json4JsonE(mentions) }, { _0: "alternatives", _1: _M0IPC15array5ArrayPC14json6ToJson8to__jsonGRPC14json4JsonE(alternatives) }];
  const _p$14 = _M0MPB3Map3MapGsRPC14json4JsonE(new _M0TPB9ArrayViewGUsRPC14json4JsonEE(_bind$12, 0, 9), undefined);
  return new _M0DTPC14json4Json6Object(_p$14);
}
function _M0FP38Cici02216cnaddr3web5parse(text, with_towns, every) {
  const gazetteer = with_towns ? _M0FP38Cici02216cnaddr5towns11with__towns : _M0FP28Cici02216cnaddr19standard__gazetteer;
  const addresses = every ? _M0FP28Cici02216cnaddr7extract(new _M0TPC16string10StringView(text, 0, text.length), undefined, gazetteer) : new _M0TPB5ArrayGRP28Cici02216cnaddr7AddressE([_M0FP28Cici02216cnaddr5parse(new _M0TPC16string10StringView(text, 0, text.length), undefined, gazetteer)], 1);
  const _p$4 = _M0MPC15array5Array20unsafe__make__uninitGRP28Cici02216cnaddr9NameMatchE(addresses.len);
  const _p$5 = addresses.len;
  const _p$6 = addresses.buf;
  let _tmp$7 = 0;
  while (true) {
    const _p$7 = _tmp$7;
    if (_p$7 < _p$5) {
      const _p$8 = _p$6[_p$7];
      const _p$9 = _M0FP38Cici02216cnaddr3web13address__json(_p$8);
      _p$4.buf[_p$7] = _p$9;
      _tmp$7 = _p$7 + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const items = _p$4;
  return _M0MPC14json4Json17stringify_2einner(_M0IPC15array5ArrayPC14json6ToJson8to__jsonGRPC14json4JsonE(items), false, 0, undefined);
}
function _M0FP38Cici02216cnaddr3web10successors(adcode) {
  const _p$4 = _M0FP28Cici02216cnaddr10successors(new _M0TPC16string10StringView(adcode, 0, adcode.length));
  const _p$5 = _M0MPC15array5Array20unsafe__make__uninitGRP28Cici02216cnaddr9NameMatchE(_p$4.len);
  const _p$6 = _p$4.len;
  const _p$7 = _p$4.buf;
  let _tmp$7 = 0;
  while (true) {
    const _p$8 = _tmp$7;
    if (_p$8 < _p$6) {
      const _p$9 = _p$7[_p$8];
      const _p$10 = _M0FP38Cici02216cnaddr3web12region__json(_p$9);
      _p$5.buf[_p$8] = _p$10;
      _tmp$7 = _p$8 + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const regions = _p$5;
  return _M0MPC14json4Json17stringify_2einner(_M0IPC15array5ArrayPC14json6ToJson8to__jsonGRPC14json4JsonE(regions), false, 0, undefined);
}
export { _M0FP38Cici02216cnaddr3web5parse as parse, _M0FP38Cici02216cnaddr3web10successors as successors }
