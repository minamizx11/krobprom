import { describe, expect, it } from "vitest";
import {
  analyzeEnglishEssay,
  analyzeKeywordDensity,
  buildMermaidMindMap,
  calculateGroupWorkload,
  calculateLectureSpeeds,
  convertCitationYears,
  exportTableToCsv,
  exportTableToMarkdown,
} from "./studentWave16Calc";

describe("studentWave16Calc", () => {
  it("builds a Mermaid mindmap from indented text", () => {
    const mm = buildMermaidMindMap("โปรเจกต์จบ\n  บทที่ 1\n    ที่มา\n  บทที่ 2");
    expect(mm).toContain("mindmap");
    expect(mm).toContain("root((โปรเจกต์จบ))");
    expect(mm).toContain("บทที่ 1");
  });

  it("analyzes English essay word/sentence counts and readability", () => {
    const stats = analyzeEnglishEssay(
      "Technology helps students learn faster. Online tools save time every day.\n\nStudents can check grammar easily."
    );
    expect(stats.words).toBe(16);
    expect(stats.sentences).toBe(3);
    expect(stats.paragraphs).toBe(2);
    expect(stats.fleschScore).toBeGreaterThan(0);
  });

  it("calculates lecture playback duration at 1.5x and 2x", () => {
    const list = calculateLectureSpeeds(1, 0, 0, 2); // 2 hours total
    const at2x = list.find((x) => x.speed === 2);
    expect(at2x?.totalSeconds).toBe(3600);
    expect(at2x?.durationFormatted).toContain("1 ชม.");
  });

  it("computes group task workload percentages accurately", () => {
    const summary = calculateGroupWorkload([
      { id: "1", title: "บทที่ 1", assignee: "มิ้น", points: 3 },
      { id: "2", title: "สไลด์", assignee: "ก้อง", points: 1 },
    ]);
    expect(summary[0].name).toBe("มิ้น");
    expect(summary[0].percent).toBe(75);
  });

  it("analyzes keyword density and ignores stop words", () => {
    const res = analyzeKeywordDensity("Nextjs Nextjs React Tailwind the and the React", true);
    expect(res.items[0].word).toBe("nextjs");
    expect(res.items[0].count).toBe(2);
  });

  it("exports comparison tables to Markdown and CSV", () => {
    const md = exportTableToMarkdown(["หัวข้อ", "A"], [["ราคา", "100"]]);
    expect(md).toContain("| หัวข้อ | A |");
    const csv = exportTableToCsv(["หัวข้อ", "A"], [["ราคา", "100"]]);
    expect(csv).toContain('"หัวข้อ","A"');
  });

  it("converts BE and AD years in bulk citations", () => {
    const toAd = convertCitationYears("สมชาย (2568). การวิจัย. (2565)", "be-to-ad");
    expect(toAd.convertedCount).toBe(2);
    expect(toAd.output).toContain("2025");
    expect(toAd.output).toContain("2022");

    const toBe = convertCitationYears("Smith (2024). Study.", "ad-to-be");
    expect(toBe.output).toContain("2567");
  });
});
