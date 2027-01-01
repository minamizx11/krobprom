"use client";

import { useState } from "react";
import { ClipboardList, Copy, Plus, Printer, Trash2 } from "lucide-react";
import { ToolShell } from "@/components/ToolShell";
import { useToast } from "@/components/Toast";

interface ActionItem {
  id: number;
  task: string;
  owner: string;
  dueDate: string;
}

export function MeetingMinutesClient() {
  const { showToast } = useToast();

  const [title, setTitle] = useState("ประชุมวางแผนเปิดตัวฟีเจอร์ไตรมาส 1");
  const [dateThai, setDateThai] = useState("1 มกราคม 2570 เวลา 10:00 – 11:00 น.");
  const [attendees, setAttendees] = useState("คุณสมชาย, คุณวิภา, คุณอนันต์");
  const [agenda, setAgenda] = useState(
    "1. ติดตามความคืบหน้าหน้าเว็บไซต์\n2. กำหนดแผนทดสอบระบบก่อนเปิดตัว"
  );
  const [decisions, setDecisions] = useState(
    "- อนุมัติแผนเปิดตัวภายในสัปดาห์หน้า\n- ให้ทีม QA ตรวจเช็กความเรียบร้อยบนมือถือก่อน Deploy"
  );
  const [actions, setActions] = useState<ActionItem[]>([
    { id: 1, task: "สรุปรายงานผลทดสอบระบบ", owner: "คุณวิภา", dueDate: "5 ม.ค. 70" },
    { id: 2, task: "เตรียมประกาศประชาสัมพันธ์", owner: "คุณอนันต์", dueDate: "7 ม.ค. 70" },
  ]);

  const addAction = () => {
    const nextId = Math.max(0, ...actions.map((a) => a.id)) + 1;
    setActions([...actions, { id: nextId, task: "", owner: "", dueDate: "" }]);
  };

  const updateAction = (id: number, patch: Partial<ActionItem>) => {
    setActions(actions.map((a) => (a.id === id ? { ...a, ...patch } : a)));
  };

  const removeAction = (id: number) => {
    setActions(actions.filter((a) => a.id !== id));
  };

  const handleCopySummary = async () => {
    const actionLines = actions
      .filter((a) => a.task.trim())
      .map(
        (a, idx) =>
          `${idx + 1}. ${a.task} (ผู้รับผิดชอบ: ${a.owner || "-"} | กำหนดส่ง: ${a.dueDate || "-"})`
      )
      .join("\n");

    const text = `📋 บันทึกการประชุม: ${title}
📅 วันที่: ${dateThai}
👥 ผู้เข้าร่วม: ${attendees}

📌 วาระการประชุม:
${agenda}

✅ มติที่ประชุม:
${decisions}

🚀 Action Items:
${actionLines || "- ไม่มี"}`;

    try {
      await navigator.clipboard.writeText(text);
      showToast("คัดลอกสรุปการประชุมพร้อมส่ง LINE / Email แล้ว", "success");
    } catch {
      showToast("ไม่สามารถคัดลอกได้", "warning");
    }
  };

  return (
    <ToolShell
      categoryLabel="ทำงาน & การเรียน"
      title="สร้างบันทึกการประชุม & Action Items"
      description="จดวาระ มติ และงานที่ต้องติดตามต่อ พร้อมคัดลอกสรุปส่ง LINE/Email หรือพิมพ์เป็นเอกสาร A4/PDF"
      clientSideNote
    >
      <div className="grid gap-6 lg:grid-cols-12">
        {/* Editor */}
        <div className="no-print space-y-3.5 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm lg:col-span-5 dark:border-slate-800 dark:bg-slate-900">
          <div className="flex items-center gap-2">
            <ClipboardList className="h-5 w-5 text-teal-700 dark:text-teal-400" />
            <h2 className="text-base font-semibold text-slate-900 dark:text-slate-100">
              กรอกรายละเอียดการประชุม
            </h2>
          </div>

          <div>
            <label className="mb-1 block text-xs font-semibold text-slate-700 dark:text-slate-300">
              หัวข้อการประชุม
            </label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
            />
          </div>

          <div>
            <label className="mb-1 block text-xs font-semibold text-slate-700 dark:text-slate-300">
              วัน / เวลา (พ.ศ.)
            </label>
            <input
              type="text"
              value={dateThai}
              onChange={(e) => setDateThai(e.target.value)}
              className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
            />
          </div>

          <div>
            <label className="mb-1 block text-xs font-semibold text-slate-700 dark:text-slate-300">
              ผู้เข้าร่วมประชุม
            </label>
            <input
              type="text"
              value={attendees}
              onChange={(e) => setAttendees(e.target.value)}
              className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
            />
          </div>

          <div>
            <label className="mb-1 block text-xs font-semibold text-slate-700 dark:text-slate-300">
              วาระการประชุม
            </label>
            <textarea
              rows={3}
              value={agenda}
              onChange={(e) => setAgenda(e.target.value)}
              className="w-full rounded-xl border border-slate-300 bg-white p-2.5 text-xs text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
            />
          </div>

          <div>
            <label className="mb-1 block text-xs font-semibold text-slate-700 dark:text-slate-300">
              มติ / ข้อสรุปที่ประชุม
            </label>
            <textarea
              rows={3}
              value={decisions}
              onChange={(e) => setDecisions(e.target.value)}
              className="w-full rounded-xl border border-slate-300 bg-white p-2.5 text-xs text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
            />
          </div>

          <div className="border-t border-slate-200 pt-3 dark:border-slate-800">
            <div className="mb-2 flex items-center justify-between">
              <span className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                Action Items ({actions.length})
              </span>
              <button
                type="button"
                onClick={addAction}
                className="inline-flex items-center gap-1 rounded-lg bg-teal-700 px-2.5 py-1 text-xs font-semibold text-white hover:bg-teal-800"
              >
                <Plus className="h-3.5 w-3.5" />
                เพิ่มงาน
              </button>
            </div>

            <div className="space-y-2">
              {actions.map((a) => (
                <div
                  key={a.id}
                  className="grid grid-cols-12 gap-1.5 rounded-xl border border-slate-200 bg-slate-50 p-2 dark:border-slate-700 dark:bg-slate-800/60"
                >
                  <input
                    type="text"
                    value={a.task}
                    onChange={(e) => updateAction(a.id, { task: e.target.value })}
                    placeholder="งานที่ต้องทำ"
                    className="col-span-12 rounded-lg border border-slate-300 bg-white px-2 py-1 text-xs text-slate-900 dark:border-slate-600 dark:bg-slate-900 dark:text-slate-100"
                  />
                  <input
                    type="text"
                    value={a.owner}
                    onChange={(e) => updateAction(a.id, { owner: e.target.value })}
                    placeholder="ผู้รับผิดชอบ"
                    className="col-span-6 rounded-lg border border-slate-300 bg-white px-2 py-1 text-xs text-slate-900 dark:border-slate-600 dark:bg-slate-900 dark:text-slate-100"
                  />
                  <input
                    type="text"
                    value={a.dueDate}
                    onChange={(e) => updateAction(a.id, { dueDate: e.target.value })}
                    placeholder="กำหนดส่ง"
                    className="col-span-4 rounded-lg border border-slate-300 bg-white px-2 py-1 text-xs text-slate-900 dark:border-slate-600 dark:bg-slate-900 dark:text-slate-100"
                  />
                  <button
                    type="button"
                    onClick={() => removeAction(a.id)}
                    className="col-span-2 flex items-center justify-center rounded-lg text-slate-400 hover:text-red-600"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Printable A4 Preview */}
        <div className="space-y-3 lg:col-span-7">
          <div className="no-print flex flex-wrap items-center justify-between gap-2">
            <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
              พรีวิวเอกสารบันทึกการประชุม (A4)
            </h3>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => void handleCopySummary()}
                className="inline-flex items-center gap-1.5 rounded-xl border border-teal-200 bg-teal-50 px-3.5 py-2 text-xs font-semibold text-teal-800 hover:bg-teal-100 dark:border-teal-800 dark:bg-teal-950/60 dark:text-teal-200"
              >
                <Copy className="h-3.5 w-3.5" />
                คัดลอกส่ง LINE / Email
              </button>
              <button
                type="button"
                onClick={() => window.print()}
                className="inline-flex items-center gap-1.5 rounded-xl bg-teal-700 px-3.5 py-2 text-xs font-semibold text-white hover:bg-teal-800"
              >
                <Printer className="h-3.5 w-3.5" />
                พิมพ์ A4 / PDF
              </button>
            </div>
          </div>

          <div className="keep-light rounded-2xl border border-slate-300 bg-white p-8 text-slate-900 shadow-md print:border-0 print:p-0 print:shadow-none">
            <div className="border-b-2 border-teal-800 pb-3">
              <div className="text-[11px] font-bold uppercase tracking-wider text-teal-700">
                Minutes of Meeting (บันทึกการประชุม)
              </div>
              <h1 className="mt-1 text-xl font-bold text-slate-900">{title}</h1>
              <div className="mt-2 space-y-0.5 text-xs text-slate-600">
                <div>
                  <span className="font-semibold text-slate-800">วัน/เวลา:</span> {dateThai}
                </div>
                <div>
                  <span className="font-semibold text-slate-800">ผู้เข้าร่วม:</span> {attendees}
                </div>
              </div>
            </div>

            <div className="mt-4 space-y-4 text-xs leading-relaxed">
              <section>
                <h2 className="mb-1 font-bold text-slate-900">1. วาระการประชุม</h2>
                <p className="whitespace-pre-line text-slate-800">{agenda}</p>
              </section>

              <section>
                <h2 className="mb-1 font-bold text-slate-900">2. มติและข้อสรุปที่ประชุม</h2>
                <p className="whitespace-pre-line text-slate-800">{decisions}</p>
              </section>

              <section>
                <h2 className="mb-2 font-bold text-slate-900">3. รายการ Action Items</h2>
                <table className="w-full border-collapse border border-slate-300 text-left text-xs">
                  <thead>
                    <tr className="bg-slate-100">
                      <th className="border border-slate-300 px-2.5 py-1.5 font-semibold">#</th>
                      <th className="border border-slate-300 px-2.5 py-1.5 font-semibold">งานที่ต้องดำเนินการ</th>
                      <th className="border border-slate-300 px-2.5 py-1.5 font-semibold">ผู้รับผิดชอบ</th>
                      <th className="border border-slate-300 px-2.5 py-1.5 font-semibold">กำหนดส่ง</th>
                    </tr>
                  </thead>
                  <tbody>
                    {actions.map((a, idx) => (
                      <tr key={a.id}>
                        <td className="border border-slate-300 px-2.5 py-1.5">{idx + 1}</td>
                        <td className="border border-slate-300 px-2.5 py-1.5">{a.task || "-"}</td>
                        <td className="border border-slate-300 px-2.5 py-1.5">{a.owner || "-"}</td>
                        <td className="border border-slate-300 px-2.5 py-1.5">{a.dueDate || "-"}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </section>
            </div>
          </div>
        </div>
      </div>
    </ToolShell>
  );
}
