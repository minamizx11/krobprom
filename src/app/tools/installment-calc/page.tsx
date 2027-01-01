import { createToolMetadata } from "@/lib/toolMetadata";
import { InstallmentClient } from "./InstallmentClient";

export const metadata = createToolMetadata("installment-calc", {
  title: "เทียบผ่อน 0% vs ผ่อนมีดอกเบี้ยรายเดือน",
  description:
    "คำนวณค่างวดและส่วนต่างดอกเบี้ยระหว่างโปรผ่อน 0% กับผ่อนมีดอกเบี้ยรายเดือน (Flat Rate) สำหรับงวด 3–24 เดือน",
});

export default function InstallmentPage() {
  return <InstallmentClient />;
}
