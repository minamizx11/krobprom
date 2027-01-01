import { describe, expect, it } from "vitest";
import { parsePdfPageRange } from "@/lib/pdfPageRange";

describe("parsePdfPageRange utility", () => {
  it("parses standard single pages and ranges", () => {
    expect(parsePdfPageRange("1-3, 5, 7-8", 10)).toEqual({
      valid: true,
      pages: [1, 2, 3, 5, 7, 8],
    });
    expect(parsePdfPageRange("4", 4)).toEqual({
      valid: true,
      pages: [4],
    });
    expect(parsePdfPageRange("2-2", 5)).toEqual({
      valid: true,
      pages: [2],
    });
  });

  it("deduplicates overlapping ranges and repeated page numbers while preserving order", () => {
    expect(parsePdfPageRange("1-3, 2, 2-4, 1", 6)).toEqual({
      valid: true,
      pages: [1, 2, 3, 4],
    });
  });

  it("rejects reversed ranges like 5-2", () => {
    const res = parsePdfPageRange("5-2", 10);
    expect(res.valid).toBe(false);
    expect(res.pages).toEqual([]);
    expect(res.error).toBeTruthy();
  });

  it("rejects out-of-bounds pages (0 or > totalPages)", () => {
    expect(parsePdfPageRange("0-2", 5).valid).toBe(false);
    expect(parsePdfPageRange("1-6", 5).valid).toBe(false);
    expect(parsePdfPageRange("8", 5).valid).toBe(false);
  });

  it("rejects empty strings, trailing commas, and non-numeric tokens", () => {
    expect(parsePdfPageRange("", 5).valid).toBe(false);
    expect(parsePdfPageRange("   ", 5).valid).toBe(false);
    expect(parsePdfPageRange("1, , 3", 5).valid).toBe(false);
    expect(parsePdfPageRange("1-abc", 5).valid).toBe(false);
  });
});
