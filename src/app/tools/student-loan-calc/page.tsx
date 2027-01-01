import { createToolMetadata } from "@/lib/toolMetadata";
import { StudentLoanCalcClient } from "./StudentLoanCalcClient";

export const metadata = createToolMetadata("student-loan-calc", {
  title: "คำนวณตารางผ่อนชำระหนี้ กยศ. (แผน 15 / 10 / 5 ปี)",
  description:
    "คำนวณตารางผ่อนชำระหนี้ กยศ. ตามอัตราร้อยละมาตรฐาน 15 / 10 / 5 ปี + ดอกเบี้ย 1% แสดงยอดจ่ายรายปี เฉลี่ยรายเดือน และรายวันครบทุกปี",
});

export default function StudentLoanCalcPage() {
  return <StudentLoanCalcClient />;
}
