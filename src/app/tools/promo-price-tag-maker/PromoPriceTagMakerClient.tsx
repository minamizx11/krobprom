"use client";

import React, { useEffect, useRef, useState } from "react";
import { Download, Tag } from "lucide-react";
import { ToolShell } from "@/components/ToolShell";
import { useToast } from "@/components/Toast";

const THEMES = [
  { id: "teal", label: "เขียวมินิมอล", bg: "#0F766E", accent: "#FDE68A", text: "#FFFFFF", badge: "#D97706" },
  { id: "flash", label: "แดง Flash Sale", bg: "#DC2626", accent: "#FEF08A", text: "#FFFFFF", badge: "#111827" },
  { id: "amber", label: "ส้มโปรเดือด", bg: "#D97706", accent: "#FFFFFF", text: "#FFFFFF", badge: "#991B1B" },
  { id: "dark", label: "ดำพรีเมียม", bg: "#0F172A", accent: "#5EEAD4", text: "#FFFFFF", badge: "#0F766E" },
];

export function PromoPriceTagMakerClient() {
  const { showToast } = useToast();
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [badgeText, setBadgeText] = useState("FLASH SALE");
  const [productName, setProductName] = useState("เซตสินค้าขายดีประจำเดือน");
  const [originalPrice, setOriginalPrice] = useState(590);
  const [promoPrice, setPromoPrice] = useState(390);
  const [footerNote, setFooterNote] = useState("ส่งฟรีทั่วไทย • วันนี้ - สิ้นเดือน");
  const [themeId, setThemeId] = useState("flash");

  const discountPct =
    originalPrice > 0 && promoPrice < originalPrice
      ? Math.round(((originalPrice - promoPrice) / originalPrice) * 100)
      : 0;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const theme = THEMES.find((t) => t.id === themeId) ?? THEMES[0];

    const W = 800;
    const H = 500;
    canvas.width = W;
    canvas.height = H;

    // Background card
    ctx.fillStyle = theme.bg;
    ctx.fillRect(0, 0, W, H);

    // Subtle decorative circle
    ctx.fillStyle = "rgba(255,255,255,0.08)";
    ctx.beginPath();
    ctx.arc(W - 80, 90, 170, 0, Math.PI * 2);
    ctx.fill();

    // Top badge
    ctx.fillStyle = theme.badge;
    ctx.fillRect(48, 44, 240, 52);
    ctx.fillStyle = "#FFFFFF";
    ctx.font = "bold 26px sans-serif";
    ctx.textBaseline = "middle";
    ctx.fillText(badgeText.trim() || "PROMO", 68, 70);

    // Discount pill on top right
    if (discountPct > 0) {
      ctx.fillStyle = theme.accent;
      ctx.beginPath();
      ctx.arc(W - 110, 100, 58, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#111827";
      ctx.font = "bold 32px sans-serif";
      ctx.textAlign = "center";
      ctx.fillText(`-${discountPct}%`, W - 110, 102);
      ctx.textAlign = "left";
    }

    // Product title
    ctx.fillStyle = theme.text;
    ctx.font = "bold 40px sans-serif";
    ctx.fillText(productName.trim() || "ชื่อสินค้า", 48, 165, W - 220);

    // Original price strikethrough
    if (originalPrice > promoPrice) {
      const origText = `ปกติ ฿${originalPrice.toLocaleString("th-TH")}`;
      ctx.fillStyle = "rgba(255,255,255,0.75)";
      ctx.font = "600 32px sans-serif";
      ctx.fillText(origText, 48, 245);
      const textWidth = ctx.measureText(origText).width;
      ctx.strokeStyle = "#FFFFFF";
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(48, 245);
      ctx.lineTo(48 + textWidth, 245);
      ctx.stroke();
    }

    // Promo price
    ctx.fillStyle = theme.accent;
    ctx.font = "bold 116px sans-serif";
    ctx.fillText(`฿${promoPrice.toLocaleString("th-TH")}`, 48, 350);

    // Footer bar
    ctx.fillStyle = "rgba(0,0,0,0.22)";
    ctx.fillRect(0, H - 68, W, 68);
    ctx.fillStyle = "#FFFFFF";
    ctx.font = "600 24px sans-serif";
    ctx.fillText(footerNote.trim() || "", 48, H - 34);
  }, [badgeText, productName, originalPrice, promoPrice, footerNote, themeId, discountPct]);

  const handleDownload = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const url = canvas.toDataURL("image/png");
    const link = document.createElement("a");
    link.href = url;
    link.download = `promo-tag-${promoPrice}.png`;
    link.click();
    showToast("ดาวน์โหลดป้ายราคาโปรโมชัน PNG แล้ว", "success");
  };

  return (
    <ToolShell
      categoryLabel="สื่อ & ไฟล์"
      title="สร้างป้ายราคาโปรโมชัน PNG (Flash Sale / ลดราคา)"
      description="ทำป้ายราคาก่อนลด-หลังลด คำนวณ % ส่วนลดอัตโนมัติ ปรับธีมสีแล้วดาวน์โหลดภาพ PNG คมชัด 800×500 px ไปโพสต์ขายได้ทันที"
    >
      <div className="grid gap-6 lg:grid-cols-12">
        <div className="lg:col-span-5 rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-xs space-y-3.5">
          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1">ป้ายหัวข้อ (Badge)</label>
            <input
              type="text"
              value={badgeText}
              onChange={(e) => setBadgeText(e.target.value)}
              className="w-full rounded-xl border border-[#CBD5E1] px-3 py-2 text-sm font-bold text-[#1E293B]"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1">ชื่อสินค้า / โปรโมชัน</label>
            <input
              type="text"
              value={productName}
              onChange={(e) => setProductName(e.target.value)}
              className="w-full rounded-xl border border-[#CBD5E1] px-3 py-2 text-sm text-[#1E293B]"
            />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">ราคาปกติ (บาท)</label>
              <input
                type="number"
                min={0}
                value={originalPrice}
                onChange={(e) => setOriginalPrice(Math.max(0, Number(e.target.value) || 0))}
                className="w-full rounded-xl border border-[#CBD5E1] px-3 py-2 text-sm font-bold text-[#1E293B]"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">ราคาโปร (บาท)</label>
              <input
                type="number"
                min={0}
                value={promoPrice}
                onChange={(e) => setPromoPrice(Math.max(0, Number(e.target.value) || 0))}
                className="w-full rounded-xl border border-[#CBD5E1] px-3 py-2 text-sm font-bold text-[#0F766E]"
              />
            </div>
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1">ข้อความท้ายป้าย</label>
            <input
              type="text"
              value={footerNote}
              onChange={(e) => setFooterNote(e.target.value)}
              className="w-full rounded-xl border border-[#CBD5E1] px-3 py-2 text-sm text-[#1E293B]"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1.5">ธีมสีป้าย</label>
            <div className="grid grid-cols-2 gap-2">
              {THEMES.map((t) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setThemeId(t.id)}
                  className={`rounded-xl px-3 py-2 text-xs font-bold border cursor-pointer ${
                    themeId === t.id
                      ? "border-[#0F766E] bg-[#F0FDFA] text-[#0F766E]"
                      : "border-[#CBD5E1] bg-white text-slate-700"
                  }`}
                >
                  {t.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="lg:col-span-7 rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-5 flex flex-col items-center justify-center gap-4">
          <div className="flex items-center gap-2 text-[#0F766E] self-start">
            <Tag className="h-4 w-4" />
            <span className="text-xs font-bold">พรีวิวป้ายราคา (800 × 500 px)</span>
          </div>

          <canvas
            ref={canvasRef}
            className="w-full max-w-[600px] rounded-2xl shadow-md border border-slate-200"
          />

          <button
            type="button"
            onClick={handleDownload}
            className="inline-flex items-center gap-2 rounded-xl bg-[#0F766E] px-6 py-2.5 text-sm font-semibold text-white hover:bg-[#115E59] cursor-pointer"
          >
            <Download className="h-4 w-4" />
            ดาวน์โหลดภาพ PNG
          </button>
        </div>
      </div>
    </ToolShell>
  );
}
