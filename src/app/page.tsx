import type { Metadata } from "next";
import { TOOLS, TOOL_CATEGORIES, type ToolCategory, type ToolItem } from "@/data/tools";
import { buildHomeJsonLd } from "@/lib/toolSeo";
import { HomeClient } from "./HomeClient";

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || "https://krobprom.pages.dev";

const HERO_SHORTCUT_SLUGS = [
  "watermark",
  "id-photo",
  "thai-tax",
  "pdf-merge-split",
];

const FEATURED_SLUGS = [
  "watermark",
  "thai-tax",
  "home-loan-affordability",
  "electric-tou",
  "group-trip-splitter",
  "fire-retirement-calc",
];

export const metadata: Metadata = {
  title:
    "KrobProm (ครบพร้อม) — ชุดเครื่องมือเอกสาร ราชการ และสิทธิคนไทยแบบ Client-side 100%",
  description: `รวม ${TOOLS.length} เครื่องมือออนไลน์ฟรีเพื่อคนไทย ขีดคร่อมสำเนาบัตรประชาชน จัดรูปติดบัตร 4x6 จัดการ PDF และรูปภาพ คำนวณภาษี เงินเดือน ค่าไฟ TOU ประกันสังคม และงานวิจัย ประมวลผลในเบราว์เซอร์ 100% ไม่อัปโหลดไฟล์`,
  keywords: [
    "KrobProm",
    "ครบพร้อม",
    "เครื่องมือออนไลน์ฟรี",
    "ขีดคร่อมสำเนาบัตรประชาชน",
    "จัดรูปติดบัตร 4x6",
    "จัดการ PDF ออนไลน์",
    "คำนวณภาษี เงินเดือน",
    "คำนวณค่าไฟ TOU",
    "คำนวณกลุ่มตัวอย่าง Yamane",
    "Client-side ไม่อัปโหลดไฟล์",
  ],
  alternates: {
    canonical: "/",
  },
};

export default function HomePage() {
  const jsonLd = JSON.stringify(buildHomeJsonLd(SITE_URL)).replace(
    /</g,
    "\\u003c"
  );

  const bySlug = new Map(TOOLS.map((t) => [t.slug, t]));
  const heroShortcuts = HERO_SHORTCUT_SLUGS.map((s) => bySlug.get(s)).filter(
    (t): t is ToolItem => Boolean(t)
  );
  const featuredTools = FEATURED_SLUGS.map((s) => bySlug.get(s)).filter(
    (t): t is ToolItem => Boolean(t)
  );
  const initialTools = TOOLS.slice(0, 24);
  const categoryCounts = Object.fromEntries(
    TOOL_CATEGORIES.map((cat) => [
      cat.id,
      TOOLS.filter((t) => t.category === cat.id).length,
    ])
  ) as Record<ToolCategory, number>;

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLd }}
      />
      <HomeClient
        initialTools={initialTools}
        heroShortcuts={heroShortcuts}
        featuredTools={featuredTools}
        categoryCounts={categoryCounts}
        totalCount={TOOLS.length}
      />
    </>
  );
}
