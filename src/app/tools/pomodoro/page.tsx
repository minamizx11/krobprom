import { createToolMetadata } from "@/lib/toolMetadata";
import { PomodoroClient } from "./PomodoroClient";

export const metadata = createToolMetadata("pomodoro", {
  title: "จับเวลา Pomodoro & โฟกัส (Web Audio Offline + Task List)",
  description:
    "นาฬิกาจับเวลาโฟกัส 25/5/15 นาที ปรับเวลาได้เอง พร้อมเสียงแจ้งเตือนผ่าน Web Audio API แบบ Offline 100% และรายการ Task บันทึกในเครื่อง",
});

export default function PomodoroPage() {
  return <PomodoroClient />;
}
