import { describe, expect, it } from "vitest";
import {
  evaluatePasswordStrength,
  generateSecurePassword,
} from "@/lib/passwordUtils";

describe("passwordUtils", () => {
  it("generates password with exact requested length and all selected character classes", () => {
    const pwd = generateSecurePassword({
      length: 24,
      uppercase: true,
      lowercase: true,
      numbers: true,
      symbols: true,
      excludeSimilar: false,
    });

    expect(pwd.length).toBe(24);
    expect(/[A-Z]/.test(pwd)).toBe(true);
    expect(/[a-z]/.test(pwd)).toBe(true);
    expect(/[0-9]/.test(pwd)).toBe(true);
    expect(/[^a-zA-Z0-9]/.test(pwd)).toBe(true);
  });

  it("excludes similar-looking characters (O, 0, I, l, 1) when excludeSimilar is enabled", () => {
    for (let i = 0; i < 10; i++) {
      const pwd = generateSecurePassword({
        length: 40,
        uppercase: true,
        lowercase: true,
        numbers: true,
        symbols: false,
        excludeSimilar: true,
      });
      expect(pwd).not.toMatch(/[O0Il1]/);
    }
  });

  it("evaluates weak vs strong passwords with accurate entropy", () => {
    const weak = evaluatePasswordStrength("123456");
    expect(weak.level).toBe("อ่อนมาก");
    expect(weak.entropyBits).toBeLessThan(40);

    const strong = evaluatePasswordStrength("K9#mP2$vL8@qR4!xW7");
    expect(strong.level).toBe("แข็งแรงมาก");
    expect(strong.entropyBits).toBeGreaterThanOrEqual(80);
  });
});
