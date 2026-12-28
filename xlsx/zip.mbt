///|
/// The table of the CRC-32 that zip archives use (polynomial 0xEDB88320,
/// reflected), one entry per byte value.
let crc_table : FixedArray[UInt32] = {
  let table : FixedArray[UInt32] = FixedArray::make(256, 0)
  for n in 0..<256 {
    let mut c = n.reinterpret_as_uint()
    for _ in 0..<8 {
      c = if (c & 1) != 0 { 0xEDB88320U ^ (c >> 1) } else { c >> 1 }
    }
    table[n] = c
  }
  table
}

///|
/// The CRC-32 checksum of `data`, as zip archives, PNG and gzip use it.
///
/// ```mbt check
/// test {
///   inspect(@xlsx.checksum(b"123456789"), content="3421780262")
/// }
/// ```
pub fn checksum(data : Bytes) -> UInt32 {
  let mut crc = 0xFFFFFFFFU
  for byte in data {
    let index = ((crc ^ byte.to_uint()) & 0xFF).reinterpret_as_int()
    crc = crc_table[index] ^ (crc >> 8)
  }
  crc ^ 0xFFFFFFFFU
}

///|
/// One file of an archive: its path and its content.
priv struct File {
  path : Bytes
  data : Bytes
  crc : UInt32
  /// Where its local header begins in the archive.
  offset : UInt32
}

///|
/// The version of the zip format the archive needs: 2.0.
const ZIP_VERSION : UInt16 = 20

///|
/// The flag that says paths are UTF-8.
const UTF8_PATHS : UInt16 = 0x0800

///|
/// 1980-01-01, the earliest date the format can write. The archive
/// carries no clock time, so that the same sheets give the same bytes.
const DOS_DATE : UInt16 = 0x21

///|
/// Writes what a local header and a directory entry have in common,
/// from the version needed to the lengths of the path and the extra
/// field.
fn write_common(out : @buffer.Buffer, file : File) -> Unit {
  let size = file.data.length().reinterpret_as_uint()
  out.write_uint16_le(ZIP_VERSION)
  out.write_uint16_le(UTF8_PATHS)
  // Stored as it is, without compression.
  out.write_uint16_le(0)
  // Time, then date.
  out.write_uint16_le(0)
  out.write_uint16_le(DOS_DATE)
  out.write_uint_le(file.crc)
  out.write_uint_le(size)
  out.write_uint_le(size)
  out.write_uint16_le(file.path.length().to_uint16())
  out.write_uint16_le(0)
}

///|
/// A zip archive of the given files, stored without compression. The
/// files of a spreadsheet are small, and an archive without compression
/// needs no more than a checksum to write.
fn archive(files : Array[(String, String)]) -> Bytes {
  let out = @buffer.Buffer()
  let written : Array[File] = []
  for pair in files {
    let data = @utf8.encode(pair.1)
    let file = {
      path: @utf8.encode(pair.0),
      data,
      crc: checksum(data),
      offset: out.length().reinterpret_as_uint(),
    }
    // Local file header.
    out.write_uint_le(0x04034B50U)
    write_common(out, file)
    out.write_bytesview(file.path)
    out.write_bytesview(file.data)
    written.push(file)
  }
  let directory_start = out.length()
  for file in written {
    // Central directory entry.
    out.write_uint_le(0x02014B50U)
    // Made by the same version.
    out.write_uint16_le(ZIP_VERSION)
    write_common(out, file)
    // Comment length, disk number, internal attributes.
    out.write_uint16_le(0)
    out.write_uint16_le(0)
    out.write_uint16_le(0)
    // External attributes.
    out.write_uint_le(0)
    out.write_uint_le(file.offset)
    out.write_bytesview(file.path)
  }
  let directory_size = out.length() - directory_start
  // End of central directory.
  out.write_uint_le(0x06054B50U)
  out.write_uint16_le(0)
  out.write_uint16_le(0)
  out.write_uint16_le(written.length().to_uint16())
  out.write_uint16_le(written.length().to_uint16())
  out.write_uint_le(directory_size.reinterpret_as_uint())
  out.write_uint_le(directory_start.reinterpret_as_uint())
  out.write_uint16_le(0)
  out.to_bytes()
}
