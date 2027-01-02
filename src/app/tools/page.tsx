import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Compass, Layers } from "lucide-react";
import { TOOLS, TOOL_CATEGORIES, type ToolCategory } from "@/data/tools";
import { buildBreadcrumbJsonLd } from "@/lib/toolSeo";
import { ToolCatalogBrowser } from "@/components/ToolCatalogBrowser";

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || "https://krobprom.online";

export const dynamic = "force-static";

export const metadata: Metadata = {
  title: `ศูนย์รวมเครื่องมือทั้งหมด ${TOOLS.length} รายการ`,
  description: `ค้นหาและเลือกใช้งานครบทั้ง ${TOOLS.length} เครื่องมือฟรีเพื่อคนไทย แยกตามหมวดหมู่ Flagship วัยเรียน และวัยทำงาน ประมวลผลบนเบราว์เซอร์ 100% ไม่อัปโหลดไฟล์`,
  alternates: {
    canonical: "/tools",
  },
  openGraph: {
    title: `ศูนย์รวมเครื่องมือทั้งหมด ${TOOLS.length} รายการ | KrobProm (ครบพร้อม)`,
    description: `รวม ${TOOLS.length} เครื่องมือออนไลน์ฟรีเพื่อคนไทย ทำงานแบบ Client-side 100% ปลอดภัยและรวดเร็ว`,
    url: `${SITE_URL}/tools`,
  },
};

export default function AllToolsPage() {
  const categoryCounts = Object.fromEntries(
    TOOL_CATEGORIES.map((cat) => [
      cat.id,
      TOOLS.filter((t) => t.category === cat.id).length,
    ])
  ) as Record<ToolCategory, number>;

  const breadcrumbJsonLd = JSON.stringify(
    buildBreadcrumbJsonLd(
      [
        { name: "หน้าหลัก", path: "/" },
        { name: `เครื่องมือทั้งหมด (${TOOLS.length})`, path: "/tools" },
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

      {/* Breadcrumb */}
      <nav
        aria-label="เส้นทางหน้า"
        className="flex flex-wrap items-center justify-between gap-3"
      >
        <div className="flex items-center gap-2 text-xs font-semibold text-slate-600">
          <Link
            href="/"
            prefetch={false}
            className="liquid-glass inline-flex min-h-[40px] items-center gap-1.5 rounded-xl px-3.5 py-2 hover:text-[#0F766E] transition-colors"
          >
            <ArrowLeft className="h-3.5 w-3.5" strokeWidth={1.75} />
            หน้าหลัก
          </Link>
          <span className="text-slate-500">/</span>
          <span className="text-[#0F766E]">เครื่องมือทั้งหมด</span>
        </div>

        <Link
          href="/collections"
          prefetch={false}
          className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border border-[#99F6E4] bg-[#F0FDFA] px-3.5 py-2 text-xs font-semibold text-[#0F766E] hover:bg-[#CCFBF1] transition-colors"
        >
          <Layers className="h-3.5 w-3.5" strokeWidth={1.75} />
          ดูชุดเครื่องมือตามสถานการณ์
        </Link>
      </nav>

      {/* Hero Header */}
      <header className="ambient-hero-bg rounded-3xl border border-[#E2E8F0] p-6 sm:p-8 space-y-4">
        <div className="inline-flex items-center gap-2 rounded-full border border-[#99F6E4] bg-[#F0FDFA] px-3 py-1 text-xs font-semibold text-[#0F766E]">
          <Compass className="h-3.5 w-3.5" strokeWidth={1.75} />
          ศูนย์รวมเครื่องมือ KrobProm ({TOOLS.length} รายการ)
        </div>
        <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-[#1E293B] leading-tight">
          ศูนย์รวมเครื่องมือออนไลน์ฟรีครบทั้ง {TOOLS.length} รายการ
        </h1>
        <p className="max-w-3xl text-sm sm:text-base leading-relaxed text-slate-600">
          ค้นหา กรองตามกลุ่มผู้ใช้ (Flagship, วัยเรียน, วัยทำงาน) หรือเลือกเปิดตามหมวดหมู่ได้ทันที
          ทุกเครื่องมือทำงานฝั่ง Client-side 100% ไม่อัปโหลดไฟล์ส่วนตัวขึ้นเซิร์ฟเวอร์
        </p>

        {/* Quick Category Links */}
        <div className="grid gap-2.5 pt-2 sm:grid-cols-2 lg:grid-cols-5">
          {TOOL_CATEGORIES.map((cat) => (
            <Link
              key={cat.id}
              href={`/categories/${cat.id}`}
              prefetch={false}
              className="rounded-2xl border border-[#E2E8F0] bg-white/90 p-3.5 hover:border-[#99F6E4] hover:bg-[#F0FDFA]/80 transition-colors"
            >
              <p className="text-xs font-bold text-[#0F766E] tabular-nums">
                {cat.shortLabel} ({categoryCounts[cat.id]})
              </p>
              <p className="mt-1 line-clamp-2 text-[11px] leading-relaxed text-slate-600">
                {cat.description}
              </p>
            </Link>
          ))}
        </div>
      </header>

      <ToolCatalogBrowser
        initialTools={TOOLS.slice(0, 24)}
        totalCount={TOOLS.length}
        categoryCounts={categoryCounts}
      />
    </div>
  );
}
