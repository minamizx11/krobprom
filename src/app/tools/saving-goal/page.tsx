import { createToolMetadata } from "@/lib/toolMetadata";
import { SavingGoalClient } from "./SavingGoalClient";

export const metadata = createToolMetadata("saving-goal", {
  title: "วางแผนออมเงิน & ดอกเบี้ยทบต้น — หาค่างวดออมหรือเงินก้อนปลายทาง",
  description:
    "คำนวณยอดออมต่อเดือนเพื่อให้ถึงเป้าหมายทางการเงิน หรือจำลองเงินก้อนอนาคตจากดอกเบี้ยทบต้นรายเดือน พร้อมกราฟเทียบเงินต้นกับดอกเบี้ย",
});

export default function SavingGoalPage() {
  return <SavingGoalClient />;
}
