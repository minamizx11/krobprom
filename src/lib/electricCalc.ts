/**
 * สูตรคำนวณค่าไฟฟ้าบ้านอยู่อาศัย (กฟน./กฟภ. ประเภท 1.1.2 ใช้ไฟเกิน 150 หน่วย/เดือน)
 * และเปรียบเทียบกับมิเตอร์ TOU (แรงดันต่ำกว่า 22 kV)
 */

export const DEFAULT_NORMAL_FLAT_RATE = 4.2218;
export const DEFAULT_TOU_ON_PEAK = 5.7982;
export const DEFAULT_TOU_OFF_PEAK = 2.6369;
export const DEFAULT_FT = 0.3972;
export const DEFAULT_SERVICE_FEE = 24.62;
export const VAT_RATE = 0.07;

export interface ProgressiveTierConfig {
  id: string;
  label: string;
  limit: number; // max units in this tier (Infinity for top tier)
  rate: number;
}

export const PROGRESSIVE_TIERS: ProgressiveTierConfig[] = [
  { id: "tier-1", label: "ขั้นที่ 1 (หน่วยที่ 1–150)", limit: 150, rate: 3.2484 },
  { id: "tier-2", label: "ขั้นที่ 2 (หน่วยที่ 151–400)", limit: 250, rate: 4.2218 },
  { id: "tier-3", label: "ขั้นที่ 3 (หน่วยที่ 401 ขึ้นไป)", limit: Infinity, rate: 4.4217 },
];

export interface TierBreakdownItem {
  id: string;
  label: string;
  units: number;
  rate: number;
  cost: number;
}

export function calculateProgressiveNormalEnergy(totalUnits: number): {
  totalEnergy: number;
  tiers: TierBreakdownItem[];
} {
  let remaining = Math.max(0, totalUnits);
  const tiers: TierBreakdownItem[] = [];
  let totalEnergy = 0;

  for (const tier of PROGRESSIVE_TIERS) {
    const usedInTier = Math.min(remaining, tier.limit);
    const cost = usedInTier * tier.rate;
    tiers.push({
      id: tier.id,
      label: tier.label,
      units: usedInTier,
      rate: tier.rate,
      cost,
    });
    totalEnergy += cost;
    remaining = Math.max(0, remaining - usedInTier);
  }

  return { totalEnergy, tiers };
}

export type NormalRateMode = "progressive" | "flat";

export interface ElectricCalcInput {
  monthlyUnits: number;
  offPeakRatio: number; // 0..100
  normalMode: NormalRateMode;
  normalFlatRate: number;
  touOnPeakRate: number;
  touOffPeakRate: number;
  ftRate: number; // supports both positive and negative Ft
  serviceFee: number;
}

export interface ElectricCalcResult {
  onPeakUnits: number;
  offPeakUnits: number;
  normalEnergy: number;
  normalFt: number;
  normalVat: number;
  normalTotal: number;
  normalTiers: TierBreakdownItem[];
  touEnergy: number;
  touFt: number;
  touVat: number;
  touTotal: number;
  feeNum: number;
  diffMonthly: number;
  diffYearly: number;
  normalBarPct: number;
  touBarPct: number;
}

export function calculateElectricComparison(
  input: ElectricCalcInput
): ElectricCalcResult {
  const units = Math.max(0, input.monthlyUnits);
  const offRatio = Math.max(0, Math.min(100, input.offPeakRatio)) / 100;
  const onRatio = 1 - offRatio;

  const flatRateNum = Math.max(0, input.normalFlatRate);
  const onPeakNum = Math.max(0, input.touOnPeakRate);
  const offPeakNum = Math.max(0, input.touOffPeakRate);
  const ftNum = Number.isFinite(input.ftRate) ? input.ftRate : 0;
  const feeNum = Math.max(0, input.serviceFee);

  // Normal meter (Progressive MEA/PEA 1.1.2 OR user flat average)
  const progressive = calculateProgressiveNormalEnergy(units);
  const normalEnergy =
    input.normalMode === "progressive"
      ? progressive.totalEnergy
      : units * flatRateNum;
  const normalFt = units * ftNum;
  const normalSubtotal = Math.max(0, normalEnergy + normalFt + feeNum);
  const normalVat = normalSubtotal * VAT_RATE;
  const normalTotal = normalSubtotal + normalVat;

  // TOU meter
  const onPeakUnits = units * onRatio;
  const offPeakUnits = units * offRatio;
  const touEnergy = onPeakUnits * onPeakNum + offPeakUnits * offPeakNum;
  const touFt = units * ftNum;
  const touSubtotal = Math.max(0, touEnergy + touFt + feeNum);
  const touVat = touSubtotal * VAT_RATE;
  const touTotal = touSubtotal + touVat;

  const diffMonthly = normalTotal - touTotal;
  const diffYearly = diffMonthly * 12;
  const maxTotal = Math.max(normalTotal, touTotal, 1);

  return {
    onPeakUnits,
    offPeakUnits,
    normalEnergy,
    normalFt,
    normalVat,
    normalTotal,
    normalTiers: progressive.tiers,
    touEnergy,
    touFt,
    touVat,
    touTotal,
    feeNum,
    diffMonthly,
    diffYearly,
    normalBarPct: Math.round((normalTotal / maxTotal) * 100),
    touBarPct: Math.round((touTotal / maxTotal) * 100),
  };
}
