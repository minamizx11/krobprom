import { createToolMetadata } from "@/lib/toolMetadata";
import { ImageBlurClient } from "./ImageBlurClient";

export const metadata = createToolMetadata("image-blur", {
  title: "เบลอ / เซ็นเซอร์จุดสำคัญบนรูป (โมเสก Pixelate & Blur)",
  description:
    "ลากกรอบเซ็นเซอร์ปิดใบหน้า ป้ายทะเบียนรถ หรือเลขบัตรประชาชนด้วยโมเสก Pixelate หรือ Blur มีปุ่ม Undo/ล้างทั้งหมด ประมวลผลในเบราว์เซอร์ 100%",
});

export default function ImageBlurPage() {
  return <ImageBlurClient />;
}
