import { createToolMetadata } from "@/lib/toolMetadata";
import { PercentageCalcClient } from "./PercentageCalcClient";

export const metadata = createToolMetadata("percentage-calc", {
  title: "เครื่องคิดเลขเปอร์เซ็นต์ 4 โหมดยอดฮิต",
  description:
    "คำนวณ X% ของ Y, X เป็นกี่ % ของ Y, เปอร์เซ็นต์เพิ่มขึ้น/ลดลง และหาราคาเต็มก่อนลดราคา พร้อมแสดงสูตรชัดเจน",
});

export default function PercentageCalcPage() {
  return <PercentageCalcClient />;
}
