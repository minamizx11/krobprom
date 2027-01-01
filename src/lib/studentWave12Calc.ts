export type IocRating = -1 | 0 | 1;

export interface IocQuestionInput {
  id: string;
  label: string;
  ratings: IocRating[];
}

export interface IocQuestionResult {
  id: string;
  label: string;
  sum: number;
  expertCount: number;
  ioc: number;
  passed: boolean;
  statusLabel: string;
}

export interface IocSummaryResult {
  items: IocQuestionResult[];
  averageIoc: number;
  passedCount: number;
  failedCount: number;
  threshold: number;
}

export function calculateIoc(
  items: IocQuestionInput[],
  threshold = 0.5
): IocSummaryResult {
  const safeThreshold = Number.isFinite(threshold) ? threshold : 0.5;
  const results: IocQuestionResult[] = items.map((item) => {
    const validRatings = item.ratings.filter(
      (r): r is IocRating => r === -1 || r === 0 || r === 1
    );
    const expertCount = validRatings.length;
    const sum = validRatings.reduce<number>((acc, r) => acc + r, 0);
    const ioc = expertCount > 0 ? sum / expertCount : 0;
    const passed = expertCount > 0 && ioc >= safeThreshold - 1e-9;

    return {
      id: item.id,
      label: item.label,
      sum,
      expertCount,
      ioc: Number(ioc.toFixed(4)),
      passed,
      statusLabel: passed ? "ผ่านเกณฑ์" : "ควรปรับปรุง",
    };
  });

  const passedCount = results.filter((r) => r.passed).length;
  const failedCount = results.length - passedCount;
  const averageIoc =
    results.length > 0
      ? Number(
          (
            results.reduce((acc, r) => acc + r.ioc, 0) / results.length
          ).toFixed(4)
        )
      : 0;

  return {
    items: results,
    averageIoc,
    passedCount,
    failedCount,
    threshold: safeThreshold,
  };
}

export interface CronbachResult {
  valid: boolean;
  error?: string;
  alpha: number;
  itemCount: number;
  respondentCount: number;
  sumItemVariances: number;
  totalVariance: number;
  interpretation: string;
}

export function parseCronbachMatrix(raw: string): number[][] {
  return raw
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter((line) => line.length > 0)
    .map((line) =>
      line
        .split(/[\t,;\s]+/)
        .map((cell) => Number(cell.trim()))
        .filter((num) => Number.isFinite(num))
    )
    .filter((row) => row.length > 0);
}

function sampleVariance(values: number[]): number {
  const n = values.length;
  if (n < 2) return 0;
  const mean = values.reduce((acc, v) => acc + v, 0) / n;
  const sqDiffSum = values.reduce((acc, v) => acc + (v - mean) ** 2, 0);
  return sqDiffSum / (n - 1);
}

export function calculateCronbachAlpha(matrix: number[][]): CronbachResult {
  const respondentCount = matrix.length;
  if (respondentCount < 2) {
    return {
      valid: false,
      error: "ต้องมีข้อมูลผู้ตอบอย่างน้อย 2 คน (2 แถว)",
      alpha: 0,
      itemCount: 0,
      respondentCount,
      sumItemVariances: 0,
      totalVariance: 0,
      interpretation: "ข้อมูลไม่เพียงพอ",
    };
  }

  const itemCount = matrix[0]?.length ?? 0;
  if (itemCount < 2) {
    return {
      valid: false,
      error: "ต้องมีข้อคำถามอย่างน้อย 2 ข้อ (2 คอลัมน์)",
      alpha: 0,
      itemCount,
      respondentCount,
      sumItemVariances: 0,
      totalVariance: 0,
      interpretation: "ข้อมูลไม่เพียงพอ",
    };
  }

  const mismatchedRow = matrix.findIndex((row) => row.length !== itemCount);
  if (mismatchedRow !== -1) {
    return {
      valid: false,
      error: `แถวที่ ${mismatchedRow + 1} มีจำนวนข้อคำถามไม่เท่ากับแถวแรก (${matrix[mismatchedRow].length} vs ${itemCount})`,
      alpha: 0,
      itemCount,
      respondentCount,
      sumItemVariances: 0,
      totalVariance: 0,
      interpretation: "ข้อมูลไม่สมบูรณ์",
    };
  }

  let sumItemVariances = 0;
  for (let col = 0; col < itemCount; col++) {
    const colValues = matrix.map((row) => row[col]);
    sumItemVariances += sampleVariance(colValues);
  }

  const rowTotals = matrix.map((row) => row.reduce((acc, v) => acc + v, 0));
  const totalVariance = sampleVariance(rowTotals);

  if (totalVariance <= 0) {
    return {
      valid: false,
      error: "คะแนนรวมของผู้ตอบทุกคนเท่ากันหมด (ความแปรปรวนรวม = 0) จึงไม่สามารถคำนวณค่า α ได้",
      alpha: 0,
      itemCount,
      respondentCount,
      sumItemVariances: Number(sumItemVariances.toFixed(4)),
      totalVariance: 0,
      interpretation: "ไม่สามารถคำนวณได้",
    };
  }

  const alpha =
    (itemCount / (itemCount - 1)) * (1 - sumItemVariances / totalVariance);

  let interpretation = "ไม่น่าเชื่อถือ (ควรปรับปรุงแบบสอบถาม)";
  if (alpha >= 0.9) interpretation = "ดีเยี่ยม (Excellent)";
  else if (alpha >= 0.8) interpretation = "ดีมาก (Good)";
  else if (alpha >= 0.7) interpretation = "ยอมรับได้ (Acceptable — ผ่านเกณฑ์งานวิจัยทั่วไป)";
  else if (alpha >= 0.6) interpretation = "พอใช้ (Questionable — ควรตรวจข้อคำถามบางข้อ)";
  else if (alpha >= 0.5) interpretation = "ต่ำ (Poor)";

  return {
    valid: true,
    alpha: Number(alpha.toFixed(4)),
    itemCount,
    respondentCount,
    sumItemVariances: Number(sumItemVariances.toFixed(4)),
    totalVariance: Number(totalVariance.toFixed(4)),
    interpretation,
  };
}

export interface GradeThresholdRow {
  grade: string;
  minScore: number;
  neededPoints: number;
  neededPercentOfFinal: number;
  status: "already_achieved" | "achievable" | "impossible";
}

export const THAI_STANDARD_GRADES: { grade: string; minScore: number }[] = [
  { grade: "A", minScore: 80 },
  { grade: "B+", minScore: 75 },
  { grade: "B", minScore: 70 },
  { grade: "C+", minScore: 65 },
  { grade: "C", minScore: 60 },
  { grade: "D+", minScore: 55 },
  { grade: "D", minScore: 50 },
];

export function calculateGradeNeededTable(
  currentScore: number,
  finalWeight: number,
  grades = THAI_STANDARD_GRADES
): GradeThresholdRow[] {
  const safeCurrent = Math.max(0, Number.isFinite(currentScore) ? currentScore : 0);
  const safeFinalWeight = Math.max(0, Number.isFinite(finalWeight) ? finalWeight : 0);

  return grades.map(({ grade, minScore }) => {
    const rawNeeded = minScore - safeCurrent;
    if (rawNeeded <= 0) {
      return {
        grade,
        minScore,
        neededPoints: 0,
        neededPercentOfFinal: 0,
        status: "already_achieved",
      };
    }

    if (safeFinalWeight <= 0 || rawNeeded > safeFinalWeight + 1e-9) {
      return {
        grade,
        minScore,
        neededPoints: Number(rawNeeded.toFixed(2)),
        neededPercentOfFinal:
          safeFinalWeight > 0
            ? Number(((rawNeeded / safeFinalWeight) * 100).toFixed(1))
            : 999,
        status: "impossible",
      };
    }

    return {
      grade,
      minScore,
      neededPoints: Number(rawNeeded.toFixed(2)),
      neededPercentOfFinal: Number(((rawNeeded / safeFinalWeight) * 100).toFixed(1)),
      status: "achievable",
    };
  });
}

export interface TargetGpaxResult {
  requiredTermGpa: number;
  maxPossibleGpax: number;
  minPossibleGpax: number;
  status: "already_met" | "achievable" | "impossible";
  totalCreditsAfter: number;
}

export function calculateTargetGpax(
  currentGpax: number,
  completedCredits: number,
  upcomingCredits: number,
  targetGpax: number
): TargetGpaxResult {
  const safeCurrent = Math.min(4, Math.max(0, Number.isFinite(currentGpax) ? currentGpax : 0));
  const safeCompleted = Math.max(0, Number.isFinite(completedCredits) ? completedCredits : 0);
  const safeUpcoming = Math.max(0, Number.isFinite(upcomingCredits) ? upcomingCredits : 0);
  const safeTarget = Math.min(4, Math.max(0, Number.isFinite(targetGpax) ? targetGpax : 0));

  const totalCreditsAfter = safeCompleted + safeUpcoming;
  if (safeUpcoming <= 0 || totalCreditsAfter <= 0) {
    return {
      requiredTermGpa: 0,
      maxPossibleGpax: Number(safeCurrent.toFixed(2)),
      minPossibleGpax: Number(safeCurrent.toFixed(2)),
      status: safeCurrent >= safeTarget ? "already_met" : "impossible",
      totalCreditsAfter,
    };
  }

  const maxPossibleGpax =
    (safeCurrent * safeCompleted + 4 * safeUpcoming) / totalCreditsAfter;
  const minPossibleGpax = (safeCurrent * safeCompleted) / totalCreditsAfter;
  const requiredTermGpa =
    (safeTarget * totalCreditsAfter - safeCurrent * safeCompleted) / safeUpcoming;

  let status: TargetGpaxResult["status"] = "achievable";
  if (requiredTermGpa <= 0) {
    status = "already_met";
  } else if (requiredTermGpa > 4 + 1e-9) {
    status = "impossible";
  }

  return {
    requiredTermGpa: Number(Math.max(0, requiredTermGpa).toFixed(2)),
    maxPossibleGpax: Number(maxPossibleGpax.toFixed(2)),
    minPossibleGpax: Number(minPossibleGpax.toFixed(2)),
    status,
    totalCreditsAfter,
  };
}

export interface ExamCountdownItem {
  id: string;
  subject: string;
  examDate: string; // YYYY-MM-DD
  totalChapters: number;
  completedChapters: number;
}

export interface ExamCountdownComputed extends ExamCountdownItem {
  daysLeft: number;
  chaptersLeft: number;
  chaptersPerDay: number;
  urgency: "passed" | "today" | "urgent" | "soon" | "normal";
}

export function calculateExamStudyPlan(
  exams: ExamCountdownItem[],
  todayIso: string
): ExamCountdownComputed[] {
  const todayMs = Date.parse(`${todayIso}T00:00:00Z`);

  return exams
    .map((exam) => {
      const examMs = Date.parse(`${exam.examDate}T00:00:00Z`);
      const daysLeft =
        Number.isFinite(todayMs) && Number.isFinite(examMs)
          ? Math.round((examMs - todayMs) / 86_400_000)
          : 0;
      const chaptersLeft = Math.max(
        0,
        Math.max(0, exam.totalChapters) - Math.max(0, exam.completedChapters)
      );
      const effectiveDays = Math.max(1, daysLeft);
      const chaptersPerDay =
        daysLeft < 0 || chaptersLeft === 0
          ? 0
          : Number((chaptersLeft / effectiveDays).toFixed(1));

      let urgency: ExamCountdownComputed["urgency"] = "normal";
      if (daysLeft < 0) urgency = "passed";
      else if (daysLeft === 0) urgency = "today";
      else if (daysLeft <= 3) urgency = "urgent";
      else if (daysLeft <= 7) urgency = "soon";

      return {
        ...exam,
        daysLeft,
        chaptersLeft,
        chaptersPerDay,
        urgency,
      };
    })
    .sort((a, b) => a.daysLeft - b.daysLeft);
}

export interface ThesisOutlineInput {
  title: string;
  degreeLevel: "vocational" | "bachelor" | "master";
  researchType: "quantitative" | "software" | "qualitative";
  sampleGroup: string;
}

export function generateThesisOutline(input: ThesisOutlineInput): string {
  const safeTitle = input.title.trim() || "[ระบุชื่อเรื่องวิจัย / โปรเจกต์จบ]";
  const safeSample = input.sampleGroup.trim() || "[ระบุกลุ่มตัวอย่าง / ผู้ใช้งาน]";

  const levelLabel =
    input.degreeLevel === "vocational"
      ? "ระดับ ปวช. / ปวส. (โครงงานวิชาชีพ)"
      : input.degreeLevel === "master"
        ? "ระดับปริญญาโท (วิทยานิพนธ์ / สารนิพนธ์)"
        : "ระดับปริญญาตรี (ปริญญานิพนธ์ / โปรเจกต์จบ)";

  const chapter3 =
    input.researchType === "software"
      ? [
          "3.1 การวิเคราะห์และออกแบบระบบ (System Analysis & Design / Use Case / Flowchart)",
          "3.2 สถาปัตยกรรมระบบและฐานข้อมูล (Architecture & ER Diagram)",
          "3.3 เครื่องมือและเทคโนโลยีที่ใช้ในการพัฒนา (Tech Stack)",
          "3.4 การออกแบบส่วนติดต่อผู้ใช้งาน (UI/UX Design)",
          `3.5 การทดสอบระบบและประเมินความพึงพอใจจาก ${safeSample} (Black-box Testing & แบบประเมิน)`,
        ]
      : input.researchType === "qualitative"
        ? [
            "3.1 รูปแบบการวิจัยเชิงคุณภาพและขอบเขตพื้นที่ศึกษา",
            `3.2 ผู้ให้ข้อมูลสำคัญและการเลือกแบบเจาะจง (${safeSample})`,
            "3.3 เครื่องมือที่ใช้ในการเก็บรวบรวมข้อมูล (แนวคำถามสัมภาษณ์เชิงลึก / การสังเกต)",
            "3.4 การตรวจสอบความน่าเชื่อถือของข้อมูลแบบสามเส้า (Triangulation)",
            "3.5 การวิเคราะห์เนื้อหา (Content Analysis) และการสังเคราะห์ประเด็น",
          ]
        : [
            `3.1 ประชากรและกลุ่มตัวอย่าง (${safeSample}) และการคำนวณขนาดกลุ่มตัวอย่าง (เช่น สูตร Yamane)`,
            "3.2 เครื่องมือที่ใช้ในการวิจัย (แบบสอบถามมาตราส่วนประมาณค่า 5 ระดับ)",
            "3.3 การตรวจสอบคุณภาพเครื่องมือ (ค่า IOC จากผู้เชี่ยวชาญ และค่าความเชื่อมั่น Cronbach's Alpha)",
            "3.4 การเก็บรวบรวมข้อมูลและจริยธรรมการวิจัย",
            "3.5 สถิติที่ใช้ในการวิเคราะห์ข้อมูล (ความถี่ ร้อยละ ค่าเฉลี่ย ส่วนเบี่ยงเบนมาตรฐาน และสถิติทดสอบสมมติฐาน)",
          ];

  return [
    `# โครงร่างงานวิจัย 5 บท`,
    `หัวข้อ: ${safeTitle}`,
    `ระดับการศึกษา: ${levelLabel}`,
    ``,
    `## ส่วนหน้า`,
    `- ปกนอก / ปกใน / หน้าอนุมัติ`,
    `- บทคัดย่อ (ภาษาไทย และภาษาอังกฤษ)`,
    `- กิตติกรรมประกาศ`,
    `- สารบัญ / สารบัญตาราง / สารบัญภาพ`,
    ``,
    `## บทที่ 1 บทนำ`,
    `1.1 ความเป็นมาและความสำคัญของปัญหา`,
    `1.2 วัตถุประสงค์ของการวิจัย`,
    `1.3 ขอบเขตของการวิจัย (ด้านเนื้อหา ประชากร ระยะเวลา)`,
    `1.4 นิยามศัพท์เฉพาะ`,
    `1.5 ประโยชน์ที่คาดว่าจะได้รับ`,
    ``,
    `## บทที่ 2 เอกสารและงานวิจัยที่เกี่ยวข้อง`,
    `2.1 แนวคิดและทฤษฎีหลักที่เกี่ยวข้องกับ ${safeTitle}`,
    `2.2 ข้อมูลบริบทของ ${safeSample}`,
    `2.3 งานวิจัยและโครงงานที่เกี่ยวข้อง (ทั้งในประเทศและต่างประเทศ)`,
    `2.4 กรอบแนวคิดการวิจัย (Conceptual Framework)`,
    ``,
    `## บทที่ 3 วิธีดำเนินการวิจัย`,
    ...chapter3,
    ``,
    `## บทที่ 4 ผลการวิเคราะห์ข้อมูล`,
    `4.1 ข้อมูลทั่วไปของกลุ่มตัวอย่าง / ภาพรวมผลงานที่พัฒนา`,
    `4.2 ผลการวิเคราะห์ข้อมูลตามวัตถุประสงค์ข้อที่ 1–3`,
    `4.3 สรุปตาราง แผนภูมิ และประเด็นสำคัญที่ค้นพบ`,
    ``,
    `## บทที่ 5 สรุปผล อภิปรายผล และข้อเสนอแนะ`,
    `5.1 สรุปผลการวิจัยตามวัตถุประสงค์`,
    `5.2 การอภิปรายผล (เชื่อมโยงกับทฤษฎีและงานวิจัยในบทที่ 2)`,
    `5.3 ข้อเสนอแนะในการนำผลไปใช้ประโยชน์`,
    `5.4 ข้อเสนอแนะสำหรับการวิจัยครั้งต่อไป`,
    ``,
    `## ส่วนท้าย`,
    `- บรรณานุกรม (APA 7th Edition)`,
    `- ภาคผนวก (แบบสอบถาม / ผล IOC / คู่มือการใช้งาน / ภาพประกอบ)`,
    `- ประวัติผู้จัดทำ`,
  ].join("\n");
}

export interface PresentationPacingResult {
  totalSeconds: number;
  secondsPerSlide: number;
  yellowAtSecondsLeft: number;
  redAtSecondsLeft: number;
}

export function calculatePresentationPacing(
  totalMinutes: number,
  slideCount: number
): PresentationPacingResult {
  const safeMinutes = Math.max(1, Number.isFinite(totalMinutes) ? totalMinutes : 1);
  const safeSlides = Math.max(1, Math.round(Number.isFinite(slideCount) ? slideCount : 1));
  const totalSeconds = Math.round(safeMinutes * 60);
  const secondsPerSlide = Math.round(totalSeconds / safeSlides);
  const yellowAtSecondsLeft = Math.max(15, Math.round(totalSeconds * 0.2));
  const redAtSecondsLeft = Math.max(10, Math.round(totalSeconds * 0.1));

  return {
    totalSeconds,
    secondsPerSlide,
    yellowAtSecondsLeft,
    redAtSecondsLeft,
  };
}

export interface StudentBudgetInput {
  allowance: number;
  partTimeIncome: number;
  dormRent: number;
  utilities: number;
  transport: number;
  subscriptions: number;
  savingsGoal: number;
  daysInMonth: number;
}

export interface StudentBudgetResult {
  totalIncome: number;
  totalFixed: number;
  remainingForLiving: number;
  dailyBudget: number;
  fixedRatioPercent: number;
  savingsRatioPercent: number;
  status: "healthy" | "tight" | "deficit";
}

export function calculateStudentBudget(
  input: StudentBudgetInput
): StudentBudgetResult {
  const clean = (v: number) => Math.max(0, Number.isFinite(v) ? v : 0);
  const totalIncome = clean(input.allowance) + clean(input.partTimeIncome);
  const totalFixed =
    clean(input.dormRent) +
    clean(input.utilities) +
    clean(input.transport) +
    clean(input.subscriptions);
  const savings = clean(input.savingsGoal);
  const days = Math.max(1, Math.round(clean(input.daysInMonth) || 30));

  const remainingForLiving = totalIncome - totalFixed - savings;
  const dailyBudget = remainingForLiving / days;
  const fixedRatioPercent =
    totalIncome > 0 ? Number(((totalFixed / totalIncome) * 100).toFixed(1)) : 0;
  const savingsRatioPercent =
    totalIncome > 0 ? Number(((savings / totalIncome) * 100).toFixed(1)) : 0;

  let status: StudentBudgetResult["status"] = "healthy";
  if (remainingForLiving < 0) status = "deficit";
  else if (dailyBudget < 150) status = "tight";

  return {
    totalIncome,
    totalFixed,
    remainingForLiving: Number(remainingForLiving.toFixed(2)),
    dailyBudget: Number(dailyBudget.toFixed(2)),
    fixedRatioPercent,
    savingsRatioPercent,
    status,
  };
}
