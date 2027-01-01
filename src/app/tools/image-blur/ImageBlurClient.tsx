"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { EyeOff, Upload, Download, Undo2, Trash2 } from "lucide-react";
import { ToolShell } from "@/components/ToolShell";
import { useToast } from "@/components/Toast";

type CensorMode = "pixelate" | "blur";

interface CensorBox {
  x: number;
  y: number;
  w: number;
  h: number;
  mode: CensorMode;
  strength: number;
}

const ALLOWED_TYPES = ["image/jpeg", "image/png", "image/webp"];
const MAX_BYTES = 15 * 1024 * 1024;

export function ImageBlurClient() {
  const { showToast } = useToast();
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  const [img, setImg] = useState<HTMLImageElement | null>(null);
  const [fileName, setFileName] = useState<string>("");
  const [mode, setMode] = useState<CensorMode>("pixelate");
  const [strength, setStrength] = useState<number>(18);
  const [boxes, setBoxes] = useState<CensorBox[]>([]);
  const [draftBox, setDraftBox] = useState<CensorBox | null>(null);
  const dragStartRef = useRef<{ x: number; y: number } | null>(null);

  const renderCanvas = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas || !img) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const maxDim = 1400;
    const scale = Math.min(1, maxDim / Math.max(img.naturalWidth, img.naturalHeight));
    const w = Math.max(1, Math.round(img.naturalWidth * scale));
    const h = Math.max(1, Math.round(img.naturalHeight * scale));

    canvas.width = w;
    canvas.height = h;
    ctx.drawImage(img, 0, 0, w, h);

    const allBoxes = draftBox ? [...boxes, draftBox] : boxes;

    for (const box of allBoxes) {
      const rx = Math.max(0, Math.round(Math.min(box.x, box.x + box.w)));
      const ry = Math.max(0, Math.round(Math.min(box.y, box.y + box.h)));
      const rw = Math.min(w - rx, Math.round(Math.abs(box.w)));
      const rh = Math.min(h - ry, Math.round(Math.abs(box.h)));
      if (rw < 4 || rh < 4) continue;

      if (box.mode === "pixelate") {
        const blockSize = Math.max(4, box.strength);
        const smallW = Math.max(1, Math.round(rw / blockSize));
        const smallH = Math.max(1, Math.round(rh / blockSize));

        const temp = document.createElement("canvas");
        temp.width = smallW;
        temp.height = smallH;
        const tCtx = temp.getContext("2d");
        if (tCtx) {
          tCtx.drawImage(canvas, rx, ry, rw, rh, 0, 0, smallW, smallH);
          ctx.save();
          ctx.imageSmoothingEnabled = false;
          ctx.drawImage(temp, 0, 0, smallW, smallH, rx, ry, rw, rh);
          ctx.restore();
        }
        temp.width = 0;
        temp.height = 0;
      } else {
        ctx.save();
        ctx.beginPath();
        ctx.rect(rx, ry, rw, rh);
        ctx.clip();
        ctx.filter = `blur(${Math.max(4, box.strength)}px)`;
        ctx.drawImage(img, 0, 0, w, h);
        ctx.restore();
      }
    }

    // Draw dashed guide for active draft box
    if (draftBox) {
      ctx.save();
      ctx.strokeStyle = "#0F766E";
      ctx.lineWidth = 2;
      ctx.setLineDash([6, 4]);
      ctx.strokeRect(draftBox.x, draftBox.y, draftBox.w, draftBox.h);
      ctx.restore();
    }
  }, [img, boxes, draftBox]);

  useEffect(() => {
    renderCanvas();
  }, [renderCanvas]);

  const getCanvasPoint = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return { x: 0, y: 0 };
    const rect = canvas.getBoundingClientRect();
    return {
      x: ((e.clientX - rect.left) / rect.width) * canvas.width,
      y: ((e.clientY - rect.top) / rect.height) * canvas.height,
    };
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!img) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    const pt = getCanvasPoint(e);
    dragStartRef.current = pt;
    setDraftBox({ x: pt.x, y: pt.y, w: 0, h: 0, mode, strength });
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!dragStartRef.current) return;
    const pt = getCanvasPoint(e);
    setDraftBox({
      x: dragStartRef.current.x,
      y: dragStartRef.current.y,
      w: pt.x - dragStartRef.current.x,
      h: pt.y - dragStartRef.current.y,
      mode,
      strength,
    });
  };

  const handlePointerUp = () => {
    if (!dragStartRef.current) return;
    dragStartRef.current = null;
    if (draftBox && Math.abs(draftBox.w) >= 6 && Math.abs(draftBox.h) >= 6) {
      setBoxes((prev) => [...prev, draftBox]);
    }
    setDraftBox(null);
  };

  const handleUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;
    if (!ALLOWED_TYPES.includes(file.type)) {
      showToast("รองรับเฉพาะ JPG, PNG หรือ WebP เท่านั้น", "warning");
      return;
    }
    if (file.size > MAX_BYTES) {
      showToast("ขนาดไฟล์เกิน 15 MB", "warning");
      return;
    }

    const url = URL.createObjectURL(file);
    const el = new window.Image();
    el.onload = () => {
      URL.revokeObjectURL(url);
      setImg(el);
      setFileName(file.name);
      setBoxes([]);
      showToast("โหลดรูปแล้ว ลากเมาส์หรือนิ้วบนภาพเพื่อเซ็นเซอร์ได้เลย", "success");
    };
    el.onerror = () => {
      URL.revokeObjectURL(url);
      showToast("ไม่สามารถอ่านรูปภาพนี้ได้", "warning");
    };
    el.src = url;
  };

  const handleDownload = () => {
    const canvas = canvasRef.current;
    if (!canvas || !img) return;
    canvas.toBlob(
      (blob) => {
        if (!blob) return;
        const url = URL.createObjectURL(blob);
        const link = document.createElement("a");
        const base = fileName.replace(/\.[^.]+$/, "") || "censored";
        link.download = `${base}-censored.png`;
        link.href = url;
        link.click();
        window.setTimeout(() => URL.revokeObjectURL(url), 1000);
        showToast("ดาวน์โหลดภาพที่เซ็นเซอร์แล้ว (PNG) เรียบร้อย!", "success");
      },
      "image/png"
    );
  };

  return (
    <ToolShell
      categoryLabel="รูปภาพ & ไฟล์"
      title="เบลอ / เซ็นเซอร์จุดสำคัญบนรูป"
      description="ลากเมาส์หรือนิ้ววาดกรอบสี่เหลี่ยมเพื่อทำโมเสก (Pixelate) หรือเบลอปิดใบหน้า ทะเบียนรถ เลขบัญชี และข้อมูลส่วนตัวก่อนแชร์ ประมวลผลในเบราว์เซอร์ 100%"
    >
      <div className="grid gap-6 lg:grid-cols-12">
        <div className="lg:col-span-8">
          <div className="rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-xs space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2 text-sm font-bold text-[#1E293B]">
                <EyeOff className="h-4 w-4 text-[#0F766E]" />
                <span>
                  {img
                    ? `ลากกรอบบนภาพเพื่อเซ็นเซอร์ (${boxes.length} จุด)`
                    : "อัปโหลดรูปเพื่อเริ่มเซ็นเซอร์"}
                </span>
              </div>
              <input
                type="file"
                accept="image/jpeg,image/png,image/webp"
                onChange={handleUpload}
                id="blur-upload"
                className="hidden"
              />
              <label
                htmlFor="blur-upload"
                className="inline-flex items-center gap-1.5 rounded-xl bg-[#0F766E] px-4 py-2 text-xs font-semibold text-white hover:bg-[#115E59] cursor-pointer"
              >
                <Upload className="h-4 w-4" />
                {img ? "เปลี่ยนรูป" : "เลือกรูปจากเครื่อง"}
              </label>
            </div>

            {!img ? (
              <label
                htmlFor="blur-upload"
                className="flex flex-col items-center justify-center rounded-2xl border-2 border-dashed border-[#CBD5E1] bg-[#F8FAFC] p-12 text-center hover:border-[#0F766E] cursor-pointer"
              >
                <EyeOff className="h-10 w-10 text-slate-400" />
                <p className="mt-3 text-sm font-bold text-[#1E293B]">
                  คลิกเพื่อเลือกรูปภาพที่ต้องการเบลอหรือทำโมเสก
                </p>
                <p className="mt-1 text-xs text-slate-500">
                  รองรับ JPG, PNG, WebP (≤ 15 MB) • Zero Upload 100%
                </p>
              </label>
            ) : (
              <div className="flex justify-center overflow-hidden rounded-xl border border-[#CBD5E1] bg-slate-100 p-2">
                <canvas
                  ref={canvasRef}
                  onPointerDown={handlePointerDown}
                  onPointerMove={handlePointerMove}
                  onPointerUp={handlePointerUp}
                  onPointerCancel={handlePointerUp}
                  className="max-h-[32rem] w-auto max-w-full touch-none cursor-crosshair rounded-lg shadow-xs"
                  aria-label="พื้นที่ลากกรอบเซ็นเซอร์ภาพ"
                />
              </div>
            )}
          </div>
        </div>

        <div className="lg:col-span-4">
          <div className="rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-xs space-y-5">
            <h2 className="text-base font-bold text-[#1E293B] border-b border-[#E2E8F0] pb-3">
              รูปแบบการเซ็นเซอร์
            </h2>

            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => setMode("pixelate")}
                className={`rounded-xl border py-2.5 text-xs font-bold cursor-pointer ${
                  mode === "pixelate"
                    ? "border-[#0F766E] bg-[#0F766E] text-white"
                    : "border-[#E2E8F0] text-slate-600"
                }`}
              >
                โมเสก (Pixelate)
              </button>
              <button
                type="button"
                onClick={() => setMode("blur")}
                className={`rounded-xl border py-2.5 text-xs font-bold cursor-pointer ${
                  mode === "blur"
                    ? "border-[#0F766E] bg-[#0F766E] text-white"
                    : "border-[#E2E8F0] text-slate-600"
                }`}
              >
                เบลอ (Blur)
              </button>
            </div>

            <div>
              <div className="flex justify-between text-xs font-semibold text-slate-600 mb-1">
                <label htmlFor="blur-strength">ความเข้มการเซ็นเซอร์</label>
                <span className="text-[#0F766E]">{strength}</span>
              </div>
              <input
                id="blur-strength"
                type="range"
                min={8}
                max={40}
                value={strength}
                onChange={(e) => setStrength(Number(e.target.value))}
                className="w-full cursor-pointer"
              />
            </div>

            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                disabled={boxes.length === 0}
                onClick={() => setBoxes((prev) => prev.slice(0, -1))}
                className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-[#E2E8F0] py-2.5 text-xs font-bold text-slate-600 hover:bg-slate-50 disabled:opacity-40 cursor-pointer"
              >
                <Undo2 className="h-4 w-4" />
                ย้อนกลับ (Undo)
              </button>
              <button
                type="button"
                disabled={boxes.length === 0}
                onClick={() => setBoxes([])}
                className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-[#FDE68A] bg-[#FFFBEB] py-2.5 text-xs font-bold text-[#B45309] disabled:opacity-40 cursor-pointer"
              >
                <Trash2 className="h-4 w-4" />
                ล้างทั้งหมด
              </button>
            </div>

            <button
              type="button"
              onClick={handleDownload}
              disabled={!img}
              className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-[#0F766E] px-5 py-3 text-sm font-bold text-white shadow-xs hover:bg-[#115E59] disabled:opacity-50 cursor-pointer"
            >
              <Download className="h-4 w-4" />
              ดาวน์โหลดภาพ (PNG)
            </button>
          </div>
        </div>
      </div>
    </ToolShell>
  );
}
