import { createToolMetadata } from "@/lib/toolMetadata";
import { SeveranceCalcClient } from "./SeveranceCalcClient";

export const metadata = createToolMetadata("severance-calc", {
  title: "คำนวณค่าชดเชยเลิกจ้าง (พ.ร.บ.คุ้มครองแรงงาน ม.118)",
  description:
    "คำนวณค่าชดเชยการเลิกจ้างตามกฎหมายแรงงานไทย 6 ระดับ (30–400 วัน) พร้อมคำนวณค่าสินจ้างแทนการบอกกล่าวล่วงหน้า (ค่าตกใจ)",
});

export default function SeveranceCalcPage() {
  return <SeveranceCalcClient />;
}
