import { createToolMetadata } from "@/lib/toolMetadata";
import { RandomPickerClient } from "./RandomPickerClient";

export const metadata = createToolMetadata("random-picker", {
  title: "สุ่มจับฉลาก & แบ่งกลุ่ม (Web Crypto API) — สุ่มเมนูข้าวเที่ยง",
  description:
    "สุ่มผู้โชคดีไม่ซ้ำ สุ่มเมนูข้าวเที่ยง และแบ่งกลุ่มแบบสมดุลด้วย Web Crypto API พร้อมปุ่มคัดลอกผลลัพธ์ส่งเข้าแชต",
});

export default function RandomPickerPage() {
  return <RandomPickerClient />;
}
