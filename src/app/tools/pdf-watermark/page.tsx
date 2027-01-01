import { createToolMetadata } from "@/lib/toolMetadata";
import { PdfWatermarkClient } from "./PdfWatermarkClient";

export const metadata = createToolMetadata("pdf-watermark", {
  title: "คาดลายน้ำ PDF ทั้งไฟล์ (รองรับภาษาไทย 100%) — Client-side",
  description:
    "คาดข้อความลายน้ำภาษาไทยหรืออังกฤษลงทุกหน้าของไฟล์ PDF ปรับขนาด สี ความโปร่งใส และมุมเอียงได้ ประมวลผลในเบราว์เซอร์ 100%",
});

export default function PdfWatermarkPage() {
  return <PdfWatermarkClient />;
}
