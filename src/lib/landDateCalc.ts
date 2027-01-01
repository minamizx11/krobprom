/**
 * Thai Land Unit Conversion, Exact UTC Age / Working Days, & IATA Powerbank Wh Rules
 */

export interface LandFromRaiResult {
  sqm: number;
  totalSqWah: number;
  acres: number;
  hectares: number;
}

export interface LandToRaiResult {
  rai: number;
  ngan: number;
  sqWah: number;
  totalSqWah: number;
  acres: number;
  hectares: number;
}

export function raiNganWahToSqm(
  rai: number,
  ngan: number,
  sqWah: number
): LandFromRaiResult {
  const r = Math.max(0, rai || 0);
  const n = Math.max(0, ngan || 0);
  const w = Math.max(0, sqWah || 0);

  const totalSqWah = r * 400 + n * 100 + w;
  const sqm = totalSqWah * 4;
  return {
    sqm,
    totalSqWah,
    acres: sqm / 4046.8564224,
    hectares: sqm / 10_000,
  };
}

export function sqmToRaiNganWah(sqmInput: number): LandToRaiResult {
  const sqm = Math.max(0, sqmInput || 0);
  const totalSqWah = sqm / 4;
  const rai = Math.floor(totalSqWah / 400);
  const remAfterRai = totalSqWah - rai * 400;
  const ngan = Math.floor(remAfterRai / 100);
  const sqWah = Math.round((remAfterRai - ngan * 100) * 100) / 100;

  return {
    rai,
    ngan,
    sqWah,
    totalSqWah,
    acres: sqm / 4046.8564224,
    hectares: sqm / 10_000,
  };
}

// ============================================================================
// Exact UTC Age & Working Days
// ============================================================================

export interface ExactAgeResult {
  valid: boolean;
  years: number;
  months: number;
  days: number;
  totalDays: number;
}

function parseIsoUtc(iso: string): Date | null {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(iso)) return null;
  const [y, m, d] = iso.split("-").map(Number);
  const dt = new Date(Date.UTC(y, m - 1, d));
  if (
    dt.getUTCFullYear() !== y ||
    dt.getUTCMonth() !== m - 1 ||
    dt.getUTCDate() !== d
  ) {
    return null;
  }
  return dt;
}

export function calculateExactAge(
  birthIso: string,
  refIso: string
): ExactAgeResult {
  const birth = parseIsoUtc(birthIso);
  const ref = parseIsoUtc(refIso);
  if (!birth || !ref || ref.getTime() < birth.getTime()) {
    return { valid: false, years: 0, months: 0, days: 0, totalDays: 0 };
  }

  const totalDays = Math.floor(
    (ref.getTime() - birth.getTime()) / (24 * 60 * 60 * 1000)
  );

  let years = ref.getUTCFullYear() - birth.getUTCFullYear();
  let months = ref.getUTCMonth() - birth.getUTCMonth();
  let days = ref.getUTCDate() - birth.getUTCDate();

  if (days < 0) {
    // Days in previous month relative to ref
    const prevMonthLastDay = new Date(
      Date.UTC(ref.getUTCFullYear(), ref.getUTCMonth(), 0)
    ).getUTCDate();
    days += prevMonthLastDay;
    months -= 1;
  }

  if (months < 0) {
    months += 12;
    years -= 1;
  }

  return { valid: true, years, months, days, totalDays };
}

export function countWorkingDays(
  startIso: string,
  endIso: string,
  holidaySet?: Set<string>
): { valid: boolean; totalCalendarDays: number; workingDays: number; weekendDays: number } {
  const start = parseIsoUtc(startIso);
  const end = parseIsoUtc(endIso);
  if (!start || !end || end.getTime() < start.getTime()) {
    return { valid: false, totalCalendarDays: 0, workingDays: 0, weekendDays: 0 };
  }

  let totalCalendarDays = 0;
  let workingDays = 0;
  let weekendDays = 0;

  const cursor = new Date(start.getTime());
  while (cursor.getTime() <= end.getTime()) {
    totalCalendarDays++;
    const dow = cursor.getUTCDay();
    const iso = cursor.toISOString().slice(0, 10);
    if (dow === 0 || dow === 6) {
      weekendDays++;
    } else if (!holidaySet?.has(iso)) {
      workingDays++;
    }
    cursor.setUTCDate(cursor.getUTCDate() + 1);
  }

  return { valid: true, totalCalendarDays, workingDays, weekendDays };
}

// ============================================================================
// IATA Powerbank Watt-hour (Wh) Compliance
// ============================================================================

export type PowerbankFlightStatus =
  | "allowed"
  | "airline-approval"
  | "prohibited";

export interface PowerbankWhResult {
  mah: number;
  voltage: number;
  wh: number;
  status: PowerbankFlightStatus;
  label: string;
  guidance: string;
}

export function calculatePowerbankWh(
  mah: number,
  voltage = 3.7
): PowerbankWhResult {
  const safeMah = Math.max(0, mah || 0);
  const safeVolt = Math.max(0, voltage || 3.7);
  const wh = Math.round(((safeMah * safeVolt) / 1000) * 100) / 100;

  if (wh <= 100) {
    return {
      mah: safeMah,
      voltage: safeVolt,
      wh,
      status: "allowed",
      label: "นำขึ้นเครื่องได้ (Carry-on เท่านั้น)",
      guidance:
        "ความจุไม่เกิน 100 Wh นำติดตัวขึ้นห้องโดยสารได้ตามกฎ IATA (ห้ามโหลดใต้ท้องเครื่องเด็ดขาด)",
    };
  }

  if (wh <= 160) {
    return {
      mah: safeMah,
      voltage: safeVolt,
      wh,
      status: "airline-approval",
      label: "ต้องขออนุญาตสายการบินก่อน (จำกัดสูงสุด 2 ก้อน)",
      guidance:
        "ความจุอยู่ระหว่าง 100–160 Wh ต้องแจ้งเคาน์เตอร์เช็กอินเพื่อขออนุมัติจากสายการบิน และห้ามโหลดใต้ท้องเครื่อง",
    };
  }

  return {
    mah: safeMah,
    voltage: safeVolt,
    wh,
    status: "prohibited",
    label: "ห้ามนำขึ้นเครื่องและห้ามโหลดใต้ท้องเครื่อง",
    guidance:
      "ความจุเกิน 160 Wh ผิดกฎความปลอดภัยทางการบิน IATA ไม่อนุญาตให้นำขึ้นเครื่องบินโดยสาร",
  };
}
