import type { Metadata } from "next";
import { WatermarkClient } from "./WatermarkClient";

export const metadata: Metadata = {
  title: "พร้อมยื่น (ขีดคร่อมสำเนาบัตรประชาชน) — Client-side 100%",
  description:
    "เครื่องมือขีดคร่อมและใส่ลายน้ำรับรองสำเนาบัตรประชาชนในเบราว์เซอร์ 100% ไม่อัปโหลดไฟล์ มีบัตรตัวอย่างทดสอบ โหมดขาว-ดำ และดาวน์โหลด PNG ทันที",
};

export default function WatermarkPage() {
  return <WatermarkClient />;
}
