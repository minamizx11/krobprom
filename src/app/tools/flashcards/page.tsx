import { createToolMetadata } from "@/lib/toolMetadata";
import { FlashcardsClient } from "./FlashcardsClient";

export const metadata = createToolMetadata("flashcards", {
  title: "การ์ดคำศัพท์ช่วยจำ (Flashcards + นำเข้า/ส่งออก CSV)",
  description:
    "สร้างชุดการ์ดคำศัพท์คำถาม-คำตอบ พลิกดูเฉลย สุ่มลำดับ ติ๊กจำได้แล้ว บันทึกอัตโนมัติในเครื่อง พร้อมนำเข้า/ส่งออก CSV",
});

export default function FlashcardsPage() {
  return <FlashcardsClient />;
}
