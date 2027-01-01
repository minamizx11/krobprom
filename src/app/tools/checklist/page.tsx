import { createToolMetadata } from "@/lib/toolMetadata";
import { ChecklistClient } from "./ChecklistClient";

export const metadata = createToolMetadata("checklist", {
  title: "Smart Checklist ติดต่อราชการ — เช็กเอกสารก่อนเดินทาง",
  description:
    "เช็กลิสต์เอกสารติดต่อราชการแบบปรับตามเงื่อนไขจริง ทำพาสปอร์ต ต่อใบขับขี่ 5 ปี โอนรถยนต์ แจ้งย้ายทะเบียนบ้าน รองรับมอบอำนาจและผู้เยาว์อายุต่ำกว่า 20 ปี",
});

export default function ChecklistPage() {
  return <ChecklistClient />;
}
