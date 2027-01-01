import { createToolMetadata } from "@/lib/toolMetadata";
import { MeetingMinutesClient } from "./MeetingMinutesClient";

export const metadata = createToolMetadata("meeting-minutes", {
  title: "สร้างบันทึกการประชุม & Action Items (MOM + พิมพ์ A4/PDF)",
  description:
    "จดหัวข้อประชุม ผู้เข้าร่วม วาระ มติ และตาราง Action Items พร้อมปุ่มคัดลอกสรุปส่ง LINE/Email และพิมพ์เอกสาร A4/PDF",
});

export default function MeetingMinutesPage() {
  return <MeetingMinutesClient />;
}
