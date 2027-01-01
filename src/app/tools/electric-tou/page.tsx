import { createToolMetadata } from "@/lib/toolMetadata";
import { ElectricTouClient } from "./ElectricTouClient";

export const metadata = createToolMetadata("electric-tou", {
  title: "คำนวณค่าไฟบ้าน & เปรียบเทียบมิเตอร์ TOU (รวม Ft และ VAT 7%)",
  description:
    "คำนวณและเปรียบเทียบค่าไฟฟ้าอัตราก้าวหน้าจริง (กฟน./กฟภ.) กับมิเตอร์ TOU ปรับจำนวนหน่วย สัดส่วน Off-Peak และค่า Ft เองได้ พร้อมกราฟแท่งเปรียบเทียบ",
});

export default function ElectricTouPage() {
  return <ElectricTouClient />;
}
