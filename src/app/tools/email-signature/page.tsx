import { createToolMetadata } from "@/lib/toolMetadata";
import { EmailSignatureClient } from "./EmailSignatureClient";

export const metadata = createToolMetadata("email-signature", {
  title: "สร้างลายเซ็นอีเมล (Email Signature สำหรับ Gmail / Outlook)",
  description:
    "ออกแบบลายเซ็นอีเมลมืออาชีพ 3 สไตล์ เลือกสีได้ พร้อมปุ่มคัดลอก Rich HTML สำหรับวางใน Gmail / Outlook และคัดลอกโค้ด HTML",
});

export default function EmailSignaturePage() {
  return <EmailSignatureClient />;
}
