import { createToolMetadata } from "@/lib/toolMetadata";
import { ListDedupeClient } from "./ListDedupeClient";

export const metadata = createToolMetadata("list-dedupe", {
  title: "ตัดรายการซ้ำ & เรียงลำดับบรรทัด (Dedupe & Sort)",
  description:
    "ตัดบรรทัดซ้ำและบรรทัดว่างออกจากรายชื่อหรือรายการยาวๆ เรียงลำดับ ก–ฮ / A–Z พร้อมคัดลอกและดาวน์โหลดไฟล์ .txt",
});

export default function ListDedupePage() {
  return <ListDedupeClient />;
}
