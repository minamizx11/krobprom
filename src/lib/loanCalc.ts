/**
 * Thai Home Loan (Reducing Balance + Extra Prepayment)
 * & Car Hire-Purchase Loan (Flat Rate -> Effective Rate / IRR via Bisection)
 */

export interface HomeLoanInput {
  principal: number; // วงเงินกู้ (บาท)
  years: number; // ระยะเวลากู้ (ปี)
  rateYear1To3: number; // ดอกเบี้ยปี 1–3 (% ต่อปี)
  rateYear4Plus: number; // ดอกเบี้ยปี 4 เป็นต้นไป (% ต่อปี)
  extraMonthlyPayment: number; // โปะเพิ่มต่อเดือน (บาท)
}

export interface HomeLoanResult {
  regularMonthlyPayment: number;
  regularMonths: number;
  regularTotalInterest: number;
  regularTotalPaid: number;
  extraMonths: number;
  extraTotalInterest: number;
  extraTotalPaid: number;
  interestSaved: number;
  monthsSaved: number;
}

function calcAnnuityPayment(
  principal: number,
  annualRatePct: number,
  months: number
): number {
  if (months <= 0 || principal <= 0) return 0;
  const r = Math.max(0, annualRatePct) / 100 / 12;
  if (r === 0) return principal / months;
  const factor = Math.pow(1 + r, months);
  return (principal * (r * factor)) / (factor - 1);
}

function simulateHomeAmortization(
  principal: number,
  maxMonths: number,
  rateYear1To3: number,
  rateYear4Plus: number,
  basePayment: number,
  extraPayment: number
): { months: number; totalInterest: number; totalPaid: number } {
  let balance = Math.max(0, principal);
  let totalInterest = 0;
  let totalPaid = 0;
  let month = 0;

  // Hard ceiling to prevent infinite loop if basePayment <= interest
  const hardCap = Math.max(maxMonths * 2, 1200);

  while (balance > 0.01 && month < hardCap) {
    month++;
    const annualRate = month <= 36 ? rateYear1To3 : rateYear4Plus;
    const r = Math.max(0, annualRate) / 100 / 12;
    const interest = balance * r;
    const plannedPay = basePayment + Math.max(0, extraPayment);

    // Ensure at least interest + tiny principal if rate > 0 in edge cases
    const actualPay = Math.min(balance + interest, Math.max(plannedPay, interest + 1));
    const principalPaid = actualPay - interest;

    balance = Math.max(0, balance - principalPaid);
    totalInterest += interest;
    totalPaid += actualPay;
  }

  return { months: month, totalInterest, totalPaid };
}

export function calculateHomeLoan(input: HomeLoanInput): HomeLoanResult {
  const principal = Math.max(0, input.principal || 0);
  const years = Math.max(1, Math.min(50, Math.round(input.years || 1)));
  const totalMonths = years * 12;
  const r1 = Math.max(0, input.rateYear1To3 || 0);
  const r4 = Math.max(0, input.rateYear4Plus || 0);
  const extra = Math.max(0, input.extraMonthlyPayment || 0);

  if (principal === 0) {
    return {
      regularMonthlyPayment: 0,
      regularMonths: 0,
      regularTotalInterest: 0,
      regularTotalPaid: 0,
      extraMonths: 0,
      extraTotalInterest: 0,
      extraTotalPaid: 0,
      interestSaved: 0,
      monthsSaved: 0,
    };
  }

  // Standard bank installment sized on the higher / post-promo rate so loan pays off within term
  const sizingRate = Math.max(r1, r4);
  const regularMonthlyPayment = calcAnnuityPayment(
    principal,
    sizingRate,
    totalMonths
  );

  const regular = simulateHomeAmortization(
    principal,
    totalMonths,
    r1,
    r4,
    regularMonthlyPayment,
    0
  );

  const withExtra = simulateHomeAmortization(
    principal,
    totalMonths,
    r1,
    r4,
    regularMonthlyPayment,
    extra
  );

  return {
    regularMonthlyPayment,
    regularMonths: regular.months,
    regularTotalInterest: regular.totalInterest,
    regularTotalPaid: regular.totalPaid,
    extraMonths: withExtra.months,
    extraTotalInterest: withExtra.totalInterest,
    extraTotalPaid: withExtra.totalPaid,
    interestSaved: Math.max(0, regular.totalInterest - withExtra.totalInterest),
    monthsSaved: Math.max(0, regular.months - withExtra.months),
  };
}

// ============================================================================
// Car Hire-Purchase Loan (Flat Rate -> Effective Rate via Bisection)
// ============================================================================

export interface CarLoanInput {
  carPrice: number;
  downPayment: number;
  flatRatePerYear: number; // % per year (e.g. 3.0)
  months: number; // e.g. 48, 60, 72, 84
}

export interface CarLoanResult {
  carPrice: number;
  downPayment: number;
  financedAmount: number;
  totalInterest: number;
  monthlyBeforeVat: number;
  monthlyVat: number;
  monthlyWithVat: number;
  totalInstallmentsWithVat: number;
  effectiveAnnualRate: number; // % per year (nominal APR = monthly IRR * 12)
}

/**
 * Solve monthly IRR (r) where PV(payment, n, r) = financedAmount using 60-step bisection.
 * Guaranteed monotonic convergence and never diverges.
 */
function solveMonthlyIrrBisection(
  financed: number,
  payment: number,
  months: number
): number {
  if (financed <= 0 || payment <= 0 || months <= 0) return 0;
  if (payment * months <= financed) return 0;

  let low = 0;
  let high = 1.0; // 100% per month upper bound

  for (let i = 0; i < 60; i++) {
    const mid = (low + high) / 2;
    const pv =
      mid === 0
        ? payment * months
        : payment * ((1 - Math.pow(1 + mid, -months)) / mid);

    if (pv > financed) {
      low = mid;
    } else {
      high = mid;
    }
  }

  return (low + high) / 2;
}

export function calculateCarLoan(input: CarLoanInput): CarLoanResult {
  const carPrice = Math.max(0, input.carPrice || 0);
  const downPayment = Math.min(carPrice, Math.max(0, input.downPayment || 0));
  const financedAmount = Math.max(0, carPrice - downPayment);
  const flatRate = Math.max(0, input.flatRatePerYear || 0);
  const months = Math.max(1, Math.round(input.months || 1));
  const years = months / 12;

  const totalInterest = financedAmount * (flatRate / 100) * years;
  const monthlyBeforeVat = (financedAmount + totalInterest) / months;
  const monthlyVat = monthlyBeforeVat * 0.07;
  const monthlyWithVat = monthlyBeforeVat + monthlyVat;
  const totalInstallmentsWithVat = monthlyWithVat * months;

  const monthlyIrr = solveMonthlyIrrBisection(
    financedAmount,
    monthlyBeforeVat,
    months
  );
  const effectiveAnnualRate = monthlyIrr * 12 * 100;

  return {
    carPrice,
    downPayment,
    financedAmount,
    totalInterest,
    monthlyBeforeVat,
    monthlyVat,
    monthlyWithVat,
    totalInstallmentsWithVat,
    effectiveAnnualRate,
  };
}
