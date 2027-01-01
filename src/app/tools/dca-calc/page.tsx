import { createToolMetadata } from "@/lib/toolMetadata";
import { DcaClient } from "./DcaClient";

export const metadata = createToolMetadata("dca-calc", {
  title: "จำลองพอร์ตลงทุน DCA รายเดือน (ทบต้นรายปี)",
  description:
    "จำลองการลงทุนถัวเฉลี่ยรายเดือน (DCA) แบบทบต้น แสดงสัดส่วนเงินต้นเทียบกับกำไร และตารางมูลค่าพอร์ตแยกทีละปี",
});

export default function DcaPage() {
  return <DcaClient />;
}
