"use client";

import { useState, useSyncExternalStore } from "react";
import {
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Download,
  Layers,
  Plus,
  RotateCw,
  Shuffle,
  Trash2,
  Upload,
} from "lucide-react";
import { ToolShell } from "@/components/ToolShell";
import { useToast } from "@/components/Toast";

interface FlashcardItem {
  id: string;
  front: string;
  back: string;
  mastered: boolean;
}

const DEFAULT_CARDS: FlashcardItem[] = [
  {
    id: "c1",
    front: "Resilient (adj.)",
    back: "ยืดหยุ่น ฟื้นตัวได้เร็วเมื่อเจออุปสรรค",
    mastered: false,
  },
  {
    id: "c2",
    front: "ม.118 อายุงานครบ 10 ปีแต่ไม่ครบ 20 ปี ได้ค่าชดเชยกี่วัน?",
    back: "300 วัน (10 เดือน)",
    mastered: false,
  },
  {
    id: "c3",
    front: "1 ไร่ เท่ากับกี่ตารางเมตร?",
    back: "1,600 ตารางเมตร (4 งาน / 400 ตารางวา)",
    mastered: false,
  },
];

const STORAGE_KEY = "krobprom-flashcards-v1";
const listeners = new Set<() => void>();
let cachedRaw: string | null = "__init__";
let cachedCards: FlashcardItem[] = DEFAULT_CARDS;

function readCards(): FlashcardItem[] {
  if (typeof window === "undefined") return DEFAULT_CARDS;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (raw === cachedRaw) return cachedCards;
    cachedRaw = raw;
    if (!raw) {
      cachedCards = DEFAULT_CARDS;
      return cachedCards;
    }
    const parsed = JSON.parse(raw) as FlashcardItem[];
    cachedCards = Array.isArray(parsed) && parsed.length > 0 ? parsed : DEFAULT_CARDS;
    return cachedCards;
  } catch {
    return DEFAULT_CARDS;
  }
}

function writeCards(next: FlashcardItem[]) {
  try {
    const raw = JSON.stringify(next);
    window.localStorage.setItem(STORAGE_KEY, raw);
    cachedRaw = raw;
    cachedCards = next;
  } catch {
    // ignore storage errors
  }
  listeners.forEach((cb) => cb());
}

function subscribe(cb: () => void) {
  listeners.add(cb);
  return () => listeners.delete(cb);
}

export function FlashcardsClient() {
  const { showToast } = useToast();
  const cards = useSyncExternalStore(subscribe, readCards, () => DEFAULT_CARDS);

  const [currentIndex, setCurrentIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [frontInput, setFrontInput] = useState("");
  const [backInput, setBackInput] = useState("");
  const [importText, setImportText] = useState("");
  const [showImportBox, setShowImportBox] = useState(false);

  const safeIndex = cards.length > 0 ? Math.min(currentIndex, cards.length - 1) : 0;
  const activeCard = cards[safeIndex];
  const masteredCount = cards.filter((c) => c.mastered).length;

  const handleAddCard = () => {
    const f = frontInput.trim();
    const b = backInput.trim();
    if (!f || !b) {
      showToast("กรุณากรอกทั้งด้านหน้า (คำถาม) และด้านหลัง (เฉลย)", "warning");
      return;
    }
    const next: FlashcardItem[] = [
      ...cards,
      { id: `fc-${Date.now()}`, front: f, back: b, mastered: false },
    ];
    writeCards(next);
    setFrontInput("");
    setBackInput("");
    setCurrentIndex(next.length - 1);
    setFlipped(false);
    showToast("เพิ่มการ์ดใหม่เรียบร้อย", "success");
  };

  const handleToggleMastered = () => {
    if (!activeCard) return;
    const next = cards.map((c) =>
      c.id === activeCard.id ? { ...c, mastered: !c.mastered } : c
    );
    writeCards(next);
  };

  const handleDeleteCard = (id: string) => {
    if (cards.length <= 1) {
      showToast("ต้องมีอย่างน้อย 1 การ์ดในชุด", "warning");
      return;
    }
    const next = cards.filter((c) => c.id !== id);
    writeCards(next);
    setCurrentIndex(Math.min(safeIndex, next.length - 1));
    setFlipped(false);
  };

  const handleShuffle = () => {
    const copy = [...cards];
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    writeCards(copy);
    setCurrentIndex(0);
    setFlipped(false);
    showToast("สุ่มสลับลำดับการ์ดแล้ว", "info");
  };

  const handleExportCsv = () => {
    const lines = [
      "Front,Back",
      ...cards.map(
        (c) =>
          `"${c.front.replace(/"/g, '""')}","${c.back.replace(/"/g, '""')}"`
      ),
    ];
    const blob = new Blob(["\uFEFF" + lines.join("\r\n")], {
      type: "text/csv;charset=utf-8;",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "krobprom-flashcards.csv";
    a.click();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
    showToast("ส่งออกไฟล์ CSV เรียบร้อย", "success");
  };

  const handleImportLines = () => {
    const lines = importText
      .replace(/\r\n/g, "\n")
      .split("\n")
      .map((l) => l.trim())
      .filter((l) => l.length > 0 && !/^front\s*,\s*back$/i.test(l));

    const parsed: FlashcardItem[] = [];
    lines.forEach((line, i) => {
      const sepIdx = line.indexOf(",") >= 0 ? line.indexOf(",") : line.indexOf("\t");
      if (sepIdx > 0) {
        const front = line.slice(0, sepIdx).replace(/^"|"$/g, "").trim();
        const back = line.slice(sepIdx + 1).replace(/^"|"$/g, "").trim();
        if (front && back) {
          parsed.push({
            id: `imp-${Date.now()}-${i}`,
            front,
            back,
            mastered: false,
          });
        }
      }
    });

    if (parsed.length === 0) {
      showToast("ไม่พบบรรทัดรูปแบบ คำถาม,คำตอบ ที่ถูกต้อง", "warning");
      return;
    }
    writeCards([...cards, ...parsed]);
    setImportText("");
    setShowImportBox(false);
    showToast(`นำเข้าการ์ดเพิ่ม ${parsed.length} ใบแล้ว`, "success");
  };

  return (
    <ToolShell
      categoryLabel="ทำงาน & การเรียน"
      title="การ์ดคำศัพท์ช่วยจำ (Flashcards)"
      description="ฝึกท่องจำคำศัพท์และเนื้อหาสอบด้วยการพลิกการ์ด สุ่มลำดับ ติ๊กจำได้แล้ว และนำเข้า/ส่งออก CSV ในเครื่อง 100%"
      clientSideNote
    >
      <div className="grid gap-6 lg:grid-cols-12">
        {/* Study Area */}
        <div className="space-y-4 lg:col-span-7">
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2 text-xs">
              <span className="font-semibold text-slate-600 dark:text-slate-300">
                การ์ดใบที่ {safeIndex + 1} / {cards.length} • จำได้แล้ว {masteredCount}/{cards.length}
              </span>
              <div className="flex gap-1.5">
                <button
                  type="button"
                  onClick={handleShuffle}
                  className="inline-flex items-center gap-1 rounded-xl border border-slate-200 px-2.5 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
                >
                  <Shuffle className="h-3.5 w-3.5" />
                  สุ่มลำดับ
                </button>
                <button
                  type="button"
                  onClick={handleExportCsv}
                  className="inline-flex items-center gap-1 rounded-xl border border-slate-200 px-2.5 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
                >
                  <Download className="h-3.5 w-3.5" />
                  CSV
                </button>
              </div>
            </div>

            {/* Interactive Flip Card */}
            {activeCard && (
              <button
                type="button"
                onClick={() => setFlipped((f) => !f)}
                className={`flex min-h-[220px] w-full flex-col items-center justify-center rounded-2xl border-2 p-6 text-center transition ${
                  flipped
                    ? "border-amber-400 bg-amber-50/70 dark:border-amber-600 dark:bg-amber-950/30"
                    : "border-teal-500 bg-teal-50/60 dark:border-teal-600 dark:bg-teal-950/40"
                }`}
              >
                <span className="mb-3 rounded-full bg-white/90 px-3 py-0.5 text-[11px] font-bold uppercase tracking-wide text-slate-600 shadow-sm dark:bg-slate-900 dark:text-slate-300">
                  {flipped ? "เฉลย (ด้านหลัง)" : "คำถาม (ด้านหน้า) — คลิกเพื่อพลิก"}
                </span>
                <p className="text-lg font-bold text-slate-900 sm:text-xl dark:text-slate-100">
                  {flipped ? activeCard.back : activeCard.front}
                </p>
                <span className="mt-4 inline-flex items-center gap-1 text-xs text-slate-500 dark:text-slate-400">
                  <RotateCw className="h-3.5 w-3.5" />
                  แตะการ์ดเพื่อสลับหน้า-หลัง
                </span>
              </button>
            )}

            {/* Controls */}
            <div className="mt-4 flex flex-wrap items-center justify-between gap-2">
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setCurrentIndex((i) => (i - 1 + cards.length) % cards.length);
                    setFlipped(false);
                  }}
                  className="inline-flex items-center gap-1 rounded-xl border border-slate-200 px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
                >
                  <ChevronLeft className="h-4 w-4" />
                  ก่อนหน้า
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setCurrentIndex((i) => (i + 1) % cards.length);
                    setFlipped(false);
                  }}
                  className="inline-flex items-center gap-1 rounded-xl bg-teal-700 px-3.5 py-2 text-xs font-semibold text-white hover:bg-teal-800"
                >
                  ถัดไป
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>

              {activeCard && (
                <button
                  type="button"
                  onClick={handleToggleMastered}
                  className={`inline-flex items-center gap-1.5 rounded-xl border px-3.5 py-2 text-xs font-semibold transition ${
                    activeCard.mastered
                      ? "border-emerald-500 bg-emerald-50 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300"
                      : "border-slate-200 text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-200"
                  }`}
                >
                  <CheckCircle2 className="h-4 w-4" />
                  {activeCard.mastered ? "จำได้แล้ว ✓" : "ติ๊กจำได้แล้ว"}
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Add & Manage Cards */}
        <div className="space-y-4 lg:col-span-5">
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
            <div className="mb-3 flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <Layers className="h-5 w-5 text-teal-700 dark:text-teal-400" />
                <h2 className="text-sm font-bold text-slate-900 dark:text-slate-100">
                  เพิ่มการ์ดใหม่
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setShowImportBox((v) => !v)}
                className="inline-flex items-center gap-1 text-xs font-semibold text-teal-700 hover:underline dark:text-teal-400"
              >
                <Upload className="h-3.5 w-3.5" />
                นำเข้า CSV/ข้อความ
              </button>
            </div>

            {showImportBox ? (
              <div className="space-y-2.5">
                <textarea
                  rows={4}
                  value={importText}
                  onChange={(e) => setImportText(e.target.value)}
                  placeholder={"วางบรรทัดละ 1 การ์ด รูปแบบ คำถาม,เฉลย\nเช่น\nApple,แอปเปิล\nBanana,กล้วย"}
                  className="w-full rounded-xl border border-slate-300 bg-white p-2.5 font-mono text-xs text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
                />
                <button
                  type="button"
                  onClick={handleImportLines}
                  className="w-full rounded-xl bg-teal-700 py-2 text-xs font-semibold text-white hover:bg-teal-800"
                >
                  นำเข้าการ์ดทั้งหมด
                </button>
              </div>
            ) : (
              <div className="space-y-2.5">
                <input
                  type="text"
                  value={frontInput}
                  onChange={(e) => setFrontInput(e.target.value)}
                  placeholder="ด้านหน้า (คำศัพท์ / คำถาม)"
                  className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
                />
                <input
                  type="text"
                  value={backInput}
                  onChange={(e) => setBackInput(e.target.value)}
                  placeholder="ด้านหลัง (ความหมาย / เฉลย)"
                  className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
                />
                <button
                  type="button"
                  onClick={handleAddCard}
                  className="inline-flex w-full items-center justify-center gap-1.5 rounded-xl bg-teal-700 py-2 text-xs font-semibold text-white hover:bg-teal-800"
                >
                  <Plus className="h-4 w-4" />
                  เพิ่มการ์ดลงชุด
                </button>
              </div>
            )}

            {/* Deck list */}
            <div className="mt-4 max-h-56 space-y-1.5 overflow-auto border-t border-slate-200 pt-3 dark:border-slate-800">
              {cards.map((c, idx) => (
                <div
                  key={c.id}
                  className={`flex items-center justify-between gap-2 rounded-lg px-2.5 py-1.5 text-xs ${
                    idx === safeIndex
                      ? "bg-teal-50 font-semibold text-teal-900 dark:bg-teal-950/60 dark:text-teal-200"
                      : "text-slate-700 hover:bg-slate-50 dark:text-slate-300 dark:hover:bg-slate-800/60"
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => {
                      setCurrentIndex(idx);
                      setFlipped(false);
                    }}
                    className="min-w-0 flex-1 truncate text-left"
                  >
                    {c.mastered ? "✓ " : ""}
                    {c.front}
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDeleteCard(c.id)}
                    className="shrink-0 p-1 text-slate-400 hover:text-red-600"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </ToolShell>
  );
}
