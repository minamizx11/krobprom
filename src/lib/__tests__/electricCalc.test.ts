import { describe, expect, it } from "vitest";
import {
  calculateElectricComparison,
  calculateProgressiveNormalEnergy,
  DEFAULT_FT,
  DEFAULT_NORMAL_FLAT_RATE,
  DEFAULT_SERVICE_FEE,
  DEFAULT_TOU_OFF_PEAK,
  DEFAULT_TOU_ON_PEAK,
  VAT_RATE,
} from "@/lib/electricCalc";

describe("electricCalc utility", () => {
  describe("MEA/PEA Type 1.1.2 progressive tier boundaries", () => {
    it("handles 0 units correctly (0 energy + service fee 24.62 + 7% VAT)", () => {
      const res = calculateElectricComparison({
        monthlyUnits: 0,
        offPeakRatio: 50,
        normalMode: "progressive",
        normalFlatRate: DEFAULT_NORMAL_FLAT_RATE,
        touOnPeakRate: DEFAULT_TOU_ON_PEAK,
        touOffPeakRate: DEFAULT_TOU_OFF_PEAK,
        ftRate: DEFAULT_FT,
        serviceFee: DEFAULT_SERVICE_FEE,
      });

      expect(res.normalEnergy).toBe(0);
      expect(res.normalFt).toBe(0);
      expect(res.normalVat).toBeCloseTo(DEFAULT_SERVICE_FEE * VAT_RATE, 6);
      expect(res.normalTotal).toBeCloseTo(
        DEFAULT_SERVICE_FEE * (1 + VAT_RATE),
        6
      );
    });

    it("calculates exact 150 units (full Tier 1 @ 3.2484)", () => {
      const { totalEnergy, tiers } = calculateProgressiveNormalEnergy(150);
      expect(tiers[0].units).toBe(150);
      expect(tiers[1].units).toBe(0);
      expect(tiers[2].units).toBe(0);
      expect(totalEnergy).toBeCloseTo(150 * 3.2484, 6);
    });

    it("crosses into Tier 2 at 151 units (150 @ 3.2484 + 1 @ 4.2218)", () => {
      const { totalEnergy, tiers } = calculateProgressiveNormalEnergy(151);
      expect(tiers[0].units).toBe(150);
      expect(tiers[1].units).toBe(1);
      expect(tiers[2].units).toBe(0);
      expect(totalEnergy).toBeCloseTo(150 * 3.2484 + 1 * 4.2218, 6);
    });

    it("calculates 400 units (full Tier 2) and 401 units (crosses into Tier 3 @ 4.4217)", () => {
      const at400 = calculateProgressiveNormalEnergy(400);
      expect(at400.tiers[0].units).toBe(150);
      expect(at400.tiers[1].units).toBe(250);
      expect(at400.tiers[2].units).toBe(0);
      expect(at400.totalEnergy).toBeCloseTo(
        150 * 3.2484 + 250 * 4.2218,
        6
      );

      const at401 = calculateProgressiveNormalEnergy(401);
      expect(at401.tiers[0].units).toBe(150);
      expect(at401.tiers[1].units).toBe(250);
      expect(at401.tiers[2].units).toBe(1);
      expect(at401.totalEnergy).toBeCloseTo(
        150 * 3.2484 + 250 * 4.2218 + 1 * 4.4217,
        6
      );
    });
  });

  describe("Ft positive/negative handling and clamping", () => {
    it("supports positive and negative Ft and clamps subtotal >= 0", () => {
      const negFt = calculateElectricComparison({
        monthlyUnits: 200,
        offPeakRatio: 50,
        normalMode: "progressive",
        normalFlatRate: DEFAULT_NORMAL_FLAT_RATE,
        touOnPeakRate: DEFAULT_TOU_ON_PEAK,
        touOffPeakRate: DEFAULT_TOU_OFF_PEAK,
        ftRate: -0.15,
        serviceFee: DEFAULT_SERVICE_FEE,
      });

      const expectedEnergy = 150 * 3.2484 + 50 * 4.2218;
      const expectedSub = expectedEnergy + 200 * -0.15 + DEFAULT_SERVICE_FEE;
      expect(negFt.normalFt).toBeCloseTo(-30, 6);
      expect(negFt.normalTotal).toBeCloseTo(expectedSub * (1 + VAT_RATE), 6);

      // Extreme negative Ft must clamp total to 0, never negative
      const extremeNegFt = calculateElectricComparison({
        monthlyUnits: 200,
        offPeakRatio: 50,
        normalMode: "progressive",
        normalFlatRate: DEFAULT_NORMAL_FLAT_RATE,
        touOnPeakRate: DEFAULT_TOU_ON_PEAK,
        touOffPeakRate: DEFAULT_TOU_OFF_PEAK,
        ftRate: -10,
        serviceFee: DEFAULT_SERVICE_FEE,
      });

      expect(extremeNegFt.normalTotal).toBe(0);
      expect(extremeNegFt.touTotal).toBe(0);
    });
  });

  describe("Normal vs TOU comparison & flat average mode", () => {
    it("makes TOU cheaper than progressive normal at 600 units with 85% Off-Peak", () => {
      const res = calculateElectricComparison({
        monthlyUnits: 600,
        offPeakRatio: 85,
        normalMode: "progressive",
        normalFlatRate: DEFAULT_NORMAL_FLAT_RATE,
        touOnPeakRate: DEFAULT_TOU_ON_PEAK,
        touOffPeakRate: DEFAULT_TOU_OFF_PEAK,
        ftRate: DEFAULT_FT,
        serviceFee: DEFAULT_SERVICE_FEE,
      });

      expect(res.touTotal).toBeLessThan(res.normalTotal);
      expect(res.diffMonthly).toBeGreaterThan(0);
      expect(res.diffYearly).toBeCloseTo(res.diffMonthly * 12, 6);
    });

    it("calculates flat average normal mode accurately with 7% VAT", () => {
      const res = calculateElectricComparison({
        monthlyUnits: 300,
        offPeakRatio: 50,
        normalMode: "flat",
        normalFlatRate: 4.5,
        touOnPeakRate: DEFAULT_TOU_ON_PEAK,
        touOffPeakRate: DEFAULT_TOU_OFF_PEAK,
        ftRate: 0.4,
        serviceFee: 24.62,
      });

      const expectedSub = 300 * 4.5 + 300 * 0.4 + 24.62;
      expect(res.normalEnergy).toBeCloseTo(1350, 6);
      expect(res.normalFt).toBeCloseTo(120, 6);
      expect(res.normalVat).toBeCloseTo(expectedSub * VAT_RATE, 6);
      expect(res.normalTotal).toBeCloseTo(expectedSub * (1 + VAT_RATE), 6);
    });
  });
});
