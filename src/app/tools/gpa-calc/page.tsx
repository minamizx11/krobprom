import { createToolMetadata } from "@/lib/toolMetadata";
import { GpaCalcClient } from "./GpaCalcClient";

export const metadata = createToolMetadata("gpa-calc", {
  title: "คำนวณเกรด GPA / GPAX & จำลองเกรดเป้าหมายเทอมหน้า",
  description:
    "คำนวณเกรดเฉลี่ยประจำเทอม (GPA) เกรดสะสม (GPAX) มาตรฐานไทย 8 ระดับ (A–F) พร้อมแท็บคำนวณเกรดที่ต้องทำได้ในเทอมหน้าเพื่อแตะเป้าหมาย",
});

export default function GpaCalcPage() {
  return <GpaCalcClient />;
}
