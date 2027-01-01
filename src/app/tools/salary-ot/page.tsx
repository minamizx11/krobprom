import { createToolMetadata } from "@/lib/toolMetadata";
import { SalaryOtClient } from "./SalaryOtClient";

export const metadata = createToolMetadata("salary-ot", {
  title: "คำนวณเงินเดือนสุทธิ & ค่า OT (ประกันสังคม 15k/17.5k + PVD + ภาษี)",
  description:
    "จำลองสลิปเงินเดือนสุทธิ หักประกันสังคม 5% (เลือกเพดาน 15,000 หรือ 17,500 บาท) กองทุนสำรองเลี้ยงชีพ ภาษีประมาณการ และคำนวณค่า OT 1.5× / 2× / 3× ตามกฎหมายแรงงานไทย",
});

export default function SalaryOtPage() {
  return <SalaryOtClient />;
}
