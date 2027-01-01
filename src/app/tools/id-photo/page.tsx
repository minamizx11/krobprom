import { createToolMetadata } from "@/lib/toolMetadata";
import { IdPhotoClient } from "./IdPhotoClient";

export const metadata = createToolMetadata("id-photo", {
  title: "จัดรูปติดบัตรลงกระดาษ 4×6 นิ้ว (1 / 1.5 / 2 นิ้ว & พาสปอร์ต 300 DPI)",
  description:
    "จัดเรียงรูปติดบัตรมาตรฐานไทย 1 นิ้ว 1.5 นิ้ว 2 นิ้ว และพาสปอร์ตลงกระดาษอัดรูปจัมโบ้ 4×6 นิ้ว ความละเอียด 300 DPI พร้อมเส้นนำสายตาและรอยตัด ประมวลผลในเบราว์เซอร์ 100%",
});

export default function IdPhotoPage() {
  return <IdPhotoClient />;
}
