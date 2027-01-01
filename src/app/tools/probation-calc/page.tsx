import { createToolMetadata } from "@/lib/toolMetadata";
import { ProbationCalcClient } from "./ProbationCalcClient";

export const metadata = createToolMetadata("probation-calc", {
  title: "คำนวณวันผ่านโปร (119 / 120 วัน) & วันแจ้งลาออก",
  description:
    "คำนวณวันครบกำหนดทดลองงาน 90 / 119 / 120 วัน วันครบรอบ 1 ปี และวันแจ้งลาออกล่วงหน้า 30 วันเป็นวันที่ พ.ศ. ชัดเจน",
});

export default function ProbationCalcPage() {
  return <ProbationCalcClient />;
}
