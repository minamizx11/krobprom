import { createToolMetadata } from "@/lib/toolMetadata";
import { CarTaxClient } from "./CarTaxClient";

export const metadata = createToolMetadata("car-tax", {
  title: "คำนวณภาษีรถยนต์ประจำปี & พ.ร.บ. (สูตรกรมการขนส่งทางบก)",
  description:
    "คำนวณภาษีรถเก๋ง รย.1 ตามขนาดซีซีพร้อมส่วนลดอายุรถ 10%–50%, ภาษีรถจักรยานยนต์, ค่า พ.ร.บ. ประมาณการ และแจ้งเตือนตรวจสภาพ ตรอ.",
});

export default function CarTaxPage() {
  return <CarTaxClient />;
}
