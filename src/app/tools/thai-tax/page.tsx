import { createToolMetadata } from "@/lib/toolMetadata";
import { ThaiTaxClient } from "./ThaiTaxClient";

export const metadata = createToolMetadata("thai-tax", {
  title: "คำนวณภาษี ภ.ง.ด.90/91 — ขั้นบันได 0%–35% & เทียบยอดจ่ายเพิ่ม/ได้คืน",
  description:
    "คำนวณภาษีเงินได้บุคคลธรรมดาไทย หักค่าใช้จ่าย 40(1) อัตโนมัติ ลดหย่อนประกันสังคม ประกันชีวิต/สุขภาพ กองทุน ดอกเบี้ยบ้าน พร้อมตารางขั้นบันไดภาษี 0%–35%",
});

export default function ThaiTaxPage() {
  return <ThaiTaxClient />;
}
