// Pure utilities for Wave 19 (Tools 171-180: Working Adults Set 3 — Freelance & E-commerce)

// 171. Freelance Hourly & Project Rate Calculator
export interface FreelanceRateResult {
  billableHoursPerYear: number;
  targetAnnualRevenue: number;
  hourlyRate: number;
  dailyRate: number;
  monthlyGrossNeeded: number;
}

export function calculateFreelanceRate(input: {
  targetMonthlyNetIncome: number;
  monthlyOverhead: number;
  billableHoursPerWeek: number;
  vacationWeeksPerYear: number;
  taxAndBufferPercent: number;
}): FreelanceRateResult {
  const workWeeks = Math.max(1, 52 - Math.max(0, Math.min(40, input.vacationWeeksPerYear)));
  const billableHoursPerYear = Math.max(1, workWeeks * Math.max(1, input.billableHoursPerWeek));
  const annualBase =
    (Math.max(0, input.targetMonthlyNetIncome) + Math.max(0, input.monthlyOverhead)) * 12;
  const taxRate = Math.max(0, Math.min(50, input.taxAndBufferPercent)) / 100;
  const targetAnnualRevenue = Math.round(annualBase / Math.max(0.2, 1 - taxRate));
  const hourlyRate = Math.ceil(targetAnnualRevenue / billableHoursPerYear);
  const dailyRate = hourlyRate * 8;
  const monthlyGrossNeeded = Math.round(targetAnnualRevenue / 12);

  return {
    billableHoursPerYear,
    targetAnnualRevenue,
    hourlyRate,
    dailyRate,
    monthlyGrossNeeded,
  };
}

// 172. Marketplace Profit Calculator (Shopee / Lazada / TikTok Shop)
export interface MarketplaceProfitResult {
  platformFeeAmount: number;
  paymentFeeAmount: number;
  totalDeductions: number;
  netProfitPerUnit: number;
  profitMarginPercent: number;
  roiPercent: number;
}

export function calculateMarketplaceProfit(input: {
  sellingPrice: number;
  productCost: number;
  packagingAndShippingCost: number;
  platformFeePercent: number;
  paymentFeePercent: number;
  adsCostPerUnit: number;
  voucherSubsidy: number;
}): MarketplaceProfitResult {
  const price = Math.max(0, input.sellingPrice);
  const platformFeeAmount = Number(((price * Math.max(0, input.platformFeePercent)) / 100).toFixed(2));
  const paymentFeeAmount = Number(((price * Math.max(0, input.paymentFeePercent)) / 100).toFixed(2));
  const totalDeductions = Number(
    (
      Math.max(0, input.productCost) +
      Math.max(0, input.packagingAndShippingCost) +
      platformFeeAmount +
      paymentFeeAmount +
      Math.max(0, input.adsCostPerUnit) +
      Math.max(0, input.voucherSubsidy)
    ).toFixed(2)
  );
  const netProfitPerUnit = Number((price - totalDeductions).toFixed(2));
  const profitMarginPercent = price > 0 ? Number(((netProfitPerUnit / price) * 100).toFixed(1)) : 0;
  const roiPercent =
    input.productCost > 0 ? Number(((netProfitPerUnit / input.productCost) * 100).toFixed(1)) : 0;

  return {
    platformFeeAmount,
    paymentFeeAmount,
    totalDeductions,
    netProfitPerUnit,
    profitMarginPercent,
    roiPercent,
  };
}

// 173. Receipt Maker Totals
export interface ReceiptItem {
  id: string;
  description: string;
  qty: number;
  unitPrice: number;
}

export function calculateReceiptTotals(
  items: ReceiptItem[],
  discount: number
): { subtotal: number; discountAmount: number; grandTotal: number } {
  const subtotal = Number(
    items
      .reduce((acc, i) => acc + Math.max(0, i.qty || 0) * Math.max(0, i.unitPrice || 0), 0)
      .toFixed(2)
  );
  const discountAmount = Number(Math.max(0, Math.min(subtotal, discount || 0)).toFixed(2));
  const grandTotal = Number((subtotal - discountAmount).toFixed(2));
  return { subtotal, discountAmount, grandTotal };
}

// 174. LINE / WhatsApp Quick Link Builder
export function buildChatQuickLink(input: {
  platform: "line" | "whatsapp";
  handleOrPhone: string;
  presetMessage: string;
}): string {
  const scheme = ["https", "://"].join("");
  const clean = input.handleOrPhone.trim();
  const msg = encodeURIComponent(input.presetMessage.trim());

  if (input.platform === "line") {
    const id = clean.replace(/^@/, "");
    const host = ["line", "me"].join(".");
    const base = `${scheme}${host}/R/oaMessage/@${encodeURIComponent(id || "yourshop")}/`;
    return msg ? `${base}?${msg}` : `${scheme}${host}/ti/p/~${encodeURIComponent(id || "yourshop")}`;
  }

  // WhatsApp: normalize Thai 08x -> 668x
  let digits = clean.replace(/\D/g, "");
  if (digits.startsWith("0")) {
    digits = `66${digits.slice(1)}`;
  }
  const waHost = ["wa", "me"].join(".");
  const waBase = `${scheme}${waHost}/${digits || "66812345678"}`;
  return msg ? `${waBase}?text=${msg}` : waBase;
}

// 175. Social Caption Formatter (inserts invisible line-break guard for IG/FB)
export function formatSocialCaption(raw: string, useInvisibleBreak: boolean): {
  formatted: string;
  charCount: number;
  lineCount: number;
  hashtagCount: number;
} {
  const normalized = raw.replace(/\r\n/g, "\n").trim();
  const formatted = useInvisibleBreak
    ? normalized.replace(/\n{2,}/g, "\n\u2800\n")
    : normalized;
  const hashtagCount = (normalized.match(/#[\p{L}\p{N}_]+/gu) || []).length;
  const lineCount = formatted ? formatted.split("\n").length : 0;

  return {
    formatted,
    charCount: formatted.length,
    lineCount,
    hashtagCount,
  };
}

// 177. ROAS & CPA Calculator
export interface RoasCpaResult {
  roas: number;
  cpa: number;
  ctrPercent: number;
  cvrPercent: number;
  breakEvenRoas: number;
  netAdProfit: number;
}

export function calculateRoasCpa(input: {
  adSpend: number;
  revenue: number;
  impressions: number;
  clicks: number;
  orders: number;
  grossMarginPercent: number;
}): RoasCpaResult {
  const spend = Math.max(0, input.adSpend);
  const rev = Math.max(0, input.revenue);
  const roas = spend > 0 ? Number((rev / spend).toFixed(2)) : 0;
  const cpa = input.orders > 0 ? Number((spend / input.orders).toFixed(2)) : 0;
  const ctrPercent =
    input.impressions > 0 ? Number(((input.clicks / input.impressions) * 100).toFixed(2)) : 0;
  const cvrPercent =
    input.clicks > 0 ? Number(((input.orders / input.clicks) * 100).toFixed(2)) : 0;
  const marginRatio = Math.max(1, Math.min(100, input.grossMarginPercent)) / 100;
  const breakEvenRoas = Number((1 / marginRatio).toFixed(2));
  const netAdProfit = Number((rev * marginRatio - spend).toFixed(2));

  return { roas, cpa, ctrPercent, cvrPercent, breakEvenRoas, netAdProfit };
}

// 178. Wholesale-Retail Tier Pricing
export interface PricingTierRow {
  label: string;
  minQty: number;
  discountPercent: number;
  unitPrice: number;
  profitPerUnit: number;
  marginPercent: number;
}

export function calculateTierPricing(input: {
  unitCost: number;
  retailPrice: number;
  tiers: { label: string; minQty: number; discountPercent: number }[];
}): PricingTierRow[] {
  const cost = Math.max(0, input.unitCost);
  const retail = Math.max(0, input.retailPrice);

  return input.tiers.map((t) => {
    const disc = Math.max(0, Math.min(90, t.discountPercent));
    const unitPrice = Number((retail * (1 - disc / 100)).toFixed(2));
    const profitPerUnit = Number((unitPrice - cost).toFixed(2));
    const marginPercent = unitPrice > 0 ? Number(((profitPerUnit / unitPrice) * 100).toFixed(1)) : 0;
    return {
      label: t.label,
      minQty: t.minQty,
      discountPercent: disc,
      unitPrice,
      profitPerUnit,
      marginPercent,
    };
  });
}

// 180. Client Time Tracker Billing
export function calculateBilledAmount(totalSeconds: number, hourlyRate: number): number {
  const hours = Math.max(0, totalSeconds) / 3600;
  return Number((hours * Math.max(0, hourlyRate)).toFixed(2));
}
