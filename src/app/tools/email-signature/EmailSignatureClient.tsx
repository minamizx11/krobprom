"use client";

import { useMemo, useState } from "react";
import { Code2, Copy, Mail } from "lucide-react";
import { ToolShell } from "@/components/ToolShell";
import { useToast } from "@/components/Toast";
import { escapeHtml } from "@/lib/laborLandBizCalc";

type TemplateStyle = "accent-bar" | "minimal" | "boxed";

function sanitizeUrl(raw: string): string {
  const trimmed = raw.trim();
  if (!trimmed) return "";
  if (/^(javascript|data|vbscript):/i.test(trimmed)) return "";
  if (/^https?:\/\//i.test(trimmed)) return trimmed;
  return `https://${trimmed}`;
}

function buildSignatureHtml(
  data: {
    fullName: string;
    role: string;
    company: string;
    phone: string;
    email: string;
    website: string;
    accentColor: string;
  },
  style: TemplateStyle
): string {
  const name = escapeHtml(data.fullName || "ชื่อ-นามสกุล");
  const role = escapeHtml(data.role);
  const company = escapeHtml(data.company);
  const phone = escapeHtml(data.phone);
  const email = escapeHtml(data.email);
  const webRaw = sanitizeUrl(data.website);
  const webHref = escapeHtml(webRaw);
  const webLabel = escapeHtml(data.website.replace(/^https?:\/\//i, ""));
  const color = /^#[0-9a-fA-F]{6}$/.test(data.accentColor)
    ? data.accentColor
    : "#0F766E";

  const roleLine = [role, company].filter(Boolean).join(" • ");
  const contactParts: string[] = [];
  if (phone) contactParts.push(`โทร: ${phone}`);
  if (email) {
    contactParts.push(
      `<a href="mailto:${email}" style="color:${color};text-decoration:none;">${email}</a>`
    );
  }
  if (webRaw) {
    contactParts.push(
      `<a href="${webHref}" target="_blank" rel="noopener noreferrer" style="color:${color};text-decoration:none;">${webLabel}</a>`
    );
  }

  if (style === "minimal") {
    return `<table cellpadding="0" cellspacing="0" border="0" style="font-family:Arial,Helvetica,sans-serif;font-size:13px;line-height:1.5;color:#1E293B;">
  <tr>
    <td>
      <div style="font-size:16px;font-weight:700;color:#0F172A;">${name}</div>
      ${roleLine ? `<div style="color:#475569;margin-bottom:6px;">${roleLine}</div>` : ""}
      <div style="border-top:1px solid #CBD5E1;padding-top:6px;font-size:12px;color:#334155;">${contactParts.join(" &nbsp;|&nbsp; ")}</div>
    </td>
  </tr>
</table>`;
  }

  if (style === "boxed") {
    return `<table cellpadding="0" cellspacing="0" border="0" style="font-family:Arial,Helvetica,sans-serif;font-size:13px;line-height:1.5;color:#1E293B;border:1px solid #E2E8F0;border-radius:10px;background:#F8FAFC;">
  <tr>
    <td style="padding:14px 18px;">
      <div style="font-size:16px;font-weight:700;color:${color};">${name}</div>
      ${roleLine ? `<div style="font-size:12px;font-weight:600;color:#475569;margin-bottom:8px;">${roleLine}</div>` : ""}
      <div style="font-size:12px;color:#334155;">${contactParts.join("<br />")}</div>
    </td>
  </tr>
</table>`;
  }

  // accent-bar (default)
  return `<table cellpadding="0" cellspacing="0" border="0" style="font-family:Arial,Helvetica,sans-serif;font-size:13px;line-height:1.5;color:#1E293B;">
  <tr>
    <td style="border-left:4px solid ${color};padding-left:14px;">
      <div style="font-size:16px;font-weight:700;color:#0F172A;">${name}</div>
      ${roleLine ? `<div style="font-size:13px;font-weight:600;color:${color};margin-bottom:6px;">${roleLine}</div>` : ""}
      <div style="font-size:12px;color:#475569;">${contactParts.join(" &nbsp;•&nbsp; ")}</div>
    </td>
  </tr>
</table>`;
}

export function EmailSignatureClient() {
  const { showToast } = useToast();

  const [fullName, setFullName] = useState("สมชาย ใจดี (Somchai Jaidee)");
  const [role, setRole] = useState("Product Manager");
  const [company, setCompany] = useState("KrobProm Studio Co., Ltd.");
  const [phone, setPhone] = useState("081-234-5678");
  const [email, setEmail] = useState("somchai@example.com");
  const [website, setWebsite] = useState("krobprom.pages.dev");
  const [accentColor, setAccentColor] = useState("#0F766E");
  const [template, setTemplate] = useState<TemplateStyle>("accent-bar");

  const html = useMemo(
    () =>
      buildSignatureHtml(
        { fullName, role, company, phone, email, website, accentColor },
        template
      ),
    [fullName, role, company, phone, email, website, accentColor, template]
  );

  const handleCopyRichHtml = async () => {
    try {
      if (typeof ClipboardItem !== "undefined" && navigator.clipboard?.write) {
        const htmlBlob = new Blob([html], { type: "text/html" });
        const plainBlob = new Blob(
          [`${fullName}\n${role} • ${company}\n${phone} | ${email} | ${website}`],
          { type: "text/plain" }
        );
        await navigator.clipboard.write([
          new ClipboardItem({
            "text/html": htmlBlob,
            "text/plain": plainBlob,
          }),
        ]);
        showToast("คัดลอก Rich HTML แล้ว! กดวาง (Ctrl+V) ใน Gmail/Outlook ได้เลย", "success");
        return;
      }
      await navigator.clipboard.writeText(html);
      showToast("คัดลอกโค้ด HTML แล้ว", "info");
    } catch {
      showToast("ไม่สามารถคัดลอก Rich HTML ได้ กรุณาใช้ปุ่มคัดลอกโค้ด HTML แทน", "warning");
    }
  };

  const handleCopyRawHtml = async () => {
    try {
      await navigator.clipboard.writeText(html);
      showToast("คัดลอกโค้ด HTML แล้ว", "success");
    } catch {
      showToast("ไม่สามารถคัดลอกได้", "warning");
    }
  };

  return (
    <ToolShell
      categoryLabel="ทำงาน & การเรียน"
      title="สร้างลายเซ็นอีเมล (Email Signature)"
      description="สร้างลายเซ็นอีเมลมืออาชีพพร้อมคัดลอกแบบ Rich HTML วางใน Gmail / Outlook ได้ทันที"
      clientSideNote
    >
      <div className="grid gap-6 lg:grid-cols-12">
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm lg:col-span-5 dark:border-slate-800 dark:bg-slate-900">
          <div className="mb-4 flex items-center gap-2">
            <Mail className="h-5 w-5 text-teal-700 dark:text-teal-400" />
            <h2 className="text-base font-semibold text-slate-900 dark:text-slate-100">
              ข้อมูลในลายเซ็นอีเมล
            </h2>
          </div>

          <div className="space-y-3">
            {[
              { label: "ชื่อ-นามสกุล", val: fullName, set: setFullName },
              { label: "ตำแหน่งงาน", val: role, set: setRole },
              { label: "ชื่อบริษัท / องค์กร", val: company, set: setCompany },
              { label: "เบอร์โทรศัพท์", val: phone, set: setPhone },
              { label: "อีเมล", val: email, set: setEmail },
              { label: "เว็บไซต์ / LinkedIn", val: website, set: setWebsite },
            ].map((f) => (
              <div key={f.label}>
                <label className="mb-1 block text-xs font-semibold text-slate-700 dark:text-slate-300">
                  {f.label}
                </label>
                <input
                  type="text"
                  value={f.val}
                  onChange={(e) => f.set(e.target.value)}
                  className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
                />
              </div>
            ))}

            <div className="grid grid-cols-2 gap-3 pt-1">
              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-700 dark:text-slate-300">
                  สไตล์เทมเพลต
                </label>
                <select
                  value={template}
                  onChange={(e) => setTemplate(e.target.value as TemplateStyle)}
                  className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
                >
                  <option value="accent-bar">แถบสีด้านซ้าย (Modern)</option>
                  <option value="minimal">มินิมอลเส้นคั่น (Classic)</option>
                  <option value="boxed">การ์ดกรอบอ่อน (Boxed)</option>
                </select>
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-700 dark:text-slate-300">
                  สีหลัก
                </label>
                <div className="flex items-center gap-2">
                  {["#0F766E", "#1E293B", "#D97706", "#1D4ED8"].map((c) => (
                    <button
                      key={c}
                      type="button"
                      onClick={() => setAccentColor(c)}
                      style={{ backgroundColor: c }}
                      className={`h-7 w-7 rounded-full border-2 ${
                        accentColor === c
                          ? "border-slate-900 ring-2 ring-teal-400"
                          : "border-white"
                      }`}
                      title={c}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-4 lg:col-span-7">
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
            <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
              <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                ตัวอย่างลายเซ็นอีเมล
              </h3>
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => void handleCopyRichHtml()}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-teal-700 px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-teal-800"
                >
                  <Copy className="h-3.5 w-3.5" />
                  คัดลอก Rich HTML (Gmail/Outlook)
                </button>
                <button
                  type="button"
                  onClick={() => void handleCopyRawHtml()}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-semibold text-slate-700 transition hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
                >
                  <Code2 className="h-3.5 w-3.5" />
                  คัดลอกโค้ด HTML
                </button>
              </div>
            </div>

            <div
              className="keep-light rounded-xl border border-slate-200 bg-white p-6"
              dangerouslySetInnerHTML={{ __html: html }}
            />
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
            <h3 className="mb-2 text-xs font-semibold text-slate-600 dark:text-slate-400">
              โค้ด HTML (Escaped ปลอดภัยป้องกัน XSS)
            </h3>
            <pre className="max-h-52 overflow-auto rounded-xl bg-slate-900 p-3.5 font-mono text-[11px] leading-relaxed text-teal-200">
              <code>{html}</code>
            </pre>
          </div>
        </div>
      </div>
    </ToolShell>
  );
}
