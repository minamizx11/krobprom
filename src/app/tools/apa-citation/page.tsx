import { createToolMetadata } from "@/lib/toolMetadata";
import { ApaCitationClient } from "./ApaCitationClient";

export const metadata = createToolMetadata("apa-citation", {
  title: "สร้างบรรณานุกรม APA 7th อัตโนมัติ (รองรับไทย-อังกฤษ)",
  description:
    "สร้างรายการบรรณานุกรมตามมาตรฐาน APA 7th Edition สำหรับหนังสือ เว็บไซต์ และบทความวารสาร พร้อมสะสมรายการและคัดลอกทั้งหมดได้",
});

export default function ApaCitationPage() {
  return <ApaCitationClient />;
}
