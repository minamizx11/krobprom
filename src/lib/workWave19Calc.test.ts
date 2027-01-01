import { describe, expect, it } from "vitest";
import {
  buildChatQuickLink,
  calculateBilledAmount,
  calculateFreelanceRate,
  calculateMarketplaceProfit,
  calculateReceiptTotals,
  calculateRoasCpa,
  calculateTierPricing,
  formatSocialCaption,
} from "./workWave19Calc";

describe("workWave19Calc (Wave 19 Freelance & E-commerce)", () => {
  it("calculates freelance hourly and daily rate with overhead and tax buffer", () => {
    const res = calculateFreelanceRate({
      targetMonthlyNetIncome: 50000,
      monthlyOverhead: 10000,
      billableHoursPerWeek: 25,
      vacationWeeksPerYear: 4,
      taxAndBufferPercent: 20,
    });
    expect(res.billableHoursPerYear).toBe(1200);
    expect(res.targetAnnualRevenue).toBe(900000);
    expect(res.hourlyRate).toBe(750);
    expect(res.dailyRate).toBe(6000);
  });

  it("calculates Shopee/Lazada/TikTok net profit per unit", () => {
    const res = calculateMarketplaceProfit({
      sellingPrice: 500,
      productCost: 200,
      packagingAndShippingCost: 25,
      platformFeePercent: 8,
      paymentFeePercent: 3,
      adsCostPerUnit: 50,
      voucherSubsidy: 20,
    });
    expect(res.platformFeeAmount).toBe(40);
    expect(res.paymentFeeAmount).toBe(15);
    expect(res.netProfitPerUnit).toBe(150);
    expect(res.profitMarginPercent).toBe(30);
  });

  it("calculates receipt totals with discount", () => {
    const res = calculateReceiptTotals(
      [
        { id: "1", description: "ออกแบบโลโก้", qty: 1, unitPrice: 4500 },
        { id: "2", description: "ไฟล์ต้นฉบับ AI", qty: 2, unitPrice: 500 },
      ],
      500
    );
    expect(res.subtotal).toBe(5500);
    expect(res.grandTotal).toBe(5000);
  });

  it("builds WhatsApp quick link normalizing Thai 08x to 668x", () => {
    const url = buildChatQuickLink({
      platform: "whatsapp",
      handleOrPhone: "081-234-5678",
      presetMessage: "สนใจสินค้า",
    });
    expect(url).toContain("66812345678");
    expect(url).toContain("text=");
  });

  it("formats social captions with invisible line breaks and counts hashtags", () => {
    const res = formatSocialCaption("โปรแรงวันนี้!\n\nลด 50% #โปรโมชั่น #ของดีบอกต่อ", true);
    expect(res.formatted).toContain("\u2800");
    expect(res.hashtagCount).toBe(2);
  });

  it("calculates ROAS, CPA, break-even ROAS and tier pricing", () => {
    const roas = calculateRoasCpa({
      adSpend: 5000,
      revenue: 20000,
      impressions: 100000,
      clicks: 2000,
      orders: 50,
      grossMarginPercent: 40,
    });
    expect(roas.roas).toBe(4);
    expect(roas.cpa).toBe(100);
    expect(roas.breakEvenRoas).toBe(2.5);
    expect(roas.netAdProfit).toBe(3000);

    const tiers = calculateTierPricing({
      unitCost: 100,
      retailPrice: 250,
      tiers: [{ label: "ส่ง 10 ชิ้น", minQty: 10, discountPercent: 20 }],
    });
    expect(tiers[0].unitPrice).toBe(200);
    expect(tiers[0].profitPerUnit).toBe(100);
    expect(calculateBilledAmount(5400, 600)).toBe(900);
  });
});
