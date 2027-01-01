"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import {
  GalleryVerticalEnd,
  Upload,
  ArrowUp,
  ArrowDown,
  Trash2,
  Download,
} from "lucide-react";
import { ToolShell } from "@/components/ToolShell";
import { useToast } from "@/components/Toast";
import { computeStitchLayout, reorderPages } from "@/lib/mediaUtils";

const ALLOWED_TYPES = ["image/jpeg", "image/png", "image/webp"];
const MAX_FILES = 15;
const MAX_BYTES = 15 * 1024 * 1024;

interface StitchItem {
  id: string;
  file: File;
  previewUrl: string;
  img: HTMLImageElement;
}

export function ImageStitchClient() {
  const { showToast } = useToast();
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const itemsRef = useRef<StitchItem[]>([]);

  const [items, setItems] = useState<StitchItem[]>([]);
  const [direction, setDirection] = useState<"vertical" | "horizontal">("vertical");
  const [gap, setGap] = useState<number>(12);
  const [bgColor, setBgColor] = useState<string>("#FFFFFF");

  useEffect(() => {
    itemsRef.current = items;
  }, [items]);

  useEffect(() => {
    return () => {
      itemsRef.current.forEach((it) => URL.revokeObjectURL(it.previewUrl));
    };
  }, []);

  const renderStitch = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas || items.length === 0) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const layout = computeStitchLayout(
      items.map((it) => ({
        width: it.img.naturalWidth,
        height: it.img.naturalHeight,
      })),
      direction,
      gap
    );

    // Cap max dimension at 4096px for mobile browser memory safety
    const scale = Math.min(1, 4096 / Math.max(layout.totalWidth, layout.totalHeight, 1));
    canvas.width = Math.max(1, Math.round(layout.totalWidth * scale));
    canvas.height = Math.max(1, Math.round(layout.totalHeight * scale));

    ctx.fillStyle = bgColor;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    layout.placements.forEach((pl, i) => {
      ctx.drawImage(
        items[i].img,
        Math.round(pl.x * scale),
        Math.round(pl.y * scale),
        Math.round(pl.width * scale),
        Math.round(pl.height * scale)
      );
    });
  }, [items, direction, gap, bgColor]);

  useEffect(() => {
    renderStitch();
  }, [renderStitch]);

  const handleAddFiles = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files ?? []);
    e.target.value = "";
    if (files.length === 0) return;

    const slots = MAX_FILES - items.length;
    if (slots <= 0) {
      showToast(`ต่อรูปได้สูงสุด ${MAX_FILES} รูปต่อครั้ง`, "warning");
      return;
    }

    const loaded: StitchItem[] = [];
    for (const file of files.slice(0, slots)) {
      if (!ALLOWED_TYPES.includes(file.type) || file.size > MAX_BYTES) continue;
      const previewUrl = URL.createObjectURL(file);
      try {
        const img = await new Promise<HTMLImageElement>((resolve, reject) => {
          const el = new window.Image();
          el.onload = () => resolve(el);
          el.onerror = () => reject(new Error("load error"));
          el.src = previewUrl;
        });
        loaded.push({
          id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
          file,
          previewUrl,
          img,
        });
      } catch {
        URL.revokeObjectURL(previewUrl);
      }
    }

    if (loaded.length > 0) {
      setItems((prev) => [...prev, ...loaded]);
      showToast(`เพิ่มรูปภาพ ${loaded.length} รูปแล้ว`, "success");
    }
  };

  const handleRemove = (id: string) => {
    setItems((prev) => {
      const target = prev.find((x) => x.id === id);
      if (target) URL.revokeObjectURL(target.previewUrl);
      return prev.filter((x) => x.id !== id);
    });
  };

  const handleDownload = (mime: "image/jpeg" | "image/png") => {
    const canvas = canvasRef.current;
    if (!canvas || items.length === 0) return;
    const ext = mime === "image/png" ? "png" : "jpg";
    canvas.toBlob(
      (blob) => {
        if (!blob) return;
        const url = URL.createObjectURL(blob);
        const link = document.createElement("a");
        link.download = `krobprom-stitch-${direction}.${ext}`;
        link.href = url;
        link.click();
        window.setTimeout(() => URL.revokeObjectURL(url), 1000);
        showToast(`ดาวน์โหลดภาพที่ต่อแล้ว (${ext.toUpperCase()}) สำเร็จ!`, "success");
      },
      mime,
      mime === "image/png" ? undefined : 0.92
    );
  };

  return (
    <ToolShell
      categoryLabel="รูปภาพ & ไฟล์"
      title="ต่อรูปแนวตั้ง – แนวนอน"
      description="รวมสลิปโอนเงิน แคปแชตยาว หรือหลายภาพเป็นรูปใบเดียว เรียงลำดับได้ ปรับระยะห่าง (gap) และสีพื้นหลัง ประมวลผลในเบราว์เซอร์ 100%"
    >
      <div className="grid gap-6 lg:grid-cols-12">
        <div className="lg:col-span-5 space-y-4">
          <div className="rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-xs space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-sm font-bold text-[#1E293B]">
                รายการรูปภาพ ({items.length}/{MAX_FILES})
              </span>
              <input
                type="file"
                accept="image/jpeg,image/png,image/webp"
                multiple
                onChange={handleAddFiles}
                id="stitch-upload"
                className="hidden"
              />
              <label
                htmlFor="stitch-upload"
                className="inline-flex items-center gap-1.5 rounded-xl bg-[#0F766E] px-3.5 py-2 text-xs font-bold text-white hover:bg-[#115E59] cursor-pointer"
              >
                <Upload className="h-3.5 w-3.5" />
                เพิ่มรูป
              </label>
            </div>

            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => setDirection("vertical")}
                className={`rounded-xl border py-2 text-xs font-bold cursor-pointer ${
                  direction === "vertical"
                    ? "border-[#0F766E] bg-[#F0FDFA] text-[#0F766E]"
                    : "border-[#E2E8F0] text-slate-600"
                }`}
              >
                ต่อแนวตั้ง (สลิป/แชต)
              </button>
              <button
                type="button"
                onClick={() => setDirection("horizontal")}
                className={`rounded-xl border py-2 text-xs font-bold cursor-pointer ${
                  direction === "horizontal"
                    ? "border-[#0F766E] bg-[#F0FDFA] text-[#0F766E]"
                    : "border-[#E2E8F0] text-slate-600"
                }`}
              >
                ต่อแนวนอน (เทียบภาพ)
              </button>
            </div>

            <div className="grid grid-cols-2 gap-3 items-center">
              <div>
                <div className="flex justify-between text-xs font-semibold text-slate-600 mb-1">
                  <label htmlFor="stitch-gap">ระยะห่าง (Gap)</label>
                  <span className="text-[#0F766E]">{gap} px</span>
                </div>
                <input
                  id="stitch-gap"
                  type="range"
                  min={0}
                  max={60}
                  value={gap}
                  onChange={(e) => setGap(Number(e.target.value))}
                  className="w-full cursor-pointer"
                />
              </div>
              <div>
                <label
                  htmlFor="stitch-bg"
                  className="block text-xs font-semibold text-slate-600 mb-1"
                >
                  สีพื้นหลัง
                </label>
                <div className="flex items-center gap-2">
                  <input
                    id="stitch-bg"
                    type="color"
                    value={bgColor}
                    onChange={(e) => setBgColor(e.target.value)}
                    className="h-8 w-12 rounded-lg border border-[#CBD5E1] cursor-pointer p-0.5!"
                  />
                  <span className="text-xs font-mono text-slate-500">{bgColor}</span>
                </div>
              </div>
            </div>

            {items.length > 0 && (
              <ul className="space-y-2 max-h-64 overflow-y-auto pr-1">
                {items.map((item, idx) => (
                  <li
                    key={item.id}
                    className="flex items-center gap-2.5 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-2"
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={item.previewUrl}
                      alt={item.file.name}
                      className="h-10 w-10 rounded-lg object-cover border border-[#E2E8F0]"
                    />
                    <span className="min-w-0 flex-1 truncate text-xs font-semibold text-[#1E293B]">
                      {idx + 1}. {item.file.name}
                    </span>
                    <button
                      type="button"
                      disabled={idx === 0}
                      onClick={() => setItems((p) => reorderPages(p, idx, idx - 1))}
                      aria-label="เลื่อนขึ้น"
                      className="rounded-lg border border-[#E2E8F0] bg-white p-1 disabled:opacity-35 cursor-pointer"
                    >
                      <ArrowUp className="h-3.5 w-3.5" />
                    </button>
                    <button
                      type="button"
                      disabled={idx === items.length - 1}
                      onClick={() => setItems((p) => reorderPages(p, idx, idx + 1))}
                      aria-label="เลื่อนลง"
                      className="rounded-lg border border-[#E2E8F0] bg-white p-1 disabled:opacity-35 cursor-pointer"
                    >
                      <ArrowDown className="h-3.5 w-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => handleRemove(item.id)}
                      aria-label="ลบ"
                      className="rounded-lg border border-[#E2E8F0] bg-white p-1 text-slate-400 hover:text-[#D97706] cursor-pointer"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </li>
                ))}
              </ul>
            )}

            <div className="grid grid-cols-2 gap-2 pt-1">
              <button
                type="button"
                disabled={items.length === 0}
                onClick={() => handleDownload("image/jpeg")}
                className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#0F766E] py-2.5 text-xs font-bold text-white hover:bg-[#115E59] disabled:opacity-40 cursor-pointer"
              >
                <Download className="h-4 w-4" />
                โหลด JPG
              </button>
              <button
                type="button"
                disabled={items.length === 0}
                onClick={() => handleDownload("image/png")}
                className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-[#99F6E4] bg-[#F0FDFA] py-2.5 text-xs font-bold text-[#0F766E] disabled:opacity-40 cursor-pointer"
              >
                <Download className="h-4 w-4" />
                โหลด PNG
              </button>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7">
          <div className="rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-xs space-y-3">
            <div className="flex items-center gap-2 text-sm font-bold text-[#1E293B]">
              <GalleryVerticalEnd className="h-4 w-4 text-[#0F766E]" />
              <span>พรีวิวภาพที่ต่อรวมกัน</span>
            </div>
            {items.length === 0 ? (
              <label
                htmlFor="stitch-upload"
                className="flex flex-col items-center justify-center rounded-2xl border-2 border-dashed border-[#CBD5E1] bg-[#F8FAFC] p-14 text-center hover:border-[#0F766E] cursor-pointer"
              >
                <GalleryVerticalEnd className="h-10 w-10 text-slate-400" />
                <p className="mt-3 text-sm font-bold text-[#1E293B]">
                  คลิกเพื่อเลือกรูปหลายใบมาต่อกัน
                </p>
              </label>
            ) : (
              <div className="max-h-[34rem] overflow-auto rounded-xl border border-[#CBD5E1] bg-slate-100 p-3 flex justify-center">
                <canvas
                  ref={canvasRef}
                  className="keep-light h-auto max-w-full rounded-lg shadow-xs"
                  aria-label="พรีวิวภาพที่ต่อแล้ว"
                />
              </div>
            )}
          </div>
        </div>
      </div>
    </ToolShell>
  );
}
