import { createToolMetadata } from "@/lib/toolMetadata";
import { ThaiTextToolsClient } from "./ThaiTextToolsClient";

export const metadata = createToolMetadata("thai-text-tools", {
  title: "นับคำไทย & แปลงเลขไทย–อารบิก (Intl.Segmenter) — Client-side 100%",
  description:
    "นับจำนวนคำภาษาไทย อักขระ บรรทัด และเวลาอ่าน พร้อมแปลงเลขไทย–เลขอารบิก ลบช่องว่างซ้ำ และสลับตัวพิมพ์ใหญ่-เล็กในคลิกเดียว",
});

export default function ThaiTextToolsPage() {
  return <ThaiTextToolsClient />;
}
