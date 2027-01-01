import { describe, expect, it } from "vitest";
import {
  calculateAcBtu,
  calculateFuelVsEv,
  calculateThaiCarTax,
} from "@/lib/autoHomeCalc";

describe("autoHomeCalc utility", () => {
  describe("calculateFuelVsEv", () => {
    it("compares ICE vs EV trip costs and splits per passenger safely", () => {
      // 300 km: ICE 15 km/L @ 36 THB/L = 20L = 720 THB (2.40/km)
      // EV 6 km/kWh @ 2.64 THB/kWh = 50 kWh = 132 THB (0.44/km)
      const res = calculateFuelVsEv({
        distanceKm: 300,
        iceKmPerLiter: 15,
        fuelPricePerLiter: 36,
        evKmPerKwh: 6,
        evPricePerKwh: 2.64,
        passengers: 4,
      });

      expect(res.iceLiters).toBeCloseTo(20, 4);
      expect(res.iceCost).toBeCloseTo(720, 4);
      expect(res.evKwh).toBeCloseTo(50, 4);
      expect(res.evCost).toBeCloseTo(132, 4);
      expect(res.savingsPerTrip).toBeCloseTo(588, 4);
      expect(res.icePerPerson).toBeCloseTo(180, 4);
      expect(res.evPerPerson).toBeCloseTo(33, 4);
    });
  });

  describe("calculateThaiCarTax", () => {
    it("computes 1,500 cc and 2,000 cc sedan taxes with age discounts (year 6 = 10%, year 10+ = 50%) and ตรอ. rule", () => {
      // 1,500 cc -> 600*0.5 + 900*1.5 = 300 + 1350 = 1,650 THB
      const cc1500Year3 = calculateThaiCarTax({
        vehicleType: "sedan",
        engineCc: 1500,
        ageYears: 3,
      });
      expect(cc1500Year3.baseTax).toBe(1650);
      expect(cc1500Year3.discountPct).toBe(0);
      expect(cc1500Year3.netTax).toBe(1650);
      expect(cc1500Year3.needsInspection).toBe(false);

      // 1,500 cc year 6 -> 10% off -> 1,485 THB, no inspection yet (<= 7)
      const cc1500Year6 = calculateThaiCarTax({
        vehicleType: "sedan",
        engineCc: 1500,
        ageYears: 6,
      });
      expect(cc1500Year6.discountPct).toBe(10);
      expect(cc1500Year6.netTax).toBeCloseTo(1485, 4);
      expect(cc1500Year6.needsInspection).toBe(false);

      // 2,000 cc -> 600*0.5 + 1200*1.5 + 200*4.0 = 300 + 1800 + 800 = 2,900 THB
      // year 10 -> 50% off -> 1,450 THB, needs inspection (> 7)
      const cc2000Year10 = calculateThaiCarTax({
        vehicleType: "sedan",
        engineCc: 2000,
        ageYears: 10,
      });
      expect(cc2000Year10.baseTax).toBe(2900);
      expect(cc2000Year10.discountPct).toBe(50);
      expect(cc2000Year10.netTax).toBeCloseTo(1450, 4);
      expect(cc2000Year10.needsInspection).toBe(true);
    });

    it("computes flat 100 THB motorcycle tax and ตรอ. > 5 years", () => {
      const moto6 = calculateThaiCarTax({
        vehicleType: "motorcycle",
        engineCc: 125,
        ageYears: 6,
      });
      expect(moto6.netTax).toBe(100);
      expect(moto6.needsInspection).toBe(true);
    });
  });

  describe("calculateAcBtu", () => {
    it("computes room BTU with ceiling height & occupant adjustments and picks standard Thai size", () => {
      // 4m x 5m = 20 sqm, factor 800, ceiling 2.7m, 2 occupants -> 16,000 BTU -> recommends 18,000 BTU
      const res = calculateAcBtu({
        widthM: 4,
        lengthM: 5,
        ceilingHeightM: 2.7,
        roomFactor: 800,
        occupants: 2,
      });
      expect(res.areaSqm).toBe(20);
      expect(res.calculatedBtu).toBe(16_000);
      expect(res.recommendedBtu).toBe(18_000);
    });
  });
});
