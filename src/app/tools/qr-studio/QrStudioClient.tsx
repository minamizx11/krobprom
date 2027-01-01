"use client";

import React, { useEffect, useMemo, useState } from "react";
import QRCode from "qrcode";
import {
  ScanQrCode,
  Link2,
  Wifi,
  Phone,
  Type,
  Download,
  Copy,
} from "lucide-react";
import { ToolShell } from "@/components/ToolShell";
import { useToast } from "@/components/Toast";

type QrMode = "url" | "wifi" | "phone-sms" | "text";
type WifiAuth = "WPA" | "WEP" | "nopass";
type QrSize = 300 | 512 | 1024;

function escapeWifiField(val: string): string {
  return val.replace(/([\\;,:"])/g, "\\$1");
}

function downloadBlob(blob: Blob, filename: string) {
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  link.click();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export function QrStudioClient() {
  const { showToast } = useToast();

  const [mode, setMode] = useState<QrMode>("url");

  // Mode inputs
  const [urlValue, setUrlValue] = useState<string>("https://krobprom.vercel.app");
  const [wifiSsid, setWifiSsid] = useState<string>("KrobProm_Home_5G");
  const [wifiPassword, setWifiPassword] = useState<string>("");
  const [wifiAuth, setWifiAuth] = useState<WifiAuth>("WPA");
  const [phoneType, setPhoneType] = useState<"tel" | "sms">("tel");
  const [phoneNumber, setPhoneNumber] = useState<string>("0812345678");
  const [smsBody, setSmsBody] = useState<string>("");
  const [plainText, setPlainText] = useState<string>("สวัสดีจาก KrobProm (ครบพร้อม)");

  // Appearance
  const [fgColor, setFgColor] = useState<string>("#0F172A");
  const [bgColor, setBgColor] = useState<string>("#FFFFFF");
  const [size, setSize] = useState<QrSize>(512);

  // Outputs
  const [pngUrl, setPngUrl] = useState<string | null>(null);
  const [svgMarkup, setSvgMarkup] = useState<string | null>(null);

  const payload = useMemo(() => {
    if (mode === "url") return urlValue.trim();
    if (mode === "wifi") {
      if (!wifiSsid.trim()) return "";
      const passPart =
        wifiAuth === "nopass" ? "" : `P:${escapeWifiField(wifiPassword)};`;
      return `WIFI:T:${wifiAuth};S:${escapeWifiField(wifiSsid.trim())};${passPart};`;
    }
    if (mode === "phone-sms") {
      const cleaned = phoneNumber.replace(/\s+/g, "");
      if (!cleaned) return "";
      if (phoneType === "tel") return `tel:${cleaned}`;
      return smsBody.trim()
        ? `SMSTO:${cleaned}:${smsBody.trim()}`
        : `SMSTO:${cleaned}:`;
    }
    return plainText.trim();
  }, [
    mode,
    urlValue,
    wifiSsid,
    wifiPassword,
    wifiAuth,
    phoneType,
    phoneNumber,
    smsBody,
    plainText,
  ]);

  useEffect(() => {
    if (!payload) {
      const raf = window.requestAnimationFrame(() => {
        setPngUrl(null);
        setSvgMarkup(null);
      });
      return () => window.cancelAnimationFrame(raf);
    }

    let cancelled = false;
    const opts = {
      width: size,
      margin: 2,
      errorCorrectionLevel: "M" as const,
      color: { dark: fgColor, light: bgColor },
    };

    Promise.all([
      QRCode.toDataURL(payload, opts),
      QRCode.toString(payload, { ...opts, type: "svg" }),
    ])
      .then(([dataUrl, svg]) => {
        if (!cancelled) {
          setPngUrl(dataUrl);
          setSvgMarkup(svg);
        }
      })
      .catch(() => {
        if (!cancelled) {
          setPngUrl(null);
          setSvgMarkup(null);
        }
      });

    return () => {
      cancelled = true;
    };
  }, [payload, fgColor, bgColor, size]);

  const handleDownloadPng = () => {
    if (!pngUrl) return;
    const link = document.createElement("a");
    link.href = pngUrl;
    link.download = `krobprom-qr-${mode}-${size}px.png`;
    link.click();
    showToast(`ดาวน์โหลด QR Code PNG (${size}×${size} px) แล้ว`, "success");
  };

  const handleDownloadSvg = () => {
    if (!svgMarkup) return;
    const blob = new Blob([svgMarkup], { type: "image/svg+xml;charset=utf-8" });
    downloadBlob(blob, `krobprom-qr-${mode}.svg`);
    showToast("ดาวน์โหลด QR Code SVG (Vector คมชัดไม่แตก) แล้ว", "success");
  };

  const handleCopyPayload = async () => {
    if (!payload) return;
    try {
      await navigator.clipboard.writeText(payload);
      showToast("คัดลอกข้อมูลต้นทางของ QR แล้ว", "success");
    } catch {
      showToast("ไม่สามารถคัดลอกได้", "warning");
    }
  };

  return (
    <ToolShell
      categoryLabel="รูปภาพ & ไฟล์"
      title="สร้าง QR Code อเนกประสงค์"
      description="สร้างรหัส QR Code สำหรับลิงก์เว็บไซต์, รหัส Wi-Fi บ้าน/ร้านค้า, เบอร์โทร/SMS และข้อความทั่วไป ปรับสีและขนาดได้ ส่งออกทั้งไฟล์ PNG และ SVG ในเครื่อง 100%"
    >
      <div className="grid gap-6 lg:grid-cols-12">
        {/* Left: Mode & Inputs */}
        <div className="lg:col-span-7 space-y-5">
          {/* Mode Tabs */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            {(
              [
                { id: "url", label: "ลิงก์ (URL)", icon: Link2 },
                { id: "wifi", label: "Wi-Fi", icon: Wifi },
                { id: "phone-sms", label: "โทร / SMS", icon: Phone },
                { id: "text", label: "ข้อความ", icon: Type },
              ] as const
            ).map((item) => {
              const Icon = item.icon;
              const active = mode === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setMode(item.id)}
                  className={`inline-flex items-center justify-center gap-1.5 rounded-xl border px-3 py-2.5 text-xs font-bold transition-colors cursor-pointer ${
                    active
                      ? "border-[#0F766E] bg-[#0F766E] text-white"
                      : "border-[#E2E8F0] bg-white text-slate-600 hover:border-[#99F6E4]"
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  {item.label}
                </button>
              );
            })}
          </div>

          {/* Mode Form */}
          <div className="rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-xs space-y-4">
            {mode === "url" && (
              <div>
                <label
                  htmlFor="qr-url"
                  className="block text-xs font-semibold text-slate-600 mb-1.5"
                >
                  ลิงก์เว็บไซต์ (URL)
                </label>
                <input
                  id="qr-url"
                  type="url"
                  value={urlValue}
                  onChange={(e) => setUrlValue(e.target.value)}
                  placeholder="https://example.com"
                  className="w-full rounded-xl border border-[#CBD5E1] px-3.5 py-2.5 text-sm font-medium"
                />
              </div>
            )}

            {mode === "wifi" && (
              <div className="space-y-3">
                <div>
                  <label
                    htmlFor="qr-ssid"
                    className="block text-xs font-semibold text-slate-600 mb-1"
                  >
                    ชื่อเครือข่าย Wi-Fi (SSID)
                  </label>
                  <input
                    id="qr-ssid"
                    type="text"
                    value={wifiSsid}
                    onChange={(e) => setWifiSsid(e.target.value)}
                    className="w-full rounded-xl border border-[#CBD5E1] px-3.5 py-2.5 text-sm font-medium"
                  />
                </div>
                <div className="grid gap-3 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="qr-auth"
                      className="block text-xs font-semibold text-slate-600 mb-1"
                    >
                      ประเภทความปลอดภัย
                    </label>
                    <select
                      id="qr-auth"
                      value={wifiAuth}
                      onChange={(e) => setWifiAuth(e.target.value as WifiAuth)}
                      className="w-full rounded-xl border border-[#CBD5E1] px-3 py-2.5 text-sm font-medium"
                    >
                      <option value="WPA">WPA / WPA2 / WPA3</option>
                      <option value="WEP">WEP</option>
                      <option value="nopass">ไม่มีรหัสผ่าน (Open)</option>
                    </select>
                  </div>
                  {wifiAuth !== "nopass" && (
                    <div>
                      <label
                        htmlFor="qr-pass"
                        className="block text-xs font-semibold text-slate-600 mb-1"
                      >
                        รหัสผ่าน Wi-Fi
                      </label>
                      <input
                        id="qr-pass"
                        type="text"
                        value={wifiPassword}
                        onChange={(e) => setWifiPassword(e.target.value)}
                        placeholder="กรอกรหัสผ่าน Wi-Fi"
                        className="w-full rounded-xl border border-[#CBD5E1] px-3.5 py-2.5 text-sm font-medium"
                      />
                    </div>
                  )}
                </div>
              </div>
            )}

            {mode === "phone-sms" && (
              <div className="space-y-3">
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => setPhoneType("tel")}
                    className={`rounded-xl border px-3.5 py-1.5 text-xs font-bold cursor-pointer ${
                      phoneType === "tel"
                        ? "border-[#0F766E] bg-[#F0FDFA] text-[#0F766E]"
                        : "border-[#E2E8F0] text-slate-600"
                    }`}
                  >
                    โทรออก (TEL)
                  </button>
                  <button
                    type="button"
                    onClick={() => setPhoneType("sms")}
                    className={`rounded-xl border px-3.5 py-1.5 text-xs font-bold cursor-pointer ${
                      phoneType === "sms"
                        ? "border-[#0F766E] bg-[#F0FDFA] text-[#0F766E]"
                        : "border-[#E2E8F0] text-slate-600"
                    }`}
                  >
                    ส่งข้อความ (SMS)
                  </button>
                </div>
                <div>
                  <label
                    htmlFor="qr-phone"
                    className="block text-xs font-semibold text-slate-600 mb-1"
                  >
                    เบอร์โทรศัพท์
                  </label>
                  <input
                    id="qr-phone"
                    type="tel"
                    value={phoneNumber}
                    onChange={(e) => setPhoneNumber(e.target.value)}
                    className="w-full rounded-xl border border-[#CBD5E1] px-3.5 py-2.5 text-sm font-mono font-semibold"
                  />
                </div>
                {phoneType === "sms" && (
                  <div>
                    <label
                      htmlFor="qr-sms-body"
                      className="block text-xs font-semibold text-slate-600 mb-1"
                    >
                      ข้อความ SMS (ไม่บังคับ)
                    </label>
                    <input
                      id="qr-sms-body"
                      type="text"
                      value={smsBody}
                      onChange={(e) => setSmsBody(e.target.value)}
                      placeholder="ข้อความที่ต้องการส่งล่วงหน้า"
                      className="w-full rounded-xl border border-[#CBD5E1] px-3.5 py-2.5 text-sm"
                    />
                  </div>
                )}
              </div>
            )}

            {mode === "text" && (
              <div>
                <label
                  htmlFor="qr-text"
                  className="block text-xs font-semibold text-slate-600 mb-1.5"
                >
                  ข้อความทั่วไป
                </label>
                <textarea
                  id="qr-text"
                  rows={3}
                  value={plainText}
                  onChange={(e) => setPlainText(e.target.value)}
                  className="w-full rounded-xl border border-[#CBD5E1] p-3 text-sm"
                />
              </div>
            )}

            {/* Color & Size */}
            <div className="grid gap-4 sm:grid-cols-3 border-t border-[#E2E8F0] pt-4">
              <div>
                <label
                  htmlFor="qr-fg"
                  className="block text-xs font-semibold text-slate-600 mb-1"
                >
                  สีจุด QR
                </label>
                <div className="flex items-center gap-2">
                  <input
                    id="qr-fg"
                    type="color"
                    value={fgColor}
                    onChange={(e) => setFgColor(e.target.value)}
                    className="h-9 w-12 cursor-pointer rounded-lg border border-[#CBD5E1] p-0.5!"
                  />
                  <span className="text-xs font-mono text-slate-500">
                    {fgColor}
                  </span>
                </div>
              </div>
              <div>
                <label
                  htmlFor="qr-bg"
                  className="block text-xs font-semibold text-slate-600 mb-1"
                >
                  สีพื้นหลัง
                </label>
                <div className="flex items-center gap-2">
                  <input
                    id="qr-bg"
                    type="color"
                    value={bgColor}
                    onChange={(e) => setBgColor(e.target.value)}
                    className="h-9 w-12 cursor-pointer rounded-lg border border-[#CBD5E1] p-0.5!"
                  />
                  <span className="text-xs font-mono text-slate-500">
                    {bgColor}
                  </span>
                </div>
              </div>
              <div>
                <span className="block text-xs font-semibold text-slate-600 mb-1">
                  ขนาดส่งออก (PNG)
                </span>
                <div className="grid grid-cols-3 gap-1">
                  {([300, 512, 1024] as QrSize[]).map((sz) => (
                    <button
                      key={sz}
                      type="button"
                      onClick={() => setSize(sz)}
                      className={`rounded-lg border py-1.5 text-[11px] font-bold cursor-pointer ${
                        size === sz
                          ? "border-[#0F766E] bg-[#F0FDFA] text-[#0F766E]"
                          : "border-[#E2E8F0] text-slate-600"
                      }`}
                    >
                      {sz}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right: QR Preview & Downloads */}
        <div className="lg:col-span-5">
          <div className="rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-xs space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-base font-bold text-[#1E293B]">
                <ScanQrCode className="h-4 w-4 text-[#0F766E]" />
                <span>พรีวิว QR Code</span>
              </div>
              {payload && (
                <button
                  type="button"
                  onClick={handleCopyPayload}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-[#0F766E] hover:underline cursor-pointer"
                >
                  <Copy className="h-3.5 w-3.5" />
                  คัดลอกข้อมูล
                </button>
              )}
            </div>

            <div className="keep-light flex flex-col items-center justify-center rounded-2xl border border-[#CBD5E1] bg-white p-6 min-h-64">
              {pngUrl ? (
                /* eslint-disable-next-line @next/next/no-img-element */
                <img
                  src={pngUrl}
                  alt="Generated QR Code"
                  className="h-56 w-56 rounded-lg object-contain"
                />
              ) : (
                <p className="text-xs text-slate-400">
                  กรอกข้อมูลทางด้านซ้ายเพื่อสร้าง QR Code
                </p>
              )}
            </div>

            <div className="grid gap-2.5 sm:grid-cols-2">
              <button
                type="button"
                onClick={handleDownloadPng}
                disabled={!pngUrl}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#0F766E] px-4 py-2.5 text-xs font-bold text-white hover:bg-[#115E59] disabled:opacity-50 cursor-pointer"
              >
                <Download className="h-4 w-4" />
                ดาวน์โหลด PNG ({size}px)
              </button>
              <button
                type="button"
                onClick={handleDownloadSvg}
                disabled={!svgMarkup}
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#99F6E4] bg-[#F0FDFA] px-4 py-2.5 text-xs font-bold text-[#0F766E] hover:bg-[#CCFBF1] disabled:opacity-50 cursor-pointer"
              >
                <Download className="h-4 w-4" />
                ดาวน์โหลด SVG (Vector)
              </button>
            </div>
          </div>
        </div>
      </div>
    </ToolShell>
  );
}
