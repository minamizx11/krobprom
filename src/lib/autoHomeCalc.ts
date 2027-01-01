/**
 * Auto & Home Utilities:
 * 1. Fuel vs EV trip cost comparison
 * 2. Thai Annual Vehicle Tax (รย.1 & Motorcycle) + ตรอ. inspection check
 * 3. Air Conditioner BTU Sizing
 */

export interface FuelVsEvInput {
  distanceKm: number;
  iceKmPerLiter: number;
  fuelPricePerLiter: number;
  evKmPerKwh: number;
  evPricePerKwh: number;
  passengers: number;
}

export interface FuelVsEvResult {
  iceLiters: number;
  iceCost: number;
  iceCostPerKm: number;
  evKwh: number;
  evCost: number;
  evCostPerKm: number;
  savingsPerTrip: number; // positive = EV is cheaper
  icePerPerson: number;
  evPerPerson: number;
}

export function calculateFuelVsEv(input: FuelVsEvInput): FuelVsEvResult {
  const dist = Math.max(0, input.distanceKm || 0);
  const iceEff = Math.max(0.1, input.iceKmPerLiter || 0.1);
  const fuelPrice = Math.max(0, input.fuelPricePerLiter || 0);
  const evEff = Math.max(0.1, input.evKmPerKwh || 0.1);
  const evPrice = Math.max(0, input.evPricePerKwh || 0);
  const pax = Math.max(1, Math.round(input.passengers || 1));

  const iceLiters = dist / iceEff;
  const iceCost = iceLiters * fuelPrice;
  const iceCostPerKm = dist > 0 ? iceCost / dist : fuelPrice / iceEff;

  const evKwh = dist / evEff;
  const evCost = evKwh * evPrice;
  const evCostPerKm = dist > 0 ? evCost / dist : evPrice / evEff;

  return {
    iceLiters,
    iceCost,
    iceCostPerKm,
    evKwh,
    evCost,
    evCostPerKm,
    savingsPerTrip: iceCost - evCost,
    icePerPerson: iceCost / pax,
    evPerPerson: evCost / pax,
  };
}

// ============================================================================
// Thai Annual Vehicle Tax (DLT)
// ============================================================================

export type VehicleType = "sedan" | "motorcycle";

export interface ThaiCarTaxInput {
  vehicleType: VehicleType;
  engineCc: number; // used for sedan (รย.1)
  ageYears: number; // 1..50 (registration year count)
}

export interface ThaiCarTaxResult {
  baseTax: number;
  discountPct: number;
  netTax: number;
  needsInspection: boolean; // ตรอ. required: sedan > 7 yrs, motorcycle > 5 yrs
  estimatedCmiFee: number; // พ.ร.บ. ประมาณการ (645.21 sedan, 323.14 motorcycle)
  totalEstimated: number;
}

export function calculateThaiCarTax(input: ThaiCarTaxInput): ThaiCarTaxResult {
  const age = Math.max(1, Math.round(input.ageYears || 1));

  if (input.vehicleType === "motorcycle") {
    const baseTax = 100;
    const estimatedCmiFee = 323.14;
    return {
      baseTax,
      discountPct: 0,
      netTax: baseTax,
      needsInspection: age > 5,
      estimatedCmiFee,
      totalEstimated: baseTax + estimatedCmiFee,
    };
  }

  // Sedan (รย.1 นั่งไม่เกิน 7 คน): 1-600 cc @ 0.50, 601-1800 cc @ 1.50, 1801+ cc @ 4.00
  const cc = Math.max(0, Math.round(input.engineCc || 0));
  const tier1 = Math.min(cc, 600);
  const tier2 = Math.max(0, Math.min(cc, 1800) - 600);
  const tier3 = Math.max(0, cc - 1800);
  const baseTax = tier1 * 0.5 + tier2 * 1.5 + tier3 * 4.0;

  let discountPct = 0;
  if (age >= 10) discountPct = 50;
  else if (age === 9) discountPct = 40;
  else if (age === 8) discountPct = 30;
  else if (age === 7) discountPct = 20;
  else if (age === 6) discountPct = 10;

  const netTax = baseTax * (1 - discountPct / 100);
  const estimatedCmiFee = 645.21;

  return {
    baseTax,
    discountPct,
    netTax,
    needsInspection: age > 7,
    estimatedCmiFee,
    totalEstimated: netTax + estimatedCmiFee,
  };
}

// ============================================================================
// Air Conditioner BTU Calculator
// ============================================================================

export type AcRoomFactor = 700 | 800 | 950;

export const STANDARD_AC_BTU_SIZES = [
  9000, 12000, 15000, 18000, 24000, 30000, 36000,
] as const;

export interface AcBtuInput {
  widthM: number;
  lengthM: number;
  ceilingHeightM: number;
  roomFactor: AcRoomFactor;
  occupants: number;
}

export interface AcBtuResult {
  areaSqm: number;
  calculatedBtu: number;
  recommendedBtu: number;
}

export function calculateAcBtu(input: AcBtuInput): AcBtuResult {
  const w = Math.max(0, input.widthM || 0);
  const l = Math.max(0, input.lengthM || 0);
  const h = Math.max(1, input.ceilingHeightM || 2.7);
  const occupants = Math.max(1, Math.round(input.occupants || 1));

  const areaSqm = w * l;
  const heightMultiplier = h > 2.7 ? h / 2.7 : 1;
  const extraOccupantBtu = Math.max(0, occupants - 2) * 600;
  const calculatedBtu = Math.round(
    areaSqm * input.roomFactor * heightMultiplier + extraOccupantBtu
  );

  // Pick nearest standard Thai AC size >= calculatedBtu * 0.95 (or largest standard size)
  const recommendedBtu =
    STANDARD_AC_BTU_SIZES.find((sz) => sz >= calculatedBtu * 0.95) ??
    STANDARD_AC_BTU_SIZES[STANDARD_AC_BTU_SIZES.length - 1];

  return {
    areaSqm,
    calculatedBtu,
    recommendedBtu,
  };
}
