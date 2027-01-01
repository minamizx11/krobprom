import type { Metadata } from "next";
import { DormContractClient } from "./DormContractClient";

export const metadata: Metadata = {
  title: "ตรวจจุดเสี่ยงสัญญาเช่าหอพัก (อ้างอิงประกาศ สคบ.)",
  description:
    "ตรวจสอบจุดเสี่ยงในสัญญาเช่าหอพัก อพาร์ตเมนต์ ค่าน้ำ ค่าไฟ เงินประกัน และเงื่อนไขเอาเปรียบตามประกาศ สคบ. พร้อมช่องทางสายด่วน สคบ. 1166",
};

export default function DormContractPage() {
  return <DormContractClient />;
}
