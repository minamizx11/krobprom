import { createToolMetadata } from "@/lib/toolMetadata";
import { TextDiffClient } from "./TextDiffClient";

export const metadata = createToolMetadata("text-diff", {
  title: "เปรียบเทียบข้อความ 2 ชุด (Text Diff ออนไลน์)",
  description:
    "เปรียบเทียบข้อความหรือเอกสาร 2 เวอร์ชันทีละบรรทัดด้วย LCS ไฮไลต์บรรทัดที่เพิ่มและลบชัดเจน ประมวลผลในเครื่อง 100%",
});

export default function TextDiffPage() {
  return <TextDiffClient />;
}
