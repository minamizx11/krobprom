import type { Metadata } from "next";
import { TOOLS } from "@/data/tools";
import { buildHomeJsonLd } from "@/lib/toolSeo";
import { HomeClient } from "./HomeClient";

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || "https://krobprom.pages.dev";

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

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLd }}
      />
      <HomeClient />
    </>
  );
}
