/**
 * EMVCo Merchant-Presented PromptPay QR Payload Generator (Bank of Thailand Standard)
 * Supports Thai 10-digit mobile numbers (Tag 01) and 13-digit National IDs (Tag 02)
 * with CRC16-CCITT (polynomial 0x1021, initial value 0xFFFF).
 */

export type PromptPayTargetType = "mobile" | "national-id";

export interface ParsedPromptPayTarget {
  valid: boolean;
  type?: PromptPayTargetType;
  digits: string;
  formatted: string;
  emvSubTag?: "01" | "02";
  emvValue?: string;
  errorReason?: "invalid-format" | "invalid-checksum";
}

export function isValidThaiNationalId(digits: string): boolean {
  if (!/^\d{13}$/.test(digits)) return false;
  let sum = 0;
  for (let i = 0; i < 12; i++) {
    sum += Number(digits[i]) * (13 - i);
  }
  const expectedCheckDigit = (11 - (sum % 11)) % 10;
  return expectedCheckDigit === Number(digits[12]);
}

function formatTlv(tag: string, value: string): string {
  const len = String(value.length).padStart(2, "0");
  return `${tag}${len}${value}`;
}

export function crc16Ccitt(payload: string): string {
  let crc = 0xffff;
  for (let i = 0; i < payload.length; i++) {
    crc ^= payload.charCodeAt(i) << 8;
    for (let bit = 0; bit < 8; bit++) {
      if ((crc & 0x8000) !== 0) {
        crc = ((crc << 1) ^ 0x1021) & 0xffff;
      } else {
        crc = (crc << 1) & 0xffff;
      }
    }
  }
  return crc.toString(16).toUpperCase().padStart(4, "0");
}

export function formatPromptPayDisplay(raw: string): string {
  const digits = raw.replace(/\D/g, "");
  if (digits.length === 10 && digits.startsWith("0")) {
    return `${digits.slice(0, 3)}-${digits.slice(3, 6)}-${digits.slice(6)}`;
  }
  if (digits.length === 13) {
    return `${digits.slice(0, 1)}-${digits.slice(1, 5)}-${digits.slice(5, 10)}-${digits.slice(10, 12)}-${digits.slice(12)}`;
  }
  return digits;
}

export function parsePromptPayTarget(raw: string): ParsedPromptPayTarget {
  const digits = raw.replace(/\D/g, "");

  if (digits.length === 10 && digits.startsWith("0")) {
    return {
      valid: true,
      type: "mobile",
      digits,
      formatted: formatPromptPayDisplay(digits),
      emvSubTag: "01",
      emvValue: `0066${digits.slice(1)}`,
    };
  }

  if (digits.length === 13) {
    if (!isValidThaiNationalId(digits)) {
      return {
        valid: false,
        digits,
        formatted: formatPromptPayDisplay(digits),
        errorReason: "invalid-checksum",
      };
    }
    return {
      valid: true,
      type: "national-id",
      digits,
      formatted: formatPromptPayDisplay(digits),
      emvSubTag: "02",
      emvValue: digits,
    };
  }

  return {
    valid: false,
    digits,
    formatted: digits,
    errorReason: "invalid-format",
  };
}

export function generatePromptPayPayload(
  target: string,
  amount?: number
): string {
  const parsed = parsePromptPayTarget(target);
  if (!parsed.valid || !parsed.emvSubTag || !parsed.emvValue) {
    throw new Error("Invalid PromptPay target");
  }

  const hasAmount =
    typeof amount === "number" &&
    Number.isFinite(amount) &&
    Math.round(amount * 100) > 0;

  const merchantAccountInfo =
    formatTlv("00", "A000000677010111") +
    formatTlv(parsed.emvSubTag, parsed.emvValue);

  const parts: string[] = [
    formatTlv("00", "01"), // Payload Format Indicator
    formatTlv("01", hasAmount ? "12" : "11"), // 11 = static, 12 = dynamic with amount
    formatTlv("29", merchantAccountInfo), // PromptPay Merchant Account Info
    formatTlv("53", "764"), // Currency THB (764)
  ];

  if (hasAmount) {
    parts.push(formatTlv("54", amount.toFixed(2)));
  }

  parts.push(formatTlv("58", "TH")); // Country Code

  const bodyWithoutCrc = `${parts.join("")}6304`;
  const crc = crc16Ccitt(bodyWithoutCrc);
  return `${bodyWithoutCrc}${crc}`;
}
