import type { Metadata } from "next";
import { ContactClient } from "./ContactClient";

export const metadata: Metadata = {
  title: "ติดต่อเรา (Contact Us)",
  description:
    "ช่องทางติดต่อทีมงาน KrobProm (ครบพร้อม) สำหรับแจ้งบั๊ก เสนอไอเดียเครื่องมือใหม่ สอบถามเรื่องความเป็นส่วนตัว หรือติดต่องาน",
};

export default function ContactPage() {
  return <ContactClient />;
}
