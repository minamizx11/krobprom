import { describe, expect, it } from "vitest";
import {
  calculateEcommerceMargin,
  calculateWht,
} from "@/lib/businessCalc";

describe("businessCalc utility", () => {
  describe("calculateWht", () => {
    it("calculates forward WHT 3% without VAT", () => {
      const res = calculateWht({
        mode: "forward",
        amount: 10_000,
        whtRatePct: 3,
        includeVat: false,
      });
      expect(res.baseAmount).toBe(10_000);
      expect(res.vatAmount).toBe(0);
      expect(res.whtAmount).toBe(300);
      expect(res.netReceivable).toBe(9_700);
    });

    it("calculates forward WHT 3% on pre-VAT base when VAT 7% is enabled", () => {
      const res = calculateWht({
        mode: "forward",
        amount: 10_000,
        whtRatePct: 3,
        includeVat: true,
      });
      expect(res.vatAmount).toBeCloseTo(700, 6);
      expect(res.subtotalWithVat).toBeCloseTo(10_700, 6);
      expect(res.whtAmount).toBeCloseTo(300, 6);
      expect(res.netReceivable).toBeCloseTo(10_400, 6);
    });

    it("reverses (gross-up) exact target net both with and without VAT", () => {
      const noVat = calculateWht({
        mode: "reverse",
        amount: 10_000,
        whtRatePct: 3,
        includeVat: false,
      });
      expect(noVat.invalidDenominator).toBe(false);
      expect(noVat.netReceivable).toBeCloseTo(10_000, 6);
      expect(noVat.baseAmount).toBeCloseTo(10_000 / 0.97, 6);

      const withVat = calculateWht({
        mode: "reverse",
        amount: 10_400,
        whtRatePct: 3,
        includeVat: true,
      });
      expect(withVat.invalidDenominator).toBe(false);
      expect(withVat.baseAmount).toBeCloseTo(10_000, 6);
      expect(withVat.netReceivable).toBeCloseTo(10_400, 6);
    });
  });

  describe("calculateEcommerceMargin", () => {
    it("computes profit, margin, ROI, and exact break-even price", () => {
      const res = calculateEcommerceMargin({
        sellingPrice: 500,
        productCost: 200,
        packagingCost: 20,
        sellerShippingCost: 30,
        adCostPerOrder: 50,
        platformFeePct: 10, // 50
        affiliatePct: 10, // 50
      });

      // fixed = 300, fees = 100 -> totalCost = 400 -> profit = 100
      // breakEven = 300 / (1 - 0.20) = 375
      expect(res.fixedCosts).toBe(300);
      expect(res.platformFeeBaht).toBeCloseTo(50, 6);
      expect(res.affiliateFeeBaht).toBeCloseTo(50, 6);
      expect(res.totalCost).toBeCloseTo(400, 6);
      expect(res.netProfit).toBeCloseTo(100, 6);
      expect(res.marginPct).toBeCloseTo(20, 6);
      expect(res.roiPct).toBeCloseTo(25, 6);
      expect(res.breakEvenPrice).toBeCloseTo(375, 6);
    });

    it("returns breakEvenPrice = null when total percentage fees >= 100%", () => {
      const res = calculateEcommerceMargin({
        sellingPrice: 500,
        productCost: 100,
        packagingCost: 0,
        sellerShippingCost: 0,
        adCostPerOrder: 0,
        platformFeePct: 60,
        affiliatePct: 40,
      });
      expect(res.breakEvenPrice).toBeNull();
    });
  });
});
