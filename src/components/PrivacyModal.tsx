"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import { ShieldCheck, Lock, Cpu, HardDrive, X } from "lucide-react";

interface PrivacyModalContextValue {
  isOpen: boolean;
  openModal: () => void;
  closeModal: () => void;
}

const PrivacyModalContext = createContext<PrivacyModalContextValue | null>(null);

export function usePrivacyModal(): PrivacyModalContextValue {
  const ctx = useContext(PrivacyModalContext);
  if (!ctx) {
    throw new Error("usePrivacyModal must be used within a PrivacyModalProvider");
  }
  return ctx;
}

export function PrivacyModalProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <PrivacyModalContext.Provider
      value={{
        isOpen,
        openModal: () => setIsOpen(true),
        closeModal: () => setIsOpen(false),
      }}
    >
      {children}
    </PrivacyModalContext.Provider>
  );
}

export function PrivacyModal() {
  const { isOpen, closeModal } = usePrivacyModal();

  useEffect(() => {
    if (!isOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeModal();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, closeModal]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 backdrop-blur-xs p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="privacy-modal-title"
      onClick={closeModal}
    >
      <div
        className="w-full max-w-lg rounded-2xl border border-[#E2E8F0] bg-white p-6 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#F0FDFA] border border-[#99F6E4] text-[#0F766E]">
              <ShieldCheck className="h-6 w-6" />
            </div>
            <div>
              <h2
                id="privacy-modal-title"
                className="text-lg font-bold text-[#1E293B]"
              >
                สถาปัตยกรรม Client-side 100% (Zero Upload)
              </h2>
              <p className="text-xs text-slate-500">
                มาตรฐานความเป็นส่วนตัวของ KrobProm (ครบพร้อม)
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={closeModal}
            aria-label="ปิดหน้าต่าง"
            className="rounded-xl p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-600 transition-colors"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="mt-5 space-y-3.5 text-sm text-slate-600">
          <div className="flex gap-3 rounded-xl border border-[#99F6E4] bg-[#F0FDFA] p-3.5">
            <Lock className="h-5 w-5 shrink-0 text-[#0F766E] mt-0.5" />
            <div>
              <p className="font-semibold text-[#115E59]">
                ไม่อัปโหลดรูปบัตรประชาชนหรือเอกสารขึ้นเซิร์ฟเวอร์
              </p>
              <p className="mt-0.5 text-xs leading-relaxed text-[#0F766E]">
                การขีดคร่อมสำเนาบัตร การตรวจเลข 13 หลัก และการสแกนข้อความต้องสงสัย
                ทำงานด้วย HTML5 Canvas และ JavaScript ภายในเบราว์เซอร์ของคุณเท่านั้น
                ไม่มีการส่งไฟล์ออกนอกเครื่อง
              </p>
            </div>
          </div>

          <div className="flex gap-3 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-3.5">
            <Cpu className="h-5 w-5 shrink-0 text-slate-600 mt-0.5" />
            <div>
              <p className="font-semibold text-[#1E293B]">
                ปิดแท็บแล้วข้อมูลไฟล์หายทันที
              </p>
              <p className="mt-0.5 text-xs leading-relaxed text-slate-600">
                รูปภาพที่คุณเลือกในเครื่องมือขีดคร่อมสำเนาบัตรจะอยู่ในหน่วยความจำชั่วคราวของเบราว์เซอร์เท่านั้น
                เมื่อรีเฟรชหรือปิดหน้าเว็บ ข้อมูลจะถูกล้างออกโดยอัตโนมัติ
              </p>
            </div>
          </div>

          <div className="flex gap-3 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-3.5">
            <HardDrive className="h-5 w-5 shrink-0 text-slate-600 mt-0.5" />
            <div>
              <p className="font-semibold text-[#1E293B]">
                ใช้ localStorage เฉพาะสถานะเช็กลิสต์
              </p>
              <p className="mt-0.5 text-xs leading-relaxed text-slate-600">
                เฉพาะเครื่องมือ Smart Checklist เท่านั้นที่บันทึกสถานะติ๊กถูกไว้ในเครื่องของคุณเพื่อให้กลับมาดูต่อได้สะดวก
                โดยไม่เก็บชื่อ เลขบัตร หรือข้อมูลระบุตัวตนใดๆ
              </p>
            </div>
          </div>
        </div>

        <div className="mt-6 flex items-center justify-between gap-3 border-t border-[#E2E8F0] pt-4">
          <p className="text-xs text-slate-500">
            ตรวจสอบได้จากแถบ Network ใน DevTools ว่าไม่มีการส่งไฟล์
          </p>
          <button
            type="button"
            onClick={closeModal}
            className="rounded-xl bg-[#0F766E] px-4 py-2 text-sm font-semibold text-white hover:bg-[#115E59] transition-colors shrink-0"
          >
            เข้าใจแล้ว
          </button>
        </div>
      </div>
    </div>
  );
}
