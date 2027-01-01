"use client";

import React, { useMemo, useState, useSyncExternalStore } from "react";
import {
  Luggage,
  BatteryCharging,
  CheckCircle2,
  Circle,
  AlertTriangle,
  RotateCcw,
} from "lucide-react";
import { ToolShell } from "@/components/ToolShell";
import { useToast } from "@/components/Toast";
import { calculatePowerbankWh } from "@/lib/landDateCalc";

const STORAGE_KEY = "krobprom_packing_checklist_v1";
const STORAGE_EVENT = "krobprom-packing-change";
const EMPTY_JSON = "{}";

type TripType = "domestic" | "international" | "beach" | "work";
type CheckedMap = Record<string, boolean>;

const TRIP_PRESETS: Record<TripType, { label: string; items: { id: string; label: string }[] }> = {
  domestic: {
    label: "เที่ยวในประเทศ",
    items: [
      { id: "dom-id", label: "บัตรประชาชน / ใบขับขี่ตัวจริง" },
      { id: "dom-chg", label: "สายชาร์จมือถือ + พาวเวอร์แบงก์ (ถือขึ้นเครื่อง)" },
      { id: "dom-clothes", label: "เสื้อผ้า ชุดนอน และชุดชั้นในครบจำนวนวัน" },
      { id: "dom-med", label: "ยาประจำตัว / ยาแก้แพ้ / พลาสเตอร์" },
      { id: "dom-toilet", label: "แปรงสีฟัน สกินแคร์ และครีมกันแดด" },
      { id: "dom-cash", label: "เงินสดสำรอง + บัตร ATM/เครดิต" },
    ],
  },
  international: {
    label: "เที่ยวต่างประเทศ",
    items: [
      { id: "int-pp", label: "พาสปอร์ต (อายุเหลือมากกว่า 6 เดือน) + วีซ่า (ถ้ามี)" },
      { id: "int-ticket", label: "เอกสารตั๋วเครื่องบิน + ใบจองโรงแรม + ประกันเดินทาง" },
      { id: "int-sim", label: "eSIM / Roaming / Pocket Wi-Fi" },
      { id: "int-adapter", label: "Universal Travel Adapter + พาวเวอร์แบงก์ (≤100 Wh)" },
      { id: "int-card", label: "Travel Card (แลกสกุลเงินแล้ว) + เงินสดสกุลปลายทาง" },
      { id: "int-liquid", label: "ของเหลวขึ้นเครื่องไม่เกินชิ้นละ 100 ml ในถุงซิปล็อกใส" },
    ],
  },
  beach: {
    label: "เที่ยวทะเล / ดำน้ำ",
    items: [
      { id: "bch-swim", label: "ชุดว่ายน้ำ + รองเท้าแตะ + แว่นกันแดด" },
      { id: "bch-sun", label: "ครีมกันแดด Reef-safe (เป็นมิตรกับปะการัง)" },
      { id: "bch-bag", label: "ซองกันน้ำมือถือ + กระเป๋ากันน้ำ (Dry Bag)" },
      { id: "bch-towel", label: "ผ้าเช็ดตัวแห้งเร็ว + ถุงใส่เสื้อผ้าเปียก" },
      { id: "bch-id", label: "บัตรประชาชน + ยาแก้เมาเรือ" },
    ],
  },
  work: {
    label: "ทริปทำงาน / สัมมนา",
    items: [
      { id: "wrk-laptop", label: "โน้ตบุ๊ก + อะแดปเตอร์ชาร์จ + เมาส์" },
      { id: "wrk-dongle", label: "หัวแปลง HDMI / USB-C Hub + พรีเซนเทชันสำรอง" },
      { id: "wrk-attire", label: "ชุดสุภาพ / สูท + รองเท้าหนัง" },
      { id: "wrk-card", label: "บัตรพนักงาน / นามบัตร / เอกสารเบิกค่าเดินทาง" },
      { id: "wrk-pb", label: "พาวเวอร์แบงก์ + หูฟังสำหรับประชุม" },
    ],
  },
};

function subscribePacking(callback: () => void) {
  if (typeof window === "undefined") return () => {};
  const handler = () => callback();
  window.addEventListener("storage", handler);
  window.addEventListener(STORAGE_EVENT, handler);
  return () => {
    window.removeEventListener("storage", handler);
    window.removeEventListener(STORAGE_EVENT, handler);
  };
}

function getPackingSnapshot(): string {
  try {
    return window.localStorage.getItem(STORAGE_KEY) ?? EMPTY_JSON;
  } catch {
    return EMPTY_JSON;
  }
}

function writePackingStorage(next: CheckedMap) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    window.dispatchEvent(new Event(STORAGE_EVENT));
  } catch {
    // Ignore storage errors
  }
}

export function PackingChecklistClient() {
  const { showToast } = useToast();
  const [tripType, setTripType] = useState<TripType>("international");

  // Powerbank Wh Calculator state
  const [mah, setMah] = useState<string>("20000");
  const [voltage, setVoltage] = useState<string>("3.7");

  const rawStorage = useSyncExternalStore(
    subscribePacking,
    getPackingSnapshot,
    () => EMPTY_JSON
  );

  const checkedMap = useMemo<CheckedMap>(() => {
    try {
      const parsed = JSON.parse(rawStorage) as CheckedMap;
      return parsed && typeof parsed === "object" ? parsed : {};
    } catch {
      return {};
    }
  }, [rawStorage]);

  const currentTrip = TRIP_PRESETS[tripType];
  const doneCount = currentTrip.items.filter((i) => checkedMap[i.id]).length;
  const pct = Math.round((doneCount / currentTrip.items.length) * 100);

  const pbRes = useMemo(
    () => calculatePowerbankWh(Number(mah) || 0, Number(voltage) || 3.7),
    [mah, voltage]
  );

  const toggleItem = (id: string) => {
    writePackingStorage({ ...checkedMap, [id]: !checkedMap[id] });
  };

  const handleResetTrip = () => {
    const next = { ...checkedMap };
    currentTrip.items.forEach((i) => delete next[i.id]);
    writePackingStorage(next);
    showToast(`ล้างเช็กลิสต์ "${currentTrip.label}" แล้ว`, "info");
  };

  return (
    <ToolShell
      categoryLabel="สิทธิ & คุ้มครองผู้บริโภค"
      title="เช็กลิสต์จัดกระเป๋า & กฎพาวเวอร์แบงก์ขึ้นเครื่อง"
      description="เช็กลิสต์จัดกระเป๋าเดินทาง 4 สไตล์ทริปที่บันทึกสถานะในเครื่องอัตโนมัติ คู่กับตัวคำนวณความจุพาวเวอร์แบงก์ (mAh → Wh) ตรวจกฎการบิน IATA ก่อนขึ้นเครื่อง"
    >
      <div className="grid gap-6 lg:grid-cols-12">
        {/* Left: Packing Checklist */}
        <div className="lg:col-span-7 space-y-4">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            {(Object.keys(TRIP_PRESETS) as TripType[]).map((key) => (
              <button
                key={key}
                type="button"
                onClick={() => setTripType(key)}
                className={`rounded-xl border px-3 py-2 text-xs font-bold cursor-pointer ${
                  tripType === key
                    ? "border-[#0F766E] bg-[#0F766E] text-white"
                    : "border-[#E2E8F0] bg-white text-slate-600"
                }`}
              >
                {TRIP_PRESETS[key].label}
              </button>
            ))}
          </div>

          <div className="rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-xs space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Luggage className="h-4 w-4 text-[#0F766E]" />
                <h2 className="text-base font-bold text-[#1E293B]">
                  {currentTrip.label} ({doneCount}/{currentTrip.items.length})
                </h2>
              </div>
              <button
                type="button"
                onClick={handleResetTrip}
                disabled={doneCount === 0}
                className="inline-flex items-center gap-1 text-xs font-semibold text-slate-500 hover:text-[#0F766E] disabled:opacity-40 cursor-pointer"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                รีเซ็ต
              </button>
            </div>

            <div className="h-2.5 w-full overflow-hidden rounded-full bg-slate-100">
              <div
                className="h-full rounded-full bg-[#0F766E] transition-all duration-300"
                style={{ width: `${pct}%` }}
              />
            </div>

            <ul className="space-y-2">
              {currentTrip.items.map((item) => {
                const checked = Boolean(checkedMap[item.id]);
                return (
                  <li key={item.id}>
                    <button
                      type="button"
                      onClick={() => toggleItem(item.id)}
                      className={`flex w-full items-center gap-3 rounded-xl border p-3 text-left transition-colors cursor-pointer ${
                        checked
                          ? "border-[#99F6E4] bg-[#F0FDFA]"
                          : "border-[#E2E8F0] bg-white hover:border-slate-300"
                      }`}
                    >
                      {checked ? (
                        <CheckCircle2 className="h-5 w-5 shrink-0 text-[#0F766E]" />
                      ) : (
                        <Circle className="h-5 w-5 shrink-0 text-slate-300" />
                      )}
                      <span
                        className={`text-sm font-medium ${
                          checked
                            ? "line-through text-[#0F766E]/80"
                            : "text-[#1E293B]"
                        }`}
                      >
                        {item.label}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>

        {/* Right: IATA Powerbank Wh Checker */}
        <div className="lg:col-span-5">
          <div className="rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-xs space-y-4">
            <div className="flex items-center gap-2 border-b border-[#E2E8F0] pb-3">
              <BatteryCharging className="h-5 w-5 text-[#0F766E]" />
              <h2 className="text-base font-bold text-[#1E293B]">
                ตรวจพาวเวอร์แบงก์ขึ้นเครื่อง (mAh → Wh)
              </h2>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">
                  ความจุ (mAh)
                </label>
                <input
                  type="number"
                  min={0}
                  step={1000}
                  value={mah}
                  onChange={(e) => setMah(e.target.value)}
                  className="w-full rounded-xl border border-[#CBD5E1] px-3 py-2 text-base font-bold text-[#0F766E]"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">
                  แรงดันไฟแบต (V)
                </label>
                <input
                  type="number"
                  min={1}
                  step={0.1}
                  value={voltage}
                  onChange={(e) => setVoltage(e.target.value)}
                  className="w-full rounded-xl border border-[#CBD5E1] px-3 py-2 text-base font-bold"
                />
              </div>
            </div>

            <div className="flex flex-wrap gap-1.5">
              {["10000", "20000", "30000", "50000"].map((v) => (
                <button
                  key={v}
                  type="button"
                  onClick={() => setMah(v)}
                  className="rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-2.5 py-1 text-xs font-semibold text-slate-600 hover:border-[#99F6E4] cursor-pointer"
                >
                  {Number(v).toLocaleString("th-TH")} mAh
                </button>
              ))}
            </div>

            <div
              className={`rounded-2xl border p-4 space-y-2 ${
                pbRes.status === "allowed"
                  ? "border-[#99F6E4] bg-[#F0FDFA]"
                  : "border-[#FDE68A] bg-[#FFFBEB]"
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-slate-500">
                  พลังงานไฟฟ้า (Watt-hour)
                </span>
                <span className="text-xl font-bold text-[#1E293B]">
                  {pbRes.wh} Wh
                </span>
              </div>
              <div className="flex items-start gap-2 pt-1">
                {pbRes.status === "allowed" ? (
                  <CheckCircle2 className="h-5 w-5 shrink-0 text-[#0F766E] mt-0.5" />
                ) : (
                  <AlertTriangle className="h-5 w-5 shrink-0 text-[#D97706] mt-0.5" />
                )}
                <div className="text-xs space-y-1">
                  <p className="font-bold text-sm text-[#1E293B]">
                    {pbRes.label}
                  </p>
                  <p className="text-slate-600 leading-relaxed">
                    {pbRes.guidance}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </ToolShell>
  );
}
