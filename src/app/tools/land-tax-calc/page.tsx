import { createToolMetadata } from "@/lib/toolMetadata";
import { LandTaxClient } from "./LandTaxClient";

export const metadata = createToolMetadata("land-tax-calc", {
  title: "ประมาณการภาษีที่ดินและสิ่งปลูกสร้างรายปี",
  description:
    "คำนวณภาษีที่ดินและสิ่งปลูกสร้างแบบขั้นบันได (เกษตรกรรม, บ้านหลังหลักยกเว้น 50 ล้าน, บ้านหลังที่ 2, พาณิชย์, ที่ดินรกร้าง)",
});

export default function LandTaxPage() {
  return <LandTaxClient />;
}
