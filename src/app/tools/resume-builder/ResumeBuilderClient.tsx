"use client";

import { useSyncExternalStore } from "react";
import { FileText, Printer, RotateCcw } from "lucide-react";
import { ToolShell } from "@/components/ToolShell";
import { useToast } from "@/components/Toast";

interface ResumeData {
  fullName: string;
  headline: string;
  phone: string;
  email: string;
  location: string;
  links: string;
  summary: string;
  experience: string;
  education: string;
  projects: string;
  skills: string;
}

const DEFAULT_RESUME: ResumeData = {
  fullName: "สมชาย ใจดี (SOMCHAI JAIDEE)",
  headline: "Frontend Developer / Product Specialist",
  phone: "081-234-5678",
  email: "somchai.j@example.com",
  location: "กรุงเทพมหานคร, ประเทศไทย",
  links: "linkedin.com/in/somchai | github.com/somchai",
  summary:
    "นักพัฒนาเว็บแอปพลิเคชันประสบการณ์ 3 ปี เชี่ยวชาญ TypeScript, React, Next.js และออกแบบ UX ที่ใช้งานง่าย โฟกัสคุณภาพโค้ด ประสิทธิภาพการทำงาน และการทำงานร่วมกับทีมข้ามสายงาน",
  experience:
    "Senior Frontend Developer — ABC Tech Co., Ltd. (2024 – ปัจจุบัน)\n• พัฒนาเว็บแอปพลิเคชันด้วย Next.js และ TypeScript รองรับผู้ใช้งานกว่า 50,000 คน/เดือน\n• ปรับปรุงความเร็วหน้าเว็บ (Core Web Vitals) ลดเวลาโหลดลง 40%\n\nJunior Web Developer — XYZ Digital Studio (2022 – 2024)\n• สร้างระบบแดชบอร์ดและฟอร์มเอกสารออนไลน์ตามมาตรฐาน Responsive Design",
  education:
    "ปริญญาตรี วิทยาศาสตรบัณฑิต สาขาวิทยาการคอมพิวเตอร์\nมหาวิทยาลัยตัวอย่าง (พ.ศ. 2561 – 2565) • เกรดเฉลี่ยสะสม (GPAX) 3.52",
  projects:
    "KrobProm Web Utility Suite — พัฒนาชุดเครื่องมือจัดการเอกสารแบบ Client-side 100% ด้วย Next.js และ HTML5 Canvas",
  skills:
    "TypeScript, React, Next.js, Tailwind CSS, Node.js, Git, SQL, UI/UX Prototyping, ภาษาอังกฤษ (TOEIC 780)",
};

const STORAGE_KEY = "krobprom-resume-builder-v1";
const listeners = new Set<() => void>();
let cachedRaw: string | null = "__init__";
let cachedData: ResumeData = DEFAULT_RESUME;

function readResume(): ResumeData {
  if (typeof window === "undefined") return DEFAULT_RESUME;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (raw === cachedRaw) return cachedData;
    cachedRaw = raw;
    cachedData = raw
      ? { ...DEFAULT_RESUME, ...(JSON.parse(raw) as Partial<ResumeData>) }
      : DEFAULT_RESUME;
    return cachedData;
  } catch {
    return DEFAULT_RESUME;
  }
}

function writeResume(next: ResumeData) {
  try {
    const raw = JSON.stringify(next);
    window.localStorage.setItem(STORAGE_KEY, raw);
    cachedRaw = raw;
    cachedData = next;
  } catch {
    // ignore storage errors
  }
  listeners.forEach((cb) => cb());
}

function subscribe(cb: () => void) {
  listeners.add(cb);
  return () => listeners.delete(cb);
}

export function ResumeBuilderClient() {
  const { showToast } = useToast();
  const data = useSyncExternalStore(subscribe, readResume, () => DEFAULT_RESUME);

  const updateField = <K extends keyof ResumeData>(key: K, val: ResumeData[K]) => {
    writeResume({ ...readResume(), [key]: val });
  };

  const handleReset = () => {
    writeResume(DEFAULT_RESUME);
    showToast("รีเซ็ตเป็นข้อมูลตัวอย่างเริ่มต้นแล้ว", "info");
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <ToolShell
      categoryLabel="ทำงาน & การเรียน"
      title="สร้างเรซูเม่สมัครงาน A4 (ATS-Friendly PDF)"
      description="กรอกประวัติการทำงานและการศึกษา (บันทึกอัตโนมัติในเครื่อง) พรีวิวกระดาษ A4 สะอาดตา แล้วกดพิมพ์/บันทึกเป็น PDF ได้เลย"
      clientSideNote
    >
      <div className="grid gap-6 lg:grid-cols-12">
        {/* Form (hidden on print) */}
        <div className="no-print space-y-3 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm lg:col-span-5 dark:border-slate-800 dark:bg-slate-900">
          <div className="mb-2 flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <FileText className="h-5 w-5 text-teal-700 dark:text-teal-400" />
              <h2 className="text-base font-semibold text-slate-900 dark:text-slate-100">
                กรอกข้อมูลเรซูเม่
              </h2>
            </div>
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-2.5 py-1 text-xs font-medium text-slate-600 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-300"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              ตัวอย่าง
            </button>
          </div>

          {[
            { key: "fullName" as const, label: "ชื่อ-นามสกุล" },
            { key: "headline" as const, label: "ตำแหน่งที่สมัคร / สายงาน" },
            { key: "phone" as const, label: "เบอร์โทรศัพท์" },
            { key: "email" as const, label: "อีเมล" },
            { key: "location" as const, label: "ที่อยู่โดยย่อ (จังหวัด)" },
            { key: "links" as const, label: "ลิงก์ Portfolio / LinkedIn / GitHub" },
          ].map((f) => (
            <div key={f.key}>
              <label className="mb-1 block text-xs font-semibold text-slate-700 dark:text-slate-300">
                {f.label}
              </label>
              <input
                type="text"
                value={data[f.key]}
                onChange={(e) => updateField(f.key, e.target.value)}
                className="w-full rounded-xl border border-slate-300 bg-white px-3 py-1.5 text-xs text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
              />
            </div>
          ))}

          {[
            { key: "summary" as const, label: "สรุปจุดเด่น (Summary)", rows: 3 },
            { key: "experience" as const, label: "ประสบการณ์ทำงาน", rows: 5 },
            { key: "education" as const, label: "การศึกษา", rows: 3 },
            { key: "projects" as const, label: "โครงงาน / ผลงานเด่น", rows: 2 },
            { key: "skills" as const, label: "ทักษะ & ภาษา (Skills)", rows: 2 },
          ].map((ta) => (
            <div key={ta.key}>
              <label className="mb-1 block text-xs font-semibold text-slate-700 dark:text-slate-300">
                {ta.label}
              </label>
              <textarea
                rows={ta.rows}
                value={data[ta.key]}
                onChange={(e) => updateField(ta.key, e.target.value)}
                className="w-full rounded-xl border border-slate-300 bg-white p-2.5 text-xs text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
              />
            </div>
          ))}
        </div>

        {/* A4 Printable Preview */}
        <div className="space-y-3 lg:col-span-7">
          <div className="no-print flex items-center justify-between gap-2">
            <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
              พรีวิวเรซูเม่ A4 (ATS-Friendly)
            </h3>
            <button
              type="button"
              onClick={handlePrint}
              className="inline-flex items-center gap-1.5 rounded-xl bg-teal-700 px-4 py-2 text-xs font-semibold text-white transition hover:bg-teal-800"
            >
              <Printer className="h-4 w-4" />
              พิมพ์ / บันทึกเป็น PDF
            </button>
          </div>

          <div className="keep-light rounded-2xl border border-slate-300 bg-white p-8 text-slate-900 shadow-md print:border-0 print:p-0 print:shadow-none">
            {/* Header */}
            <div className="border-b-2 border-slate-900 pb-3">
              <h1 className="text-2xl font-bold tracking-tight text-slate-900">
                {data.fullName}
              </h1>
              {data.headline && (
                <p className="mt-0.5 text-sm font-semibold text-teal-800">
                  {data.headline}
                </p>
              )}
              <p className="mt-1.5 text-xs text-slate-600">
                {[data.phone, data.email, data.location, data.links]
                  .filter(Boolean)
                  .join("  •  ")}
              </p>
            </div>

            {/* Sections */}
            <div className="mt-4 space-y-4 text-xs leading-relaxed">
              {data.summary.trim() && (
                <section>
                  <h2 className="mb-1 border-b border-slate-300 pb-0.5 text-xs font-bold uppercase tracking-wider text-slate-900">
                    Professional Summary / ข้อมูลสรุป
                  </h2>
                  <p className="whitespace-pre-line text-slate-800">
                    {data.summary}
                  </p>
                </section>
              )}

              {data.experience.trim() && (
                <section>
                  <h2 className="mb-1 border-b border-slate-300 pb-0.5 text-xs font-bold uppercase tracking-wider text-slate-900">
                    Work Experience / ประสบการณ์ทำงาน
                  </h2>
                  <p className="whitespace-pre-line text-slate-800">
                    {data.experience}
                  </p>
                </section>
              )}

              {data.education.trim() && (
                <section>
                  <h2 className="mb-1 border-b border-slate-300 pb-0.5 text-xs font-bold uppercase tracking-wider text-slate-900">
                    Education / การศึกษา
                  </h2>
                  <p className="whitespace-pre-line text-slate-800">
                    {data.education}
                  </p>
                </section>
              )}

              {data.projects.trim() && (
                <section>
                  <h2 className="mb-1 border-b border-slate-300 pb-0.5 text-xs font-bold uppercase tracking-wider text-slate-900">
                    Projects / โครงงานและผลงานเด่น
                  </h2>
                  <p className="whitespace-pre-line text-slate-800">
                    {data.projects}
                  </p>
                </section>
              )}

              {data.skills.trim() && (
                <section>
                  <h2 className="mb-1 border-b border-slate-300 pb-0.5 text-xs font-bold uppercase tracking-wider text-slate-900">
                    Skills / ทักษะความสามารถ
                  </h2>
                  <p className="whitespace-pre-line text-slate-800">
                    {data.skills}
                  </p>
                </section>
              )}
            </div>
          </div>
        </div>
      </div>
    </ToolShell>
  );
}
