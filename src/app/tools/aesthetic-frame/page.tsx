import { createToolMetadata } from "@/lib/toolMetadata";
import { AestheticFrameClient } from "./AestheticFrameClient";

export const metadata = createToolMetadata("aesthetic-frame", {
  title: "ใส่กรอบโพลารอยด์ & กรอบขาวลง IG (Aesthetic Frame)",
  description:
    "แต่งรูปใส่กรอบโพลารอยด์หรือกรอบขาวมินิมอล 1:1 / 4:5 เพิ่มแคปชันและวันที่ด้านล่าง เลือกสีกรอบแล้วดาวน์โหลด PNG/JPG ในเครื่อง 100%",
});

export default function AestheticFramePage() {
  return <AestheticFrameClient />;
}
