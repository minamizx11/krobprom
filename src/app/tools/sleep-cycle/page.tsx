import { createToolMetadata } from "@/lib/toolMetadata";
import { SleepCycleClient } from "./SleepCycleClient";

export const metadata = createToolMetadata("sleep-cycle", {
  title: "คำนวณเวลานอน & เวลาตื่นไม่ให้เพลีย (Sleep Cycle 90 นาที)",
  description:
    "คำนวณรอบการนอน 90 นาที (4–6 รอบ) เพื่อหาเวลาเข้านอนหรือเวลาตื่นที่สดชื่นที่สุด บวกเวลาผล็อยหลับ 15 นาทีอัตโนมัติ",
});

export default function SleepCyclePage() {
  return <SleepCycleClient />;
}
