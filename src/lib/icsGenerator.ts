import type { LeavePlan } from "@/data/leavePlans";

/**
 * Convert YYYY-MM-DD to RFC 5545 DATE format (YYYYMMDD)
 */
export function toIcsDate(dateStr: string): string {
  return dateStr.replace(/-/g, "");
}

/**
 * Return exclusive end date (next calendar day) in YYYYMMDD format for RFC 5545 all-day VEVENT
 */
export function addOneDayIcs(dateStr: string): string {
  const [y, m, d] = dateStr.split("-").map(Number);
  const dt = new Date(Date.UTC(y, m - 1, d + 1));
  const yy = dt.getUTCFullYear();
  const mm = String(dt.getUTCMonth() + 1).padStart(2, "0");
  const dd = String(dt.getUTCDate()).padStart(2, "0");
  return `${yy}${mm}${dd}`;
}

/**
 * Escape special characters per RFC 5545 section 3.3.11
 */
export function escapeIcsText(text: string): string {
  return text
    .replace(/\\/g, "\\\\")
    .replace(/;/g, "\\;")
    .replace(/,/g, "\\,")
    .replace(/\r?\n/g, "\\n");
}

/**
 * Build RFC 5545 VCALENDAR string (CRLF line endings) for selected Thai leave plans
 */
export function buildLeaveIcsContent(
  plans: LeavePlan[],
  nowDate: Date = new Date()
): string {
  const nowStamp =
    nowDate.toISOString().replace(/[-:]/g, "").split(".")[0] + "Z";

  const lines: string[] = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//KrobProm//Smart Thai Leave Planner//TH",
    "CALSCALE:GREGORIAN",
    "METHOD:PUBLISH",
    "X-WR-CALNAME:KrobProm แผนลาหยุดยาว 2570",
  ];

  plans.forEach((plan) => {
    // 1. Main long-weekend block event
    lines.push(
      "BEGIN:VEVENT",
      `UID:${plan.id}-trip@krobprom.local`,
      `DTSTAMP:${nowStamp}`,
      `DTSTART;VALUE=DATE:${toIcsDate(plan.startDate)}`,
      `DTEND;VALUE=DATE:${addOneDayIcs(plan.endDate)}`,
      `SUMMARY:${escapeIcsText(`[หยุดยาว ${plan.totalDaysOff} วัน] ${plan.title}`)}`,
      `DESCRIPTION:${escapeIcsText(`${plan.holidayName} | ${plan.leaveDatesLabel} | ${plan.note}`)}`,
      "END:VEVENT"
    );

    // 2. Specific leave day reminder events
    plan.leaveDates.forEach((ld, idx) => {
      lines.push(
        "BEGIN:VEVENT",
        `UID:${plan.id}-leave-${idx}@krobprom.local`,
        `DTSTAMP:${nowStamp}`,
        `DTSTART;VALUE=DATE:${toIcsDate(ld)}`,
        `DTEND;VALUE=DATE:${addOneDayIcs(ld)}`,
        `SUMMARY:${escapeIcsText(`[วันลาพักร้อน] ${plan.title}`)}`,
        `DESCRIPTION:${escapeIcsText(`แนะนำยื่นใบลาล่วงหน้าสำหรับช่วง ${plan.dateRangeLabel}`)}`,
        "END:VEVENT"
      );
    });
  });

  lines.push("END:VCALENDAR");
  return lines.join("\r\n");
}
