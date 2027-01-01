// Pure utilities for Wave 21 (Tools 191-200: Working Adults Set 5 — Office Health, Work-Life & FIRE)

// 191. BMR, TDEE & Macro Calculator (Mifflin-St Jeor)
export interface MacroResult {
  bmr: number;
  tdee: number;
  targetCalories: number;
  proteinGrams: number;
  carbGrams: number;
  fatGrams: number;
}

export function calculateBmrTdeeMacro(input: {
  sex: "male" | "female";
  age: number;
  weightKg: number;
  heightCm: number;
  activityMultiplier: number; // 1.2 .. 1.9
  goal: "cut" | "maintain" | "bulk";
}): MacroResult {
  const base = 10 * Math.max(20, input.weightKg) + 6.25 * Math.max(100, input.heightCm) - 5 * Math.max(10, input.age);
  const bmr = Math.round(input.sex === "male" ? base + 5 : base - 161);
  const tdee = Math.round(bmr * Math.max(1.2, Math.min(2.0, input.activityMultiplier)));
  const delta = input.goal === "cut" ? -400 : input.goal === "bulk" ? 300 : 0;
  const targetCalories = Math.max(1200, tdee + delta);

  // Balanced macro split: 30% protein, 45% carbs, 25% fat
  const proteinGrams = Math.round((targetCalories * 0.3) / 4);
  const carbGrams = Math.round((targetCalories * 0.45) / 4);
  const fatGrams = Math.round((targetCalories * 0.25) / 9);

  return { bmr, tdee, targetCalories, proteinGrams, carbGrams, fatGrams };
}

// 193. Water & Caffeine Daily Guide
export function calculateWaterAndCaffeine(input: {
  weightKg: number;
  exerciseMinutes: number;
  caffeineMgConsumed: number;
}): {
  recommendedWaterMl: number;
  recommendedGlasses: number;
  caffeineLimitMg: number;
  caffeineRemainingMg: number;
  caffeineStatus: "safe" | "near-limit" | "over-limit";
} {
  // ~33 ml/kg + 350 ml per 30 min exercise
  const recommendedWaterMl = Math.round(
    Math.max(30, input.weightKg) * 33 + (Math.max(0, input.exerciseMinutes) / 30) * 350
  );
  const recommendedGlasses = Math.ceil(recommendedWaterMl / 250);
  const caffeineLimitMg = 400; // Standard healthy adult guideline
  const consumed = Math.max(0, input.caffeineMgConsumed);
  const caffeineRemainingMg = Math.max(0, caffeineLimitMg - consumed);
  let caffeineStatus: "safe" | "near-limit" | "over-limit" = "safe";
  if (consumed > caffeineLimitMg) caffeineStatus = "over-limit";
  else if (consumed >= 300) caffeineStatus = "near-limit";

  return {
    recommendedWaterMl,
    recommendedGlasses,
    caffeineLimitMg,
    caffeineRemainingMg,
    caffeineStatus,
  };
}

// 195. Wedding Budget Summary
export interface BudgetCategoryItem {
  id: string;
  name: string;
  planned: number;
  actual: number;
}

export function summarizeBudgetPlan(
  totalBudget: number,
  items: BudgetCategoryItem[]
): {
  totalPlanned: number;
  totalActual: number;
  remainingFromBudget: number;
} {
  const totalPlanned = items.reduce((acc, i) => acc + Math.max(0, i.planned || 0), 0);
  const totalActual = items.reduce((acc, i) => acc + Math.max(0, i.actual || 0), 0);
  return {
    totalPlanned,
    totalActual,
    remainingFromBudget: Math.max(0, totalBudget) - totalActual,
  };
}

// 196. Baby First 3 Years Cost Estimator
export function calculateBabyCosts(input: {
  deliveryPackage: number;
  gearAndSetup: number;
  monthlyDiapersAndMilk: number;
  monthlyCareOrNursery: number;
  annualVaccinesAndHealth: number;
  years: number;
}): { firstYearTotal: number; multiYearTotal: number; monthlyAverage: number } {
  const y = Math.max(1, Math.round(input.years));
  const recurringPerYear =
    (Math.max(0, input.monthlyDiapersAndMilk) + Math.max(0, input.monthlyCareOrNursery)) * 12 +
    Math.max(0, input.annualVaccinesAndHealth);
  const oneTime = Math.max(0, input.deliveryPackage) + Math.max(0, input.gearAndSetup);
  const firstYearTotal = Math.round(oneTime + recurringPerYear);
  const multiYearTotal = Math.round(oneTime + recurringPerYear * y);
  const monthlyAverage = Math.round(multiYearTotal / (y * 12));

  return { firstYearTotal, multiYearTotal, monthlyAverage };
}

// 197. Group Trip Expense Settlement (Minimize Transfers)
export interface TripExpense {
  id: string;
  title: string;
  payer: string;
  amount: number;
}

export interface TransferSettlement {
  from: string;
  to: string;
  amount: number;
}

export function settleGroupTrip(
  members: string[],
  expenses: TripExpense[]
): {
  totalSpent: number;
  perPersonShare: number;
  transfers: TransferSettlement[];
} {
  const cleanMembers = Array.from(new Set(members.map((m) => m.trim()).filter(Boolean)));
  if (cleanMembers.length === 0) {
    return { totalSpent: 0, perPersonShare: 0, transfers: [] };
  }

  const paidMap: Record<string, number> = {};
  for (const m of cleanMembers) paidMap[m] = 0;

  let totalSpent = 0;
  for (const exp of expenses) {
    const amt = Math.max(0, exp.amount || 0);
    if (amt <= 0 || !paidMap.hasOwnProperty(exp.payer)) continue;
    paidMap[exp.payer] += amt;
    totalSpent += amt;
  }

  const perPersonShare = Number((totalSpent / cleanMembers.length).toFixed(2));

  const debtors: { name: string; owe: number }[] = [];
  const creditors: { name: string; due: number }[] = [];

  for (const m of cleanMembers) {
    const net = Number((paidMap[m] - perPersonShare).toFixed(2));
    if (net < -0.01) debtors.push({ name: m, owe: -net });
    else if (net > 0.01) creditors.push({ name: m, due: net });
  }

  const transfers: TransferSettlement[] = [];
  let i = 0;
  let j = 0;
  while (i < debtors.length && j < creditors.length) {
    const pay = Number(Math.min(debtors[i].owe, creditors[j].due).toFixed(2));
    if (pay > 0.01) {
      transfers.push({ from: debtors[i].name, to: creditors[j].name, amount: pay });
    }
    debtors[i].owe = Number((debtors[i].owe - pay).toFixed(2));
    creditors[j].due = Number((creditors[j].due - pay).toFixed(2));
    if (debtors[i].owe <= 0.01) i++;
    if (creditors[j].due <= 0.01) j++;
  }

  return { totalSpent: Number(totalSpent.toFixed(2)), perPersonShare, transfers };
}

// 200. FIRE Retirement Calculator (4% Rule)
export interface FireCalcResult {
  fireNumber: number;
  yearsToFire: number;
  fireAge: number;
  progressPercent: number;
}

export function calculateFireRetirement(input: {
  currentAge: number;
  annualExpenseInRetirement: number;
  safeWithdrawalRatePercent: number; // typically 4%
  currentInvestedAssets: number;
  monthlyInvestment: number;
  expectedAnnualReturnPercent: number;
}): FireCalcResult {
  const swr = Math.max(1, Math.min(10, input.safeWithdrawalRatePercent)) / 100;
  const fireNumber = Math.round(Math.max(0, input.annualExpenseInRetirement) / swr);
  const current = Math.max(0, input.currentInvestedAssets);
  const progressPercent =
    fireNumber > 0 ? Math.min(100, Number(((current / fireNumber) * 100).toFixed(1))) : 100;

  if (current >= fireNumber) {
    return { fireNumber, yearsToFire: 0, fireAge: input.currentAge, progressPercent };
  }

  const r = Math.max(0, input.expectedAnnualReturnPercent) / 100 / 12;
  const contrib = Math.max(0, input.monthlyInvestment);
  let balance = current;
  let months = 0;
  const MAX_MONTHS = 12 * 80;

  while (balance < fireNumber && months < MAX_MONTHS) {
    balance = balance * (1 + r) + contrib;
    months++;
  }

  const yearsToFire = Number((months / 12).toFixed(1));
  const fireAge = Number((input.currentAge + yearsToFire).toFixed(1));

  return { fireNumber, yearsToFire, fireAge, progressPercent };
}
