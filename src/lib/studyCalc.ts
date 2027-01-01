/**
 * Thai University GPA / GPAX & 80% Class Attendance Quota Utilities
 */

export type ThaiGrade = "A" | "B+" | "B" | "C+" | "C" | "D+" | "D" | "F";

export const THAI_GRADE_POINTS: Record<ThaiGrade, number> = {
  A: 4.0,
  "B+": 3.5,
  B: 3.0,
  "C+": 2.5,
  C: 2.0,
  "D+": 1.5,
  D: 1.0,
  F: 0.0,
};

export interface CourseItem {
  credits: number;
  grade: ThaiGrade;
}

export interface GpaResult {
  termCredits: number;
  termGpa: number;
  cumulativeCredits: number;
  cumulativeGpax: number;
}

export function calculateGpa(
  courses: CourseItem[],
  prevGpax = 0,
  prevCredits = 0
): GpaResult {
  let termCredits = 0;
  let termPoints = 0;

  for (const c of courses) {
    const cr = Math.max(0, c.credits || 0);
    const pt = THAI_GRADE_POINTS[c.grade] ?? 0;
    termCredits += cr;
    termPoints += cr * pt;
  }

  const termGpa = termCredits > 0 ? termPoints / termCredits : 0;

  const safePrevCredits = Math.max(0, prevCredits || 0);
  const safePrevGpax = Math.max(0, Math.min(4.0, prevGpax || 0));
  const cumulativeCredits = safePrevCredits + termCredits;
  const totalPoints = safePrevCredits * safePrevGpax + termPoints;
  const cumulativeGpax =
    cumulativeCredits > 0 ? totalPoints / cumulativeCredits : 0;

  return {
    termCredits,
    termGpa,
    cumulativeCredits,
    cumulativeGpax,
  };
}

export interface NextTermTargetResult {
  requiredGpa: number;
  achievable: boolean;
}

export function calculateRequiredNextTermGpa(
  currentGpax: number,
  currentCredits: number,
  targetGpax: number,
  nextTermCredits: number
): NextTermTargetResult {
  const curCr = Math.max(0, currentCredits || 0);
  const curGpa = Math.max(0, Math.min(4.0, currentGpax || 0));
  const target = Math.max(0, Math.min(4.0, targetGpax || 0));
  const nextCr = Math.max(0, nextTermCredits || 0);

  if (nextCr <= 0) {
    return { requiredGpa: 0, achievable: curGpa >= target };
  }

  const totalTargetPoints = target * (curCr + nextCr);
  const currentPoints = curGpa * curCr;
  const requiredGpa = (totalTargetPoints - currentPoints) / nextCr;

  return {
    requiredGpa: Math.max(0, requiredGpa),
    achievable: requiredGpa <= 4.000001,
  };
}

// ============================================================================
// 80% Attendance Quota
// ============================================================================

export type AttendanceStatus = "safe" | "warning" | "fail-ms";

export interface AttendanceQuotaResult {
  totalClasses: number;
  minRequired: number;
  maxAllowedAbsences: number;
  absentCount: number;
  remainingAbsences: number;
  attendancePct: number;
  status: AttendanceStatus;
}

export function calculateAttendanceQuota(
  totalClassesInput: number,
  absentCountInput: number
): AttendanceQuotaResult {
  const totalClasses = Math.max(1, Math.round(totalClassesInput || 1));
  const absentCount = Math.max(0, Math.round(absentCountInput || 0));

  const minRequired = Math.ceil(totalClasses * 0.8);
  const maxAllowedAbsences = Math.max(0, totalClasses - minRequired);
  const remainingAbsences = maxAllowedAbsences - absentCount;
  const attended = Math.max(0, totalClasses - absentCount);
  const attendancePct = (attended / totalClasses) * 100;

  let status: AttendanceStatus = "safe";
  if (remainingAbsences < 0) {
    status = "fail-ms";
  } else if (remainingAbsences <= 1) {
    status = "warning";
  }

  return {
    totalClasses,
    minRequired,
    maxAllowedAbsences,
    absentCount,
    remainingAbsences,
    attendancePct,
    status,
  };
}
