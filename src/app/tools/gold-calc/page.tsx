import { createToolMetadata } from "@/lib/toolMetadata";
import { GoldCalcClient } from "./GoldCalcClient";

export const metadata = createToolMetadata("gold-calc", {
  title: "คำนวณราคาทองคำไทย & ค่ากำเหน็จ (จุดคุ้มทุนขายคืน)",
  description:
    "คำนวณราคาซื้อทองคำแท่งและทองรูปพรรณ แปลงหน่วยบาท/สลึง/กรัม (15.244 / 15.16 กรัม) รวมค่ากำเหน็จ และจุดคุ้มทุนเมื่อขายคืน",
});

export default function GoldCalcPage() {
  return <GoldCalcClient />;
}
