"use client";

import React, { useMemo, useState } from "react";
import { Dices, Users, Copy, Sparkles } from "lucide-react";
import { ToolShell } from "@/components/ToolShell";
import { useToast } from "@/components/Toast";
import { pickRandomItems, splitIntoTeams } from "@/lib/dailyLifeCalc";

type PickerMode = "winners" | "teams";

const LUNCH_PRESET = [
  "ข้าวกะเพราหมูกรอบไข่ดาว",
  "ก๋วยเตี๋ยวเรือน้ำตก",
  "ข้าวมันไก่ต้ม+ทอด",
  "ส้มตำไก่ย่างข้าวเหนียว",
  "ข้าวขาหมู",
  "ผัดไทยกุ้งสด",
  "ราดหน้าหมูหมัก",
  "ชาบู / สุกี้แห้ง",
].join("\n");

export function RandomPickerClient() {
  const { showToast } = useToast();

  const [mode, setMode] = useState<PickerMode>("winners");
  const [rawList, setRawList] = useState<string>(LUNCH_PRESET);
  const [count, setCount] = useState<number>(2);
  const [winners, setWinners] = useState<string[]>([]);
  const [teams, setTeams] = useState<string[][]>([]);

  const parsedItems = useMemo(
    () =>
      rawList
        .split(/\r?\n/)
        .map((s) => s.trim())
        .filter(Boolean),
    [rawList]
  );

  const handleRun = () => {
    if (parsedItems.length === 0) {
      showToast("กรุณากรอกรายชื่ออย่างน้อย 1 บรรทัดก่อนสุ่ม", "warning");
      return;
    }
    if (mode === "winners") {
      const picked = pickRandomItems(parsedItems, count);
      setWinners(picked);
      setTeams([]);
      showToast(`สุ่มผู้โชคดี ${picked.length} รายการเรียบร้อย!`, "success");
    } else {
      const grouped = splitIntoTeams(parsedItems, count);
      setTeams(grouped);
      setWinners([]);
      showToast(`แบ่งเป็น ${grouped.length} ทีมเรียบร้อย!`, "success");
    }
  };

  const handleCopyResult = async () => {
    let text = "";
    if (winners.length > 0) {
      text = `🎲 ผลการสุ่ม (${winners.length} รายการ):\n${winners
        .map((w, i) => `${i + 1}. ${w}`)
        .join("\n")}`;
    } else if (teams.length > 0) {
      text = teams
        .map(
          (members, idx) =>
            `ทีม ${idx + 1} (${members.length} คน): ${members.join(", ")}`
        )
        .join("\n");
    }
    if (!text) return;
    try {
      await navigator.clipboard.writeText(text);
      showToast("คัดลอกผลลัพธ์ลงคลิปบอร์ดแล้ว", "success");
    } catch {
      showToast("ไม่สามารถคัดลอกได้", "warning");
    }
  };

  return (
    <ToolShell
      categoryLabel="ทำงาน & การเรียน"
      title="สุ่มจับฉลาก & แบ่งกลุ่ม"
      description="วางรายชื่อบรรทัดละ 1 ชื่อเพื่อสุ่มผู้โชคดีไม่ซ้ำหรือแบ่งทีมอย่างสมดุลด้วย Web Crypto API (สุ่มจริงยุติธรรม 100%)"
    >
      <div className="grid gap-6 lg:grid-cols-12">
        <div className="lg:col-span-6 space-y-4">
          <div className="rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-xs space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-sm font-bold text-[#1E293B]">
                รายชื่อ / ตัวเลือก ({parsedItems.length} รายการ)
              </span>
              <button
                type="button"
                onClick={() => {
                  setRawList(LUNCH_PRESET);
                  showToast("โหลดพรีเซ็ต 'สุ่มเมนูข้าวเที่ยง' แล้ว", "info");
                }}
                className="inline-flex items-center gap-1 rounded-lg border border-[#99F6E4] bg-[#F0FDFA] px-2.5 py-1 text-xs font-bold text-[#0F766E] cursor-pointer"
              >
                <Sparkles className="h-3.5 w-3.5" />
                พรีเซ็ตเมนูข้าวเที่ยง
              </button>
            </div>

            <textarea
              rows={9}
              value={rawList}
              onChange={(e) => setRawList(e.target.value)}
              placeholder="พิมพ์รายชื่อบรรทัดละ 1 ชื่อ..."
              className="w-full rounded-xl border border-[#CBD5E1] p-3.5 text-sm leading-relaxed"
            />
          </div>
        </div>

        <div className="lg:col-span-6 space-y-4">
          <div className="rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-xs space-y-4">
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => setMode("winners")}
                className={`inline-flex items-center justify-center gap-1.5 rounded-xl border py-2.5 text-xs font-bold cursor-pointer ${
                  mode === "winners"
                    ? "border-[#0F766E] bg-[#0F766E] text-white"
                    : "border-[#E2E8F0] text-slate-600"
                }`}
              >
                <Dices className="h-4 w-4" />
                สุ่มผู้โชคดี (ไม่ซ้ำ)
              </button>
              <button
                type="button"
                onClick={() => setMode("teams")}
                className={`inline-flex items-center justify-center gap-1.5 rounded-xl border py-2.5 text-xs font-bold cursor-pointer ${
                  mode === "teams"
                    ? "border-[#0F766E] bg-[#0F766E] text-white"
                    : "border-[#E2E8F0] text-slate-600"
                }`}
              >
                <Users className="h-4 w-4" />
                แบ่งกลุ่ม / ทีม
              </button>
            </div>

            <div className="flex items-center gap-3">
              <label className="text-xs font-semibold text-slate-600 shrink-0">
                {mode === "winners" ? "จำนวนที่ต้องการสุ่ม:" : "จำนวนทีมที่ต้องการ:"}
              </label>
              <input
                type="number"
                min={1}
                max={Math.max(1, parsedItems.length)}
                value={count}
                onChange={(e) =>
                  setCount(Math.max(1, Number(e.target.value) || 1))
                }
                className="w-24 rounded-xl border border-[#CBD5E1] px-3 py-2 text-center text-sm font-bold text-[#0F766E]"
              />
              <button
                type="button"
                onClick={handleRun}
                className="flex-1 inline-flex items-center justify-center gap-2 rounded-xl bg-[#0F766E] px-5 py-2.5 text-sm font-bold text-white hover:bg-[#115E59] cursor-pointer"
              >
                <Dices className="h-4 w-4" />
                {mode === "winners" ? "สุ่มเลย!" : "แบ่งทีมเลย!"}
              </button>
            </div>

            {(winners.length > 0 || teams.length > 0) && (
              <div className="rounded-2xl border border-[#99F6E4] bg-[#F0FDFA] p-4 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-[#115E59]">
                    ผลลัพธ์การสุ่ม
                  </span>
                  <button
                    type="button"
                    onClick={handleCopyResult}
                    className="inline-flex items-center gap-1 text-xs font-bold text-[#0F766E] hover:underline cursor-pointer"
                  >
                    <Copy className="h-3.5 w-3.5" />
                    คัดลอกผล
                  </button>
                </div>

                {winners.length > 0 && (
                  <ol className="space-y-2">
                    {winners.map((w, i) => (
                      <li
                        key={`${w}-${i}`}
                        className="rounded-xl bg-white border border-[#99F6E4] px-3.5 py-2.5 text-sm font-bold text-[#0F766E]"
                      >
                        {i + 1}. {w}
                      </li>
                    ))}
                  </ol>
                )}

                {teams.length > 0 && (
                  <div className="grid gap-2.5 sm:grid-cols-2">
                    {teams.map((members, idx) => (
                      <div
                        key={idx}
                        className="rounded-xl bg-white border border-[#99F6E4] p-3 text-xs space-y-1"
                      >
                        <p className="font-bold text-[#0F766E]">
                          ทีมที่ {idx + 1} ({members.length} คน)
                        </p>
                        <ul className="list-disc pl-4 text-slate-700 space-y-0.5">
                          {members.map((m, i) => (
                            <li key={`${m}-${i}`}>{m}</li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </ToolShell>
  );
}
