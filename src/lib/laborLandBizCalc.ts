/**
 * Pure Node-safe Labor Law, SSO, Land & Business Utilities (Wave 8: Tools #61–70)
 * Zero DOM / Browser dependencies for Vitest Node testing.
 */

function clampNonNegative(n: number): number {
  if (!Number.isFinite(n) || n < 0) return 0;
  return n;
}

function round2(n: number): number {
  return Math.round((n + Number.EPSILON) * 100) / 100;
}

// ============================================================================
// 61. Thai Labor Protection Act Sec. 118 Severance Pay Calculator
// ============================================================================

export interface SeverancePayResult {
  totalDays: number;
  dailyWage: number;
  severanceDays: number;
  tierLabel: string;
  severanceAmount: number;
  noticePayAmount: number;
  totalReceivable: number;
}

export function calculateSeverancePay(
  monthlyWage: number,
  serviceYears: number,
  serviceMonths: number,
  isTerminationWithoutNotice = false,
  remainingNoticeDays = 30,
  serviceDays = 0
): SeverancePayResult {
  const wage = clampNonNegative(monthlyWage);
  const yrs = clampNonNegative(serviceYears);
  const mos = clampNonNegative(serviceMonths);
  const extraDays = clampNonNegative(serviceDays);

  const totalDays = Math.round(yrs * 365 + mos * 30 + extraDays);
  const dailyWage = wage / 30;

  let severanceDays = 0;
  let tierLabel = "อายุงานไม่ครบ 120 วัน (ยังไม่ได้รับค่าชดเชยตาม ม.118)";

  if (totalDays >= 20 * 365) {
    severanceDays = 400;
    tierLabel = "อายุงานครบ 20 ปีขึ้นไป (400 วัน)";
  } else if (totalDays >= 10 * 365) {
    severanceDays = 300;
    tierLabel = "อายุงานครบ 10 ปี แต่ไม่ครบ 20 ปี (300 วัน)";
  } else if (totalDays >= 6 * 365) {
    severanceDays = 240;
    tierLabel = "อายุงานครบ 6 ปี แต่ไม่ครบ 10 ปี (240 วัน)";
  } else if (totalDays >= 3 * 365) {
    severanceDays = 180;
    tierLabel = "อายุงานครบ 3 ปี แต่ไม่ครบ 6 ปี (180 วัน)";
  } else if (totalDays >= 365) {
    severanceDays = 90;
    tierLabel = "อายุงานครบ 1 ปี แต่ไม่ครบ 3 ปี (90 วัน)";
  } else if (totalDays >= 120) {
    severanceDays = 30;
    tierLabel = "อายุงานครบ 120 วัน แต่ไม่ครบ 1 ปี (30 วัน)";
  }

  const severanceAmount = round2(dailyWage * severanceDays);
  const noticeDays = isTerminationWithoutNotice
    ? clampNonNegative(remainingNoticeDays)
    : 0;
  const noticePayAmount = round2(dailyWage * noticeDays);

  return {
    totalDays,
    dailyWage: round2(dailyWage),
    severanceDays,
    tierLabel,
    severanceAmount,
    noticePayAmount,
    totalReceivable: round2(severanceAmount + noticePayAmount),
  };
}

// ============================================================================
// 62. Thai Social Security Sec. 33 Old-Age Benefit Calculator
// ============================================================================

export interface SsoPensionResult {
  benefitType: "gratuity" | "pension";
  cappedSalary: number;
  monthsContributed: number;
  extraYearsBeyond15: number;
  pensionRatePct: number;
  monthlyPension: number;
  estimatedLumpSum: number;
  annualPension: number;
}

export function calculateSsoPension(
  monthsContributed: number,
  avgLast60MonthsSalary: number
): SsoPensionResult {
  const months = Math.round(clampNonNegative(monthsContributed));
  const rawSalary = clampNonNegative(avgLast60MonthsSalary);
  const cappedSalary = rawSalary > 0 ? Math.min(15000, Math.max(1650, rawSalary)) : 0;

  if (months < 180) {
    // Lump-sum gratuity (บำเหน็จ): <12 months = 3% (employee only), 12..179 = 6% (employee + employer)
    const rate = months < 12 ? 0.03 : 0.06;
    const estimatedLumpSum = round2(cappedSalary * rate * months);
    return {
      benefitType: "gratuity",
      cappedSalary: round2(cappedSalary),
      monthsContributed: months,
      extraYearsBeyond15: 0,
      pensionRatePct: 0,
      monthlyPension: 0,
      estimatedLumpSum,
      annualPension: 0,
    };
  }

  const extraYearsBeyond15 = Math.floor((months - 180) / 12);
  const pensionRatePct = round2(20 + extraYearsBeyond15 * 1.5);
  const monthlyPension = round2((cappedSalary * pensionRatePct) / 100);

  return {
    benefitType: "pension",
    cappedSalary: round2(cappedSalary),
    monthsContributed: months,
    extraYearsBeyond15,
    pensionRatePct,
    monthlyPension,
    estimatedLumpSum: 0,
    annualPension: round2(monthlyPension * 12),
  };
}

// ============================================================================
// 63. Thai Land & Building Tax Calculator (พ.ร.บ.ภาษีที่ดินฯ 2562)
// ============================================================================

export type LandPropertyType =
  | "agriculture"
  | "residence-primary"
  | "residence-other"
  | "commercial"
  | "vacant";

export interface LandTaxBracketRow {
  label: string;
  taxableAmount: number;
  ratePct: number;
  taxAmount: number;
}

export interface LandTaxResult {
  appraisedValue: number;
  exemptAmount: number;
  taxableBase: number;
  annualTax: number;
  effectiveRatePct: number;
  brackets: LandTaxBracketRow[];
}

interface TaxTier {
  from: number;
  to: number;
  ratePct: number;
  label: string;
}

const MILLION = 1_000_000;

function getLandTaxTiers(
  propertyType: LandPropertyType,
  isFirstHomeOrPrimary: boolean
): { exempt: number; tiers: TaxTier[] } {
  if (propertyType === "agriculture") {
    return {
      exempt: 50 * MILLION,
      tiers: [
        { from: 0, to: 75 * MILLION, ratePct: 0.01, label: "0 – 75 ล้านบาท" },
        { from: 75 * MILLION, to: 100 * MILLION, ratePct: 0.03, label: "75 – 100 ล้านบาท" },
        { from: 100 * MILLION, to: 500 * MILLION, ratePct: 0.05, label: "100 – 500 ล้านบาท" },
        { from: 500 * MILLION, to: 1000 * MILLION, ratePct: 0.07, label: "500 – 1,000 ล้านบาท" },
        { from: 1000 * MILLION, to: Infinity, ratePct: 0.1, label: "เกิน 1,000 ล้านบาท" },
      ],
    };
  }

  if (propertyType === "residence-primary" || isFirstHomeOrPrimary) {
    return {
      exempt: 50 * MILLION,
      tiers: [
        { from: 0, to: 25 * MILLION, ratePct: 0.03, label: "ส่วนเกิน 50 – 75 ล้านบาท" },
        { from: 25 * MILLION, to: 50 * MILLION, ratePct: 0.05, label: "ส่วนเกิน 75 – 100 ล้านบาท" },
        { from: 50 * MILLION, to: Infinity, ratePct: 0.1, label: "ส่วนเกิน 100 ล้านบาทขึ้นไป" },
      ],
    };
  }

  if (propertyType === "residence-other") {
    return {
      exempt: 0,
      tiers: [
        { from: 0, to: 50 * MILLION, ratePct: 0.02, label: "0 – 50 ล้านบาท" },
        { from: 50 * MILLION, to: 75 * MILLION, ratePct: 0.03, label: "50 – 75 ล้านบาท" },
        { from: 75 * MILLION, to: 100 * MILLION, ratePct: 0.05, label: "75 – 100 ล้านบาท" },
        { from: 100 * MILLION, to: Infinity, ratePct: 0.1, label: "เกิน 100 ล้านบาท" },
      ],
    };
  }

  // commercial & vacant (base 1st–3rd year rates)
  return {
    exempt: 0,
    tiers: [
      { from: 0, to: 50 * MILLION, ratePct: 0.3, label: "0 – 50 ล้านบาท" },
      { from: 50 * MILLION, to: 200 * MILLION, ratePct: 0.4, label: "50 – 200 ล้านบาท" },
      { from: 200 * MILLION, to: 1000 * MILLION, ratePct: 0.5, label: "200 – 1,000 ล้านบาท" },
      { from: 1000 * MILLION, to: 5000 * MILLION, ratePct: 0.6, label: "1,000 – 5,000 ล้านบาท" },
      { from: 5000 * MILLION, to: Infinity, ratePct: 0.7, label: "เกิน 5,000 ล้านบาท" },
    ],
  };
}

export function calculateLandTax(
  appraisedValue: number,
  propertyType: LandPropertyType,
  isFirstHomeOrPrimary = false
): LandTaxResult {
  const val = clampNonNegative(appraisedValue);
  const { exempt, tiers } = getLandTaxTiers(propertyType, isFirstHomeOrPrimary);
  const taxableBase = Math.max(0, val - exempt);

  const brackets: LandTaxBracketRow[] = [];
  let totalTax = 0;

  for (const t of tiers) {
    if (taxableBase <= t.from) break;
    const upper = Math.min(taxableBase, t.to);
    const slice = Math.max(0, upper - t.from);
    if (slice > 0) {
      const taxAmount = round2((slice * t.ratePct) / 100);
      totalTax += taxAmount;
      brackets.push({
        label: t.label,
        taxableAmount: round2(slice),
        ratePct: t.ratePct,
        taxAmount,
      });
    }
  }

  const annualTax = round2(totalTax);
  const effectiveRatePct = val > 0 ? round2((annualTax / val) * 10000) / 100 : 0;

  return {
    appraisedValue: round2(val),
    exemptAmount: exempt,
    taxableBase: round2(taxableBase),
    annualTax,
    effectiveRatePct,
    brackets,
  };
}

// ============================================================================
// 64. Thai Land Transfer Fee Estimator
// ============================================================================

export type LandSellerType = "individual" | "juristic";

export interface LandTransferFeeResult {
  taxBase: number;
  transferFee: number;
  mortgageFee: number;
  usesSpecificBusinessTax: boolean;
  specificBusinessTax: number;
  stampDuty: number;
  totalEstimatedFees: number;
}

export function calculateLandTransferFee(
  appraisedValue: number,
  salePrice: number,
  sellerType: LandSellerType,
  ownershipYears: number,
  hasHouseRegOver1Year: boolean,
  loanAmount = 0
): LandTransferFeeResult {
  const appraised = clampNonNegative(appraisedValue);
  const sale = clampNonNegative(salePrice);
  const years = clampNonNegative(ownershipYears);
  const loan = clampNonNegative(loanAmount);

  // Use higher of appraised value and sale price for transfer fee / stamp duty / SBT
  const taxBase = Math.max(appraised, sale);
  const transferFee = round2(taxBase * 0.02);
  const mortgageFee = round2(Math.min(200_000, loan * 0.01));

  // SBT 3.3% applies for juristic seller OR individual holding < 5 years without >=1 yr house reg
  const usesSpecificBusinessTax =
    sellerType === "juristic" || (years < 5 && !hasHouseRegOver1Year);

  const specificBusinessTax = usesSpecificBusinessTax ? round2(taxBase * 0.033) : 0;
  const stampDuty = usesSpecificBusinessTax ? 0 : round2(taxBase * 0.005);

  const totalEstimatedFees = round2(
    transferFee + mortgageFee + specificBusinessTax + stampDuty
  );

  return {
    taxBase: round2(taxBase),
    transferFee,
    mortgageFee,
    usesSpecificBusinessTax,
    specificBusinessTax,
    stampDuty,
    totalEstimatedFees,
  };
}

// ============================================================================
// 65. Unit Price Comparator
// ============================================================================

export interface UnitPriceInputItem {
  name: string;
  price: number;
  quantity: number;
  unitLabel: string;
}

export interface UnitPriceRankedItem extends UnitPriceInputItem {
  unitPrice: number;
  rank: number;
  isBest: boolean;
  savingPctVsWorst: number;
}

export function compareUnitPrice(
  items: UnitPriceInputItem[]
): UnitPriceRankedItem[] {
  const valid = items
    .filter((it) => it.quantity > 0 && it.price >= 0)
    .map((it) => ({
      ...it,
      unitPrice: it.price / it.quantity,
    }));

  if (valid.length === 0) return [];

  const sorted = [...valid].sort((a, b) => a.unitPrice - b.unitPrice);
  const worstPrice = sorted[sorted.length - 1].unitPrice;
  const bestPrice = sorted[0].unitPrice;

  return sorted.map((it, idx) => {
    const savingPctVsWorst =
      worstPrice > 0
        ? round2(((worstPrice - it.unitPrice) / worstPrice) * 100)
        : 0;
    return {
      ...it,
      unitPrice: Math.round(it.unitPrice * 10000) / 10000,
      rank: idx + 1,
      isBest: Math.abs(it.unitPrice - bestPrice) < 1e-9,
      savingPctVsWorst,
    };
  });
}

// ============================================================================
// 66. Shop / Cafe Breakeven Calculator
// ============================================================================

export interface ShopBreakevenResult {
  canBreakEven: boolean;
  contributionMargin: number;
  marginRatioPct: number;
  breakevenUnitsMonthly: number;
  breakevenUnitsDaily: number;
  breakevenRevenueMonthly: number;
}

export function calculateShopBreakeven(
  fixedCosts: number,
  pricePerUnit: number,
  variableCostPerUnit: number
): ShopBreakevenResult {
  const fixed = clampNonNegative(fixedCosts);
  const price = clampNonNegative(pricePerUnit);
  const varCost = clampNonNegative(variableCostPerUnit);
  const contributionMargin = round2(price - varCost);

  if (price <= varCost || price <= 0) {
    return {
      canBreakEven: false,
      contributionMargin,
      marginRatioPct: 0,
      breakevenUnitsMonthly: 0,
      breakevenUnitsDaily: 0,
      breakevenRevenueMonthly: 0,
    };
  }

  const breakevenUnitsMonthly = Math.ceil(fixed / contributionMargin);
  const breakevenUnitsDaily = Math.ceil(breakevenUnitsMonthly / 30);
  const breakevenRevenueMonthly = round2(breakevenUnitsMonthly * price);
  const marginRatioPct = round2((contributionMargin / price) * 100);

  return {
    canBreakEven: true,
    contributionMargin,
    marginRatioPct,
    breakevenUnitsMonthly,
    breakevenUnitsDaily,
    breakevenRevenueMonthly,
  };
}

// ============================================================================
// 67. CODE128 (Set B) Pure Encoder for Barcode Maker
// ============================================================================

const CODE128_PATTERNS: string[] = [
  "212222","222122","222221","121223","121322","131222","122213","122312","132212","221213",
  "221312","231212","112232","122132","122231","113222","123122","123221","223211","221132",
  "221231","213212","223112","312131","311222","321122","321221","312212","322112","322211",
  "212123","212321","232121","111323","131123","131321","112313","132113","132311","211313",
  "231113","231311","112133","112331","132131","113123","113321","133121","313121","211331",
  "231131","213113","213311","213131","311123","311321","331121","312113","312311","332111",
  "314111","221411","431111","111224","111422","121124","121421","141122","141221","112214",
  "112412","122114","122411","142112","142211","241211","221114","413111","241112","134111",
  "111242","121142","121241","114212","124112","124211","411212","421112","421211","212141",
  "214121","412121","111143","111341","131141","114113","114311","411113","411311","113141",
  "114131","311141","411131","211412","211214","211232","2331112",
];

/**
 * Encodes printable ASCII (codes 32..126) into CODE128 Set B binary modules ("1"=bar, "0"=space).
 */
export function encodeCode128B(text: string): string | null {
  if (!text || text.length === 0) return null;
  const codes: number[] = [104]; // Start Code B
  let checksum = 104;

  for (let i = 0; i < text.length; i++) {
    const charCode = text.charCodeAt(i);
    if (charCode < 32 || charCode > 126) {
      return null; // Only printable ASCII supported in Code 128B
    }
    const val = charCode - 32;
    codes.push(val);
    checksum += val * (i + 1);
  }

  codes.push(checksum % 103);
  codes.push(106); // Stop pattern

  let bits = "";
  for (const c of codes) {
    const pattern = CODE128_PATTERNS[c];
    for (let j = 0; j < pattern.length; j++) {
      const width = Number(pattern[j]);
      bits += (j % 2 === 0 ? "1" : "0").repeat(width);
    }
  }
  return bits;
}

// ============================================================================
// 68. Safe HTML Escaper for Email Signatures
// ============================================================================

export function escapeHtml(str: string): string {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

// ============================================================================
// 70. Clean Uppercase SKU Generator
// ============================================================================

function sanitizeSkuPart(part: string): string {
  return part
    .trim()
    .toUpperCase()
    .replace(/[^A-Z0-9]+/g, "");
}

export function generateSkuCode(
  category: string,
  attribute: string,
  color: string,
  size: string,
  runningNumber: number,
  separator = "-"
): string {
  const parts = [category, attribute, color, size]
    .map(sanitizeSkuPart)
    .filter((p) => p.length > 0);

  const num = Math.max(0, Math.round(Number.isFinite(runningNumber) ? runningNumber : 0));
  const padded = num >= 1000 ? String(num).padStart(4, "0") : String(num).padStart(3, "0");

  return [...parts, padded].join(separator);
}
