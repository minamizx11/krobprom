import { createToolMetadata } from "@/lib/toolMetadata";
import { PdfPrepClient } from "./PdfPrepClient";

export const metadata = createToolMetadata("pdf-prep", {
  title: "รวมรูปเป็น PDF & ย่อขนาดไฟล์ PDF — Client-side 100%",
  description:
    "รวมภาพเอกสารหลายหน้าเป็นไฟล์ PDF และย่อขนาดไฟล์ PDF ให้เล็กพออัปโหลดเว็บราชการ ประมวลผลในเบราว์เซอร์ 100% ไม่ส่งไฟล์ขึ้นเซิร์ฟเวอร์",
});

export default function PdfPrepPage() {
  return <PdfPrepClient />;
}
