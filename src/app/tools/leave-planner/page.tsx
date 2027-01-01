import type { Metadata } from "next";
import { LeavePlannerClient } from "./LeavePlannerClient";

export const metadata: Metadata = {
  title: "Smart Thai Leave Planner — วางแผนลาพักร้อนเชื่อมวันหยุดยาว (.ics)",
  description:
    "วางแผนวันลาพักร้อนให้ได้วันหยุดยาวคุ้มค่าที่สุดตามโควต้าของคุณ พร้อมส่งออกไฟล์ปฏิทิน .ics ไปเพิ่มใน Google Calendar และ Apple Calendar ได้ทันที",
};

export default function LeavePlannerPage() {
  return <LeavePlannerClient />;
}
