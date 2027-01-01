import { createToolMetadata } from "@/lib/toolMetadata";
import { ImageCropperClient } from "./ImageCropperClient";

export const metadata = createToolMetadata("image-cropper", {
  title: "ครอบรูปตามสัดส่วนโซเชียล (1:1 / 4:5 / 16:9 / 9:16 / 3:2 / Free)",
  description:
    "ครอบรูปภาพตามสัดส่วนโซเชียล IG, Facebook, TikTok, YouTube หรือปรับอิสระ ซูมและเลื่อนตำแหน่งบน Canvas แล้วส่งออก PNG/JPG/WebP ในเครื่อง 100%",
});

export default function ImageCropperPage() {
  return <ImageCropperClient />;
}
