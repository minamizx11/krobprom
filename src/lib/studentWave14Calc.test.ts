import { describe, expect, it } from "vitest";
import {
  calculateInternshipProgress,
  calculateMorningCommute,
  calculateRoommateSplit,
  calculateTuitionPlan,
  checkHonorsEligibility,
  estimateToeicScore,
  evaluateTcasChoices,
  generateInternshipLetter,
} from "./studentWave14Calc";

describe("studentWave14Calc", () => {
  it("generates Thai and English internship letters", () => {
    const th = generateInternshipLetter({
      studentName: "สมชาย ใจดี",
      university: "มหาวิทยาลัยตัวอย่าง",
      major: "วิทยาการคอมพิวเตอร์",
      companyName: "บริษัท เทค จำกัด",
      position: "Frontend Intern",
      period: "เม.ย. - มิ.ย. 2570",
      skills: "React, TypeScript",
      phone: "081-234-5678",
      email: "somchai@example.com",
      lang: "th",
    });
    expect(th.subject).toContain("Frontend Intern");
    expect(th.body).toContain("สมชาย ใจดี");

    const en = generateInternshipLetter({
      studentName: "Somchai",
      university: "Demo University",
      major: "Computer Science",
      companyName: "Tech Co.",
      position: "Frontend Intern",
      period: "Apr - Jun 2027",
      skills: "React",
      phone: "081-234-5678",
      email: "s@example.com",
      lang: "en",
    });
    expect(en.body).toContain("Dear Hiring Manager");
  });

  it("calculates internship hours progress", () => {
    const res = calculateInternshipProgress(
      [
        { id: "1", date: "2027-01-01", hours: 8, note: "Day 1" },
        { id: "2", date: "2027-01-02", hours: 8, note: "Day 2" },
      ],
      240,
      8
    );
    expect(res.loggedHours).toBe(16);
    expect(res.remainingHours).toBe(224);
    expect(res.estimatedDaysLeft).toBe(28);
    expect(res.completed).toBe(false);
  });

  it("splits roommate expenses proportionally", () => {
    const res = calculateRoommateSplit(6000, [
      { id: "a", name: "A", weight: 1 },
      { id: "b", name: "B", weight: 2 },
    ]);
    expect(res.shares[0].amount).toBe(2000);
    expect(res.shares[1].amount).toBe(4000);
  });

  it("checks honors eligibility and tuition plan", () => {
    const honors = checkHonorsEligibility({
      gpax: 3.55,
      hasFOrU: false,
      exceededStudyPlan: false,
      firstClassMin: 3.5,
      secondClassMin: 3.25,
    });
    expect(honors.tier).toBe("first");

    const tuition = calculateTuitionPlan({
      tuitionPerTerm: 18000,
      termsTotal: 8,
      scholarshipPerTerm: 3000,
      monthsPerTerm: 6,
    });
    expect(tuition.netTotal).toBe(120000);
    expect(tuition.monthlySaveNeeded).toBe(2500);
  });

  it("calculates morning commute wake-up and leave time", () => {
    const commute = calculateMorningCommute("09:00", 40, 15, 45);
    expect(commute.leaveTime).toBe("08:05");
    expect(commute.wakeUpTime).toBe("07:20");
  });

  it("evaluates TCAS choices and estimates TOEIC score", () => {
    const tcas = evaluateTcasChoices([
      { id: "1", program: "วิศวะ", myScore: 72, lastYearMin: 68 },
      { id: "2", program: "แพทย์", myScore: 60, lastYearMin: 70 },
    ]);
    expect(tcas[0].tier).toBe("reach");
    expect(tcas[1].tier).toBe("safe");

    const toeic = estimateToeicScore(80, 75);
    expect(toeic.totalScore).toBeGreaterThanOrEqual(750);
    expect(toeic.cefr).toBe("B2");
  });
});
