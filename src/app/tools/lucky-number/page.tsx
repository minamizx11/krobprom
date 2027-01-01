import { createToolMetadata } from "@/lib/toolMetadata";
import { LuckyNumberClient } from "./LuckyNumberClient";

export const metadata = createToolMetadata("lucky-number", {
  title: "คำนวณผลรวมเบอร์โทร & ทะเบียนรถ (คู่เลข + ความหมาย)",
  description:
    "คำนวณผลรวมตัวเลขจากเบอร์โทรศัพท์หรือทะเบียนรถ แยกผลรวมเลขตัวเดียว คู่เลขเรียงลำดับ และคำทำนายสนุกๆ เพื่อความบันเทิง",
});

export default function LuckyNumberPage() {
  return <LuckyNumberClient />;
}
