import { createToolMetadata } from "@/lib/toolMetadata";
import { AttendanceQuotaClient } from "./AttendanceQuotaClient";

export const metadata = createToolMetadata("attendance-quota", {
  title: "คำนวณโควต้าขาดเรียน 80% — เช็กก่อนติด มส.",
  description:
    "คำนวณจำนวนครั้งที่ยังขาดเรียนได้ตามเกณฑ์เวลาเรียนไม่น้อยกว่า 80% พร้อม Progress Bar และแจ้งเตือนก่อนหมดสิทธิ์สอบ (มส.)",
});

export default function AttendanceQuotaPage() {
  return <AttendanceQuotaClient />;
}
