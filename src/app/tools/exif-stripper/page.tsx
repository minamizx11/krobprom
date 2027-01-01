import { createToolMetadata } from "@/lib/toolMetadata";
import { ExifStripperClient } from "./ExifStripperClient";

export const metadata = createToolMetadata("exif-stripper", {
  title: "ตรวจ & ลบพิกัด GPS (EXIF) ออกจากรูปภาพ — Client-side 100%",
  description:
    "ตรวจสอบข้อมูล EXIF และพิกัด GPS ที่แฝงในภาพถ่ายจากมือถือ แล้วล้าง Metadata ออก 100% ก่อนแชร์ลงโซเชียลหรือส่งให้คนแปลกหน้า ประมวลผลในเครื่อง 100%",
});

export default function ExifStripperPage() {
  return <ExifStripperClient />;
}
