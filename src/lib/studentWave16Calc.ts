// Pure utilities for Wave 16 (Tools 141-150: Student Set 5 — Study, Presentation & Group Work)

// 141. Mind Map Text & Mermaid Builder
export interface MindMapNode {
  level: number;
  label: string;
}

export function parseIndentedOutline(raw: string): MindMapNode[] {
  return raw
    .split(/\r?\n/)
    .filter((l) => l.trim().length > 0)
    .map((line) => {
      const leadingSpaces = line.match(/^(\s*)/)?.[1].replace(/\t/g, "  ").length ?? 0;
      const level = Math.floor(leadingSpaces / 2);
      return { level, label: line.trim().replace(/^[-*•]\s*/, "") };
    });
}

export function buildMermaidMindMap(raw: string): string {
  const nodes = parseIndentedOutline(raw);
  if (nodes.length === 0) return "mindmap\n  root((หัวข้อหลัก))";
  const lines = ["mindmap"];
  nodes.forEach((n, idx) => {
    const safeLabel = n.label.replace(/[()[\]{}]/g, "");
    if (idx === 0) {
      lines.push(`  root((${safeLabel}))`);
    } else {
      const indent = "  ".repeat(Math.max(2, n.level + 1));
      lines.push(`${indent}${safeLabel}`);
    }
  });
  return lines.join("\n");
}

// 142. English Essay Counter & Readability
export interface EnglishEssayStats {
  words: number;
  characters: number;
  charactersNoSpaces: number;
  sentences: number;
  paragraphs: number;
  avgWordsPerSentence: number;
  readingMinutes: number;
  fleschScore: number;
  levelLabel: string;
}

function countSyllables(word: string): number {
  const clean = word.toLowerCase().replace(/[^a-z]/g, "");
  if (!clean) return 0;
  if (clean.length <= 3) return 1;
  const trimmed = clean.replace(/(?:[^laeiouy]es|ed|[^laeiouy]e)$/, "").replace(/^y/, "");
  const matches = trimmed.match(/[aeiouy]{1,2}/g);
  return Math.max(1, matches ? matches.length : 1);
}

export function analyzeEnglishEssay(text: string): EnglishEssayStats {
  const trimmed = text.trim();
  if (!trimmed) {
    return {
      words: 0,
      characters: 0,
      charactersNoSpaces: 0,
      sentences: 0,
      paragraphs: 0,
      avgWordsPerSentence: 0,
      readingMinutes: 0,
      fleschScore: 0,
      levelLabel: "รอวางข้อความ",
    };
  }
  const wordList = trimmed.split(/\s+/).filter(Boolean);
  const words = wordList.length;
  const sentences = Math.max(1, trimmed.split(/[.!?]+/).filter((s) => s.trim().length > 0).length);
  const paragraphs = trimmed.split(/\n\s*\n/).filter((p) => p.trim().length > 0).length;
  const syllables = wordList.reduce((acc, w) => acc + countSyllables(w), 0);

  const avgWordsPerSentence = Number((words / sentences).toFixed(1));
  const avgSyllablesPerWord = syllables / Math.max(1, words);
  const fleschRaw = 206.835 - 1.015 * avgWordsPerSentence - 84.6 * avgSyllablesPerWord;
  const fleschScore = Math.max(0, Math.min(100, Number(fleschRaw.toFixed(1))));

  let levelLabel = "ระดับวิชาการสูง / มหาวิทยาลัย (Academic)";
  if (fleschScore >= 70) levelLabel = "อ่านง่ายมาก (General / Plain English)";
  else if (fleschScore >= 50) levelLabel = "ระดับมาตรฐานมัธยมปลาย–ปริญญาตรี";

  return {
    words,
    characters: trimmed.length,
    charactersNoSpaces: trimmed.replace(/\s/g, "").length,
    sentences,
    paragraphs,
    avgWordsPerSentence,
    readingMinutes: Number((words / 200).toFixed(1)),
    fleschScore,
    levelLabel,
  };
}

// 143. Lecture Video Speed Calculator
export interface SpeedOptionResult {
  speed: number;
  durationFormatted: string;
  savedFormatted: string;
  totalSeconds: number;
}

export function formatSecondsHMS(totalSec: number): string {
  const safe = Math.max(0, Math.round(totalSec));
  const h = Math.floor(safe / 3600);
  const m = Math.floor((safe % 3600) / 60);
  const s = safe % 60;
  if (h > 0) return `${h} ชม. ${m} นาที ${s} วิ`;
  if (m > 0) return `${m} นาที ${s} วิ`;
  return `${s} วินาที`;
}

export function calculateLectureSpeeds(
  hours: number,
  minutes: number,
  seconds: number,
  videoCount = 1
): SpeedOptionResult[] {
  const baseSec =
    (Math.max(0, hours) * 3600 + Math.max(0, minutes) * 60 + Math.max(0, seconds)) *
    Math.max(1, Math.round(videoCount));
  const speeds = [1, 1.25, 1.5, 1.75, 2];
  return speeds.map((speed) => {
    const adjusted = Math.round(baseSec / speed);
    const saved = Math.max(0, baseSec - adjusted);
    return {
      speed,
      totalSeconds: adjusted,
      durationFormatted: formatSecondsHMS(adjusted),
      savedFormatted: formatSecondsHMS(saved),
    };
  });
}

// 145. Group Task Workload Splitter
export interface GroupTaskItem {
  id: string;
  title: string;
  assignee: string;
  points: number;
}

export interface MemberWorkloadSummary {
  name: string;
  taskCount: number;
  totalPoints: number;
  percent: number;
}

export function calculateGroupWorkload(tasks: GroupTaskItem[]): MemberWorkloadSummary[] {
  const map = new Map<string, { taskCount: number; totalPoints: number }>();
  let grandTotal = 0;

  for (const t of tasks) {
    const name = t.assignee.trim() || "ยังไม่ระบุผู้รับผิดชอบ";
    const pts = Math.max(0, Number.isFinite(t.points) ? t.points : 0);
    grandTotal += pts;
    const prev = map.get(name) ?? { taskCount: 0, totalPoints: 0 };
    map.set(name, { taskCount: prev.taskCount + 1, totalPoints: prev.totalPoints + pts });
  }

  return Array.from(map.entries())
    .map(([name, info]) => ({
      name,
      taskCount: info.taskCount,
      totalPoints: info.totalPoints,
      percent: grandTotal > 0 ? Number(((info.totalPoints / grandTotal) * 100).toFixed(1)) : 0,
    }))
    .sort((a, b) => b.totalPoints - a.totalPoints);
}

// 147. Essay Keyword Density Analyzer
export interface KeywordDensityItem {
  word: string;
  count: number;
  percent: number;
}

const STOP_WORDS = new Set([
  "the", "and", "for", "that", "with", "this", "from", "are", "was", "were", "have", "has",
  "had", "not", "but", "you", "your", "they", "their", "its", "can", "will", "into", "about",
  "ที่", "และ", "ใน", "ของ", "เป็น", "ได้", "ให้", "กับ", "จาก", "โดย", "จะ", "ไม่", "มี", "การ",
]);

export function analyzeKeywordDensity(
  text: string,
  ignoreStopWords = true,
  topN = 15
): { totalWords: number; items: KeywordDensityItem[] } {
  const tokens = text
    .toLowerCase()
    .replace(/[^\p{L}\p{N}\s]/gu, " ")
    .split(/\s+/)
    .filter((w) => w.length >= 2);

  const totalWords = tokens.length;
  if (totalWords === 0) return { totalWords: 0, items: [] };

  const freq = new Map<string, number>();
  for (const token of tokens) {
    if (ignoreStopWords && STOP_WORDS.has(token)) continue;
    freq.set(token, (freq.get(token) ?? 0) + 1);
  }

  const items = Array.from(freq.entries())
    .map(([word, count]) => ({
      word,
      count,
      percent: Number(((count / totalWords) * 100).toFixed(2)),
    }))
    .sort((a, b) => b.count - a.count || a.word.localeCompare(b.word))
    .slice(0, topN);

  return { totalWords, items };
}

// 148. Comparison Table Exporter
export function exportTableToMarkdown(headers: string[], rows: string[][]): string {
  const cleanCell = (s: string) => s.replace(/\|/g, "\\|").trim() || "-";
  const headLine = `| ${headers.map(cleanCell).join(" | ")} |`;
  const sepLine = `| ${headers.map(() => "---").join(" | ")} |`;
  const bodyLines = rows.map((r) => `| ${headers.map((_, i) => cleanCell(r[i] ?? "")).join(" | ")} |`);
  return [headLine, sepLine, ...bodyLines].join("\n");
}

export function exportTableToCsv(headers: string[], rows: string[][]): string {
  const esc = (s: string) => `"${(s ?? "").replace(/"/g, '""')}"`;
  return [headers.map(esc).join(","), ...rows.map((r) => headers.map((_, i) => esc(r[i] ?? "")).join(","))].join(
    "\n"
  );
}

// 149. Bulk Citation Year Converter (BE <-> AD)
export function convertCitationYears(
  text: string,
  direction: "be-to-ad" | "ad-to-be"
): { output: string; convertedCount: number } {
  let convertedCount = 0;
  const output = text.replace(/\b(\d{4})\b/g, (match, digits) => {
    const year = Number(digits);
    if (direction === "be-to-ad" && year >= 2400 && year <= 2700) {
      convertedCount++;
      return String(year - 543);
    }
    if (direction === "ad-to-be" && year >= 1900 && year <= 2150) {
      convertedCount++;
      return String(year + 543);
    }
    return match;
  });
  return { output, convertedCount };
}
