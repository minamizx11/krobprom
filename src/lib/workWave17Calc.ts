// Pure utilities for Wave 17 (Tools 151-160: Working Adults Set 1 — Salary, Bonus, PND1, PVD & Job Switch)

// Shared Thai progressive PIT calculator (2025-2027 standard brackets)
export function calcThaiPitFromNetIncome(netTaxableIncome: number): number {
  const n = Math.max(0, netTaxableIncome);
  const brackets: [number, number][] = [
    [150000, 0],
    [300000, 0.05],
    [500000, 0.1],
    [750000, 0.15],
    [1000000, 0.2],
    [2000000, 0.25],
    [5000000, 0.3],
    [Infinity, 0.35],
  ];
  let tax = 0;
  let prev = 0;
  for (const [limit, rate] of brackets) {
    if (n <= prev) break;
    const taxable = Math.min(n, limit) - prev;
    tax += taxable * rate;
    prev = limit;
  }
  return Math.round(tax);
}

// 151. 2-Offer Job Comparator
export interface JobOfferInput {
  label: string;
  monthlySalary: number;
  bonusMonths: number;
  employerPvdPercent: number;
  monthlyAllowance: number;
  monthlyCommuteCost: number;
}

export interface JobOfferEval {
  label: string;
  annualBase: number;
  annualBonus: number;
  annualAllowance: number;
  annualEmployerPvd: number;
  annualCommuteCost: number;
  netAnnualPackage: number;
  netMonthlyEquivalent: number;
}

export function compareJobOffers(a: JobOfferInput, b: JobOfferInput): {
  offerA: JobOfferEval;
  offerB: JobOfferEval;
  winner: "A" | "B" | "TIE";
  annualDiff: number;
  monthlyDiff: number;
} {
  const evalOne = (o: JobOfferInput): JobOfferEval => {
    const sal = Math.max(0, o.monthlySalary);
    const annualBase = sal * 12;
    const annualBonus = Math.round(sal * Math.max(0, o.bonusMonths));
    const annualAllowance = Math.max(0, o.monthlyAllowance) * 12;
    const annualEmployerPvd = Math.round(annualBase * (Math.max(0, o.employerPvdPercent) / 100));
    const annualCommuteCost = Math.max(0, o.monthlyCommuteCost) * 12;
    const netAnnualPackage =
      annualBase + annualBonus + annualAllowance + annualEmployerPvd - annualCommuteCost;
    return {
      label: o.label.trim() || "Offer",
      annualBase,
      annualBonus,
      annualAllowance,
      annualEmployerPvd,
      annualCommuteCost,
      netAnnualPackage,
      netMonthlyEquivalent: Math.round(netAnnualPackage / 12),
    };
  };

  const offerA = evalOne(a);
  const offerB = evalOne(b);
  const annualDiff = offerB.netAnnualPackage - offerA.netAnnualPackage;
  const winner = annualDiff > 0 ? "B" : annualDiff < 0 ? "A" : "TIE";
  return {
    offerA,
    offerB,
    winner,
    annualDiff: Math.abs(annualDiff),
    monthlyDiff: Math.round(Math.abs(annualDiff) / 12),
  };
}

// 152. Net Bonus Calculator
export interface NetBonusResult {
  grossBonus: number;
  taxWithoutBonus: number;
  taxWithBonus: number;
  additionalTax: number;
  netBonus: number;
  effectiveBonusTaxRate: number;
}

export function calculateNetBonus(
  monthlySalary: number,
  bonusMonths: number,
  extraDeductions = 0
): NetBonusResult {
  const sal = Math.max(0, monthlySalary);
  const annualBase = sal * 12;
  const grossBonus = Math.round(sal * Math.max(0, bonusMonths));
  const baseExpense = Math.min(100000, annualBase * 0.5);
  const sso = Math.min(9000, Math.round(Math.min(sal, 15000) * 0.05 * 12));
  const deductions = 60000 + sso + Math.max(0, extraDeductions);

  const taxableWithout = Math.max(0, annualBase - baseExpense - deductions);
  const expenseWith = Math.min(100000, (annualBase + grossBonus) * 0.5);
  const taxableWith = Math.max(0, annualBase + grossBonus - expenseWith - deductions);

  const taxWithoutBonus = calcThaiPitFromNetIncome(taxableWithout);
  const taxWithBonus = calcThaiPitFromNetIncome(taxableWith);
  const additionalTax = Math.max(0, taxWithBonus - taxWithoutBonus);
  const netBonus = Math.max(0, grossBonus - additionalTax);
  const effectiveBonusTaxRate =
    grossBonus > 0 ? Number(((additionalTax / grossBonus) * 100).toFixed(1)) : 0;

  return {
    grossBonus,
    taxWithoutBonus,
    taxWithBonus,
    additionalTax,
    netBonus,
    effectiveBonusTaxRate,
  };
}

// 153. Commute vs WFH Cost & Time Calculator
export interface CommuteVsWfhResult {
  officeMonthlyCost: number;
  wfhMonthlyCost: number;
  monthlySavings: number;
  annualSavings: number;
  annualHoursSaved: number;
}

export function calculateCommuteVsWfh(input: {
  officeDaysPerWeek: number;
  dailyTransitCost: number;
  dailyExtraFoodCoffee: number;
  roundTripMinutes: number;
  wfhDailyUtilityCost: number;
}): CommuteVsWfhResult {
  const daysPerMonth = Math.max(0, Math.min(7, input.officeDaysPerWeek)) * 4.33;
  const officeMonthlyCost = Math.round(
    daysPerMonth * (Math.max(0, input.dailyTransitCost) + Math.max(0, input.dailyExtraFoodCoffee))
  );
  const wfhMonthlyCost = Math.round(daysPerMonth * Math.max(0, input.wfhDailyUtilityCost));
  const monthlySavings = officeMonthlyCost - wfhMonthlyCost;
  const annualSavings = monthlySavings * 12;
  const annualHoursSaved = Math.round(
    (Math.max(0, input.roundTripMinutes) * daysPerMonth * 12) / 60
  );

  return {
    officeMonthlyCost,
    wfhMonthlyCost,
    monthlySavings,
    annualSavings,
    annualHoursSaved,
  };
}

// 154. Monthly PND1 Withholding Tax Estimator
export interface MonthlyPnd1Result {
  annualGross: number;
  taxableIncome: number;
  annualTax: number;
  monthlyWht: number;
  monthlySso: number;
  monthlyPvd: number;
  estimatedNetMonthly: number;
}

export function calculateMonthlyPnd1(input: {
  monthlySalary: number;
  pvdEmployeePercent: number;
  extraAnnualDeductions: number;
}): MonthlyPnd1Result {
  const sal = Math.max(0, input.monthlySalary);
  const annualGross = sal * 12;
  const monthlySso = Math.min(750, Math.round(sal * 0.05));
  const monthlyPvd = Math.round(sal * (Math.max(0, Math.min(15, input.pvdEmployeePercent)) / 100));
  const expense = Math.min(100000, annualGross * 0.5);
  const totalDeductions =
    60000 + monthlySso * 12 + monthlyPvd * 12 + Math.max(0, input.extraAnnualDeductions);
  const taxableIncome = Math.max(0, annualGross - expense - totalDeductions);
  const annualTax = calcThaiPitFromNetIncome(taxableIncome);
  const monthlyWht = Math.round(annualTax / 12);
  const estimatedNetMonthly = Math.max(0, sal - monthlyWht - monthlySso - monthlyPvd);

  return {
    annualGross,
    taxableIncome,
    annualTax,
    monthlyWht,
    monthlySso,
    monthlyPvd,
    estimatedNetMonthly,
  };
}

// 155. PVD Fund Projection & Vesting
export interface PvdResult {
  totalEmployee: number;
  totalEmployer: number;
  vestedEmployer: number;
  estimatedReturns: number;
  finalBalance: number;
  vestedBalance: number;
}

export function calculatePvdProjection(input: {
  monthlySalary: number;
  employeePercent: number;
  employerPercent: number;
  annualReturnPercent: number;
  years: number;
  vestingPercent: number;
}): PvdResult {
  const sal = Math.max(0, input.monthlySalary);
  const empMonthly = sal * (Math.max(0, input.employeePercent) / 100);
  const compMonthly = sal * (Math.max(0, input.employerPercent) / 100);
  const months = Math.max(1, Math.round(Math.max(1, input.years) * 12));
  const r = Math.max(0, input.annualReturnPercent) / 100 / 12;

  let empBal = 0;
  let compBal = 0;
  for (let i = 0; i < months; i++) {
    empBal = (empBal + empMonthly) * (1 + r);
    compBal = (compBal + compMonthly) * (1 + r);
  }

  const totalEmployee = Math.round(empMonthly * months);
  const totalEmployer = Math.round(compMonthly * months);
  const finalBalance = Math.round(empBal + compBal);
  const estimatedReturns = Math.max(0, finalBalance - totalEmployee - totalEmployer);
  const vestRatio = Math.max(0, Math.min(100, input.vestingPercent)) / 100;
  const vestedEmployer = Math.round(compBal * vestRatio);
  const vestedBalance = Math.round(empBal + vestedEmployer);

  return {
    totalEmployee,
    totalEmployer,
    vestedEmployer,
    estimatedReturns,
    finalBalance,
    vestedBalance,
  };
}

// 156. Holiday & Normal OT Calculator (Thai Labor Protection Act)
export interface HolidayOtResult {
  hourlyRate: number;
  normalOtPay: number; // 1.5x
  holidayWorkPay: number; // 1x (monthly employee) or 2x (daily employee)
  holidayOtPay: number; // 3x
  totalPay: number;
}

export function calculateHolidayOt(input: {
  monthlySalary: number;
  employeeType: "monthly" | "daily";
  normalOtHours: number;
  holidayWorkHours: number;
  holidayOtHours: number;
}): HolidayOtResult {
  const hourlyRate = Math.max(0, input.monthlySalary) / 30 / 8;
  const holidayMultiplier = input.employeeType === "monthly" ? 1 : 2;
  const normalOtPay = Math.round(hourlyRate * 1.5 * Math.max(0, input.normalOtHours));
  const holidayWorkPay = Math.round(
    hourlyRate * holidayMultiplier * Math.max(0, input.holidayWorkHours)
  );
  const holidayOtPay = Math.round(hourlyRate * 3 * Math.max(0, input.holidayOtHours));

  return {
    hourlyRate: Number(hourlyRate.toFixed(2)),
    normalOtPay,
    holidayWorkPay,
    holidayOtPay,
    totalPay: normalOtPay + holidayWorkPay + holidayOtPay,
  };
}

// 157. Annual Leave Carryover & Cash Value
export interface LeaveCarryoverResult {
  totalAvailable: number;
  remainingDays: number;
  carriedOverDays: number;
  expiringDays: number;
  estimatedCashValue: number;
}

export function calculateLeaveCarryover(input: {
  carriedFromLastYear: number;
  annualEntitlement: number;
  usedDays: number;
  maxCarryoverCap: number;
  monthlySalary: number;
}): LeaveCarryoverResult {
  const totalAvailable = Math.max(0, input.carriedFromLastYear) + Math.max(0, input.annualEntitlement);
  const remainingDays = Math.max(0, Number((totalAvailable - Math.max(0, input.usedDays)).toFixed(1)));
  const cap = Math.max(0, input.maxCarryoverCap);
  const carriedOverDays = Math.min(remainingDays, cap);
  const expiringDays = Math.max(0, Number((remainingDays - cap).toFixed(1)));
  const estimatedCashValue = Math.round((Math.max(0, input.monthlySalary) / 30) * remainingDays);

  return {
    totalAvailable,
    remainingDays,
    carriedOverDays,
    expiringDays,
    estimatedCashValue,
  };
}

// 158. Resignation Letter Generator (TH / EN)
export interface ResignationLetterInput {
  employeeName: string;
  position: string;
  department: string;
  managerName: string;
  companyName: string;
  lastWorkingDay: string;
  reason: string;
  lang: "th" | "en";
}

export function generateResignationLetter(input: ResignationLetterInput): {
  subject: string;
  body: string;
} {
  const name = input.employeeName.trim() || "[ชื่อ-นามสกุล]";
  const pos = input.position.trim() || "[ตำแหน่งงาน]";
  const dept = input.department.trim() || "[แผนก]";
  const mgr = input.managerName.trim() || "[ชื่อหัวหน้างาน / ฝ่ายบุคคล]";
  const company = input.companyName.trim() || "[ชื่อบริษัท]";
  const lastDay = input.lastWorkingDay.trim() || "[วันทำงานวันสุดท้าย]";
  const reason = input.reason.trim() || "เพื่อเติบโตในสายอาชีพและโอกาสใหม่";

  if (input.lang === "en") {
    return {
      subject: `Resignation Notice — ${name} (${pos})`,
      body: [
        `Dear ${mgr},`,
        ``,
        `Please accept this letter as formal notification that I am resigning from my position as ${pos} in the ${dept} department at ${company}. My final working day will be ${lastDay}.`,
        ``,
        `I have made this decision ${reason}. I sincerely appreciate the opportunities for growth and the support I have received during my time with the team.`,
        ``,
        `During my remaining time here, I am committed to ensuring a smooth transition and will complete all necessary handover documentation and training.`,
        ``,
        `Thank you again for everything, and I wish ${company} continued success.`,
        ``,
        `Sincerely,`,
        `${name}`,
        `${pos} | ${dept}`,
      ].join("\n"),
    };
  }

  return {
    subject: `ขอลาออกจากตำแหน่ง ${pos} — ${name}`,
    body: [
      `เรียน ${mgr}`,
      `เรื่อง ขอลาออกจากตำแหน่งงาน`,
      ``,
      `ข้าพเจ้า ${name} ตำแหน่ง ${pos} แผนก ${dept} บริษัท ${company} มีความประสงค์ขอลาออกจากตำแหน่งงานดังกล่าว เนื่องจาก${reason} โดยขอให้มีผลตั้งแต่วันถัดจากวันทำงานวันสุดท้าย คือวันที่ ${lastDay}`,
      ``,
      `ตลอดระยะเวลาที่ทำงานร่วมกับบริษัท ข้าพเจ้าขอขอบพระคุณผู้บริหาร หัวหน้างาน และเพื่อนร่วมงานทุกท่านที่ให้โอกาส คำแนะนำ และความอนุเคราะห์ด้วยดีเสมอมา`,
      ``,
      `ทั้งนี้ ก่อนถึงวันทำงานวันสุดท้าย ข้าพเจ้าจะดำเนินการสรุปและส่งมอบงานที่รับผิดชอบให้เรียบร้อยสมบูรณ์ที่สุด เพื่อไม่ให้เกิดผลกระทบต่อการดำเนินงานของทีม`,
      ``,
      `จึงเรียนมาเพื่อโปรดพิจารณา`,
      ``,
      `ขอแสดงความนับถือ`,
      `${name}`,
      `ตำแหน่ง ${pos} (${dept})`,
    ].join("\n"),
  };
}

// 160. Job Switch Break-even Calculator
export interface JobSwitchBreakevenResult {
  totalSwitchingLoss: number;
  netMonthlyGain: number;
  breakevenMonths: number | null;
  firstYearNetAdvantage: number;
}

export function calculateJobSwitchBreakeven(input: {
  currentMonthlyNet: number;
  newMonthlyNet: number;
  forfeitedBonus: number;
  unvestedPvd: number;
  relocationOrGapCost: number;
}): JobSwitchBreakevenResult {
  const totalSwitchingLoss =
    Math.max(0, input.forfeitedBonus) +
    Math.max(0, input.unvestedPvd) +
    Math.max(0, input.relocationOrGapCost);
  const netMonthlyGain = input.newMonthlyNet - input.currentMonthlyNet;
  const breakevenMonths =
    netMonthlyGain > 0 ? Number((totalSwitchingLoss / netMonthlyGain).toFixed(1)) : null;
  const firstYearNetAdvantage = netMonthlyGain * 12 - totalSwitchingLoss;

  return {
    totalSwitchingLoss,
    netMonthlyGain,
    breakevenMonths,
    firstYearNetAdvantage,
  };
}
