"use client";

import React, { useEffect, useMemo, useState } from "react";
import QRCode from "qrcode";
import { Copy, Download, MessageCircle } from "lucide-react";
import { ToolShell } from "@/components/ToolShell";
import { useToast } from "@/components/Toast";
import { buildChatQuickLink } from "@/lib/workWave19Calc";

export function LineWhatsappLinkQrClient() {
  const { showToast } = useToast();
  const [platform, setPlatform] = useState<"line" | "whatsapp">("line");
  const [handleOrPhone, setHandleOrPhone] = useState("@yourshop");
  const [presetMessage, setPresetMessage] = useState("สวัสดีครับ สนใจสอบถามสินค้าครับ");
  const [qrDataUrl, setQrDataUrl] = useState<string>("");

  const generatedUrl = useMemo(
    () => buildChatQuickLink({ platform, handleOrPhone, presetMessage }),
    [platform, handleOrPhone, presetMessage]
  );

  useEffect(() => {
    let active = true;
    QRCode.toDataURL(generatedUrl, { width: 320, margin: 2, color: { dark: "#0F172A", light: "#FFFFFF" } })
      .then((url) => {
        if (active) setQrDataUrl(url);
      })
      .catch(() => {
        if (active) setQrDataUrl("");
      });
    return () => {
      active = false;
    };
  }, [generatedUrl]);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(generatedUrl);
      showToast("คัดลอกลิงก์แชตแล้ว", "success");
    } catch {
      showToast("ไม่สามารถคัดลอกได้", "warning");
    }
  };

  const handleDownloadQr = () => {
    if (!qrDataUrl) return;
    const link = document.createElement("a");
    link.href = qrDataUrl;
    link.download = `chat-qr-${platform}.png`;
    link.click();
    showToast("ดาวน์โหลด QR Code แล้ว", "success");
  };

  return (
    <ToolShell
      categoryLabel="สื่อ & ไฟล์"
      title="สร้างลิงก์ด่วนทักแชต LINE / WhatsApp + QR Code"
      description="สร้างลิงก์คลิกแล้วเด้งเข้าห้องแชตพร้อมข้อความเริ่มต้น และ QR Code สำหรับแปะหน้าร้านหรือโปรไฟล์โซเชียล"
    >
      <div className="grid gap-6 lg:grid-cols-12">
        <div className="lg:col-span-7 rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-xs space-y-4">
          <div className="grid grid-cols-2 gap-2.5">
            <button
              type="button"
              onClick={() => {
                setPlatform("line");
                if (/^\d+$/.test(handleOrPhone.replace(/\D/g, "")) && handleOrPhone.length >= 9) {
                  setHandleOrPhone("@yourshop");
                }
              }}
              className={`rounded-xl px-4 py-2.5 text-sm font-bold border cursor-pointer ${
                platform === "line"
                  ? "bg-[#0F766E] text-white border-[#0F766E]"
                  : "bg-white text-slate-700 border-[#CBD5E1]"
              }`}
            >
              LINE OA / LINE ID
            </button>
            <button
              type="button"
              onClick={() => {
                setPlatform("whatsapp");
                if (handleOrPhone.startsWith("@")) {
                  setHandleOrPhone("0812345678");
                }
              }}
              className={`rounded-xl px-4 py-2.5 text-sm font-bold border cursor-pointer ${
                platform === "whatsapp"
                  ? "bg-[#0F766E] text-white border-[#0F766E]"
                  : "bg-white text-slate-700 border-[#CBD5E1]"
              }`}
            >
              WhatsApp (เบอร์โทร)
            </button>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1">
              {platform === "line" ? "LINE OA ID (เช่น @krobprom)" : "เบอร์โทร WhatsApp (เช่น 0812345678)"}
            </label>
            <input
              type="text"
              value={handleOrPhone}
              onChange={(e) => setHandleOrPhone(e.target.value)}
              className="w-full rounded-xl border border-[#CBD5E1] px-3 py-2 text-sm font-bold text-[#1E293B]"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1">
              ข้อความเริ่มต้นให้ลูกค้ากดส่งได้ทันที (ไม่บังคับ)
            </label>
            <textarea
              rows={3}
              value={presetMessage}
              onChange={(e) => setPresetMessage(e.target.value)}
              className="w-full rounded-xl border border-[#CBD5E1] px-3 py-2 text-sm text-[#1E293B]"
            />
          </div>

          <div className="rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] p-3 space-y-2">
            <p className="text-[11px] font-semibold text-slate-500">ลิงก์ที่สร้างได้</p>
            <p className="text-xs font-mono break-all text-[#0F766E]">{generatedUrl}</p>
            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#0F766E] px-4 py-2 text-xs font-semibold text-white hover:bg-[#115E59] cursor-pointer"
            >
              <Copy className="h-3.5 w-3.5" />
              คัดลอกลิงก์
            </button>
          </div>
        </div>

        <div className="lg:col-span-5 rounded-2xl border border-[#99F6E4] bg-[#F0FDFA] p-5 flex flex-col items-center justify-center gap-4">
          <div className="flex items-center gap-2 text-[#0F766E]">
            <MessageCircle className="h-5 w-5" />
            <h2 className="text-sm font-bold">QR Code สำหรับสแกนทักแชต</h2>
          </div>

          <div className="keep-light rounded-2xl bg-white p-4 border border-[#99F6E4] shadow-xs">
            {qrDataUrl ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={qrDataUrl} alt="Chat Quick Link QR Code" className="h-52 w-52 object-contain" />
            ) : (
              <div className="h-52 w-52 flex items-center justify-center text-xs text-slate-400">
                กำลังสร้าง QR...
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={handleDownloadQr}
            disabled={!qrDataUrl}
            className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-[#0F766E] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#115E59] disabled:opacity-50 cursor-pointer"
          >
            <Download className="h-4 w-4" />
            ดาวน์โหลด QR Code (PNG)
          </button>
        </div>
      </div>
    </ToolShell>
  );
}
