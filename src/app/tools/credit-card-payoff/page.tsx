import { createToolMetadata } from "@/lib/toolMetadata";
import { CreditCardPayoffClient } from "./CreditCardPayoffClient";

export const metadata = createToolMetadata("credit-card-payoff", {
  title: "วางแผนปิดหนี้บัตรเครดิต (เทียบจ่ายขั้นต่ำ vs จ่ายเพิ่ม)",
  description:
    "คำนวณระยะเวลาปิดหนี้บัตรเครดิต ดอกเบี้ย 16% ต่อปี เทียบแผนจ่ายขั้นต่ำ 8% กับจ่ายเพิ่มรายเดือน พร้อมเตือนทันทีหากจ่ายน้อยกว่าดอกเบี้ย",
});

export default function CreditCardPayoffPage() {
  return <CreditCardPayoffClient />;
}
