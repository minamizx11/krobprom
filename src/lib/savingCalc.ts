/**
 * Saving Goal & Compound Interest Calculator (Monthly Compounding)
 */

export interface SavingYearPoint {
  year: number;
  principalTotal: number;
  interestTotal: number;
  balance: number;
}

export interface SavingTargetResult {
  requiredMonthlyDeposit: number;
  totalPrincipal: number;
  totalInterest: number;
  finalBalance: number;
  yearlySchedule: SavingYearPoint[];
}

export interface SavingFutureResult {
  totalPrincipal: number;
  totalInterest: number;
  finalBalance: number;
  yearlySchedule: SavingYearPoint[];
}

function buildSchedule(
  initialAmount: number,
  monthlyDeposit: number,
  annualRatePct: number,
  years: number
): SavingYearPoint[] {
  const r = Math.max(0, annualRatePct) / 100 / 12;
  let balance = Math.max(0, initialAmount);
  let principalTotal = Math.max(0, initialAmount);
  const schedule: SavingYearPoint[] = [];

  for (let y = 1; y <= years; y++) {
    for (let m = 0; m < 12; m++) {
      balance = balance * (1 + r) + monthlyDeposit;
      principalTotal += monthlyDeposit;
    }
    schedule.push({
      year: y,
      principalTotal,
      interestTotal: Math.max(0, balance - principalTotal),
      balance,
    });
  }

  return schedule;
}

/**
 * Mode 1: Find required monthly deposit to reach targetAmount in `years`
 */
export function calculateRequiredMonthlySaving(params: {
  targetAmount: number;
  initialAmount: number;
  annualRatePct: number;
  years: number;
}): SavingTargetResult {
  const target = Math.max(0, params.targetAmount || 0);
  const initial = Math.max(0, params.initialAmount || 0);
  const years = Math.max(1, Math.min(50, Math.round(params.years || 1)));
  const months = years * 12;
  const r = Math.max(0, params.annualRatePct || 0) / 100 / 12;

  const fvInitial = initial * Math.pow(1 + r, months);
  const gap = Math.max(0, target - fvInitial);

  let requiredMonthlyDeposit = 0;
  if (gap > 0) {
    if (r === 0) {
      requiredMonthlyDeposit = gap / months;
    } else {
      const annuityFactor = (Math.pow(1 + r, months) - 1) / r;
      requiredMonthlyDeposit = gap / annuityFactor;
    }
  }

  const yearlySchedule = buildSchedule(
    initial,
    requiredMonthlyDeposit,
    params.annualRatePct || 0,
    years
  );
  const last = yearlySchedule[yearlySchedule.length - 1];

  return {
    requiredMonthlyDeposit,
    totalPrincipal: last ? last.principalTotal : initial,
    totalInterest: last ? last.interestTotal : 0,
    finalBalance: last ? last.balance : initial,
    yearlySchedule,
  };
}

/**
 * Mode 2: Find future lump sum from a fixed monthlyDeposit over `years`
 */
export function calculateFutureSaving(params: {
  monthlyDeposit: number;
  initialAmount: number;
  annualRatePct: number;
  years: number;
}): SavingFutureResult {
  const monthly = Math.max(0, params.monthlyDeposit || 0);
  const initial = Math.max(0, params.initialAmount || 0);
  const years = Math.max(1, Math.min(50, Math.round(params.years || 1)));

  const yearlySchedule = buildSchedule(
    initial,
    monthly,
    params.annualRatePct || 0,
    years
  );
  const last = yearlySchedule[yearlySchedule.length - 1];

  return {
    totalPrincipal: last ? last.principalTotal : initial,
    totalInterest: last ? last.interestTotal : 0,
    finalBalance: last ? last.balance : initial,
    yearlySchedule,
  };
}
