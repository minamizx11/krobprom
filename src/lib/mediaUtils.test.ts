import { describe, expect, it } from "vitest";
import {
  calculateAspectCrop,
  calculateResizedDimensions,
  computeStitchLayout,
  hexToRgb,
  reorderPages,
  rgbToHex,
  rgbToHsl,
} from "@/lib/mediaUtils";

describe("mediaUtils", () => {
  describe("calculateAspectCrop", () => {
    it("crops landscape image to centered 1:1 square", () => {
      expect(calculateAspectCrop(1600, 900, 1, 1)).toEqual({
        x: 350,
        y: 0,
        width: 900,
        height: 900,
      });
    });

    it("crops portrait image to centered 16:9 landscape", () => {
      const res = calculateAspectCrop(900, 1600, 16, 9);
      expect(res.width).toBe(900);
      expect(res.height).toBe(506);
      expect(res.x).toBe(0);
      expect(res.y).toBe(547);
    });

    it("crops landscape image to 4:5 vertical social ratio", () => {
      const res = calculateAspectCrop(1000, 1000, 4, 5);
      expect(res).toEqual({ x: 100, y: 0, width: 800, height: 1000 });
    });
  });

  describe("calculateResizedDimensions", () => {
    it("preserves aspect ratio when locking aspect with width or height only", () => {
      expect(calculateResizedDimensions(1600, 800, 800, undefined, true)).toEqual({
        width: 800,
        height: 400,
      });
      expect(calculateResizedDimensions(1600, 800, undefined, 200, true)).toEqual({
        width: 400,
        height: 200,
      });
    });

    it("allows free resize when lockAspect is false and clamps <= 0 safely", () => {
      expect(calculateResizedDimensions(1000, 500, 300, 300, false)).toEqual({
        width: 300,
        height: 300,
      });
      expect(calculateResizedDimensions(1000, 500, -50, 0, true)).toEqual({
        width: 1000,
        height: 500,
      });
    });
  });

  describe("computeStitchLayout", () => {
    it("normalizes width in vertical stitch with gap = 0 and gap > 0", () => {
      const noGap = computeStitchLayout(
        [
          { width: 500, height: 500 },
          { width: 1000, height: 500 },
        ],
        "vertical",
        0
      );
      expect(noGap.totalWidth).toBe(1000);
      expect(noGap.totalHeight).toBe(1500);
      expect(noGap.placements).toEqual([
        { x: 0, y: 0, width: 1000, height: 1000 },
        { x: 0, y: 1000, width: 1000, height: 500 },
      ]);

      const withGap = computeStitchLayout(
        [
          { width: 500, height: 500 },
          { width: 1000, height: 500 },
        ],
        "vertical",
        20
      );
      expect(withGap.totalHeight).toBe(1520);
      expect(withGap.placements[1].y).toBe(1020);
    });

    it("normalizes height in horizontal stitch and handles empty input", () => {
      const horiz = computeStitchLayout(
        [
          { width: 200, height: 400 },
          { width: 200, height: 200 },
        ],
        "horizontal",
        10
      );
      expect(horiz.totalHeight).toBe(400);
      expect(horiz.totalWidth).toBe(610); // 200 + 10 + 400
      expect(horiz.placements[1]).toEqual({
        x: 210,
        y: 0,
        width: 400,
        height: 400,
      });

      expect(computeStitchLayout([], "vertical", 10)).toEqual({
        totalWidth: 0,
        totalHeight: 0,
        placements: [],
      });
    });
  });

  describe("color conversions (rgbToHex, hexToRgb, rgbToHsl)", () => {
    it("converts RGB to HEX with 0-255 clamping", () => {
      expect(rgbToHex(15, 118, 110)).toBe("#0F766E");
      expect(rgbToHex(-10, 300, 128)).toBe("#00FF80");
    });

    it("parses 3-digit, 6-digit, and rejects invalid HEX strings", () => {
      expect(hexToRgb("#0f766e")).toEqual({ r: 15, g: 118, b: 110 });
      expect(hexToRgb("#fff")).toEqual({ r: 255, g: 255, b: 255 });
      expect(hexToRgb("f80")).toEqual({ r: 255, g: 136, b: 0 });
      expect(hexToRgb("#12345")).toBeNull();
      expect(hexToRgb("not-a-hex")).toBeNull();
    });

    it("converts RGB to accurate HSL", () => {
      expect(rgbToHsl(15, 118, 110)).toEqual({ h: 175, s: 77, l: 26 });
      expect(rgbToHsl(255, 255, 255)).toEqual({ h: 0, s: 0, l: 100 });
      expect(rgbToHsl(0, 0, 0)).toEqual({ h: 0, s: 0, l: 0 });
    });
  });

  describe("reorderPages", () => {
    it("reorders pages immutably and guards out-of-bounds indices", () => {
      const orig = ["p1", "p2", "p3", "p4"];
      const moved = reorderPages(orig, 0, 2);
      expect(moved).toEqual(["p2", "p3", "p1", "p4"]);
      expect(orig).toEqual(["p1", "p2", "p3", "p4"]); // immutable

      expect(reorderPages(orig, -1, 2)).toEqual(orig);
      expect(reorderPages(orig, 1, 99)).toEqual(orig);
      expect(reorderPages(orig, 2, 2)).toEqual(orig);
    });
  });
});
