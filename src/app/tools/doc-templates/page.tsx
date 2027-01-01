import { createToolMetadata } from "@/lib/toolMetadata";
import { DocTemplatesClient } from "./DocTemplatesClient";

export const metadata = createToolMetadata("doc-templates", {
  title: "สร้างใบมอบอำนาจ / ใบลา / หนังสือลาออกสำเร็จรูป (พิมพ์ A4)",
  description:
    "แบบฟอร์มเอกสารภาษาไทยพร้อมใช้งาน 3 เทมเพลต ใบมอบอำนาจทั่วไป ใบลาป่วย/ลากิจ และหนังสือขอลาออก กรอกฟอร์มแล้วพิมพ์ A4 หรือบันทึก PDF ได้ทันที",
});

export default function DocTemplatesPage() {
  return <DocTemplatesClient />;
}
