"use client";

import { useEffect, useState } from "react";
import { Globe2 } from "lucide-react";
import { ToolShell } from "@/components/ToolShell";
import { convertWorldTime } from "@/lib/teenLifestyleCalc";

interface ZoneSpec {
  id: string;
  label: string;
  city: string;
  offsetHours: number;
  offsetLabel: string;
}

const ZONES: ZoneSpec[] = [
  { id: "th", label: "ไทย (ICT)", city: "กรุงเทพฯ", offsetHours: 7, offsetLabel: "UTC+7" },
  { id: "kr", label: "เกาหลีใต้ (KST)", city: "โซล", offsetHours: 9, offsetLabel: "UTC+9" },
  { id: "jp", label: "ญี่ปุ่น (JST)", city: "โตเกียว", offsetHours: 9, offsetLabel: "UTC+9" },
  { id: "uk", label: "อังกฤษ (GMT)", city: "ลอนดอน", offsetHours: 0, offsetLabel: "UTC+0" },
  { id: "us-est", label: "อเมริกาตะวันออก (EST)", city: "นิวยอร์ก", offsetHours: -5, offsetLabel: "UTC-5" },
  { id: "us-pst", label: "อเมริกาตะวันตก (PST)", city: "ลอสแอนเจลิส", offsetHours: -8, offsetLabel: "UTC-8" },
];

function formatLiveForOffset(nowMs: number, offsetHours: number): string {
  const dt = new Date(nowMs + offsetHours * 3_600_000);
  const hh = String(dt.getUTCHours()).padStart(2, "0");
  const mm = String(dt.getUTCMinutes()).padStart(2, "0");
  const ss = String(dt.getUTCSeconds()).padStart(2, "0");
  return `${hh}:${mm}:${ss}`;
}

export function WorldClockClient() {
  const [nowMs, setNowMs] = useState<number | null>(null);
  const [thaiDate, setThaiDate] = useState("2027-01-15");
  const [thaiTime, setThaiTime] = useState("16:00");

  useEffect(() => {
    const raf = window.requestAnimationFrame(() => setNowMs(Date.now()));
    const id = window.setInterval(() => setNowMs(Date.now()), 1000);
    return () => {
      window.cancelAnimationFrame(raf);
      window.clearInterval(id);
    };
  }, []);

  return (
    <ToolShell
      categoryLabel="ทำงาน & การเรียน"
      title="เทียบเวลาไทยกับต่างประเทศ (KST / JST / GMT / US)"
      description="ดูนาฬิกาเวลาจริงตอนนี้ พร้อมแปลงเวลาไทยเป็นประเทศปลายทางสำหรับเช็กเวลากดบัตรคอนเสิร์ต ปล่อย MV หรือประชุมข้ามทวีป"
      clientSideNote
    >
      <div className="space-y-6">
        {/* Live Clocks */}
        <div>
          <h2 className="mb-3 flex items-center gap-2 text-sm font-bold text-slate-900 dark:text-slate-100">
            <Globe2 className="h-4 w-4 text-teal-700 dark:text-teal-400" />
            เวลาจริงปัจจุบัน (Live World Clock)
          </h2>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {ZONES.map((z) => (
              <div
                key={z.id}
                className={`rounded-2xl border p-4 shadow-sm ${
                  z.id === "th"
                    ? "border-teal-300 bg-teal-50/70 dark:border-teal-700 dark:bg-teal-950/40"
                    : "border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900"
                }`}
              >
                <div className="flex items-center justify-between text-xs">
                  <span className="font-bold text-slate-800 dark:text-slate-200">
                    {z.label}
                  </span>
                  <span className="font-mono text-[11px] text-slate-500">
                    {z.offsetLabel}
                  </span>
                </div>
                <div className="mt-1.5 font-mono text-2xl font-bold text-teal-900 dark:text-teal-100">
                  {nowMs !== null
                    ? formatLiveForOffset(nowMs, z.offsetHours)
                    : "--:--:--"}
                </div>
                <div className="mt-0.5 text-[11px] text-slate-500 dark:text-slate-400">
                  {z.city}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Thai Time Converter */}
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
          <h2 className="mb-3 text-base font-bold text-slate-900 dark:text-slate-100">
            แปลงเวลานัดหมายจากเวลาไทย (UTC+7)
          </h2>
          <div className="mb-4 grid gap-3 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-xs font-semibold text-slate-700 dark:text-slate-300">
                วันที่ในไทย
              </label>
              <input
                type="date"
                value={thaiDate}
                onChange={(e) => setThaiDate(e.target.value)}
                className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold text-slate-700 dark:text-slate-300">
                เวลาในไทย (เช่น 16:00 น. = 18:00 KST ปล่อย MV เกาหลี)
              </label>
              <input
                type="time"
                value={thaiTime}
                onChange={(e) => setThaiTime(e.target.value)}
                className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2 font-mono text-sm font-bold text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
              />
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {ZONES.filter((z) => z.id !== "th").map((z) => {
              const converted = convertWorldTime(thaiDate, thaiTime, z.offsetHours);
              return (
                <div
                  key={z.id}
                  className="rounded-xl border border-slate-200 bg-slate-50/70 p-3.5 dark:border-slate-800 dark:bg-slate-800/50"
                >
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-bold text-slate-900 dark:text-slate-100">
                      {z.label}
                    </span>
                    <span
                      className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${
                        converted.dayShift === 0
                          ? "bg-teal-100 text-teal-800 dark:bg-teal-950 dark:text-teal-300"
                          : "bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300"
                      }`}
                    >
                      {converted.dayShiftLabel}
                    </span>
                  </div>
                  <div className="mt-1.5 font-mono text-2xl font-bold text-teal-800 dark:text-teal-300">
                    {converted.targetTimeHHMM}
                  </div>
                  <div className="text-[11px] text-slate-500 dark:text-slate-400">
                    วันที่ {converted.targetDateIso} ({z.offsetLabel})
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </ToolShell>
  );
}
