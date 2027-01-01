import { createToolMetadata } from "@/lib/toolMetadata";
import { SpinWheelClient } from "./SpinWheelClient";

export const metadata = createToolMetadata("spin-wheel", {
  title: "วงล้อสุ่มเสี่ยงทาย (Spin the Wheel ออนไลน์)",
  description:
    "หมุนวงล้อสุ่มตัวเลือกจริงพร้อมแรงเฉื่อย มีพรีเซ็ตวันนี้กินอะไรดี ใครเลี้ยงชาบู ดูหนังแนวไหน เพิ่ม/ลบตัวเลือกเองได้ในเครื่อง 100%",
});

export default function SpinWheelPage() {
  return <SpinWheelClient />;
}
