import type { ToolCategory, ToolItem } from "@/data/tools";

export type UniversalEngineType =
  | "formula"
  | "converter"
  | "template"
  | "checklist"
  | "scorecard"
  | "text-utility";

export type FormulaKernel =
  | "linear_sum"
  | "ratio_pct"
  | "compound_growth"
  | "loan_payment"
  | "break_even"
  | "weighted_avg"
  | "rate_time"
  | "energy_cost"
  | "unit_economics"
  | "tax_split"
  | "science_law"
  | "goal_planner";

export interface FormulaField {
  id: string;
  label: string;
  unit?: string;
  defaultValue: number;
  min?: number;
  max?: number;
  step?: number;
  weight?: number;
}

export interface FormulaOutputItem {
  label: string;
  value: string;
  subtext?: string;
  highlight?: boolean;
}

export interface FormulaConfig {
  kind: "formula";
  kernel: FormulaKernel;
  formulaText: string;
  fields: FormulaField[];
  params?: Record<string, number | string>;
  resultUnit?: string;
  resultLabel?: string;
  secondaryLabel?: string;
  tertiaryLabel?: string;
}

export interface ConverterUnit {
  id: string;
  label: string;
  factor: number;
  offset?: number;
}

export interface ConverterConfig {
  kind: "converter";
  defaultValue: number;
  defaultFrom: string;
  defaultTo: string;
  units: ConverterUnit[];
}

export interface TemplateField {
  id: string;
  label: string;
  placeholder: string;
  defaultValue: string;
  multiline?: boolean;
}

export interface TemplateConfig {
  kind: "template";
  fields: TemplateField[];
  templateBody: string;
  fileNamePrefix: string;
}

export interface ChecklistGroup {
  title: string;
  items: string[];
}

export interface ChecklistConfig {
  kind: "checklist";
  groups: ChecklistGroup[];
}

export interface ScorecardCriterion {
  id: string;
  label: string;
  weight: number;
  hint: string;
}

export interface ScorecardConfig {
  kind: "scorecard";
  criteria: ScorecardCriterion[];
  highAdvice: string;
  midAdvice: string;
  lowAdvice: string;
}

export type TextUtilityMode =
  | "word-stats"
  | "clean-format"
  | "citation-apa"
  | "flashcard-drill"
  | "slug-seo"
  | "bullet-summary"
  | "thai-formal"
  | "json-csv";

export interface TextUtilityConfig {
  kind: "text-utility";
  mode: TextUtilityMode;
  inputLabel: string;
  inputPlaceholder: string;
  sampleInput: string;
  outputLabel: string;
}

export type UniversalConfig =
  | FormulaConfig
  | ConverterConfig
  | TemplateConfig
  | ChecklistConfig
  | ScorecardConfig
  | TextUtilityConfig;

export interface UniversalToolSpec {
  slug: string;
  name: string;
  shortName: string;
  tagline: string;
  description: string;
  category: ToolCategory;
  audience: "student" | "work";
  iconName: ToolItem["iconName"];
  keywords: string[];
  highlights: string[];
  disclaimer?: string;
  config: UniversalConfig;
}

export function formatNumber(val: number, decimals = 2): string {
  if (!Number.isFinite(val)) return "0";
  const rounded = Math.abs(val) < 1e-9 ? 0 : val;
  return new Intl.NumberFormat("th-TH", {
    minimumFractionDigits: 0,
    maximumFractionDigits: decimals,
  }).format(rounded);
}

export function evaluateFormula(
  config: FormulaConfig,
  values: Record<string, number>
): FormulaOutputItem[] {
  const get = (idx: number, fallback = 0): number => {
    const f = config.fields[idx];
    if (!f) return fallback;
    const raw = values[f.id];
    return Number.isFinite(raw) ? raw : f.defaultValue;
  };
  const unit = config.resultUnit ?? "";
  const rLabel = config.resultLabel ?? "ผลลัพธ์หลัก";
  const sLabel = config.secondaryLabel ?? "ค่าประกอบเพิ่มเติม";
  const tLabel = config.tertiaryLabel ?? "สรุปต่อหน่วย / เปรียบเทียบ";
  const p = config.params ?? {};

  switch (config.kernel) {
    case "linear_sum": {
      let total = Number(p.offset ?? 0);
      config.fields.forEach((f, idx) => {
        total += get(idx) * (f.weight ?? 1);
      });
      const divisor = Math.max(1, Number(p.divisor ?? 1));
      const perUnit = total / divisor;
      const vat = total * 0.07;
      return [
        {
          label: rLabel,
          value: `${formatNumber(total, 2)} ${unit}`.trim(),
          highlight: true,
        },
        {
          label: sLabel,
          value: `${formatNumber(perUnit, 2)} ${unit}`.trim(),
        },
        {
          label: tLabel,
          value: `${formatNumber(total + vat, 2)} ${unit}`.trim(),
          subtext: "กรณีบวกเพิ่ม 7% / เผื่อสำรอง",
        },
      ];
    }

    case "ratio_pct": {
      const a = get(0);
      const b = get(1, 1);
      if (b <= 0) {
        return [
          {
            label: rLabel,
            value: "กรุณากรอกค่าฐานมากกว่า 0",
            subtext: "ไม่สามารถหารด้วย 0 หรือค่าติดลบได้",
            highlight: true,
          },
          {
            label: sLabel,
            value: `0 ${unit}`.trim(),
          },
          {
            label: tLabel,
            value: "0 เท่า",
          },
        ];
      }
      const pct = (a / b) * 100;
      const diff = b - a;
      const mult = a / b;
      return [
        {
          label: rLabel,
          value: `${formatNumber(pct, 2)}%`,
          highlight: true,
        },
        {
          label: sLabel,
          value: `${formatNumber(Math.abs(diff), 2)} ${unit}`.trim(),
          subtext:
            diff >= 0
              ? "ส่วนต่างคงเหลือเทียบฐาน"
              : "เกินกว่าฐานเปรียบเทียบ",
        },
        {
          label: tLabel,
          value: `${formatNumber(mult, 4)} เท่า`,
        },
      ];
    }

    case "compound_growth": {
      const principal = Math.max(0, get(0));
      const monthly = Math.max(0, get(1));
      const annualRate = Math.max(0, get(2)) / 100;
      const years = Math.max(0, get(3, 1));
      const n = Math.round(years * 12);
      const r = annualRate / 12;
      const factor = n > 0 ? Math.pow(1 + r, n) : 1;
      const fvPrincipal = principal * factor;
      const fvMonthly =
        n === 0
          ? 0
          : r > 0
            ? monthly * ((factor - 1) / r)
            : monthly * n;
      const total = fvPrincipal + fvMonthly;
      const invested = principal + monthly * n;
      if (!Number.isFinite(total)) {
        return [
          {
            label: rLabel,
            value: "ค่าเกินขอบเขตการคำนวณ",
            subtext: "กรุณาลดอัตราดอกเบี้ยหรือจำนวนปีลง",
            highlight: true,
          },
          {
            label: sLabel,
            value: `${formatNumber(invested, 0)} ${unit || "บาท"}`,
          },
          {
            label: tLabel,
            value: "-",
          },
        ];
      }
      const gain = Math.max(0, total - invested);
      return [
        {
          label: rLabel,
          value: `${formatNumber(total, 0)} ${unit || "บาท"}`,
          highlight: true,
        },
        {
          label: sLabel,
          value: `${formatNumber(invested, 0)} ${unit || "บาท"}`,
        },
        {
          label: tLabel,
          value: `+${formatNumber(gain, 0)} ${unit || "บาท"}`,
          subtext:
            invested > 0
              ? `ผลตอบแทนสะสม +${formatNumber((gain / invested) * 100, 1)}%`
              : undefined,
        },
      ];
    }

    case "loan_payment": {
      const amount = Math.max(0, get(0));
      const annualRate = Math.max(0, get(1)) / 100;
      const months = Math.max(1, Math.round(get(2, 12)));
      const r = annualRate / 12;
      const factor = r > 0 ? Math.pow(1 + r, months) : 1;
      const pmt =
        r > 0
          ? Number.isFinite(factor)
            ? (amount * r * factor) / (factor - 1)
            : amount * r
          : amount / months;
      const totalPaid = pmt * months;
      const totalInterest = Math.max(0, totalPaid - amount);
      return [
        {
          label: rLabel,
          value: `${formatNumber(pmt, 0)} ${unit || "บาท/เดือน"}`,
          highlight: true,
        },
        {
          label: sLabel,
          value: `${formatNumber(totalInterest, 0)} บาท`,
        },
        {
          label: tLabel,
          value: `${formatNumber(totalPaid, 0)} บาท`,
          subtext: `ผ่อนรวม ${months} งวด`,
        },
      ];
    }

    case "break_even": {
      const fixedCost = Math.max(0, get(0));
      const price = Math.max(0, get(1, 100));
      const varCost = Math.max(0, get(2));
      const cm = price - varCost;
      const bepUnits = cm > 0 ? Math.ceil(fixedCost / cm) : 0;
      const bepRevenue = bepUnits * price;
      const marginPct = price > 0 ? (cm / price) * 100 : 0;
      return [
        {
          label: rLabel,
          value:
            price <= 0
              ? "กรุณากรอกราคาขายมากกว่า 0"
              : cm > 0
                ? `${formatNumber(bepUnits, 0)} ${unit || "ชิ้น"}`
                : "ราคาขายต่ำกว่าต้นทุนผันแปร",
          highlight: true,
        },
        {
          label: sLabel,
          value: `${formatNumber(bepRevenue, 0)} บาท`,
        },
        {
          label: tLabel,
          value: `${formatNumber(marginPct, 1)}% (${formatNumber(cm, 2)} บาท/หน่วย)`,
        },
      ];
    }

    case "weighted_avg": {
      let weightedSum = 0;
      let totalWeight = 0;
      for (let i = 0; i < config.fields.length; i++) {
        const w = Math.max(0, config.fields[i].weight ?? 1);
        weightedSum += get(i) * w;
        totalWeight += w;
      }
      const avg = totalWeight > 0 ? weightedSum / totalWeight : 0;
      const maxScale = Number(p.maxScale ?? 100);
      const pct = maxScale > 0 ? (avg / maxScale) * 100 : avg;
      return [
        {
          label: rLabel,
          value: `${formatNumber(avg, 2)} ${unit}`.trim(),
          highlight: true,
        },
        {
          label: sLabel,
          value: `${formatNumber(pct, 1)}%`,
        },
        {
          label: tLabel,
          value:
            pct >= 80
              ? "ระดับดีมาก / ผ่านเกณฑ์สูง"
              : pct >= 60
                ? "ระดับผ่านมาตรฐาน"
                : "ควรทบทวนหรือปรับเพิ่มคะแนน",
        },
      ];
    }

    case "rate_time": {
      const total = Math.max(0, get(0));
      const rate = get(1, 1);
      const factor = Number(p.factor ?? 1);
      const perDayUnit = config.fields[0]?.unit ?? "";
      const perDay = total / Math.max(1, get(2, 7));
      if (rate <= 0) {
        return [
          {
            label: rLabel,
            value: "กรุณากรอกตัวหารมากกว่า 0",
            subtext: "อัตราหรือจำนวนต่อหน่วยต้องมากกว่า 0",
            highlight: true,
          },
          {
            label: sLabel,
            value: `0 ${unit}`.trim(),
            subtext: "รวมเวลาเผื่อ 15%",
          },
          {
            label: tLabel,
            value: `${formatNumber(perDay, 2)} ${perDayUnit}/รอบ`.trim(),
          },
        ];
      }
      const timeNeeded = (total / rate) * factor;
      const bufferTime = timeNeeded * 1.15;
      return [
        {
          label: rLabel,
          value: `${formatNumber(timeNeeded, 2)} ${unit}`.trim(),
          highlight: true,
        },
        {
          label: sLabel,
          value: `${formatNumber(bufferTime, 2)} ${unit}`.trim(),
          subtext: "รวมเผื่อ 15%",
        },
        {
          label: tLabel,
          value: `${formatNumber(perDay, 2)} ${perDayUnit}/รอบ`.trim(),
        },
      ];
    }

    case "energy_cost": {
      const scale = Math.max(1e-9, Number(p.scale ?? 1000));
      let unitsUsed = 0;
      let cost = 0;
      let days = 30;
      if (config.fields.length >= 4) {
        const power = Math.max(0, get(0));
        const hours = Math.max(0, get(1));
        days = Math.max(1, get(2, 30));
        const rate = Math.max(0, get(3, 4.18));
        unitsUsed = (power * hours * days) / scale;
        cost = unitsUsed * rate;
      } else if (config.fields.length === 3) {
        const a = Math.max(0, get(0));
        const b = Math.max(0, get(1));
        const c = Math.max(0, get(2));
        days = Math.max(1, b);
        unitsUsed = (a * b) / scale;
        cost = unitsUsed * c;
      } else {
        const a = Math.max(0, get(0));
        const b = Math.max(0, get(1));
        days = Math.max(1, b);
        unitsUsed = a / scale;
        cost = unitsUsed * b;
      }
      const isMoney = !unit || unit.includes("บาท");
      const baseUnit = unit ? unit.split("/")[0].trim() : "บาท";
      const yearly = cost * (365 / days);
      const perDayAvg = cost / days;
      return [
        {
          label: rLabel,
          value: `${formatNumber(cost, 2)} ${unit || "บาท"}`,
          highlight: true,
        },
        {
          label: sLabel,
          value: `${formatNumber(unitsUsed, 2)} หน่วย`,
        },
        {
          label: tLabel,
          value: isMoney
            ? `${formatNumber(yearly, 0)} บาท/ปี`
            : `${formatNumber(perDayAvg, 2)} ${baseUnit}/รอบ`,
        },
      ];
    }

    case "unit_economics": {
      const revenue = Math.max(0, get(0));
      const cost = Math.max(0, get(1));
      const qty = Math.max(1, config.fields.length >= 3 ? get(2, 1) : 1);
      const profit = (revenue - cost) * qty;
      const margin = revenue > 0 ? ((revenue - cost) / revenue) * 100 : 0;
      const roi = cost > 0 ? ((revenue - cost) / cost) * 100 : 0;
      return [
        {
          label: rLabel,
          value: `${formatNumber(profit, 2)} ${unit || "บาท"}`,
          highlight: true,
        },
        {
          label: sLabel,
          value: `${formatNumber(margin, 2)}%`,
        },
        {
          label: tLabel,
          value: `ROI ${formatNumber(roi, 1)}%`,
        },
      ];
    }

    case "tax_split": {
      const gross = Math.max(0, get(0));
      const ratePct = Math.max(0, get(1));
      const extra = Math.max(0, get(2));
      const taxAmount = (gross * ratePct) / 100;
      const net = gross - taxAmount - extra;
      const effectivePct = gross > 0 ? ((gross - net) / gross) * 100 : 0;
      const baseUnit = unit ? unit.split("/")[0].trim() : "บาท";
      return [
        {
          label: rLabel,
          value: `${formatNumber(net, 2)} ${unit || "บาท"}`,
          highlight: true,
        },
        {
          label: sLabel,
          value: `${formatNumber(taxAmount, 2)} ${baseUnit}`,
        },
        {
          label: tLabel,
          value: `อัตราหักรวม ${formatNumber(effectivePct, 2)}%`,
        },
      ];
    }

    case "science_law": {
      const k = Number(p.k ?? 1);
      const pa = Number(p.pa ?? 1);
      const pb = Number(p.pb ?? 1);
      const pc = Number(p.pc ?? 0);
      const a = get(0, 1);
      const b = pb !== 0 ? get(1, 1) : 1;
      const cIdx = pb === 0 ? 1 : 2;
      const rawC = pc !== 0 ? get(cIdx, 1) : 1;
      if (pc > 0 && rawC <= 0) {
        return [
          {
            label: rLabel,
            value: "กรุณากรอกตัวหารมากกว่า 0",
            subtext: "ไม่สามารถหารด้วย 0 หรือค่าติดลบได้",
            highlight: true,
          },
          {
            label: sLabel,
            value: `0 ${unit}`.trim(),
            subtext: "กรณีเพิ่มขนาด 2 เท่า",
          },
          {
            label: tLabel,
            value: `0 ${unit}`.trim(),
            subtext: "กรณีลดขนาดครึ่งหนึ่ง",
          },
        ];
      }
      const denom = pc !== 0 ? Math.pow(rawC, pc) : 1;
      const res =
        denom !== 0
          ? (k * Math.pow(a, pa) * Math.pow(b, pb)) / denom
          : NaN;
      if (!Number.isFinite(res)) {
        return [
          {
            label: rLabel,
            value: "ค่าอยู่นอกขอบเขตสูตร",
            subtext: "ตรวจสอบค่าติดลบหรือเลขยกกำลัง",
            highlight: true,
          },
          {
            label: sLabel,
            value: "-",
          },
          {
            label: tLabel,
            value: "-",
          },
        ];
      }
      const doubled = res * 2;
      const half = res / 2;
      return [
        {
          label: rLabel,
          value: `${formatNumber(res, 4)} ${unit}`.trim(),
          highlight: true,
        },
        {
          label: sLabel,
          value: `${formatNumber(doubled, 4)} ${unit}`.trim(),
          subtext: "กรณีเพิ่มขนาด 2 เท่า",
        },
        {
          label: tLabel,
          value: `${formatNumber(half, 4)} ${unit}`.trim(),
          subtext: "กรณีลดขนาดครึ่งหนึ่ง",
        },
      ];
    }

    case "goal_planner": {
      const target = Math.max(0, get(0));
      const current = Math.max(0, get(1));
      const periods = Math.max(1, get(2, 1));
      const remaining = Math.max(0, target - current);
      const perPeriod = remaining / periods;
      const progressPct = target > 0 ? Math.min(100, (current / target) * 100) : 100;
      const baseUnit = unit ? unit.split("/")[0].trim() : "";
      return [
        {
          label: rLabel,
          value: `${formatNumber(perPeriod, 2)} ${unit}`.trim(),
          highlight: true,
        },
        {
          label: sLabel,
          value: `${formatNumber(remaining, 2)} ${baseUnit}`.trim(),
        },
        {
          label: tLabel,
          value: `คืบหน้าแล้ว ${formatNumber(progressPct, 1)}%`,
        },
      ];
    }
  }
}

export function convertUnitValue(
  config: ConverterConfig,
  value: number,
  fromId: string,
  toId: string
): number {
  const from = config.units.find((u) => u.id === fromId) ?? config.units[0];
  const to = config.units.find((u) => u.id === toId) ?? config.units[1] ?? config.units[0];
  if (!from || !to || !Number.isFinite(value) || to.factor === 0) return 0;
  const baseValue = (value + (from.offset ?? 0)) * from.factor;
  const result = baseValue / to.factor - (to.offset ?? 0);
  return Number.isFinite(result) ? result : 0;
}

export function renderTemplateBody(
  templateBody: string,
  values: Record<string, string>
): string {
  return templateBody.replace(/\{\{(\w+)\}\}/g, (_, key: string) => {
    const v = values[key];
    return v && v.trim() ? v.trim() : `[กรอก${key}]`;
  });
}

export function evaluateScorecard(
  config: ScorecardConfig,
  scores: Record<string, number>
): { pct: number; level: "high" | "mid" | "low"; advice: string } {
  let weighted = 0;
  let maxWeighted = 0;
  for (const c of config.criteria) {
    const raw = scores[c.id];
    const safeScore = Number.isFinite(raw) ? raw : 3;
    const s = Math.min(5, Math.max(1, safeScore));
    const w = Math.max(0, c.weight);
    weighted += s * w;
    maxWeighted += 5 * w;
  }
  const pct = maxWeighted > 0 ? (weighted / maxWeighted) * 100 : 0;
  if (pct >= 75) {
    return { pct, level: "high", advice: config.highAdvice };
  }
  if (pct >= 50) {
    return { pct, level: "mid", advice: config.midAdvice };
  }
  return { pct, level: "low", advice: config.lowAdvice };
}

export function runTextUtility(mode: TextUtilityMode, input: string): string {
  const trimmed = input.trim();
  if (!trimmed) return "กรุณาพิมพ์หรือวางข้อความทางด้านซ้ายเพื่อประมวลผลทันที";

  switch (mode) {
    case "word-stats": {
      const chars = trimmed.length;
      const charsNoSpace = trimmed.replace(/\s+/g, "").length;
      const lines = trimmed.split(/\r?\n/).filter((l) => l.trim().length > 0).length;
      const words = trimmed.split(/\s+/).filter(Boolean).length;
      const readMin = Math.max(1, Math.ceil(charsNoSpace / 900));
      return [
        `จำนวนอักขระรวมเว้นวรรค: ${formatNumber(chars, 0)} ตัว`,
        `จำนวนอักขระไม่รวมเว้นวรรค: ${formatNumber(charsNoSpace, 0)} ตัว`,
        `จำนวนคำ (แยกตามช่องว่าง): ${formatNumber(words, 0)} คำ`,
        `จำนวนบรรทัด/ย่อหน้า: ${formatNumber(lines, 0)} บรรทัด`,
        `เวลาอ่านโดยประมาณ: ~${readMin} นาที`,
      ].join("\n");
    }

    case "clean-format": {
      return trimmed
        .replace(/[ \t]+/g, " ")
        .replace(/\n{3,}/g, "\n\n")
        .split(/\r?\n/)
        .map((line) => line.trim())
        .join("\n");
    }

    case "citation-apa": {
      const parts = trimmed.split("|").map((s) => s.trim());
      const author = parts[0] || "ชื่อผู้แต่ง";
      const year = parts[1] || "2569";
      const title = parts[2] || "ชื่อบทความหรือหนังสือ";
      const publisher = parts[3] || "สำนักพิมพ์/แหล่งที่มา";
      return [
        `รูปแบบ APA 7th Edition:`,
        `${author}. (${year}). ${title}. ${publisher}.`,
        ``,
        `อ้างอิงในเนื้อหา (In-text):`,
        `(${author}, ${year})`,
      ].join("\n");
    }

    case "flashcard-drill": {
      const lines = trimmed.split(/\r?\n/).filter((l) => l.trim().length > 0);
      return lines
        .map((line, i) => {
          const [q, a] = line.split(/[:|\t-]/).map((s) => s?.trim());
          return `การ์ด #${i + 1}\n• คำถาม/คำศัพท์: ${q || line}\n• คำตอบ/คำอธิบาย: ${a || "(เติมคำตอบหลังเครื่องหมาย : )"}`;
        })
        .join("\n\n");
    }

    case "slug-seo": {
      const slug = trimmed
        .toLowerCase()
        .replace(/[^a-z0-9ก-๙\s-]/g, "")
        .replace(/\s+/g, "-")
        .replace(/-+/g, "-")
        .replace(/^-|-$/g, "");
      return [
        `URL Slug: /${slug}`,
        `ความยาว Title: ${trimmed.length} ตัวอักษร (${trimmed.length <= 60 ? "เหมาะสมกับ Google SEO" : "ยาวเกิน 60 ตัวอักษร ควรย่อให้กระชับ"})`,
        `Hashtags แนะนำ: #${trimmed.split(/\s+/).slice(0, 4).join(" #")}`,
      ].join("\n");
    }

    case "bullet-summary": {
      const sentences = trimmed
        .split(/[\n.!?]+/)
        .map((s) => s.trim())
        .filter((s) => s.length > 2);
      return sentences.map((s, idx) => `${idx + 1}. ${s}`).join("\n");
    }

    case "thai-formal": {
      const formal = trimmed
        .replace(/ครับ\/ค่ะ|ครับ|ค่ะ/g, "")
        .replace(/ยังไง/g, "อย่างไร")
        .replace(/มั้ย/g, "หรือไม่")
        .replace(/เดี๋ยว/g, "ในภายหลัง")
        .replace(/โอเค/g, "เรียบร้อย/ตกลง")
        .replace(/\s+/g, " ")
        .trim();
      return `ฉบับปรับภาษาทางการเบื้องต้น:\n\nเรียน ผู้เกี่ยวข้อง\n\n${formal}\n\nจึงเรียนมาเพื่อโปรดพิจารณา\nขอแสดงความนับถือ`;
    }

    case "json-csv": {
      const rows = trimmed
        .split(/\r?\n/)
        .map((r) => r.trim())
        .filter(Boolean)
        .map((r) => r.split(/[,|\t]/).map((c) => c.trim()));
      if (rows.length < 2) {
        return JSON.stringify(rows, null, 2);
      }
      const headers = rows[0];
      const objects = rows.slice(1).map((row) => {
        const obj: Record<string, string> = {};
        headers.forEach((h, i) => {
          obj[h || `col_${i + 1}`] = row[i] ?? "";
        });
        return obj;
      });
      return JSON.stringify(objects, null, 2);
    }
  }
}

export function universalSpecToToolItem(spec: UniversalToolSpec): ToolItem {
  return {
    id: spec.slug,
    slug: spec.slug,
    href: `/tools/${spec.slug}`,
    name: spec.name,
    shortName: spec.shortName,
    tagline: spec.tagline,
    description: spec.description,
    category: spec.category,
    iconName: spec.iconName,
    clientOnlyBadge: true,
    keywords: spec.keywords,
    highlights: spec.highlights,
  };
}
