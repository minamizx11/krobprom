"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  ImageDown,
  Upload,
  Download,
  Trash2,
  Loader2,
  CheckCircle2,
  SlidersHorizontal,
} from "lucide-react";
import { ToolShell } from "@/components/ToolShell";
import { useToast } from "@/components/Toast";

type OutputFormat = "image/jpeg" | "image/webp" | "image/png";
type MaxWidthOption = 0 | 1920 | 1280 | 800;

const ALLOWED_TYPES = ["image/jpeg", "image/png", "image/webp"];
const MAX_FILES = 20;
const MAX_BYTES = 15 * 1024 * 1024; // 15 MB

interface ImageItem {
  id: string;
  file: File;
  previewUrl: string;
  outputBlob?: Blob;
  outputWidth?: number;
  outputHeight?: number;
}

function formatSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  const kb = bytes / 1024;
  if (kb < 1024) return `${kb.toFixed(0)} KB`;
  return `${(kb / 1024).toFixed(2)} MB`;
}

function getExt(format: OutputFormat): string {
  if (format === "image/jpeg") return "jpg";
  if (format === "image/webp") return "webp";
  return "png";
}

function downloadBlob(blob: Blob, filename: string) {
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  link.click();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}

async function convertSingleImage(
  file: File,
  format: OutputFormat,
  quality: number,
  maxWidth: MaxWidthOption
): Promise<{ blob: Blob; width: number; height: number }> {
  const objectUrl = URL.createObjectURL(file);
  const canvas = document.createElement("canvas");
  try {
    const img = await new Promise<HTMLImageElement>((resolve, reject) => {
      const el = new window.Image();
      el.onload = () => resolve(el);
      el.onerror = () => reject(new Error("ไม่สามารถอ่านรูปภาพได้"));
      el.src = objectUrl;
    });

    let targetW = img.naturalWidth;
    let targetH = img.naturalHeight;
    if (maxWidth > 0 && targetW > maxWidth) {
      const ratio = maxWidth / targetW;
      targetW = maxWidth;
      targetH = Math.round(targetH * ratio);
    }

    canvas.width = targetW;
    canvas.height = targetH;
    const ctx = canvas.getContext("2d");
    if (!ctx) throw new Error("Canvas context error");

    if (format === "image/jpeg") {
      ctx.fillStyle = "#FFFFFF";
      ctx.fillRect(0, 0, targetW, targetH);
    }
    ctx.drawImage(img, 0, 0, targetW, targetH);

    const blob = await new Promise<Blob>((resolve, reject) => {
      canvas.toBlob(
        (b) => (b ? resolve(b) : reject(new Error("แปลงภาพไม่สำเร็จ"))),
        format,
        format === "image/png" ? undefined : quality
      );
    });
    return { blob, width: targetW, height: targetH };
  } finally {
    URL.revokeObjectURL(objectUrl);
    canvas.width = 0;
    canvas.height = 0;
  }
}

export function ImageConverterClient() {
  const { showToast } = useToast();

  const [items, setItems] = useState<ImageItem[]>([]);
  const [format, setFormat] = useState<OutputFormat>("image/webp");
  const [quality, setQuality] = useState<number>(82);
  const [maxWidth, setMaxWidth] = useState<MaxWidthOption>(1920);
  const [processing, setProcessing] = useState<boolean>(false);
  const itemsRef = useRef<ImageItem[]>([]);

  useEffect(() => {
    itemsRef.current = items;
  }, [items]);

  useEffect(() => {
    return () => {
      itemsRef.current.forEach((it) => URL.revokeObjectURL(it.previewUrl));
    };
  }, []);

  const handleAddFiles = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files ?? []);
    e.target.value = "";
    if (files.length === 0) return;

    const slots = MAX_FILES - items.length;
    if (slots <= 0) {
      showToast(`เพิ่มได้สูงสุด ${MAX_FILES} รูปต่อครั้ง`, "warning");
      return;
    }

    const added: ImageItem[] = [];
    for (const file of files.slice(0, slots)) {
      if (!ALLOWED_TYPES.includes(file.type)) {
        showToast(`ข้าม "${file.name}" (รองรับเฉพาะ JPG/PNG/WebP)`, "warning");
        continue;
      }
      if (file.size > MAX_BYTES) {
        showToast(`ข้าม "${file.name}" (ขนาดเกิน 15 MB)`, "warning");
        continue;
      }
      added.push({
        id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
        file,
        previewUrl: URL.createObjectURL(file),
      });
    }

    if (added.length > 0) {
      setItems((prev) => [...prev, ...added]);
      showToast(`เพิ่มรูปภาพ ${added.length} รูปเรียบร้อย`, "success");
    }
  };

  const handleRemove = (id: string) => {
    setItems((prev) => {
      const target = prev.find((x) => x.id === id);
      if (target) URL.revokeObjectURL(target.previewUrl);
      return prev.filter((x) => x.id !== id);
    });
  };

  const handleClearAll = () => {
    items.forEach((x) => URL.revokeObjectURL(x.previewUrl));
    setItems([]);
    showToast("ล้างรายการรูปทั้งหมดแล้ว", "info");
  };

  const handleConvertAll = async () => {
    if (items.length === 0) {
      showToast("กรุณาเลือกรูปภาพอย่างน้อย 1 รูปก่อน", "warning");
      return;
    }
    setProcessing(true);
    try {
      const updated: ImageItem[] = [];
      for (const item of items) {
        const res = await convertSingleImage(
          item.file,
          format,
          quality / 100,
          maxWidth
        );
        updated.push({
          ...item,
          outputBlob: res.blob,
          outputWidth: res.width,
          outputHeight: res.height,
        });
      }
      setItems(updated);
      showToast(`แปลงและย่อขนาดครบ ${updated.length} รูปเรียบร้อยแล้ว!`, "success");
    } catch {
      showToast("เกิดข้อผิดพลาดระหว่างแปลงรูปภาพ", "warning");
    } finally {
      setProcessing(false);
    }
  };

  const resetOutputs = () => {
    setItems((prev) =>
      prev.map((it) => ({
        ...it,
        outputBlob: undefined,
      }))
    );
  };

  return (
    <ToolShell
      categoryLabel="รูปภาพ & ไฟล์"
      title="แปลงไฟล์ & ย่อขนาดรูปหลายใบ"
      description="แปลงไฟล์ภาพเป็น JPG, WebP หรือ PNG พร้อมปรับคุณภาพและจำกัดความกว้างได้พร้อมกันสูงสุด 20 รูป ประมวลผลในเบราว์เซอร์ 100% ไม่อัปโหลดรูป"
    >
      <div className="grid gap-6 lg:grid-cols-12">
        {/* Left: Upload & File Cards */}
        <div className="lg:col-span-7 space-y-4">
          <div className="rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-xs space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h2 className="text-base font-bold text-[#1E293B]">
                  รายการรูปภาพ ({items.length} / {MAX_FILES} รูป)
                </h2>
                <p className="text-xs text-slate-500">
                  รองรับ JPG, PNG, WebP (รูปละไม่เกิน 15 MB, ไม่รับ SVG)
                </p>
              </div>
              <div className="flex items-center gap-2">
                <input
                  type="file"
                  accept="image/jpeg,image/png,image/webp"
                  multiple
                  onChange={handleAddFiles}
                  id="img-conv-upload"
                  className="hidden"
                />
                <label
                  htmlFor="img-conv-upload"
                  className="inline-flex items-center gap-1.5 rounded-xl bg-[#0F766E] px-4 py-2 text-xs font-semibold text-white hover:bg-[#115E59] cursor-pointer"
                >
                  <Upload className="h-4 w-4" />
                  เพิ่มรูปภาพ
                </label>
                {items.length > 0 && (
                  <button
                    type="button"
                    onClick={handleClearAll}
                    className="rounded-xl border border-[#E2E8F0] px-3 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-50 cursor-pointer"
                  >
                    ล้างทั้งหมด
                  </button>
                )}
              </div>
            </div>

            {items.length === 0 ? (
              <label
                htmlFor="img-conv-upload"
                className="flex flex-col items-center justify-center rounded-2xl border-2 border-dashed border-[#CBD5E1] bg-[#F8FAFC] p-10 text-center hover:border-[#0F766E] cursor-pointer"
              >
                <ImageDown className="h-10 w-10 text-slate-400" />
                <p className="mt-3 text-sm font-bold text-[#1E293B]">
                  คลิกเพื่อเลือกรูปภาพจากเครื่อง (สูงสุด {MAX_FILES} รูป)
                </p>
                <p className="mt-1 text-xs text-slate-500">
                  แปลงและย่อขนาดในเบราว์เซอร์ 100%
                </p>
              </label>
            ) : (
              <ul className="space-y-2.5 max-h-[30rem] overflow-y-auto pr-1">
                {items.map((item) => {
                  const pct = item.outputBlob
                    ? Math.round(
                        ((item.file.size - item.outputBlob.size) /
                          Math.max(1, item.file.size)) *
                          100
                      )
                    : null;

                  return (
                    <li
                      key={item.id}
                      className="flex flex-wrap sm:flex-nowrap items-center gap-3 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-3"
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={item.previewUrl}
                        alt={item.file.name}
                        className="h-12 w-12 shrink-0 rounded-lg border border-[#E2E8F0] object-cover bg-white"
                      />
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-xs font-bold text-[#1E293B]">
                          {item.file.name}
                        </p>
                        <div className="mt-0.5 flex flex-wrap items-center gap-1.5 text-[11px] text-slate-500">
                          <span>เดิม: {formatSize(item.file.size)}</span>
                          {item.outputBlob && (
                            <>
                              <span>→</span>
                              <span className="font-bold text-[#0F766E]">
                                ใหม่: {formatSize(item.outputBlob.size)}
                              </span>
                              {pct !== null && (
                                <span
                                  className={`rounded-md px-1.5 py-0.5 text-[10px] font-bold ${
                                    pct > 0
                                      ? "bg-[#F0FDFA] text-[#0F766E]"
                                      : "bg-[#FFFBEB] text-[#B45309]"
                                  }`}
                                >
                                  {pct > 0 ? `ลด ${pct}%` : `+${Math.abs(pct)}%`}
                                </span>
                              )}
                            </>
                          )}
                        </div>
                      </div>

                      <div className="flex items-center gap-1.5">
                        {item.outputBlob && (
                          <button
                            type="button"
                            onClick={() => {
                              const base = item.file.name.replace(/\.[^.]+$/, "");
                              downloadBlob(
                                item.outputBlob!,
                                `${base}.${getExt(format)}`
                              );
                            }}
                            className="inline-flex items-center gap-1 rounded-lg bg-[#0F766E] px-3 py-1.5 text-xs font-bold text-white hover:bg-[#115E59] cursor-pointer"
                          >
                            <Download className="h-3.5 w-3.5" />
                            โหลด
                          </button>
                        )}
                        <button
                          type="button"
                          onClick={() => handleRemove(item.id)}
                          aria-label="ลบรูป"
                          className="rounded-lg border border-[#E2E8F0] bg-white p-1.5 text-slate-500 hover:text-[#D97706] cursor-pointer"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </li>
                  );
                })}
              </ul>
            )}
          </div>
        </div>

        {/* Right: Settings */}
        <div className="lg:col-span-5">
          <div className="rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-xs space-y-5">
            <div className="flex items-center gap-2 border-b border-[#E2E8F0] pb-3">
              <SlidersHorizontal className="h-4 w-4 text-[#0F766E]" />
              <h2 className="text-base font-bold text-[#1E293B]">
                ตั้งค่าฟอร์แมตและขนาดส่งออก
              </h2>
            </div>

            <div>
              <span className="block text-xs font-semibold text-slate-600 mb-2">
                รูปแบบไฟล์ปลายทาง
              </span>
              <div className="grid grid-cols-3 gap-2">
                {(
                  [
                    { id: "image/webp", label: "WebP (เล็กสุด)" },
                    { id: "image/jpeg", label: "JPG (มาตรฐาน)" },
                    { id: "image/png", label: "PNG (คมชัด)" },
                  ] as const
                ).map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => {
                      setFormat(opt.id);
                      resetOutputs();
                    }}
                    className={`rounded-xl border px-2.5 py-2 text-xs font-bold transition-colors cursor-pointer ${
                      format === opt.id
                        ? "border-[#0F766E] bg-[#F0FDFA] text-[#0F766E]"
                        : "border-[#E2E8F0] bg-white text-slate-600"
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            {format !== "image/png" && (
              <div>
                <div className="flex justify-between text-xs font-semibold text-slate-600 mb-1">
                  <label htmlFor="conv-quality">คุณภาพไฟล์</label>
                  <span className="text-[#0F766E]">{quality}%</span>
                </div>
                <input
                  id="conv-quality"
                  type="range"
                  min={50}
                  max={95}
                  value={quality}
                  onChange={(e) => {
                    setQuality(Number(e.target.value));
                    resetOutputs();
                  }}
                  className="w-full cursor-pointer"
                />
              </div>
            )}

            <div>
              <span className="block text-xs font-semibold text-slate-600 mb-2">
                ความกว้างสูงสุด (Max Width)
              </span>
              <div className="grid grid-cols-2 gap-2">
                {(
                  [
                    { val: 0, label: "ไม่ย่อขนาดเดิม" },
                    { val: 1920, label: "1920 px (Full HD)" },
                    { val: 1280, label: "1280 px (เว็บทั่วไป)" },
                    { val: 800, label: "800 px (ส่งแชตเร็ว)" },
                  ] as const
                ).map((opt) => (
                  <button
                    key={opt.val}
                    type="button"
                    onClick={() => {
                      setMaxWidth(opt.val);
                      resetOutputs();
                    }}
                    className={`rounded-xl border px-3 py-2 text-xs font-semibold transition-colors cursor-pointer ${
                      maxWidth === opt.val
                        ? "border-[#0F766E] bg-[#F0FDFA] text-[#0F766E]"
                        : "border-[#E2E8F0] bg-white text-slate-600"
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            <button
              type="button"
              onClick={handleConvertAll}
              disabled={processing || items.length === 0}
              className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-[#0F766E] px-5 py-3 text-sm font-bold text-white shadow-xs hover:bg-[#115E59] disabled:opacity-50 cursor-pointer"
            >
              {processing ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  กำลังแปลงรูปทั้งหมด...
                </>
              ) : (
                <>
                  <CheckCircle2 className="h-4 w-4" />
                  แปลง &amp; ย่อขนาดทั้งหมด ({items.length} รูป)
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </ToolShell>
  );
}
