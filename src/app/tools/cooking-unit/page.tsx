import { createToolMetadata } from "@/lib/toolMetadata";
import { CookingUnitClient } from "./CookingUnitClient";

export const metadata = createToolMetadata("cooking-unit", {
  title: "แปลงหน่วยตวงทำอาหาร & อบขนม (ถ้วย / ช้อนโต๊ะ / กรัม / °C⇄°F)",
  description:
    "แปลงปริมาตรตวงอาหาร น้ำหนัก อุณหภูมิเตาอบ °C ⇄ °F และปรับคูณสูตรอาหารตามจำนวนเสิร์ฟในเบราว์เซอร์ 100%",
});

export default function CookingUnitPage() {
  return <CookingUnitClient />;
}
