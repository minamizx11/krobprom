import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Bookmark } from "lucide-react";
import { TOOLS, type ToolItem } from "@/data/tools";
import { buildBreadcrumbJsonLd } from "@/lib/toolSeo";
import { SavedClient } from "./SavedClient";

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || "https://krobprom.online";

const RECOMMENDED_SLUGS = [
  "watermark",
  "id-photo",
  "thai-tax",
  "pdf-merge-split",
  "electric-tou",
  "gpa-calc",
];

export const dynamic = "force-static";

export const metadata: Metadata = {
  title: "เครื่องมือที่บันทึกไว้ & ใช้งานล่าสุด",
  description:
    "รวมรายการเครื่องมือที่คุณปักหมุดไว้และประวัติใช้งานล่าสุด 10 รายการ เก็บข้อมูลเฉพาะในเบราว์เซอร์เครื่องของคุณ 100%",
  alternates: {
    canonical: "/saved",
  },
  robots: {
    index: false,
    follow: true,
  },
};

export default function SavedPage() {
  const bySlug = new Map(TOOLS.map((t) => [t.slug, t]));
  const recommendedTools = RECOMMENDED_SLUGS.map((s) => bySlug.get(s)).filter(
    (t): t is ToolItem => Boolean(t)
  );

  const breadcrumbJsonLd = JSON.stringify(
    buildBreadcrumbJsonLd(
      [
        { name: "หน้าหลัก", path: "/" },
        { name: "ที่บันทึกไว้ & ใช้ล่าสุด", path: "/saved" },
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
        <span className="text-[#0F766E]">ที่บันทึกไว้</span>
      </nav>

      <header className="ambient-hero-bg rounded-3xl border border-[#E2E8F0] p-6 sm:p-8 space-y-3">
        <div className="inline-flex items-center gap-2 rounded-full border border-[#99F6E4] bg-[#F0FDFA] px-3 py-1 text-xs font-semibold text-[#0F766E]">
          <Bookmark className="h-3.5 w-3.5" strokeWidth={1.75} />
          บันทึกในเครื่อง 100% (Local Storage)
        </div>
        <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-[#1E293B]">
          ที่บันทึกไว้ &amp; ใช้งานล่าสุด
        </h1>
        <p className="max-w-2xl text-sm sm:text-base text-slate-600 leading-relaxed">
          เข้าถึงเครื่องมือที่คุณปักหมุดไว้และประวัติ 10 รายการล่าสุดได้อย่างรวดเร็ว
          โดยไม่มีการซิงก์หรือส่งข้อมูลขึ้นเซิร์ฟเวอร์
        </p>
      </header>

      <SavedClient recommendedTools={recommendedTools} />
    </div>
  );
}
