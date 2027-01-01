import { createToolMetadata } from "@/lib/toolMetadata";
import { DividendClient } from "./DividendClient";

export const metadata = createToolMetadata("dividend-calc", {
  title: "คำนวณเงินปันผลหุ้น & เครดิตภาษีเงินปันผล",
  description:
    "คำนวณเงินปันผลหุ้นสุทธิหลังหักภาษี ณ ที่จ่าย 10% อัตราผลตอบแทน Dividend Yield % และประมาณการเครดิตภาษีเงินปันผล",
});

export default function DividendPage() {
  return <DividendClient />;
}
