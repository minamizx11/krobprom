import { createToolMetadata } from "@/lib/toolMetadata";
import { PeriodTrackerClient } from "./PeriodTrackerClient";

export const metadata = createToolMetadata("period-tracker", {
  title: "คำนวณรอบเดือน & วันตกไข่โดยประมาณ (ส่วนตัว 100%)",
  description:
    "คาดการณ์วันมีประจำเดือน 3 รอบถัดไปและช่วงวันตกไข่โดยประมาณ คำนวณในเบราว์เซอร์ 100% ไม่เก็บข้อมูลบนเซิร์ฟเวอร์",
});

export default function PeriodTrackerPage() {
  return <PeriodTrackerClient />;
}
