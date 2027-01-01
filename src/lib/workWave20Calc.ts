// Pure utilities for Wave 20 (Tools 181-190: Working Adults Set 4 — Home, Car, Debt, Tax & ESG)

// 181. Home Loan Affordability (DSR)
export interface HomeAffordabilityResult {
  maxMonthlyPayment: number;
  maxLoanAmount: number;
  estimatedHomePrice: number;
  dsrUsedPercent: number;
}

export function calculateHomeAffordability(input: {
  monthlyIncome: number;
  existingMonthlyDebt: number;
  maxDsrPercent: number;
  annualInterestPercent: number;
  loanYears: number;
  downPaymentPercent: number;
}): HomeAffordabilityResult {
  const income = Math.max(0, input.monthlyIncome);
  const maxTotalDebt = (income * Math.max(10, Math.min(70, input.maxDsrPercent))) / 100;
  const maxMonthlyPayment = Math.max(0, Math.floor(maxTotalDebt - Math.max(0, input.existingMonthlyDebt)));

  const r = Math.max(0.01, input.annualInterestPercent) / 100 / 12;
  const n = Math.max(1, Math.round(input.loanYears)) * 12;
  const factor = (Math.pow(1 + r, n) - 1) / (r * Math.pow(1 + r, n));
  const maxLoanAmount = Math.round(maxMonthlyPayment * factor);

  const downRatio = Math.max(0, Math.min(80, input.downPaymentPercent)) / 100;
  const estimatedHomePrice = downRatio < 1 ? Math.round(maxLoanAmount / (1 - downRatio)) : maxLoanAmount;
  const dsrUsedPercent =
    income > 0
      ? Number((((Math.max(0, input.existingMonthlyDebt) + maxMonthlyPayment) / income) * 100).toFixed(1))
      : 0;

  return { maxMonthlyPayment, maxLoanAmount, estimatedHomePrice, dsrUsedPercent };
}

// 182. Rent vs Buy Home
export interface RentVsBuyResult {
  totalRentCost: number;
  totalBuyOutflow: number;
  projectedHomeValue: number;
  netBuyCost: number;
  verdict: "buy" | "rent";
}

export function calculateRentVsBuy(input: {
  homePrice: number;
  downPayment: number;
  annualMortgageRate: number;
  loanYears: number;
  monthlyMaintenanceAndTax: number;
  monthlyRent: number;
  annualRentGrowthPercent: number;
  annualHomeAppreciationPercent: number;
  horizonYears: number;
}): RentVsBuyResult {
  const years = Math.max(1, Math.round(input.horizonYears));
  const loanPrincipal = Math.max(0, input.homePrice - input.downPayment);
  const r = Math.max(0.01, input.annualMortgageRate) / 100 / 12;
  const totalN = Math.max(1, Math.round(input.loanYears)) * 12;
  const monthlyMortgage =
    loanPrincipal > 0
      ? (loanPrincipal * r * Math.pow(1 + r, totalN)) / (Math.pow(1 + r, totalN) - 1)
      : 0;

  let totalRentCost = 0;
  let currentRent = Math.max(0, input.monthlyRent);
  for (let y = 0; y < years; y++) {
    totalRentCost += currentRent * 12;
    currentRent *= 1 + Math.max(0, input.annualRentGrowthPercent) / 100;
  }

  const paidMonths = Math.min(years * 12, totalN);
  // Remaining loan balance after paidMonths
  let remainingLoan = 0;
  if (loanPrincipal > 0 && paidMonths < totalN) {
    remainingLoan =
      loanPrincipal *
      ((Math.pow(1 + r, totalN) - Math.pow(1 + r, paidMonths)) / (Math.pow(1 + r, totalN) - 1));
  }

  const totalBuyOutflow = Math.round(
    input.downPayment + monthlyMortgage * paidMonths + Math.max(0, input.monthlyMaintenanceAndTax) * years * 12
  );
  const projectedHomeValue = Math.round(
    input.homePrice * Math.pow(1 + Math.max(0, input.annualHomeAppreciationPercent) / 100, years)
  );
  const netEquity = projectedHomeValue - remainingLoan;
  const netBuyCost = Math.round(totalBuyOutflow - netEquity);

  return {
    totalRentCost: Math.round(totalRentCost),
    totalBuyOutflow,
    projectedHomeValue,
    netBuyCost,
    verdict: netBuyCost < totalRentCost ? "buy" : "rent",
  };
}

// 183. Debt Snowball vs Avalanche Simulator
export interface DebtItem {
  id: string;
  name: string;
  balance: number;
  annualRatePercent: number;
  minPayment: number;
}

export interface DebtStrategyResult {
  months: number;
  totalInterest: number;
  totalPaid: number;
  payoffOrder: string[];
}

function simulateDebtPayoff(
  debts: DebtItem[],
  extraMonthlyPayment: number,
  strategy: "snowball" | "avalanche"
): DebtStrategyResult {
  const active = debts
    .filter((d) => d.balance > 0)
    .map((d) => ({ ...d, remaining: d.balance }));

  if (active.length === 0) {
    return { months: 0, totalInterest: 0, totalPaid: 0, payoffOrder: [] };
  }

  let months = 0;
  let totalInterest = 0;
  let totalPaid = 0;
  const payoffOrder: string[] = [];
  const MAX_MONTHS = 600;

  while (active.some((d) => d.remaining > 0.01) && months < MAX_MONTHS) {
    months++;
    // Accrue interest
    for (const d of active) {
      if (d.remaining <= 0) continue;
      const interest = (d.remaining * (Math.max(0, d.annualRatePercent) / 100)) / 12;
      d.remaining += interest;
      totalInterest += interest;
    }

    // Pay minimum on each active debt
    let extraPool = Math.max(0, extraMonthlyPayment);
    for (const d of active) {
      if (d.remaining <= 0) continue;
      const pay = Math.min(d.remaining, Math.max(1, d.minPayment));
      d.remaining -= pay;
      totalPaid += pay;
      if (d.remaining <= 0.01) {
        d.remaining = 0;
        if (!payoffOrder.includes(d.name)) payoffOrder.push(d.name);
      }
    }

    // Apply extra pool according to strategy
    const targets = active
      .filter((d) => d.remaining > 0.01)
      .sort((a, b) =>
        strategy === "snowball"
          ? a.remaining - b.remaining
          : b.annualRatePercent - a.annualRatePercent
      );

    for (const t of targets) {
      if (extraPool <= 0) break;
      const pay = Math.min(t.remaining, extraPool);
      t.remaining -= pay;
      totalPaid += pay;
      extraPool -= pay;
      if (t.remaining <= 0.01) {
        t.remaining = 0;
        if (!payoffOrder.includes(t.name)) payoffOrder.push(t.name);
      }
    }
  }

  return {
    months,
    totalInterest: Math.round(totalInterest),
    totalPaid: Math.round(totalPaid),
    payoffOrder,
  };
}

export function compareDebtStrategies(debts: DebtItem[], extraMonthlyPayment: number) {
  const snowball = simulateDebtPayoff(debts, extraMonthlyPayment, "snowball");
  const avalanche = simulateDebtPayoff(debts, extraMonthlyPayment, "avalanche");
  return {
    snowball,
    avalanche,
    interestSavedByAvalanche: Math.max(0, snowball.totalInterest - avalanche.totalInterest),
  };
}

// 184. Monthly Car Ownership Cost
export function calculateMonthlyCarCost(input: {
  monthlyInstallment: number;
  monthlyFuelOrCharge: number;
  annualInsuranceAndTax: number;
  annualMaintenanceAndTires: number;
  monthlyParkingAndToll: number;
}): { monthlyTotal: number; annualTotal: number; monthlyFixedReserve: number } {
  const monthlyFixedReserve = Math.round(
    (Math.max(0, input.annualInsuranceAndTax) + Math.max(0, input.annualMaintenanceAndTires)) / 12
  );
  const monthlyTotal = Math.round(
    Math.max(0, input.monthlyInstallment) +
      Math.max(0, input.monthlyFuelOrCharge) +
      Math.max(0, input.monthlyParkingAndToll) +
      monthlyFixedReserve
  );
  return { monthlyTotal, annualTotal: monthlyTotal * 12, monthlyFixedReserve };
}

// 185. ICE vs Hybrid vs EV 5-Year Comparison
export interface CarTypeCompareRow {
  type: "ICE (น้ำมัน)" | "Hybrid (HEV)" | "EV (ไฟฟ้า 100%)";
  purchasePrice: number;
  energyCostTotal: number;
  maintenanceTotal: number;
  totalOwnershipCost: number;
}

export function compareIceHybridEv(input: {
  kmPerYear: number;
  years: number;
  fuelPricePerLiter: number;
  electricityPricePerKwh: number;
  icePrice: number;
  hybridPrice: number;
  evPrice: number;
}): CarTypeCompareRow[] {
  const totalKm = Math.max(0, input.kmPerYear) * Math.max(1, input.years);
  const y = Math.max(1, input.years);

  // Typical Thai market efficiency assumptions: ICE 13 km/L, HEV 22 km/L, EV 6.5 km/kWh
  const iceEnergy = Math.round((totalKm / 13) * Math.max(0, input.fuelPricePerLiter));
  const hevEnergy = Math.round((totalKm / 22) * Math.max(0, input.fuelPricePerLiter));
  const evEnergy = Math.round((totalKm / 6.5) * Math.max(0, input.electricityPricePerKwh));

  const iceMaint = 12000 * y;
  const hevMaint = 10000 * y;
  const evMaint = 5000 * y;

  return [
    {
      type: "ICE (น้ำมัน)",
      purchasePrice: input.icePrice,
      energyCostTotal: iceEnergy,
      maintenanceTotal: iceMaint,
      totalOwnershipCost: input.icePrice + iceEnergy + iceMaint,
    },
    {
      type: "Hybrid (HEV)",
      purchasePrice: input.hybridPrice,
      energyCostTotal: hevEnergy,
      maintenanceTotal: hevMaint,
      totalOwnershipCost: input.hybridPrice + hevEnergy + hevMaint,
    },
    {
      type: "EV (ไฟฟ้า 100%)",
      purchasePrice: input.evPrice,
      energyCostTotal: evEnergy,
      maintenanceTotal: evMaint,
      totalOwnershipCost: input.evPrice + evEnergy + evMaint,
    },
  ];
}

// 186. Emergency Fund Planner
export function calculateEmergencyFund(input: {
  monthlyEssentialExpense: number;
  targetMonths: number;
  currentSavings: number;
  monthlySavingContribution: number;
}): { targetAmount: number; gapAmount: number; monthsToGoal: number; progressPercent: number } {
  const targetAmount = Math.round(
    Math.max(0, input.monthlyEssentialExpense) * Math.max(1, input.targetMonths)
  );
  const current = Math.max(0, input.currentSavings);
  const gapAmount = Math.max(0, targetAmount - current);
  const monthsToGoal =
    gapAmount === 0
      ? 0
      : input.monthlySavingContribution > 0
      ? Math.ceil(gapAmount / input.monthlySavingContribution)
      : 0;
  const progressPercent =
    targetAmount > 0 ? Math.min(100, Number(((current / targetAmount) * 100).toFixed(1))) : 100;

  return { targetAmount, gapAmount, monthsToGoal, progressPercent };
}

// 187. Thai ESG & RMF Tax Deduction Planner
export function calculateThaiEsgRmfPlan(input: {
  annualTaxableIncome: number;
  existingPvdAndGpf: number;
  marginalTaxRatePercent: number;
  plannedThaiEsg: number;
  plannedRmf: number;
}): {
  maxThaiEsgAllowed: number;
  maxRmfAllowed: number;
  eligibleThaiEsg: number;
  eligibleRmf: number;
  totalDeduction: number;
  estimatedTaxSaved: number;
} {
  const income = Math.max(0, input.annualTaxableIncome);
  // Thai ESG cap: 30% of assessable income, up to 300,000 THB
  const maxThaiEsgAllowed = Math.min(300000, Math.floor(income * 0.3));
  // RMF cap: 30% of income, combined retirement cap (RMF + PVD/GPF/NSF/pension) <= 500,000 THB
  const remainingRetirementCap = Math.max(0, 500000 - Math.max(0, input.existingPvdAndGpf));
  const maxRmfAllowed = Math.min(remainingRetirementCap, Math.floor(income * 0.3));

  const eligibleThaiEsg = Math.min(Math.max(0, input.plannedThaiEsg), maxThaiEsgAllowed);
  const eligibleRmf = Math.min(Math.max(0, input.plannedRmf), maxRmfAllowed);
  const totalDeduction = eligibleThaiEsg + eligibleRmf;
  const estimatedTaxSaved = Math.round(
    totalDeduction * (Math.max(0, Math.min(35, input.marginalTaxRatePercent)) / 100)
  );

  return {
    maxThaiEsgAllowed,
    maxRmfAllowed,
    eligibleThaiEsg,
    eligibleRmf,
    totalDeduction,
    estimatedTaxSaved,
  };
}

// 188. Inflation & Purchasing Power
export function calculateInflationImpact(input: {
  amountToday: number;
  annualInflationPercent: number;
  years: number;
}): { futureEquivalentCost: number; futurePurchasingPower: number; purchasingPowerLossPercent: number } {
  const rate = Math.max(0, input.annualInflationPercent) / 100;
  const y = Math.max(0, input.years);
  const factor = Math.pow(1 + rate, y);
  const futureEquivalentCost = Math.round(Math.max(0, input.amountToday) * factor);
  const futurePurchasingPower = Math.round(Math.max(0, input.amountToday) / factor);
  const purchasingPowerLossPercent =
    input.amountToday > 0
      ? Number((((input.amountToday - futurePurchasingPower) / input.amountToday) * 100).toFixed(1))
      : 0;

  return { futureEquivalentCost, futurePurchasingPower, purchasingPowerLossPercent };
}

// 189. Life Insurance Coverage Calculator
export function calculateInsuranceCoverage(input: {
  monthlyFamilySupport: number;
  yearsToSupport: number;
  totalDebts: number;
  educationAndFinalFund: number;
  existingLiquidAssetsAndCoverage: number;
}): { grossNeed: number; recommendedCoverage: number } {
  const incomeReplacement = Math.max(0, input.monthlyFamilySupport) * 12 * Math.max(0, input.yearsToSupport);
  const grossNeed = Math.round(
    incomeReplacement + Math.max(0, input.totalDebts) + Math.max(0, input.educationAndFinalFund)
  );
  const recommendedCoverage = Math.max(0, grossNeed - Math.max(0, input.existingLiquidAssetsAndCoverage));
  return { grossNeed, recommendedCoverage };
}

// 190. Weighted Decision Matrix
export interface DecisionCriterion {
  id: string;
  name: string;
  weight: number;
}

export interface DecisionOption {
  id: string;
  name: string;
  scores: Record<string, number>; // criterionId -> 1..10
}

export function scoreDecisionMatrix(
  criteria: DecisionCriterion[],
  options: DecisionOption[]
): { id: string; name: string; weightedScore: number }[] {
  const totalWeight = criteria.reduce((acc, c) => acc + Math.max(0, c.weight), 0);
  return options
    .map((opt) => {
      const raw = criteria.reduce(
        (acc, c) => acc + Math.max(0, c.weight) * Math.max(0, Math.min(10, opt.scores[c.id] ?? 0)),
        0
      );
      const weightedScore = totalWeight > 0 ? Number((raw / totalWeight).toFixed(2)) : 0;
      return { id: opt.id, name: opt.name, weightedScore };
    })
    .sort((a, b) => b.weightedScore - a.weightedScore);
}
