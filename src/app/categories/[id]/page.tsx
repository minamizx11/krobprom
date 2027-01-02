import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ChevronDown, FolderOpen, List } from "lucide-react";
import { TOOLS, TOOL_CATEGORIES, type ToolCategory } from "@/data/tools";
import { buildBreadcrumbJsonLd } from "@/lib/toolSeo";
import { ToolCatalogBrowser } from "@/components/ToolCatalogBrowser";

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || "https://krobprom.online";

export const dynamic = "force-static";
export const dynamicParams = false;

export function generateStaticParams() {
  return TOOL_CATEGORIES.map((cat) => ({ id: cat.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const cat = TOOL_CATEGORIES.find((c) => c.id === id);
  if (!cat) {
    return { title: "ไม่พบหมวดหมู่เครื่องมือ" };
  }
  const count = TOOLS.filter((t) => t.category === cat.id).length;
  return {
    title: `${cat.label} (${count} เครื่องมือฟรี)`,
    description: `${cat.description} รวม ${count} เครื่องมือฟรีในหมวด${cat.label} ประมวลผลบนเบราว์เซอร์ 100% ไม่อัปโหลดไฟล์`,
    alternates: {
      canonical: `/categories/${cat.id}`,
    },
    openGraph: {
      title: `${cat.label} (${count} เครื่องมือฟรี) | KrobProm (ครบพร้อม)`,
      description: `${cat.description} รวม ${count} เครื่องมือออนไลน์ฟรี ทำงานแบบ Client-side 100%`,
      url: `${SITE_URL}/categories/${cat.id}`,
    },
  };
}

export default async function CategoryPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const cat = TOOL_CATEGORIES.find((c) => c.id === id);
  if (!cat) {
    notFound();
  }

  const categoryTools = TOOLS.filter((t) => t.category === cat.id);
  const categoryCounts = Object.fromEntries(
    TOOL_CATEGORIES.map((c) => [
      c.id,
      TOOLS.filter((t) => t.category === c.id).length,
    ])
  ) as Record<ToolCategory, number>;

  const breadcrumbJsonLd = JSON.stringify(
    buildBreadcrumbJsonLd(
      [
        { name: "หน้าหลัก", path: "/" },
        { name: "เครื่องมือทั้งหมด", path: "/tools" },
        { name: cat.label, path: `/categories/${cat.id}` },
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
        <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-slate-600">
          <Link
            href="/"
            prefetch={false}
            className="liquid-glass inline-flex min-h-[40px] items-center gap-1.5 rounded-xl px-3.5 py-2 hover:text-[#0F766E] transition-colors"
          >
            <ArrowLeft className="h-3.5 w-3.5" strokeWidth={1.75} />
            หน้าหลัก
          </Link>
          <span className="text-slate-500">/</span>
          <Link
            href="/tools"
            prefetch={false}
            className="hover:text-[#0F766E] transition-colors"
          >
            เครื่องมือทั้งหมด
          </Link>
          <span className="text-slate-500">/</span>
          <span className="text-[#0F766E]">{cat.label}</span>
        </div>
      </nav>

      {/* Category Header */}
      <header className="ambient-hero-bg rounded-3xl border border-[#E2E8F0] p-6 sm:p-8 space-y-4">
        <div className="inline-flex items-center gap-2 rounded-full border border-[#99F6E4] bg-[#F0FDFA] px-3 py-1 text-xs font-semibold text-[#0F766E] tabular-nums">
          <FolderOpen className="h-3.5 w-3.5" strokeWidth={1.75} />
          หมวดหมู่เครื่องมือ • {categoryTools.length} รายการ
        </div>
        <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-[#1E293B] leading-tight">
          {cat.label}
        </h1>
        <p className="max-w-3xl text-sm sm:text-base leading-relaxed text-slate-600">
          {cat.description} — คัดสรรเครื่องมือพร้อมใช้งานทันทีในเบราว์เซอร์แบบ
          Client-side 100% ฟรีและปลอดภัย
        </p>

        {/* Switch to other categories */}
        <div className="flex flex-wrap gap-2 pt-1">
          {TOOL_CATEGORIES.map((other) => {
            const isCurrent = other.id === cat.id;
            return (
              <Link
                key={other.id}
                href={`/categories/${other.id}`}
                prefetch={false}
                className={`inline-flex min-h-[38px] items-center rounded-xl border px-3.5 py-1.5 text-xs font-semibold transition-colors tabular-nums ${
                  isCurrent
                    ? "border-[#0F766E] bg-[#0F766E] text-white"
                    : "border-[#E2E8F0] bg-white/90 text-slate-700 hover:border-[#99F6E4] hover:text-[#0F766E]"
                }`}
              >
                {other.shortLabel} ({categoryCounts[other.id]})
              </Link>
            );
          })}
        </div>
      </header>

      <ToolCatalogBrowser
        initialTools={categoryTools.slice(0, 24)}
        totalCount={categoryTools.length}
        lockedCategory={cat.id}
        categoryCounts={categoryCounts}
      />

      {/* Complete Static HTML Tool Directory for SEO Internal Linking */}
      <section
        aria-labelledby="category-directory-heading"
        className="liquid-glass-card rounded-3xl border border-[#E2E8F0] dark:border-slate-800 p-5 sm:p-6"
      >
        <details className="group">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-3 rounded-2xl py-1 text-left [&::-webkit-details-marker]:hidden">
            <div className="flex items-start gap-3">
              <span className="mt-0.5 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[#99F6E4] bg-[#F0FDFA] text-[#0F766E] dark:border-[#115E59] dark:bg-[#042F2E] dark:text-[#14B8A6]">
                <List className="h-4 w-4" strokeWidth={1.75} />
              </span>
              <div>
                <h2
                  id="category-directory-heading"
                  className="text-base sm:text-lg font-bold text-[#1E293B] dark:text-slate-100"
                >
                  สารบัญเครื่องมือทั้งหมดในหมวด{cat.label} ({categoryTools.length} รายการ)
                </h2>
                <p className="mt-0.5 text-xs sm:text-sm text-slate-600 dark:text-slate-400">
                  คลิกเพื่อเปิดดูรายชื่อและลิงก์ตรงไปยังเครื่องมือทุกตัวในหมวดนี้ทั้งหมด
                </p>
              </div>
            </div>
            <ChevronDown
              className="h-5 w-5 shrink-0 text-slate-500 transition-transform duration-200 group-open:rotate-180 dark:text-slate-400"
              strokeWidth={1.75}
              aria-hidden="true"
            />
          </summary>

          <ul className="mt-5 grid gap-2 border-t border-[#E2E8F0] pt-5 dark:border-slate-800 sm:grid-cols-2 lg:grid-cols-3">
            {categoryTools.map((tool, index) => (
              <li key={tool.id}>
                <Link
                  href={tool.href}
                  prefetch={false}
                  className="flex min-h-[42px] items-center justify-between gap-2 rounded-xl border border-[#E2E8F0] bg-white/90 px-3.5 py-2 text-xs font-semibold text-slate-700 transition-colors hover:border-[#99F6E4] hover:bg-[#F0FDFA]/80 hover:text-[#0F766E] dark:border-slate-800 dark:bg-slate-900/60 dark:text-slate-200 dark:hover:border-[#115E59] dark:hover:bg-[#042F2E]/60 dark:hover:text-[#14B8A6]"
                >
                  <span className="truncate">{tool.name}</span>
                  <span className="shrink-0 text-[11px] font-medium text-slate-500 tabular-nums dark:text-slate-400">
                    #{index + 1}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </details>
      </section>
    </div>
  );
}
