import { createToolMetadata } from "@/lib/toolMetadata";
import { VatCalcClient } from "./VatCalcClient";

export const metadata = createToolMetadata("vat-calc", {
  title: "คำนวณถอด VAT / บวก VAT 7% (ภาษีมูลค่าเพิ่ม)",
  description:
    "สลับโหมดบวก VAT 7% หรือถอด VAT ออกจากราคารวม แสดงฐานราคาก่อน VAT ภาษีมูลค่าเพิ่ม และยอดสุทธิพร้อมปุ่มคัดลอกสรุป",
});

export default function VatCalcPage() {
  return <VatCalcClient />;
}
