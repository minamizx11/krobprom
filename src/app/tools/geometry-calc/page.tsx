import { createToolMetadata } from "@/lib/toolMetadata";
import { GeometryCalcClient } from "./GeometryCalcClient";

export const metadata = createToolMetadata("geometry-calc", {
  title: "คำนวณพื้นที่ & ปริมาตรเรขาคณิต 2D / 3D (7 รูปทรง)",
  description:
    "คำนวณพื้นที่ เส้นรอบวง พื้นที่ผิว และปริมาตรของสี่เหลี่ยม สามเหลี่ยม วงกลม คางหมู ทรงกระบอก ทรงกลม และกรวย พร้อมแสดงสูตร",
});

export default function GeometryCalcPage() {
  return <GeometryCalcClient />;
}
