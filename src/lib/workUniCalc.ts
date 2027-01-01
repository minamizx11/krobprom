/**
 * Pure Node-safe Working Adult & Thai University Utilities (Wave 11: Tools #91–100)
 * Zero DOM / Browser dependencies for Vitest Node testing.
 */

function clampNonNegative(n: number): number {
  if (!Number.isFinite(n) || n < 0) return 0;
  return n;
}

function round2(n: number): number {
  return Math.round((n + Number.EPSILON) * 100) / 100;
}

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
// 91. Thai Student Loan Fund (กยศ.) Repayment Schedule
// ============================================================================

const SLF_SCHEDULES: Record<5 | 10 | 15, number[]> = {
  15: [1.5, 2.5, 3, 3.5, 4, 4.5, 5, 6, 7, 8, 9, 10, 11, 12, 13],
  10: [3.25, 5.5, 6.75, 7.75, 9, 10, 11.25, 13, 15.5, 18],
  5: [10, 17.25, 20.75, 24.25, 27.75],
};

export interface StudentLoanYearRow {
  year: number;
  ratePct: number;
  principalDue: number;
  interestDue: number;
  yearlyTotal: number;
  monthlyAvg: number;
  dailyAvg: number;
  remainingPrincipalAfter: number;
}

export interface StudentLoanScheduleResult {
  principal: number;
  years: 5 | 10 | 15;
  interestRatePct: number;
  totalPrincipal: number;
  totalInterest: number;
  grandTotal: number;
  rows: StudentLoanYearRow[];
}

export function calculateStudentLoanSchedule(
  principal: number,
  years: 5 | 10 | 15 = 15,
  interestRatePct = 1
): StudentLoanScheduleResult {
  const p = clampNonNegative(principal);
  const rate = clampNonNegative(interestRatePct) / 100;
  const pcts = SLF_SCHEDULES[years];

  let remaining = p;
  let totalPrincipal = 0;
  let totalInterest = 0;
  const rows: StudentLoanYearRow[] = [];

  for (let i = 0; i < pcts.length; i++) {
    const pct = pcts[i];
    const isLast = i === pcts.length - 1;
    // Standard กยศ.: interest is charged on remaining principal (year 1 is grace-free in many cases, or 1%/yr on remaining)
    const interestDue = i === 0 ? 0 : round2(remaining * rate);
    const principalDue = isLast ? round2(remaining) : round2((p * pct) / 100);
    remaining = Math.max(0, round2(remaining - principalDue));

    const yearlyTotal = round2(principalDue + interestDue);
    totalPrincipal = round2(totalPrincipal + principalDue);
    totalInterest = round2(totalInterest + interestDue);

    rows.push({
      year: i + 1,
      ratePct: pct,
      principalDue,
      interestDue,
      yearlyTotal,
      monthlyAvg: round2(yearlyTotal / 12),
      dailyAvg: round2(yearlyTotal / 365),
      remainingPrincipalAfter: remaining,
    });
  }

  return {
    principal: round2(p),
    years,
    interestRatePct,
    totalPrincipal,
    totalInterest,
    grandTotal: round2(totalPrincipal + totalInterest),
    rows,
  };
}

// ============================================================================
// 92. Research Sample Size Calculator (Taro Yamane & Cochran)
// ============================================================================

const Z_SCORES: Record<90 | 95 | 99, number> = {
  90: 1.645,
  95: 1.96,
  99: 2.576,
};

export interface SampleSizeResult {
  mode: "yamane" | "cochran";
  baseSampleSize: number;
  adjustedSampleSize: number;
  zScore: number;
  formulaLabel: string;
}

export function calculateSampleSize(
  mode: "yamane" | "cochran",
  populationN: number,
  marginOfErrorE: number,
  confidencePct: 90 | 95 | 99 = 95,
  responseRatePct = 100
): SampleSizeResult {
  const N = Math.max(1, clampNonNegative(populationN));
  const e = Math.max(0.001, Math.min(0.5, clampNonNegative(marginOfErrorE)));
  const z = Z_SCORES[confidencePct];
  const respRate = Math.max(10, Math.min(100, clampNonNegative(responseRatePct))) / 100;

  let baseSampleSize = 0;
  let formulaLabel = "";

  if (mode === "yamane") {
    baseSampleSize = Math.ceil(N / (1 + N * e * e));
    formulaLabel = `n = N / (1 + N·e²) = ${N.toLocaleString("en-US")} / (1 + ${N.toLocaleString("en-US")} × ${e}²)`;
  } else {
    baseSampleSize = Math.ceil((z * z * 0.25) / (e * e));
    formulaLabel = `n = (Z² × 0.25) / e² = (${z}² × 0.25) / ${e}²`;
  }

  const adjustedSampleSize = Math.ceil(baseSampleSize / respRate);

  return {
    mode,
    baseSampleSize,
    adjustedSampleSize,
    zScore: z,
    formulaLabel,
  };
}

// ============================================================================
// 93. Thai Government Officer Pension & GPF (กบข.) Calculator
// ============================================================================

export interface GovPensionResult {
  isGpfMember: boolean;
  effectiveYears: number;
  gratuityLumpSum: number;
  monthlyPension: number;
  isCappedAt70Pct: boolean;
  survivorGratuity30x: number;
}

export function calculateGovPension(
  isGpfMember: boolean,
  finalSalary: number,
  avgLast60Salary: number,
  serviceYears: number,
  extraMonths = 0
): GovPensionResult {
  const finalSal = clampNonNegative(finalSalary);
  const avg60 = clampNonNegative(avgLast60Salary);
  const yrs = clampNonNegative(serviceYears);
  const mos = Math.max(0, Math.min(11, Math.round(clampNonNegative(extraMonths))));

  // Normal formula rounds > 6 months up to 1 full year
  const normalYears = yrs + (mos > 6 ? 1 : 0);
  const gratuityLumpSum = round2(finalSal * normalYears);

  if (!isGpfMember) {
    const monthlyPension = round2((finalSal * normalYears) / 50);
    return {
      isGpfMember: false,
      effectiveYears: normalYears,
      gratuityLumpSum,
      monthlyPension,
      isCappedAt70Pct: false,
      survivorGratuity30x: round2(monthlyPension * 30),
    };
  }

  // GPF member: (avgLast60 * exactYears) / 50, capped at 70% of avgLast60
  const exactYears = Math.round((yrs + mos / 12) * 100) / 100;
  const rawPension = (avg60 * exactYears) / 50;
  const cap70 = avg60 * 0.7;
  const isCappedAt70Pct = rawPension > cap70 && avg60 > 0;
  const monthlyPension = round2(Math.min(cap70, rawPension));

  return {
    isGpfMember: true,
    effectiveYears: exactYears,
    gratuityLumpSum,
    monthlyPension,
    isCappedAt70Pct,
    survivorGratuity30x: round2(monthlyPension * 30),
  };
}

// ============================================================================
// 94. VAT 7% Calculator (Add / Extract)
// ============================================================================

export interface Vat7Result {
  priceBeforeVat: number;
  vatAmount: number;
  totalWithVat: number;
  vatRatePct: number;
}

export function calculateVat7(
  amount: number,
  mode: "add-vat" | "extract-vat",
  vatRatePct = 7
): Vat7Result {
  const amt = clampNonNegative(amount);
  const rate = clampNonNegative(vatRatePct) / 100;

  if (mode === "add-vat") {
    const priceBeforeVat = round2(amt);
    const vatAmount = round2(amt * rate);
    const totalWithVat = round2(priceBeforeVat + vatAmount);
    return { priceBeforeVat, vatAmount, totalWithVat, vatRatePct };
  }

  // extract-vat
  const priceBeforeVat = round2(amt / (1 + rate));
  const vatAmount = round2(amt - priceBeforeVat);
  return {
    priceBeforeVat,
    vatAmount,
    totalWithVat: round2(amt),
    vatRatePct,
  };
}

// ============================================================================
// 95. Thai Water Bill Estimator (MWA กปน. / PWA กปภ.)
// ============================================================================

interface WaterTier {
  limit: number; // max units in this tier (cumulative)
  rate: number;
}

const MWA_RESIDENTIAL_TIERS: WaterTier[] = [
  { limit: 30, rate: 8.5 },
  { limit: 40, rate: 10.03 },
  { limit: 50, rate: 10.35 },
  { limit: 60, rate: 10.68 },
  { limit: 70, rate: 11.0 },
  { limit: 80, rate: 11.33 },
  { limit: 90, rate: 12.5 },
  { limit: 100, rate: 12.82 },
  { limit: 120, rate: 13.15 },
  { limit: 160, rate: 13.47 },
  { limit: 200, rate: 13.8 },
  { limit: Infinity, rate: 14.45 },
];

const PWA_RESIDENTIAL_TIERS: WaterTier[] = [
  { limit: 10, rate: 10.2 },
  { limit: 20, rate: 16.0 },
  { limit: 30, rate: 19.0 },
  { limit: 50, rate: 21.2 },
  { limit: 80, rate: 21.6 },
  { limit: 100, rate: 21.65 },
  { limit: 300, rate: 21.7 },
  { limit: Infinity, rate: 21.75 },
];

export interface WaterBillResult {
  provider: "mwa" | "pwa";
  units: number;
  waterCharge: number;
  serviceFee: number;
  subtotalBeforeVat: number;
  vat7: number;
  totalBill: number;
}

export function calculateWaterBill(
  units: number,
  provider: "mwa" | "pwa"
): WaterBillResult {
  const u = clampNonNegative(units);
  const tiers = provider === "mwa" ? MWA_RESIDENTIAL_TIERS : PWA_RESIDENTIAL_TIERS;
  const serviceFee = provider === "mwa" ? 25 : 30;

  let prevLimit = 0;
  let waterCharge = 0;

  for (const tier of tiers) {
    if (u <= prevLimit) break;
    const tierUnits = Math.min(u, tier.limit) - prevLimit;
    if (tierUnits > 0) {
      waterCharge += tierUnits * tier.rate;
    }
    prevLimit = tier.limit;
  }

  const waterRounded = round2(waterCharge);
  const subtotalBeforeVat = round2(waterRounded + serviceFee);
  const vat7 = round2(subtotalBeforeVat * 0.07);
  const totalBill = round2(subtotalBeforeVat + vat7);

  return {
    provider,
    units: u,
    waterCharge: waterRounded,
    serviceFee,
    subtotalBeforeVat,
    vat7,
    totalBill,
  };
}

// ============================================================================
// 96. Probation & Resignation Notice Date Calculator (UTC-safe)
// ============================================================================

export interface ProbationDatesResult {
  valid: boolean;
  day90Iso: string;
  day119Iso: string;
  day120Iso: string;
  customEndIso: string;
  oneYearIso: string;
  resignNotice30DaysBeforeCustomIso: string;
}

export function calculateProbationDates(
  startDateIso: string,
  probationDays = 119
): ProbationDatesResult {
  const start = parseIsoUtc(startDateIso);
  if (!start) {
    return {
      valid: false,
      day90Iso: "",
      day119Iso: "",
      day120Iso: "",
      customEndIso: "",
      oneYearIso: "",
      resignNotice30DaysBeforeCustomIso: "",
    };
  }

  const customDays = Math.max(1, Math.round(clampNonNegative(probationDays)));
  // Inclusive count: start day is day 1, so Nth day is start + (N - 1) days
  const day90 = addDaysUtc(start, 89);
  const day119 = addDaysUtc(start, 118);
  const day120 = addDaysUtc(start, 119);
  const customEnd = addDaysUtc(start, customDays - 1);
  const oneYear = new Date(
    Date.UTC(start.getUTCFullYear() + 1, start.getUTCMonth(), start.getUTCDate())
  );
  const resignNotice = addDaysUtc(customEnd, -30);

  return {
    valid: true,
    day90Iso: formatIsoUtc(day90),
    day119Iso: formatIsoUtc(day119),
    day120Iso: formatIsoUtc(day120),
    customEndIso: formatIsoUtc(customEnd),
    oneYearIso: formatIsoUtc(oneYear),
    resignNotice30DaysBeforeCustomIso: formatIsoUtc(resignNotice),
  };
}

// ============================================================================
// 97. Job Offer & Salary Raise Comparator
// ============================================================================

export interface JobOfferInput {
  monthlySalary: number;
  bonusMonths: number;
  monthlyAllowance: number;
  monthlyCommuteCost: number;
}

export interface JobOfferCompareResult {
  currentAnnualNet: number;
  newAnnualNet: number;
  annualDiff: number;
  monthlyDiff: number;
  percentChange: number;
  isNewBetter: boolean;
}

function calcAnnualNetOffer(o: JobOfferInput): number {
  const sal = clampNonNegative(o.monthlySalary);
  const bonus = clampNonNegative(o.bonusMonths);
  const allow = clampNonNegative(o.monthlyAllowance);
  const commute = clampNonNegative(o.monthlyCommuteCost);
  return sal * 12 + sal * bonus + allow * 12 - commute * 12;
}

export function compareJobOffers(
  currentOffer: JobOfferInput,
  newOffer: JobOfferInput
): JobOfferCompareResult {
  const currentAnnualNet = round2(calcAnnualNetOffer(currentOffer));
  const newAnnualNet = round2(calcAnnualNetOffer(newOffer));
  const annualDiff = round2(newAnnualNet - currentAnnualNet);
  const monthlyDiff = round2(annualDiff / 12);
  const percentChange =
    currentAnnualNet > 0 ? round2((annualDiff / currentAnnualNet) * 100) : 0;

  return {
    currentAnnualNet,
    newAnnualNet,
    annualDiff,
    monthlyDiff,
    percentChange,
    isNewBetter: annualDiff > 0,
  };
}

// ============================================================================
// 98. Likert 5-Point Questionnaire Stats (Mean / S.D. / Thai Interpretation)
// ============================================================================

export interface LikertStatsResult {
  count: number;
  mean: number;
  sdSample: number;
  sdPop: number;
  min: number;
  max: number;
  interpretation: string;
}

export function interpretLikert5(mean: number): string {
  if (mean >= 4.51) return "มากที่สุด (4.51 – 5.00)";
  if (mean >= 3.51) return "มาก (3.51 – 4.50)";
  if (mean >= 2.51) return "ปานกลาง (2.51 – 3.50)";
  if (mean >= 1.51) return "น้อย (1.51 – 2.50)";
  return "น้อยที่สุด (1.00 – 1.50)";
}

export function calculateLikertStats(values: number[]): LikertStatsResult {
  const clean = values.filter((v) => Number.isFinite(v));
  const count = clean.length;

  if (count === 0) {
    return {
      count: 0,
      mean: 0,
      sdSample: 0,
      sdPop: 0,
      min: 0,
      max: 0,
      interpretation: "-",
    };
  }

  const sum = clean.reduce((acc, v) => acc + v, 0);
  const mean = sum / count;
  const min = Math.min(...clean);
  const max = Math.max(...clean);

  const sqDiffSum = clean.reduce((acc, v) => acc + Math.pow(v - mean, 2), 0);
  const sdPop = Math.sqrt(sqDiffSum / count);
  const sdSample = count > 1 ? Math.sqrt(sqDiffSum / (count - 1)) : 0;

  const meanRounded = round2(mean);
  return {
    count,
    mean: meanRounded,
    sdSample: round2(sdSample),
    sdPop: round2(sdPop),
    min,
    max,
    interpretation: interpretLikert5(meanRounded),
  };
}
