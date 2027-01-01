import { createToolMetadata } from "@/lib/toolMetadata";
import { NumberBaseClient } from "./NumberBaseClient";

export const metadata = createToolMetadata("number-base", {
  title: "แปลงเลขฐาน 2 / 8 / 10 / 16 (รองรับ BigInt)",
  description:
    "แปลงเลขฐานสอง (Binary), ฐานแปด (Octal), ฐานสิบ (Decimal) และฐานสิบหก (Hexadecimal) พร้อมกันทั้ง 4 ฐาน รองรับตัวเลขขนาดใหญ่ด้วย BigInt",
});

export default function NumberBasePage() {
  return <NumberBaseClient />;
}
