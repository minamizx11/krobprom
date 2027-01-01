"use client";

import React, { useEffect, useState } from "react";
import {
  MapPinOff,
  Upload,
  Download,
  ShieldCheck,
  AlertTriangle,
  CheckCircle2,
  Loader2,
} from "lucide-react";
import { ToolShell } from "@/components/ToolShell";
import { useToast } from "@/components/Toast";
import {
  inspectImageMetadata,
  type ExifInspectionResult,
} from "@/lib/exifCheck";

const ALLOWED_TYPES = ["image/jpeg", "image/png", "image/webp"];
const MAX_BYTES = 15 * 1024 * 1024; // 15 MB

function formatSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  const kb = bytes / 1024;
  if (kb < 1024) return `${kb.toFixed(0)} KB`;
  return `${(kb / 1024).toFixed(2)} MB`;
}

export function ExifStripperClient() {
  const { showToast } = useToast();

  const [file, setFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [inspection, setInspection] = useState<ExifInspectionResult | null>(null);
  const [stripping, setStripping] = useState<boolean>(false);
  const [cleanedBlob, setCleanedBlob] = useState<Blob | null>(null);

  useEffect(() => {
    return () => {
      if (previewUrl) URL.revokeObjectURL(previewUrl);
    };
  }, [previewUrl]);

  const handleSelectFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const picked = e.target.files?.[0];
    e.target.value = "";
    if (!picked) return;

    if (!ALLOWED_TYPES.includes(picked.type)) {
      showToast("รองรับเฉพาะไฟล์ JPG, PNG หรือ WebP เท่านั้น (ไม่รับ SVG)", "warning");
      return;
    }
    if (picked.size > MAX_BYTES) {
      showToast("ขนาดไฟล์เกิน 15 MB กรุณาเลือกรูปที่เล็กกว่านี้", "warning");
      return;
    }

    if (previewUrl) URL.revokeObjectURL(previewUrl);
    const nextUrl = URL.createObjectURL(picked);
    setFile(picked);
    setPreviewUrl(nextUrl);
    setCleanedBlob(null);

    const buffer = await picked.arrayBuffer();
    const result = inspectImageMetadata(buffer, picked.type);
    setInspection(result);
    showToast("สแกนส่วนหัว EXIF/GPS ในเครื่องเรียบร้อย", "info");
  };

  const handleStripMetadata = async () => {
    if (!file) return;
    setStripping(true);
    const objectUrl = URL.createObjectURL(file);
    const canvas = document.createElement("canvas");
    try {
      const img = await new Promise<HTMLImageElement>((resolve, reject) => {
        const el = new window.Image();
        el.onload = () => resolve(el);
        el.onerror = () => reject(new Error("โหลดภาพไม่สำเร็จ"));
        el.src = objectUrl;
      });

      canvas.width = img.naturalWidth;
      canvas.height = img.naturalHeight;
      const ctx = canvas.getContext("2d");
      if (!ctx) throw new Error("Canvas context error");

      const outMime =
        file.type === "image/png"
          ? "image/png"
          : file.type === "image/webp"
            ? "image/webp"
            : "image/jpeg";

      if (outMime === "image/jpeg") {
        ctx.fillStyle = "#FFFFFF";
        ctx.fillRect(0, 0, canvas.width, canvas.height);
      }
      ctx.drawImage(img, 0, 0);

      const blob = await new Promise<Blob>((resolve, reject) => {
        canvas.toBlob(
          (b) => (b ? resolve(b) : reject(new Error("สร้างภาพใหม่ไม่สำเร็จ"))),
          outMime,
          outMime === "image/png" ? undefined : 0.92
        );
      });
      setCleanedBlob(blob);
      showToast("ล้าง EXIF & พิกัด GPS ออกจากภาพ 100% แล้ว!", "success");
    } catch {
      showToast("ไม่สามารถล้างข้อมูล Metadata จากภาพนี้ได้", "warning");
    } finally {
      URL.revokeObjectURL(objectUrl);
      canvas.width = 0;
      canvas.height = 0;
      setStripping(false);
    }
  };

  const handleDownloadClean = () => {
    if (!cleanedBlob || !file) return;
    const ext =
      cleanedBlob.type === "image/png"
        ? "png"
        : cleanedBlob.type === "image/webp"
          ? "webp"
          : "jpg";
    const base = file.name.replace(/\.[^.]+$/, "");
    const url = URL.createObjectURL(cleanedBlob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `${base}-clean.${ext}`;
    link.click();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
    showToast("ดาวน์โหลดภาพที่สะอาดปลอดภัยแล้ว", "success");
  };

  return (
    <ToolShell
      categoryLabel="รูปภาพ & ไฟล์"
      title="ตรวจ & ลบพิกัด GPS (EXIF) ออกจากรูป"
      description="ภาพถ่ายจากมือถือมักแฝงพิกัด GPS บ้าน/ที่ทำงาน รุ่นกล้อง และเวลาถ่ายไว้ในส่วนหัว EXIF เครื่องมือนี้ช่วยสแกนและล้าง Metadata ทั้งหมดด้วยการสร้างภาพใหม่ผ่าน Canvas ในเครื่อง 100%"
    >
      <div className="grid gap-6 lg:grid-cols-12">
        {/* Left: Upload & Preview */}
        <div className="lg:col-span-6 space-y-4">
          <div className="rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-xs space-y-4">
            <input
              type="file"
              accept="image/jpeg,image/png,image/webp"
              onChange={handleSelectFile}
              id="exif-upload"
              className="hidden"
            />
            <label
              htmlFor="exif-upload"
              className="flex flex-col items-center justify-center rounded-2xl border-2 border-dashed border-[#CBD5E1] bg-[#F8FAFC] p-8 text-center hover:border-[#0F766E] cursor-pointer"
            >
              <Upload className="h-9 w-9 text-[#0F766E]" />
              <p className="mt-2.5 text-sm font-bold text-[#1E293B]">
                {file ? file.name : "คลิกเพื่อเลือกรูปถ่ายที่ต้องการตรวจ/ลบ EXIF"}
              </p>
              <p className="mt-1 text-xs text-slate-500">
                รองรับ JPG, PNG, WebP (≤ 15 MB, ไม่รับ SVG) • Zero Upload 100%
              </p>
            </label>

            {previewUrl && (
              <div className="overflow-hidden rounded-xl border border-[#E2E8F0] bg-slate-100 p-2 flex justify-center">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={previewUrl}
                  alt="ตัวอย่างรูปที่เลือก"
                  className="max-h-72 w-auto rounded-lg object-contain"
                />
              </div>
            )}
          </div>
        </div>

        {/* Right: Inspection Report & Strip Action */}
        <div className="lg:col-span-6 space-y-4">
          <div className="rounded-2xl border border-[#E2E8F0] bg-white p-5 sm:p-6 shadow-xs space-y-5">
            <div className="flex items-center gap-2 border-b border-[#E2E8F0] pb-3">
              <MapPinOff className="h-5 w-5 text-[#0F766E]" />
              <h2 className="text-base font-bold text-[#1E293B]">
                ผลการตรวจสอบ Metadata &amp; พิกัด GPS
              </h2>
            </div>

            {!inspection ? (
              <p className="text-sm text-slate-500 py-6 text-center">
                เลือกไฟล์ภาพทางด้านซ้ายเพื่อตรวจหา EXIF และพิกัด GPS
              </p>
            ) : (
              <div className="space-y-4">
                <div
                  className={`rounded-xl border p-4 flex items-start gap-3 ${
                    inspection.hasGpsTag
                      ? "border-[#FDE68A] bg-[#FFFBEB]"
                      : inspection.hasExif
                        ? "border-[#FDE68A] bg-white"
                        : "border-[#99F6E4] bg-[#F0FDFA]"
                  }`}
                >
                  {inspection.hasGpsTag || inspection.hasExif ? (
                    <AlertTriangle className="h-5 w-5 shrink-0 text-[#D97706] mt-0.5" />
                  ) : (
                    <ShieldCheck className="h-5 w-5 shrink-0 text-[#0F766E] mt-0.5" />
                  )}
                  <div className="text-xs space-y-1">
                    <p className="text-sm font-bold text-[#1E293B]">
                      {inspection.hasGpsTag
                        ? "พบพิกัด GPS แฝงอยู่ในรูป!"
                        : inspection.hasExif
                          ? "พบข้อมูล EXIF / Metadata แฝงในรูป"
                          : "ไม่พบ EXIF/GPS Tag หลัก"}
                    </p>
                    <p className="text-slate-600 leading-relaxed">
                      {inspection.summary}
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3 text-xs">
                  <div className="rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-3">
                    <p className="text-slate-500">สถานะ EXIF/Metadata</p>
                    <p className="mt-1 font-bold text-[#1E293B]">
                      {inspection.hasExif ? "พบข้อมูลแฝง" : "ไม่พบ"}
                    </p>
                  </div>
                  <div className="rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-3">
                    <p className="text-slate-500">พิกัด GPS (Tag 0x8825)</p>
                    <p
                      className={`mt-1 font-bold ${
                        inspection.hasGpsTag ? "text-[#D97706]" : "text-[#0F766E]"
                      }`}
                    >
                      {inspection.hasGpsTag ? "พบพิกัด GPS" : "ไม่พบพิกัด GPS"}
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleStripMetadata}
                  disabled={stripping}
                  className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-[#0F766E] px-5 py-3 text-sm font-bold text-white shadow-xs hover:bg-[#115E59] disabled:opacity-50 cursor-pointer"
                >
                  {stripping ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      กำลังสร้างภาพใหม่เพื่อล้าง Metadata...
                    </>
                  ) : (
                    <>
                      <MapPinOff className="h-4 w-4" />
                      ล้าง EXIF &amp; พิกัด GPS ทั้งหมดเดี๋ยวนี้
                    </>
                  )}
                </button>

                {cleanedBlob && (
                  <div className="rounded-xl border border-[#99F6E4] bg-[#F0FDFA] p-4 space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 text-sm font-bold text-[#115E59]">
                        <CheckCircle2 className="h-5 w-5 text-[#0F766E]" />
                        ล้าง EXIF &amp; GPS 100% แล้ว
                      </span>
                      <span className="text-xs font-semibold text-[#0F766E]">
                        {formatSize(cleanedBlob.size)}
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={handleDownloadClean}
                      className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-[#0F766E] px-4 py-2.5 text-xs font-bold text-white hover:bg-[#115E59] cursor-pointer"
                    >
                      <Download className="h-4 w-4" />
                      ดาวน์โหลดรูปที่สะอาดแล้ว
                    </button>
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
