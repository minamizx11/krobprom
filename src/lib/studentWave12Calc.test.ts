import { describe, expect, it } from "vitest";
import {
  calculateCronbachAlpha,
  calculateExamStudyPlan,
  calculateGradeNeededTable,
  calculateIoc,
  calculatePresentationPacing,
  calculateStudentBudget,
  calculateTargetGpax,
  generateThesisOutline,
  parseCronbachMatrix,
} from "./studentWave12Calc";

describe("studentWave12Calc", () => {
  it("calculates IOC per question and summary accurately", () => {
    const res = calculateIoc([
      { id: "1", label: "ข้อ 1", ratings: [1, 1, 1] },
      { id: "2", label: "ข้อ 2", ratings: [1, 1, 0] },
      { id: "3", label: "ข้อ 3", ratings: [1, 0, 0] },
    ]);

    expect(res.items[0].ioc).toBe(1);
    expect(res.items[0].passed).toBe(true);
    expect(res.items[1].ioc).toBeCloseTo(0.6667, 3);
    expect(res.items[1].passed).toBe(true);
    expect(res.items[2].ioc).toBeCloseTo(0.3333, 3);
    expect(res.items[2].passed).toBe(false);
    expect(res.passedCount).toBe(2);
    expect(res.failedCount).toBe(1);
  });

  it("calculates Cronbach's Alpha from pasted matrix", () => {
    const raw = [
      "5, 5, 4, 5",
      "4, 4, 4, 4",
      "2, 2, 3, 2",
      "3, 3, 3, 4",
      "5, 4, 5, 5",
    ].join("\n");

    const matrix = parseCronbachMatrix(raw);
    const res = calculateCronbachAlpha(matrix);
    expect(res.valid).toBe(true);
    expect(res.itemCount).toBe(4);
    expect(res.respondentCount).toBe(5);
    expect(res.alpha).toBeGreaterThan(0.9);
  });

  it("handles invalid Cronbach matrix cleanly", () => {
    const res = calculateCronbachAlpha([[5, 5], [5, 5]]);
    expect(res.valid).toBe(false);
    expect(res.error).toBeTruthy();
  });

  it("calculates needed final exam points across standard Thai grades", () => {
    const rows = calculateGradeNeededTable(48, 40);
    const rowA = rows.find((r) => r.grade === "A")!;
    const rowD = rows.find((r) => r.grade === "D")!;

    expect(rowA.neededPoints).toBe(32);
    expect(rowA.neededPercentOfFinal).toBe(80);
    expect(rowA.status).toBe("achievable");

    expect(rowD.neededPoints).toBe(2);
    expect(rowD.status).toBe("achievable");

    const impossibleRows = calculateGradeNeededTable(30, 40);
    expect(impossibleRows.find((r) => r.grade === "A")?.status).toBe("impossible");
  });

  it("calculates target GPAX and feasibility", () => {
    const res = calculateTargetGpax(3.1, 60, 18, 3.25);
    expect(res.status).toBe("achievable");
    expect(res.requiredTermGpa).toBeCloseTo(3.75, 2);

    const impossible = calculateTargetGpax(2.0, 90, 15, 3.5);
    expect(impossible.status).toBe("impossible");
  });

  it("sorts exam countdown and computes chapters per day", () => {
    const plan = calculateExamStudyPlan(
      [
        {
          id: "b",
          subject: "สถิติ",
          examDate: "2027-01-11",
          totalChapters: 10,
          completedChapters: 2,
        },
        {
          id: "a",
          subject: "แคลคูลัส",
          examDate: "2027-01-03",
          totalChapters: 6,
          completedChapters: 0,
        },
      ],
      "2027-01-01"
    );

    expect(plan[0].subject).toBe("แคลคูลัส");
    expect(plan[0].daysLeft).toBe(2);
    expect(plan[0].urgency).toBe("urgent");
    expect(plan[0].chaptersPerDay).toBe(3);

    expect(plan[1].daysLeft).toBe(10);
    expect(plan[1].chaptersPerDay).toBe(0.8);
  });

  it("generates Thai 5-chapter thesis outline", () => {
    const outline = generateThesisOutline({
      title: "ระบบยืมคืนอุปกรณ์อัจฉริยะ",
      degreeLevel: "bachelor",
      researchType: "software",
      sampleGroup: "นักศึกษา 50 คน",
    });

    expect(outline).toContain("บทที่ 1 บทนำ");
    expect(outline).toContain("บทที่ 5 สรุปผล อภิปรายผล และข้อเสนอแนะ");
    expect(outline).toContain("ระบบยืมคืนอุปกรณ์อัจฉริยะ");
    expect(outline).toContain("ER Diagram");
  });

  it("calculates presentation pacing and student daily budget", () => {
    const pacing = calculatePresentationPacing(10, 12);
    expect(pacing.totalSeconds).toBe(600);
    expect(pacing.secondsPerSlide).toBe(50);

    const budget = calculateStudentBudget({
      allowance: 9000,
      partTimeIncome: 2000,
      dormRent: 3500,
      utilities: 800,
      transport: 600,
      subscriptions: 200,
      savingsGoal: 1000,
      daysInMonth: 30,
    });
    expect(budget.totalIncome).toBe(11000);
    expect(budget.remainingForLiving).toBe(4900);
    expect(budget.dailyBudget).toBeCloseTo(163.33, 2);
    expect(budget.status).toBe("healthy");
  });
});
