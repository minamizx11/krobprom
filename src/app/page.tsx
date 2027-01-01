import type { Metadata } from "next";
import { HomeClient } from "./HomeClient";

export const metadata: Metadata = {
  title: "KrobProm (ครบพร้อม) — ชุดเครื่องมือเอกสาร ราชการ และสิทธิคนไทยแบบ Client-side 100%",
  description:
    "รวม 10 เครื่องมือจัดการเอกสาร ราชการ สิทธิ และวางแผนชีวิตสำหรับคนไทย ใช้งานฟรีในเบราว์เซอร์ 100% ไม่อัปโหลดไฟล์",
};

export default function HomePage() {
  return <HomeClient />;
}
