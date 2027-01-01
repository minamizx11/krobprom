"use client";

import React, { useMemo, useState } from "react";
import { Baby, Copy, Info } from "lucide-react";
import { ToolShell } from "@/components/ToolShell";
import { useToast } from "@/components/Toast";
import { calculateBabyCosts } from "@/lib/workWave21Calc";

export function BabyCostPlannerClient() {
  const { showToast } = useToast();
  const [deliveryPackage, setDeliveryPackage] = useState(55000);
  const [gearAndSetup, setGearAndSetup] = useState(35000);
  const [monthlyDiapersAndMilk, setMonthlyDiapersAndMilk] = useState(5500);
  const [monthlyCareOrNursery, setMonthlyCareOrNursery] = useState(8000);
  const [annualVaccinesAndHealth, setAnnualVaccinesAndHealth] = useState(18000);
  const [years, setYears] = useState(3);

  const result = useMemo(
    () =>
      calculateBabyCosts({
        deliveryPackage,
        gearAndSetup,
        monthlyDiapersAndMilk,
        monthlyCareOrNursery,
        annualVaccinesAndHealth,
        years,
      }),
    [
      deliveryPackage,
      gearAndSetup,
      monthlyDiapersAndMilk,
      monthlyCareOrNursery,
      annualVaccinesAndHealth,
      years,
    ]
  );

  const applyPreset = (type: "gov" | "private" | "premium") => {
    if (type === "gov") {
      setDeliveryPackage(18000);
      setGearAndSetup(20000);
      setMonthlyDiapersAndMilk(4000);
      setMonthlyCareOrNursery(4000);
      setAnnualVaccinesAndHealth(8000);
    } else if (type === "private") {
      setDeliveryPackage(55000);
      setGearAndSetup(35000);
      setMonthlyDiapersAndMilk(5500);
      setMonthlyCareOrNursery(8000);
      setAnnualVaccinesAndHealth(18000);
    } else {
      setDeliveryPackage(120000);
      setGearAndSetup(70000);
      setMonthlyDiapersAndMilk(9000);
      setMonthlyCareOrNursery(18000);
      setAnnualVaccinesAndHealth(35000);
    }
    showToast("ปรับชุดตัวอย่างค่าใช้จ่ายแล้ว", "info");
  };

  const handleCopy = async () => {
    const lines = [
      `👶 ประมาณการค่าใช้จ่ายมีลูก (${years} ปีแรก)`,
      `• ค่าใช้จ่ายปีแรก (รวมคลอด + อุปกรณ์ตั้งต้น): ฿${result.firstYearTotal.toLocaleString("th-TH")}`,
      `• ค่าใช้จ่ายสะสม ${years} ปี: ฿${result.multiYearTotal.toLocaleString("th-TH")}`,
      `• เฉลี่ยต่อเดือน (ตลอด ${years} ปี): ฿${result.monthlyAverage.toLocaleString("th-TH")}/เดือน`,
      ``,
      `รายละเอียด:`,
      `- แพ็กเกจคลอด: ฿${deliveryPackage.toLocaleString("th-TH")}`,
      `- อุปกรณ์ตั้งต้น (คาร์ซีท รถเข็น เตียง): ฿${gearAndSetup.toLocaleString("th-TH")}`,
      `- นม/ผ้าอ้อม/ของใช้รายเดือน: ฿${monthlyDiapersAndMilk.toLocaleString("th-TH")}/เดือน`,
      `- พี่เลี้ยง/เนิร์สเซอรี: ฿${monthlyCareOrNursery.toLocaleString("th-TH")}/เดือน`,
      `- วัคซีนเสริม/ประกันสุขภาพเด็ก: ฿${annualVaccinesAndHealth.toLocaleString("th-TH")}/ปี`,
    ];
    try {
      await navigator.clipboard.writeText(lines.join("\n"));
      showToast("คัดลอกแผนค่าใช้จ่ายมีลูกแล้ว", "success");
    } catch {
      showToast("ไม่สามารถคัดลอกได้", "warning");
    }
  };

  return (
    <ToolShell
      categoryLabel="การเงิน & ชีวิตประจำวัน"
      title="วางแผนค่าใช้จ่ายมีลูก (1–5 ปีแรก)"
      description="คำนวณงบประมาณตั้งแต่ค่าคลอด อุปกรณ์ตั้งต้น นม-ผ้าอ้อม พี่เลี้ยง/เนิร์สเซอรี และวัคซีนเสริม เพื่อเตรียมความพร้อมการเงินครอบครัว"
    >
      <div className="space-y-5">
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => applyPreset("gov")}
            className="rounded-xl border border-[#CBD5E1] bg-white px-3 py-1.5 text-xs font-semibold text-[#1E293B] hover:bg-slate-50 cursor-pointer"
          >
            ตัวอย่าง: รพ.รัฐ + ญาติช่วยเลี้ยง
          </button>
          <button
            type="button"
            onClick={() => applyPreset("private")}
            className="rounded-xl border border-[#99F6E4] bg-[#F0FDFA] px-3 py-1.5 text-xs font-semibold text-[#0F766E] hover:bg-[#CCFBF1] cursor-pointer"
          >
            ตัวอย่าง: รพ.เอกชนมาตรฐาน
          </button>
          <button
            type="button"
            onClick={() => applyPreset("premium")}
            className="rounded-xl border border-[#FDE68A] bg-[#FFFBEB] px-3 py-1.5 text-xs font-semibold text-[#B45309] hover:bg-[#FEF3C7] cursor-pointer"
          >
            ตัวอย่าง: เอกชนพรีเมียม + เนิร์สเซอรี
          </button>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          <div className="rounded-2xl border border-[#99F6E4] bg-[#F0FDFA] p-4">
            <p className="text-xs font-semibold text-slate-600 flex items-center gap-1">
              <Baby className="h-3.5 w-3.5 text-[#0F766E]" />
              ค่าใช้จ่ายรวมปีแรก
            </p>
            <p className="text-2xl font-extrabold text-[#0F766E] mt-1">
              ฿{result.firstYearTotal.toLocaleString("th-TH")}
            </p>
            <p className="text-[11px] text-slate-500">รวมค่าคลอดและอุปกรณ์ตั้งต้นแล้ว</p>
          </div>
          <div className="rounded-2xl border border-[#E2E8F0] bg-white p-4">
            <p className="text-xs font-semibold text-slate-600">ค่าใช้จ่ายสะสม {years} ปี</p>
            <p className="text-2xl font-extrabold text-[#1E293B] mt-1">
              ฿{result.multiYearTotal.toLocaleString("th-TH")}
            </p>
            <p className="text-[11px] text-slate-500">ประมาณการรวมทั้งหมดในช่วง {years} ปี</p>
          </div>
          <div className="rounded-2xl border border-[#FDE68A] bg-[#FFFBEB] p-4">
            <p className="text-xs font-semibold text-slate-600">เฉลี่ยต่อเดือน (ตลอด {years} ปี)</p>
            <p className="text-2xl font-extrabold text-[#D97706] mt-1">
              ฿{result.monthlyAverage.toLocaleString("th-TH")}
            </p>
            <p className="text-[11px] text-slate-500">ใช้วางแผนกันเงินออมรายเดือน</p>
          </div>
        </div>

        <div className="rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-xs space-y-4">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">
                แพ็กเกจคลอด & ฝากครรภ์ (บาท — จ่ายครั้งเดียว)
              </label>
              <input
                type="number"
                min={0}
                step={5000}
                value={deliveryPackage}
                onChange={(e) => setDeliveryPackage(Math.max(0, Number(e.target.value) || 0))}
                className="w-full rounded-xl border border-[#CBD5E1] px-3 py-2 text-sm font-bold text-[#1E293B]"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">
                อุปกรณ์ตั้งต้น คาร์ซีท รถเข็น เตียง (บาท)
              </label>
              <input
                type="number"
                min={0}
                step={5000}
                value={gearAndSetup}
                onChange={(e) => setGearAndSetup(Math.max(0, Number(e.target.value) || 0))}
                className="w-full rounded-xl border border-[#CBD5E1] px-3 py-2 text-sm font-bold text-[#1E293B]"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">
                นม ผ้าอ้อม ของใช้เด็ก (บาท / เดือน)
              </label>
              <input
                type="number"
                min={0}
                step={500}
                value={monthlyDiapersAndMilk}
                onChange={(e) => setMonthlyDiapersAndMilk(Math.max(0, Number(e.target.value) || 0))}
                className="w-full rounded-xl border border-[#CBD5E1] px-3 py-2 text-sm font-bold text-[#1E293B]"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">
                พี่เลี้ยง / เนิร์สเซอรี (บาท / เดือน)
              </label>
              <input
                type="number"
                min={0}
                step={1000}
                value={monthlyCareOrNursery}
                onChange={(e) => setMonthlyCareOrNursery(Math.max(0, Number(e.target.value) || 0))}
                className="w-full rounded-xl border border-[#CBD5E1] px-3 py-2 text-sm font-bold text-[#1E293B]"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">
                วัคซีนเสริม & ประกันสุขภาพเด็ก (บาท / ปี)
              </label>
              <input
                type="number"
                min={0}
                step={2000}
                value={annualVaccinesAndHealth}
                onChange={(e) => setAnnualVaccinesAndHealth(Math.max(0, Number(e.target.value) || 0))}
                className="w-full rounded-xl border border-[#CBD5E1] px-3 py-2 text-sm font-bold text-[#1E293B]"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">
                ระยะเวลาที่ต้องการวางแผน (ปี)
              </label>
              <select
                value={years}
                onChange={(e) => setYears(Number(e.target.value))}
                className="w-full rounded-xl border border-[#CBD5E1] bg-white px-3 py-2 text-sm font-bold text-[#1E293B]"
              >
                {[1, 2, 3, 4, 5].map((y) => (
                  <option key={y} value={y}>
                    {y} ปีแรก
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-slate-100">
            <p className="text-[11px] text-slate-500 flex items-center gap-1">
              <Info className="h-3.5 w-3.5 shrink-0 text-slate-400" />
              ตัวเลขเป็นการประมาณการเบื้องต้น ยังไม่รวมสิทธิประกันสังคม/สวัสดิการข้าราชการ หรือค่าเล่าเรียนระดับอนุบาล
            </p>
            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#0F766E] px-4 py-2 text-xs font-semibold text-white hover:bg-[#115E59] cursor-pointer"
            >
              <Copy className="h-3.5 w-3.5" />
              คัดลอกสรุปแผนค่าใช้จ่าย
            </button>
          </div>
        </div>
      </div>
    </ToolShell>
  );
}
