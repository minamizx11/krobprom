import { createToolMetadata } from "@/lib/toolMetadata";
import { CondoFeeClient } from "./CondoFeeClient";

export const metadata = createToolMetadata("condo-fee-calc", {
  title: "คำนวณค่าส่วนกลางคอนโด & Sinking Fund",
  description:
    "คำนวณค่าส่วนกลางคอนโดรายเดือน รายปี (หรือเรียกเก็บล่วงหน้า) และค่ากองทุนสำรอง Sinking Fund วันโอนกรรมสิทธิ์",
});

export default function CondoFeePage() {
  return <CondoFeeClient />;
}
