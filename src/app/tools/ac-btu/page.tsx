import { createToolMetadata } from "@/lib/toolMetadata";
import { AcBtuClient } from "./AcBtuClient";

export const metadata = createToolMetadata("ac-btu", {
  title: "คำนวณขนาดแอร์ (BTU) ให้พอดีห้อง & ประหยัดไฟ",
  description:
    "คำนวณขนาดแอร์ (BTU) ที่เหมาะสมตามความกว้าง ยาว ความสูงฝ้า ทิศรับแดด และจำนวนคนในห้อง พร้อมแนะนำขนาด BTU มาตรฐานไทย",
});

export default function AcBtuPage() {
  return <AcBtuClient />;
}
