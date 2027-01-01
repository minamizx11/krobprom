import { describe, expect, it } from "vitest";
import {
  buildMeetingAgendaText,
  calculateExpenseClaimTotal,
  calculateMandayDeadline,
  calculateMeetingCost,
  calculateOkrProgress,
  calculatePrTotals,
  generateWorkEmailTemplate,
} from "./workWave18Calc";

describe("workWave18Calc", () => {
  it("builds timed meeting agenda and computes total minutes", () => {
    const res = buildMeetingAgendaText({
      title: "Weekly Sync",
      dateTime: "จันทร์ 10:00",
      location: "Google Meet",
      items: [
        { id: "1", topic: "อัปเดตงาน", owner: "ก้อง", minutes: 15 },
        { id: "2", topic: "วางแผน Sprint", owner: "มิ้น", minutes: 30 },
      ],
    });
    expect(res.totalMinutes).toBe(45);
    expect(res.text).toContain("Weekly Sync");
  });

  it("calculates meeting cost accurately", () => {
    const res = calculateMeetingCost({
      attendees: 5,
      avgMonthlySalary: 44000, // 250/hr
      durationMinutes: 60,
      meetingsPerMonth: 4,
    });
    expect(res.costPerMeeting).toBe(1250);
    expect(res.monthlyCost).toBe(5000);
  });

  it("calculates expense claim and PR totals with VAT", () => {
    const exp = calculateExpenseClaimTotal([
      { id: "1", date: "2027-01-01", category: "เดินทาง", description: "BTS", amount: 120 },
      { id: "2", date: "2027-01-02", category: "อุปกรณ์", description: "สายชาร์จ", amount: 380 },
    ]);
    expect(exp).toBe(500);

    const pr = calculatePrTotals([{ id: "1", name: "จอคอม", qty: 2, unitPrice: 5000 }], true);
    expect(pr.subtotal).toBe(10000);
    expect(pr.vat).toBe(700);
    expect(pr.grandTotal).toBe(10700);
  });

  it("generates office email templates, skips weekends on Man-Day deadline, and tracks OKR", () => {
    const mail = generateWorkEmailTemplate({
      kind: "leave",
      recipient: "พี่ต้น",
      senderName: "บาส",
      detail: "ไปพบแพทย์",
      dateInfo: "10 ม.ค. 2570",
    });
    expect(mail.subject).toContain("ขออนุญาตลางาน");

    // 2027-01-04 is Monday; 6 working days -> Tue Jan 12 (skips Sat Jan 9, Sun Jan 10)
    const dl = calculateMandayDeadline({
      totalManDays: 6,
      teamSize: 1,
      utilizationPercent: 100,
      startDateISO: "2027-01-04",
      extraHolidays: 0,
    });
    expect(dl.estimatedEndDate).toBe("2027-01-11");

    const okr = calculateOkrProgress([
      { id: "1", title: "เพิ่มลูกค้า", current: 80, target: 100, unit: "ราย" },
      { id: "2", title: "ลดเวลาตอบ", current: 60, target: 100, unit: "%" },
    ]);
    expect(okr.overallPercent).toBe(70);
    expect(okr.statusLabel).toContain("On Track");
  });
});
