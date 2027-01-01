import { createToolMetadata } from "@/lib/toolMetadata";
import { PdfToImagesClient } from "./PdfToImagesClient";

export const metadata = createToolMetadata("pdf-to-images", {
  title: "แปลง PDF เป็นรูปภาพ (PNG / JPG ความคมชัดสูง 1x–2x)",
  description:
    "แปลงเอกสาร PDF ทุกหน้าหรือเฉพาะช่วงหน้าที่เลือกเป็นไฟล์รูปภาพ PNG หรือ JPG ความคมชัด 1x / 1.5x / 2x ประมวลผลในเบราว์เซอร์ 100%",
});

export default function PdfToImagesPage() {
  return <PdfToImagesClient />;
}
