// Pure utilities for Wave 14 (Tools 121-130: Student Internship, Dorm, Roommate & TOEIC/TCAS)

export interface InternshipLetterInput {
  studentName: string;
  university: string;
  major: string;
  companyName: string;
  position: string;
  period: string;
  skills: string;
  phone: string;
  email: string;
  lang: "th" | "en";
}

export function generateInternshipLetter(input: InternshipLetterInput): {
  subject: string;
  body: string;
} {
  const name = input.studentName.trim() || "[ชื่อ-นามสกุล]";
  const uni = input.university.trim() || "[มหาวิทยาลัย / วิทยาลัย]";
  const major = input.major.trim() || "[สาขาวิชา]";
  const company = input.companyName.trim() || "[ชื่อบริษัท]";
  const pos = input.position.trim() || "[ตำแหน่งฝึกงาน]";
  const period = input.period.trim() || "[ช่วงเวลาฝึกงาน]";
  const skills = input.skills.trim() || "[ทักษะที่ถนัด]";
  const phone = input.phone.trim() || "[เบอร์โทรศัพท์]";
  const email = input.email.trim() || "[อีเมล]";

  if (input.lang === "en") {
    return {
      subject: `Internship Application: ${pos} — ${name} (${uni})`,
      body: [
        `Dear Hiring Manager at ${company},`,
        ``,
        `My name is ${name}, a student majoring in ${major} at ${uni}. I am writing to express my strong interest in applying for the ${pos} internship position for the period of ${period}.`,
        ``,
        `Throughout my studies, I have developed hands-on skills in ${skills} and am eager to contribute to your team while learning from real-world industry practices.`,
        ``,
        `I have attached my resume and academic transcript for your consideration. I would welcome the opportunity to discuss how I can contribute to ${company}.`,
        ``,
        `Thank you for your time and consideration.`,
        ``,
        `Best regards,`,
        `${name}`,
        `Tel: ${phone} | Email: ${email}`,
      ].join("\n"),
    };
  }

  return {
    subject: `ขอสมัครฝึกงานตำแหน่ง ${pos} — ${name} (${uni})`,
    body: [
      `เรียน ฝ่ายทรัพยากรบุคคล ${company}`,
      ``,
      `กระผม/ดิฉัน ${name} นักศึกษาสาขา${major} จาก${uni} มีความประสงค์ขอสมัครเข้าฝึกงานในตำแหน่ง ${pos} ในช่วงเวลา ${period}`,
      ``,
      `ระหว่างการศึกษา กระผม/ดิฉันได้ฝึกฝนและมีทักษะด้าน ${skills} และมีความตั้งใจอย่างยิ่งที่จะนำความรู้มาช่วยสนับสนุนงานของทีม พร้อมทั้งเรียนรู้การทำงานจริงจากผู้เชี่ยวชาญในองค์กร`,
      ``,
      `ทั้งนี้ ได้แนบเรซูเม่ (Resume) และใบแสดงผลการเรียน (Transcript) มาพร้อมอีเมลฉบับนี้เพื่อประกอบการพิจารณา หากต้องการข้อมูลเพิ่มเติมหรือนัดสัมภาษณ์ สามารถติดต่อได้ตามช่องทางด้านล่างครับ/ค่ะ`,
      ``,
      `ขอแสดงความนับถือ`,
      `${name}`,
      `โทร: ${phone} | อีเมล: ${email}`,
    ].join("\n"),
  };
}

export interface InternshipLogEntry {
  id: string;
  date: string;
  hours: number;
  note: string;
}

export interface InternshipProgressResult {
  loggedHours: number;
  remainingHours: number;
  percent: number;
  estimatedDaysLeft: number;
  completed: boolean;
}

export function calculateInternshipProgress(
  entries: InternshipLogEntry[],
  targetHours: number,
  hoursPerDay = 8
): InternshipProgressResult {
  const safeTarget = Math.max(1, Number.isFinite(targetHours) ? targetHours : 240);
  const safeHpd = Math.max(1, Number.isFinite(hoursPerDay) ? hoursPerDay : 8);
  const loggedHours = entries.reduce(
    (acc, e) => acc + Math.max(0, Number.isFinite(e.hours) ? e.hours : 0),
    0
  );
  const remainingHours = Math.max(0, safeTarget - loggedHours);
  const percent = Math.min(100, Number(((loggedHours / safeTarget) * 100).toFixed(1)));
  const estimatedDaysLeft = remainingHours > 0 ? Math.ceil(remainingHours / safeHpd) : 0;

  return {
    loggedHours: Number(loggedHours.toFixed(1)),
    remainingHours: Number(remainingHours.toFixed(1)),
    percent,
    estimatedDaysLeft,
    completed: remainingHours <= 0,
  };
}

export interface RoommateEntry {
  id: string;
  name: string;
  weight: number; // e.g. 1 for equal, 1.2 for bigger room, 0.5 for half month
}

export interface RoommateSplitResult {
  totalExpense: number;
  shares: { id: string; name: string; weight: number; amount: number; percent: number }[];
}

export function calculateRoommateSplit(
  totalExpense: number,
  roommates: RoommateEntry[]
): RoommateSplitResult {
  const safeTotal = Math.max(0, Number.isFinite(totalExpense) ? totalExpense : 0);
  const valid = roommates.filter((r) => r.weight > 0);
  const totalWeight = valid.reduce((acc, r) => acc + r.weight, 0);

  if (totalWeight <= 0) {
    return { totalExpense: safeTotal, shares: [] };
  }

  const shares = valid.map((r) => {
    const ratio = r.weight / totalWeight;
    return {
      id: r.id,
      name: r.name.trim() || "รูมเมท",
      weight: r.weight,
      amount: Number((safeTotal * ratio).toFixed(2)),
      percent: Number((ratio * 100).toFixed(1)),
    };
  });

  return { totalExpense: safeTotal, shares };
}

export interface HonorsCheckInput {
  gpax: number;
  hasFOrU: boolean;
  exceededStudyPlan: boolean;
  firstClassMin: number;
  secondClassMin: number;
}

export interface HonorsCheckResult {
  eligible: boolean;
  tier: "first" | "second" | "none";
  headline: string;
  reasons: string[];
}

export function checkHonorsEligibility(input: HonorsCheckInput): HonorsCheckResult {
  const reasons: string[] = [];
  if (input.hasFOrU) {
    reasons.push("มีประวัติรายวิชาติด F / U หรือเรียนซ้ำ (มหาวิทยาลัยส่วนใหญ่ตัดสิทธิ์เกียรตินิยม)");
  }
  if (input.exceededStudyPlan) {
    reasons.push("ใช้เวลาเรียนเกินระยะเวลาปกติของหลักสูตร (เช่น เกิน 4 ปี)");
  }

  if (reasons.length > 0) {
    return {
      eligible: false,
      tier: "none",
      headline: "อาจไม่เข้าเกณฑ์เกียรตินิยมตามเงื่อนไขทั่วไป",
      reasons,
    };
  }

  if (input.gpax >= input.firstClassMin) {
    return {
      eligible: true,
      tier: "first",
      headline: `เข้าเกณฑ์เกียรตินิยมอันดับ 1 (GPAX ≥ ${input.firstClassMin.toFixed(2)})`,
      reasons: ["เกรดเฉลี่ยสะสมถึงเกณฑ์และไม่ติดเงื่อนไขต้องห้ามเบื้องต้น"],
    };
  }

  if (input.gpax >= input.secondClassMin) {
    return {
      eligible: true,
      tier: "second",
      headline: `เข้าเกณฑ์เกียรตินิยมอันดับ 2 (GPAX ≥ ${input.secondClassMin.toFixed(2)})`,
      reasons: [
        `อีก ${(input.firstClassMin - input.gpax).toFixed(2)} คะแนนจะแตะเกียรตินิยมอันดับ 1`,
      ],
    };
  }

  return {
    eligible: false,
    tier: "none",
    headline: "ยังไม่ถึงเกณฑ์เกียรตินิยม",
    reasons: [
      `ต้องเพิ่ม GPAX อีก ${(input.secondClassMin - input.gpax).toFixed(2)} เพื่อแตะเกียรตินิยมอันดับ 2`,
    ],
  };
}

export interface TuitionPlanInput {
  tuitionPerTerm: number;
  termsTotal: number;
  scholarshipPerTerm: number;
  monthsPerTerm: number;
}

export interface TuitionPlanResult {
  grossTotal: number;
  totalScholarship: number;
  netTotal: number;
  netPerTerm: number;
  monthlySaveNeeded: number;
}

export function calculateTuitionPlan(input: TuitionPlanInput): TuitionPlanResult {
  const clean = (v: number) => Math.max(0, Number.isFinite(v) ? v : 0);
  const perTerm = clean(input.tuitionPerTerm);
  const terms = Math.max(1, Math.round(clean(input.termsTotal) || 8));
  const schol = clean(input.scholarshipPerTerm);
  const months = Math.max(1, Math.round(clean(input.monthsPerTerm) || 6));

  const grossTotal = perTerm * terms;
  const totalScholarship = Math.min(grossTotal, schol * terms);
  const netTotal = Math.max(0, grossTotal - totalScholarship);
  const netPerTerm = Math.max(0, perTerm - schol);
  const monthlySaveNeeded = Number((netPerTerm / months).toFixed(0));

  return {
    grossTotal,
    totalScholarship,
    netTotal,
    netPerTerm,
    monthlySaveNeeded,
  };
}

export interface CommutePlanResult {
  leaveTime: string;
  wakeUpTime: string;
  totalPrepMinutes: number;
}

function formatMinutesOfDay(totalMin: number): string {
  const normalized = ((Math.round(totalMin) % 1440) + 1440) % 1440;
  const h = Math.floor(normalized / 60);
  const m = normalized % 60;
  return `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}`;
}

export function calculateMorningCommute(
  classTimeHHMM: string,
  travelMinutes: number,
  bufferMinutes: number,
  prepMinutes: number
): CommutePlanResult {
  const [hStr, mStr] = classTimeHHMM.split(":");
  const classTotalMin = (Number(hStr) || 9) * 60 + (Number(mStr) || 0);
  const travel = Math.max(0, travelMinutes);
  const buffer = Math.max(0, bufferMinutes);
  const prep = Math.max(0, prepMinutes);

  const leaveMin = classTotalMin - travel - buffer;
  const wakeMin = leaveMin - prep;

  return {
    leaveTime: formatMinutesOfDay(leaveMin),
    wakeUpTime: formatMinutesOfDay(wakeMin),
    totalPrepMinutes: travel + buffer + prep,
  };
}

export interface TcasChoiceInput {
  id: string;
  program: string;
  myScore: number;
  lastYearMin: number;
}

export interface TcasChoiceEvaluated extends TcasChoiceInput {
  diff: number;
  tier: "reach" | "target" | "safe";
  tierLabel: string;
}

export function evaluateTcasChoices(choices: TcasChoiceInput[]): TcasChoiceEvaluated[] {
  return choices
    .map((c) => {
      const diff = Number((c.myScore - c.lastYearMin).toFixed(2));
      let tier: TcasChoiceEvaluated["tier"] = "target";
      let tierLabel = "กำลังลุ้น (ใกล้เคียงปีก่อน)";
      if (diff >= 3) {
        tier = "safe";
        tierLabel = "ปลอดภัย (สูงกว่าต่ำสุดปีก่อน)";
      } else if (diff < -2) {
        tier = "reach";
        tierLabel = "ท้าทาย / ลุ้นสูง";
      }
      return { ...c, diff, tier, tierLabel };
    })
    .sort((a, b) => a.diff - b.diff);
}

export interface ToeicEstimateResult {
  listeningScore: number;
  readingScore: number;
  totalScore: number;
  cefr: string;
  levelLabel: string;
}

/**
 * Approximates TOEIC L&R scaled score (10-990, increments of 5) from raw correct counts (0-100 each).
 */
export function estimateToeicScore(
  listeningCorrect: number,
  readingCorrect: number
): ToeicEstimateResult {
  const clamp = (n: number) => Math.min(100, Math.max(0, Math.round(Number.isFinite(n) ? n : 0)));
  const lc = clamp(listeningCorrect);
  const rc = clamp(readingCorrect);

  const round5 = (n: number) => Math.min(495, Math.max(5, Math.round(n / 5) * 5));
  // Standard empirical TOEIC curve approximation
  const listeningScore = lc >= 93 ? 495 : round5(5 + lc * 5.25);
  const readingScore = rc >= 96 ? 495 : round5(5 + rc * 5.1);
  const totalScore = listeningScore + readingScore;

  let cefr = "A1";
  let levelLabel = "พื้นฐานเริ่มต้น";
  if (totalScore >= 945) {
    cefr = "C1";
    levelLabel = "เชี่ยวชาญระดับสูง (Proficient)";
  } else if (totalScore >= 785) {
    cefr = "B2";
    levelLabel = "สื่อสารทำงานได้คล่องแคล่ว (Upper Intermediate)";
  } else if (totalScore >= 550) {
    cefr = "B1";
    levelLabel = "สื่อสารทั่วไปและทำงานพื้นฐานได้ (Intermediate)";
  } else if (totalScore >= 225) {
    cefr = "A2";
    levelLabel = "สื่อสารเบื้องต้น (Elementary)";
  }

  return {
    listeningScore,
    readingScore,
    totalScore,
    cefr,
    levelLabel,
  };
}
