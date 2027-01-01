/**
 * Thai Personal Income Tax Calculator (ภ.ง.ด.90 / ภ.ง.ด.91)
 * Progressive brackets 0% -> 35% per Revenue Department of Thailand.
 */

export interface TaxBracketConfig {
  min: number; // inclusive lower bound of net income (0-based slice start)
  max: number; // inclusive upper bound (Infinity for top bracket)
  rate: number; // e.g. 0.05 = 5%
  label: string;
}

export const THAI_TAX_BRACKETS: TaxBracketConfig[] = [
  { min: 0, max: 150_000, rate: 0, label: "0 – 150,000 บาท (ยกเว้น)" },
  { min: 150_000, max: 300_000, rate: 0.05, label: "150,001 – 300,000 บาท" },
  { min: 300_000, max: 500_000, rate: 0.1, label: "300,001 – 500,000 บาท" },
  { min: 500_000, max: 750_000, rate: 0.15, label: "500,001 – 750,000 บาท" },
  { min: 750_000, max: 1_000_000, rate: 0.2, label: "750,001 – 1,000,000 บาท" },
  { min: 1_000_000, max: 2_000_000, rate: 0.25, label: "1,000,001 – 2,000,000 บาท" },
  { min: 2_000_000, max: 5_000_000, rate: 0.3, label: "2,000,001 – 5,000,000 บาท" },
  { min: 5_000_000, max: Infinity, rate: 0.35, label: "เกิน 5,000,000 บาท" },
];

export interface ThaiTaxInput {
  annualIncome: number; // รายได้พึงประเมินทั้งปี (40(1))
  socialSecurity?: number; // ประกันสังคมทั้งปี (สูงสุดตามจ่ายจริง)
  lifeInsurance?: number; // ประกันชีวิตทั่วไป
  healthInsurance?: number; // ประกันสุขภาพตนเอง (เพดาน 25,000 และรวมกับชีวิตไม่เกิน 100,000)
  funds?: number; // PVD / RMF / Thai ESG
  homeLoanInterest?: number; // ดอกเบี้ยบ้าน (เพดาน 100,000)
  familyDeduction?: number; // บุตร / บิดามารดา / คู่สมรส
  otherDeduction?: number; // ลดหย่อนอื่นๆ (เช่น Easy E-Receipt / บริจาค)
  withheldTax?: number; // ภาษีหัก ณ ที่จ่ายไว้แล้วทั้งปี
}

export interface TaxBracketBreakdown {
  label: string;
  rate: number;
  taxableInBracket: number;
  taxInBracket: number;
}

export interface ThaiTaxResult {
  annualIncome: number;
  expenseDeduction: number; // 50% capped at 100,000
  personalAllowance: number; // 60,000
  insuranceDeduction: number; // capped life + health <= 100,000 (health <= 25,000)
  homeInterestDeduction: number; // capped <= 100,000
  totalDeductions: number;
  netIncome: number;
  totalTax: number;
  effectiveRate: number; // percentage 0..100
  marginalRate: number; // percentage 0..35
  bracketBreakdown: TaxBracketBreakdown[];
  withheldTax: number;
  taxDue: number; // > 0 if need to pay more
  taxRefund: number; // > 0 if eligible for refund
}

export function calculateThaiTax(input: ThaiTaxInput): ThaiTaxResult {
  const annualIncome = Math.max(0, input.annualIncome || 0);
  const expenseDeduction = Math.min(annualIncome * 0.5, 100_000);
  const personalAllowance = 60_000;

  const sso = Math.max(0, input.socialSecurity || 0);
  const healthCapped = Math.min(Math.max(0, input.healthInsurance || 0), 25_000);
  const lifeRaw = Math.max(0, input.lifeInsurance || 0);
  const insuranceDeduction = Math.min(lifeRaw + healthCapped, 100_000);

  const funds = Math.max(0, input.funds || 0);
  const homeInterestDeduction = Math.min(
    Math.max(0, input.homeLoanInterest || 0),
    100_000
  );
  const family = Math.max(0, input.familyDeduction || 0);
  const other = Math.max(0, input.otherDeduction || 0);

  const totalDeductions =
    personalAllowance +
    sso +
    insuranceDeduction +
    funds +
    homeInterestDeduction +
    family +
    other;

  const netIncome = Math.max(0, annualIncome - expenseDeduction - totalDeductions);

  let totalTax = 0;
  let marginalRate = 0;
  const bracketBreakdown: TaxBracketBreakdown[] = [];

  for (const b of THAI_TAX_BRACKETS) {
    if (netIncome <= b.min) {
      bracketBreakdown.push({
        label: b.label,
        rate: b.rate,
        taxableInBracket: 0,
        taxInBracket: 0,
      });
      continue;
    }

    const upper = Math.min(netIncome, b.max);
    const taxableInBracket = Math.max(0, upper - b.min);
    const taxInBracket = taxableInBracket * b.rate;
    totalTax += taxInBracket;
    if (taxableInBracket > 0) {
      marginalRate = b.rate * 100;
    }

    bracketBreakdown.push({
      label: b.label,
      rate: b.rate,
      taxableInBracket,
      taxInBracket,
    });
  }

  const effectiveRate =
    annualIncome > 0 ? (totalTax / annualIncome) * 100 : 0;

  const withheldTax = Math.max(0, input.withheldTax || 0);
  const diff = totalTax - withheldTax;
  const taxDue = diff > 0 ? diff : 0;
  const taxRefund = diff < 0 ? Math.abs(diff) : 0;

  return {
    annualIncome,
    expenseDeduction,
    personalAllowance,
    insuranceDeduction,
    homeInterestDeduction,
    totalDeductions,
    netIncome,
    totalTax,
    effectiveRate,
    marginalRate,
    bracketBreakdown,
    withheldTax,
    taxDue,
    taxRefund,
  };
}
