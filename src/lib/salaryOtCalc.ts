import { calculateThaiTax } from "@/lib/thaiTaxCalc";

export type SsoWageCap = 15000 | 17500;
export type HolidayWorkRate = 1 | 2; // 1x monthly staff, 2x daily staff

export interface SalaryOtInput {
  monthlySalary: number;
  ssoCap: SsoWageCap; // 15,000 (max 750/mo) or 17,500 (max 875/mo)
  pvdPercent: number; // 0..15
  otWeekdayHours: number; // 1.5x
  otHolidayHours: number; // 1x (monthly) or 2x (daily)
  holidayWorkRate: HolidayWorkRate;
  otHolidayOvertimeHours: number; // 3x
  otherAllowance?: number;
}

export interface SalaryOtResult {
  monthlySalary: number;
  hourlyBaseRate: number; // salary / 240
  otWeekdayPay: number;
  otHolidayPay: number;
  otHolidayOvertimePay: number;
  totalOtPay: number;
  grossIncome: number;
  ssoDeduction: number;
  pvdDeduction: number;
  estimatedMonthlyTax: number;
  totalDeductions: number;
  netTakeHome: number;
}

export function calculateSalaryAndOt(input: SalaryOtInput): SalaryOtResult {
  const monthlySalary = Math.max(0, input.monthlySalary || 0);
  const otherAllowance = Math.max(0, input.otherAllowance || 0);
  const pvdPct = Math.max(0, Math.min(15, input.pvdPercent || 0));

  // Thai Labor Protection Act: 30 days * 8 hours = 240 hours/month
  const hourlyBaseRate = monthlySalary / 240;

  const otWeekdayPay =
    Math.max(0, input.otWeekdayHours || 0) * hourlyBaseRate * 1.5;
  const otHolidayPay =
    Math.max(0, input.otHolidayHours || 0) *
    hourlyBaseRate *
    input.holidayWorkRate;
  const otHolidayOvertimePay =
    Math.max(0, input.otHolidayOvertimeHours || 0) * hourlyBaseRate * 3;
  const totalOtPay = otWeekdayPay + otHolidayPay + otHolidayOvertimePay;

  const grossIncome = monthlySalary + totalOtPay + otherAllowance;

  // Social Security 5% capped at ssoCap (15,000 -> 750, 17,500 -> 875)
  const ssoBase = Math.min(monthlySalary, input.ssoCap);
  const ssoDeduction = Math.round(ssoBase * 0.05);

  // PVD deducted on base salary
  const pvdDeduction = monthlySalary * (pvdPct / 100);

  // Estimate monthly withholding tax via annual Thai tax / 12
  const annualTaxRes = calculateThaiTax({
    annualIncome: grossIncome * 12,
    socialSecurity: ssoDeduction * 12,
    funds: pvdDeduction * 12,
  });
  const estimatedMonthlyTax = annualTaxRes.totalTax / 12;

  const totalDeductions = ssoDeduction + pvdDeduction + estimatedMonthlyTax;
  const netTakeHome = Math.max(0, grossIncome - totalDeductions);

  return {
    monthlySalary,
    hourlyBaseRate,
    otWeekdayPay,
    otHolidayPay,
    otHolidayOvertimePay,
    totalOtPay,
    grossIncome,
    ssoDeduction,
    pvdDeduction,
    estimatedMonthlyTax,
    totalDeductions,
    netTakeHome,
  };
}
