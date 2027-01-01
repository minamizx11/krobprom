import { createToolMetadata } from "@/lib/toolMetadata";
import { PdfMergeSplitClient } from "./PdfMergeSplitClient";

export const metadata = createToolMetadata("pdf-merge-split", {
  title: "รวม & แยกหน้า PDF — รวมสูงสุด 20 ไฟล์หรือตัดเฉพาะช่วงหน้าในเครื่อง 100%",
  description:
    "รวมไฟล์ PDF หลายฉบับเป็นไฟล์เดียว จัดเรียงลำดับได้ หรือแยกเฉพาะช่วงหน้าที่ต้องการ เช่น 1-3, 5, 7-8 ประมวลผลด้วย pdf-lib ในเบราว์เซอร์ 100%",
});

export default function PdfMergeSplitPage() {
  return <PdfMergeSplitClient />;
}
