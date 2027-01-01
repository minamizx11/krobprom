/**
 * Pure Node-safe Finance & Investing Pro Utilities (Wave 7: Tools #51–60)
 * Zero DOM / Browser dependencies for Vitest Node testing.
 */

function clampNonNegative(n: number): number {
  if (!Number.isFinite(n) || n < 0) return 0;
  return n;
}

function round2(n: number): number {
  return Math.round((n + Number.EPSILON) * 100) / 100;
}

function calcMonthlyPmt(
  principal: number,
  annualRatePct: number,
  months: number
): number {
  const p = clampNonNegative(principal);
  const m = Math.max(1, Math.round(months));
  const r = clampNonNegative(annualRatePct) / 100 / 12;
  if (p === 0) return 0;
  if (r === 0) return p / m;
  const factor = Math.pow(1 + r, m);
  return (p * r * factor) / (factor - 1);
}

// ============================================================================
// 51. Credit Card Payoff Calculator
// ============================================================================

export interface CreditCardPayoffResult {
  canPayOff: boolean;
  months: number;
  totalInterest: number;
  totalPaid: number;
  firstMonthInterest: number;
  minPaymentPlan: {
    canPayOff: boolean;
    months: number;
    totalInterest: number;
    totalPaid: number;
  };
  interestSavedVsMin: number;
  monthsSavedVsMin: number;
}

function simulateMinimumPayment(
  balance: number,
  annualRatePct: number,
  minPct = 8,
  minFloor = 500
): { canPayOff: boolean; months: number; totalInterest: number; totalPaid: number } {
  let rem = clampNonNegative(balance);
  const r = clampNonNegative(annualRatePct) / 100 / 12;
  if (rem === 0) {
    return { canPayOff: true, months: 0, totalInterest: 0, totalPaid: 0 };
  }

  let months = 0;
  let totalInterest = 0;
  let totalPaid = 0;
  const MAX_MONTHS = 600; // 50 years safety cap

  while (rem > 0.01 && months < MAX_MONTHS) {
    const interest = rem * r;
    const dueWithInterest = rem + interest;
    const scheduledMin = Math.max(minFloor, rem * (minPct / 100));
    const payment = Math.min(dueWithInterest, scheduledMin);

    if (payment <= interest && rem > minFloor) {
      return {
        canPayOff: false,
        months: MAX_MONTHS,
        totalInterest: round2(totalInterest),
        totalPaid: round2(totalPaid),
      };
    }

    totalInterest += interest;
    totalPaid += payment;
    rem = dueWithInterest - payment;
    months += 1;
  }

  return {
    canPayOff: rem <= 0.01,
    months,
    totalInterest: round2(totalInterest),
    totalPaid: round2(totalPaid),
  };
}

export function calculateCreditCardPayoff(
  balance: number,
  annualRatePct = 16,
  monthlyPayment = 3000
): CreditCardPayoffResult {
  const b = clampNonNegative(balance);
  const rate = clampNonNegative(annualRatePct);
  const pay = clampNonNegative(monthlyPayment);
  const r = rate / 100 / 12;
  const firstMonthInterest = round2(b * r);

  const minPaymentPlan = simulateMinimumPayment(b, rate, 8, 500);

  if (b === 0) {
    return {
      canPayOff: true,
      months: 0,
      totalInterest: 0,
      totalPaid: 0,
      firstMonthInterest: 0,
      minPaymentPlan,
      interestSavedVsMin: 0,
      monthsSavedVsMin: 0,
    };
  }

  if (pay <= 0 || (r > 0 && pay <= b * r)) {
    return {
      canPayOff: false,
      months: 0,
      totalInterest: 0,
      totalPaid: 0,
      firstMonthInterest,
      minPaymentPlan,
      interestSavedVsMin: 0,
      monthsSavedVsMin: 0,
    };
  }

  let rem = b;
  let months = 0;
  let totalInterest = 0;
  let totalPaid = 0;
  const MAX_MONTHS = 600;

  while (rem > 0.01 && months < MAX_MONTHS) {
    const interest = rem * r;
    const dueWithInterest = rem + interest;
    const actualPay = Math.min(dueWithInterest, pay);
    totalInterest += interest;
    totalPaid += actualPay;
    rem = dueWithInterest - actualPay;
    months += 1;
  }

  const canPayOff = rem <= 0.01;
  const interestRounded = round2(totalInterest);

  return {
    canPayOff,
    months,
    totalInterest: interestRounded,
    totalPaid: round2(totalPaid),
    firstMonthInterest,
    minPaymentPlan,
    interestSavedVsMin:
      canPayOff && minPaymentPlan.canPayOff
        ? round2(Math.max(0, minPaymentPlan.totalInterest - interestRounded))
        : 0,
    monthsSavedVsMin:
      canPayOff && minPaymentPlan.canPayOff
        ? Math.max(0, minPaymentPlan.months - months)
        : 0,
  };
}

// ============================================================================
// 52. Home Refinance Calculator
// ============================================================================

export interface RefinanceResult {
  oldMonthlyPayment: number;
  newMonthlyPayment: number;
  monthlyDiff: number;
  oldTotalInterest: number;
  newTotalInterest: number;
  totalInterestSaved: number;
  first3YearsInterestSaved: number;
  netSavingsTotal: number;
  netSavings3Years: number;
  breakEvenMonths: number | null;
  isWorthwhile3Years: boolean;
}

function simulateInterestForMonths(
  principal: number,
  annualRatePct: number,
  totalMonths: number,
  measureMonths: number
): { totalInterest: number; measuredInterest: number; monthlyPayment: number } {
  const p = clampNonNegative(principal);
  const m = Math.max(1, Math.round(totalMonths));
  const r = clampNonNegative(annualRatePct) / 100 / 12;
  const pmt = calcMonthlyPmt(p, annualRatePct, m);

  let rem = p;
  let totalInterest = 0;
  let measuredInterest = 0;

  for (let i = 1; i <= m && rem > 0.01; i++) {
    const interest = rem * r;
    const principalPaid = Math.min(rem, Math.max(0, pmt - interest));
    rem -= principalPaid;
    totalInterest += interest;
    if (i <= measureMonths) {
      measuredInterest += interest;
    }
  }

  return {
    totalInterest: round2(totalInterest),
    measuredInterest: round2(measuredInterest),
    monthlyPayment: round2(pmt),
  };
}

export function calculateRefinance(
  remainingPrincipal: number,
  remainingYears: number,
  oldRatePct: number,
  newRatePct: number,
  fees: number
): RefinanceResult {
  const p = clampNonNegative(remainingPrincipal);
  const totalMonths = Math.max(1, Math.round(clampNonNegative(remainingYears) * 12));
  const safeFees = clampNonNegative(fees);
  const measure36 = Math.min(36, totalMonths);

  const oldSim = simulateInterestForMonths(p, oldRatePct, totalMonths, measure36);
  const newSim = simulateInterestForMonths(p, newRatePct, totalMonths, measure36);

  const totalInterestSaved = round2(oldSim.totalInterest - newSim.totalInterest);
  const first3YearsInterestSaved = round2(
    oldSim.measuredInterest - newSim.measuredInterest
  );
  const netSavingsTotal = round2(totalInterestSaved - safeFees);
  const netSavings3Years = round2(first3YearsInterestSaved - safeFees);

  // Compute exact break-even month based on cumulative interest saved >= fees
  let breakEvenMonths: number | null = null;
  if (safeFees === 0 && newRatePct < oldRatePct && p > 0) {
    breakEvenMonths = 1;
  } else if (p > 0 && newRatePct < oldRatePct) {
    let remOld = p;
    let remNew = p;
    const rOld = clampNonNegative(oldRatePct) / 100 / 12;
    const rNew = clampNonNegative(newRatePct) / 100 / 12;
    let cumSaved = 0;

    for (let i = 1; i <= totalMonths; i++) {
      const intOld = remOld * rOld;
      const intNew = remNew * rNew;
      cumSaved += intOld - intNew;
      remOld = Math.max(0, remOld - Math.max(0, oldSim.monthlyPayment - intOld));
      remNew = Math.max(0, remNew - Math.max(0, newSim.monthlyPayment - intNew));
      if (cumSaved >= safeFees) {
        breakEvenMonths = i;
        break;
      }
    }
  }

  return {
    oldMonthlyPayment: oldSim.monthlyPayment,
    newMonthlyPayment: newSim.monthlyPayment,
    monthlyDiff: round2(oldSim.monthlyPayment - newSim.monthlyPayment),
    oldTotalInterest: oldSim.totalInterest,
    newTotalInterest: newSim.totalInterest,
    totalInterestSaved,
    first3YearsInterestSaved,
    netSavingsTotal,
    netSavings3Years,
    breakEvenMonths,
    isWorthwhile3Years: netSavings3Years > 0,
  };
}

// ============================================================================
// 53. Retirement Calculator (Inflation-Adjusted)
// ============================================================================

export interface RetirementResult {
  yearsToRetire: number;
  yearsInRetirement: number;
  monthlyExpenseAtRetire: number;
  targetNestEgg: number;
  futureValueOfCurrentSavings: number;
  shortfall: number;
  requiredMonthlySaving: number;
}

export function calculateRetirement(
  currentAge: number,
  retireAge: number,
  lifeExpectancy: number,
  monthlyExpenseToday: number,
  inflationPct: number,
  returnBeforeRetirePct: number,
  currentSavings: number
): RetirementResult {
  const curAge = clampNonNegative(currentAge);
  const retAge = Math.max(curAge, clampNonNegative(retireAge));
  const lifeAge = Math.max(retAge, clampNonNegative(lifeExpectancy));
  const yearsToRetire = Math.max(0, retAge - curAge);
  const yearsInRetirement = Math.max(0, lifeAge - retAge);

  const expToday = clampNonNegative(monthlyExpenseToday);
  const inf = clampNonNegative(inflationPct) / 100;
  const retRate = clampNonNegative(returnBeforeRetirePct) / 100;
  const curSav = clampNonNegative(currentSavings);

  const monthlyExpenseAtRetire = expToday * Math.pow(1 + inf, yearsToRetire);
  // Conservative retirement lump sum: assumes post-retirement return roughly matches inflation
  const targetNestEgg = monthlyExpenseAtRetire * 12 * yearsInRetirement;

  const monthsToRetire = Math.round(yearsToRetire * 12);
  const monthlyRate = retRate / 12;

  const futureValueOfCurrentSavings =
    monthsToRetire === 0
      ? curSav
      : curSav * Math.pow(1 + monthlyRate, monthsToRetire);

  const shortfall = Math.max(0, targetNestEgg - futureValueOfCurrentSavings);

  let requiredMonthlySaving = 0;
  if (shortfall > 0 && monthsToRetire > 0) {
    if (monthlyRate === 0) {
      requiredMonthlySaving = shortfall / monthsToRetire;
    } else {
      const fvFactor = (Math.pow(1 + monthlyRate, monthsToRetire) - 1) / monthlyRate;
      requiredMonthlySaving = shortfall / fvFactor;
    }
  }

  return {
    yearsToRetire,
    yearsInRetirement,
    monthlyExpenseAtRetire: round2(monthlyExpenseAtRetire),
    targetNestEgg: round2(targetNestEgg),
    futureValueOfCurrentSavings: round2(futureValueOfCurrentSavings),
    shortfall: round2(shortfall),
    requiredMonthlySaving: round2(requiredMonthlySaving),
  };
}

// ============================================================================
// 54. Stock Dividend & Tax Credit Calculator
// ============================================================================

export interface DividendResult {
  totalCost: number;
  grossDividend: number;
  whtAmount: number;
  netDividend: number;
  grossYieldPct: number;
  netYieldPct: number;
  taxCredit: number;
  assessableIncomeWithCredit: number;
}

export function calculateDividend(
  shares: number,
  avgPrice: number,
  dividendPerShare: number,
  whtPct = 10,
  corpTaxRatePct = 20
): DividendResult {
  const s = clampNonNegative(shares);
  const p = clampNonNegative(avgPrice);
  const dps = clampNonNegative(dividendPerShare);
  const whtRate = Math.min(100, clampNonNegative(whtPct)) / 100;
  const corpRate = Math.min(99, clampNonNegative(corpTaxRatePct)) / 100;

  const totalCost = s * p;
  const grossDividend = s * dps;
  const whtAmount = grossDividend * whtRate;
  const netDividend = grossDividend - whtAmount;

  const grossYieldPct = totalCost > 0 ? (grossDividend / totalCost) * 100 : 0;
  const netYieldPct = totalCost > 0 ? (netDividend / totalCost) * 100 : 0;

  // Thai Revenue Code Sec. 47 bis: Tax Credit = Dividend * (CorpTax / (1 - CorpTax))
  const taxCredit = corpRate > 0 ? grossDividend * (corpRate / (1 - corpRate)) : 0;
  const assessableIncomeWithCredit = grossDividend + taxCredit;

  return {
    totalCost: round2(totalCost),
    grossDividend: round2(grossDividend),
    whtAmount: round2(whtAmount),
    netDividend: round2(netDividend),
    grossYieldPct: round2(grossYieldPct),
    netYieldPct: round2(netYieldPct),
    taxCredit: round2(taxCredit),
    assessableIncomeWithCredit: round2(assessableIncomeWithCredit),
  };
}

// ============================================================================
// 55. DCA Portfolio Simulator
// ============================================================================

export interface DcaYearRow {
  year: number;
  totalPrincipal: number;
  totalProfit: number;
  portfolioValue: number;
}

export interface DcaResult {
  totalPrincipal: number;
  totalProfit: number;
  finalValue: number;
  profitPct: number;
  yearlyBreakdown: DcaYearRow[];
}

export function calculateDca(
  monthlyInvest: number,
  years: number,
  annualReturnPct: number,
  initialAmount = 0
): DcaResult {
  const monthly = clampNonNegative(monthlyInvest);
  const yrs = Math.max(0, Math.min(60, Math.round(clampNonNegative(years))));
  const init = clampNonNegative(initialAmount);
  const r = clampNonNegative(annualReturnPct) / 100 / 12;

  let value = init;
  let principal = init;
  const yearlyBreakdown: DcaYearRow[] = [];

  for (let y = 1; y <= yrs; y++) {
    for (let m = 1; m <= 12; m++) {
      value = (value + monthly) * (1 + r);
      principal += monthly;
    }
    const profit = Math.max(0, value - principal);
    yearlyBreakdown.push({
      year: y,
      totalPrincipal: round2(principal),
      totalProfit: round2(profit),
      portfolioValue: round2(value),
    });
  }

  const finalValue = round2(value);
  const totalPrincipal = round2(principal);
  const totalProfit = round2(Math.max(0, finalValue - totalPrincipal));
  const profitPct = totalPrincipal > 0 ? round2((totalProfit / totalPrincipal) * 100) : 0;

  return {
    totalPrincipal,
    totalProfit,
    finalValue,
    profitPct,
    yearlyBreakdown,
  };
}

// ============================================================================
// 56. 0% vs Flat-Rate Installment Comparator
// ============================================================================

export interface InstallmentResult {
  zeroPercentMonthly: number;
  flatRateMonthly: number;
  totalInterest: number;
  totalPayment: number;
  extraCostVsZero: number;
  approxAnnualFlatPct: number;
}

export function calculateInstallment(
  price: number,
  months: number,
  monthlyFlatRatePct: number
): InstallmentResult {
  const p = clampNonNegative(price);
  const m = Math.max(1, Math.round(clampNonNegative(months)));
  const flatPct = clampNonNegative(monthlyFlatRatePct);

  const zeroPercentMonthly = p / m;
  const totalInterest = p * (flatPct / 100) * m;
  const totalPayment = p + totalInterest;
  const flatRateMonthly = totalPayment / m;

  return {
    zeroPercentMonthly: round2(zeroPercentMonthly),
    flatRateMonthly: round2(flatRateMonthly),
    totalInterest: round2(totalInterest),
    totalPayment: round2(totalPayment),
    extraCostVsZero: round2(totalInterest),
    approxAnnualFlatPct: round2(flatPct * 12),
  };
}

// ============================================================================
// 57. Thai Gold Price & Making Fee Calculator
// ============================================================================

export const THAI_GOLD_GRAMS_BULLION = 15.244;
export const THAI_GOLD_GRAMS_ORNAMENT = 15.16;

export type GoldType = "bullion" | "ornament";
export type GoldUnit = "baht" | "salung" | "gram";

export function convertToGoldBaht(
  weight: number,
  unit: GoldUnit,
  goldType: GoldType
): number {
  const w = clampNonNegative(weight);
  if (unit === "baht") return w;
  if (unit === "salung") return w / 4;
  const gramsPerBaht =
    goldType === "bullion" ? THAI_GOLD_GRAMS_BULLION : THAI_GOLD_GRAMS_ORNAMENT;
  return w / gramsPerBaht;
}

export interface GoldPriceResult {
  weightInBaht: number;
  weightInGramsBullion: number;
  weightInGramsOrnament: number;
  goldValue: number;
  totalMakingFee: number;
  totalBuyCost: number;
  currentBuybackValue: number;
  immediateSpreadLoss: number;
  breakEvenBuybackPerBaht: number;
  requiredRisePerBaht: number;
}

export function calculateGoldPrice(
  weightInBaht: number,
  sellPricePerBaht: number,
  buybackPricePerBaht: number,
  makingFeePerBaht: number
): GoldPriceResult {
  const w = clampNonNegative(weightInBaht);
  const sell = clampNonNegative(sellPricePerBaht);
  const buyback = clampNonNegative(buybackPricePerBaht);
  const fee = clampNonNegative(makingFeePerBaht);

  const goldValue = w * sell;
  const totalMakingFee = w * fee;
  const totalBuyCost = goldValue + totalMakingFee;
  const currentBuybackValue = w * buyback;
  const immediateSpreadLoss = Math.max(0, totalBuyCost - currentBuybackValue);

  const breakEvenBuybackPerBaht = w > 0 ? totalBuyCost / w : sell + fee;
  const requiredRisePerBaht = Math.max(0, breakEvenBuybackPerBaht - buyback);

  return {
    weightInBaht: Math.round(w * 10000) / 10000,
    weightInGramsBullion: round2(w * THAI_GOLD_GRAMS_BULLION),
    weightInGramsOrnament: round2(w * THAI_GOLD_GRAMS_ORNAMENT),
    goldValue: round2(goldValue),
    totalMakingFee: round2(totalMakingFee),
    totalBuyCost: round2(totalBuyCost),
    currentBuybackValue: round2(currentBuybackValue),
    immediateSpreadLoss: round2(immediateSpreadLoss),
    breakEvenBuybackPerBaht: round2(breakEvenBuybackPerBaht),
    requiredRisePerBaht: round2(requiredRisePerBaht),
  };
}

// ============================================================================
// 58. Foreign Currency Card FX Fee Comparator
// ============================================================================

export interface FxFeeResult {
  travelCardThb: number;
  creditCardThb: number;
  fxFeeThb: number;
  effectiveCardRate: number;
}

export function calculateFxFee(
  foreignAmount: number,
  midRate: number,
  cardMarkupPct = 2.5
): FxFeeResult {
  const amt = clampNonNegative(foreignAmount);
  const rate = clampNonNegative(midRate);
  const markup = clampNonNegative(cardMarkupPct) / 100;

  const travelCardThb = amt * rate;
  const effectiveCardRate = rate * (1 + markup);
  const creditCardThb = amt * effectiveCardRate;
  const fxFeeThb = creditCardThb - travelCardThb;

  return {
    travelCardThb: round2(travelCardThb),
    creditCardThb: round2(creditCardThb),
    fxFeeThb: round2(fxFeeThb),
    effectiveCardRate: Math.round(effectiveCardRate * 10000) / 10000,
  };
}

// ============================================================================
// 59. Condo Common Fee & Sinking Fund Calculator
// ============================================================================

export interface CondoFeeResult {
  monthlyFee: number;
  annualFee: number;
  prepaidCommonFee: number;
  sinkingFundTotal: number;
  transferDayTotal: number;
}

export function calculateCondoFee(
  areaSqm: number,
  feePerSqm: number,
  sinkingFundPerSqm: number,
  months = 12
): CondoFeeResult {
  const area = clampNonNegative(areaSqm);
  const fee = clampNonNegative(feePerSqm);
  const sink = clampNonNegative(sinkingFundPerSqm);
  const m = Math.max(1, Math.round(clampNonNegative(months)));

  const monthlyFee = area * fee;
  const annualFee = monthlyFee * 12;
  const prepaidCommonFee = monthlyFee * m;
  const sinkingFundTotal = area * sink;
  const transferDayTotal = prepaidCommonFee + sinkingFundTotal;

  return {
    monthlyFee: round2(monthlyFee),
    annualFee: round2(annualFee),
    prepaidCommonFee: round2(prepaidCommonFee),
    sinkingFundTotal: round2(sinkingFundTotal),
    transferDayTotal: round2(transferDayTotal),
  };
}

// ============================================================================
// 60. 50/30/20 Salary Budget Planner
// ============================================================================

export interface Budget503020Result {
  needsAmount: number;
  wantsAmount: number;
  savingsAmount: number;
  totalPct: number;
  isValidTotal: boolean;
}

export function calculateBudget503020(
  netIncome: number,
  needsPct = 50,
  wantsPct = 30,
  savingsPct = 20
): Budget503020Result {
  const income = clampNonNegative(netIncome);
  const n = clampNonNegative(needsPct);
  const w = clampNonNegative(wantsPct);
  const s = clampNonNegative(savingsPct);
  const totalPct = round2(n + w + s);

  return {
    needsAmount: round2((income * n) / 100),
    wantsAmount: round2((income * w) / 100),
    savingsAmount: round2((income * s) / 100),
    totalPct,
    isValidTotal: Math.abs(totalPct - 100) < 0.01,
  };
}
