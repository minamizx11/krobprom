import { createToolMetadata } from "@/lib/toolMetadata";
import { LikertStatsCalcClient } from "./LikertStatsCalcClient";

export const metadata = createToolMetadata("likert-stats-calc", {
  title: "คำนวณค่าเฉลี่ย S.D. & แปลผลแบบสอบถาม (Likert 5 ระดับ)",
  description:
    "คำนวณค่าเฉลี่ย (Mean), ส่วนเบี่ยงเบนมาตรฐาน (S.D.) และแปลผลระดับความพึงพอใจ Likert 5 ระดับตามมาตรฐานงานวิจัยไทย",
});

export default function LikertStatsCalcPage() {
  return <LikertStatsCalcClient />;
}
