import { createToolMetadata } from "@/lib/toolMetadata";
import { LandTransferFeeClient } from "./LandTransferFeeClient";

export const metadata = createToolMetadata("land-transfer-fee", {
  title: "คำนวณค่าโอนบ้าน-ที่ดิน ณ กรมที่ดิน",
  description:
    "ประมาณการค่าธรรมเนียมโอนกรรมสิทธิ์ 2% ค่าจดจำนอง 1% อากรแสตมป์ 0.5% หรือภาษีธุรกิจเฉพาะ 3.3% วันโอนบ้านและที่ดิน",
});

export default function LandTransferFeePage() {
  return <LandTransferFeeClient />;
}
