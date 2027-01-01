import { createToolMetadata } from "@/lib/toolMetadata";
import { PdfPageNumbersClient } from "./PdfPageNumbersClient";

export const metadata = createToolMetadata("pdf-page-numbers", {
  title: "ใส่เลขหน้า PDF อัตโนมัติ (รองรับภาษาไทย 'หน้า 1' & 6 ตำแหน่ง)",
  description:
    "ใส่เลขหน้าเอกสาร PDF เลือกวางได้ 6 ตำแหน่ง รองรับรูปแบบ '1', '1 / 10', 'Page 1' และภาษาไทย 'หน้า 1' ข้ามหน้าปกและตั้งเลขเริ่มต้นได้ในเครื่อง 100%",
});

export default function PdfPageNumbersPage() {
  return <PdfPageNumbersClient />;
}
