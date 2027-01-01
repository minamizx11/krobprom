import { createToolMetadata } from "@/lib/toolMetadata";
import { SlugCleanerClient } from "./SlugCleanerClient";

export const metadata = createToolMetadata("slug-cleaner", {
  title: "ทำความสะอาดชื่อไฟล์ & URL Slug (รองรับภาษาไทย)",
  description:
    "ลบอักขระต้องห้ามของชื่อไฟล์ แปลงช่องว่างเป็นขีดกลางหรือขีดล่างสำหรับ URL Slug และจัดระเบียบช่องว่างซ้ำซ้อนในคลิกเดียว",
});

export default function SlugCleanerPage() {
  return <SlugCleanerClient />;
}
