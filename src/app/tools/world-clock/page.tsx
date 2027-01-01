import { createToolMetadata } from "@/lib/toolMetadata";
import { WorldClockClient } from "./WorldClockClient";

export const metadata = createToolMetadata("world-clock", {
  title: "เทียบเวลาไทยกับต่างประเทศ (KST / JST / GMT / EST / PST)",
  description:
    "ดูนาฬิกาเวลาจริงและแปลงเวลาไทย (UTC+7) เป็นเวลาเกาหลี ญี่ปุ่น อังกฤษ อเมริกา สำหรับเช็กเวลากดบัตรคอนเสิร์ต ปล่อย MV และไลฟ์สด",
});

export default function WorldClockPage() {
  return <WorldClockClient />;
}
