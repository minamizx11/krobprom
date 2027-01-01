import { createToolMetadata } from "@/lib/toolMetadata";
import { WaterBillCalcClient } from "./WaterBillCalcClient";

export const metadata = createToolMetadata("water-bill-calc", {
  title: "คำนวณค่าน้ำประปา (กปน. / กปภ.) อัตราก้าวหน้า + VAT 7%",
  description:
    "ประมาณการค่าน้ำประปาที่อยู่อาศัยแบบอัตราก้าวหน้าขั้นบันได การประปานครหลวง (กปน.) และส่วนภูมิภาค (กปภ.) รวมค่าบริการและ VAT 7%",
});

export default function WaterBillCalcPage() {
  return <WaterBillCalcClient />;
}
