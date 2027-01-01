import { describe, expect, it } from "vitest";
import {
  calculateEmergencyFund,
  calculateHomeAffordability,
  calculateInflationImpact,
  calculateInsuranceCoverage,
  calculateMonthlyCarCost,
  calculateRentVsBuy,
  calculateThaiEsgRmfPlan,
  compareDebtStrategies,
  compareIceHybridEv,
  scoreDecisionMatrix,
} from "./workWave20Calc";

describe("workWave20Calc (Wave 20 Home, Car, Debt, Tax & ESG)", () => {
  it("calculates home loan affordability using DSR", () => {
    const res = calculateHomeAffordability({
      monthlyIncome: 50000,
      existingMonthlyDebt: 5000,
      maxDsrPercent: 40,
      annualInterestPercent: 5,
      loanYears: 30,
      downPaymentPercent: 10,
    });
    expect(res.maxMonthlyPayment).toBe(15000);
    expect(res.maxLoanAmount).toBeGreaterThan(2500000);
    expect(res.estimatedHomePrice).toBeGreaterThan(res.maxLoanAmount);
  });

  it("compares rent vs buy and snowball vs avalanche debt payoff", () => {
    const rvb = calculateRentVsBuy({
      homePrice: 3000000,
      downPayment: 300000,
      annualMortgageRate: 4.5,
      loanYears: 30,
      monthlyMaintenanceAndTax: 2000,
      monthlyRent: 15000,
      annualRentGrowthPercent: 3,
      annualHomeAppreciationPercent: 3,
      horizonYears: 15,
    });
    expect(rvb.totalRentCost).toBeGreaterThan(0);
    expect(["buy", "rent"]).toContain(rvb.verdict);

    const debt = compareDebtStrategies(
      [
        { id: "1", name: "บัตรเครดิต A", balance: 40000, annualRatePercent: 16, minPayment: 2000 },
        { id: "2", name: "สินเชื่อ B", balance: 25000, annualRatePercent: 24, minPayment: 1500 },
      ],
      3000
    );
    expect(debt.avalanche.totalInterest).toBeLessThanOrEqual(debt.snowball.totalInterest);
  });

  it("calculates car monthly cost, ICE vs HEV vs EV, and emergency fund", () => {
    const car = calculateMonthlyCarCost({
      monthlyInstallment: 12000,
      monthlyFuelOrCharge: 4000,
      annualInsuranceAndTax: 18000,
      annualMaintenanceAndTires: 12000,
      monthlyParkingAndToll: 2000,
    });
    expect(car.monthlyFixedReserve).toBe(2500);
    expect(car.monthlyTotal).toBe(20500);

    const evCmp = compareIceHybridEv({
      kmPerYear: 20000,
      years: 5,
      fuelPricePerLiter: 38,
      electricityPricePerKwh: 4.5,
      icePrice: 800000,
      hybridPrice: 950000,
      evPrice: 900000,
    });
    expect(evCmp).toHaveLength(3);
    expect(evCmp[2].energyCostTotal).toBeLessThan(evCmp[0].energyCostTotal);

    const ef = calculateEmergencyFund({
      monthlyEssentialExpense: 25000,
      targetMonths: 6,
      currentSavings: 50000,
      monthlySavingContribution: 10000,
    });
    expect(ef.targetAmount).toBe(150000);
    expect(ef.monthsToGoal).toBe(10);
  });

  it("calculates Thai ESG/RMF caps, inflation, insurance coverage, and decision matrix", () => {
    const tax = calculateThaiEsgRmfPlan({
      annualTaxableIncome: 1200000,
      existingPvdAndGpf: 100000,
      marginalTaxRatePercent: 20,
      plannedThaiEsg: 300000,
      plannedRmf: 200000,
    });
    expect(tax.maxThaiEsgAllowed).toBe(300000);
    expect(tax.eligibleRmf).toBe(200000);
    expect(tax.estimatedTaxSaved).toBe(100000);

    const inf = calculateInflationImpact({
      amountToday: 100000,
      annualInflationPercent: 3,
      years: 10,
    });
    expect(inf.futureEquivalentCost).toBeGreaterThan(130000);
    expect(inf.futurePurchasingPower).toBeLessThan(80000);

    const ins = calculateInsuranceCoverage({
      monthlyFamilySupport: 20000,
      yearsToSupport: 10,
      totalDebts: 1000000,
      educationAndFinalFund: 500000,
      existingLiquidAssetsAndCoverage: 900000,
    });
    expect(ins.recommendedCoverage).toBe(3000000);

    const ranked = scoreDecisionMatrix(
      [
        { id: "c1", name: "เงินเดือน", weight: 5 },
        { id: "c2", name: "ใกล้บ้าน", weight: 5 },
      ],
      [
        { id: "o1", name: "ที่ A", scores: { c1: 8, c2: 6 } },
        { id: "o2", name: "ที่ B", scores: { c1: 9, c2: 9 } },
      ]
    );
    expect(ranked[0].id).toBe("o2");
    expect(ranked[0].weightedScore).toBe(9);
  });
});
