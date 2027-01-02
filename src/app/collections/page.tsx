import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowRight, CheckCircle2, Clock, Layers } from "lucide-react";
import { TOOL_COLLECTIONS } from "@/data/collections";
import { getCategoryLabel } from "@/data/toolMeta";
import { buildBreadcrumbJsonLd } from "@/lib/toolSeo";

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || "https://krobprom.online";

export const dynamic = "force-static";

export const metadata: Metadata = {
  title: "ชุดเครื่องมือตามสถานการณ์ (Workflow Collections)",
  description:
    "รวมชุดเครื่องมือพร้อมใช้งานตามสถานการณ์จริงของคนไทย ทั้งสมัครงาน สมัครราชการ เช่าหอพัก อ่านหนังสือสอบ วางแผนภาษี จัดการ PDF และเริ่มต้นฟรีแลนซ์",
  alternates: {
    canonical: "/collections",
  },
  openGraph: {
    title: "ชุดเครื่องมือตามสถานการณ์ | KrobProm (ครบพร้อม)",
    description:
      "ทำตามสเต็ปทีละขั้นพร้อมเช็กลิสต์ความคืบหน้า รวมเครื่องมือที่ต้องใช้จริงในแต่ละสถานการณ์",
    url: `${SITE_URL}/collections`,
  },
};

export default function CollectionsPage() {
  const breadcrumbJsonLd = JSON.stringify(
    buildBreadcrumbJsonLd(
      [
        { name: "หน้าหลัก", path: "/" },
        { name: "ชุดเครื่องมือตามสถานการณ์", path: "/collections" },
      ],
      SITE_URL
    )
  ).replace(/</g, "\\u003c");

  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-6 sm:px-6 sm:py-10 space-y-6">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: breadcrumbJsonLd }}
      />

      <nav aria-label="เส้นทางหน้า" className="flex items-center gap-2 text-xs font-semibold text-slate-600">
        <Link
          href="/"
          prefetch={false}
          className="liquid-glass inline-flex min-h-[40px] items-center gap-1.5 rounded-xl px-3.5 py-2 hover:text-[#0F766E] transition-colors"
        >
          <ArrowLeft className="h-3.5 w-3.5" strokeWidth={1.75} />
          หน้าหลัก
        </Link>
        <span className="text-slate-500">/</span>
        <span className="text-[#0F766E]">ชุดเครื่องมือตามสถานการณ์</span>
      </nav>

      <header className="ambient-hero-bg rounded-3xl border border-[#E2E8F0] p-6 sm:p-8 space-y-3">
        <div className="inline-flex items-center gap-2 rounded-full border border-[#99F6E4] bg-[#F0FDFA] px-3 py-1 text-xs font-semibold text-[#0F766E]">
          <Layers className="h-3.5 w-3.5" strokeWidth={1.75} />
          Workflow Collections • {TOOL_COLLECTIONS.length} ชุดพร้อมใช้
        </div>
        <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-[#1E293B]">
          ชุดเครื่องมือตามสถานการณ์จริง
        </h1>
        <p className="max-w-3xl text-sm sm:text-base text-slate-600 leading-relaxed">
          คัดสรรและเรียงลำดับเครื่องมือที่ต้องใช้ร่วมกันในแต่ละเหตุการณ์สำคัญ
          ทำตามทีละสเต็ปพร้อมติ๊กติดตามความคืบหน้าได้ทันที ไม่หลงลืมขั้นตอนสำคัญ
        </p>
      </header>

      <div className="grid gap-5 md:grid-cols-2">
        {TOOL_COLLECTIONS.map((col) => (
          <Link
            key={col.slug}
            href={`/collections/${col.slug}`}
            prefetch={false}
            className="liquid-glass-card group flex flex-col rounded-3xl p-6 hover:-translate-y-1 transition-all"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <span className="rounded-lg border border-[#FDE68A] bg-[#FFFBEB] px-2.5 py-0.5 text-[11px] font-bold text-[#B45309]">
                  {col.badge}
                </span>
                <span className="text-xs font-semibold text-[#0F766E]">
                  {getCategoryLabel(col.category)}
                </span>
              </div>
              <div className="flex items-center gap-3 text-xs font-semibold text-slate-600 tabular-nums">
                <span className="inline-flex items-center gap-1">
                  <CheckCircle2 className="h-3.5 w-3.5 text-[#0F766E]" />
                  {col.steps.length} ขั้นตอน
                </span>
                <span className="inline-flex items-center gap-1">
                  <Clock className="h-3.5 w-3.5 text-slate-500" />
                  ~{col.estimatedMinutes} นาที
                </span>
              </div>
            </div>

            <h2 className="mt-4 text-lg sm:text-xl font-bold text-[#1E293B] group-hover:text-[#0F766E] transition-colors leading-snug">
              {col.title}
            </h2>
            <p className="mt-1.5 text-sm font-medium text-slate-700 leading-relaxed">
              {col.subtitle}
            </p>
            <p className="mt-2 text-xs text-slate-600 leading-relaxed flex-1">
              {col.description}
            </p>

            <div className="mt-4 flex flex-wrap gap-1.5">
              {col.steps.slice(0, 4).map((step, idx) => (
                <span
                  key={step.slug}
                  className="rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-2.5 py-1 text-[11px] font-medium text-slate-700"
                >
                  {idx + 1}. {step.stepTitle}
                </span>
              ))}
              {col.steps.length > 4 && (
                <span className="rounded-lg border border-[#99F6E4] bg-[#F0FDFA] px-2.5 py-1 text-[11px] font-semibold text-[#0F766E]">
                  +{col.steps.length - 4} ขั้นตอน
                </span>
              )}
            </div>

            <div className="mt-5 flex items-center justify-between border-t border-[#E2E8F0] pt-4 text-sm font-semibold text-[#0F766E]">
              <span>เริ่มทำตามชุดนี้</span>
              <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
