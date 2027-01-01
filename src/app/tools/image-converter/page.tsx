import { createToolMetadata } from "@/lib/toolMetadata";
import { ImageConverterClient } from "./ImageConverterClient";

export const metadata = createToolMetadata("image-converter", {
  title: "แปลงไฟล์ & ย่อขนาดรูปหลายใบ (JPG / WebP / PNG) — Client-side 100%",
  description:
    "แปลงฟอร์แมตและย่อขนาดรูปภาพพร้อมกันสูงสุด 20 รูป ปรับคุณภาพและความกว้างสูงสุด เทียบขนาดเดิม vs ขนาดใหม่ ประมวลผลในเบราว์เซอร์ 100%",
});

export default function ImageConverterPage() {
  return <ImageConverterClient />;
}
