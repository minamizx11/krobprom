// Pure calculation utilities for Wave 13 (Tools 111-120: Student Stats, STEM & Citations)

/**
 * Standard normal CDF approximation (Abramowitz & Stegun 7.1.26, max error < 1.5e-7)
 */
export function normalCdf(z: number): number {
  const sign = z < 0 ? -1 : 1;
  const x = Math.abs(z) / Math.SQRT2;
  const t = 1 / (1 + 0.3275911 * x);
  const a1 = 0.254829592;
  const a2 = -0.284496736;
  const a3 = 1.421413741;
  const a4 = -1.453152027;
  const a5 = 1.061405429;
  const erf =
    1 - (((((a5 * t + a4) * t + a3) * t + a2) * t + a1) * t) * Math.exp(-x * x);
  return 0.5 * (1 + sign * erf);
}

export interface ZScoreResult {
  valid: boolean;
  zScore: number;
  percentile: number;
  topPercent: number;
  interpretation: string;
}

export function calculateZScore(
  value: number,
  mean: number,
  sd: number
): ZScoreResult {
  if (!Number.isFinite(value) || !Number.isFinite(mean) || !Number.isFinite(sd) || sd <= 0) {
    return {
      valid: false,
      zScore: 0,
      percentile: 0,
      topPercent: 100,
      interpretation: "ส่วนเบี่ยงเบนมาตรฐาน (SD) ต้องมากกว่า 0",
    };
  }

  const zScore = (value - mean) / sd;
  const percentile = normalCdf(zScore) * 100;
  const topPercent = Math.max(0, 100 - percentile);

  let interpretation = "อยู่ในช่วงค่าเฉลี่ยปกติ";
  if (zScore >= 2) interpretation = "สูงกว่าค่าเฉลี่ยมาก (กลุ่มท็อป ~2.3%)";
  else if (zScore >= 1) interpretation = "สูงกว่าค่าเฉลี่ยอย่างมีนัยสำคัญ";
  else if (zScore <= -2) interpretation = "ต่ำกว่าค่าเฉลี่ยมาก";
  else if (zScore <= -1) interpretation = "ต่ำกว่าค่าเฉลี่ย";

  return {
    valid: true,
    zScore: Number(zScore.toFixed(4)),
    percentile: Number(percentile.toFixed(2)),
    topPercent: Number(topPercent.toFixed(2)),
    interpretation,
  };
}

export interface QuadraticResult {
  valid: boolean;
  error?: string;
  discriminant: number;
  rootType: "two_real" | "one_real" | "complex";
  rootsText: string[];
  vertexX: number;
  vertexY: number;
  opensUp: boolean;
}

export function solveQuadratic(a: number, b: number, c: number): QuadraticResult {
  if (!Number.isFinite(a) || !Number.isFinite(b) || !Number.isFinite(c) || a === 0) {
    return {
      valid: false,
      error: "สัมประสิทธิ์ a ต้องไม่เท่ากับ 0 จึงจะเป็นสมการกำลังสอง",
      discriminant: 0,
      rootType: "one_real",
      rootsText: [],
      vertexX: 0,
      vertexY: 0,
      opensUp: true,
    };
  }

  const discriminant = b * b - 4 * a * c;
  const vertexX = -b / (2 * a);
  const vertexY = a * vertexX * vertexX + b * vertexX + c;

  if (discriminant > 1e-12) {
    const sqrtD = Math.sqrt(discriminant);
    const x1 = (-b + sqrtD) / (2 * a);
    const x2 = (-b - sqrtD) / (2 * a);
    return {
      valid: true,
      discriminant: Number(discriminant.toFixed(4)),
      rootType: "two_real",
      rootsText: [Number(x1.toFixed(4)).toString(), Number(x2.toFixed(4)).toString()],
      vertexX: Number(vertexX.toFixed(4)),
      vertexY: Number(vertexY.toFixed(4)),
      opensUp: a > 0,
    };
  }

  if (Math.abs(discriminant) <= 1e-12) {
    const x = -b / (2 * a);
    return {
      valid: true,
      discriminant: 0,
      rootType: "one_real",
      rootsText: [Number(x.toFixed(4)).toString()],
      vertexX: Number(vertexX.toFixed(4)),
      vertexY: Number(vertexY.toFixed(4)),
      opensUp: a > 0,
    };
  }

  const realPart = Number((-b / (2 * a)).toFixed(4));
  const imagPart = Number((Math.sqrt(-discriminant) / Math.abs(2 * a)).toFixed(4));
  return {
    valid: true,
    discriminant: Number(discriminant.toFixed(4)),
    rootType: "complex",
    rootsText: [`${realPart} + ${imagPart}i`, `${realPart} - ${imagPart}i`],
    vertexX: Number(vertexX.toFixed(4)),
    vertexY: Number(vertexY.toFixed(4)),
    opensUp: a > 0,
  };
}

export interface OhmsLawInput {
  voltage?: number | null;
  current?: number | null;
  resistance?: number | null;
  power?: number | null;
}

export interface OhmsLawResult {
  valid: boolean;
  error?: string;
  voltage: number;
  current: number;
  resistance: number;
  power: number;
}

export function solveOhmsLaw(input: OhmsLawInput): OhmsLawResult {
  const V = typeof input.voltage === "number" && Number.isFinite(input.voltage) && input.voltage > 0 ? input.voltage : null;
  const I = typeof input.current === "number" && Number.isFinite(input.current) && input.current > 0 ? input.current : null;
  const R = typeof input.resistance === "number" && Number.isFinite(input.resistance) && input.resistance > 0 ? input.resistance : null;
  const P = typeof input.power === "number" && Number.isFinite(input.power) && input.power > 0 ? input.power : null;

  const providedCount = [V, I, R, P].filter((x) => x !== null).length;
  if (providedCount < 2) {
    return {
      valid: false,
      error: "กรุณากรอกค่าที่ทราบอย่างน้อย 2 ค่า (มากกว่า 0)",
      voltage: 0,
      current: 0,
      resistance: 0,
      power: 0,
    };
  }

  let v = V ?? 0;
  let i = I ?? 0;
  let r = R ?? 0;
  let p = P ?? 0;

  if (V !== null && I !== null) {
    r = V / I;
    p = V * I;
  } else if (V !== null && R !== null) {
    i = V / R;
    p = (V * V) / R;
  } else if (V !== null && P !== null) {
    i = P / V;
    r = (V * V) / P;
  } else if (I !== null && R !== null) {
    v = I * R;
    p = I * I * R;
  } else if (I !== null && P !== null) {
    v = P / I;
    r = P / (I * I);
  } else if (R !== null && P !== null) {
    v = Math.sqrt(P * R);
    i = Math.sqrt(P / R);
  }

  return {
    valid: true,
    voltage: Number(v.toFixed(4)),
    current: Number(i.toFixed(4)),
    resistance: Number(r.toFixed(4)),
    power: Number(p.toFixed(4)),
  };
}

const ATOMIC_MASS: Record<string, number> = {
  H: 1.008, He: 4.0026, Li: 6.94, Be: 9.0122, B: 10.81, C: 12.011, N: 14.007, O: 15.999,
  F: 18.998, Ne: 20.18, Na: 22.99, Mg: 24.305, Al: 26.982, Si: 28.085, P: 30.974, S: 32.06,
  Cl: 35.45, Ar: 39.948, K: 39.098, Ca: 40.078, Ti: 47.867, Cr: 51.996, Mn: 54.938, Fe: 55.845,
  Co: 58.933, Ni: 58.693, Cu: 63.546, Zn: 65.38, Br: 79.904, Ag: 107.868, Sn: 118.71, I: 126.904,
  Ba: 137.327, Au: 196.967, Hg: 200.592, Pb: 207.2,
};

export interface MolarMassBreakdown {
  element: string;
  count: number;
  atomicMass: number;
  subtotal: number;
  percent: number;
}

export interface MolarMassResult {
  valid: boolean;
  error?: string;
  molarMass: number;
  breakdown: MolarMassBreakdown[];
}

export function calculateMolarMass(formula: string): MolarMassResult {
  const clean = formula.replace(/\s+/g, "");
  if (!clean) {
    return { valid: false, error: "กรุณากรอกสูตรเคมี เช่น H2O, C6H12O6", molarMass: 0, breakdown: [] };
  }

  const stack: Record<string, number>[] = [{}];
  let idx = 0;

  while (idx < clean.length) {
    const ch = clean[idx];
    if (ch === "(" || ch === "[") {
      stack.push({});
      idx++;
    } else if (ch === ")" || ch === "]") {
      if (stack.length <= 1) {
        return { valid: false, error: "วงเล็บไม่สมดุล", molarMass: 0, breakdown: [] };
      }
      idx++;
      let numStr = "";
      while (idx < clean.length && /\d/.test(clean[idx])) {
        numStr += clean[idx++];
      }
      const mult = numStr ? Number(numStr) : 1;
      const top = stack.pop()!;
      const parent = stack[stack.length - 1];
      for (const [el, cnt] of Object.entries(top)) {
        parent[el] = (parent[el] ?? 0) + cnt * mult;
      }
    } else if (/[A-Z]/.test(ch)) {
      let symbol = ch;
      idx++;
      if (idx < clean.length && /[a-z]/.test(clean[idx])) {
        symbol += clean[idx++];
      }
      if (!(symbol in ATOMIC_MASS)) {
        return { valid: false, error: `ไม่พบสัญลักษณ์ธาตุ "${symbol}" ในตารางธาตุหลัก`, molarMass: 0, breakdown: [] };
      }
      let numStr = "";
      while (idx < clean.length && /\d/.test(clean[idx])) {
        numStr += clean[idx++];
      }
      const count = numStr ? Number(numStr) : 1;
      const top = stack[stack.length - 1];
      top[symbol] = (top[symbol] ?? 0) + count;
    } else {
      return { valid: false, error: `อักขระไม่ถูกต้อง "${ch}" ในสูตรเคมี`, molarMass: 0, breakdown: [] };
    }
  }

  if (stack.length !== 1) {
    return { valid: false, error: "วงเล็บเปิดไม่ปิดครบ", molarMass: 0, breakdown: [] };
  }

  const counts = stack[0];
  let total = 0;
  for (const [el, cnt] of Object.entries(counts)) {
    total += ATOMIC_MASS[el] * cnt;
  }

  const breakdown: MolarMassBreakdown[] = Object.entries(counts).map(([element, count]) => {
    const atomicMass = ATOMIC_MASS[element];
    const subtotal = atomicMass * count;
    return {
      element,
      count,
      atomicMass,
      subtotal: Number(subtotal.toFixed(3)),
      percent: total > 0 ? Number(((subtotal / total) * 100).toFixed(2)) : 0,
    };
  });

  return {
    valid: true,
    molarMass: Number(total.toFixed(3)),
    breakdown,
  };
}

export type SciCategory = "temperature" | "pressure" | "energy" | "speed";

export function convertSciUnit(
  category: SciCategory,
  value: number,
  fromUnit: string,
  toUnit: string
): number {
  if (!Number.isFinite(value)) return 0;
  if (fromUnit === toUnit) return value;

  if (category === "temperature") {
    let celsius = value;
    if (fromUnit === "F") celsius = ((value - 32) * 5) / 9;
    else if (fromUnit === "K") celsius = value - 273.15;

    if (toUnit === "C") return Number(celsius.toFixed(4));
    if (toUnit === "F") return Number(((celsius * 9) / 5 + 32).toFixed(4));
    if (toUnit === "K") return Number((celsius + 273.15).toFixed(4));
    return celsius;
  }

  const factors: Record<Exclude<SciCategory, "temperature">, Record<string, number>> = {
    pressure: { Pa: 1, kPa: 1000, bar: 100000, atm: 101325, psi: 6894.7573 },
    energy: { J: 1, kJ: 1000, cal: 4.184, kcal: 4184, Wh: 3600, kWh: 3600000 },
    speed: { "m/s": 1, "km/h": 1 / 3.6, mph: 0.44704, knot: 0.514444 },
  };

  const map = factors[category];
  const base = value * (map[fromUnit] ?? 1);
  return Number((base / (map[toUnit] ?? 1)).toFixed(6));
}

export function splitIntoGroups(names: string[], groupCount: number, seed?: number): string[][] {
  const cleanNames = names.map((n) => n.trim()).filter(Boolean);
  const k = Math.max(1, Math.min(Math.round(groupCount), Math.max(1, cleanNames.length)));
  const shuffled = [...cleanNames];

  // Deterministic Fisher-Yates if seed provided, otherwise Math.random
  let s = seed ?? Math.floor(Math.random() * 1_000_000);
  const nextRand = () => {
    if (seed === undefined) return Math.random();
    s = (s * 1664525 + 1013904223) % 4294967296;
    return s / 4294967296;
  };

  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(nextRand() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }

  const groups: string[][] = Array.from({ length: k }, () => []);
  shuffled.forEach((name, idx) => {
    groups[idx % k].push(name);
  });
  return groups;
}

export interface ReadingTimeResult {
  charCount: number;
  wordCount: number;
  silentReadMinutes: number;
  speakMinutes: number;
}

export function calculateReadingTime(text: string): ReadingTimeResult {
  const trimmed = text.trim();
  if (!trimmed) {
    return { charCount: 0, wordCount: 0, silentReadMinutes: 0, speakMinutes: 0 };
  }
  const charCount = trimmed.replace(/\s+/g, "").length;
  // Approximate mixed Thai/English word count: English words + Thai chars / 4.5
  const latinWords = (trimmed.match(/[A-Za-z0-9]+/g) ?? []).length;
  const thaiChars = (trimmed.match(/[\u0E00-\u0E7F]/g) ?? []).length;
  const wordCount = Math.max(1, Math.round(latinWords + thaiChars / 4.5));

  return {
    charCount,
    wordCount,
    silentReadMinutes: Number((wordCount / 220).toFixed(1)),
    speakMinutes: Number((wordCount / 130).toFixed(1)),
  };
}

export interface CitationInput {
  authors: string;
  title: string;
  source: string;
  year: string;
  volume?: string;
  pages?: string;
  url?: string;
}

export function formatIeeeAndVancouver(input: CitationInput): {
  ieee: string;
  vancouver: string;
} {
  const authors = input.authors.trim() || "Author";
  const title = input.title.trim() || "Untitled";
  const source = input.source.trim() || "Journal / Publisher";
  const year = input.year.trim() || "2027";
  const vol = input.volume?.trim();
  const pages = input.pages?.trim();
  const url = input.url?.trim();

  const ieeeParts = [
    `${authors}, "${title},"`,
    source,
    vol ? `vol. ${vol}` : "",
    pages ? `pp. ${pages}` : "",
    `${year}.`,
    url ? `[Online]. Available: ${url}` : "",
  ].filter(Boolean);

  const vanParts = [
    `${authors}. ${title}.`,
    `${source}. ${year}${vol ? `;${vol}` : ""}${pages ? `:${pages}` : ""}.`,
    url ? `Available from: ${url}` : "",
  ].filter(Boolean);

  return {
    ieee: `[1] ${ieeeParts.join(", ").replace(",.", ".")}`,
    vancouver: `1. ${vanParts.join(" ")}`,
  };
}

export function matrixDeterminant(m: number[][]): number {
  const n = m.length;
  if (n === 2) {
    return Number((m[0][0] * m[1][1] - m[0][1] * m[1][0]).toFixed(4));
  }
  if (n === 3) {
    const det =
      m[0][0] * (m[1][1] * m[2][2] - m[1][2] * m[2][1]) -
      m[0][1] * (m[1][0] * m[2][2] - m[1][2] * m[2][0]) +
      m[0][2] * (m[1][0] * m[2][1] - m[1][1] * m[2][0]);
    return Number(det.toFixed(4));
  }
  return 0;
}

export function matrixTranspose(m: number[][]): number[][] {
  const rows = m.length;
  const cols = m[0]?.length ?? 0;
  return Array.from({ length: cols }, (_, c) =>
    Array.from({ length: rows }, (_, r) => m[r][c])
  );
}

export function matrixMultiply(a: number[][], b: number[][]): number[][] {
  const rows = a.length;
  const cols = b[0]?.length ?? 0;
  const inner = b.length;
  return Array.from({ length: rows }, (_, r) =>
    Array.from({ length: cols }, (_, c) => {
      let sum = 0;
      for (let k = 0; k < inner; k++) sum += a[r][k] * b[k][c];
      return Number(sum.toFixed(4));
    })
  );
}

export interface DescriptiveStatsResult {
  valid: boolean;
  count: number;
  sum: number;
  mean: number;
  median: number;
  modes: number[];
  min: number;
  max: number;
  range: number;
  sampleVariance: number;
  sampleSd: number;
  popSd: number;
  q1: number;
  q3: number;
  iqr: number;
}

function percentileSorted(sorted: number[], p: number): number {
  const pos = (sorted.length - 1) * p;
  const base = Math.floor(pos);
  const rest = pos - base;
  if (sorted[base + 1] !== undefined) {
    return sorted[base] + rest * (sorted[base + 1] - sorted[base]);
  }
  return sorted[base];
}

export function parseNumberSeries(raw: string): number[] {
  return raw
    .split(/[\s,;\n\r\t]+/)
    .map((s) => Number(s.trim()))
    .filter((n) => Number.isFinite(n));
}

export function calculateDescriptiveStats(values: number[]): DescriptiveStatsResult {
  const clean = values.filter((v) => Number.isFinite(v));
  const n = clean.length;
  if (n === 0) {
    return {
      valid: false,
      count: 0, sum: 0, mean: 0, median: 0, modes: [],
      min: 0, max: 0, range: 0, sampleVariance: 0, sampleSd: 0, popSd: 0, q1: 0, q3: 0, iqr: 0,
    };
  }

  const sorted = [...clean].sort((a, b) => a - b);
  const sum = sorted.reduce((acc, v) => acc + v, 0);
  const mean = sum / n;
  const median = percentileSorted(sorted, 0.5);
  const q1 = percentileSorted(sorted, 0.25);
  const q3 = percentileSorted(sorted, 0.75);

  const freq = new Map<number, number>();
  let maxFreq = 0;
  for (const v of sorted) {
    const f = (freq.get(v) ?? 0) + 1;
    freq.set(v, f);
    if (f > maxFreq) maxFreq = f;
  }
  const modes =
    maxFreq > 1
      ? Array.from(freq.entries())
          .filter(([, f]) => f === maxFreq)
          .map(([v]) => v)
      : [];

  const sqDiffSum = sorted.reduce((acc, v) => acc + (v - mean) ** 2, 0);
  const sampleVariance = n > 1 ? sqDiffSum / (n - 1) : 0;
  const popVariance = sqDiffSum / n;

  return {
    valid: true,
    count: n,
    sum: Number(sum.toFixed(4)),
    mean: Number(mean.toFixed(4)),
    median: Number(median.toFixed(4)),
    modes,
    min: sorted[0],
    max: sorted[n - 1],
    range: Number((sorted[n - 1] - sorted[0]).toFixed(4)),
    sampleVariance: Number(sampleVariance.toFixed(4)),
    sampleSd: Number(Math.sqrt(sampleVariance).toFixed(4)),
    popSd: Number(Math.sqrt(popVariance).toFixed(4)),
    q1: Number(q1.toFixed(4)),
    q3: Number(q3.toFixed(4)),
    iqr: Number((q3 - q1).toFixed(4)),
  };
}
