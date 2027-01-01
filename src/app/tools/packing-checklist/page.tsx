import { createToolMetadata } from "@/lib/toolMetadata";
import { PackingChecklistClient } from "./PackingChecklistClient";

export const metadata = createToolMetadata("packing-checklist", {
  title: "เช็กลิสต์จัดกระเป๋า & คำนวณพาวเวอร์แบงก์ขึ้นเครื่อง (IATA Wh)",
  description:
    "เช็กลิสต์จัดกระเป๋า 4 สไตล์ทริปบันทึกในเครื่องอัตโนมัติ พร้อมคำนวณความจุพาวเวอร์แบงก์ mAh เป็น Wh ตามกฎการบิน IATA",
});

export default function PackingChecklistPage() {
  return <PackingChecklistClient />;
}
