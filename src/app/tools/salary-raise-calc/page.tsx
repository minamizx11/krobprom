import { createToolMetadata } from "@/lib/toolMetadata";
import { SalaryRaiseCalcClient } from "./SalaryRaiseCalcClient";

export const metadata = createToolMetadata("salary-raise-calc", {
  title: "คำนวณปรับฐานเงินเดือน & เทียบข้อเสนองานใหม่ (Job Offer)",
  description:
    "เปรียบเทียบแพ็กเกจรายได้รวมสุทธิต่อปีระหว่างงานเดิมกับงานใหม่ ทั้งเงินเดือน โบนัส สวัสดิการ และค่าเดินทาง ดูส่วนต่างเป็นบาทและ %",
});

export default function SalaryRaiseCalcPage() {
  return <SalaryRaiseCalcClient />;
}
