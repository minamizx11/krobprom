import { createToolMetadata } from "@/lib/toolMetadata";
import { IgGridSplitterClient } from "./IgGridSplitterClient";

export const metadata = createToolMetadata("ig-grid-splitter", {
  title: "ตัดรูปลง IG Grid (3×1 / 3×2 / 3×3) พร้อมลำดับโพสต์",
  description:
    "ตัดภาพเดียวเป็นช่องสี่เหลี่ยมจัตุรัสลงโปรไฟล์ Instagram (3×1, 3×2, 3×3) พร้อมหมายเลขบอกลำดับโพสต์และดาวน์โหลดทีละช่องในเครื่อง 100%",
});

export default function IgGridSplitterPage() {
  return <IgGridSplitterClient />;
}
