import type { Metadata } from "next";
import { ScamCheckClient } from "./ScamCheckClient";

export const metadata: Metadata = {
  title: "ศูนย์รวมเช็กความน่าเชื่อถือก่อนโอนเงิน — ตรวจเลข 13 หลัก & สแกน SMS",
  description:
    "ตรวจสอบสูตร Checksum เลข 13 หลักแบบ Offline สแกนคำต้องสงสัยใน SMS/แชตมิจฉาชีพ พร้อมลิงก์ตรงตรวจสอบบริษัท DBD DataWarehouse และเลข อย.",
};

export default function ScamCheckPage() {
  return <ScamCheckClient />;
}
