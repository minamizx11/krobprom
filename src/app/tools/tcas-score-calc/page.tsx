import { createToolMetadata } from "@/lib/toolMetadata";
import { TcasScoreCalcClient } from "./TcasScoreCalcClient";

export const metadata = createToolMetadata("tcas-score-calc", {
  title: "คำนวณคะแนนสอบ TCAS (TGAT / TPAT / A-Level)",
  description:
    "คำนวณคะแนนรวม TCAS เต็ม 100 จากคะแนนดิบและค่าน้ำหนัก % ของแต่ละวิชา พร้อมพรีเซ็ตยอดฮิตและตรวจสอบค่าน้ำหนักรวม 100%",
});

export default function TcasScoreCalcPage() {
  return <TcasScoreCalcClient />;
}
