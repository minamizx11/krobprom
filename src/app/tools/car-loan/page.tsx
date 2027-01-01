import { createToolMetadata } from "@/lib/toolMetadata";
import { CarLoanClient } from "./CarLoanClient";

export const metadata = createToolMetadata("car-loan", {
  title: "คำนวณผ่อนรถ Flat vs Effective Rate (รวม VAT 7%)",
  description:
    "คำนวณค่างวดเช่าซื้อรถยนต์รวม VAT 7% พร้อมแปลงอัตราดอกเบี้ย Flat Rate เป็นอัตราดอกเบี้ยแท้จริงลดต้นลดดอก (Effective Rate / IRR) ต่อปี",
});

export default function CarLoanPage() {
  return <CarLoanClient />;
}
