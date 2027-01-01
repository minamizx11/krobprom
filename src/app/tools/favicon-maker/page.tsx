import { createToolMetadata } from "@/lib/toolMetadata";
import { FaviconMakerClient } from "./FaviconMakerClient";

export const metadata = createToolMetadata("favicon-maker", {
  title: "สร้าง Favicon & App Icon ครบทุกขนาด",
  description:
    "แปลงรูปโลโก้เป็นชุดไอคอน PNG ครบ 5 ขนาด (16, 32, 180, 192, 512 px) เลือกมุมมน/วงกลมและสีพื้นหลัง พร้อมโค้ด HTML <link> ใช้งานทันที",
});

export default function FaviconMakerPage() {
  return <FaviconMakerClient />;
}
