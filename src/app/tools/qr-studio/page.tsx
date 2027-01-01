import { createToolMetadata } from "@/lib/toolMetadata";
import { QrStudioClient } from "./QrStudioClient";

export const metadata = createToolMetadata("qr-studio", {
  title: "สร้าง QR Code อเนกประสงค์ (URL / Wi-Fi / โทร-SMS / ข้อความ — PNG & SVG)",
  description:
    "สร้าง QR Code คุณภาพสูงสำหรับลิงก์ Wi-Fi เบอร์โทร/SMS และข้อความทั่วไป ปรับสีและขนาด 300/512/1024 px ส่งออกได้ทั้ง PNG และ SVG ในเครื่อง 100%",
});

export default function QrStudioPage() {
  return <QrStudioClient />;
}
