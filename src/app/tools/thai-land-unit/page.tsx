import { createToolMetadata } from "@/lib/toolMetadata";
import { ThaiLandUnitClient } from "./ThaiLandUnitClient";

export const metadata = createToolMetadata("thai-land-unit", {
  title: "แปลงหน่วยที่ดินไทย (ไร่–งาน–ตร.วา ⇄ ตร.ม.) & ประเมินค่าโอน 2%",
  description:
    "แปลงหน่วยที่ดินไทย ไร่ งาน ตารางวา เป็น ตารางเมตร เอเคอร์ เฮกตาร์ และแปลงกลับ พร้อมคำนวณมูลค่าที่ดินและประมาณการค่าธรรมเนียมโอน 2%",
});

export default function ThaiLandUnitPage() {
  return <ThaiLandUnitClient />;
}
