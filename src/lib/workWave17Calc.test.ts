import { describe, expect, it } from "vitest";
import {
  calculateCommuteVsWfh,
  calculateHolidayOt,
  calculateJobSwitchBreakeven,
  calculateLeaveCarryover,
  calculateMonthlyPnd1,
  calculateNetBonus,
  calculatePvdProjection,
  compareJobOffers,
  generateResignationLetter,
} from "./workWave17Calc";

describe("workWave17Calc", () => {
  it("compares two job offers including bonus, PVD and commute cost", () => {
    const res = compareJobOffers(
      { label: "ที่เดิม", monthlySalary: 40000, bonusMonths: 2, employerPvdPercent: 5, monthlyAllowance: 0, monthlyCommuteCost: 4000 },
      { label: "ที่ใหม่", monthlySalary: 48000, bonusMonths: 1, employerPvdPercent: 5, monthlyAllowance: 1000, monthlyCommuteCost: 2000 }
    );
    expect(res.winner).toBe("B");
    expect(res.annualDiff).toBeGreaterThan(0);
  });

  it("calculates marginal tax on bonus accurately", () => {
    const res = calculateNetBonus(50000, 2, 0);
    expect(res.grossBonus).toBe(100000);
    expect(res.additionalTax).toBeGreaterThan(0);
    expect(res.netBonus).toBe(res.grossBonus - res.additionalTax);
  });

  it("computes commute vs WFH annual savings and hours", () => {
    const res = calculateCommuteVsWfh({
      officeDaysPerWeek: 5,
      dailyTransitCost: 120,
      dailyExtraFoodCoffee: 100,
      roundTripMinutes: 90,
      wfhDailyUtilityCost: 40,
    });
    expect(res.annualSavings).toBeGreaterThan(30000);
    expect(res.annualHoursSaved).toBeGreaterThan(300);
  });

  it("estimates monthly PND1 withholding tax and PVD projection", () => {
    const pnd1 = calculateMonthlyPnd1({ monthlySalary: 60000, pvdEmployeePercent: 5, extraAnnualDeductions: 0 });
    expect(pnd1.monthlySso).toBe(750);
    expect(pnd1.monthlyWht).toBeGreaterThan(0);

    const pvd = calculatePvdProjection({
      monthlySalary: 40000,
      employeePercent: 5,
      employerPercent: 5,
      annualReturnPercent: 4,
      years: 5,
      vestingPercent: 50,
    });
    expect(pvd.finalBalance).toBeGreaterThan(pvd.totalEmployee + pvd.totalEmployer);
    expect(pvd.vestedBalance).toBeLessThan(pvd.finalBalance);
  });

  it("calculates Thai holiday OT, leave carryover, resignation letter and job switch breakeven", () => {
    const ot = calculateHolidayOt({
      monthlySalary: 24000,
      employeeType: "monthly",
      normalOtHours: 2,
      holidayWorkHours: 8,
      holidayOtHours: 2,
    });
    expect(ot.hourlyRate).toBe(100);
    expect(ot.normalOtPay).toBe(300);
    expect(ot.holidayWorkPay).toBe(800);
    expect(ot.holidayOtPay).toBe(600);

    const leave = calculateLeaveCarryover({
      carriedFromLastYear: 4,
      annualEntitlement: 10,
      usedDays: 5,
      maxCarryoverCap: 6,
      monthlySalary: 30000,
    });
    expect(leave.remainingDays).toBe(9);
    expect(leave.expiringDays).toBe(3);

    const letter = generateResignationLetter({
      employeeName: "สมชาย",
      position: "Developer",
      department: "IT",
      managerName: "คุณวิชัย",
      companyName: "ABC",
      lastWorkingDay: "31 มีนาคม 2570",
      reason: "ศึกษาต่อ",
      lang: "th",
    });
    expect(letter.body).toContain("สมชาย");

    const sw = calculateJobSwitchBreakeven({
      currentMonthlyNet: 40000,
      newMonthlyNet: 50000,
      forfeitedBonus: 60000,
      unvestedPvd: 20000,
      relocationOrGapCost: 0,
    });
    expect(sw.breakevenMonths).toBe(8);
  });
});
