import { createToolMetadata } from "@/lib/toolMetadata";
import { InvoiceMakerClient } from "./InvoiceMakerClient";

export const metadata = createToolMetadata("invoice-maker", {
  title: "สร้างใบเสนอราคา / ใบแจ้งหนี้ / ใบเสร็จรับเงิน PDF (แนบ QR พร้อมเพย์)",
  description:
    "ออกเอกสารการค้าภาษาไทย ใบเสนอราคา ใบแจ้งหนี้ ใบเสร็จรับเงิน คำนวณ VAT 7% หัก ณ ที่จ่าย 3% แปลงบาทถ้วนอัตโนมัติ แนบ QR พร้อมเพย์ พิมพ์ A4/PDF ในเครื่อง 100%",
});

export default function InvoiceMakerPage() {
  return <InvoiceMakerClient />;
}
