"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import {
  FlipHorizontal2,
  FlipVertical2,
  RotateCcw,
  RotateCw,
  Upload,
  Download,
  Lock,
  Unlock,
} from "lucide-react";
import { ToolShell } from "@/components/ToolShell";
import { useToast } from "@/components/Toast";
import { calculateResizedDimensions } from "@/lib/mediaUtils";

const ALLOWED_TYPES = ["image/jpeg", "image/png", "image/webp"];
const MAX_BYTES = 15 * 1024 * 1024;

function formatSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  const kb = bytes / 1024;
  return kb < 1024 ? `${kb.toFixed(0)} KB` : `${(kb / 1024).toFixed(2)} MB`;
}

export function ImageTransformClient() {
  const { showToast } = useToast();
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  const [img, setImg] = useState<HTMLImageElement | null>(null);
  const [fileName, setFileName] = useState<string>("");
  const [origBytes, setOrigBytes] = useState<number>(0);
  const [outBytes, setOutBytes] = useState<number | null>(null);

  const [rotation, setRotation] = useState<number>(0); // 0, 90, 180, 270
  const [flipH, setFlipH] = useState<boolean>(false);
  const [flipV, setFlipV] = useState<boolean>(false);
  const [lockAspect, setLockAspect] = useState<boolean>(true);
  const [targetW, setTargetW] = useState<number>(800);
  const [targetH, setTargetH] = useState<number>(600);

  const getBaseDims = useCallback(() => {
    if (!img) return { w: 800, h: 600 };
    const swapped = rotation === 90 || rotation === 270;
    return {
      w: swapped ? img.naturalHeight : img.naturalWidth,
      h: swapped ? img.naturalWidth : img.naturalHeight,
    };
  }, [img, rotation]);

  const renderCanvas = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas || !img) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const w = Math.max(1, targetW);
    const h = Math.max(1, targetH);
    canvas.width = w;
    canvas.height = h;

    ctx.fillStyle = "#FFFFFF";
    ctx.fillRect(0, 0, w, h);

    ctx.save();
    ctx.translate(w / 2, h / 2);
    ctx.rotate((rotation * Math.PI) / 180);
    ctx.scale(flipH ? -1 : 1, flipV ? -1 : 1);

    const swapped = rotation === 90 || rotation === 270;
    const drawW = swapped ? h : w;
    const drawH = swapped ? w : h;
    ctx.drawImage(img, -drawW / 2, -drawH / 2, drawW, drawH);
    ctx.restore();
  }, [img, rotation, flipH, flipV, targetW, targetH]);

  useEffect(() => {
    renderCanvas();
    const canvas = canvasRef.current;
    if (!canvas || !img) return;

    let cancelled = false;
    canvas.toBlob(
      (blob) => {
        if (!cancelled) setOutBytes(blob ? blob.size : null);
      },
      "image/jpeg",
      0.9
    );
    return () => {
      cancelled = true;
    };
  }, [renderCanvas, img]);

  const handleUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;
    if (!ALLOWED_TYPES.includes(file.type) || file.size > MAX_BYTES) {
      showToast("รองรับเฉพาะ JPG/PNG/WebP ขนาดไม่เกิน 15 MB", "warning");
      return;
    }

    const url = URL.createObjectURL(file);
    const el = new window.Image();
    el.onload = () => {
      URL.revokeObjectURL(url);
      setImg(el);
      setFileName(file.name);
      setOrigBytes(file.size);
      setRotation(0);
      setFlipH(false);
      setFlipV(false);
      setTargetW(el.naturalWidth);
      setTargetH(el.naturalHeight);
      showToast("โหลดรูปภาพเรียบร้อย", "success");
    };
    el.onerror = () => {
      URL.revokeObjectURL(url);
      showToast("ไม่สามารถอ่านไฟล์รูปภาพได้", "warning");
    };
    el.src = url;
  };

  const handleRotate = (delta: number) => {
    const nextRot = (rotation + delta + 360) % 360;
    setRotation(nextRot);
    // Swap targetW / targetH on 90° turn
    setTargetW(targetH);
    setTargetH(targetW);
  };

  const handleChangeW = (nextW: number) => {
    const base = getBaseDims();
    const resized = calculateResizedDimensions(
      base.w,
      base.h,
      nextW,
      lockAspect ? undefined : targetH,
      lockAspect
    );
    setTargetW(resized.width);
    setTargetH(resized.height);
  };

  const handleChangeH = (nextH: number) => {
    const base = getBaseDims();
    const resized = calculateResizedDimensions(
      base.w,
      base.h,
      lockAspect ? undefined : targetW,
      nextH,
      lockAspect
    );
    setTargetW(resized.width);
    setTargetH(resized.height);
  };

  const handleDownload = (mime: "image/jpeg" | "image/png") => {
    const canvas = canvasRef.current;
    if (!canvas || !img) return;
    const ext = mime === "image/png" ? "png" : "jpg";
    canvas.toBlob(
      (blob) => {
        if (!blob) return;
        const url = URL.createObjectURL(blob);
        const link = document.createElement("a");
        const base = fileName.replace(/\.[^.]+$/, "") || "transformed";
        link.download = `${base}-${targetW}x${targetH}.${ext}`;
        link.href = url;
        link.click();
        window.setTimeout(() => URL.revokeObjectURL(url), 1000);
        showToast(`ดาวน์โหลดรูป ${ext.toUpperCase()} เรียบร้อย!`, "success");
      },
      mime,
      mime === "image/png" ? undefined : 0.9
    );
  };

  return (
    <ToolShell
      categoryLabel="รูปภาพ & ไฟล์"
      title="หมุน พลิก & ย่อขนาดรูป"
      description="หมุนซ้าย/ขวา 90°, พลิกภาพแนวนอน/แนวตั้ง และย่อขนาดพิกเซลแบบล็อกสัดส่วน พร้อมเทียบขนาดไฟล์ก่อน-หลังแบบเรียลไทม์"
    >
      <div className="grid gap-6 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <div className="rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-xs space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-sm font-bold text-[#1E293B]">
                {fileName || "พรีวิวรูปภาพ"}
              </span>
              <input
                type="file"
                accept="image/jpeg,image/png,image/webp"
                onChange={handleUpload}
                id="transform-upload"
                className="hidden"
              />
              <label
                htmlFor="transform-upload"
                className="inline-flex items-center gap-1.5 rounded-xl bg-[#0F766E] px-4 py-2 text-xs font-bold text-white hover:bg-[#115E59] cursor-pointer"
              >
                <Upload className="h-4 w-4" />
                {img ? "เปลี่ยนรูป" : "เลือกรูปจากเครื่อง"}
              </label>
            </div>

            {!img ? (
              <label
                htmlFor="transform-upload"
                className="flex flex-col items-center justify-center rounded-2xl border-2 border-dashed border-[#CBD5E1] bg-[#F8FAFC] p-12 text-center hover:border-[#0F766E] cursor-pointer"
              >
                <FlipHorizontal2 className="h-10 w-10 text-slate-400" />
                <p className="mt-3 text-sm font-bold text-[#1E293B]">
                  คลิกเพื่อเลือกรูปภาพที่ต้องการหมุน/พลิก/ย่อขนาด
                </p>
              </label>
            ) : (
              <>
                <div className="flex justify-center overflow-hidden rounded-xl border border-[#CBD5E1] bg-slate-100 p-3">
                  <canvas
                    ref={canvasRef}
                    className="keep-light max-h-[26rem] w-auto max-w-full rounded-lg shadow-xs"
                    aria-label="พรีวิวรูปภาพหลังปรับแต่ง"
                  />
                </div>
                {outBytes !== null && (
                  <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-4 py-2.5 text-xs">
                    <span>
                      เดิม: <strong>{formatSize(origBytes)}</strong> ({img.naturalWidth}×
                      {img.naturalHeight})
                    </span>
                    <span className="font-bold text-[#0F766E]">
                      ใหม่ (JPG): {formatSize(outBytes)} ({targetW}×{targetH})
                    </span>
                  </div>
                )}
              </>
            )}
          </div>
        </div>

        <div className="lg:col-span-5">
          <div className="rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-xs space-y-5">
            <h2 className="text-base font-bold text-[#1E293B] border-b border-[#E2E8F0] pb-3">
              หมุน พลิก &amp; ขนาดพิกเซล
            </h2>

            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                disabled={!img}
                onClick={() => handleRotate(-90)}
                className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-[#E2E8F0] py-2.5 text-xs font-bold text-slate-700 hover:border-[#99F6E4] disabled:opacity-40 cursor-pointer"
              >
                <RotateCcw className="h-4 w-4 text-[#0F766E]" />
                หมุนซ้าย 90°
              </button>
              <button
                type="button"
                disabled={!img}
                onClick={() => handleRotate(90)}
                className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-[#E2E8F0] py-2.5 text-xs font-bold text-slate-700 hover:border-[#99F6E4] disabled:opacity-40 cursor-pointer"
              >
                <RotateCw className="h-4 w-4 text-[#0F766E]" />
                หมุนขวา 90°
              </button>
              <button
                type="button"
                disabled={!img}
                onClick={() => setFlipH((v) => !v)}
                className={`inline-flex items-center justify-center gap-1.5 rounded-xl border py-2.5 text-xs font-bold disabled:opacity-40 cursor-pointer ${
                  flipH
                    ? "border-[#0F766E] bg-[#F0FDFA] text-[#0F766E]"
                    : "border-[#E2E8F0] text-slate-700"
                }`}
              >
                <FlipHorizontal2 className="h-4 w-4" />
                พลิกแนวนอน
              </button>
              <button
                type="button"
                disabled={!img}
                onClick={() => setFlipV((v) => !v)}
                className={`inline-flex items-center justify-center gap-1.5 rounded-xl border py-2.5 text-xs font-bold disabled:opacity-40 cursor-pointer ${
                  flipV
                    ? "border-[#0F766E] bg-[#F0FDFA] text-[#0F766E]"
                    : "border-[#E2E8F0] text-slate-700"
                }`}
              >
                <FlipVertical2 className="h-4 w-4" />
                พลิกแนวตั้ง
              </button>
            </div>

            <div className="space-y-3 border-t border-[#E2E8F0] pt-4">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-slate-600">
                  ขนาดพิกเซลปลายทาง
                </span>
                <button
                  type="button"
                  onClick={() => setLockAspect((v) => !v)}
                  className={`inline-flex items-center gap-1 rounded-lg border px-2.5 py-1 text-[11px] font-bold cursor-pointer ${
                    lockAspect
                      ? "border-[#99F6E4] bg-[#F0FDFA] text-[#0F766E]"
                      : "border-[#E2E8F0] text-slate-500"
                  }`}
                >
                  {lockAspect ? (
                    <Lock className="h-3 w-3" />
                  ) : (
                    <Unlock className="h-3 w-3" />
                  )}
                  {lockAspect ? "ล็อกสัดส่วน" : "ปรับอิสระ"}
                </button>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1">
                    ความกว้าง (px)
                  </label>
                  <input
                    type="number"
                    min={1}
                    max={8000}
                    value={targetW}
                    onChange={(e) => handleChangeW(Number(e.target.value))}
                    className="w-full rounded-xl border border-[#CBD5E1] px-3 py-2 text-sm font-bold"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1">
                    ความสูง (px)
                  </label>
                  <input
                    type="number"
                    min={1}
                    max={8000}
                    value={targetH}
                    onChange={(e) => handleChangeH(Number(e.target.value))}
                    className="w-full rounded-xl border border-[#CBD5E1] px-3 py-2 text-sm font-bold"
                  />
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                disabled={!img}
                onClick={() => handleDownload("image/jpeg")}
                className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#0F766E] py-3 text-xs font-bold text-white hover:bg-[#115E59] disabled:opacity-40 cursor-pointer"
              >
                <Download className="h-4 w-4" />
                ดาวน์โหลด JPG
              </button>
              <button
                type="button"
                disabled={!img}
                onClick={() => handleDownload("image/png")}
                className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-[#99F6E4] bg-[#F0FDFA] py-3 text-xs font-bold text-[#0F766E] disabled:opacity-40 cursor-pointer"
              >
                <Download className="h-4 w-4" />
                ดาวน์โหลด PNG
              </button>
            </div>
          </div>
        </div>
      </div>
    </ToolShell>
  );
}
