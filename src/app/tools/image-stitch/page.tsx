import { createToolMetadata } from "@/lib/toolMetadata";
import { ImageStitchClient } from "./ImageStitchClient";

export const metadata = createToolMetadata("image-stitch", {
  title: "ต่อรูปแนวตั้ง – แนวนอน (รวมสลิป / รวมแชต เป็นรูปเดียว)",
  description:
    "รวมหลายรูปภาพต่อกันเป็นภาพยาวแนวตั้งหรือแนวนอน จัดเรียงลำดับ ปรับระยะห่าง (gap) และสีพื้นหลังได้ ประมวลผลในเบราว์เซอร์ 100%",
});

export default function ImageStitchPage() {
  return <ImageStitchClient />;
}
