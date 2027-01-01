import { createToolMetadata } from "@/lib/toolMetadata";
import { SsoPensionClient } from "./SsoPensionClient";

export const metadata = createToolMetadata("sso-pension", {
  title: "คำนวณบำเหน็จ/บำนาญชราภาพ ประกันสังคม (ม.33)",
  description:
    "คำนวณเงินบำเหน็จก้อนเดียวหรือเงินบำนาญชราภาพรายเดือน ประกันสังคม ม.33 จากจำนวนเดือนที่ส่งสมทบและฐานเงินเดือนเฉลี่ย 60 เดือนสุดท้าย",
});

export default function SsoPensionPage() {
  return <SsoPensionClient />;
}
