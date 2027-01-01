import { describe, expect, it } from "vitest";
import { numberToThaiBahtText } from "@/lib/bahtText";

describe("bahtText utility (Royal Society / Excel BAHTTEXT)", () => {
  it("handles zero and basic integers", () => {
    expect(numberToThaiBahtText(0)).toBe("ศูนย์บาทถ้วน");
    expect(numberToThaiBahtText(1)).toBe("หนึ่งบาทถ้วน");
    expect(numberToThaiBahtText(10)).toBe("สิบบาทถ้วน");
  });

  it('handles "เอ็ด" and "ยี่" rules accurately', () => {
    expect(numberToThaiBahtText(11)).toBe("สิบเอ็ดบาทถ้วน");
    expect(numberToThaiBahtText(21)).toBe("ยี่สิบเอ็ดบาทถ้วน");
    expect(numberToThaiBahtText(101)).toBe("หนึ่งร้อยเอ็ดบาทถ้วน");
  });

  it("handles millions boundary (1,000,001 vs 1,000,011)", () => {
    expect(numberToThaiBahtText(1_000_001)).toBe("หนึ่งล้านหนึ่งบาทถ้วน");
    expect(numberToThaiBahtText(1_000_011)).toBe("หนึ่งล้านสิบเอ็ดบาทถ้วน");
  });

  it("handles satang decimals and floating-point edge cases (0.29)", () => {
    expect(numberToThaiBahtText(12_345.5)).toBe(
      "หนึ่งหมื่นสองพันสามร้อยสี่สิบห้าบาทห้าสิบสตางค์"
    );
    expect(numberToThaiBahtText(0.29)).toBe("ยี่สิบเก้าสตางค์");
    expect(numberToThaiBahtText(0.01)).toBe("หนึ่งสตางค์");
  });

  it("handles negative numbers", () => {
    expect(numberToThaiBahtText(-21)).toBe("ลบยี่สิบเอ็ดบาทถ้วน");
    expect(numberToThaiBahtText(-100.25)).toBe("ลบหนึ่งร้อยบาทยี่สิบห้าสตางค์");
  });
});
