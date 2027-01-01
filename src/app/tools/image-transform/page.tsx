import { createToolMetadata } from "@/lib/toolMetadata";
import { ImageTransformClient } from "./ImageTransformClient";

export const metadata = createToolMetadata("image-transform", {
  title: "หมุน พลิก & ย่อขนาดรูป (Rotate / Flip / Resize)",
  description:
    "หมุนภาพ 90 องศา พลิกแนวนอน-แนวตั้ง และย่อขนาดพิกเซลแบบล็อกสัดส่วน พร้อมเปรียบเทียบขนาดไฟล์ก่อน-หลังในเบราว์เซอร์ 100%",
});

export default function ImageTransformPage() {
  return <ImageTransformClient />;
}
