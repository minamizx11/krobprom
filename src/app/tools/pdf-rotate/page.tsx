import { createToolMetadata } from "@/lib/toolMetadata";
import { PdfRotateClient } from "./PdfRotateClient";

export const metadata = createToolMetadata("pdf-rotate", {
  title: "หมุน ลบ & จัดเรียงหน้า PDF — พรีวิว Thumbnail ทุกหน้าในเครื่อง 100%",
  description:
    "ดูพรีวิว Thumbnail ทุกหน้าของไฟล์ PDF กดหมุนทีละหน้า 90° ลบหน้า หรือสลับลำดับหน้าแล้วสร้างไฟล์ PDF ใหม่ได้ทันทีในเบราว์เซอร์ 100%",
});

export default function PdfRotatePage() {
  return <PdfRotateClient />;
}
