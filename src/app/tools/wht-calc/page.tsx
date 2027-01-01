import { createToolMetadata } from "@/lib/toolMetadata";
import { WhtCalcClient } from "./WhtCalcClient";

export const metadata = createToolMetadata("wht-calc", {
  title: "คำนวณหัก ณ ที่จ่าย 3% (WHT) ฟรีแลนซ์ — คิดเดินหน้า & Gross-up",
  description:
    "คำนวณภาษีหัก ณ ที่จ่าย 1% / 2% / 3% / 5% พร้อม VAT 7% ทั้งแบบคิดจากยอดบิลและคิดย้อนกลับจากยอดเงินที่อยากรับสุทธิ (Gross-up)",
});

export default function WhtCalcPage() {
  return <WhtCalcClient />;
}
