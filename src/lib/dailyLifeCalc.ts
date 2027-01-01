/**
 * Daily Life Utilities:
 * 1. Health Metrics (WHO Asia-Pacific BMI, Mifflin-St Jeor BMR/TDEE, Daily Water)
 * 2. Cooking Unit Converter (Volume, Weight, Oven Temp C <-> F) & Recipe Scaler
 * 3. Cryptographic Random Picker & Balanced Team Splitter
 */

export type BiologicalSex = "male" | "female";

export interface HealthInput {
  sex: BiologicalSex;
  age: number;
  heightCm: number;
  weightKg: number;
  activityMultiplier: number; // 1.2, 1.375, 1.55, 1.725, 1.9
}

export type AsiaBmiCategory =
  | "น้ำหนักน้อย / ผอม"
  | "สมส่วน (ปกติ)"
  | "น้ำหนักเกิน / ท้วม"
  | "อ้วนระดับ 1"
  | "อ้วนระดับ 2";

export interface HealthResult {
  bmi: number;
  bmiCategory: AsiaBmiCategory;
  bmr: number;
  tdee: number;
  waterMlPerDay: number;
}

export function calculateHealthMetrics(input: HealthInput): HealthResult {
  const w = Math.max(1, input.weightKg || 1);
  const hCm = Math.max(50, input.heightCm || 160);
  const hM = hCm / 100;
  const age = Math.max(1, input.age || 25);
  const mult = Math.max(1, input.activityMultiplier || 1.2);

  const bmi = Math.round((w / (hM * hM)) * 10) / 10;

  let bmiCategory: AsiaBmiCategory = "สมส่วน (ปกติ)";
  if (bmi < 18.5) bmiCategory = "น้ำหนักน้อย / ผอม";
  else if (bmi < 23.0) bmiCategory = "สมส่วน (ปกติ)";
  else if (bmi < 25.0) bmiCategory = "น้ำหนักเกิน / ท้วม";
  else if (bmi < 30.0) bmiCategory = "อ้วนระดับ 1";
  else bmiCategory = "อ้วนระดับ 2";

  const baseBmr = 10 * w + 6.25 * hCm - 5 * age;
  const bmr = Math.round(input.sex === "male" ? baseBmr + 5 : baseBmr - 161);
  const tdee = Math.round(bmr * mult);
  const waterMlPerDay = Math.round(w * 33);

  return {
    bmi,
    bmiCategory,
    bmr,
    tdee,
    waterMlPerDay,
  };
}

// ============================================================================
// Cooking Unit Converter & Recipe Scaler
// ============================================================================

export type VolumeUnit = "ml" | "tsp" | "tbsp" | "cup" | "l";
export type WeightUnit = "g" | "kg" | "oz" | "lb";
export type TempUnit = "C" | "F";
export type CookingUnit = VolumeUnit | WeightUnit | TempUnit;

const VOLUME_TO_ML: Record<VolumeUnit, number> = {
  ml: 1,
  tsp: 5,
  tbsp: 15,
  cup: 240,
  l: 1000,
};

const WEIGHT_TO_G: Record<WeightUnit, number> = {
  g: 1,
  kg: 1000,
  oz: 28.349523125,
  lb: 453.59237,
};

export function convertCookingUnit(
  value: number,
  from: CookingUnit,
  to: CookingUnit
): number {
  if (!Number.isFinite(value)) return 0;
  if (from === to) return value;

  if (from in VOLUME_TO_ML && to in VOLUME_TO_ML) {
    const ml = value * VOLUME_TO_ML[from as VolumeUnit];
    return ml / VOLUME_TO_ML[to as VolumeUnit];
  }

  if (from in WEIGHT_TO_G && to in WEIGHT_TO_G) {
    const grams = value * WEIGHT_TO_G[from as WeightUnit];
    return grams / WEIGHT_TO_G[to as WeightUnit];
  }

  if (from === "C" && to === "F") {
    return (value * 9) / 5 + 32;
  }
  if (from === "F" && to === "C") {
    return ((value - 32) * 5) / 9;
  }

  return value;
}

export function scaleRecipe(
  amount: number,
  baseServings: number,
  targetServings: number
): number {
  const safeBase = Math.max(0.1, baseServings || 1);
  const safeTarget = Math.max(0, targetServings || 0);
  return Math.max(0, amount || 0) * (safeTarget / safeBase);
}

// ============================================================================
// Cryptographic Random Picker & Balanced Team Splitter
// ============================================================================

function cryptoRandomInt(max: number): number {
  if (max <= 1) return 0;
  const limit = Math.floor(0x100000000 / max) * max;
  const buf = new Uint32Array(1);
  let val = 0;
  do {
    globalThis.crypto.getRandomValues(buf);
    val = buf[0];
  } while (val >= limit);
  return val % max;
}

function cryptoShuffle<T>(items: T[]): T[] {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = cryptoRandomInt(i + 1);
    const tmp = arr[i];
    arr[i] = arr[j];
    arr[j] = tmp;
  }
  return arr;
}

export function pickRandomItems(items: string[], count: number): string[] {
  const cleaned = items.map((s) => s.trim()).filter(Boolean);
  const safeCount = Math.max(0, Math.min(cleaned.length, Math.round(count || 0)));
  if (safeCount === 0) return [];
  return cryptoShuffle(cleaned).slice(0, safeCount);
}

export function splitIntoTeams(items: string[], teamCount: number): string[][] {
  const cleaned = items.map((s) => s.trim()).filter(Boolean);
  const safeTeams = Math.max(1, Math.min(cleaned.length || 1, Math.round(teamCount || 1)));
  const teams: string[][] = Array.from({ length: safeTeams }, () => []);
  const shuffled = cryptoShuffle(cleaned);
  shuffled.forEach((member, idx) => {
    teams[idx % safeTeams].push(member);
  });
  return teams;
}
