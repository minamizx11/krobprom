export interface ExifInspectionResult {
  format: "jpeg" | "png" | "webp" | "unknown";
  hasExif: boolean;
  hasGpsTag: boolean;
  summary: string;
}

/**
 * Pure TypeScript offline scanner for JPEG APP1 ("Exif\0\0") and GPS IFD Pointer Tag (0x8825),
 * plus PNG eXIf/tEXt/iTXt chunks and WebP EXIF chunk detection.
 */
export function inspectImageMetadata(
  buffer: ArrayBuffer,
  mimeType: string
): ExifInspectionResult {
  const bytes = new Uint8Array(buffer);
  const view = new DataView(buffer);

  // 1. JPEG check (SOI 0xFFD8)
  if (bytes.length >= 4 && bytes[0] === 0xff && bytes[1] === 0xd8) {
    let offset = 2;
    let hasExif = false;
    let hasGpsTag = false;

    while (offset + 4 <= bytes.length) {
      if (bytes[offset] !== 0xff) break;
      const marker = bytes[offset + 1];
      // SOS (Start of Scan 0xDA) or EOI (0xD9) -> stop scanning headers
      if (marker === 0xda || marker === 0xd9) break;
      // Standalone markers without length
      if (marker === 0x01 || (marker >= 0xd0 && marker <= 0xd7)) {
        offset += 2;
        continue;
      }

      const segmentLength = view.getUint16(offset + 2, false);
      if (segmentLength < 2 || offset + 2 + segmentLength > bytes.length) {
        break;
      }

      // APP1 marker (0xE1) -> check "Exif\0\0"
      if (marker === 0xe1 && segmentLength >= 16) {
        const headerStart = offset + 4;
        const isExifHeader =
          bytes[headerStart] === 0x45 && // E
          bytes[headerStart + 1] === 0x78 && // x
          bytes[headerStart + 2] === 0x69 && // i
          bytes[headerStart + 3] === 0x66 && // f
          bytes[headerStart + 4] === 0x00 &&
          bytes[headerStart + 5] === 0x00;

        if (isExifHeader) {
          hasExif = true;
          const tiffStart = headerStart + 6;
          if (tiffStart + 8 <= offset + 2 + segmentLength) {
            const littleEndian =
              bytes[tiffStart] === 0x49 && bytes[tiffStart + 1] === 0x49; // "II"
            const bigEndian =
              bytes[tiffStart] === 0x4d && bytes[tiffStart + 1] === 0x4d; // "MM"

            if (littleEndian || bigEndian) {
              const firstIfdOffset = view.getUint32(tiffStart + 4, littleEndian);
              const ifd0Pos = tiffStart + firstIfdOffset;
              if (ifd0Pos + 2 <= offset + 2 + segmentLength) {
                const entryCount = view.getUint16(ifd0Pos, littleEndian);
                for (let i = 0; i < entryCount; i++) {
                  const entryPos = ifd0Pos + 2 + i * 12;
                  if (entryPos + 12 > offset + 2 + segmentLength) break;
                  const tagId = view.getUint16(entryPos, littleEndian);
                  if (tagId === 0x8825) {
                    hasGpsTag = true;
                    break;
                  }
                }
              }
            }
          }
        }
      }

      offset += 2 + segmentLength;
    }

    return {
      format: "jpeg",
      hasExif,
      hasGpsTag,
      summary: hasGpsTag
        ? "ตรวจพบข้อมูล EXIF และพิกัด GPS (Tag 0x8825) แฝงอยู่ในไฟล์ภาพนี้!"
        : hasExif
          ? "ตรวจพบข้อมูล EXIF (เช่น รุ่นกล้อง/เวลาถ่าย) แต่ไม่พบพิกัด GPS Tag"
          : "ไม่พบข้อมูล EXIF/APP1 ในไฟล์ JPEG นี้ (สามารถล้างซ้ำเพื่อความมั่นใจได้)",
    };
  }

  // 2. PNG check (89 50 4E 47)
  if (
    bytes.length >= 16 &&
    bytes[0] === 0x89 &&
    bytes[1] === 0x50 &&
    bytes[2] === 0x4e &&
    bytes[3] === 0x47
  ) {
    let offset = 8;
    let hasExif = false;
    while (offset + 12 <= bytes.length) {
      const length = view.getUint32(offset, false);
      const chunkType = String.fromCharCode(
        bytes[offset + 4],
        bytes[offset + 5],
        bytes[offset + 6],
        bytes[offset + 7]
      );
      if (chunkType === "eXIf" || chunkType === "tEXt" || chunkType === "iTXt") {
        hasExif = true;
        break;
      }
      if (chunkType === "IEND") break;
      offset += 12 + length;
    }
    return {
      format: "png",
      hasExif,
      hasGpsTag: false,
      summary: hasExif
        ? "ตรวจพบ Metadata chunk (eXIf/tEXt/iTXt) ในไฟล์ PNG นี้"
        : "ไม่พบ Metadata chunk หลักในไฟล์ PNG นี้",
    };
  }

  // 3. WebP check ("RIFF....WEBP")
  if (mimeType === "image/webp" || (bytes.length >= 12 && bytes[0] === 0x52 && bytes[8] === 0x57)) {
    const textSlice = new TextDecoder("latin1").decode(
      bytes.subarray(0, Math.min(bytes.length, 65536))
    );
    const hasExif = textSlice.includes("EXIF") || textSlice.includes("Exif\0\0");
    return {
      format: "webp",
      hasExif,
      hasGpsTag: false,
      summary: hasExif
        ? "ตรวจพบข้อมูล EXIF แฝงอยู่ในไฟล์ WebP นี้"
        : "ไม่พบส่วนหัว EXIF ในไฟล์ WebP นี้",
    };
  }

  return {
    format: "unknown",
    hasExif: false,
    hasGpsTag: false,
    summary: "พร้อมล้าง Metadata ด้วยการสร้างภาพใหม่ผ่าน Canvas",
  };
}
