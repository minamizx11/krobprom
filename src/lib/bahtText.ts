/**
 * Convert numeric amount into Thai Baht Text per Royal Society of Thailand / Excel BAHTTEXT standard.
 */

const THAI_DIGITS = [
  "",
  "หนึ่ง",
  "สอง",
  "สาม",
  "สี่",
  "ห้า",
  "หก",
  "เจ็ด",
  "แปด",
  "เก้า",
];

const THAI_POSITIONS = ["", "สิบ", "ร้อย", "พัน", "หมื่น", "แสน"];

/**
 * Convert a 1..6 digit chunk (as string without leading zeros unless "0") to Thai words.
 * Note: Per Royal Society / Excel BAHTTEXT, "เอ็ด" is used for trailing 1 ONLY when
 * there is a non-zero tens/higher digit within the same 6-digit group (e.g. 11 -> สิบเอ็ด,
 * 21 -> ยี่สิบเอ็ด, 101 -> หนึ่งร้อยเอ็ด, whereas 1,000,001 -> หนึ่งล้านหนึ่ง).
 */
function readSixDigitGroup(groupStr: string): string {
  const len = groupStr.length;
  let result = "";

  // Check if any higher digit in THIS 6-digit group is non-zero
  const hasHigherDigitInGroup =
    len > 1 && groupStr.slice(0, len - 1).split("").some((ch) => ch !== "0");

  for (let i = 0; i < len; i++) {
    const digit = Number(groupStr[i]);
    const pos = len - 1 - i; // 0 = units, 1 = tens, ..., 5 = hundred-thousands

    if (digit === 0) continue;

    if (pos === 0 && digit === 1 && hasHigherDigitInGroup) {
      result += "เอ็ด";
    } else if (pos === 1 && digit === 2) {
      result += "ยี่สิบ";
    } else if (pos === 1 && digit === 1) {
      result += "สิบ";
    } else {
      result += THAI_DIGITS[digit] + THAI_POSITIONS[pos];
    }
  }

  return result;
}

function readIntegerPart(intVal: number): string {
  if (intVal === 0) return "ศูนย์";

  const str = String(intVal);
  // Split from right into 6-digit groups (millions)
  const groups: string[] = [];
  for (let end = str.length; end > 0; end -= 6) {
    const start = Math.max(0, end - 6);
    groups.unshift(str.slice(start, end));
  }

  let output = "";
  for (let i = 0; i < groups.length; i++) {
    const text = readSixDigitGroup(groups[i]);
    const millionsRemaining = groups.length - 1 - i;
    if (text) {
      output += text;
      if (millionsRemaining > 0) {
        output += "ล้าน".repeat(millionsRemaining);
      }
    } else if (millionsRemaining > 0 && output.length > 0 && i === groups.length - 1) {
      // Nothing to append for empty trailing group
    }
  }

  return output;
}

export function numberToThaiBahtText(amount: number): string {
  if (!Number.isFinite(amount)) {
    return "จำนวนเงินไม่ถูกต้อง";
  }

  const isNegative = amount < 0;
  // Use Math.round(Math.abs(amount) * 100) to avoid floating-point errors like 0.29 * 100 = 28.999999999999996
  const totalSatang = Math.round(Math.abs(amount) * 100);

  if (totalSatang === 0) {
    return "ศูนย์บาทถ้วน";
  }

  const baht = Math.floor(totalSatang / 100);
  const satang = totalSatang % 100;

  let text = "";
  if (baht > 0) {
    text += `${readIntegerPart(baht)}บาท`;
  }

  if (satang === 0) {
    text += "ถ้วน";
  } else {
    text += `${readIntegerPart(satang)}สตางค์`;
  }

  return isNegative ? `ลบ${text}` : text;
}
