"use client";

import { useCallback, useMemo, useState, useSyncExternalStore } from "react";
import { Briefcase, CheckCircle2, RotateCcw } from "lucide-react";
import { ToolShell } from "@/components/ToolShell";
import { useToast } from "@/components/Toast";

type EntityType = "sole" | "limited-partnership" | "company-limited";

interface ChecklistStep {
  id: string;
  title: string;
  detail: string;
}

const ENTITY_PLANS: Record<
  EntityType,
  { label: string; subtitle: string; steps: ChecklistStep[] }
> = {
  sole: {
    label: "บุคคลธรรมดา / ทะเบียนพาณิชย์",
    subtitle: "เหมาะกับร้านค้าปลีก ร้านค้าออนไลน์ และฟรีแลนซ์เริ่มต้น",
    steps: [
      { id: "sole-1", title: "สำเนาบัตรประชาชน + ทะเบียนบ้านผู้ประกอบการ", detail: "รับรองสำเนาถูกต้องพร้อมระบุวัตถุประสงค์" },
      { id: "sole-2", title: "คำขอจดทะเบียนพาณิชย์ (แบบ ทพ.)", detail: "กรอกชื่อร้าน ประเภทกิจการ และที่ตั้งสำนักงาน" },
      { id: "sole-3", title: "หนังสือยินยอมให้ใช้สถานที่ / สัญญาเช่า", detail: "กรณีสถานที่ประกอบการไม่ใช่ชื่อผู้จดทะเบียนเป็นเจ้าบ้าน" },
      { id: "sole-4", title: "แผนที่แสดงที่ตั้งร้านค้าโดยสังเขป", detail: "พร้อมรูปถ่ายหน้าร้านหรือเอกสารยืนยันเว็บไซต์/เพจ (กรณีจดพาณิชย์อิเล็กทรอนิกส์)" },
      { id: "sole-5", title: "ยื่นจดที่สำนักงานเขต / เทศบาล / อบต.", detail: "ค่าธรรมเนียมประมาณ 50 บาท รับใบทะเบียนพาณิชย์ได้ทันที" },
      { id: "sole-6", title: "ตรวจสอบเกณฑ์จดภาษีมูลค่าเพิ่ม (VAT 7%)", detail: "หากรายได้เกิน 1.8 ล้านบาท/ปี ต้องยื่นจด VAT ภายใน 30 วัน" },
    ],
  },
  "limited-partnership": {
    label: "ห้างหุ้นส่วนจำกัด (หจก.)",
    subtitle: "ผู้ร่วมลงทุนตั้งแต่ 2 คนขึ้นไป แยกหุ้นส่วนจำกัด/ไม่จำกัดความรับผิด",
    steps: [
      { id: "lp-1", title: "จองชื่อนิติบุคคลผ่านระบบ DBD ออนไลน์", detail: "เตรียมชื่อภาษาไทยและอังกฤษสำรอง 3 ชื่อ (ผลจองมีอายุ 30 วัน)" },
      { id: "lp-2", title: "กำหนดหุ้นส่วนผู้จัดการ & สัดส่วนเงินลงทุน", detail: "ระบุหุ้นส่วนจำกัดความรับผิดและไม่จำกัดความรับผิดให้ชัดเจน" },
      { id: "lp-3", title: "เตรียมสำเนาบัตรประชาชนผู้เป็นหุ้นส่วนทุกคน", detail: "และเอกสารหลักฐานที่ตั้งสำนักงานใหญ่ (ทะเบียนบ้าน + หนังสือยินยอม)" },
      { id: "lp-4", title: "จัดทำคำขอจดทะเบียน หจก. และตรายางห้างฯ", detail: "ตรวจสอบวัตถุประสงค์กิจการ (แบบ ว.) ให้ครอบคลุมงานที่จะทำ" },
      { id: "lp-5", title: "ยื่นจดทะเบียนผ่าน DBD e-Registration หรือสำนักงานฯ", detail: "ชำระค่าธรรมเนียมและรับหนังสือรับรองนิติบุคคล" },
      { id: "lp-6", title: "เปิดบัญชีธนาคารในนาม หจก. & ขึ้นทะเบียนนายจ้าง/VAT", detail: "เตรียมหนังสือรับรอง บัตรประชาชนหุ้นส่วนผู้จัดการ และตรายาง" },
    ],
  },
  "company-limited": {
    label: "บริษัทจำกัด (บจก.)",
    subtitle: "ผู้เริ่มก่อการตั้งแต่ 2 คนขึ้นไป ความน่าเชื่อถือสูง จำกัดความรับผิดตามหุ้น",
    steps: [
      { id: "co-1", title: "จองชื่อบริษัทผ่านระบบ DBD ออนไลน์", detail: "ตรวจสอบไม่ให้ซ้ำหรือคล้ายบริษัทอื่น (อายุใบจอง 30 วัน)" },
      { id: "co-2", title: "กำหนดทุนจดทะเบียน ผู้ถือหุ้น (≥2 คน) และกรรมการ", detail: "กำหนดมูลค่าหุ้น (ขั้นต่ำ 5 บาท/หุ้น) และอำนาจลงนามกรรมการ" },
      { id: "co-3", title: "จัดทำหนังสือบริคณห์สนธิ (บอจ.2) และข้อบังคับบริษัท", detail: "ระบุชื่อบริษัท ที่ตั้ง วัตถุประสงค์ และทุนจดทะเบียน" },
      { id: "co-4", title: "จัดประชุมจัดตั้งบริษัท & ออกใบรับชำระค่าหุ้น", detail: "เรียกชำระค่าหุ้นอย่างน้อย 25% ของมูลค่าหุ้นที่จองซื้อ" },
      { id: "co-5", title: "เตรียมเอกสารสถานที่ตั้ง + แผนที่ + หนังสือยินยอมเจ้าบ้าน", detail: "กรณีเช่าอาคาร/โฮมออฟฟิศ แนบสัญญาเช่าและสำเนาบัตรเจ้าบ้าน" },
      { id: "co-6", title: "ยื่นจดทะเบียนบริษัท (DBD e-Registration / กรมพัฒนาธุรกิจการค้า)", detail: "รับหนังสือรับรองบริษัท, บอจ.5 (บัญชีรายชื่อผู้ถือหุ้น) และเลขผู้เสียภาษี" },
      { id: "co-7", title: "จดภาษีมูลค่าเพิ่ม (ภ.พ.01) / ขึ้นทะเบียนนายจ้างประกันสังคม", detail: "ดำเนินการภายใน 30 วันเมื่อมีลูกจ้างหรือรายได้เข้าเกณฑ์ 1.8 ล้านบาท/ปี" },
      { id: "co-8", title: "เปิดบัญชีธนาคารนิติบุคคล & จัดหาสำนักงานบัญชี", detail: "บริษัทจำกัดต้องทำบัญชีและส่งงบการเงินที่มีผู้สอบบัญชีรับอนุญาต (CPA) ทุกปี" },
    ],
  },
};

const STORAGE_KEY = "krobprom-biz-reg-checklist-v1";
const listeners = new Set<() => void>();
let cachedRaw: string | null = null;
let cachedParsed: Record<string, boolean> = {};

function readCheckedMap(): Record<string, boolean> {
  if (typeof window === "undefined") return cachedParsed;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (raw === cachedRaw) return cachedParsed;
    cachedRaw = raw;
    cachedParsed = raw ? (JSON.parse(raw) as Record<string, boolean>) : {};
    return cachedParsed;
  } catch {
    return cachedParsed;
  }
}

function writeCheckedMap(next: Record<string, boolean>) {
  try {
    const raw = JSON.stringify(next);
    window.localStorage.setItem(STORAGE_KEY, raw);
    cachedRaw = raw;
    cachedParsed = next;
  } catch {
    // ignore storage errors
  }
  listeners.forEach((cb) => cb());
}

function subscribe(cb: () => void) {
  listeners.add(cb);
  return () => listeners.delete(cb);
}

const EMPTY_SERVER: Record<string, boolean> = {};

export function BusinessRegChecklistClient() {
  const { showToast } = useToast();
  const [entityType, setEntityType] = useState<EntityType>("company-limited");
  const checkedMap = useSyncExternalStore(
    subscribe,
    readCheckedMap,
    () => EMPTY_SERVER
  );

  const plan = ENTITY_PLANS[entityType];
  const completedCount = useMemo(
    () => plan.steps.filter((s) => Boolean(checkedMap[s.id])).length,
    [plan.steps, checkedMap]
  );
  const progressPct = Math.round((completedCount / plan.steps.length) * 100);

  const toggleStep = useCallback(
    (id: string) => {
      const current = readCheckedMap();
      writeCheckedMap({ ...current, [id]: !current[id] });
    },
    []
  );

  const handleResetCurrent = () => {
    const current = { ...readCheckedMap() };
    for (const s of plan.steps) {
      delete current[s.id];
    }
    writeCheckedMap(current);
    showToast("ล้างสถานะเช็กลิสต์หมวดนี้เรียบร้อย", "info");
  };

  return (
    <ToolShell
      categoryLabel="ทำงาน & การเรียน"
      title="เช็กลิสต์เตรียมจดทะเบียนบริษัท / หจก. / ร้านค้า"
      description="เช็กความพร้อมเอกสารและขั้นตอนจดทะเบียนธุรกิจครบ 3 รูปแบบ บันทึกความคืบหน้าอัตโนมัติในเครื่อง"
      clientSideNote
      disclaimer="ผลลัพธ์เป็นการคำนวณประมาณการเบื้องต้นตามเกณฑ์ทั่วไป กรุณาตรวจสอบกับหน่วยงานที่เกี่ยวข้องก่อนทำธุรกรรมจริง"
    >
      <div className="space-y-5">
        {/* Entity Tabs */}
        <div className="grid gap-3 sm:grid-cols-3">
          {(Object.keys(ENTITY_PLANS) as EntityType[]).map((key) => {
            const active = entityType === key;
            return (
              <button
                key={key}
                type="button"
                onClick={() => setEntityType(key)}
                className={`rounded-2xl border p-4 text-left transition ${
                  active
                    ? "border-teal-600 bg-teal-50/80 shadow-sm dark:border-teal-500 dark:bg-teal-950/60"
                    : "border-slate-200 bg-white hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:hover:bg-slate-800/70"
                }`}
              >
                <div className="flex items-center gap-2">
                  <Briefcase className="h-4 w-4 text-teal-700 dark:text-teal-400" />
                  <span className="text-sm font-bold text-slate-900 dark:text-slate-100">
                    {ENTITY_PLANS[key].label}
                  </span>
                </div>
                <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                  {ENTITY_PLANS[key].subtitle}
                </p>
              </button>
            );
          })}
        </div>

        {/* Progress Card */}
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
          <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="text-base font-bold text-slate-900 dark:text-slate-100">
                {plan.label} — ความคืบหน้า {completedCount}/{plan.steps.length} รายการ ({progressPct}%)
              </h2>
            </div>
            <button
              type="button"
              onClick={handleResetCurrent}
              className="inline-flex items-center gap-1 rounded-xl border border-slate-200 px-3 py-1.5 text-xs font-medium text-slate-600 transition hover:bg-slate-100 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              รีเซ็ตหมวดนี้
            </button>
          </div>
          <div className="h-2.5 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800">
            <div
              className="h-full bg-teal-700 transition-all"
              style={{ width: `${progressPct}%` }}
            />
          </div>

          <div className="mt-5 space-y-2.5">
            {plan.steps.map((step, idx) => {
              const checked = Boolean(checkedMap[step.id]);
              return (
                <label
                  key={step.id}
                  className={`flex cursor-pointer items-start gap-3 rounded-xl border p-3.5 transition ${
                    checked
                      ? "border-teal-200 bg-teal-50/50 dark:border-teal-800 dark:bg-teal-950/30"
                      : "border-slate-200 bg-slate-50/40 hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-800/40"
                  }`}
                >
                  <input
                    type="checkbox"
                    checked={checked}
                    onChange={() => toggleStep(step.id)}
                    className="mt-0.5 h-4 w-4 shrink-0 accent-teal-700"
                  />
                  <div className="flex-1">
                    <div
                      className={`text-sm font-semibold ${
                        checked
                          ? "text-teal-800 line-through dark:text-teal-300"
                          : "text-slate-900 dark:text-slate-100"
                      }`}
                    >
                      {idx + 1}. {step.title}
                    </div>
                    <p className="mt-0.5 text-xs text-slate-600 dark:text-slate-400">
                      {step.detail}
                    </p>
                  </div>
                  {checked && (
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-teal-600 dark:text-teal-400" />
                  )}
                </label>
              );
            })}
          </div>
        </div>
      </div>
    </ToolShell>
  );
}
