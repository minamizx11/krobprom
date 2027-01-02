// Pure utilities for Wave 15 (Tools 131-140: CS/IT Student & Developer Tools)

// 131. JSON Formatter & Validator
export interface JsonFormatResult {
  valid: boolean;
  output: string;
  error?: string;
  bytes: number;
  topLevelType?: string;
}

export function formatJsonText(input: string, indent = 2): JsonFormatResult {
  const trimmed = input.trim();
  if (!trimmed) {
    return { valid: false, output: "", error: "กรุณาวางข้อความ JSON ก่อนจัดรูปแบบ", bytes: 0 };
  }
  try {
    const parsed: unknown = JSON.parse(trimmed);
    const output = indent === 0 ? JSON.stringify(parsed) : JSON.stringify(parsed, null, indent);
    const topLevelType = Array.isArray(parsed)
      ? `Array (${parsed.length} items)`
      : parsed === null
        ? "null"
        : typeof parsed === "object"
          ? `Object (${Object.keys(parsed as Record<string, unknown>).length} keys)`
          : typeof parsed;
    return {
      valid: true,
      output,
      bytes: new TextEncoder().encode(output).length,
      topLevelType,
    };
  } catch (err) {
    return {
      valid: false,
      output: "",
      error: err instanceof Error ? err.message : "รูปแบบ JSON ไม่ถูกต้อง",
      bytes: 0,
    };
  }
}

// 132. Regex Tester
export interface RegexMatchItem {
  match: string;
  index: number;
  groups: string[];
}

export interface RegexTestResult {
  valid: boolean;
  error?: string;
  matches: RegexMatchItem[];
}

export function runRegexTest(
  pattern: string,
  flags: string,
  testText: string
): RegexTestResult {
  if (!pattern) {
    return { valid: true, matches: [] };
  }
  try {
    const cleanFlags = Array.from(new Set(flags.replace(/[^gimsuy]/g, "").split(""))).join("");
    const rx = new RegExp(pattern, cleanFlags.includes("g") ? cleanFlags : `${cleanFlags}g`);
    const matches: RegexMatchItem[] = [];
    let guard = 0;
    let m: RegExpExecArray | null;
    while ((m = rx.exec(testText)) !== null && guard < 500) {
      guard++;
      matches.push({
        match: m[0],
        index: m.index,
        groups: m.slice(1).map((g) => (g === undefined ? "" : g)),
      });
      if (m[0] === "") {
        rx.lastIndex++;
      }
      if (!cleanFlags.includes("g")) break;
    }
    return { valid: true, matches };
  } catch (err) {
    return {
      valid: false,
      error: err instanceof Error ? err.message : "รูปแบบ Regular Expression ไม่ถูกต้อง",
      matches: [],
    };
  }
}

// 133. Base64 & URL Encoder/Decoder (UTF-8 safe for Thai)
export function encodeBase64Utf8(text: string): string {
  const bytes = new TextEncoder().encode(text);
  let binary = "";
  for (let i = 0; i < bytes.length; i++) {
    binary += String.fromCharCode(bytes[i]);
  }
  return btoa(binary);
}

export function decodeBase64Utf8(base64: string): { ok: boolean; value: string; error?: string } {
  try {
    const cleaned = base64.trim().replace(/-/g, "+").replace(/_/g, "/");
    const padded = cleaned.padEnd(cleaned.length + ((4 - (cleaned.length % 4)) % 4), "=");
    const binary = atob(padded);
    const bytes = new Uint8Array(binary.length);
    for (let i = 0; i < binary.length; i++) {
      bytes[i] = binary.charCodeAt(i);
    }
    return { ok: true, value: new TextDecoder().decode(bytes) };
  } catch {
    return { ok: false, value: "", error: "ข้อความ Base64 ไม่ถูกต้องหรือไม่สมบูรณ์" };
  }
}

// 134. JWT Decoder (Client-side inspection only — does not verify cryptographic signature)
export interface JwtDecodeResult {
  valid: boolean;
  error?: string;
  header?: Record<string, unknown>;
  payload?: Record<string, unknown>;
  signature?: string;
  issuedAt?: string;
  expiresAt?: string;
  isExpired?: boolean;
}

export function decodeJwtToken(token: string): JwtDecodeResult {
  const parts = token.trim().split(".");
  if (parts.length !== 3) {
    return { valid: false, error: "JWT ต้องมี 3 ส่วนคั่นด้วยจุด (header.payload.signature)" };
  }
  const h = decodeBase64Utf8(parts[0]);
  const p = decodeBase64Utf8(parts[1]);
  if (!h.ok || !p.ok) {
    return { valid: false, error: "ไม่สามารถถอดรหัส Base64URL ของ Header หรือ Payload ได้" };
  }
  try {
    const header = JSON.parse(h.value) as Record<string, unknown>;
    const payload = JSON.parse(p.value) as Record<string, unknown>;
    const iatNum = typeof payload.iat === "number" ? payload.iat : undefined;
    const expNum = typeof payload.exp === "number" ? payload.exp : undefined;
    return {
      valid: true,
      header,
      payload,
      signature: parts[2],
      issuedAt: iatNum ? new Date(iatNum * 1000).toISOString() : undefined,
      expiresAt: expNum ? new Date(expNum * 1000).toISOString() : undefined,
      isExpired: expNum ? expNum * 1000 < Date.now() : undefined,
    };
  } catch {
    return { valid: false, error: "Header หรือ Payload ไม่ใช่ JSON ที่ถูกต้อง" };
  }
}

// 135. Cron Expression Explainer (5-field standard Unix cron)
export interface CronExplainResult {
  valid: boolean;
  summary: string;
  fields: { label: string; raw: string; meaning: string }[];
  error?: string;
}

const DOW_TH = ["อาทิตย์", "จันทร์", "อังคาร", "พุธ", "พฤหัสบดี", "ศุกร์", "เสาร์", "อาทิตย์"];

function describeCronPart(raw: string, unit: string, isDow = false): string {
  if (raw === "*") return `ทุก${unit}`;
  if (raw.startsWith("*/")) {
    const step = Number(raw.slice(2));
    return Number.isFinite(step) && step > 0 ? `ทุกๆ ${step} ${unit}` : `รูปแบบไม่ถูกต้อง (${raw})`;
  }
  if (isDow) {
    const mapped = raw
      .split(",")
      .map((part) => {
        if (part.includes("-")) {
          const [a, b] = part.split("-").map(Number);
          return `${DOW_TH[a] ?? a}–${DOW_TH[b] ?? b}`;
        }
        const n = Number(part);
        return DOW_TH[n] ?? part;
      })
      .join(", ");
    return `วัน${mapped}`;
  }
  if (raw.includes("-")) return `${unit}ที่ ${raw}`;
  if (raw.includes(",")) return `${unit}ที่ ${raw}`;
  return `${unit}ที่ ${raw}`;
}

export function explainCronExpression(expr: string): CronExplainResult {
  const parts = expr.trim().split(/\s+/);
  if (parts.length !== 5) {
    return {
      valid: false,
      summary: "",
      fields: [],
      error: "Cron มาตรฐานต้องมี 5 ช่องคั่นด้วยเว้นวรรค (นาที ชั่วโมง วันที่ เดือน วันในสัปดาห์)",
    };
  }
  const [min, hour, dom, month, dow] = parts;
  const fieldDefs = [
    { label: "นาที (0-59)", raw: min, meaning: describeCronPart(min, "นาที") },
    { label: "ชั่วโมง (0-23)", raw: hour, meaning: describeCronPart(hour, "ชั่วโมง") },
    { label: "วันที่ (1-31)", raw: dom, meaning: describeCronPart(dom, "วัน") },
    { label: "เดือน (1-12)", raw: month, meaning: describeCronPart(month, "เดือน") },
    { label: "วันในสัปดาห์ (0-6)", raw: dow, meaning: describeCronPart(dow, "วันในสัปดาห์", true) },
  ];

  const timeText =
    min === "*" && hour === "*"
      ? "ทำงานทุกนาที"
      : min.startsWith("*/") && hour === "*"
        ? `ทำงานทุกๆ ${min.slice(2)} นาที`
        : hour === "*"
          ? `ทำงานทุกชั่วโมง ที่นาที ${min}`
          : `ทำงานเวลา ${hour.padStart(2, "0")}:${min.padStart(2, "0")} น.`;

  const dateParts: string[] = [];
  if (dom !== "*") dateParts.push(`วันที่ ${dom}`);
  if (month !== "*") dateParts.push(`เดือน ${month}`);
  if (dow !== "*") dateParts.push(describeCronPart(dow, "วันในสัปดาห์", true));

  const summary =
    dateParts.length > 0 ? `${timeText} (${dateParts.join(" • ")})` : `${timeText} ของทุกวัน`;

  return { valid: true, summary, fields: fieldDefs };
}

// 136. IPv4 Subnet / CIDR Calculator
export interface SubnetCalcResult {
  valid: boolean;
  error?: string;
  ip?: string;
  prefix?: number;
  subnetMask?: string;
  wildcardMask?: string;
  networkAddress?: string;
  broadcastAddress?: string;
  firstUsable?: string;
  lastUsable?: string;
  totalAddresses?: number;
  usableHosts?: number;
  isPrivate?: boolean;
}

function intToIpv4(num: number): string {
  return [(num >>> 24) & 255, (num >>> 16) & 255, (num >>> 8) & 255, num & 255].join(".");
}

export function calculateIpv4Subnet(cidrInput: string): SubnetCalcResult {
  const match = cidrInput.trim().match(/^(\d{1,3})\.(\d{1,3})\.(\d{1,3})\.(\d{1,3})\/(\d{1,2})$/);
  if (!match) {
    return { valid: false, error: "กรุณากรอกรูปแบบ IPv4/CIDR เช่น 192.168.1.10/24" };
  }
  const octets = match.slice(1, 5).map(Number);
  const prefix = Number(match[5]);
  if (octets.some((o) => o < 0 || o > 255) || prefix < 0 || prefix > 32) {
    return { valid: false, error: "เลข IP ต้องอยู่ระหว่าง 0–255 และ Prefix ต้องอยู่ระหว่าง 0–32" };
  }

  const ipInt =
    (((octets[0] << 24) | (octets[1] << 16) | (octets[2] << 8) | octets[3]) >>> 0);
  const maskInt = prefix === 0 ? 0 : ((0xffffffff << (32 - prefix)) >>> 0);
  const wildcardInt = (~maskInt) >>> 0;
  const networkInt = (ipInt & maskInt) >>> 0;
  const broadcastInt = (networkInt | wildcardInt) >>> 0;

  const totalAddresses = Math.pow(2, 32 - prefix);
  const usableHosts =
    prefix === 32 ? 1 : prefix === 31 ? 2 : Math.max(0, totalAddresses - 2);
  const firstUsableInt = prefix >= 31 ? networkInt : (networkInt + 1) >>> 0;
  const lastUsableInt = prefix >= 31 ? broadcastInt : (broadcastInt - 1) >>> 0;

  const isPrivate =
    octets[0] === 10 ||
    (octets[0] === 172 && octets[1] >= 16 && octets[1] <= 31) ||
    (octets[0] === 192 && octets[1] === 168);

  return {
    valid: true,
    ip: octets.join("."),
    prefix,
    subnetMask: intToIpv4(maskInt),
    wildcardMask: intToIpv4(wildcardInt),
    networkAddress: intToIpv4(networkInt),
    broadcastAddress: intToIpv4(broadcastInt),
    firstUsable: intToIpv4(firstUsableInt),
    lastUsable: intToIpv4(lastUsableInt),
    totalAddresses,
    usableHosts,
    isPrivate,
  };
}

// 137. SQL Formatter
const SQL_NEWLINE_CLAUSES = [
  "LEFT OUTER JOIN",
  "RIGHT OUTER JOIN",
  "FULL OUTER JOIN",
  "INNER JOIN",
  "LEFT JOIN",
  "RIGHT JOIN",
  "CROSS JOIN",
  "ORDER BY",
  "GROUP BY",
  "INSERT INTO",
  "DELETE FROM",
  "SELECT",
  "FROM",
  "WHERE",
  "HAVING",
  "LIMIT",
  "OFFSET",
  "VALUES",
  "UPDATE",
  "SET",
  "UNION ALL",
  "UNION",
  "AND",
  "OR",
];

export function formatSqlQuery(sql: string): string {
  let text = sql.trim().replace(/\s+/g, " ");
  if (!text) return "";

  for (const kw of SQL_NEWLINE_CLAUSES) {
    const escaped = kw.replace(/\s+/g, "\\s+");
    const rx = new RegExp(`\\b${escaped}\\b`, "gi");
    text = text.replace(rx, kw);
  }

  for (const kw of SQL_NEWLINE_CLAUSES) {
    if (kw === "SELECT" || kw === "INSERT INTO" || kw === "UPDATE" || kw === "DELETE FROM") {
      continue;
    }
    const indent = kw === "AND" || kw === "OR" ? "  " : "";
    const rx = new RegExp(`\\s+\\b${kw}\\b`, "g");
    text = text.replace(rx, `\n${indent}${kw}`);
  }

  return text
    .replace(/,\s*/g, ",\n  ")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
}

// 138. Safe Markdown to HTML converter (escapes raw HTML first)
function escapeHtml(raw: string): string {
  return raw
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function formatInlineMarkdown(line: string): string {
  return line
    .replace(/`([^`]+)`/g, '<code class="rounded bg-slate-100 px-1.5 py-0.5 font-mono text-xs text-[#0F766E]">$1</code>')
    .replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>")
    .replace(/\*([^*]+)\*/g, "<em>$1</em>")
    .replace(/\[([^\]]+)\]\((https?:\/\/[^\s"'<>)]+)\)/g, '<a href="$2" target="_blank" rel="noopener noreferrer" class="text-[#0F766E] underline">$1</a>');
}

export function renderSafeMarkdownToHtml(markdown: string): string {
  const lines = escapeHtml(markdown).split(/\r?\n/);
  const out: string[] = [];
  let inCode = false;
  let inList = false;

  for (const line of lines) {
    if (line.trim().startsWith("```")) {
      if (inList) {
        out.push("</ul>");
        inList = false;
      }
      if (!inCode) {
        inCode = true;
        out.push('<pre class="my-3 overflow-x-auto rounded-xl bg-slate-900 p-3.5 text-xs text-slate-100"><code>');
      } else {
        inCode = false;
        out.push("</code></pre>");
      }
      continue;
    }

    if (inCode) {
      out.push(`${line}\n`);
      continue;
    }

    if (/^\s*[-*]\s+/.test(line)) {
      if (!inList) {
        inList = true;
        out.push('<ul class="my-2 list-disc list-inside space-y-1">');
      }
      out.push(`<li>${formatInlineMarkdown(line.replace(/^\s*[-*]\s+/, ""))}</li>`);
      continue;
    } else if (inList) {
      out.push("</ul>");
      inList = false;
    }

    if (line.startsWith("### ")) {
      out.push(`<h3 class="mt-4 mb-1.5 text-base font-bold text-[#1E293B]">${formatInlineMarkdown(line.slice(4))}</h3>`);
    } else if (line.startsWith("## ")) {
      out.push(`<h2 class="mt-5 mb-2 text-lg font-bold text-[#0F766E]">${formatInlineMarkdown(line.slice(3))}</h2>`);
    } else if (line.startsWith("# ")) {
      out.push(`<h1 class="mt-2 mb-3 text-2xl font-extrabold text-[#1E293B]">${formatInlineMarkdown(line.slice(2))}</h1>`);
    } else if (line.startsWith("&gt; ")) {
      out.push(`<blockquote class="my-2 border-l-4 border-[#0F766E] bg-[#F0FDFA] px-3 py-2 text-sm text-slate-700">${formatInlineMarkdown(line.slice(5))}</blockquote>`);
    } else if (line.trim() === "") {
      out.push("");
    } else {
      out.push(`<p class="my-2 text-sm leading-relaxed text-slate-700">${formatInlineMarkdown(line)}</p>`);
    }
  }

  if (inList) out.push("</ul>");
  if (inCode) out.push("</code></pre>");
  return out.join("\n");
}

// 139. WCAG Color Contrast Checker
export interface WcagContrastResult {
  valid: boolean;
  ratio: number;
  aaNormal: boolean;
  aaaNormal: boolean;
  aaLarge: boolean;
  aaaLarge: boolean;
}

function parseHexToRgb(hex: string): [number, number, number] | null {
  const clean = hex.trim().replace(/^#/, "");
  const full =
    clean.length === 3
      ? clean
          .split("")
          .map((c) => c + c)
          .join("")
      : clean;
  if (!/^[0-9a-fA-F]{6}$/.test(full)) return null;
  return [
    parseInt(full.slice(0, 2), 16),
    parseInt(full.slice(2, 4), 16),
    parseInt(full.slice(4, 6), 16),
  ];
}

function relativeLuminance(rgb: [number, number, number]): number {
  const [r, g, b] = rgb.map((v) => {
    const s = v / 255;
    return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

export function calculateWcagContrast(fgHex: string, bgHex: string): WcagContrastResult {
  const fg = parseHexToRgb(fgHex);
  const bg = parseHexToRgb(bgHex);
  if (!fg || !bg) {
    return { valid: false, ratio: 1, aaNormal: false, aaaNormal: false, aaLarge: false, aaaLarge: false };
  }
  const l1 = relativeLuminance(fg);
  const l2 = relativeLuminance(bg);
  const ratio = Number(((Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05)).toFixed(2));
  return {
    valid: true,
    ratio,
    aaNormal: ratio >= 4.5,
    aaaNormal: ratio >= 7,
    aaLarge: ratio >= 3,
    aaaLarge: ratio >= 4.5,
  };
}

// 140. UUID v4 & ULID Generator
const CROCKFORD = "0123456789ABCDEFGHJKMNPQRSTVWXYZ";

export function generateUuidV4(): string {
  if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
    return crypto.randomUUID();
  }
  return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (c) => {
    const r = Math.floor(Math.random() * 16);
    const v = c === "x" ? r : (r & 0x3) | 0x8;
    return v.toString(16);
  });
}

export function generateUlid(nowMs = Date.now()): string {
  let time = nowMs;
  let timePart = "";
  for (let i = 0; i < 10; i++) {
    timePart = CROCKFORD[time % 32] + timePart;
    time = Math.floor(time / 32);
  }
  let randPart = "";
  for (let i = 0; i < 16; i++) {
    randPart += CROCKFORD[Math.floor(Math.random() * 32)];
  }
  return timePart + randPart;
}
