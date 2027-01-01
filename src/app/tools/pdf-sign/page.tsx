import { createToolMetadata } from "@/lib/toolMetadata";
import { PdfSignClient } from "./PdfSignClient";

export const metadata = createToolMetadata("pdf-sign", {
  title: "เซ็นชื่อลง PDF — วาดลายเซ็นหรือใช้ PNG ประทับลงเอกสารในเครื่อง 100%",
  description:
    "วาดลายเซ็นด้วยเมาส์/นิ้วหรืออัปโหลดรูปลายเซ็น PNG ประทับลงหน้าไฟล์ PDF ปรับตำแหน่งและขนาดได้ตามต้องการ ประมวลผลในเบราว์เซอร์ 100% ไม่อัปโหลดไฟล์",
});

export default function PdfSignPage() {
  return <PdfSignClient />;
}
