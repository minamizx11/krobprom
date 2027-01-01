import { createToolMetadata } from "@/lib/toolMetadata";
import { GovPensionCalcClient } from "./GovPensionCalcClient";

export const metadata = createToolMetadata("gov-pension-calc", {
  title: "คำนวณบำเหน็จ–บำนาญข้าราชการ & กบข. (บำเหน็จตกทอด 30 เท่า)",
  description:
    "คำนวณเงินบำนาญรายเดือน บำเหน็จก้อนเดียว และบำเหน็จตกทอด 30 เท่า สำหรับข้าราชการสมาชิก กบข. (เพดาน 70%) และบำนาญปกติ",
});

export default function GovPensionCalcPage() {
  return <GovPensionCalcClient />;
}
