/**
 * Thai Freelance Withholding Tax (WHT) & E-Commerce Margin Calculators
 */

export type WhtMode = "forward" | "reverse";

export interface WhtInput {
  mode: WhtMode;
  amount: number; // baseAmount when forward, targetNet when reverse
  whtRatePct: number; // e.g. 1, 2, 3, 5
  includeVat: boolean; // VAT 7%
}

export interface WhtResult {
  baseAmount: number;
  vatAmount: number;
  subtotalWithVat: number;
  whtAmount: number; // Always calculated on baseAmount before VAT per Thai Revenue Code
  netReceivable: number; // baseAmount + vatAmount - whtAmount
  invalidDenominator: boolean;
}

export function calculateWht(input: WhtInput): WhtResult {
  const amt = Math.max(0, input.amount || 0);
  const whtRate = Math.max(0, Math.min(99, input.whtRatePct || 0)) / 100;
  const vatRate = input.includeVat ? 0.07 : 0;

  if (input.mode === "forward") {
    const baseAmount = amt;
    const vatAmount = baseAmount * vatRate;
    const subtotalWithVat = baseAmount + vatAmount;
    const whtAmount = baseAmount * whtRate;
    const netReceivable = baseAmount + vatAmount - whtAmount;

    return {
      baseAmount,
      vatAmount,
      subtotalWithVat,
      whtAmount,
      netReceivable,
      invalidDenominator: false,
    };
  }

  // Reverse (Gross-up): targetNet = base * (1 + vatRate - whtRate)
  const denominator = 1 + vatRate - whtRate;
  if (denominator <= 0) {
    return {
      baseAmount: 0,
      vatAmount: 0,
      subtotalWithVat: 0,
      whtAmount: 0,
      netReceivable: 0,
      invalidDenominator: true,
    };
  }

  const baseAmount = amt / denominator;
  const vatAmount = baseAmount * vatRate;
  const subtotalWithVat = baseAmount + vatAmount;
  const whtAmount = baseAmount * whtRate;
  const netReceivable = baseAmount + vatAmount - whtAmount;

  return {
    baseAmount,
    vatAmount,
    subtotalWithVat,
    whtAmount,
    netReceivable,
    invalidDenominator: false,
  };
}

// ============================================================================
// E-Commerce Profit Margin & Break-Even Calculator
// ============================================================================

export interface EcommerceMarginInput {
  sellingPrice: number;
  productCost: number;
  packagingCost: number;
  sellerShippingCost: number;
  adCostPerOrder: number;
  platformFeePct: number; // Combined commission + transaction + free-shipping program %
  affiliatePct: number; // Affiliate commission %
}

export interface EcommerceMarginResult {
  sellingPrice: number;
  fixedCosts: number;
  platformFeeBaht: number;
  affiliateFeeBaht: number;
  totalCost: number;
  netProfit: number;
  marginPct: number; // netProfit / sellingPrice * 100
  roiPct: number; // netProfit / totalCost * 100
  breakEvenPrice: number | null; // null if totalPctRate >= 100%
}

export function calculateEcommerceMargin(
  input: EcommerceMarginInput
): EcommerceMarginResult {
  const sellingPrice = Math.max(0, input.sellingPrice || 0);
  const productCost = Math.max(0, input.productCost || 0);
  const packagingCost = Math.max(0, input.packagingCost || 0);
  const sellerShippingCost = Math.max(0, input.sellerShippingCost || 0);
  const adCostPerOrder = Math.max(0, input.adCostPerOrder || 0);

  const platformRate = Math.max(0, input.platformFeePct || 0) / 100;
  const affiliateRate = Math.max(0, input.affiliatePct || 0) / 100;
  const totalPctRate = platformRate + affiliateRate;

  const fixedCosts =
    productCost + packagingCost + sellerShippingCost + adCostPerOrder;
  const platformFeeBaht = sellingPrice * platformRate;
  const affiliateFeeBaht = sellingPrice * affiliateRate;
  const totalCost = fixedCosts + platformFeeBaht + affiliateFeeBaht;
  const netProfit = sellingPrice - totalCost;

  const marginPct = sellingPrice > 0 ? (netProfit / sellingPrice) * 100 : 0;
  const roiPct = totalCost > 0 ? (netProfit / totalCost) * 100 : 0;

  const breakEvenPrice =
    totalPctRate >= 1 ? null : fixedCosts / (1 - totalPctRate);

  return {
    sellingPrice,
    fixedCosts,
    platformFeeBaht,
    affiliateFeeBaht,
    totalCost,
    netProfit,
    marginPct,
    roiPct,
    breakEvenPrice,
  };
}
