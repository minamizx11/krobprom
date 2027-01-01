export interface PageRangeParseResult {
  valid: boolean;
  pages: number[]; // 1-based unique page numbers in user order
  error?: string;
}

/**
 * Parse a 1-based page range string such as "1-3, 5, 7-8" against totalPages.
 * - Deduplicates repeated page numbers while preserving order
 * - Validates bounds (1..totalPages) and rejects reversed ranges (e.g. "5-2")
 */
export function parsePdfPageRange(
  raw: string,
  totalPages: number
): PageRangeParseResult {
  const trimmed = raw.trim();
  if (!trimmed) {
    return {
      valid: false,
      pages: [],
      error: "กรุณาระบุเลขหน้าหรือช่วงหน้าที่ต้องการแยก เช่น 1-3, 5",
    };
  }

  if (!Number.isInteger(totalPages) || totalPages < 1) {
    return {
      valid: false,
      pages: [],
      error: "จำนวนหน้าของไฟล์ PDF ไม่ถูกต้อง",
    };
  }

  const tokens = trimmed.split(",").map((t) => t.trim());
  const seen = new Set<number>();
  const pages: number[] = [];

  for (const token of tokens) {
    if (!token) {
      return {
        valid: false,
        pages: [],
        error: "พบรูปแบบเครื่องหมายจุลภาค (,) ว่างเปล่า กรุณาตรวจสอบอีกครั้ง",
      };
    }

    if (token.includes("-")) {
      const parts = token.split("-").map((p) => p.trim());
      if (parts.length !== 2 || !/^\d+$/.test(parts[0]) || !/^\d+$/.test(parts[1])) {
        return {
          valid: false,
          pages: [],
          error: `รูปแบบช่วงหน้า "${token}" ไม่ถูกต้อง (ตัวอย่างที่ถูก: 1-3)`,
        };
      }
      const start = Number(parts[0]);
      const end = Number(parts[1]);

      if (start < 1 || end < 1 || start > totalPages || end > totalPages) {
        return {
          valid: false,
          pages: [],
          error: `ช่วงหน้า "${token}" อยู่นอกขอบเขตของเอกสาร (มีทั้งหมด ${totalPages} หน้า)`,
        };
      }
      if (start > end) {
        return {
          valid: false,
          pages: [],
          error: `ช่วงหน้า "${token}" ไม่ถูกต้อง (เลขเริ่มต้นต้องน้อยกว่าหรือเท่ากับเลขสิ้นสุด)`,
        };
      }

      for (let p = start; p <= end; p++) {
        if (!seen.has(p)) {
          seen.add(p);
          pages.push(p);
        }
      }
    } else {
      if (!/^\d+$/.test(token)) {
        return {
          valid: false,
          pages: [],
          error: `เลขหน้า "${token}" ไม่ใช่ตัวเลขจำนวนเต็มบวก`,
        };
      }
      const pageNum = Number(token);
      if (pageNum < 1 || pageNum > totalPages) {
        return {
          valid: false,
          pages: [],
          error: `หน้าที่ ${pageNum} เกินจำนวนหน้าทั้งหมดของเอกสาร (${totalPages} หน้า)`,
        };
      }
      if (!seen.has(pageNum)) {
        seen.add(pageNum);
        pages.push(pageNum);
      }
    }
  }

  return { valid: true, pages };
}
