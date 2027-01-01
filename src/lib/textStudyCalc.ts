/**
 * Pure Node-safe Text, Language & Study Utilities (Wave 9: Tools #71–80)
 * Zero DOM / Browser dependencies for Vitest Node testing.
 */

function round4(n: number): number {
  return Math.round((n + Number.EPSILON) * 10000) / 10000;
}

// ============================================================================
// 71. Clean Filename & URL Slug
// ============================================================================

export type CleanTextMode = "url-slug" | "filename" | "clean-spaces";

export function cleanSlugOrFilename(text: string, mode: CleanTextMode): string {
  const normalized = text.normalize("NFC").trim();
  if (!normalized) return "";

  if (mode === "clean-spaces") {
    return normalized
      .replace(/[ \t]+/g, " ")
      .replace(/\r\n/g, "\n")
      .replace(/\n{3,}/g, "\n\n")
      .trim();
  }

  // Strip OS-forbidden filename characters and control chars
  const withoutForbidden = normalized.replace(/[<>:"/\\|?*\x00-\x1F]+/g, " ");

  if (mode === "filename") {
    return withoutForbidden
      .replace(/\s+/g, "_")
      .replace(/_+/g, "_")
      .replace(/^[._]+|[._]+$/g, "");
  }

  // url-slug: keep Thai (U+0E00–U+0E7F), ASCII letters, digits, hyphens
  return withoutForbidden
    .toLowerCase()
    .replace(/[^a-z0-9\u0E00-\u0E7F\s-]+/g, " ")
    .replace(/[\s-]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

// ============================================================================
// 72. Line-by-Line LCS Text Diff
// ============================================================================

export interface DiffLine {
  type: "same" | "added" | "removed";
  text: string;
}

export interface LineDiffResult {
  lines: DiffLine[];
  sameCount: number;
  addedCount: number;
  removedCount: number;
}

export function computeLineDiff(textA: string, textB: string): LineDiffResult {
  const a = textA === "" ? [] : textA.replace(/\r\n/g, "\n").split("\n");
  const b = textB === "" ? [] : textB.replace(/\r\n/g, "\n").split("\n");

  const m = a.length;
  const n = b.length;

  // DP table for LCS length
  const dp: number[][] = Array.from({ length: m + 1 }, () =>
    new Array<number>(n + 1).fill(0)
  );

  for (let i = m - 1; i >= 0; i--) {
    for (let j = n - 1; j >= 0; j--) {
      if (a[i] === b[j]) {
        dp[i][j] = dp[i + 1][j + 1] + 1;
      } else {
        dp[i][j] = Math.max(dp[i + 1][j], dp[i][j + 1]);
      }
    }
  }

  const lines: DiffLine[] = [];
  let i = 0;
  let j = 0;
  let sameCount = 0;
  let addedCount = 0;
  let removedCount = 0;

  while (i < m && j < n) {
    if (a[i] === b[j]) {
      lines.push({ type: "same", text: a[i] });
      sameCount += 1;
      i += 1;
      j += 1;
    } else if (dp[i + 1][j] >= dp[i][j + 1]) {
      lines.push({ type: "removed", text: a[i] });
      removedCount += 1;
      i += 1;
    } else {
      lines.push({ type: "added", text: b[j] });
      addedCount += 1;
      j += 1;
    }
  }

  while (i < m) {
    lines.push({ type: "removed", text: a[i] });
    removedCount += 1;
    i += 1;
  }

  while (j < n) {
    lines.push({ type: "added", text: b[j] });
    addedCount += 1;
    j += 1;
  }

  return { lines, sameCount, addedCount, removedCount };
}

// ============================================================================
// 73. Deduplicate & Sort Line List
// ============================================================================

export interface DedupeOptions {
  trim?: boolean;
  ignoreCase?: boolean;
  removeEmpty?: boolean;
  sortOrder?: "none" | "asc" | "desc";
}

export interface DedupeResult {
  resultLines: string[];
  originalCount: number;
  uniqueCount: number;
  removedCount: number;
}

export function dedupeAndSortList(
  rawText: string,
  options: DedupeOptions = {}
): DedupeResult {
  const {
    trim = true,
    ignoreCase = false,
    removeEmpty = true,
    sortOrder = "none",
  } = options;

  if (!rawText) {
    return { resultLines: [], originalCount: 0, uniqueCount: 0, removedCount: 0 };
  }

  const rawLines = rawText.replace(/\r\n/g, "\n").split("\n");
  const originalCount = rawLines.length;

  const seen = new Set<string>();
  const unique: string[] = [];

  for (const line of rawLines) {
    const processed = trim ? line.trim() : line;
    if (removeEmpty && processed.length === 0) continue;
    const key = ignoreCase ? processed.toLowerCase() : processed;
    if (!seen.has(key)) {
      seen.add(key);
      unique.push(processed);
    }
  }

  if (sortOrder === "asc") {
    unique.sort((x, y) => x.localeCompare(y, "th"));
  } else if (sortOrder === "desc") {
    unique.sort((x, y) => y.localeCompare(x, "th"));
  }

  return {
    resultLines: unique,
    originalCount,
    uniqueCount: unique.length,
    removedCount: Math.max(0, originalCount - unique.length),
  };
}

// ============================================================================
// 74. RFC 4180 CSV <-> JSON Converter
// ============================================================================

export type ConvertResult =
  | { ok: true; output: string; rowCount: number }
  | { ok: false; error: string };

function parseCsvRows(csvText: string): string[][] {
  const rows: string[][] = [];
  let row: string[] = [];
  let field = "";
  let inQuotes = false;

  const text = csvText.replace(/^\uFEFF/, "").replace(/\r\n/g, "\n");

  for (let i = 0; i < text.length; i++) {
    const ch = text[i];

    if (inQuotes) {
      if (ch === '"') {
        if (text[i + 1] === '"') {
          field += '"';
          i += 1;
        } else {
          inQuotes = false;
        }
      } else {
        field += ch;
      }
    } else {
      if (ch === '"') {
        inQuotes = true;
      } else if (ch === ",") {
        row.push(field);
        field = "";
      } else if (ch === "\n") {
        row.push(field);
        rows.push(row);
        row = [];
        field = "";
      } else {
        field += ch;
      }
    }
  }

  if (inQuotes) {
    throw new Error("พบเครื่องหมายคำพูด (\") เปิดค้างไว้โดยไม่ปิด");
  }

  if (field.length > 0 || row.length > 0) {
    row.push(field);
    rows.push(row);
  }

  // Drop trailing completely empty row
  while (
    rows.length > 0 &&
    rows[rows.length - 1].length === 1 &&
    rows[rows.length - 1][0].trim() === ""
  ) {
    rows.pop();
  }

  return rows;
}

export function csvToJson(csvText: string): ConvertResult {
  if (!csvText.trim()) {
    return { ok: false, error: "กรุณาวางข้อมูล CSV ก่อนแปลง" };
  }
  try {
    const rows = parseCsvRows(csvText);
    if (rows.length < 2) {
      return {
        ok: false,
        error: "CSV ต้องมีอย่างน้อย 2 บรรทัด (หัวตาราง 1 บรรทัด และข้อมูลอย่างน้อย 1 แถว)",
      };
    }

    const headers = rows[0].map((h, idx) => h.trim() || `col_${idx + 1}`);
    const objects = rows.slice(1).map((r) => {
      const obj: Record<string, string> = {};
      headers.forEach((h, idx) => {
        obj[h] = r[idx] ?? "";
      });
      return obj;
    });

    return {
      ok: true,
      output: JSON.stringify(objects, null, 2),
      rowCount: objects.length,
    };
  } catch (err) {
    return {
      ok: false,
      error: err instanceof Error ? err.message : "รูปแบบ CSV ไม่ถูกต้อง",
    };
  }
}

function escapeCsvCell(val: unknown): string {
  const str =
    val === null || val === undefined
      ? ""
      : typeof val === "object"
      ? JSON.stringify(val)
      : String(val);
  if (/[",\n\r]/.test(str)) {
    return `"${str.replace(/"/g, '""')}"`;
  }
  return str;
}

export function jsonToCsv(jsonText: string): ConvertResult {
  if (!jsonText.trim()) {
    return { ok: false, error: "กรุณาวางข้อมูล JSON ก่อนแปลง" };
  }
  try {
    const parsed: unknown = JSON.parse(jsonText);
    if (!Array.isArray(parsed) || parsed.length === 0) {
      return {
        ok: false,
        error: "JSON ต้องเป็น Array ของ Object อย่างน้อย 1 รายการ เช่น [{\"name\": \"A\"}]",
      };
    }

    const keySet = new Set<string>();
    for (const item of parsed) {
      if (typeof item !== "object" || item === null || Array.isArray(item)) {
        return {
          ok: false,
          error: "สมาชิกทุกตัวใน JSON Array ต้องเป็น Object",
        };
      }
      for (const k of Object.keys(item as Record<string, unknown>)) {
        keySet.add(k);
      }
    }

    const headers = Array.from(keySet);
    const lines: string[] = [headers.map(escapeCsvCell).join(",")];

    for (const item of parsed) {
      const rec = item as Record<string, unknown>;
      lines.push(headers.map((h) => escapeCsvCell(rec[h])).join(","));
    }

    return {
      ok: true,
      output: lines.join("\n"),
      rowCount: parsed.length,
    };
  } catch {
    return { ok: false, error: "รูปแบบ JSON ไม่ถูกต้อง (กรุณาตรวจเครื่องหมายคำพูดและวงเล็บ)" };
  }
}

// ============================================================================
// 75. TCAS Score Calculator
// ============================================================================

export interface TcasSubjectInput {
  name: string;
  score: number;
  maxScore: number;
  weightPct: number;
}

export interface TcasResult {
  totalScore: number;
  totalWeightPct: number;
  isValidWeight: boolean;
  breakdown: Array<TcasSubjectInput & { weightedScore: number }>;
}

export function calculateTcasScore(items: TcasSubjectInput[]): TcasResult {
  let totalWeightPct = 0;
  let totalScore = 0;

  const breakdown = items.map((it) => {
    const maxS = it.maxScore > 0 ? it.maxScore : 100;
    const clampedScore = Math.max(0, Math.min(maxS, Number.isFinite(it.score) ? it.score : 0));
    const weight = Math.max(0, Number.isFinite(it.weightPct) ? it.weightPct : 0);
    const weightedScore = (clampedScore / maxS) * weight;

    totalWeightPct += weight;
    totalScore += weightedScore;

    return {
      ...it,
      score: clampedScore,
      maxScore: maxS,
      weightPct: weight,
      weightedScore: round4(weightedScore),
    };
  });

  return {
    totalScore: Math.round((totalScore + Number.EPSILON) * 1000) / 1000,
    totalWeightPct: Math.round((totalWeightPct + Number.EPSILON) * 100) / 100,
    isValidWeight: Math.abs(totalWeightPct - 100) < 0.01,
    breakdown,
  };
}

// ============================================================================
// 76. BigInt Number Base Converter (2 / 8 / 10 / 16)
// ============================================================================

export type NumberBase = 2 | 8 | 10 | 16;

export type BaseConvertResult =
  | { ok: true; bin: string; oct: string; dec: string; hex: string }
  | { ok: false; error: string };

const BASE_REGEX: Record<NumberBase, RegExp> = {
  2: /^[01]+$/,
  8: /^[0-7]+$/,
  10: /^[0-9]+$/,
  16: /^[0-9a-fA-F]+$/,
};

export function convertNumberBase(
  value: string,
  fromBase: NumberBase
): BaseConvertResult {
  const cleaned = value.trim().replace(/[_\s]+/g, "");
  if (!cleaned) {
    return { ok: false, error: "กรุณากรอกตัวเลขที่ต้องการแปลง" };
  }

  const isNegative = cleaned.startsWith("-");
  let digits = isNegative ? cleaned.slice(1) : cleaned;

  // Strip optional prefixes
  if (fromBase === 16 && /^0x/i.test(digits)) digits = digits.slice(2);
  if (fromBase === 2 && /^0b/i.test(digits)) digits = digits.slice(2);
  if (fromBase === 8 && /^0o/i.test(digits)) digits = digits.slice(2);

  if (!digits || !BASE_REGEX[fromBase].test(digits)) {
    return {
      ok: false,
      error: `พบอักขระที่ไม่รองรับในเลขฐาน ${fromBase}`,
    };
  }

  const baseBig = BigInt(fromBase);
  let acc = BigInt(0);
  for (const ch of digits.toLowerCase()) {
    const code = ch.charCodeAt(0);
    const digitVal = code >= 97 ? code - 87 : code - 48;
    acc = acc * baseBig + BigInt(digitVal);
  }

  const prefix = isNegative && acc !== BigInt(0) ? "-" : "";
  return {
    ok: true,
    bin: prefix + acc.toString(2),
    oct: prefix + acc.toString(8),
    dec: prefix + acc.toString(10),
    hex: prefix + acc.toString(16).toUpperCase(),
  };
}

// ============================================================================
// 77. Percentage Calculator (4 Modes)
// ============================================================================

export type PercentageMode =
  | "percent-of"
  | "what-percent"
  | "pct-change"
  | "reverse-discount";

export interface PercentageResult {
  ok: boolean;
  value: number;
  formulaText: string;
  error?: string;
}

export function calculatePercentage(
  mode: PercentageMode,
  a: number,
  b: number
): PercentageResult {
  if (!Number.isFinite(a) || !Number.isFinite(b)) {
    return { ok: false, value: 0, formulaText: "", error: "กรุณากรอกตัวเลขที่ถูกต้อง" };
  }

  if (mode === "percent-of") {
    const value = round4((a / 100) * b);
    return { ok: true, value, formulaText: `${a}% ของ ${b} = ${value}` };
  }

  if (mode === "what-percent") {
    if (b === 0) {
      return {
        ok: false,
        value: 0,
        formulaText: "",
        error: "ตัวหาร (Y) ต้องไม่เท่ากับ 0",
      };
    }
    const value = round4((a / b) * 100);
    return { ok: true, value, formulaText: `${a} คิดเป็น ${value}% ของ ${b}` };
  }

  if (mode === "pct-change") {
    if (a === 0) {
      return {
        ok: false,
        value: 0,
        formulaText: "",
        error: "ค่าตั้งต้นต้องไม่เท่ากับ 0",
      };
    }
    const value = round4(((b - a) / Math.abs(a)) * 100);
    const dir = value >= 0 ? "เพิ่มขึ้น" : "ลดลง";
    return {
      ok: true,
      value,
      formulaText: `จาก ${a} เป็น ${b} (${dir} ${Math.abs(value)}%)`,
    };
  }

  // reverse-discount: a = discounted price, b = discount %
  if (b >= 100) {
    return {
      ok: false,
      value: 0,
      formulaText: "",
      error: "ส่วนลดต้องน้อยกว่า 100%",
    };
  }
  const value = round4(a / (1 - b / 100));
  return {
    ok: true,
    value,
    formulaText: `ราคาหลังลด ${b}% คือ ${a} → ราคาเต็มก่อนลด = ${value}`,
  };
}

// ============================================================================
// 78. 2D & 3D Geometry Calculator
// ============================================================================

export type GeometryShape =
  | "rectangle"
  | "triangle"
  | "circle"
  | "trapezoid"
  | "cylinder"
  | "sphere"
  | "cone";

export interface GeometryResult {
  primaryLabel: string;
  primaryValue: number;
  primaryFormula: string;
  secondaryLabel: string;
  secondaryValue: number;
  secondaryFormula: string;
}

export function calculateGeometry(
  shape: GeometryShape,
  params: Record<string, number>
): GeometryResult {
  const g = (k: string) => Math.max(0, Number.isFinite(params[k]) ? params[k] : 0);

  switch (shape) {
    case "rectangle": {
      const w = g("width");
      const h = g("height");
      return {
        primaryLabel: "พื้นที่ (Area)",
        primaryValue: round4(w * h),
        primaryFormula: "กว้าง × ยาว",
        secondaryLabel: "เส้นรอบรูป (Perimeter)",
        secondaryValue: round4(2 * (w + h)),
        secondaryFormula: "2 × (กว้าง + ยาว)",
      };
    }
    case "triangle": {
      const b = g("base");
      const h = g("height");
      const hyp = Math.sqrt(b * b + h * h);
      return {
        primaryLabel: "พื้นที่ (Area)",
        primaryValue: round4(0.5 * b * h),
        primaryFormula: "½ × ฐาน × สูง",
        secondaryLabel: "ด้านตรงข้ามมุมฉาก (กรณีมุมฉาก)",
        secondaryValue: round4(hyp),
        secondaryFormula: "√(ฐาน² + สูง²)",
      };
    }
    case "circle": {
      const r = g("radius");
      return {
        primaryLabel: "พื้นที่วงกลม (Area)",
        primaryValue: round4(Math.PI * r * r),
        primaryFormula: "π × r²",
        secondaryLabel: "เส้นรอบวง (Circumference)",
        secondaryValue: round4(2 * Math.PI * r),
        secondaryFormula: "2 × π × r",
      };
    }
    case "trapezoid": {
      const a = g("baseA");
      const b = g("baseB");
      const h = g("height");
      return {
        primaryLabel: "พื้นที่สี่เหลี่ยมคางหมู (Area)",
        primaryValue: round4(0.5 * (a + b) * h),
        primaryFormula: "½ × (ผลบวกด้านคู่ขนาน) × สูง",
        secondaryLabel: "ค่าเฉลี่ยด้านคู่ขนาน",
        secondaryValue: round4((a + b) / 2),
        secondaryFormula: "(a + b) ÷ 2",
      };
    }
    case "cylinder": {
      const r = g("radius");
      const h = g("height");
      return {
        primaryLabel: "ปริมาตรทรงกระบอก (Volume)",
        primaryValue: round4(Math.PI * r * r * h),
        primaryFormula: "π × r² × h",
        secondaryLabel: "พื้นที่ผิวทั้งหมด (Surface Area)",
        secondaryValue: round4(2 * Math.PI * r * (r + h)),
        secondaryFormula: "2πr(r + h)",
      };
    }
    case "sphere": {
      const r = g("radius");
      return {
        primaryLabel: "ปริมาตรทรงกลม (Volume)",
        primaryValue: round4((4 / 3) * Math.PI * r * r * r),
        primaryFormula: "(4/3) × π × r³",
        secondaryLabel: "พื้นที่ผิวทรงกลม (Surface Area)",
        secondaryValue: round4(4 * Math.PI * r * r),
        secondaryFormula: "4 × π × r²",
      };
    }
    case "cone": {
      const r = g("radius");
      const h = g("height");
      const slant = Math.sqrt(r * r + h * h);
      return {
        primaryLabel: "ปริมาตรทรงกรวย (Volume)",
        primaryValue: round4((1 / 3) * Math.PI * r * r * h),
        primaryFormula: "(1/3) × π × r² × h",
        secondaryLabel: "พื้นที่ผิวทั้งหมด (Surface Area)",
        secondaryValue: round4(Math.PI * r * (r + slant)),
        secondaryFormula: "πr(r + √(r² + h²))",
      };
    }
  }
}

// ============================================================================
// 79. APA 7th Edition Citation Formatter
// ============================================================================

export interface Apa7Input {
  sourceType: "book" | "website" | "journal";
  author: string;
  year: string;
  title: string;
  publisherOrSite?: string;
  url?: string;
  volume?: string;
  issue?: string;
  pages?: string;
}

export function formatApa7Citation(input: Apa7Input): string {
  const author = input.author.trim() || "ไม่ปรากฏชื่อผู้แต่ง";
  const year = input.year.trim() || "ม.ป.ป.";
  const title = input.title.trim() || "ไม่ปรากฏชื่อเรื่อง";
  const pub = input.publisherOrSite?.trim() ?? "";
  const url = input.url?.trim() ?? "";
  const vol = input.volume?.trim() ?? "";
  const issue = input.issue?.trim() ?? "";
  const pages = input.pages?.trim() ?? "";

  const authorText = author.endsWith(".") ? author : `${author}.`;

  if (input.sourceType === "book") {
    const parts = [`${authorText} (${year}). ${title}.`];
    if (pub) parts.push(`${pub}.`);
    if (url) parts.push(url);
    return parts.join(" ");
  }

  if (input.sourceType === "website") {
    const parts = [`${authorText} (${year}). ${title}.`];
    if (pub) parts.push(`${pub}.`);
    if (url) parts.push(url);
    return parts.join(" ");
  }

  // journal
  let journalPart = pub ? `${pub}` : "";
  if (vol) {
    journalPart += journalPart ? `, ${vol}` : vol;
    if (issue) journalPart += `(${issue})`;
  }
  if (pages) {
    journalPart += journalPart ? `, ${pages}` : pages;
  }

  const parts = [`${authorText} (${year}). ${title}.`];
  if (journalPart) parts.push(`${journalPart}.`);
  if (url) parts.push(url);
  return parts.join(" ");
}
