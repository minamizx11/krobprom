import { createToolMetadata } from "@/lib/toolMetadata";
import { RefinanceClient } from "./RefinanceClient";

export const metadata = createToolMetadata("refinance-calc", {
  title: "คำนวณความคุ้มค่ารีไฟแนนซ์บ้าน (จุดคุ้มทุนกี่เดือน)",
  description:
    "เปรียบเทียบดอกเบี้ยบ้านเดิมกับดอกเบี้ยใหม่หลังรีไฟแนนซ์ หักค่าจดจำนอง 1% ค่าประเมิน และค่าอากร พร้อมคำนวณจุดคุ้มทุนเป็นเดือน",
});

export default function RefinancePage() {
  return <RefinanceClient />;
}
