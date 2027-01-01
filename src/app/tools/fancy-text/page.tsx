import { createToolMetadata } from "@/lib/toolMetadata";
import { FancyTextClient } from "./FancyTextClient";

export const metadata = createToolMetadata("fancy-text", {
  title: "ฟอนต์สวย & อักษรพิเศษแต่ง Bio IG / TikTok",
  description:
    "แปลงข้อความภาษาอังกฤษเป็นอักษรพิเศษ Unicode 7 สไตล์ (Bold, Script, Bubble, Vaporwave) พร้อมสัญลักษณ์ตกแต่ง คัดลอกคลิกเดียว",
});

export default function FancyTextPage() {
  return <FancyTextClient />;
}
