/**
 * Cryptographically Secure Password Generator (Web Crypto API + Rejection Sampling)
 * & Entropy Evaluator
 */

export interface PasswordOptions {
  length: number; // 8..64
  uppercase: boolean;
  lowercase: boolean;
  numbers: boolean;
  symbols: boolean;
  excludeSimilar: boolean; // exclude O, 0, I, l, 1
}

export type StrengthLevel = "อ่อนมาก" | "พอใช้" | "ดี" | "แข็งแรงมาก";

export interface PasswordStrength {
  poolSize: number;
  entropyBits: number;
  level: StrengthLevel;
  score: number; // 0..100
}

const UPPER = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const LOWER = "abcdefghijklmnopqrstuvwxyz";
const NUMS = "0123456789";
const SYMS = "!@#$%^&*()-_=+[]{}|;:,.<>?";
const SIMILAR_REGEX = /[O0Il1]/g;

/**
 * Unbiased random integer in [0, max) using rejection sampling on Web Crypto API.
 */
function randomInt(max: number): number {
  if (max <= 1) return 0;
  const limit = Math.floor(0x100000000 / max) * max;
  const buf = new Uint32Array(1);
  let value = 0;
  do {
    globalThis.crypto.getRandomValues(buf);
    value = buf[0];
  } while (value >= limit);
  return value % max;
}

function filterSimilar(charset: string, exclude: boolean): string {
  return exclude ? charset.replace(SIMILAR_REGEX, "") : charset;
}

export function generateSecurePassword(options: PasswordOptions): string {
  const length = Math.max(8, Math.min(64, Math.round(options.length || 16)));
  const activePools: string[] = [];

  if (options.uppercase) {
    activePools.push(filterSimilar(UPPER, options.excludeSimilar));
  }
  if (options.lowercase) {
    activePools.push(filterSimilar(LOWER, options.excludeSimilar));
  }
  if (options.numbers) {
    activePools.push(filterSimilar(NUMS, options.excludeSimilar));
  }
  if (options.symbols) {
    activePools.push(SYMS);
  }

  // Fallback to lowercase if user disabled all sets
  if (activePools.length === 0) {
    activePools.push(filterSimilar(LOWER, options.excludeSimilar));
  }

  const combinedPool = activePools.join("");
  const chars: string[] = [];

  // Guarantee at least 1 character from each selected character set
  for (const pool of activePools) {
    if (chars.length < length) {
      chars.push(pool[randomInt(pool.length)]);
    }
  }

  // Fill remaining characters from combined pool
  while (chars.length < length) {
    chars.push(combinedPool[randomInt(combinedPool.length)]);
  }

  // Fisher-Yates shuffle using unbiased crypto randomInt
  for (let i = chars.length - 1; i > 0; i--) {
    const j = randomInt(i + 1);
    const temp = chars[i];
    chars[i] = chars[j];
    chars[j] = temp;
  }

  return chars.join("");
}

export function evaluatePasswordStrength(password: string): PasswordStrength {
  if (!password) {
    return { poolSize: 0, entropyBits: 0, level: "อ่อนมาก", score: 0 };
  }

  let poolSize = 0;
  if (/[a-z]/.test(password)) poolSize += 26;
  if (/[A-Z]/.test(password)) poolSize += 26;
  if (/[0-9]/.test(password)) poolSize += 10;
  if (/[^a-zA-Z0-9]/.test(password)) poolSize += 26;
  if (poolSize === 0) poolSize = 26;

  const entropyBits = Math.round(password.length * Math.log2(poolSize));

  let level: StrengthLevel = "อ่อนมาก";
  if (entropyBits >= 80) level = "แข็งแรงมาก";
  else if (entropyBits >= 60) level = "ดี";
  else if (entropyBits >= 40) level = "พอใช้";

  const score = Math.min(100, Math.round((entropyBits / 100) * 100));

  return { poolSize, entropyBits, level, score };
}
