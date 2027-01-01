import { describe, expect, it } from "vitest";
import {
  calculateGeometry,
  calculatePercentage,
  calculateTcasScore,
  cleanSlugOrFilename,
  computeLineDiff,
  convertNumberBase,
  csvToJson,
  dedupeAndSortList,
  formatApa7Citation,
  jsonToCsv,
} from "./textStudyCalc";

describe("textStudyCalc — Wave 9 Pure Text, Language & Study Utilities", () => {
  it("71. cleanSlugOrFilename: url-slug, filename, and clean-spaces with Thai + forbidden chars", () => {
    expect(cleanSlugOrFilename("รายงาน สรุป/2027: *Final*?", "filename")).toBe(
      "รายงาน_สรุป_2027_Final"
    );
    expect(cleanSlugOrFilename("วิธีทำ ต้มยำกุ้ง 100%!", "url-slug")).toBe(
      "วิธีทำ-ต้มยำกุ้ง-100"
    );
    expect(cleanSlugOrFilename("  สวัสดี   โลก  ", "clean-spaces")).toBe(
      "สวัสดี โลก"
    );
  });

  it("72. computeLineDiff: LCS detects added, removed, and unchanged lines", () => {
    const diff = computeLineDiff("A\nB\nC", "A\nX\nC\nD");
    expect(diff.sameCount).toBe(2); // A, C
    expect(diff.removedCount).toBe(1); // B
    expect(diff.addedCount).toBe(2); // X, D
    expect(diff.lines.some((l) => l.type === "removed" && l.text === "B")).toBe(true);
    expect(diff.lines.some((l) => l.type === "added" && l.text === "D")).toBe(true);
  });

  it("73. dedupeAndSortList: removes duplicates, ignores case, and sorts Thai/English", () => {
    const res = dedupeAndSortList("กล้วย\nแอปเปิล\nกล้วย\n\nส้ม", {
      trim: true,
      removeEmpty: true,
      sortOrder: "asc",
    });
    expect(res.originalCount).toBe(5);
    expect(res.uniqueCount).toBe(3);
    expect(res.removedCount).toBe(2);
    expect(res.resultLines).toEqual(["กล้วย", "ส้ม", "แอปเปิล"]);
  });

  it("74. csvToJson & jsonToCsv: RFC 4180 quoted commas & round-trip", () => {
    const csv = `name,note\n"Somchai, Jr.","Likes ""Coffee"""\nSuda,Tea`;
    const jRes = csvToJson(csv);
    expect(jRes.ok).toBe(true);
    if (jRes.ok) {
      const parsed = JSON.parse(jRes.output) as Array<Record<string, string>>;
      expect(parsed).toHaveLength(2);
      expect(parsed[0].name).toBe("Somchai, Jr.");
      expect(parsed[0].note).toBe('Likes "Coffee"');

      const back = jsonToCsv(jRes.output);
      expect(back.ok).toBe(true);
      if (back.ok) {
        expect(back.output).toContain('"Somchai, Jr."');
      }
    }

    expect(jsonToCsv("{bad json").ok).toBe(false);
  });

  it("75. calculateTcasScore: weighted score & 100% weight validation", () => {
    const res = calculateTcasScore([
      { name: "TGAT", score: 80, maxScore: 100, weightPct: 40 },
      { name: "A-Level Math", score: 60, maxScore: 100, weightPct: 60 },
    ]);
    expect(res.isValidWeight).toBe(true);
    expect(res.totalScore).toBe(68);

    const invalid = calculateTcasScore([
      { name: "TGAT", score: 80, maxScore: 100, weightPct: 50 },
    ]);
    expect(invalid.isValidWeight).toBe(false);
  });

  it("76. convertNumberBase: BigInt large hex, negative numbers & invalid char detection", () => {
    const big = convertNumberBase("FFFFFFFFFFFFFFFF", 16);
    expect(big.ok).toBe(true);
    if (big.ok) {
      expect(big.dec).toBe("18446744073709551615");
      expect(big.bin).toBe("1".repeat(64));
    }

    const neg = convertNumberBase("-255", 10);
    expect(neg.ok).toBe(true);
    if (neg.ok) {
      expect(neg.hex).toBe("-FF");
    }

    expect(convertNumberBase("102", 2).ok).toBe(false);
  });

  it("77. calculatePercentage: 4 modes + divide-by-zero guard", () => {
    expect(calculatePercentage("percent-of", 15, 200).value).toBe(30);
    expect(calculatePercentage("what-percent", 25, 200).value).toBe(12.5);
    expect(calculatePercentage("what-percent", 25, 0).ok).toBe(false);
    expect(calculatePercentage("pct-change", 100, 125).value).toBe(25);
    expect(calculatePercentage("pct-change", 0, 125).ok).toBe(false);
    expect(calculatePercentage("reverse-discount", 800, 20).value).toBe(1000);
    expect(calculatePercentage("reverse-discount", 800, 100).ok).toBe(false);
  });

  it("78. calculateGeometry: 2D circle & 3D cylinder accuracy", () => {
    const circle = calculateGeometry("circle", { radius: 10 });
    expect(circle.primaryValue).toBeCloseTo(314.1593, 3);
    expect(circle.secondaryValue).toBeCloseTo(62.8319, 3);

    const cyl = calculateGeometry("cylinder", { radius: 3, height: 10 });
    expect(cyl.primaryValue).toBeCloseTo(282.7433, 3);
  });

  it("79. formatApa7Citation: Thai book & journal citation formatting", () => {
    const book = formatApa7Citation({
      sourceType: "book",
      author: "สมชาย ใจดี",
      year: "2569",
      title: "คู่มือการพัฒนาเว็บสมัยใหม่",
      publisherOrSite: "สำนักพิมพ์ครบพร้อม",
    });
    expect(book).toBe(
      "สมชาย ใจดี. (2569). คู่มือการพัฒนาเว็บสมัยใหม่. สำนักพิมพ์ครบพร้อม."
    );

    const journal = formatApa7Citation({
      sourceType: "journal",
      author: "Doe, J.",
      year: "2026",
      title: "Modern Web Architecture",
      publisherOrSite: "Journal of Computing",
      volume: "12",
      issue: "3",
      pages: "45-60",
    });
    expect(journal).toBe(
      "Doe, J. (2026). Modern Web Architecture. Journal of Computing, 12(3), 45-60."
    );
  });
});
