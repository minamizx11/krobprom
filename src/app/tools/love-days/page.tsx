import { createToolMetadata } from "@/lib/toolMetadata";
import { LoveDaysClient } from "./LoveDaysClient";

export const metadata = createToolMetadata("love-days", {
  title: "นับวันคบกัน & การ์ดครบรอบลง Story (PNG)",
  description:
    "คำนวณจำนวนวันที่คบกัน แยกปี เดือน วัน นับถอยหลังวันครบรอบสำคัญ 100/365/1,000 วัน พร้อมดาวน์โหลดการ์ด PNG สวยๆ ลง Story",
});

export default function LoveDaysPage() {
  return <LoveDaysClient />;
}
