/**
 * Pure Node-safe Teen, Social & Lifestyle Utilities (Wave 10: Tools #81–90)
 * Zero DOM / Browser dependencies for Vitest Node testing.
 */

function parseIsoUtc(iso: string): Date | null {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso.trim());
  if (!m) return null;
  const y = Number(m[1]);
  const mo = Number(m[2]);
  const d = Number(m[3]);
  const dt = new Date(Date.UTC(y, mo - 1, d));
  if (
    dt.getUTCFullYear() !== y ||
    dt.getUTCMonth() !== mo - 1 ||
    dt.getUTCDate() !== d
  ) {
    return null;
  }
  return dt;
}

function formatIsoUtc(dt: Date): string {
  const y = dt.getUTCFullYear();
  const m = String(dt.getUTCMonth() + 1).padStart(2, "0");
  const d = String(dt.getUTCDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

function addDaysUtc(dt: Date, days: number): Date {
  return new Date(dt.getTime() + days * 86_400_000);
}

// ============================================================================
// 81. Love Days & Anniversary Milestone Calculator
// ============================================================================

export interface LoveDaysResult {
  valid: boolean;
  isFuture: boolean;
  totalDays: number;
  years: number;
  months: number;
  days: number;
  nextMilestoneLabel: string;
  nextMilestoneDateIso: string;
  daysUntilMilestone: number;
}

export function calculateLoveDays(
  startDateIso: string,
  todayIso: string
): LoveDaysResult {
  const start = parseIsoUtc(startDateIso);
  const today = parseIsoUtc(todayIso);

  if (!start || !today) {
    return {
      valid: false,
      isFuture: false,
      totalDays: 0,
      years: 0,
      months: 0,
      days: 0,
      nextMilestoneLabel: "-",
      nextMilestoneDateIso: "",
      daysUntilMilestone: 0,
    };
  }

  const diffDays = Math.floor((today.getTime() - start.getTime()) / 86_400_000);
  if (diffDays < 0) {
    return {
      valid: true,
      isFuture: true,
      totalDays: 0,
      years: 0,
      months: 0,
      days: 0,
      nextMilestoneLabel: "วันเริ่มต้นคบกัน",
      nextMilestoneDateIso: startDateIso,
      daysUntilMilestone: Math.abs(diffDays),
    };
  }

  // Exact Y/M/D breakdown in UTC
  let years = today.getUTCFullYear() - start.getUTCFullYear();
  let months = today.getUTCMonth() - start.getUTCMonth();
  let days = today.getUTCDate() - start.getUTCDate();

  if (days < 0) {
    months -= 1;
    const prevMonthLastDay = new Date(
      Date.UTC(today.getUTCFullYear(), today.getUTCMonth(), 0)
    ).getUTCDate();
    days += prevMonthLastDay;
  }
  if (months < 0) {
    years -= 1;
    months += 12;
  }

  // Next milestone: 100, 200, 365, 500, 1000, or next yearly anniversary
  const dayMilestones = [100, 200, 365, 500, 1000];
  let nextMilestoneLabel = "";
  let nextMilestoneDate: Date | null = null;

  for (const m of dayMilestones) {
    if (diffDays < m) {
      nextMilestoneLabel = m === 365 ? "ครบรอบ 1 ปี (365 วัน)" : `ครบ ${m.toLocaleString("en-US")} วัน`;
      nextMilestoneDate = addDaysUtc(start, m);
      break;
    }
  }

  if (!nextMilestoneDate) {
    const nextYearNum = years + 1;
    nextMilestoneLabel = `ครบรอบ ${nextYearNum} ปี`;
    nextMilestoneDate = new Date(
      Date.UTC(
        start.getUTCFullYear() + nextYearNum,
        start.getUTCMonth(),
        start.getUTCDate()
      )
    );
  }

  const daysUntilMilestone = Math.max(
    0,
    Math.ceil((nextMilestoneDate.getTime() - today.getTime()) / 86_400_000)
  );

  return {
    valid: true,
    isFuture: false,
    totalDays: diffDays,
    years,
    months,
    days,
    nextMilestoneLabel,
    nextMilestoneDateIso: formatIsoUtc(nextMilestoneDate),
    daysUntilMilestone,
  };
}

// ============================================================================
// 82. Fancy Unicode Text Transformer (Bio IG / TikTok / Game Names)
// ============================================================================

export type FancyTextStyle =
  | "bold"
  | "italic"
  | "script"
  | "monospace"
  | "bubble"
  | "smallcaps"
  | "vaporwave";

const SMALLCAPS_MAP: Record<string, string> = {
  a: "ᴀ", b: "ʙ", c: "ᴄ", d: "ᴅ", e: "ᴇ", f: "ғ", g: "ɢ", h: "ʜ", i: "ɪ",
  j: "ᴊ", k: "ᴋ", l: "ʟ", m: "ᴍ", n: "ɴ", o: "ᴏ", p: "ᴘ", q: "ǫ", r: "ʀ",
  s: "s", t: "ᴛ", u: "ᴜ", v: "ᴠ", w: "ᴡ", x: "x", y: "ʏ", z: "ᴢ",
};

const SCRIPT_EXCEPTIONS: Record<string, string> = {
  B: "ℬ", E: "ℰ", F: "ℱ", H: "ℋ", I: "ℐ", L: "ℒ", M: "ℳ", R: "ℛ",
  e: "ℯ", g: "ℊ", o: "ℴ",
};

export function transformFancyText(text: string, style: FancyTextStyle): string {
  const chars = Array.from(text);
  return chars
    .map((ch) => {
      const code = ch.charCodeAt(0);
      const isUpper = code >= 65 && code <= 90;
      const isLower = code >= 97 && code <= 122;
      const isDigit = code >= 48 && code <= 57;

      if (style === "vaporwave") {
        if (code === 32) return "\u3000";
        if (code >= 33 && code <= 126) return String.fromCharCode(code + 0xfee0);
        return ch;
      }

      if (style === "smallcaps") {
        if (isLower) return SMALLCAPS_MAP[ch] ?? ch;
        return ch;
      }

      if (style === "bubble") {
        if (isUpper) return String.fromCodePoint(0x24b6 + (code - 65));
        if (isLower) return String.fromCodePoint(0x24d0 + (code - 97));
        if (isDigit) return code === 48 ? "⓪" : String.fromCodePoint(0x2460 + (code - 49));
        return ch;
      }

      if (style === "bold") {
        if (isUpper) return String.fromCodePoint(0x1d5d4 + (code - 65));
        if (isLower) return String.fromCodePoint(0x1d5ee + (code - 97));
        if (isDigit) return String.fromCodePoint(0x1d7ec + (code - 48));
        return ch;
      }

      if (style === "italic") {
        if (isUpper) return String.fromCodePoint(0x1d608 + (code - 65));
        if (isLower) return String.fromCodePoint(0x1d622 + (code - 97));
        return ch;
      }

      if (style === "script") {
        if (SCRIPT_EXCEPTIONS[ch]) return SCRIPT_EXCEPTIONS[ch];
        if (isUpper) return String.fromCodePoint(0x1d49c + (code - 65));
        if (isLower) return String.fromCodePoint(0x1d4b6 + (code - 97));
        return ch;
      }

      // monospace
      if (isUpper) return String.fromCodePoint(0x1d670 + (code - 65));
      if (isLower) return String.fromCodePoint(0x1d68a + (code - 97));
      if (isDigit) return String.fromCodePoint(0x1d7f6 + (code - 48));
      return ch;
    })
    .join("");
}

// ============================================================================
// 83. Sleep Cycle Calculator (90-minute REM cycles)
// ============================================================================

export interface SleepCycleOption {
  cycles: number;
  sleepHours: number;
  timeHHMM: string;
  recommended: boolean;
  label: string;
}

function parseHHMM(hhmm: string): number | null {
  const m = /^(\d{1,2}):(\d{2})$/.exec(hhmm.trim());
  if (!m) return null;
  const h = Number(m[1]);
  const min = Number(m[2]);
  if (h < 0 || h > 23 || min < 0 || min > 59) return null;
  return h * 60 + min;
}

function formatMinutesHHMM(totalMinutes: number): string {
  const mod = ((totalMinutes % 1440) + 1440) % 1440;
  const h = Math.floor(mod / 60);
  const m = mod % 60;
  return `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}`;
}

export function calculateSleepCycles(
  mode: "wake-at" | "sleep-now",
  timeHHMM: string,
  fallAsleepMinutes = 15
): SleepCycleOption[] {
  const baseMin = parseHHMM(timeHHMM);
  if (baseMin === null) return [];

  const fallMin = Math.max(0, Math.round(fallAsleepMinutes));
  const cycleCounts = [6, 5, 4];

  return cycleCounts.map((cycles) => {
    const durationMin = cycles * 90;
    const targetMin =
      mode === "wake-at"
        ? baseMin - durationMin - fallMin
        : baseMin + durationMin + fallMin;

    return {
      cycles,
      sleepHours: durationMin / 60,
      timeHHMM: formatMinutesHHMM(targetMin),
      recommended: cycles >= 5,
      label:
        cycles === 6
          ? "แนะนำที่สุด (9 ชม. เต็มอิ่ม)"
          : cycles === 5
          ? "แนะนำที่สุด (7.5 ชม. สมดุล)"
          : "พอใช้ในวันเร่งด่วน (6 ชม.)",
    };
  });
}

// ============================================================================
// 84. Period & Ovulation Cycle Estimator
// ============================================================================

export interface PeriodPrediction {
  cycleNumber: number;
  periodStartIso: string;
  periodEndIso: string;
  ovulationIso: string;
  fertileStartIso: string;
  fertileEndIso: string;
}

export function calculatePeriodCycle(
  lastPeriodIso: string,
  cycleLengthDays = 28,
  periodDurationDays = 5
): PeriodPrediction[] {
  const start = parseIsoUtc(lastPeriodIso);
  if (!start) return [];

  const cycle = Math.max(21, Math.min(45, Math.round(cycleLengthDays)));
  const duration = Math.max(2, Math.min(10, Math.round(periodDurationDays)));

  const results: PeriodPrediction[] = [];
  for (let i = 1; i <= 3; i++) {
    const nextStart = addDaysUtc(start, cycle * i);
    const nextEnd = addDaysUtc(nextStart, duration - 1);
    const ovulation = addDaysUtc(nextStart, -14);
    const fertileStart = addDaysUtc(ovulation, -2);
    const fertileEnd = addDaysUtc(ovulation, 2);

    results.push({
      cycleNumber: i,
      periodStartIso: formatIsoUtc(nextStart),
      periodEndIso: formatIsoUtc(nextEnd),
      ovulationIso: formatIsoUtc(ovulation),
      fertileStartIso: formatIsoUtc(fertileStart),
      fertileEndIso: formatIsoUtc(fertileEnd),
    });
  }
  return results;
}

// ============================================================================
// 85. Typing Speed Stats (WPM / CPM / Accuracy)
// ============================================================================

export interface TypingStatsResult {
  wpm: number;
  cpm: number;
  correctChars: number;
  incorrectChars: number;
  totalTyped: number;
  accuracyPct: number;
}

export function calculateTypingStats(
  targetText: string,
  typedText: string,
  elapsedSeconds: number
): TypingStatsResult {
  const targetChars = Array.from(targetText);
  const typedChars = Array.from(typedText);
  const totalTyped = typedChars.length;

  let correctChars = 0;
  let incorrectChars = 0;

  for (let i = 0; i < totalTyped; i++) {
    if (i < targetChars.length && typedChars[i] === targetChars[i]) {
      correctChars += 1;
    } else {
      incorrectChars += 1;
    }
  }

  const accuracyPct =
    totalTyped > 0 ? Math.round((correctChars / totalTyped) * 1000) / 10 : 100;

  if (!Number.isFinite(elapsedSeconds) || elapsedSeconds <= 0) {
    return {
      wpm: 0,
      cpm: 0,
      correctChars,
      incorrectChars,
      totalTyped,
      accuracyPct,
    };
  }

  const minutes = elapsedSeconds / 60;
  const cpm = Math.round(correctChars / minutes);
  const wpm = Math.round(correctChars / 5 / minutes);

  return {
    wpm,
    cpm,
    correctChars,
    incorrectChars,
    totalTyped,
    accuracyPct,
  };
}

// ============================================================================
// 86. Fun Lucky Number Sum (Phone / License Plate)
// ============================================================================

export interface LuckyNumberResult {
  digitsOnly: string;
  totalSum: number;
  digitalRoot: number;
  pairs: string[];
  meaningTitle: string;
  meaningDesc: string;
}

const DIGITAL_ROOT_MEANINGS: Record<number, { title: string; desc: string }> = {
  1: { title: "พลังผู้นำ & ความโดดเด่น", desc: "เหมาะกับคนกล้าตัดสินใจ มีความคิดสร้างสรรค์และเป็นตัวของตัวเองสูง" },
  2: { title: "เสน่ห์เมตตา & การเจรจา", desc: "เด่นด้านมิตรภาพ ความอ่อนโยน และการประสานงานกับผู้คนรอบข้าง" },
  3: { title: "ความขยัน & พลังลุยงาน", desc: "กระตือรือร้น มุ่งมั่น ฝ่าฟันอุปสรรคเก่ง เหมาะกับงานที่ต้องใช้พลังใจ" },
  4: { title: "การสื่อสาร & ค้าขายคล่อง", desc: "ไหวพริบดี พูดจาน่าเชื่อถือ เหมาะกับงานขาย การตลาด และงานออนไลน์" },
  5: { title: "สติปัญญา & ความมั่นคง", desc: "สุขุมรอบคอบ มีเหตุผล ผู้ใหญ่เอ็นดู และมักได้โอกาสดีๆ จากความรู้" },
  6: { title: "ศิลปะ ความสุข & การเงิน", desc: "มีรสนิยมดี รักความสวยงาม ดึงดูดความสบายใจและโอกาสทางการเงิน" },
  7: { title: "ความอดทน & ความสำเร็จระยะยาว", desc: "มุ่งมั่นรับผิดชอบสูง ค่อยๆ สร้างฐานะอย่างมั่นคงด้วยน้ำพักน้ำแรง" },
  8: { title: "วิสัยทัศน์กว้าง & โอกาสใหญ่", desc: "กล้าคิดกล้าทำ มองการณ์ไกล เหมาะกับงานธุรกิจและโปรเจกต์ขนาดใหญ่" },
  9: { title: "สิ่งศักดิ์สิทธิ์คุ้มครอง & ก้าวหน้า", desc: "ปรับตัวเก่ง ทันสมัย มีเซนส์ดี และมักแคล้วคลาดจากเรื่องไม่คาดฝัน" },
};

export function calculateLuckyNumberSum(input: string): LuckyNumberResult {
  const digitsOnly = input.replace(/[^0-9]/g, "");
  if (!digitsOnly) {
    return {
      digitsOnly: "",
      totalSum: 0,
      digitalRoot: 0,
      pairs: [],
      meaningTitle: "กรุณากรอกตัวเลข",
      meaningDesc: "พิมพ์เบอร์โทรศัพท์หรือเลขทะเบียนรถเพื่อคำนวณผลรวม",
    };
  }

  let totalSum = 0;
  for (const ch of digitsOnly) {
    totalSum += Number(ch);
  }

  let digitalRoot = totalSum;
  while (digitalRoot >= 10) {
    digitalRoot = String(digitalRoot)
      .split("")
      .reduce((acc, d) => acc + Number(d), 0);
  }

  const pairs: string[] = [];
  for (let i = 0; i < digitsOnly.length - 1; i++) {
    pairs.push(digitsOnly.slice(i, i + 2));
  }

  const meaning = DIGITAL_ROOT_MEANINGS[digitalRoot] ?? {
    title: "เลขแห่งความสมดุล",
    desc: "เริ่มต้นสิ่งใหม่ด้วยพลังบวกและความตั้งใจดี",
  };

  return {
    digitsOnly,
    totalSum,
    digitalRoot,
    pairs,
    meaningTitle: meaning.title,
    meaningDesc: meaning.desc,
  };
}

// ============================================================================
// 87. Instagram Grid Splitter Geometry (3x1 / 3x2 / 3x3)
// ============================================================================

export interface IgGridSlice {
  row: number;
  col: number;
  x: number;
  y: number;
  size: number;
  postOrder: number; // 1 = post first (bottom-right), N = post last (top-left)
}

export function computeIgGridSlices(
  imgW: number,
  imgH: number,
  cols: number,
  rows: number
): IgGridSlice[] {
  const w = Math.max(1, Math.round(imgW));
  const h = Math.max(1, Math.round(imgH));
  const c = Math.max(1, Math.round(cols));
  const r = Math.max(1, Math.round(rows));

  const cellSize = Math.max(1, Math.floor(Math.min(w / c, h / r)));
  const gridW = cellSize * c;
  const gridH = cellSize * r;
  const offsetX = Math.floor((w - gridW) / 2);
  const offsetY = Math.floor((h - gridH) / 2);

  const total = c * r;
  const slices: IgGridSlice[] = [];

  for (let row = 0; row < r; row++) {
    for (let col = 0; col < c; col++) {
      const topLeftIndex = row * c + col; // 0 .. total-1
      // On Instagram profile grid, the latest post appears top-left, so you post bottom-right FIRST!
      const postOrder = total - topLeftIndex;
      slices.push({
        row,
        col,
        x: offsetX + col * cellSize,
        y: offsetY + row * cellSize,
        size: cellSize,
        postOrder,
      });
    }
  }

  return slices;
}

// ============================================================================
// 90. World Clock Converter (Thai UTC+7 -> Target Offset)
// ============================================================================

export interface WorldTimeResult {
  valid: boolean;
  targetDateIso: string;
  targetTimeHHMM: string;
  dayShift: -1 | 0 | 1;
  dayShiftLabel: "วันก่อนหน้า" | "วันเดียวกัน" | "วันถัดไป";
}

export function convertWorldTime(
  thaiDateIso: string,
  thaiTimeHHMM: string,
  targetUtcOffsetHours: number
): WorldTimeResult {
  const baseDate = parseIsoUtc(thaiDateIso);
  const baseMin = parseHHMM(thaiTimeHHMM);

  if (!baseDate || baseMin === null || !Number.isFinite(targetUtcOffsetHours)) {
    return {
      valid: false,
      targetDateIso: "",
      targetTimeHHMM: "--:--",
      dayShift: 0,
      dayShiftLabel: "วันเดียวกัน",
    };
  }

  // Convert Thai (UTC+7) to UTC ms, then add target offset
  const thaiUtcMs =
    baseDate.getTime() + (baseMin - 7 * 60) * 60_000;
  const targetMs = thaiUtcMs + Math.round(targetUtcOffsetHours * 60) * 60_000;
  const targetDt = new Date(targetMs);

  const targetDateIso = formatIsoUtc(targetDt);
  const targetTimeHHMM = `${String(targetDt.getUTCHours()).padStart(2, "0")}:${String(
    targetDt.getUTCMinutes()
  ).padStart(2, "0")}`;

  const targetMidnightMs = Date.UTC(
    targetDt.getUTCFullYear(),
    targetDt.getUTCMonth(),
    targetDt.getUTCDate()
  );
  const diffDays = Math.round((targetMidnightMs - baseDate.getTime()) / 86_400_000);
  const dayShift: -1 | 0 | 1 = diffDays < 0 ? -1 : diffDays > 0 ? 1 : 0;
  const dayShiftLabel =
    dayShift === -1 ? "วันก่อนหน้า" : dayShift === 1 ? "วันถัดไป" : "วันเดียวกัน";

  return {
    valid: true,
    targetDateIso,
    targetTimeHHMM,
    dayShift,
    dayShiftLabel,
  };
}
