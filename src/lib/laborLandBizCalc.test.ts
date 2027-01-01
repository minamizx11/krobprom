import { describe, expect, it } from "vitest";
import {
  calculateLandTax,
  calculateLandTransferFee,
  calculateSeverancePay,
  calculateShopBreakeven,
  calculateSsoPension,
  compareUnitPrice,
  encodeCode128B,
  escapeHtml,
  generateSkuCode,
} from "./laborLandBizCalc";

describe("laborLandBizCalc — Wave 8 Pure Labor, SSO, Land & Business Utilities", () => {
  it("61. calculateSeverancePay: 119 days vs 120 days vs 20 years + notice pay", () => {
    const under120 = calculateSeverancePay(30000, 0, 0, false, 0, 119);
    expect(under120.severanceDays).toBe(0);
    expect(under120.severanceAmount).toBe(0);

    const exact120 = calculateSeverancePay(30000, 0, 0, false, 0, 120);
    expect(exact120.severanceDays).toBe(30);
    expect(exact120.severanceAmount).toBe(30000);

    const years20 = calculateSeverancePay(30000, 20, 0, true, 30);
    expect(years20.severanceDays).toBe(400);
    expect(years20.severanceAmount).toBe(400000);
    expect(years20.noticePayAmount).toBe(30000);
    expect(years20.totalReceivable).toBe(430000);
  });

  it("62. calculateSsoPension: 179 months (gratuity) vs 180 vs 240 months (pension)", () => {
    const m179 = calculateSsoPension(179, 25000);
    expect(m179.benefitType).toBe("gratuity");
    expect(m179.cappedSalary).toBe(15000);
    expect(m179.estimatedLumpSum).toBe(15000 * 0.06 * 179);

    const m180 = calculateSsoPension(180, 20000);
    expect(m180.benefitType).toBe("pension");
    expect(m180.pensionRatePct).toBe(20);
    expect(m180.monthlyPension).toBe(3000);

    const m240 = calculateSsoPension(240, 15000);
    expect(m240.benefitType).toBe("pension");
    expect(m240.extraYearsBeyond15).toBe(5);
    expect(m240.pensionRatePct).toBe(27.5);
    expect(m240.monthlyPension).toBe(4125);
  });

  it("63. calculateLandTax: primary home < 50M = 0 THB, second home & commercial tiers", () => {
    const primary = calculateLandTax(10_000_000, "residence-primary", true);
    expect(primary.annualTax).toBe(0);

    const primaryOver = calculateLandTax(60_000_000, "residence-primary", true);
    expect(primaryOver.taxableBase).toBe(10_000_000);
    expect(primaryOver.annualTax).toBe(3000); // 10M * 0.03%

    const secondHome = calculateLandTax(5_000_000, "residence-other", false);
    expect(secondHome.annualTax).toBe(1000); // 5M * 0.02%

    const commercial = calculateLandTax(10_000_000, "commercial", false);
    expect(commercial.annualTax).toBe(30000); // 10M * 0.3%
  });

  it("64. calculateLandTransferFee: >= 5 years (stamp duty 0.5%) vs < 5 years (SBT 3.3%)", () => {
    const over5 = calculateLandTransferFee(3_000_000, 3_500_000, "individual", 5, false, 2_000_000);
    expect(over5.taxBase).toBe(3_500_000);
    expect(over5.usesSpecificBusinessTax).toBe(false);
    expect(over5.transferFee).toBe(70_000);
    expect(over5.stampDuty).toBe(17_500);
    expect(over5.mortgageFee).toBe(20_000);

    const under5 = calculateLandTransferFee(3_000_000, 3_500_000, "individual", 2, false, 0);
    expect(under5.usesSpecificBusinessTax).toBe(true);
    expect(under5.specificBusinessTax).toBe(115_500);
    expect(under5.stampDuty).toBe(0);
  });

  it("65. compareUnitPrice: ranks cheapest unit price and computes % saving", () => {
    const ranked = compareUnitPrice([
      { name: "Pack S", price: 50, quantity: 250, unitLabel: "g" }, // 0.20/g
      { name: "Pack L", price: 120, quantity: 800, unitLabel: "g" }, // 0.15/g
    ]);
    expect(ranked[0].name).toBe("Pack L");
    expect(ranked[0].isBest).toBe(true);
    expect(ranked[0].savingPctVsWorst).toBe(25);
  });

  it("66. calculateShopBreakeven: normal breakeven & invalid when variableCost >= price", () => {
    const bad = calculateShopBreakeven(30000, 50, 50);
    expect(bad.canBreakEven).toBe(false);

    const ok = calculateShopBreakeven(30000, 65, 25);
    expect(ok.canBreakEven).toBe(true);
    expect(ok.contributionMargin).toBe(40);
    expect(ok.breakevenUnitsMonthly).toBe(750);
    expect(ok.breakevenUnitsDaily).toBe(25);
  });

  it("67. encodeCode128B: encodes valid ASCII & rejects non-ASCII", () => {
    const bits = encodeCode128B("KROBPROM-001");
    expect(bits).not.toBeNull();
    expect(bits!.startsWith("11010010000")).toBe(true); // Start B
    expect(bits!.endsWith("1100011101011")).toBe(true); // Stop
    expect(encodeCode128B("ภาษาไทย")).toBeNull();
  });

  it("68. escapeHtml: escapes XSS characters safely", () => {
    expect(escapeHtml(`<script>alert("x&'y")</script>`)).toBe(
      "&lt;script&gt;alert(&quot;x&amp;&#39;y&quot;)&lt;/script&gt;"
    );
  });

  it("70. generateSkuCode: uppercase clean format with padded running number", () => {
    expect(generateSkuCode("ts ", "cotton!", "blk", "xl", 7)).toBe(
      "TS-COTTON-BLK-XL-007"
    );
    expect(generateSkuCode("bag", "", "red", "m", 1234, "_")).toBe(
      "BAG_RED_M_1234"
    );
  });
});
