import { describe, expect, it } from "vitest";
import {
  crc16Ccitt,
  formatPromptPayDisplay,
  generatePromptPayPayload,
  isValidThaiNationalId,
  parsePromptPayTarget,
} from "@/lib/promptpay";

/** Helper to construct a mathematically valid 13-digit Thai ID from 12 digits */
function buildValidThaiId(prefix12: string): string {
  let sum = 0;
  for (let i = 0; i < 12; i++) {
    sum += Number(prefix12[i]) * (13 - i);
  }
  const checkDigit = (11 - (sum % 11)) % 10;
  return `${prefix12}${checkDigit}`;
}

describe("promptpay utility", () => {
  describe("crc16Ccitt", () => {
    it('computes standard CRC-16/CCITT-FALSE check value "29B1" for "123456789"', () => {
      expect(crc16Ccitt("123456789")).toBe("29B1");
    });

    it("always returns a 4-character uppercase hex string", () => {
      const result = crc16Ccitt("000201010211");
      expect(result).toMatch(/^[0-9A-F]{4}$/);
    });
  });

  describe("isValidThaiNationalId (Mod-11)", () => {
    it("accepts valid 13-digit IDs including check digits 0 and 1", () => {
      // sum(110010000000) -> 1*13 + 1*12 + 1*9 = 34; 34 % 11 = 1; (11 - 1) % 10 = 0
      const idWithCheck0 = buildValidThaiId("110010000000");
      expect(idWithCheck0.endsWith("0")).toBe(true);
      expect(isValidThaiNationalId(idWithCheck0)).toBe(true);

      // sum(110000000000) -> 1*13 + 1*12 = 25; 25 % 11 = 3; (11 - 3) % 10 = 8
      // Find check digit = 1: sum % 11 = 0 -> e.g. 110000000008 -> 25 + 8*2 = 41; 110000000009 -> 25+18=43; 110000000030 -> 25+9=34; 110000000060 -> 25+18=43; 110000000100 -> 25+4=29; 110000000200 -> 33 -> 33 % 11 = 0 -> (11-0)%10 = 1!
      const idWithCheck1 = buildValidThaiId("110000000200");
      expect(idWithCheck1.endsWith("1")).toBe(true);
      expect(isValidThaiNationalId(idWithCheck1)).toBe(true);

      const generalValidId = buildValidThaiId("123456789012");
      expect(isValidThaiNationalId(generalValidId)).toBe(true);
    });

    it("rejects 13-digit ID when the check digit is off by 1", () => {
      const valid = buildValidThaiId("123456789012");
      const wrongLastDigit = (Number(valid[12]) + 1) % 10;
      const invalid = `${valid.slice(0, 12)}${wrongLastDigit}`;
      expect(isValidThaiNationalId(invalid)).toBe(false);
    });

    it("rejects wrong lengths or non-digit characters", () => {
      expect(isValidThaiNationalId("123456789012")).toBe(false);
      expect(isValidThaiNationalId("12345678901234")).toBe(false);
      expect(isValidThaiNationalId("123456789012A")).toBe(false);
      expect(isValidThaiNationalId("")).toBe(false);
    });
  });

  describe("parsePromptPayTarget", () => {
    it("parses 10-digit Thai mobile numbers with or without hyphens", () => {
      const plain = parsePromptPayTarget("0812345678");
      expect(plain).toEqual({
        valid: true,
        type: "mobile",
        digits: "0812345678",
        formatted: "081-234-5678",
        emvSubTag: "01",
        emvValue: "0066812345678",
      });

      const hyphenated = parsePromptPayTarget("081-234-5678");
      expect(hyphenated.valid).toBe(true);
      expect(hyphenated.emvSubTag).toBe("01");
      expect(hyphenated.emvValue).toBe("0066812345678");
    });

    it("rejects mobile numbers not starting with 0 or incomplete lengths", () => {
      const notZero = parsePromptPayTarget("1812345678");
      expect(notZero.valid).toBe(false);
      expect(notZero.errorReason).toBe("invalid-format");

      const short = parsePromptPayTarget("081234567");
      expect(short.valid).toBe(false);
      expect(short.errorReason).toBe("invalid-format");
    });

    it("parses valid 13-digit National ID and rejects bad checksum", () => {
      const validId = buildValidThaiId("110010000000");
      const parsedValid = parsePromptPayTarget(validId);
      expect(parsedValid.valid).toBe(true);
      expect(parsedValid.type).toBe("national-id");
      expect(parsedValid.emvSubTag).toBe("02");
      expect(parsedValid.emvValue).toBe(validId);
      expect(parsedValid.formatted).toBe(formatPromptPayDisplay(validId));

      const invalidId = `${validId.slice(0, 12)}${(Number(validId[12]) + 1) % 10}`;
      const parsedInvalid = parsePromptPayTarget(invalidId);
      expect(parsedInvalid.valid).toBe(false);
      expect(parsedInvalid.errorReason).toBe("invalid-checksum");
    });
  });

  describe("generatePromptPayPayload", () => {
    it("generates a valid static QR payload when no amount is provided", () => {
      const payload = generatePromptPayPayload("0812345678");
      expect(payload).toContain("000201");
      expect(payload).toContain("010211"); // static
      expect(payload).toContain("0016A000000677010111"); // PromptPay AID
      expect(payload).toContain("01130066812345678"); // mobile sub-tag
      expect(payload).toContain("5303764"); // THB
      expect(payload).toContain("5802TH");
      expect(payload).not.toContain("540"); // no Tag 54
      expect(payload.slice(-4)).toBe(crc16Ccitt(payload.slice(0, -4)));
    });

    it("generates a valid dynamic QR payload when an amount is provided", () => {
      const payload = generatePromptPayPayload("0812345678", 150.5);
      expect(payload).toContain("010212"); // dynamic
      expect(payload).toContain("5406150.50");
      expect(payload.slice(-4)).toBe(crc16Ccitt(payload.slice(0, -4)));
    });

    it("falls back to static payload (no Tag 54 = 0.00) for sub-satang amounts like 0.004", () => {
      const payload = generatePromptPayPayload("0812345678", 0.004);
      expect(payload).toContain("010211");
      expect(payload).not.toContain("54040.00");
      expect(payload.slice(-4)).toBe(crc16Ccitt(payload.slice(0, -4)));
    });

    it("throws an Error for invalid PromptPay targets", () => {
      expect(() => generatePromptPayPayload("12345")).toThrow();
      expect(() => generatePromptPayPayload("9999999999")).toThrow();
    });
  });
});
