import { createToolMetadata } from "@/lib/toolMetadata";
import { RetirementClient } from "./RetirementClient";

export const metadata = createToolMetadata("retirement-calc", {
  title: "วางแผนเงินเกษียณ (ปรับเงินเฟ้ออัตโนมัติ)",
  description:
    "คำนวณค่าใช้จ่ายรายเดือน ณ วันเกษียณหลังปรับเงินเฟ้อ เงินก้อนเป้าหมายที่ต้องมี และยอดเงินที่ต้องออมเพิ่มต่อเดือน",
});

export default function RetirementPage() {
  return <RetirementClient />;
}
