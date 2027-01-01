import { createToolMetadata } from "@/lib/toolMetadata";
import { ResumeBuilderClient } from "./ResumeBuilderClient";

export const metadata = createToolMetadata("resume-builder", {
  title: "สร้างเรซูเม่สมัครงาน A4 (ATS-Friendly PDF)",
  description:
    "สร้างเรซูเม่สมัครงานสไตล์ ATS-Friendly ที่ HR และระบบคัดกรองอ่านง่าย บันทึกอัตโนมัติในเครื่อง พรีวิว A4 และพิมพ์เป็น PDF ทันที",
});

export default function ResumeBuilderPage() {
  return <ResumeBuilderClient />;
}
