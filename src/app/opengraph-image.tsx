import { TOOLS } from "@/data/tools";
import { createOgImageResponse, OG_SIZE } from "@/lib/ogCard";

export const dynamic = "force-static";
export const alt = "KrobProm (ครบพร้อม) — ชุดเครื่องมือเอกสารและชีวิตประจำวันคนไทย";
export const size = OG_SIZE;
export const contentType = "image/png";

export default function OpenGraphImage() {
  return createOgImageResponse({
    title: "KrobProm (ครบพร้อม)",
    subtitle: `${TOOLS.length} เครื่องมือฟรีเพื่อคนไทย — ขีดคร่อมบัตร จัดรูปติดบัตร ย่อ PDF เช็กสิทธิ ตรวจสัญญาหอพัก ค่าไฟ TOU และหารบิลพร้อมเพย์`,
    categoryLabel: `${TOOLS.length} เครื่องมือฟรีเพื่อคนไทย`,
    badgeText: "Client-side 100% • ไม่อัปโหลดไฟล์",
  });
}
