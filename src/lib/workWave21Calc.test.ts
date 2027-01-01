import { describe, expect, it } from "vitest";
import {
  calculateBabyCosts,
  calculateBmrTdeeMacro,
  calculateFireRetirement,
  calculateWaterAndCaffeine,
  settleGroupTrip,
  summarizeBudgetPlan,
} from "./workWave21Calc";

describe("workWave21Calc (Wave 21 Office Health, Work-Life & FIRE)", () => {
  it("calculates BMR, TDEE, and Macros accurately", () => {
    const res = calculateBmrTdeeMacro({
      sex: "male",
      age: 30,
      weightKg: 70,
      heightCm: 175,
      activityMultiplier: 1.55,
      goal: "maintain",
    });
    expect(res.bmr).toBe(1649);
    expect(res.tdee).toBe(2556);
    expect(res.proteinGrams).toBeGreaterThan(150);
  });

  it("calculates water intake and caffeine safety status", () => {
    const res = calculateWaterAndCaffeine({
      weightKg: 60,
      exerciseMinutes: 30,
      caffeineMgConsumed: 320,
    });
    expect(res.recommendedWaterMl).toBe(2330);
    expect(res.caffeineStatus).toBe("near-limit");
  });

  it("summarizes wedding budget and baby 3-year costs", () => {
    const wed = summarizeBudgetPlan(300000, [
      { id: "1", name: "สถานที่", planned: 150000, actual: 160000 },
      { id: "2", name: "ชุด", planned: 40000, actual: 35000 },
    ]);
    expect(wed.totalActual).toBe(195000);
    expect(wed.remainingFromBudget).toBe(105000);

    const baby = calculateBabyCosts({
      deliveryPackage: 60000,
      gearAndSetup: 40000,
      monthlyDiapersAndMilk: 6000,
      monthlyCareOrNursery: 8000,
      annualVaccinesAndHealth: 12000,
      years: 3,
    });
    expect(baby.firstYearTotal).toBe(280000);
    expect(baby.multiYearTotal).toBe(640000);
  });

  it("settles group trip expenses with minimum transfers and calculates FIRE number", () => {
    const trip = settleGroupTrip(
      ["เอ", "บี", "ซี"],
      [
        { id: "1", title: "ที่พัก", payer: "เอ", amount: 3000 },
        { id: "2", title: "อาหาร", payer: "บี", amount: 1500 },
      ]
    );
    expect(trip.totalSpent).toBe(4500);
    expect(trip.perPersonShare).toBe(1500);
    expect(trip.transfers).toEqual([{ from: "ซี", to: "เอ", amount: 1500 }]);

    const fire = calculateFireRetirement({
      currentAge: 30,
      annualExpenseInRetirement: 480000,
      safeWithdrawalRatePercent: 4,
      currentInvestedAssets: 1000000,
      monthlyInvestment: 25000,
      expectedAnnualReturnPercent: 7,
    });
    expect(fire.fireNumber).toBe(12000000);
    expect(fire.yearsToFire).toBeGreaterThan(10);
    expect(fire.yearsToFire).toBeLessThan(25);
  });
});
