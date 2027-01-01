import { createToolMetadata } from "@/lib/toolMetadata";
import { HomeLoanClient } from "./HomeLoanClient";

export const metadata = createToolMetadata("home-loan", {
  title: "คำนวณผ่อนบ้าน & โปะบ้านลดดอก (ลดต้นลดดอก 2 ช่วงอัตราดอกเบี้ย)",
  description:
    "จำลองค่างวดสินเชื่อบ้าน ดอกเบี้ย 3 ปีแรกและปีที่ 4+ พร้อมคำนวณยอดโปะเพิ่มรายเดือนเพื่อดูดอกเบี้ยที่ประหยัดได้และระยะเวลาที่ผ่อนหมดเร็วขึ้น",
});

export default function HomeLoanPage() {
  return <HomeLoanClient />;
}
