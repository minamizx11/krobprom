import { describe, expect, it } from "vitest";
import {
  analyzeThaiText,
  cleanExtraWhitespace,
  toArabicDigits,
  toThaiDigits,
} from "@/lib/thaiTextUtils";

describe("thaiTextUtils", () => {
  it("converts between Arabic and Thai digits accurately", () => {
    expect(toThaiDigits("วันที่ 12 มกราคม 2570 ราคา 1,500 บาท")).toBe(
      "วันที่ ๑๒ มกราคม ๒๕๗๐ ราคา ๑,๕๐๐ บาท"
    );
    expect(toArabicDigits("วันที่ ๑๒ มกราคม ๒๕๗๐ ราคา ๑,๕๐๐ บาท")).toBe(
      "วันที่ 12 มกราคม 2570 ราคา 1,500 บาท"
    );
  });

  it("cleans repeated spaces and excessive blank lines", () => {
    const messy = "   สวัสดี    ครับ   \n\n\n\n  ทดสอบ   ข้อความ  \r\n  บรรทัดสาม  ";
    expect(cleanExtraWhitespace(messy)).toBe(
      "สวัสดี ครับ\n\nทดสอบ ข้อความ\nบรรทัดสาม"
    );
  });

  it("analyzes Thai sentences using Intl.Segmenter", () => {
    const stats = analyzeThaiText("สวัสดีครับ ยินดีต้อนรับสู่ครบพร้อม");
    expect(stats.words).toBeGreaterThanOrEqual(4);
    expect(stats.charsWithSpaces).toBe("สวัสดีครับ ยินดีต้อนรับสู่ครบพร้อม".length);
    expect(stats.charsWithoutSpaces).toBe(
      "สวัสดีครับยินดีต้อนรับสู่ครบพร้อม".length
    );
    expect(stats.lines).toBe(1);
    expect(stats.readingTimeMinutes).toBe(1);
  });

  it("returns zeros for empty text", () => {
    expect(analyzeThaiText("")).toEqual({
      words: 0,
      charsWithSpaces: 0,
      charsWithoutSpaces: 0,
      lines: 0,
      readingTimeMinutes: 0,
    });
  });
});
