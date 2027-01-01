// Pure utilities for Wave 18 (Tools 161-170: Working Adults Set 2 — Office, Meetings, PR & OKR)

// 161. Meeting Agenda Builder
export interface AgendaItem {
  id: string;
  topic: string;
  owner: string;
  minutes: number;
}

export function buildMeetingAgendaText(input: {
  title: string;
  dateTime: string;
  location: string;
  items: AgendaItem[];
}): { totalMinutes: number; text: string } {
  const totalMinutes = input.items.reduce((acc, i) => acc + Math.max(0, i.minutes || 0), 0);
  const lines = [
    `📌 วาระการประชุม: ${input.title.trim() || "ประชุมทีม"}`,
    `🗓️ วัน/เวลา: ${input.dateTime.trim() || "-"} (รวม ${totalMinutes} นาที)`,
    `📍 สถานที่/ลิงก์: ${input.location.trim() || "-"}`,
    ``,
    `หัวข้อการประชุม:`,
    ...input.items.map(
      (item, idx) =>
        `${idx + 1}. ${item.topic.trim() || "หัวข้อ"} (${item.minutes} นาที) — ผู้รับผิดชอบ: ${item.owner.trim() || "ทีม"}`
    ),
  ];
  return { totalMinutes, text: lines.join("\n") };
}

// 162. Meeting Cost Calculator
export interface MeetingCostResult {
  costPerMinute: number;
  costPerMeeting: number;
  monthlyCost: number;
  annualCost: number;
}

export function calculateMeetingCost(input: {
  attendees: number;
  avgMonthlySalary: number;
  durationMinutes: number;
  meetingsPerMonth: number;
}): MeetingCostResult {
  const att = Math.max(1, Math.round(input.attendees));
  const hourlyPerPerson = Math.max(0, input.avgMonthlySalary) / 22 / 8;
  const costPerMinute = (hourlyPerPerson / 60) * att;
  const costPerMeeting = Math.round(costPerMinute * Math.max(0, input.durationMinutes));
  const monthlyCost = Math.round(costPerMeeting * Math.max(0, input.meetingsPerMonth));
  const annualCost = monthlyCost * 12;

  return {
    costPerMinute: Number(costPerMinute.toFixed(2)),
    costPerMeeting,
    monthlyCost,
    annualCost,
  };
}

// 163. Expense Claim Total
export interface ExpenseLineItem {
  id: string;
  date: string;
  category: string;
  description: string;
  amount: number;
}

export function calculateExpenseClaimTotal(items: ExpenseLineItem[]): number {
  return Number(
    items.reduce((acc, i) => acc + Math.max(0, Number.isFinite(i.amount) ? i.amount : 0), 0).toFixed(2)
  );
}

// 164. Purchase Request (PR) Totals
export interface PrLineItem {
  id: string;
  name: string;
  qty: number;
  unitPrice: number;
}

export function calculatePrTotals(
  items: PrLineItem[],
  includeVat: boolean
): { subtotal: number; vat: number; grandTotal: number } {
  const subtotal = Number(
    items
      .reduce(
        (acc, i) => acc + Math.max(0, i.qty || 0) * Math.max(0, i.unitPrice || 0),
        0
      )
      .toFixed(2)
  );
  const vat = includeVat ? Number((subtotal * 0.07).toFixed(2)) : 0;
  const grandTotal = Number((subtotal + vat).toFixed(2));
  return { subtotal, vat, grandTotal };
}

// 165. Office Email Templates
export type WorkEmailKind = "leave" | "followup" | "deliver" | "reschedule";

export function generateWorkEmailTemplate(input: {
  kind: WorkEmailKind;
  recipient: string;
  senderName: string;
  detail: string;
  dateInfo: string;
}): { subject: string; body: string } {
  const to = input.recipient.trim() || "คุณ [ชื่อผู้รับ]";
  const from = input.senderName.trim() || "[ชื่อ-นามสกุล]";
  const detail = input.detail.trim() || "[รายละเอียดงาน/เหตุผล]";
  const dateInfo = input.dateInfo.trim() || "[วัน/เวลา]";

  if (input.kind === "leave") {
    return {
      subject: `ขออนุญาตลางานวันที่ ${dateInfo} — ${from}`,
      body: `เรียน ${to}\n\nขออนุญาตลางานในวันที่ ${dateInfo} เนื่องจาก${detail}\n\nทั้งนี้ ได้ส่งมอบงานด่วนและประสานงานกับทีมเรียบร้อยแล้ว หากมีเรื่องเร่งด่วนสามารถติดต่อได้ทางโทรศัพท์/LINE ครับ/ค่ะ\n\nขอบคุณมากครับ/ค่ะ\n${from}`,
    };
  }
  if (input.kind === "followup") {
    return {
      subject: `ติดตามความคืบหน้า: ${detail}`,
      body: `เรียน ${to}\n\nขออนุญาตติดตามความคืบหน้าเรื่อง ${detail} เพื่อใช้ประกอบการดำเนินงานในขั้นตอนถัดไปภายในวันที่ ${dateInfo}\n\nหากต้องการข้อมูลเพิ่มเติมจากทางเรา สามารถแจ้งได้เลยนะครับ/คะ\n\nขอแสดงความนับถือ\n${from}`,
    };
  }
  if (input.kind === "deliver") {
    return {
      subject: `ส่งมอบงาน: ${detail}`,
      body: `เรียน ${to}\n\nขอนำส่งเอกสาร/ผลงานเรื่อง ${detail} ตามกำหนดวันที่ ${dateInfo} เรียบร้อยแล้วตามไฟล์แนบ/ลิงก์ด้านล่างครับ/ค่ะ\n\nรบกวนตรวจสอบและแจ้งกลับหากต้องการปรับแก้ไขเพิ่มเติมครับ/ค่ะ\n\nขอแสดงความนับถือ\n${from}`,
    };
  }
  return {
    subject: `ขออนุญาตเลื่อนนัดหมายประชุม: ${detail}`,
    body: `เรียน ${to}\n\nขออภัยในความไม่สะดวกครับ/ค่ะ ขออนุญาตขอเลื่อนนัดหมายประชุมเรื่อง ${detail} ไปเป็นวันที่ ${dateInfo} แทน ไม่ทราบว่าสะดวกช่วงเวลาดังกล่าวหรือไม่ครับ/ค่ะ\n\nขออภัยอีกครั้งและขอบคุณมากครับ/ค่ะ\n${from}`,
  };
}

// 167. Man-Day & Working Deadline Calculator (skips Sat/Sun)
export interface MandayDeadlineResult {
  calendarWorkDays: number;
  estimatedEndDate: string; // YYYY-MM-DD
}

export function calculateMandayDeadline(input: {
  totalManDays: number;
  teamSize: number;
  utilizationPercent: number;
  startDateISO: string;
  extraHolidays: number;
}): MandayDeadlineResult {
  const effectiveDailyCapacity = Math.max(
    0.1,
    Math.max(1, input.teamSize) * (Math.max(10, Math.min(100, input.utilizationPercent)) / 100)
  );
  const rawDays = Math.ceil(Math.max(1, input.totalManDays) / effectiveDailyCapacity);
  const calendarWorkDays = rawDays + Math.max(0, Math.round(input.extraHolidays));

  const parsed = new Date(`${input.startDateISO}T00:00:00Z`);
  const d = Number.isNaN(parsed.getTime()) ? new Date() : parsed;

  let remaining = calendarWorkDays;
  // Count inclusive of start day if it's a weekday
  while (remaining > 0) {
    const day = d.getUTCDay();
    if (day !== 0 && day !== 6) {
      remaining--;
      if (remaining === 0) break;
    }
    d.setUTCDate(d.getUTCDate() + 1);
  }

  return {
    calendarWorkDays,
    estimatedEndDate: d.toISOString().slice(0, 10),
  };
}

// 170. KPI / OKR Progress Tracker
export interface KeyResultItem {
  id: string;
  title: string;
  current: number;
  target: number;
  unit: string;
}

export interface OkrSummaryResult {
  overallPercent: number;
  statusLabel: string;
  items: (KeyResultItem & { percent: number })[];
}

export function calculateOkrProgress(items: KeyResultItem[]): OkrSummaryResult {
  if (items.length === 0) {
    return { overallPercent: 0, statusLabel: "ยังไม่มี Key Result", items: [] };
  }
  const evaluated = items.map((kr) => {
    const pct =
      kr.target > 0
        ? Math.min(100, Math.max(0, Number(((kr.current / kr.target) * 100).toFixed(1))))
        : 0;
    return { ...kr, percent: pct };
  });
  const overallPercent = Number(
    (evaluated.reduce((acc, i) => acc + i.percent, 0) / evaluated.length).toFixed(1)
  );

  let statusLabel = "ต้องเร่งติดตาม (Behind)";
  if (overallPercent >= 70) statusLabel = "ตามเป้าหมายดีเยี่ยม (On Track)";
  else if (overallPercent >= 40) statusLabel = "กำลังดำเนินการ (At Risk / Watch)";

  return { overallPercent, statusLabel, items: evaluated };
}
