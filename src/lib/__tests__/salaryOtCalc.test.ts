import { describe, expect, it } from "vitest";
import { calculateSalaryAndOt } from "@/lib/salaryOtCalc";

describe("salaryOtCalc utility", () => {
  it("applies Social Security cap 15,000 (750 THB) vs 17,500 (875 THB)", () => {
    const cap15k = calculateSalaryAndOt({
      monthlySalary: 30_000,
      ssoCap: 15_000,
      pvdPercent: 0,
      otWeekdayHours: 0,
      otHolidayHours: 0,
      holidayWorkRate: 1,
      otHolidayOvertimeHours: 0,
    });
    expect(cap15k.ssoDeduction).toBe(750);

    const cap17500 = calculateSalaryAndOt({
      monthlySalary: 30_000,
      ssoCap: 17_500,
      pvdPercent: 0,
      otWeekdayHours: 0,
      otHolidayHours: 0,
      holidayWorkRate: 1,
      otHolidayOvertimeHours: 0,
    });
    expect(cap17500.ssoDeduction).toBe(875);
  });

  it("computes OT pay accurately at 1.5x, 2x, and 3x using salary / 240 hourly base", () => {
    // salary 24,000 -> hourly base = 100 THB/hr
    const res = calculateSalaryAndOt({
      monthlySalary: 24_000,
      ssoCap: 15_000,
      pvdPercent: 5,
      otWeekdayHours: 10, // 10 * 100 * 1.5 = 1,500
      otHolidayHours: 8, // 8 * 100 * 2 = 1,600
      holidayWorkRate: 2,
      otHolidayOvertimeHours: 4, // 4 * 100 * 3 = 1,200
    });

    expect(res.hourlyBaseRate).toBe(100);
    expect(res.otWeekdayPay).toBe(1_500);
    expect(res.otHolidayPay).toBe(1_600);
    expect(res.otHolidayOvertimePay).toBe(1_200);
    expect(res.totalOtPay).toBe(4_300);
    expect(res.grossIncome).toBe(28_300);
    expect(res.pvdDeduction).toBe(1_200);
    expect(res.netTakeHome).toBeGreaterThan(0);
    expect(res.netTakeHome).toBeLessThan(res.grossIncome);
  });
});
