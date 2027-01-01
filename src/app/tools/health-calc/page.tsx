import { createToolMetadata } from "@/lib/toolMetadata";
import { HealthCalcClient } from "./HealthCalcClient";

export const metadata = createToolMetadata("health-calc", {
  title: "คำนวณ BMI (เกณฑ์เอเชีย), BMR, TDEE & น้ำดื่มต่อวัน",
  description:
    "คำนวณดัชนีมวลกาย BMI เกณฑ์เอเชีย-แปซิฟิก, พลังงาน BMR (Mifflin-St Jeor), TDEE ตามระดับกิจกรรม และปริมาณน้ำดื่มแนะนำต่อวัน",
});

export default function HealthCalcPage() {
  return <HealthCalcClient />;
}
