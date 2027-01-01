import { createToolMetadata } from "@/lib/toolMetadata";
import { PromptPaySplitClient } from "./PromptPaySplitClient";

export const metadata = createToolMetadata("promptpay-split", {
  title: "หารบิล & สร้าง QR พร้อมเพย์ (EMVCo มาตรฐาน ธปท.)",
  description:
    "คำนวณหารค่าอาหารทั้งแบบหารเท่ากันและหารตามรายการ รวม Service Charge และ VAT 7% พร้อมสร้าง QR พร้อมเพย์ คัดลอกสรุปส่ง LINE และดาวน์โหลดการ์ดสรุป PNG ในเครื่อง 100%",
});

export default function PromptPaySplitPage() {
  return <PromptPaySplitClient />;
}
