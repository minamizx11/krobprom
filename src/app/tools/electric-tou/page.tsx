import type { Metadata } from "next";
import { ElectricTouClient } from "./ElectricTouClient";

export const metadata: Metadata = {
  title: "คำนวณค่าไฟบ้าน & เปรียบเทียบมิเตอร์ TOU (รวม Ft และ VAT 7%)",
  description:
    "คำนวณและเปรียบเทียบค่าไฟฟ้าอัตราปกติกับมิเตอร์ TOU ปรับจำนวนหน่วย สัดส่วน Off-Peak และค่า Ft เองได้ พร้อมกราฟแท่งเปรียบเทียบและคำแนะนำความคุ้มค่า",
};

export default function ElectricTouPage() {
  return <ElectricTouClient />;
}
