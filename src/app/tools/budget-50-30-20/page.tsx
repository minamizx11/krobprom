import { createToolMetadata } from "@/lib/toolMetadata";
import { Budget503020Client } from "./Budget503020Client";

export const metadata = createToolMetadata("budget-50-30-20", {
  title: "จัดงบเงินเดือน 50/30/20 (ปรับสัดส่วนเองได้)",
  description:
    "แบ่งรายได้สุทธิรายเดือนเป็นค่าใช้จ่ายจำเป็น (50%) ความสุขส่วนตัว (30%) และออม/ลงทุน (20%) พร้อมปรับสัดส่วนเองและแสดงแถบสัดส่วนชัดเจน",
});

export default function Budget503020Page() {
  return <Budget503020Client />;
}
