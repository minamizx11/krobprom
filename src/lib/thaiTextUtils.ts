/**
 * Thai Text Analysis (Intl.Segmenter) & Thai/Arabic Digit Utilities
 */

const THAI_NUMERALS = ["๐", "๑", "๒", "๓", "๔", "๕", "๖", "๗", "๘", "๙"];

export interface ThaiTextStats {
  words: number;
  charsWithSpaces: number;
  charsWithoutSpaces: number;
  lines: number;
  readingTimeMinutes: number; // ~200 words/min
}

export function analyzeThaiText(text: string): ThaiTextStats {
  if (!text) {
    return {
      words: 0,
      charsWithSpaces: 0,
      charsWithoutSpaces: 0,
      lines: 0,
      readingTimeMinutes: 0,
    };
  }

  const charsWithSpaces = text.length;
  const charsWithoutSpaces = text.replace(/\s/g, "").length;
  const lines = text.split(/\r?\n/).length;

  let words = 0;
  if (typeof Intl !== "undefined" && typeof Intl.Segmenter === "function") {
    const segmenter = new Intl.Segmenter("th", { granularity: "word" });
    for (const seg of segmenter.segment(text)) {
      if (seg.isWordLike) words++;
    }
  } else {
    const trimmed = text.trim();
    words = trimmed ? trimmed.split(/\s+/).length : 0;
  }

  const readingTimeMinutes =
    words > 0 ? Math.max(1, Math.ceil(words / 200)) : 0;

  return {
    words,
    charsWithSpaces,
    charsWithoutSpaces,
    lines,
    readingTimeMinutes,
  };
}

export function toThaiDigits(text: string): string {
  return text.replace(/[0-9]/g, (d) => THAI_NUMERALS[Number(d)]);
}

export function toArabicDigits(text: string): string {
  return text.replace(/[๐-๙]/g, (ch) => {
    const idx = THAI_NUMERALS.indexOf(ch);
    return idx >= 0 ? String(idx) : ch;
  });
}

export function cleanExtraWhitespace(text: string): string {
  return text
    .replace(/\r\n/g, "\n")
    .split("\n")
    .map((line) => line.replace(/[ \t]+/g, " ").trim())
    .join("\n")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
}
