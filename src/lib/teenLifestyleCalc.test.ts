import { describe, expect, it } from "vitest";
import {
  calculateLoveDays,
  calculateLuckyNumberSum,
  calculatePeriodCycle,
  calculateSleepCycles,
  calculateTypingStats,
  computeIgGridSlices,
  convertWorldTime,
  transformFancyText,
} from "./teenLifestyleCalc";

describe("teenLifestyleCalc — Wave 10 Pure Teen, Social & Lifestyle Utilities", () => {
  it("81. calculateLoveDays: exact days, milestone & future date guard", () => {
    const res = calculateLoveDays("2026-01-01", "2026-04-01");
    expect(res.valid).toBe(true);
    expect(res.isFuture).toBe(false);
    expect(res.totalDays).toBe(90);
    expect(res.months).toBe(3);
    expect(res.nextMilestoneLabel).toContain("100");
    expect(res.daysUntilMilestone).toBe(10);

    const future = calculateLoveDays("2027-05-01", "2027-01-01");
    expect(future.isFuture).toBe(true);
    expect(future.totalDays).toBe(0);
  });

  it("82. transformFancyText: transforms ASCII while preserving Thai & emojis", () => {
    const bold = transformFancyText("Hi ไทย 💖", "bold");
    expect(bold).toContain("ไทย");
    expect(bold).toContain("💖");
    expect(bold).not.toContain("Hi");

    const vapor = transformFancyText("AB", "vaporwave");
    expect(vapor).toBe("ＡＢ");
  });

  it("83. calculateSleepCycles: wake-at crosses midnight correctly", () => {
    // Wake at 06:00, 6 cycles = 9h + 15m fall asleep -> 20:45 previous night
    const res = calculateSleepCycles("wake-at", "06:00", 15);
    expect(res).toHaveLength(3);
    expect(res[0].cycles).toBe(6);
    expect(res[0].timeHHMM).toBe("20:45");
    expect(res[0].recommended).toBe(true);
    expect(res[1].timeHHMM).toBe("22:15");
    expect(res[2].timeHHMM).toBe("23:45");
  });

  it("84. calculatePeriodCycle: predicts 3 next cycles & ovulation window", () => {
    const preds = calculatePeriodCycle("2027-01-01", 28, 5);
    expect(preds).toHaveLength(3);
    expect(preds[0].periodStartIso).toBe("2027-01-29");
    expect(preds[0].periodEndIso).toBe("2027-02-02");
    expect(preds[0].ovulationIso).toBe("2027-01-15");
  });

  it("85. calculateTypingStats: WPM/CPM/accuracy & 0-second guard", () => {
    const zero = calculateTypingStats("hello world", "hello", 0);
    expect(zero.wpm).toBe(0);
    expect(zero.accuracyPct).toBe(100);

    // 50 correct chars in 30 seconds -> 10 words in 0.5 min = 20 WPM
    const target = "a".repeat(50);
    const stats = calculateTypingStats(target, target, 30);
    expect(stats.wpm).toBe(20);
    expect(stats.cpm).toBe(100);
    expect(stats.accuracyPct).toBe(100);
  });

  it("86. calculateLuckyNumberSum: extracts digits from Thai license plate", () => {
    const res = calculateLuckyNumberSum("1กก 2345");
    expect(res.digitsOnly).toBe("12345");
    expect(res.totalSum).toBe(15);
    expect(res.digitalRoot).toBe(6);
    expect(res.pairs).toEqual(["12", "23", "34", "45"]);
  });

  it("87. computeIgGridSlices: 3x3 grid centers square slices with bottom-right = post #1", () => {
    const slices = computeIgGridSlices(900, 900, 3, 3);
    expect(slices).toHaveLength(9);
    // Top-left (row 0, col 0) is posted LAST (#9)
    expect(slices[0].postOrder).toBe(9);
    expect(slices[0].size).toBe(300);
    // Bottom-right (row 2, col 2) is posted FIRST (#1)
    expect(slices[8].postOrder).toBe(1);
    expect(slices[8].x).toBe(600);
    expect(slices[8].y).toBe(600);
  });

  it("90. convertWorldTime: Thai UTC+7 to KST (+9) & EST (-5) crossing midnight", () => {
    // 23:00 Thai -> 01:00 next day in Korea (UTC+9)
    const kst = convertWorldTime("2027-01-10", "23:00", 9);
    expect(kst.valid).toBe(true);
    expect(kst.targetTimeHHMM).toBe("01:00");
    expect(kst.targetDateIso).toBe("2027-01-11");
    expect(kst.dayShiftLabel).toBe("วันถัดไป");

    // 08:00 Thai -> 20:00 previous day in US EST (UTC-5)
    const est = convertWorldTime("2027-01-10", "08:00", -5);
    expect(est.targetTimeHHMM).toBe("20:00");
    expect(est.targetDateIso).toBe("2027-01-09");
    expect(est.dayShiftLabel).toBe("วันก่อนหน้า");
  });
});
