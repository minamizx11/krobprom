"use client";

import React, { useEffect, useMemo, useState } from "react";
import QRCode from "qrcode";
import {
  QrCode,
  Users,
  ReceiptText,
  Plus,
  Trash2,
  Copy,
  Download,
  Check,
  ShieldCheck,
  AlertTriangle,
} from "lucide-react";
import { ToolShell } from "@/components/ToolShell";
import { useToast } from "@/components/Toast";
import {
  generatePromptPayPayload,
  parsePromptPayTarget,
} from "@/lib/promptpay";

type SplitMode = "equal" | "itemized";

interface Member {
  id: string;
  name: string;
}

interface BillItem {
  id: string;
  name: string;
  price: string;
  sharedBy: string[];
}

function formatMoney(val: number): string {
  return val.toLocaleString("th-TH", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
}

export function PromptPaySplitClient() {
  const { showToast } = useToast();

  const [splitMode, setSplitMode] = useState<SplitMode>("equal");
  const [billTitle, setBillTitle] = useState<string>("มื้อเย็นกับเพื่อน");
  const [promptPayInput, setPromptPayInput] = useState<string>("");

  // Tax & SC shared settings
  const [enableSc, setEnableSc] = useState<boolean>(true);
  const [scPercent, setScPercent] = useState<string>("10");
  const [enableVat, setEnableVat] = useState<boolean>(true);
  const [roundUpBaht, setRoundUpBaht] = useState<boolean>(false);

  // Equal mode state
  const [equalSubtotal, setEqualSubtotal] = useState<string>("1200");
  const [peopleCount, setPeopleCount] = useState<number>(4);

  // Itemized mode state
  const [members, setMembers] = useState<Member[]>([
    { id: "m1", name: "เพื่อน A" },
    { id: "m2", name: "เพื่อน B" },
    { id: "m3", name: "เพื่อน C" },
  ]);
  const [newMemberName, setNewMemberName] = useState<string>("");
  const [items, setItems] = useState<BillItem[]>([
    { id: "i1", name: "ชุดหมูรวม (แชร์ทุกคน)", price: "590", sharedBy: ["m1", "m2", "m3"] },
    { id: "i2", name: "กุ้งแม่น้ำ", price: "320", sharedBy: ["m1", "m2"] },
    { id: "i3", name: "เครื่องดื่มรีฟิล", price: "150", sharedBy: ["m1", "m2", "m3"] },
  ]);
  const [selectedQrMemberId, setSelectedQrMemberId] = useState<string>("m1");

  // QR Code Data URL
  const [qrDataUrl, setQrDataUrl] = useState<string | null>(null);

  const parsedTarget = useMemo(
    () => parsePromptPayTarget(promptPayInput),
    [promptPayInput]
  );

  // Multiplier for SC & VAT (Thai restaurant standard: VAT 7% applied on Subtotal + SC)
  const scRate = enableSc ? Math.max(0, Number(scPercent) || 0) / 100 : 0;
  const vatRate = enableVat ? 0.07 : 0;

  // Equal split calculation
  const equalCalc = useMemo(() => {
    const sub = Math.max(0, Number(equalSubtotal) || 0);
    const sc = sub * scRate;
    const vat = (sub + sc) * vatRate;
    const grandTotal = sub + sc + vat;
    const safePeople = Math.max(1, peopleCount);
    const rawPerPerson = grandTotal / safePeople;
    const perPerson = roundUpBaht
      ? Math.ceil(rawPerPerson)
      : Math.round(rawPerPerson * 100) / 100;

    return { sub, sc, vat, grandTotal, perPerson, safePeople };
  }, [equalSubtotal, scRate, vatRate, peopleCount, roundUpBaht]);

  // Itemized split calculation
  const itemizedCalc = useMemo(() => {
    const memberTotals: Record<string, number> = {};
    members.forEach((m) => {
      memberTotals[m.id] = 0;
    });

    let subtotal = 0;
    let unassignedCount = 0;
    items.forEach((item) => {
      const price = Math.max(0, Number(item.price) || 0);
      const validSharers = item.sharedBy.filter((id) =>
        members.some((m) => m.id === id)
      );
      if (price > 0 && validSharers.length === 0) {
        unassignedCount += 1;
      } else if (price > 0 && validSharers.length > 0) {
        subtotal += price;
        const share = price / validSharers.length;
        validSharers.forEach((id) => {
          memberTotals[id] = (memberTotals[id] ?? 0) + share;
        });
      }
    });

    const sc = subtotal * scRate;
    const vat = (subtotal + sc) * vatRate;
    const grandTotal = subtotal + sc + vat;
    const multiplier = subtotal > 0 ? grandTotal / subtotal : 1;

    const perMember = members.map((m) => {
      const base = memberTotals[m.id] ?? 0;
      const rawFinal = base * multiplier;
      const finalAmount = roundUpBaht
        ? Math.ceil(rawFinal)
        : Math.round(rawFinal * 100) / 100;
      return {
        id: m.id,
        name: m.name,
        base,
        finalAmount,
      };
    });

    return { subtotal, sc, vat, grandTotal, perMember, unassignedCount };
  }, [members, items, scRate, vatRate, roundUpBaht]);

  // Active amount & label for QR generation
  const activeQrTarget = useMemo(() => {
    if (splitMode === "equal") {
      return {
        memberId: "",
        label: `ยอดคนละ (${equalCalc.safePeople} คน)`,
        amount: equalCalc.perPerson,
      };
    }
    const found =
      itemizedCalc.perMember.find((m) => m.id === selectedQrMemberId) ??
      itemizedCalc.perMember[0];
    return {
      memberId: found?.id ?? "",
      label: found ? `ยอดของ ${found.name}` : "ยอดรวม",
      amount: found ? found.finalAmount : 0,
    };
  }, [splitMode, equalCalc, itemizedCalc, selectedQrMemberId]);

  // Generate QR Code DataURL on client
  useEffect(() => {
    if (!parsedTarget.valid) {
      const raf = window.requestAnimationFrame(() => setQrDataUrl(null));
      return () => window.cancelAnimationFrame(raf);
    }

    let cancelled = false;
    try {
      const payload = generatePromptPayPayload(
        parsedTarget.digits,
        activeQrTarget.amount > 0 ? activeQrTarget.amount : undefined
      );
      QRCode.toDataURL(payload, {
        width: 320,
        margin: 2,
        errorCorrectionLevel: "M",
        color: {
          dark: "#0F172A",
          light: "#FFFFFF",
        },
      })
        .then((url) => {
          if (!cancelled) setQrDataUrl(url);
        })
        .catch(() => {
          if (!cancelled) setQrDataUrl(null);
        });
    } catch {
      const raf = window.requestAnimationFrame(() => setQrDataUrl(null));
      return () => window.cancelAnimationFrame(raf);
    }

    return () => {
      cancelled = true;
    };
  }, [parsedTarget.valid, parsedTarget.digits, activeQrTarget.amount]);

  // Member & Item handlers
  const handleAddMember = () => {
    const name = newMemberName.trim();
    if (!name) {
      showToast("กรุณากรอกชื่อสมาชิกก่อนเพิ่ม", "warning");
      return;
    }
    const id = `m-${Date.now()}`;
    setMembers((prev) => [...prev, { id, name }]);
    setNewMemberName("");
    showToast(`เพิ่ม "${name}" เข้าวงแล้ว`, "success");
  };

  const handleRemoveMember = (id: string) => {
    if (members.length <= 1) {
      showToast("ต้องมีสมาชิกอย่างน้อย 1 คน", "warning");
      return;
    }
    const remaining = members.filter((m) => m.id !== id);
    setMembers(remaining);
    if (id === selectedQrMemberId) {
      setSelectedQrMemberId(remaining[0]?.id ?? "");
    }
    setItems((prev) =>
      prev.map((it) => ({
        ...it,
        sharedBy: it.sharedBy.filter((mid) => mid !== id),
      }))
    );
  };

  const handleAddItem = () => {
    const id = `i-${Date.now()}`;
    setItems((prev) => [
      ...prev,
      {
        id,
        name: `รายการที่ ${prev.length + 1}`,
        price: "0",
        sharedBy: members.map((m) => m.id),
      },
    ]);
  };

  const handleToggleItemMember = (itemId: string, memberId: string) => {
    setItems((prev) =>
      prev.map((it) => {
        if (it.id !== itemId) return it;
        const exists = it.sharedBy.includes(memberId);
        return {
          ...it,
          sharedBy: exists
            ? it.sharedBy.filter((id) => id !== memberId)
            : [...it.sharedBy, memberId],
        };
      })
    );
  };

  // Build LINE summary text
  const buildLineSummaryText = () => {
    const title = billTitle.trim() || "สรุปหารบิล";
    const lines: string[] = [`🧾 ${title}`];

    if (splitMode === "equal") {
      lines.push(`• ยอดอาหาร: ${formatMoney(equalCalc.sub)} บาท`);
      if (enableSc) lines.push(`• Service Charge (${scPercent}%): ${formatMoney(equalCalc.sc)} บาท`);
      if (enableVat) lines.push(`• VAT 7%: ${formatMoney(equalCalc.vat)} บาท`);
      lines.push(`• ยอดรวมสุทธิ: ${formatMoney(equalCalc.grandTotal)} บาท`);
      lines.push(
        `👉 หาร ${equalCalc.safePeople} คน = คนละ ${formatMoney(equalCalc.perPerson)} บาท`
      );
    } else {
      lines.push(`• ยอดอาหารรวม: ${formatMoney(itemizedCalc.subtotal)} บาท`);
      if (enableSc) lines.push(`• Service Charge (${scPercent}%): ${formatMoney(itemizedCalc.sc)} บาท`);
      if (enableVat) lines.push(`• VAT 7%: ${formatMoney(itemizedCalc.vat)} บาท`);
      lines.push(`• ยอดรวมสุทธิ: ${formatMoney(itemizedCalc.grandTotal)} บาท`);
      lines.push("----------------");
      itemizedCalc.perMember.forEach((m) => {
        lines.push(`• ${m.name}: ${formatMoney(m.finalAmount)} บาท`);
      });
    }

    if (parsedTarget.valid) {
      lines.push("----------------");
      lines.push(`💳 พร้อมเพย์: ${parsedTarget.formatted}`);
    }

    return lines.join("\n");
  };

  const handleCopyLineSummary = async () => {
    try {
      await navigator.clipboard.writeText(buildLineSummaryText());
      showToast("คัดลอกสรุปบิลพร้อมส่งเข้า LINE แล้ว!", "success");
    } catch {
      showToast("ไม่สามารถคัดลอกอัตโนมัติได้ กรุณาลองใหม่อีกครั้ง", "warning");
    }
  };

  const handleDownloadSummaryCard = async () => {
    try {
      const width = 900;
      const memberLines =
        splitMode === "itemized" ? itemizedCalc.perMember.length : 1;
      const height = 560 + memberLines * 44 + (qrDataUrl ? 340 : 0);

      const canvas = document.createElement("canvas");
      canvas.width = width;
      canvas.height = height;
      const ctx = canvas.getContext("2d");
      if (!ctx) throw new Error("Canvas error");

      // Background
      ctx.fillStyle = "#F8FAFC";
      ctx.fillRect(0, 0, width, height);

      // Card container
      ctx.fillStyle = "#FFFFFF";
      ctx.fillRect(36, 36, width - 72, height - 72);
      ctx.strokeStyle = "#E2E8F0";
      ctx.lineWidth = 3;
      ctx.strokeRect(36, 36, width - 72, height - 72);

      // Deep Teal header band
      ctx.fillStyle = "#0F766E";
      ctx.fillRect(36, 36, width - 72, 120);

      ctx.fillStyle = "#FFFFFF";
      ctx.font = '700 36px "IBM Plex Sans Thai", sans-serif';
      ctx.textAlign = "left";
      ctx.fillText(billTitle.trim() || "สรุปหารบิล", 76, 96, width - 160);

      ctx.fillStyle = "#CCFBF1";
      ctx.font = '500 20px "IBM Plex Sans Thai", sans-serif';
      ctx.fillText("สร้างด้วย KrobProm (ครบพร้อม) • Client-side 100%", 76, 134);

      let y = 210;
      ctx.fillStyle = "#1E293B";
      ctx.font = '600 24px "IBM Plex Sans Thai", sans-serif';

      const grandTotal =
        splitMode === "equal" ? equalCalc.grandTotal : itemizedCalc.grandTotal;
      const sub =
        splitMode === "equal" ? equalCalc.sub : itemizedCalc.subtotal;
      const sc = splitMode === "equal" ? equalCalc.sc : itemizedCalc.sc;
      const vat = splitMode === "equal" ? equalCalc.vat : itemizedCalc.vat;

      const drawRow = (left: string, right: string, bold = false, color = "#334155") => {
        ctx.fillStyle = color;
        ctx.font = `${bold ? "700" : "500"} ${bold ? 28 : 22}px "IBM Plex Sans Thai", sans-serif`;
        ctx.textAlign = "left";
        ctx.fillText(left, 76, y, 480);
        ctx.textAlign = "right";
        ctx.fillText(right, width - 76, y);
        y += bold ? 48 : 38;
      };

      drawRow("ยอดรายการรวม", `${formatMoney(sub)} บาท`);
      if (enableSc) drawRow(`Service Charge (${scPercent}%)`, `${formatMoney(sc)} บาท`);
      if (enableVat) drawRow("VAT 7%", `${formatMoney(vat)} บาท`);

      ctx.strokeStyle = "#E2E8F0";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(76, y - 14);
      ctx.lineTo(width - 76, y - 14);
      ctx.stroke();
      y += 16;

      drawRow("ยอดรวมสุทธิ", `${formatMoney(grandTotal)} บาท`, true, "#0F766E");
      y += 10;

      if (splitMode === "equal") {
        drawRow(
          `หารเท่ากัน ${equalCalc.safePeople} คน (คนละ)`,
          `${formatMoney(equalCalc.perPerson)} บาท`,
          true,
          "#1E293B"
        );
      } else {
        ctx.fillStyle = "#64748B";
        ctx.font = '700 20px "IBM Plex Sans Thai", sans-serif';
        ctx.textAlign = "left";
        ctx.fillText("สรุปยอดรายบุคคล", 76, y);
        y += 38;
        itemizedCalc.perMember.forEach((m) => {
          drawRow(m.name, `${formatMoney(m.finalAmount)} บาท`, false, "#1E293B");
        });
      }

      // Draw QR code if available
      if (qrDataUrl) {
        const qrImg = await new Promise<HTMLImageElement>((resolve, reject) => {
          const el = new window.Image();
          el.onload = () => resolve(el);
          el.onerror = () => reject(new Error("QR load error"));
          el.src = qrDataUrl;
        });

        y += 16;
        const qrSize = 240;
        const qrX = (width - qrSize) / 2;
        ctx.drawImage(qrImg, qrX, y, qrSize, qrSize);
        y += qrSize + 30;

        ctx.fillStyle = "#0F766E";
        ctx.font = '700 22px "IBM Plex Sans Thai", sans-serif';
        ctx.textAlign = "center";
        ctx.fillText(
          `PromptPay: ${parsedTarget.formatted} (${activeQrTarget.label}: ${formatMoney(activeQrTarget.amount)} บ.)`,
          width / 2,
          y,
          width - 140
        );
      }

      const blob = await new Promise<Blob | null>((resolve) =>
        canvas.toBlob((b) => resolve(b), "image/png")
      );
      if (!blob) throw new Error("Blob error");

      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.download = `krobprom-bill-split-${new Date().toISOString().slice(0, 10)}.png`;
      link.href = url;
      link.click();
      window.setTimeout(() => URL.revokeObjectURL(url), 1000);
      showToast("ดาวน์โหลดการ์ดสรุปบิล (PNG) เรียบร้อยแล้ว!", "success");
    } catch {
      showToast("ไม่สามารถสร้างการ์ดสรุปได้ กรุณาลองใหม่อีกครั้ง", "warning");
    }
  };

  return (
    <ToolShell
      categoryLabel="การเงิน & วางแผนชีวิต"
      title="หารบิล & สร้าง QR พร้อมเพย์"
      description="คำนวณหารค่าอาหารและค่าใช้จ่ายกลุ่มทั้งแบบหารเท่ากันและหารตามรายการ รวม Service Charge และ VAT 7% พร้อมสร้างรหัส QR พร้อมเพย์มาตรฐาน ธปท. ในเบราว์เซอร์ 100%"
      disclaimer="สร้างรหัส QR มาตรฐานบนเบราว์เซอร์ของคุณเท่านั้น KrobProm ไม่เก็บเบอร์โทร เลขบัตร หรือทำหน้าที่รับฝากเงิน โปรดตรวจสอบชื่อบัญชีผู้รับในแอปธนาคารก่อนกดยืนยันโอนทุกครั้ง"
    >
      <div className="grid gap-6 lg:grid-cols-12">
        {/* Left: Bill Controls */}
        <div className="lg:col-span-7 space-y-5">
          {/* Mode Switcher */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div
              className="inline-flex rounded-2xl border border-[#E2E8F0] bg-white p-1.5 shadow-xs"
              role="tablist"
            >
              <button
                type="button"
                role="tab"
                aria-selected={splitMode === "equal"}
                onClick={() => setSplitMode("equal")}
                className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-sm font-bold transition-colors cursor-pointer ${
                  splitMode === "equal"
                    ? "bg-[#0F766E] text-white"
                    : "text-slate-600 hover:text-[#0F766E]"
                }`}
              >
                <Users className="h-4 w-4" />
                หารเท่ากัน
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={splitMode === "itemized"}
                onClick={() => setSplitMode("itemized")}
                className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-sm font-bold transition-colors cursor-pointer ${
                  splitMode === "itemized"
                    ? "bg-[#0F766E] text-white"
                    : "text-slate-600 hover:text-[#0F766E]"
                }`}
              >
                <ReceiptText className="h-4 w-4" />
                หารตามรายการ
              </button>
            </div>
          </div>

          {/* Bill Title & SC/VAT */}
          <div className="rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-xs space-y-4">
            <div>
              <label
                htmlFor="bill-title"
                className="block text-xs font-semibold text-slate-600 mb-1.5"
              >
                ชื่อบิล / ชื่อมื้ออาหาร
              </label>
              <input
                id="bill-title"
                type="text"
                value={billTitle}
                onChange={(e) => setBillTitle(e.target.value)}
                maxLength={60}
                className="w-full rounded-xl border border-[#CBD5E1] px-3.5 py-2.5 text-sm font-medium text-[#1E293B] focus:border-[#0F766E] focus:outline-none focus:ring-2 focus:ring-[#99F6E4]"
                placeholder="เช่น ชาบูเย็นนี้, ทริปบางแสน"
              />
            </div>

            {/* SC, VAT, Round-up toggles */}
            <div className="grid gap-2.5 sm:grid-cols-3">
              <div className="rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-3 space-y-2">
                <label className="flex items-center gap-2 text-xs font-bold text-[#1E293B] cursor-pointer">
                  <input
                    type="checkbox"
                    checked={enableSc}
                    onChange={(e) => setEnableSc(e.target.checked)}
                    className="h-4 w-4 accent-[#0F766E]"
                  />
                  <span>Service Charge</span>
                </label>
                {enableSc && (
                  <div className="flex items-center gap-1.5">
                    <input
                      type="number"
                      min={0}
                      max={30}
                      step={1}
                      value={scPercent}
                      onChange={(e) => setScPercent(e.target.value)}
                      aria-label="เปอร์เซ็นต์ Service Charge"
                      className="w-16 rounded-lg border border-[#CBD5E1] bg-white px-2 py-1 text-xs font-bold text-[#0F766E]"
                    />
                    <span className="text-xs text-slate-500">%</span>
                  </div>
                )}
              </div>

              <label className="flex items-center gap-2 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-3 text-xs font-bold text-[#1E293B] cursor-pointer">
                <input
                  type="checkbox"
                  checked={enableVat}
                  onChange={(e) => setEnableVat(e.target.checked)}
                  className="h-4 w-4 accent-[#0F766E]"
                />
                <span>บวก VAT 7%</span>
              </label>

              <label className="flex items-center gap-2 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-3 text-xs font-bold text-[#1E293B] cursor-pointer">
                <input
                  type="checkbox"
                  checked={roundUpBaht}
                  onChange={(e) => setRoundUpBaht(e.target.checked)}
                  className="h-4 w-4 accent-[#0F766E]"
                />
                <span>ปัดเศษขึ้นเป็นจำนวนเต็มบาท</span>
              </label>
            </div>
          </div>

          {/* MODE 1: EQUAL SPLIT */}
          {splitMode === "equal" && (
            <div className="rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-xs space-y-4">
              <h2 className="text-base font-bold text-[#1E293B]">
                กรอกยอดบิลและจำนวนคน
              </h2>
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="equal-subtotal"
                    className="block text-xs font-semibold text-slate-600 mb-1.5"
                  >
                    ยอดอาหารรวมก่อน SC/VAT (บาท)
                  </label>
                  <input
                    id="equal-subtotal"
                    type="number"
                    min={0}
                    step="10"
                    value={equalSubtotal}
                    onChange={(e) => setEqualSubtotal(e.target.value)}
                    className="w-full rounded-xl border border-[#CBD5E1] px-3.5 py-2.5 text-base font-bold text-[#1E293B] focus:border-[#0F766E] focus:outline-none focus:ring-2 focus:ring-[#99F6E4]"
                  />
                </div>
                <div>
                  <label
                    htmlFor="equal-people"
                    className="block text-xs font-semibold text-slate-600 mb-1.5"
                  >
                    จำนวนคนหาร ({peopleCount} คน)
                  </label>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setPeopleCount((c) => Math.max(1, c - 1))}
                      className="h-11 w-11 rounded-xl border border-[#CBD5E1] bg-[#F8FAFC] text-lg font-bold text-[#1E293B] hover:border-[#0F766E] cursor-pointer"
                    >
                      −
                    </button>
                    <input
                      id="equal-people"
                      type="number"
                      min={1}
                      max={99}
                      value={peopleCount}
                      onChange={(e) =>
                        setPeopleCount(Math.max(1, Number(e.target.value) || 1))
                      }
                      className="h-11 flex-1 rounded-xl border border-[#CBD5E1] text-center text-base font-bold text-[#0F766E]"
                    />
                    <button
                      type="button"
                      onClick={() => setPeopleCount((c) => Math.min(99, c + 1))}
                      className="h-11 w-11 rounded-xl border border-[#CBD5E1] bg-[#F8FAFC] text-lg font-bold text-[#1E293B] hover:border-[#0F766E] cursor-pointer"
                    >
                      +
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* MODE 2: ITEMIZED SPLIT */}
          {splitMode === "itemized" && (
            <div className="space-y-4">
              {/* Members */}
              <div className="rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-xs space-y-3">
                <h2 className="text-sm font-bold text-[#1E293B]">
                  1. รายชื่อสมาชิก ({members.length} คน)
                </h2>
                <div className="flex flex-wrap gap-2">
                  {members.map((m) => (
                    <span
                      key={m.id}
                      className="inline-flex items-center gap-1.5 rounded-full border border-[#99F6E4] bg-[#F0FDFA] px-3 py-1 text-xs font-semibold text-[#115E59]"
                    >
                      {m.name}
                      <button
                        type="button"
                        onClick={() => handleRemoveMember(m.id)}
                        aria-label={`ลบ ${m.name}`}
                        className="rounded-full p-0.5 hover:bg-white/70 cursor-pointer"
                      >
                        <Trash2 className="h-3 w-3 text-slate-500 hover:text-[#D97706]" />
                      </button>
                    </span>
                  ))}
                </div>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={newMemberName}
                    onChange={(e) => setNewMemberName(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter") {
                        e.preventDefault();
                        handleAddMember();
                      }
                    }}
                    placeholder="พิมพ์ชื่อเพื่อนแล้วกดเพิ่ม..."
                    className="flex-1 rounded-xl border border-[#CBD5E1] px-3 py-2 text-xs font-medium focus:border-[#0F766E] focus:outline-none"
                  />
                  <button
                    type="button"
                    onClick={handleAddMember}
                    className="inline-flex items-center gap-1 rounded-xl bg-[#0F766E] px-3.5 py-2 text-xs font-bold text-white hover:bg-[#115E59] cursor-pointer"
                  >
                    <Plus className="h-3.5 w-3.5" />
                    เพิ่มคน
                  </button>
                </div>
              </div>

              {/* Items */}
              <div className="rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-xs space-y-3">
                <div className="flex items-center justify-between">
                  <h2 className="text-sm font-bold text-[#1E293B]">
                    2. รายการอาหารและคนร่วมจ่าย
                  </h2>
                  <button
                    type="button"
                    onClick={handleAddItem}
                    className="inline-flex items-center gap-1 rounded-xl border border-[#99F6E4] bg-[#F0FDFA] px-3 py-1.5 text-xs font-bold text-[#0F766E] hover:bg-[#CCFBF1] cursor-pointer"
                  >
                    <Plus className="h-3.5 w-3.5" />
                    เพิ่มรายการ
                  </button>
                </div>

                <div className="space-y-3">
                  {items.map((item) => {
                    const itemPrice = Math.max(0, Number(item.price) || 0);
                    const validSharerCount = item.sharedBy.filter((id) =>
                      members.some((m) => m.id === id)
                    ).length;
                    const isUnassigned = itemPrice > 0 && validSharerCount === 0;

                    return (
                      <div
                        key={item.id}
                        className={`rounded-xl border p-3.5 space-y-2.5 ${
                          isUnassigned
                            ? "border-[#FDE68A] bg-[#FFFBEB]/60"
                            : "border-[#E2E8F0] bg-[#F8FAFC]"
                        }`}
                      >
                        <div className="flex items-center gap-2">
                          <input
                            type="text"
                            value={item.name}
                            onChange={(e) =>
                              setItems((prev) =>
                                prev.map((it) =>
                                  it.id === item.id
                                    ? { ...it, name: e.target.value }
                                    : it
                                )
                              )
                            }
                            aria-label="ชื่อรายการอาหาร"
                            className="flex-1 rounded-lg border border-[#CBD5E1] bg-white px-2.5 py-1.5 text-xs font-semibold text-[#1E293B]"
                          />
                          <input
                            type="number"
                            min={0}
                            value={item.price}
                            onChange={(e) =>
                              setItems((prev) =>
                                prev.map((it) =>
                                  it.id === item.id
                                    ? { ...it, price: e.target.value }
                                    : it
                                )
                              )
                            }
                            aria-label="ราคา"
                            className="w-24 rounded-lg border border-[#CBD5E1] bg-white px-2.5 py-1.5 text-right text-xs font-bold text-[#0F766E]"
                          />
                          <span className="text-xs text-slate-500">บ.</span>
                          <button
                            type="button"
                            onClick={() =>
                              setItems((prev) =>
                                prev.filter((it) => it.id !== item.id)
                              )
                            }
                            aria-label="ลบรายการ"
                            className="rounded-lg p-1.5 text-slate-400 hover:bg-white hover:text-[#D97706] cursor-pointer"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>

                        <div className="flex flex-wrap items-center gap-1.5">
                          <span className="text-[11px] font-medium text-slate-500 mr-1">
                            คนร่วมจ่าย:
                          </span>
                          {members.map((m) => {
                            const checked = item.sharedBy.includes(m.id);
                            return (
                              <button
                                key={m.id}
                                type="button"
                                onClick={() => handleToggleItemMember(item.id, m.id)}
                                className={`inline-flex items-center gap-1 rounded-lg px-2.5 py-1 text-[11px] font-semibold transition-colors cursor-pointer ${
                                  checked
                                    ? "bg-[#0F766E] text-white"
                                    : "border border-[#CBD5E1] bg-white text-slate-500 hover:border-[#0F766E]"
                                }`}
                              >
                                {checked && <Check className="h-3 w-3" />}
                                {m.name}
                              </button>
                            );
                          })}
                        </div>

                        {isUnassigned && (
                          <div className="inline-flex items-center gap-1.5 rounded-lg border border-[#FDE68A] bg-[#FFFBEB] px-2.5 py-1 text-[11px] font-semibold text-[#B45309]">
                            <AlertTriangle className="h-3.5 w-3.5 shrink-0 text-[#D97706]" />
                            <span>ยังไม่ได้เลือกคนหาร (ไม่ถูกนำมารวมยอด)</span>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Right: Summary + PromptPay QR + Share */}
        <div className="lg:col-span-5 space-y-5">
          {/* Bill Summary Card */}
          <div className="rounded-2xl border border-[#99F6E4] bg-[#F0FDFA] p-5 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-base font-bold text-[#115E59]">
                สรุปยอดที่ต้องจ่าย
              </h2>
              <span className="rounded-full bg-white border border-[#99F6E4] px-2.5 py-0.5 text-[11px] font-bold text-[#0F766E]">
                {splitMode === "equal" ? "หารเท่ากัน" : "หารตามรายการ"}
              </span>
            </div>

            <div className="rounded-xl bg-white border border-[#99F6E4] p-4 space-y-2 text-xs">
              <div className="flex justify-between text-slate-600">
                <span>ยอดรายการรวม</span>
                <span>
                  {formatMoney(
                    splitMode === "equal" ? equalCalc.sub : itemizedCalc.subtotal
                  )}{" "}
                  บาท
                </span>
              </div>
              {enableSc && (
                <div className="flex justify-between text-slate-600">
                  <span>Service Charge ({scPercent}%)</span>
                  <span>
                    {formatMoney(
                      splitMode === "equal" ? equalCalc.sc : itemizedCalc.sc
                    )}{" "}
                    บาท
                  </span>
                </div>
              )}
              {enableVat && (
                <div className="flex justify-between text-slate-600">
                  <span>VAT 7%</span>
                  <span>
                    {formatMoney(
                      splitMode === "equal" ? equalCalc.vat : itemizedCalc.vat
                    )}{" "}
                    บาท
                  </span>
                </div>
              )}
              <div className="flex justify-between border-t border-[#E2E8F0] pt-2 text-sm font-bold text-[#1E293B]">
                <span>ยอดรวมสุทธิ</span>
                <span className="text-[#0F766E]">
                  {formatMoney(
                    splitMode === "equal"
                      ? equalCalc.grandTotal
                      : itemizedCalc.grandTotal
                  )}{" "}
                  บาท
                </span>
              </div>
            </div>

            {/* Per-person breakdown */}
            {splitMode === "equal" ? (
              <div className="rounded-xl bg-[#0F766E] p-4 text-white flex items-center justify-between">
                <div>
                  <p className="text-xs text-[#CCFBF1]">
                    หาร {equalCalc.safePeople} คน ตกคนละ
                  </p>
                  <p className="text-2xl font-bold mt-0.5">
                    {formatMoney(equalCalc.perPerson)} บาท
                  </p>
                </div>
                <Users className="h-8 w-8 text-[#99F6E4]" />
              </div>
            ) : (
              <div className="space-y-2">
                {itemizedCalc.unassignedCount > 0 && (
                  <div className="rounded-xl border border-[#FDE68A] bg-[#FFFBEB] px-3.5 py-2.5 text-xs font-semibold text-[#B45309] flex items-start gap-2">
                    <AlertTriangle className="h-4 w-4 shrink-0 text-[#D97706] mt-0.5" />
                    <span>
                      มี {itemizedCalc.unassignedCount} รายการที่ยังไม่ได้เลือกคนร่วมจ่าย
                      จึงยังไม่ถูกนำมารวมในยอดสุทธิ
                    </span>
                  </div>
                )}
                <p className="text-xs font-bold text-[#115E59]">
                  ยอดรายบุคคล (คลิกชื่อเพื่อสลับยอด QR พร้อมเพย์)
                </p>
                {itemizedCalc.perMember.map((m) => {
                  const active = m.id === activeQrTarget.memberId;
                  return (
                    <button
                      key={m.id}
                      type="button"
                      onClick={() => setSelectedQrMemberId(m.id)}
                      className={`w-full flex items-center justify-between rounded-xl border px-3.5 py-2.5 text-sm transition-colors cursor-pointer ${
                        active
                          ? "border-[#0F766E] bg-white ring-1 ring-[#0F766E]"
                          : "border-[#99F6E4] bg-white/80 hover:bg-white"
                      }`}
                    >
                      <span className="font-bold text-[#1E293B]">{m.name}</span>
                      <span className="font-bold text-[#0F766E]">
                        {formatMoney(m.finalAmount)} บาท
                      </span>
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          {/* Optional PromptPay QR Generator */}
          <div className="rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-xs space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <QrCode className="h-4 w-4 text-[#0F766E]" />
                <h2 className="text-base font-bold text-[#1E293B]">
                  สร้าง QR พร้อมเพย์ (ไม่บังคับ)
                </h2>
              </div>
              <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#0F766E]">
                <ShieldCheck className="h-3.5 w-3.5" />
                Offline 100%
              </span>
            </div>

            <div>
              <label
                htmlFor="promptpay-target"
                className="block text-xs font-semibold text-slate-600 mb-1.5"
              >
                เบอร์มือถือ (10 หลัก) หรือ เลขบัตรประชาชน (13 หลัก)
              </label>
              <input
                id="promptpay-target"
                type="text"
                inputMode="numeric"
                maxLength={17}
                value={promptPayInput}
                onChange={(e) => setPromptPayInput(e.target.value)}
                placeholder="เช่น 0812345678 (เว้นว่างได้หากแค่หารบิล)"
                className="w-full rounded-xl border border-[#CBD5E1] px-3.5 py-2.5 text-sm font-mono font-semibold text-[#1E293B] focus:border-[#0F766E] focus:outline-none focus:ring-2 focus:ring-[#99F6E4]"
              />
              {promptPayInput.trim() && !parsedTarget.valid && (
                <p className="mt-1 text-[11px] text-[#B45309] font-medium">
                  {parsedTarget.errorReason === "invalid-checksum"
                    ? "เลขบัตรประชาชน 13 หลักไม่ผ่านสูตรตรวจสอบ (Checksum) กรุณาตรวจตัวเลขอีกครั้ง"
                    : "กรุณากรอกเบอร์มือถือไทย 10 หลัก (ขึ้นต้นด้วย 0) หรือเลขบัตรประชาชน 13 หลัก"}
                </p>
              )}
            </div>

            {qrDataUrl && (
              <div className="flex flex-col items-center rounded-2xl border border-[#99F6E4] bg-[#F8FAFC] p-4 text-center">
                <span className="rounded-full bg-[#0F766E] px-3 py-0.5 text-[11px] font-bold text-white mb-2">
                  Thai QR PromptPay
                </span>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={qrDataUrl}
                  alt="PromptPay QR Code"
                  className="keep-light h-52 w-52 rounded-xl border border-[#E2E8F0] bg-white p-2 shadow-xs"
                />
                <p className="mt-2.5 text-xs font-semibold text-slate-600">
                  {activeQrTarget.label}
                </p>
                <p className="text-xl font-bold text-[#0F766E]">
                  {formatMoney(activeQrTarget.amount)} บาท
                </p>
                <p className="mt-0.5 text-[11px] font-mono text-slate-500">
                  พร้อมเพย์: {parsedTarget.formatted}
                </p>
              </div>
            )}

            {/* Share Buttons */}
            <div className="grid gap-2.5 sm:grid-cols-2 pt-1">
              <button
                type="button"
                onClick={handleCopyLineSummary}
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#99F6E4] bg-[#F0FDFA] px-4 py-2.5 text-xs font-bold text-[#0F766E] hover:bg-[#CCFBF1] transition-colors cursor-pointer"
              >
                <Copy className="h-4 w-4" />
                คัดลอกสรุปส่ง LINE
              </button>
              <button
                type="button"
                onClick={handleDownloadSummaryCard}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#0F766E] px-4 py-2.5 text-xs font-bold text-white hover:bg-[#115E59] transition-colors cursor-pointer"
              >
                <Download className="h-4 w-4" />
                ดาวน์โหลดการ์ด + QR (PNG)
              </button>
            </div>
          </div>
        </div>
      </div>
    </ToolShell>
  );
}
