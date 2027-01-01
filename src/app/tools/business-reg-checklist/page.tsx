import { createToolMetadata } from "@/lib/toolMetadata";
import { BusinessRegChecklistClient } from "./BusinessRegChecklistClient";

export const metadata = createToolMetadata("business-reg-checklist", {
  title: "เช็กลิสต์เตรียมจดทะเบียนบริษัท / หจก. / ร้านค้า (DBD)",
  description:
    "เช็กลิสต์เอกสารและขั้นตอนเตรียมจดทะเบียนบุคคลธรรมดา ห้างหุ้นส่วนจำกัด และบริษัทจำกัด พร้อมบันทึกความคืบหน้าในเบราว์เซอร์อัตโนมัติ",
});

export default function BusinessRegChecklistPage() {
  return <BusinessRegChecklistClient />;
}
