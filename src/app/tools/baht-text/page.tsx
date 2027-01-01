import { createToolMetadata } from "@/lib/toolMetadata";
import { BahtTextClient } from "./BahtTextClient";

export const metadata = createToolMetadata("baht-text", {
  title: "แปลงตัวเลขเป็นคำอ่านบาทถ้วน (BAHTTEXT มาตรฐานราชบัณฑิตฯ)",
  description:
    "แปลงจำนวนเงินเป็นตัวหนังสือภาษาไทยอย่างถูกต้องตามมาตรฐานราชบัณฑิตยสภา รองรับสตางค์และหลักพันล้าน สำหรับเขียนเช็ค ใบเสร็จ และใบกำกับภาษี",
});

export default function BahtTextPage() {
  return <BahtTextClient />;
}
