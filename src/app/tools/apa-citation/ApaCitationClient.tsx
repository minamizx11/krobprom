"use client";

import { useMemo, useState } from "react";
import { BookOpen, Copy, Plus, Trash2 } from "lucide-react";
import { ToolShell } from "@/components/ToolShell";
import { useToast } from "@/components/Toast";
import { formatApa7Citation, type Apa7Input } from "@/lib/textStudyCalc";

export function ApaCitationClient() {
  const { showToast } = useToast();

  const [sourceType, setSourceType] = useState<Apa7Input["sourceType"]>("website");
  const [author, setAuthor] = useState("สมชาย ใจดี");
  const [year, setYear] = useState("2569");
  const [title, setTitle] = useState("แนวทางการออกแบบเว็บแอปพลิเคชันแบบ Client-side");
  const [publisherOrSite, setPublisherOrSite] = useState("KrobProm Knowledge");
  const [url, setUrl] = useState("https://krobprom.pages.dev");
  const [volume, setVolume] = useState("");
  const [issue, setIssue] = useState("");
  const [pages, setPages] = useState("");

  const [bibliography, setBibliography] = useState<string[]>([]);

  const preview = useMemo(
    () =>
      formatApa7Citation({
        sourceType,
        author,
        year,
        title,
        publisherOrSite,
        url,
        volume,
        issue,
        pages,
      }),
    [sourceType, author, year, title, publisherOrSite, url, volume, issue, pages]
  );

  const handleAddToList = () => {
    setBibliography((prev) => [...prev, preview]);
    showToast("เพิ่มลงรายการบรรณานุกรมแล้ว", "success");
  };

  const handleCopySingle = async () => {
    try {
      await navigator.clipboard.writeText(preview);
      showToast("คัดลอกบรรณานุกรมแล้ว", "success");
    } catch {
      showToast("ไม่สามารถคัดลอกได้", "warning");
    }
  };

  const handleCopyAll = async () => {
    if (bibliography.length === 0) return;
    try {
      const sorted = [...bibliography].sort((a, b) => a.localeCompare(b, "th"));
      await navigator.clipboard.writeText(sorted.join("\n"));
      showToast(`คัดลอกรายการบรรณานุกรมทั้งหมด ${sorted.length} รายการ (เรียง ก–ฮ) แล้ว`, "success");
    } catch {
      showToast("ไม่สามารถคัดลอกได้", "warning");
    }
  };

  return (
    <ToolShell
      categoryLabel="ทำงาน & การเรียน"
      title="สร้างบรรณานุกรม APA 7th อัตโนมัติ"
      description="สร้างอ้างอิงมาตรฐาน APA 7th Edition สำหรับหนังสือ เว็บไซต์ และวารสาร รองรับภาษาไทย (พ.ศ.) และอังกฤษ"
      clientSideNote
    >
      <div className="grid gap-6 lg:grid-cols-12">
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm lg:col-span-6 dark:border-slate-800 dark:bg-slate-900">
          <div className="mb-4 flex items-center gap-2">
            <BookOpen className="h-5 w-5 text-teal-700 dark:text-teal-400" />
            <h2 className="text-base font-semibold text-slate-900 dark:text-slate-100">
              กรอกข้อมูลแหล่งอ้างอิง
            </h2>
          </div>

          <div className="mb-4 grid grid-cols-3 gap-2">
            {(
              [
                { id: "website", label: "เว็บไซต์" },
                { id: "book", label: "หนังสือ" },
                { id: "journal", label: "บทความวารสาร" },
              ] as const
            ).map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => setSourceType(t.id)}
                className={`rounded-xl border px-3 py-2 text-xs font-semibold transition ${
                  sourceType === t.id
                    ? "border-teal-600 bg-teal-50 text-teal-800 dark:border-teal-500 dark:bg-teal-950/70 dark:text-teal-200"
                    : "border-slate-200 text-slate-700 dark:border-slate-700 dark:text-slate-300"
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>

          <div className="space-y-3">
            <div className="grid grid-cols-3 gap-3">
              <div className="col-span-2">
                <label className="mb-1 block text-xs font-semibold text-slate-700 dark:text-slate-300">
                  ชื่อผู้แต่ง / หน่วยงาน
                </label>
                <input
                  type="text"
                  value={author}
                  onChange={(e) => setAuthor(e.target.value)}
                  placeholder="สมชาย ใจดี หรือ Doe, J."
                  className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-700 dark:text-slate-300">
                  ปี (พ.ศ./ค.ศ.)
                </label>
                <input
                  type="text"
                  value={year}
                  onChange={(e) => setYear(e.target.value)}
                  placeholder="2569"
                  className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
                />
              </div>
            </div>

            <div>
              <label className="mb-1 block text-xs font-semibold text-slate-700 dark:text-slate-300">
                ชื่อเรื่อง / ชื่อบทความ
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
                {sourceType === "book"
                  ? "สำนักพิมพ์"
                  : sourceType === "journal"
                  ? "ชื่อวารสาร"
                  : "ชื่อเว็บไซต์"}
              </label>
              <input
                type="text"
                value={publisherOrSite}
                onChange={(e) => setPublisherOrSite(e.target.value)}
                className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
              />
            </div>

            {sourceType === "journal" && (
              <div className="grid grid-cols-3 gap-2.5">
                <div>
                  <label className="mb-1 block text-xs font-semibold text-slate-700 dark:text-slate-300">
                    ปีที่ (Volume)
                  </label>
                  <input
                    type="text"
                    value={volume}
                    onChange={(e) => setVolume(e.target.value)}
                    placeholder="12"
                    className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-semibold text-slate-700 dark:text-slate-300">
                    ฉบับที่ (Issue)
                  </label>
                  <input
                    type="text"
                    value={issue}
                    onChange={(e) => setIssue(e.target.value)}
                    placeholder="3"
                    className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-semibold text-slate-700 dark:text-slate-300">
                    เลขหน้า (Pages)
                  </label>
                  <input
                    type="text"
                    value={pages}
                    onChange={(e) => setPages(e.target.value)}
                    placeholder="45-60"
                    className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
                  />
                </div>
              </div>
            )}

            <div>
              <label className="mb-1 block text-xs font-semibold text-slate-700 dark:text-slate-300">
                URL / DOI (ถ้ามี)
              </label>
              <input
                type="text"
                value={url}
                onChange={(e) => setUrl(e.target.value)}
                placeholder="https://..."
                className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
              />
            </div>
          </div>
        </div>

        <div className="space-y-4 lg:col-span-6">
          <div className="rounded-2xl border border-teal-200 bg-teal-50/60 p-5 dark:border-teal-800 dark:bg-teal-950/40">
            <div className="mb-2 text-xs font-semibold text-teal-800 dark:text-teal-300">
              ตัวอย่างบรรณานุกรม APA 7th
            </div>
            <p className="rounded-xl border border-teal-200 bg-white p-4 text-sm leading-relaxed text-slate-900 dark:border-teal-800 dark:bg-slate-900 dark:text-slate-100">
              {preview}
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
              <button
                type="button"
                onClick={handleAddToList}
                className="inline-flex items-center gap-1.5 rounded-xl bg-teal-700 px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-teal-800"
              >
                <Plus className="h-3.5 w-3.5" />
                เก็บเข้า Bibliography List
              </button>
              <button
                type="button"
                onClick={() => void handleCopySingle()}
                className="inline-flex items-center gap-1.5 rounded-xl border border-teal-300 bg-white px-3.5 py-2 text-xs font-semibold text-teal-800 transition hover:bg-teal-50 dark:border-teal-700 dark:bg-slate-900 dark:text-teal-200"
              >
                <Copy className="h-3.5 w-3.5" />
                คัดลอกรายการนี้
              </button>
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
            <div className="mb-3 flex items-center justify-between gap-2">
              <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                รายการบรรณานุกรมที่สะสม ({bibliography.length})
              </h3>
              <button
                type="button"
                onClick={() => void handleCopyAll()}
                disabled={bibliography.length === 0}
                className="inline-flex items-center gap-1 rounded-xl bg-amber-600 px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-amber-700 disabled:opacity-40"
              >
                <Copy className="h-3.5 w-3.5" />
                คัดลอกทั้งหมด (เรียง ก–ฮ)
              </button>
            </div>

            {bibliography.length === 0 ? (
              <p className="py-6 text-center text-xs text-slate-400">
                ยังไม่มีรายการที่สะสม กดปุ่ม &ldquo;เก็บเข้า Bibliography List&rdquo; เพื่อรวมหลายแหล่งอ้างอิง
              </p>
            ) : (
              <div className="space-y-2">
                {bibliography.map((item, idx) => (
                  <div
                    key={`${idx}-${item.slice(0, 12)}`}
                    className="flex items-start justify-between gap-2 rounded-xl border border-slate-200 bg-slate-50/70 p-3 text-xs text-slate-800 dark:border-slate-800 dark:bg-slate-800/50 dark:text-slate-200"
                  >
                    <span className="leading-relaxed">{item}</span>
                    <button
                      type="button"
                      onClick={() =>
                        setBibliography((prev) => prev.filter((_, i) => i !== idx))
                      }
                      className="shrink-0 rounded-lg p-1 text-slate-400 hover:text-red-600"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </ToolShell>
  );
}
