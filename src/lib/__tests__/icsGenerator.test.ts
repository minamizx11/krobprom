import { describe, expect, it } from "vitest";
import { LEAVE_PLANS_2027, type LeavePlan } from "@/data/leavePlans";
import {
  addOneDayIcs,
  buildLeaveIcsContent,
  escapeIcsText,
  toIcsDate,
} from "@/lib/icsGenerator";

describe("icsGenerator utility & LEAVE_PLANS_2027 data integrity", () => {
  describe("date and text helpers", () => {
    it("formats dates and calculates exclusive DTEND across month and year boundaries", () => {
      expect(toIcsDate("2027-02-19")).toBe("20270219");
      expect(addOneDayIcs("2027-04-30")).toBe("20270501"); // month rollover
      expect(addOneDayIcs("2026-12-31")).toBe("20270101"); // year rollover
      expect(addOneDayIcs("2028-02-28")).toBe("20280229"); // leap year
    });

    it("escapes RFC 5545 reserved characters", () => {
      expect(escapeIcsText("A, B; C\\D\nE")).toBe("A\\, B\\; C\\\\D\\nE");
    });
  });

  describe("buildLeaveIcsContent", () => {
    const samplePlan: LeavePlan = {
      id: "test-trip",
      title: "ทริปทดสอบ, พักผ่อน; ยาว",
      monthLabel: "เมษายน 2570",
      quarter: "Q2",
      leaveDaysRequired: 2,
      totalDaysOff: 5,
      dateRangeLabel: "29 เม.ย. – 3 พ.ค. 70",
      leaveDatesLabel: "ลา พฤ. 29 และ ศ. 30 เม.ย.",
      holidayName: "วันแรงงาน",
      startDate: "2027-04-29",
      endDate: "2027-04-30",
      leaveDates: ["2027-04-29", "2027-04-30"],
      note: "ทดสอบข้ามเดือน",
    };

    it("generates valid RFC 5545 VCALENDAR with CRLF line endings and exact VEVENT count", () => {
      const fixedNow = new Date("2027-01-01T00:00:00.000Z");
      const ics = buildLeaveIcsContent([samplePlan], fixedNow);

      expect(ics.startsWith("BEGIN:VCALENDAR\r\n")).toBe(true);
      expect(ics.endsWith("\r\nEND:VCALENDAR")).toBe(true);
      // No bare LF without CR
      expect(ics.replace(/\r\n/g, "")).not.toContain("\n");

      // 1 trip block event + 2 leave day reminder events = 3 VEVENTs
      const eventMatches = ics.match(/BEGIN:VEVENT/g) ?? [];
      expect(eventMatches.length).toBe(3);

      // Verify exclusive end date rollover (2027-04-30 -> 20270501)
      expect(ics).toContain("DTSTART;VALUE=DATE:20270429");
      expect(ics).toContain("DTEND;VALUE=DATE:20270501");
      // Escaped comma & semicolon in SUMMARY
      expect(ics).toContain("ทริปทดสอบ\\, พักผ่อน\\; ยาว");
    });
  });

  describe("LEAVE_PLANS_2027 data integrity", () => {
    it("contains makha-2027, asalha-2027, and king-birthday-2027 with unique IDs and valid YYYY-MM-DD dates", () => {
      const ids = LEAVE_PLANS_2027.map((p) => p.id);
      expect(ids).toContain("makha-2027");
      expect(ids).toContain("asalha-2027");
      expect(ids).toContain("king-birthday-2027");
      expect(new Set(ids).size).toBe(ids.length);

      const dateRegex = /^\d{4}-\d{2}-\d{2}$/;
      for (const plan of LEAVE_PLANS_2027) {
        expect(plan.startDate).toMatch(dateRegex);
        expect(plan.endDate).toMatch(dateRegex);
        expect(plan.startDate <= plan.endDate).toBe(true);
        expect(plan.leaveDates.length).toBe(plan.leaveDaysRequired);
        for (const ld of plan.leaveDates) {
          expect(ld).toMatch(dateRegex);
        }
      }
    });
  });
});
