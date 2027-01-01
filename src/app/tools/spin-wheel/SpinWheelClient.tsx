"use client";

import { useEffect, useRef, useState } from "react";
import { Disc3, Play, Plus, Trash2, Trophy } from "lucide-react";
import { ToolShell } from "@/components/ToolShell";
import { useToast } from "@/components/Toast";

const WHEEL_COLORS = [
  "#0F766E",
  "#D97706",
  "#0284C7",
  "#E11D48",
  "#059669",
  "#7C3AED",
  "#EA580C",
  "#0D9488",
];

const PRESETS: Array<{ label: string; items: string[] }> = [
  {
    label: "วันนี้กินอะไรดี",
    items: ["กะเพราหมูกรอบ", "ชาบูหม่าล่า", "ข้าวมันไก่", "ส้มตำไก่ย่าง", "ราเมง", "หมูกระทะ"],
  },
  {
    label: "ใครเลี้ยงชาบู",
    items: ["คนที่มาสายสุด", "คนตั้งวงล้อ", "หารเท่ากัน", "คนที่แบตเหลือน้อยสุด", "เป่ายิ้งฉุบตัดสิน"],
  },
  {
    label: "ดูหนังแนวไหน",
    items: ["แอคชั่นมันส์ๆ", "ผี / สยองขวัญ", "รอมคอมหวานๆ", "อนิเมะญี่ปุ่น", "ซีรีส์เกาหลี", "สืบสวนสอบสวน"],
  },
  {
    label: "กิจกรรมวันหยุด",
    items: ["คาเฟ่ฮอปปิ้ง", "นอนดูซีรีส์อยู่บ้าน", "เดินห้างช้อปปิ้ง", "ออกกำลังกาย", "ไปทะเลไปเช้าเย็นกลับ", "เล่นบอร์ดเกม"],
  },
];

function drawWheel(
  canvas: HTMLCanvasElement,
  items: string[],
  angleRad: number
) {
  const size = 460;
  if (canvas.width !== size || canvas.height !== size) {
    canvas.width = size;
    canvas.height = size;
  }
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  ctx.clearRect(0, 0, size, size);
  const cx = size / 2;
  const cy = size / 2;
  const radius = size / 2 - 22;
  const count = Math.max(1, items.length);
  const arc = (Math.PI * 2) / count;

  for (let i = 0; i < count; i++) {
    const startAngle = angleRad + i * arc;
    const endAngle = startAngle + arc;

    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.arc(cx, cy, radius, startAngle, endAngle);
    ctx.closePath();
    ctx.fillStyle = WHEEL_COLORS[i % WHEEL_COLORS.length];
    ctx.fill();
    ctx.strokeStyle = "#FFFFFF";
    ctx.lineWidth = 3;
    ctx.stroke();

    // Label
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(startAngle + arc / 2);
    ctx.textAlign = "right";
    ctx.textBaseline = "middle";
    ctx.fillStyle = "#FFFFFF";
    ctx.font = "700 17px sans-serif";
    const label = items[i] ?? "";
    const clipped = label.length > 14 ? label.slice(0, 13) + "…" : label;
    ctx.fillText(clipped, radius - 18, 0);
    ctx.restore();
  }

  // Center hub
  ctx.beginPath();
  ctx.arc(cx, cy, 24, 0, Math.PI * 2);
  ctx.fillStyle = "#FFFFFF";
  ctx.fill();
  ctx.strokeStyle = "#0F172A";
  ctx.lineWidth = 4;
  ctx.stroke();

  // Top pointer triangle
  ctx.beginPath();
  ctx.moveTo(cx - 14, 8);
  ctx.lineTo(cx + 14, 8);
  ctx.lineTo(cx, 36);
  ctx.closePath();
  ctx.fillStyle = "#0F172A";
  ctx.fill();
  ctx.strokeStyle = "#FFFFFF";
  ctx.lineWidth = 2;
  ctx.stroke();
}

export function SpinWheelClient() {
  const { showToast } = useToast();
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const angleRef = useRef(0);
  const rafRef = useRef<number | null>(null);

  const [items, setItems] = useState<string[]>(PRESETS[0].items);
  const [newItem, setNewItem] = useState("");
  const [isSpinning, setIsSpinning] = useState(false);
  const [winner, setWinner] = useState<string | null>(null);

  useEffect(() => {
    if (canvasRef.current) {
      drawWheel(canvasRef.current, items, angleRef.current);
    }
  }, [items]);

  useEffect(() => {
    const canvas = canvasRef.current;
    return () => {
      if (rafRef.current !== null) {
        window.cancelAnimationFrame(rafRef.current);
      }
      if (canvas) {
        canvas.width = 0;
        canvas.height = 0;
      }
    };
  }, []);

  const handleSpin = () => {
    if (isSpinning || items.length < 2) {
      if (items.length < 2) {
        showToast("ต้องมีอย่างน้อย 2 ตัวเลือกเพื่อหมุนวงล้อ", "warning");
      }
      return;
    }

    setIsSpinning(true);
    setWinner(null);

    const startAngle = angleRef.current;
    const extraTurns = (5 + Math.random() * 4) * Math.PI * 2;
    const targetAngle = startAngle + extraTurns;
    const durationMs = 4200;
    const startTime = performance.now();

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const t = Math.min(1, elapsed / durationMs);
      // Cubic ease-out deceleration
      const eased = 1 - Math.pow(1 - t, 3);
      const currentAngle = startAngle + (targetAngle - startAngle) * eased;
      angleRef.current = currentAngle;

      if (canvasRef.current) {
        drawWheel(canvasRef.current, items, currentAngle);
      }

      if (t < 1) {
        rafRef.current = window.requestAnimationFrame(tick);
      } else {
        rafRef.current = null;
        // Pointer is at -PI/2 (top)
        const arc = (Math.PI * 2) / items.length;
        const normalized =
          ((-Math.PI / 2 - currentAngle) % (Math.PI * 2) + Math.PI * 2) %
          (Math.PI * 2);
        const winningIdx = Math.floor(normalized / arc) % items.length;
        const picked = items[winningIdx];
        setWinner(picked);
        setIsSpinning(false);
        showToast(`ผลลัพธ์วงล้อ: ${picked}!`, "success");
      }
    };

    rafRef.current = window.requestAnimationFrame(tick);
  };

  const handleAddItem = () => {
    const trimmed = newItem.trim();
    if (!trimmed) return;
    if (items.length >= 16) {
      showToast("ใส่ได้สูงสุด 16 ตัวเลือก", "warning");
      return;
    }
    setItems([...items, trimmed]);
    setNewItem("");
  };

  return (
    <ToolShell
      categoryLabel="ทำงาน & การเรียน"
      title="วงล้อสุ่มเสี่ยงทาย (Spin the Wheel)"
      description="หมุนวงล้อสุ่มจริงพร้อมแรงเฉื่อยชะลอหยุด เลือกพรีเซ็ตยอดฮิตหรือเพิ่มตัวเลือกเองได้ทันที"
      clientSideNote
    >
      <div className="space-y-5">
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs font-semibold text-slate-600 dark:text-slate-400">
            พรีเซ็ตยอดฮิต:
          </span>
          {PRESETS.map((p) => (
            <button
              key={p.label}
              type="button"
              disabled={isSpinning}
              onClick={() => {
                setItems(p.items);
                setWinner(null);
              }}
              className="rounded-xl border border-teal-200 bg-teal-50 px-3 py-1.5 text-xs font-semibold text-teal-800 transition hover:bg-teal-100 disabled:opacity-50 dark:border-teal-800 dark:bg-teal-950/60 dark:text-teal-200"
            >
              {p.label}
            </button>
          ))}
        </div>

        <div className="grid gap-6 lg:grid-cols-12">
          <div className="flex flex-col items-center rounded-2xl border border-slate-200 bg-white p-5 shadow-sm lg:col-span-7 dark:border-slate-800 dark:bg-slate-900">
            <canvas
              ref={canvasRef}
              className="max-w-full"
              style={{ width: "min(380px, 100%)", height: "auto" }}
            />

            <button
              type="button"
              onClick={handleSpin}
              disabled={isSpinning || items.length < 2}
              className="mt-4 inline-flex items-center gap-2 rounded-2xl bg-teal-700 px-8 py-3 text-base font-bold text-white shadow-md transition hover:bg-teal-800 disabled:opacity-50"
            >
              <Play className="h-5 w-5" />
              {isSpinning ? "กำลังหมุนวงล้อ..." : "หมุนวงล้อสุ่ม!"}
            </button>

            {winner && (
              <div className="mt-4 flex items-center gap-2 rounded-2xl border border-amber-300 bg-amber-50 px-5 py-3 text-base font-bold text-amber-900 dark:border-amber-700 dark:bg-amber-950/40 dark:text-amber-200">
                <Trophy className="h-5 w-5 text-amber-600" />
                ผลลัพธ์ที่ได้คือ: {winner}
              </div>
            )}
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm lg:col-span-5 dark:border-slate-800 dark:bg-slate-900">
            <div className="mb-3 flex items-center gap-2">
              <Disc3 className="h-5 w-5 text-teal-700 dark:text-teal-400" />
              <h2 className="text-sm font-bold text-slate-900 dark:text-slate-100">
                ตัวเลือกบนวงล้อ ({items.length}/16)
              </h2>
            </div>

            <div className="mb-3 flex gap-2">
              <input
                type="text"
                value={newItem}
                onChange={(e) => setNewItem(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") handleAddItem();
                }}
                placeholder="เพิ่มตัวเลือกใหม่..."
                className="flex-1 rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
              />
              <button
                type="button"
                onClick={handleAddItem}
                disabled={isSpinning}
                className="inline-flex items-center gap-1 rounded-xl bg-teal-700 px-3 py-2 text-xs font-semibold text-white hover:bg-teal-800 disabled:opacity-50"
              >
                <Plus className="h-4 w-4" />
                เพิ่ม
              </button>
            </div>

            <div className="max-h-72 space-y-1.5 overflow-auto">
              {items.map((item, idx) => (
                <div
                  key={`${item}-${idx}`}
                  className="flex items-center justify-between rounded-xl border border-slate-200 bg-slate-50/70 px-3 py-2 text-xs dark:border-slate-800 dark:bg-slate-800/50"
                >
                  <div className="flex items-center gap-2">
                    <span
                      className="h-3 w-3 rounded-full"
                      style={{
                        backgroundColor: WHEEL_COLORS[idx % WHEEL_COLORS.length],
                      }}
                    />
                    <span className="font-medium text-slate-800 dark:text-slate-200">
                      {item}
                    </span>
                  </div>
                  <button
                    type="button"
                    disabled={isSpinning || items.length <= 2}
                    onClick={() =>
                      setItems(items.filter((_, i) => i !== idx))
                    }
                    className="p-1 text-slate-400 hover:text-red-600 disabled:opacity-30"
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
