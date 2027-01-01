import { createToolMetadata } from "@/lib/toolMetadata";
import { TypingSpeedClient } from "./TypingSpeedClient";

export const metadata = createToolMetadata("typing-speed", {
  title: "ทดสอบความเร็วพิมพ์ดีด ไทย–อังกฤษ (WPM / CPM)",
  description:
    "ฝึกพิมพ์ดีดและทดสอบความเร็วพิมพ์ภาษาไทยและอังกฤษ (30 / 60 วินาที) ไฮไลต์ตัวอักษรถูก-ผิดแบบ Real-time พร้อมสรุป WPM และความแม่นยำ %",
});

export default function TypingSpeedPage() {
  return <TypingSpeedClient />;
}
