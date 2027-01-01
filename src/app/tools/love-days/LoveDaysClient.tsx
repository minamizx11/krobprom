"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Download, Heart } from "lucide-react";
import { ToolShell } from "@/components/ToolShell";
import { useToast } from "@/components/Toast";
import { calculateLoveDays } from "@/lib/teenLifestyleCalc";

type CardTheme = "teal" | "rose" | "cream";

function getTodayIsoLocal(): string {
  const d = new Date();
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

export function LoveDaysClient() {
  const { showToast } = useToast();
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  const [nameA, setNameA] = useState("มิน");
  const [nameB, setNameB] = useState("บีม");
  const [startDate, setStartDate] = useState("2025-02-14");
  const [todayIso, setTodayIso] = useState("2027-01-01");
  const [note, setNote] = useState("ขอบคุณที่อยู่ข้างกันเสมอนะ");
  const [theme, setTheme] = useState<CardTheme>("teal");

  useEffect(() => {
    const raf = window.requestAnimationFrame(() => {
      setTodayIso(getTodayIsoLocal());
    });
    return () => window.cancelAnimationFrame(raf);
  }, []);

  const result = useMemo(
    () => calculateLoveDays(startDate, todayIso),
    [startDate, todayIso]
  );

  // Draw Story card onto preview canvas
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const w = 1080;
    const h = 1350;
    canvas.width = w;
    canvas.height = h;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    // Background gradient
    const grad = ctx.createLinearGradient(0, 0, w, h);
    if (theme === "rose") {
      grad.addColorStop(0, "#FFF1F2");
      grad.addColorStop(1, "#FFE4E6");
    } else if (theme === "cream") {
      grad.addColorStop(0, "#FFFBEB");
      grad.addColorStop(1, "#FEF3C7");
    } else {
      grad.addColorStop(0, "#0F766E");
      grad.addColorStop(1, "#0F172A");
    }
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);

    const isDarkCard = theme === "teal";
    const mainText = isDarkCard ? "#FFFFFF" : "#1E293B";
    const subText = isDarkCard ? "#CCFBF1" : "#475569";
    const accent = theme === "rose" ? "#E11D48" : "#D97706";

    // Inner decorative border
    ctx.strokeStyle = isDarkCard ? "rgba(255,255,255,0.22)" : "rgba(15,23,42,0.12)";
    ctx.lineWidth = 4;
    ctx.strokeRect(56, 56, w - 112, h - 112);

    ctx.textAlign = "center";

    // Top badge
    ctx.fillStyle = accent;
    ctx.font = "700 34px sans-serif";
    ctx.fillText("OUR LOVE JOURNEY", w / 2, 180);

    // Couple names
    ctx.fillStyle = mainText;
    ctx.font = "700 68px sans-serif";
    ctx.fillText(
      `${nameA.trim() || "A"}  ♥  ${nameB.trim() || "B"}`,
      w / 2,
      300,
      w - 160
    );

    // Big days count
    ctx.fillStyle = accent;
    ctx.font = "800 200px sans-serif";
    ctx.fillText(result.totalDays.toLocaleString("en-US"), w / 2, 620);

    ctx.fillStyle = mainText;
    ctx.font = "700 52px sans-serif";
    ctx.fillText("DAYS TOGETHER", w / 2, 705);

    // Breakdown pill
    ctx.fillStyle = subText;
    ctx.font = "600 40px sans-serif";
    ctx.fillText(
      `${result.years} ปี  •  ${result.months} เดือน  •  ${result.days} วัน`,
      w / 2,
      815
    );

    // Since date
    ctx.font = "500 32px sans-serif";
    ctx.fillText(`Since ${startDate}`, w / 2, 885);

    // Note
    if (note.trim()) {
      ctx.fillStyle = mainText;
      ctx.font = "500 36px sans-serif";
      ctx.fillText(`“${note.trim()}”`, w / 2, 1040, w - 180);
    }

    // Next milestone
    ctx.fillStyle = subText;
    ctx.font = "600 30px sans-serif";
    ctx.fillText(
      `Next: ${result.nextMilestoneLabel} (อีก ${result.daysUntilMilestone} วัน)`,
      w / 2,
      1180,
      w - 180
    );

    ctx.font = "500 24px sans-serif";
    ctx.globalAlpha = 0.7;
    ctx.fillText("Made with KrobProm (Client-side 100%)", w / 2, 1255);
    ctx.globalAlpha = 1;
  }, [nameA, nameB, startDate, note, theme, result]);

  useEffect(() => {
    const canvas = canvasRef.current;
    return () => {
      if (canvas) {
        canvas.width = 0;
        canvas.height = 0;
      }
    };
  }, []);

  const handleDownload = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    canvas.toBlob((blob) => {
      if (!blob) {
        showToast("ไม่สามารถสร้างไฟล์ PNG ได้", "warning");
        return;
      }
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `love-days-${result.totalDays}d.png`;
      a.click();
      window.setTimeout(() => URL.revokeObjectURL(url), 1000);
      showToast("ดาวน์โหลดการ์ดครบรอบ PNG แล้ว", "success");
    }, "image/png");
  };

  return (
    <ToolShell
      categoryLabel="สิทธิ & คุ้มครองผู้บริโภค"
      title="นับวันคบกัน & การ์ดครบรอบลง Story"
      description="คำนวณจำนวนวันที่คบกัน นับถอยหลังวันครบรอบสำคัญ และสร้างการ์ด PNG ลง IG Story ในเครื่อง 100%"
      clientSideNote
    >
      <div className="grid gap-6 lg:grid-cols-12">
        <div className="space-y-4 lg:col-span-6">
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
            <div className="mb-4 flex items-center gap-2">
              <Heart className="h-5 w-5 text-rose-500" />
              <h2 className="text-base font-semibold text-slate-900 dark:text-slate-100">
                ข้อมูลคู่รักของคุณ
              </h2>
            </div>

            <div className="space-y-3.5">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="mb-1 block text-xs font-semibold text-slate-700 dark:text-slate-300">
                    ชื่อเล่นคนที่ 1
                  </label>
                  <input
                    type="text"
                    value={nameA}
                    onChange={(e) => setNameA(e.target.value)}
                    className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-semibold text-slate-700 dark:text-slate-300">
                    ชื่อเล่นคนที่ 2
                  </label>
                  <input
                    type="text"
                    value={nameB}
                    onChange={(e) => setNameB(e.target.value)}
                    className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
                  />
                </div>
              </div>

              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-700 dark:text-slate-300">
                  วันเริ่มต้นคบกัน
                </label>
                <input
                  type="date"
                  value={startDate}
                  onChange={(e) => setStartDate(e.target.value)}
                  className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
                />
              </div>

              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-700 dark:text-slate-300">
                  ข้อความสั้นๆ บนการ์ด
                </label>
                <input
                  type="text"
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
                />
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-semibold text-slate-700 dark:text-slate-300">
                  โทนสีการ์ด Story
                </label>
                <div className="grid grid-cols-3 gap-2">
                  {(
                    [
                      { id: "teal", label: "Deep Teal" },
                      { id: "rose", label: "Rose Blush" },
                      { id: "cream", label: "Warm Cream" },
                    ] as const
                  ).map((t) => (
                    <button
                      key={t.id}
                      type="button"
                      onClick={() => setTheme(t.id)}
                      className={`rounded-xl border px-3 py-2 text-xs font-semibold transition ${
                        theme === t.id
                          ? "border-teal-600 bg-teal-50 text-teal-800 dark:border-teal-500 dark:bg-teal-950/70 dark:text-teal-200"
                          : "border-slate-200 text-slate-700 dark:border-slate-700 dark:text-slate-300"
                      }`}
                    >
                      {t.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-teal-200 bg-teal-50/70 p-5 dark:border-teal-800 dark:bg-teal-950/40">
            <div className="text-xs font-semibold text-teal-800 dark:text-teal-300">
              {result.isFuture ? "กำลังนับถอยหลังสู่วันเริ่มคบ" : "คบกันมาแล้วทั้งหมด"}
            </div>
            <div className="mt-1 text-3xl font-bold text-teal-900 dark:text-teal-100">
              {result.totalDays.toLocaleString("th-TH")} วัน
            </div>
            <p className="mt-1 text-xs text-slate-700 dark:text-slate-300">
              ({result.years} ปี {result.months} เดือน {result.days} วัน) • ถัดไป:{" "}
              <span className="font-bold text-amber-700 dark:text-amber-400">
                {result.nextMilestoneLabel}
              </span>{" "}
              (อีก {result.daysUntilMilestone} วัน — {result.nextMilestoneDateIso})
            </p>
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm lg:col-span-6 dark:border-slate-800 dark:bg-slate-900">
          <div className="mb-3 flex items-center justify-between gap-2">
            <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
              พรีวิวการ์ดครบรอบ (4:5 / Story)
            </h3>
            <button
              type="button"
              onClick={handleDownload}
              className="inline-flex items-center gap-1.5 rounded-xl bg-teal-700 px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-teal-800"
            >
              <Download className="h-4 w-4" />
              ดาวน์โหลด PNG
            </button>
          </div>
          <div className="keep-light flex justify-center rounded-xl border border-slate-200 bg-slate-100 p-4">
            <canvas
              ref={canvasRef}
              className="max-h-[460px] w-auto rounded-xl shadow-md"
            />
          </div>
        </div>
      </div>
    </ToolShell>
  );
}
