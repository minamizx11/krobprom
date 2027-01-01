import { describe, expect, it } from "vitest";
import {
  calculateExactAge,
  calculatePowerbankWh,
  countWorkingDays,
  raiNganWahToSqm,
  sqmToRaiNganWah,
} from "@/lib/landDateCalc";

describe("landDateCalc utility", () => {
  describe("Thai land unit conversion", () => {
    it("converts 1 Rai = 1,600 sqm and 2,100 sqm = 1 Rai 1 Ngan 25 Sq.Wah", () => {
      const oneRai = raiNganWahToSqm(1, 0, 0);
      expect(oneRai.sqm).toBe(1600);
      expect(oneRai.totalSqWah).toBe(400);

      const from2100 = sqmToRaiNganWah(2100);
      expect(from2100.rai).toBe(1);
      expect(from2100.ngan).toBe(1);
      expect(from2100.sqWah).toBe(25);
    });
  });

  describe("calculateExactAge & countWorkingDays", () => {
    it("calculates exact age in years, months, days using UTC math", () => {
      const age = calculateExactAge("1995-05-15", "2027-01-01");
      expect(age.valid).toBe(true);
      expect(age.years).toBe(31);
      expect(age.months).toBe(7);
      expect(age.days).toBe(17);
      expect(age.totalDays).toBeGreaterThan(11_000);
    });

    it("counts working days excluding weekends and optional holidays", () => {
      // 2027-01-04 (Mon) to 2027-01-10 (Sun) = 5 working days, 2 weekend days
      const week = countWorkingDays("2027-01-04", "2027-01-10");
      expect(week.valid).toBe(true);
      expect(week.totalCalendarDays).toBe(7);
      expect(week.workingDays).toBe(5);
      expect(week.weekendDays).toBe(2);

      // With 1 holiday on Wed 2027-01-06 -> 4 working days
      const withHoliday = countWorkingDays(
        "2027-01-04",
        "2027-01-10",
        new Set(["2027-01-06"])
      );
      expect(withHoliday.workingDays).toBe(4);
    });
  });

  describe("calculatePowerbankWh (IATA rules)", () => {
    it("classifies 20,000 mAh (74 Wh) allowed, 30,000 mAh (111 Wh) approval, 50,000 mAh (185 Wh) prohibited", () => {
      const pb20k = calculatePowerbankWh(20_000, 3.7);
      expect(pb20k.wh).toBe(74);
      expect(pb20k.status).toBe("allowed");

      const pb30k = calculatePowerbankWh(30_000, 3.7);
      expect(pb30k.wh).toBe(111);
      expect(pb30k.status).toBe("airline-approval");

      const pb50k = calculatePowerbankWh(50_000, 3.7);
      expect(pb50k.wh).toBe(185);
      expect(pb50k.status).toBe("prohibited");
    });
  });
});
