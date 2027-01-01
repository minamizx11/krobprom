import { createToolMetadata } from "@/lib/toolMetadata";
import { RightsClient } from "./RightsClient";

export const metadata = createToolMetadata("rights", {
  title: "เช็กสิทธิรัฐ & ประกันสังคม (ม.33 / ม.39 / ม.40 / บัตรทอง)",
  description:
    "สรุปสิทธิพื้นฐานที่คนไทยควรเช็กตามสถานะประกันสังคมและบัตรทอง ทั้งสิทธิทำฟัน ตรวจสุขภาพ ว่างงาน และลดหย่อนภาษี พร้อมช่องทางตรวจสอบผ่านแอปทางรัฐ SSO และ สปสช.",
});

export default function RightsPage() {
  return <RightsClient />;
}
