import { createToolMetadata } from "@/lib/toolMetadata";
import { ThaiDateCalcClient } from "./ThaiDateCalcClient";

export const metadata = createToolMetadata("thai-date-calc", {
  title: "คำนวณอายุ พ.ศ. & นับวันทำงาน (Working Days)",
  description:
    "คำนวณอายุที่แท้จริงเป็นปี–เดือน–วัน แปลงปี พ.ศ. ⇄ ค.ศ. และนับจำนวนวันทำงานระหว่างสองวันที่โดยหักวันเสาร์-อาทิตย์อัตโนมัติ",
});

export default function ThaiDateCalcPage() {
  return <ThaiDateCalcClient />;
}
