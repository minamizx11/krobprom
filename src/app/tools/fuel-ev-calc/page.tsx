import { createToolMetadata } from "@/lib/toolMetadata";
import { FuelEvCalcClient } from "./FuelEvCalcClient";

export const metadata = createToolMetadata("fuel-ev-calc", {
  title: "เทียบค่าน้ำมัน vs ชาร์จรถ EV & หารค่าน้ำมันตามจำนวนคน",
  description:
    "เปรียบเทียบต้นทุนการเดินทางรถน้ำมันกับรถไฟฟ้า EV รองรับพรีเซ็ตค่าไฟ TOU บ้านปกติ และตู้ DC พร้อมหารค่าเดินทางตามจำนวนคน",
});

export default function FuelEvCalcPage() {
  return <FuelEvCalcClient />;
}
