import { describe, expect, it } from "vitest";
import {
  calculateHealthMetrics,
  convertCookingUnit,
  pickRandomItems,
  scaleRecipe,
  splitIntoTeams,
} from "@/lib/dailyLifeCalc";

describe("dailyLifeCalc utility", () => {
  describe("calculateHealthMetrics (WHO Asia-Pacific BMI & Mifflin-St Jeor)", () => {
    it("classifies Asia-Pacific BMI thresholds and computes male/female BMR & TDEE", () => {
      // 65 kg, 170 cm -> BMI = 22.5 -> ปกติ (18.5 - 22.9)
      const maleNormal = calculateHealthMetrics({
        sex: "male",
        age: 30,
        heightCm: 170,
        weightKg: 65,
        activityMultiplier: 1.55,
      });
      expect(maleNormal.bmi).toBe(22.5);
      expect(maleNormal.bmiCategory).toBe("สมส่วน (ปกติ)");
      // BMR = 650 + 1062.5 - 150 + 5 = 1567.5 -> 1568
      expect(maleNormal.bmr).toBe(1568);
      expect(maleNormal.tdee).toBe(Math.round(1568 * 1.55));
      expect(maleNormal.waterMlPerDay).toBe(65 * 33);

      // 68 kg, 165 cm -> BMI = 25.0 -> อ้วนระดับ 1 (Asia-Pacific >= 25.0)
      const femaleObese1 = calculateHealthMetrics({
        sex: "female",
        age: 28,
        heightCm: 165,
        weightKg: 68,
        activityMultiplier: 1.2,
      });
      expect(femaleObese1.bmi).toBe(25.0);
      expect(femaleObese1.bmiCategory).toBe("อ้วนระดับ 1");
      // BMR = 680 + 1031.25 - 140 - 161 = 1410.25 -> 1410
      expect(femaleObese1.bmr).toBe(1410);
    });
  });

  describe("cooking unit conversions & recipe scaler", () => {
    it("converts 1 cup = 240 ml, 180 C = 356 F, and scales recipes", () => {
      expect(convertCookingUnit(1, "cup", "ml")).toBeCloseTo(240, 4);
      expect(convertCookingUnit(1, "tbsp", "tsp")).toBeCloseTo(3, 4);
      expect(convertCookingUnit(180, "C", "F")).toBeCloseTo(356, 4);
      expect(convertCookingUnit(356, "F", "C")).toBeCloseTo(180, 4);
      expect(scaleRecipe(200, 2, 5)).toBeCloseTo(500, 4);
    });
  });

  describe("pickRandomItems & splitIntoTeams", () => {
    it("picks unique winners and splits items into balanced teams without loss", () => {
      const names = ["A", "B", "C", "D", "E", "F", "G"];
      const picked = pickRandomItems(names, 3);
      expect(picked.length).toBe(3);
      expect(new Set(picked).size).toBe(3);
      picked.forEach((p) => expect(names).toContain(p));

      const teams = splitIntoTeams(names, 3);
      expect(teams.length).toBe(3);
      const flattened = teams.flat();
      expect(flattened.length).toBe(names.length);
      expect(new Set(flattened).size).toBe(names.length);
      // Balanced: 7 / 3 -> sizes [3, 2, 2]
      expect(teams[0].length).toBe(3);
      expect(teams[1].length).toBe(2);
      expect(teams[2].length).toBe(2);
    });
  });
});
