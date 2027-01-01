"use client";

import React, { useMemo, useState } from "react";
import {
  AlertTriangle,
  CheckCircle2,
  PhoneCall,
  ExternalLink,
  Scale,
  RotateCcw,
} from "lucide-react";
import { ToolShell } from "@/components/ToolShell";
import { useToast } from "@/components/Toast";

interface RiskFinding {
  id: string;
  severity: "high" | "medium" | "negotiation";
  title: string;
  reason: string;
  advice: string;
}

export function DormContractClient() {
  const { showToast } = useToast();

  const [electricRate, setElectricRate] = useState<string>("8");
  const [waterRate, setWaterRate] = useState<string>("18");
  const [depositAndAdvanceMonths, setDepositAndAdvanceMonths] = useState<string>("3");

  const [clauseLockRoom, setClauseLockRoom] = useState<boolean>(true);
  const [clauseNoEarlyCancel, setClauseNoEarlyCancel] = useState<boolean>(false);
  const [clauseRenewalFee, setClauseRenewalFee] = useState<boolean>(false);
  const [clauseNoReturnSchedule, setClauseNoReturnSchedule] = useState<boolean>(false);
  const [clauseSeizeBelongings, setClauseSeizeBelongings] = useState<boolean>(false);
  const [isOver5Units, setIsOver5Units] = useState<boolean>(true);

  const findings = useMemo<RiskFinding[]>(() => {
    const list: RiskFinding[] = [];
    const elec = Number(electricRate) || 0;
    const water = Number(waterRate) || 0;
    const months = Number(depositAndAdvanceMonths) || 0;

    const mapSeverity = (base: "high" | "medium"): RiskFinding["severity"] =>
      isOver5Units ? base : "negotiation";

    if (elec > 5.0) {
      list.push({
        id: "electric-high",
        severity: mapSeverity(elec >= 7 ? "high" : "medium"),
        title: `อัตราค่าไฟ ${elec.toFixed(2)} บาท/หน่วย สูงกว่าอัตราที่การไฟฟ้าเรียกเก็บโดยทั่วไป`,
        reason: isOver5Units
          ? "ตามประกาศ สคบ. เรื่องธุรกิจการให้เช่าอาคารเพื่ออยู่อาศัย (สำหรับผู้ประกอบธุรกิจตั้งแต่ 5 หน่วยขึ้นไป) ห้ามเรียกเก็บค่าไฟฟ้าเกินกว่าอัตราที่การไฟฟ้าฯ เรียกเก็บจริง (โดยทั่วไปอยู่ที่ประมาณ 4.0–4.7 บาท/หน่วย ขึ้นอยู่กับค่า Ft และประเภทมิเตอร์)"
          : "แม้กรณีนี้อาจไม่อยู่ในขอบเขตประกาศควบคุมสัญญา สคบ. (ผู้ให้เช่ามีไม่ถึง 5 หน่วย) แต่อัตราค่าไฟดังกล่าวสูงกว่าอัตราการไฟฟ้าโดยทั่วไป (ประมาณ 4.0–4.7 บาท/หน่วย) ควรตรวจสอบและตกลงเงื่อนไขความเป็นธรรมตามประมวลกฎหมายแพ่งและพาณิชย์ก่อนลงนาม",
        advice:
          "สอบถามผู้ให้เช่าถึงฐานการคำนวณค่าไฟและขอให้ระบุวิธีการคำนวณหรือใช้บิลการไฟฟ้าโดยตรงในสัญญา ก่อนลงนาม",
      });
    }

    if (water > 20) {
      list.push({
        id: "water-high",
        severity: mapSeverity("medium"),
        title: `อัตราค่าน้ำ ${water.toFixed(2)} บาท/หน่วย อาจสูงกว่าต้นทุนจริงของการประปา`,
        reason: isOver5Units
          ? "ประกาศ สคบ. กำหนดไม่ให้เรียกเก็บค่าน้ำประปาเกินกว่าอัตราที่ผู้ให้บริการน้ำประปาเรียกเก็บจริง (ซึ่งโดยทั่วไปต่ำกว่า 15–18 บาท/หน่วย ขึ้นอยู่กับพื้นที่และขั้นบันได)"
          : "แม้จะอยู่นอกขอบเขตประกาศควบคุมสัญญา สคบ. แต่อัตราค่าน้ำดังกล่าวสูงกว่าต้นทุนการประปาโดยทั่วไป (ประมาณ 15–18 บาท/หน่วย) ควรเจรจาขอจ่ายตามบิลจริงหรือปรับลดให้เหมาะสมก่อนทำสัญญา",
        advice:
          "ตรวจสอบใบแจ้งหนี้การประปาหรือสอบถามว่ามีการรวมค่าบริการอื่นแฝงอยู่ในค่าน้ำหรือไม่",
      });
    }

    if (months > 3) {
      list.push({
        id: "deposit-over",
        severity: mapSeverity("high"),
        title: `เงินประกัน + ค่าเช่าล่วงหน้ารวม ${months} เดือน สูงกว่าเกณฑ์มาตรฐาน 3 เดือน`,
        reason: isOver5Units
          ? "ตามประกาศ สคบ. (ฉบับปรับปรุงล่าสุด) ผู้ให้เช่าสามารถเรียกเก็บเงินประกันและค่าเช่าล่วงหน้ารวมกันได้ไม่เกิน 3 เดือนของอัตราค่าเช่ารายเดือน"
          : "แม้ผู้ให้เช่าที่มีไม่ถึง 5 หน่วยจะไม่อยู่ภายใต้เพดานประกาศ สคบ. โดยตรง แต่การวางเงินประกันและค่าเช่าล่วงหน้ารวมเกิน 3 เดือนถือเป็นภาระสูงและมีความเสี่ยงหากเกิดข้อพิพาทการคืนเงินตามกฎหมายแพ่งและพาณิชย์",
        advice:
          "เจรจาขอปรับลดยอดรวมเงินประกันและค่าเช่าล่วงหน้าไม่ให้เกิน 3 เดือน และระบุเงื่อนไขการคืนให้ชัดเจนก่อนทำสัญญา",
      });
    } else if (months > 1 && months <= 3) {
      list.push({
        id: "deposit-check",
        severity: mapSeverity("medium"),
        title: `เงินประกัน + ล่วงหน้ารวม ${months} เดือน (อยู่ในเกณฑ์ไม่เกิน 3 เดือน แต่ควรตรวจเงื่อนไขการคืน)`,
        reason: isOver5Units
          ? "แม้จะไม่เกินเพดาน 3 เดือนตามเกณฑ์ สคบ. แต่ควรตรวจสอบให้ชัดเจนว่าแบ่งเป็นเงินประกันกี่เดือน และค่าเช่าล่วงหน้ากี่เดือน พร้อมระบุเงื่อนไขการหักค่าเสียหายอย่างเป็นธรรม"
          : "ยอดรวมอยู่ในระดับมาตรฐานทั่วไป แต่ควรตรวจสอบให้ชัดเจนว่าแบ่งเป็นเงินประกันกี่เดือนและค่าเช่าล่วงหน้ากี่เดือน พร้อมระบุเงื่อนไขการหักค่าเสียหายอย่างเป็นธรรมในสัญญาเช่าตามกฎหมายแพ่งฯ",
        advice:
          "ถ่ายรูปสภาพห้องและมิเตอร์น้ำ-ไฟทุกจุดเก็บไว้เป็นหลักฐานในวันเข้าพัก",
      });
    }

    if (clauseLockRoom) {
      list.push({
        id: "lock-room",
        severity: mapSeverity("high"),
        title: "มีเงื่อนไขล็อกห้อง / ตัดน้ำตัดไฟ เมื่อผู้เช่าค้างชำระค่าเช่า",
        reason: isOver5Units
          ? "ข้อสัญญาที่อนุญาตให้ผู้ให้เช่าปิดกั้นไม่ให้ผู้เช่าเข้าใช้ประโยชน์ในห้องพัก ล็อกประตู หรือตัดน้ำตัดไฟโดยพลการ ถือเป็นข้อสัญญาที่ห้ามมิให้มีตามประกาศ สคบ."
          : "แม้จะอยู่นอกขอบเขตประกาศ สคบ. แต่การล็อกห้องหรือตัดน้ำตัดไฟโดยพลการอาจกระทบสิทธิครอบครองและเสี่ยงผิดกฎหมายแพ่ง/อาญาได้ ควรเจรจาให้ใช้ขั้นตอนบอกเลิกสัญญาเป็นหนังสือตามประมวลกฎหมายแพ่งและพาณิชย์แทน",
        advice:
          "เจรจาขอปรับเงื่อนไขให้ใช้การแจ้งเตือนและบอกเลิกสัญญาเป็นหนังสือตามกฎหมาย แทนการล็อกห้องหรือตัดสาธารณูปโภค",
      });
    }

    if (clauseNoEarlyCancel) {
      list.push({
        id: "early-cancel",
        severity: mapSeverity("high"),
        title: "ห้ามผู้เช่าบอกเลิกสัญญาก่อนครบกำหนด (แม้แจ้งล่วงหน้า 30 วัน)",
        reason: isOver5Units
          ? "ตามประกาศ สคบ. ผู้เช่ามีสิทธิบอกเลิกสัญญาก่อนครบกำหนดได้ หากได้อยู่อาศัยมาแล้วไม่น้อยกว่ากึ่งหนึ่งของระยะเวลาเช่า และแจ้งเป็นหนังสือล่วงหน้าอย่างน้อย 30 วัน โดยไม่ถือว่าผิดสัญญา"
          : "เนื่องจากอยู่นอกขอบเขตประกาศ สคบ. เงื่อนไขการยกเลิกสัญญาก่อนกำหนดจะเป็นไปตามข้อตกลงในสัญญาและประมวลกฎหมายแพ่งและพาณิชย์ หากไม่เจรจาไว้ก่อนอาจถูกริบเงินประกันได้เมื่อย้ายออกก่อนครบสัญญา",
        advice:
          "เจรจาขอเพิ่มข้อยกเว้นการแจ้งย้ายออกล่วงหน้า 30 วัน หรือเงื่อนไขโอนสิทธิเช่าหากมีความจำเป็นต้องย้ายออกก่อนกำหนด",
      });
    }

    if (clauseRenewalFee) {
      list.push({
        id: "renewal-fee",
        severity: mapSeverity("medium"),
        title: "มีการเรียกเก็บค่าธรรมเนียมการต่อสัญญาเช่า",
        reason: isOver5Units
          ? "ประกาศ สคบ. ห้ามมิให้ผู้ประกอบธุรกิจเรียกเก็บค่าต่อสัญญาเช่าจากผู้เช่า"
          : "แม้จะไม่อยู่ภายใต้ประกาศ สคบ. แต่การเก็บค่าต่อสัญญาเช่าไม่ใช่แนวปฏิบัติที่เป็นธรรมโดยทั่วไป ควรเจรจาขอยกเว้นค่าธรรมเนียมส่วนนี้ก่อนลงนาม",
        advice:
          "สอบถามเหตุผลของค่าธรรมเนียมดังกล่าวและขอให้ตัดข้อนี้ออกจากสัญญา",
      });
    }

    if (clauseNoReturnSchedule) {
      list.push({
        id: "no-return-schedule",
        severity: mapSeverity("high"),
        title: "ไม่ระบุระยะเวลาคืนเงินประกันหลังย้ายออก",
        reason: isOver5Units
          ? "ตามประกาศ สคบ. ผู้ให้เช่าต้องคืนเงินประกันทันทีเมื่อสิ้นสุดสัญญา เว้นแต่ต้องตรวจสอบความเสียหาย ซึ่งต้องคืนภายใน 7 วัน (หรือ 14 วันกรณีมีค่าใช้จ่ายค้างจ่ายที่ต้องรอใบแจ้งหนี้)"
          : "แม้จะไม่อยู่ภายใต้ประกาศ สคบ. แต่หากไม่ระบุกำหนดวันคืนเงินประกันไว้ในสัญญา อาจเกิดความล่าช้าหรือข้อพิพาทตามประมวลกฎหมายแพ่งและพาณิชย์ได้เมื่อย้ายออก",
        advice:
          "ขอให้ระบุกำหนดวันคืนเงินประกัน (เช่น ภายใน 7–15 วันหลังส่งมอบห้อง) เป็นลายลักษณ์อักษรในสัญญา",
      });
    }

    if (clauseSeizeBelongings) {
      list.push({
        id: "seize-belongings",
        severity: mapSeverity("high"),
        title: "มีเงื่อนไขยึดทรัพย์สินภายในห้องพักของผู้เช่า",
        reason: isOver5Units
          ? "ข้อสัญญาที่ให้สิทธิผู้ให้เช่าเข้าไปในห้องพักเพื่อยึดทรัพย์สินหรือขนย้ายสิ่งของของผู้เช่าออกโดยไม่ได้รับความยินยอม เป็นข้อสัญญาที่ไม่เป็นธรรมตามประกาศ สคบ."
          : "แม้จะอยู่นอกขอบเขตประกาศ สคบ. แต่การเข้าห้องพักหรือยึดทรัพย์สินของผู้เช่าโดยพลการเป็นเงื่อนไขที่เสียเปรียบอย่างมากและอาจขัดต่อกฎหมายแพ่ง/อาญา ควรหลีกเลี่ยงหรือขอตัดออกก่อนลงนาม",
        advice:
          "หลีกเลี่ยงการลงนามในสัญญาที่มีข้อกำหนดลักษณะนี้ และเก็บสำเนาสัญญาไว้กับตัวเสมอ",
      });
    }

    return list;
  }, [
    electricRate,
    waterRate,
    depositAndAdvanceMonths,
    clauseLockRoom,
    clauseNoEarlyCancel,
    clauseRenewalFee,
    clauseNoReturnSchedule,
    clauseSeizeBelongings,
    isOver5Units,
  ]);

  const highRiskCount = findings.filter((f) => f.severity === "high").length;

  const handleReset = () => {
    setElectricRate("4.5");
    setWaterRate("16");
    setDepositAndAdvanceMonths("2");
    setClauseLockRoom(false);
    setClauseNoEarlyCancel(false);
    setClauseRenewalFee(false);
    setClauseNoReturnSchedule(false);
    setClauseSeizeBelongings(false);
    showToast("รีเซ็ตค่าเป็นตัวอย่างสัญญาที่เป็นธรรมแล้ว", "info");
  };

  return (
    <ToolShell
      categoryLabel="สิทธิ & คุ้มครองผู้บริโภค"
      title="ตรวจจุดเสี่ยงสัญญาเช่าหอพัก (สคบ.)"
      description="กรอกรายละเอียดจากร่างสัญญาเช่าหอพักหรืออพาร์ตเมนต์ เพื่อคัดกรองเงื่อนไขที่อาจขัดต่อประกาศคณะกรรมการว่าด้วยสัญญา (สคบ.) ก่อนตัดสินใจวางมัดจำ"
      disclaimer="คำเตือนสำคัญ: ผลการประเมินนี้เป็นการให้ข้อมูลเบื้องต้นเพื่อสร้างความตระหนักรู้แก่ผู้บริโภค ไม่ใช่คำปรึกษาทางกฎหมาย หากเกิดข้อพิพาทโปรดติดต่อสำนักงานคณะกรรมการคุ้มครองผู้บริโภค (สคบ.) สายด่วน 1166 หรือทนายความ"
    >
      <div className="grid gap-6 lg:grid-cols-12">
        {/* Left: Input Form */}
        <div className="lg:col-span-5 space-y-5">
          <div className="rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-xs space-y-5">
            <div className="flex items-center justify-between border-b border-[#E2E8F0] pb-3">
              <h2 className="text-base font-bold text-[#1E293B]">
                ข้อมูลในสัญญาเช่าของคุณ
              </h2>
              <button
                type="button"
                onClick={handleReset}
                className="inline-flex items-center gap-1 text-xs font-semibold text-slate-500 hover:text-[#0F766E] cursor-pointer"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                ล้างค่า
              </button>
            </div>

            {/* Scope Toggle */}
            <label className="flex items-start gap-2.5 rounded-xl border border-[#99F6E4] bg-[#F0FDFA] p-3 text-xs text-[#115E59] cursor-pointer">
              <input
                type="checkbox"
                checked={isOver5Units}
                onChange={(e) => setIsOver5Units(e.target.checked)}
                className="mt-0.5 h-4 w-4 accent-[#0F766E]"
              />
              <span>
                ผู้ให้เช่ามีห้องพัก/อาคารให้เช่ารวม <strong>ตั้งแต่ 5 หน่วยขึ้นไป</strong>{" "}
                (เข้าข่ายธุรกิจที่ควบคุมสัญญาตามประกาศ สคบ.)
              </span>
            </label>

            {!isOver5Units && (
              <div className="rounded-xl border border-[#FDE68A] bg-[#FFFBEB] p-3 text-xs text-amber-950">
                หมายเหตุ: หากผู้ให้เช่ามีห้องให้เช่าไม่ถึง 5 หน่วย (เช่น เจ้าของคอนโดปล่อยเช่า 1–2 ห้อง)
                จะไม่อยู่ภายใต้ประกาศควบคุมสัญญา สคบ. โดยตรง แต่ยังใช้เป็นแนวทางเจรจาความเป็นธรรมและกฎหมายแพ่งฯ ได้
              </div>
            )}

            {/* Rates */}
            <div className="grid gap-3 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="dorm-elec"
                  className="block text-xs font-semibold text-slate-600 mb-1.5"
                >
                  ค่าไฟ (บาท / หน่วย)
                </label>
                <input
                  id="dorm-elec"
                  type="number"
                  min={0}
                  step="0.5"
                  value={electricRate}
                  onChange={(e) => setElectricRate(e.target.value)}
                  className="w-full rounded-xl border border-[#CBD5E1] px-3.5 py-2.5 text-sm font-semibold text-[#1E293B] focus:border-[#0F766E] focus:outline-none focus:ring-2 focus:ring-[#99F6E4]"
                />
              </div>
              <div>
                <label
                  htmlFor="dorm-water"
                  className="block text-xs font-semibold text-slate-600 mb-1.5"
                >
                  ค่าน้ำ (บาท / หน่วย)
                </label>
                <input
                  id="dorm-water"
                  type="number"
                  min={0}
                  step="1"
                  value={waterRate}
                  onChange={(e) => setWaterRate(e.target.value)}
                  className="w-full rounded-xl border border-[#CBD5E1] px-3.5 py-2.5 text-sm font-semibold text-[#1E293B] focus:border-[#0F766E] focus:outline-none focus:ring-2 focus:ring-[#99F6E4]"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="dorm-deposit"
                className="block text-xs font-semibold text-slate-600 mb-1.5"
              >
                เงินประกัน + ค่าเช่าล่วงหน้ารวมกี่เดือน?
              </label>
              <input
                id="dorm-deposit"
                type="number"
                min={0}
                max={12}
                step="0.5"
                value={depositAndAdvanceMonths}
                onChange={(e) => setDepositAndAdvanceMonths(e.target.value)}
                className="w-full rounded-xl border border-[#CBD5E1] px-3.5 py-2.5 text-sm font-semibold text-[#1E293B] focus:border-[#0F766E] focus:outline-none focus:ring-2 focus:ring-[#99F6E4]"
              />
              <p className="mt-1 text-[11px] text-slate-500">
                เช่น เงินประกัน 2 เดือน + ล่วงหน้า 1 เดือน = กรอก 3
              </p>
            </div>

            {/* Risky Clauses Checkboxes */}
            <div className="space-y-2.5 border-t border-[#E2E8F0] pt-4">
              <p className="text-xs font-bold text-slate-700">
                ติ๊กเงื่อนไขที่ปรากฏในร่างสัญญาเช่าของคุณ:
              </p>

              {[
                {
                  checked: clauseLockRoom,
                  set: setClauseLockRoom,
                  label: "ให้สิทธิผู้ให้เช่าล็อกห้อง / ตัดน้ำตัดไฟ หากค้างชำระค่าเช่า",
                },
                {
                  checked: clauseNoEarlyCancel,
                  set: setClauseNoEarlyCancel,
                  label: "ห้ามผู้เช่ายกเลิกสัญญาก่อนกำหนด (แม้แจ้งล่วงหน้า 30 วัน)",
                },
                {
                  checked: clauseRenewalFee,
                  set: setClauseRenewalFee,
                  label: "เรียกเก็บค่าธรรมเนียมการต่อสัญญาเช่า",
                },
                {
                  checked: clauseNoReturnSchedule,
                  set: setClauseNoReturnSchedule,
                  label: "ไม่ระบุระยะเวลาคืนเงินประกันหลังย้ายออก",
                },
                {
                  checked: clauseSeizeBelongings,
                  set: setClauseSeizeBelongings,
                  label: "ให้สิทธิผู้ให้เช่าเข้าห้องยึดทรัพย์สินของผู้เช่าได้",
                },
              ].map((item) => (
                <label
                  key={item.label}
                  className="flex items-start gap-2.5 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-3 text-xs font-medium text-[#1E293B] cursor-pointer hover:border-[#FDE68A]"
                >
                  <input
                    type="checkbox"
                    checked={item.checked}
                    onChange={(e) => item.set(e.target.checked)}
                    className="mt-0.5 h-4 w-4 accent-[#D97706]"
                  />
                  <span>{item.label}</span>
                </label>
              ))}
            </div>
          </div>

          {/* OCPB 1166 Contact Card */}
          <div className="rounded-2xl border border-[#FDE68A] bg-[#FFFBEB] p-5 space-y-3">
            <div className="flex items-center gap-2 text-sm font-bold text-[#B45309]">
              <PhoneCall className="h-4 w-4 text-[#D97706]" />
              <span>ช่องทางร้องเรียนและปรึกษา สคบ.</span>
            </div>
            <p className="text-xs leading-relaxed text-amber-950">
              หากพบสัญญาเช่าหอพักที่เอาเปรียบหรือไม่คืนเงินประกันอย่างไม่เป็นธรรม
              สามารถสอบถามหรือยื่นเรื่องร้องเรียนได้ที่:
            </p>
            <div className="flex flex-wrap gap-2">
              <a
                href="tel:1166"
                className="inline-flex items-center gap-1.5 rounded-xl bg-[#D97706] px-4 py-2 text-xs font-bold text-white hover:bg-[#B45309] transition-colors"
              >
                <PhoneCall className="h-3.5 w-3.5" />
                สายด่วน สคบ. 1166
              </a>
              <a
                href="https://complaint.ocpb.go.th/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-xl border border-[#FDE68A] bg-white px-3.5 py-2 text-xs font-semibold text-[#B45309] hover:bg-amber-50 transition-colors"
              >
                ร้องเรียนออนไลน์ (OCPB)
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </div>

        {/* Right: Evaluation Results */}
        <div className="lg:col-span-7 space-y-4">
          {/* Summary Banner */}
          <div
            className={`rounded-2xl border p-5 sm:p-6 ${
              highRiskCount > 0
                ? "border-[#FDE68A] bg-[#FFFBEB]"
                : findings.length > 0
                  ? "border-[#FDE68A] bg-white"
                  : "border-[#99F6E4] bg-[#F0FDFA]"
            }`}
          >
            <div className="flex items-start gap-3">
              {findings.length > 0 ? (
                <AlertTriangle className="h-6 w-6 shrink-0 text-[#D97706] mt-0.5" />
              ) : (
                <CheckCircle2 className="h-6 w-6 shrink-0 text-[#0F766E] mt-0.5" />
              )}
              <div>
                <h2 className="text-lg font-bold text-[#1E293B]">
                  {!isOver5Units && findings.length > 0
                    ? `ข้อแนะนำเจรจาด้านความเป็นธรรม ${findings.length} รายการ (นอกขอบเขตประกาศ สคบ.)`
                    : highRiskCount > 0
                      ? `พบจุดเสี่ยงสำคัญ ${highRiskCount} รายการ (รวมข้อสังเกต ${findings.length} รายการ)`
                      : findings.length > 0
                        ? `พบข้อควรตรวจสอบเพิ่มเติม ${findings.length} รายการ`
                        : "ยังไม่พบจุดเสี่ยงหลักจากข้อมูลที่กรอก"}
                </h2>
                <p className="mt-1 text-xs sm:text-sm text-slate-600 leading-relaxed">
                  {!isOver5Units && findings.length > 0
                    ? "เนื่องจากผู้ให้เช่ามีห้องพักไม่ถึง 5 หน่วย จึงไม่อยู่ภายใต้ประกาศควบคุมสัญญา สคบ. โดยตรง รายการด้านล่างเป็นข้อแนะนำด้านความเป็นธรรมเพื่อใช้เจรจาก่อนลงนามตามประมวลกฎหมายแพ่งและพาณิชย์"
                    : findings.length > 0
                      ? "ควรสอบถามและเจรจาแก้ไขข้อความในสัญญากับผู้ให้เช่าเป็นลายลักษณ์อักษร ก่อนวางเงินมัดจำหรือลงนาม"
                      : "อย่างไรก็ตาม แนะนำอ่านรายละเอียดสัญญาทุกหน้าและถ่ายรูปสภาพห้องก่อนเข้าอยู่เก็บไว้เสมอ"}
                </p>
              </div>
            </div>
          </div>

          {/* Amber Risk Cards */}
          {findings.map((finding) => (
            <div
              key={finding.id}
              className="rounded-2xl border border-[#FDE68A] bg-[#FFFBEB] p-5 shadow-xs space-y-2.5"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span
                  className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-bold ${
                    finding.severity === "high"
                      ? "bg-[#D97706] text-white"
                      : finding.severity === "negotiation"
                        ? "bg-amber-100 border border-[#FDE68A] text-[#B45309]"
                        : "bg-amber-200 text-amber-950"
                  }`}
                >
                  <AlertTriangle className="h-3 w-3" />
                  {finding.severity === "high"
                    ? "จุดเสี่ยงสูง"
                    : finding.severity === "negotiation"
                      ? "ข้อแนะนำเจรจา (นอกขอบเขตประกาศ สคบ.)"
                      : "ข้อควรระวัง"}
                </span>
              </div>

              <h3 className="text-base font-bold text-amber-950">
                {finding.title}
              </h3>

              <p className="text-xs sm:text-sm leading-relaxed text-amber-950/85">
                {finding.reason}
              </p>

              <div className="rounded-xl border border-[#FDE68A] bg-white/90 px-3.5 py-2.5 text-xs text-slate-700 flex items-start gap-2">
                <Scale className="h-4 w-4 shrink-0 text-[#D97706] mt-0.5" />
                <span>
                  <strong className="text-[#1E293B]">แนวทางรับมือ:</strong>{" "}
                  {finding.advice}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </ToolShell>
  );
}
