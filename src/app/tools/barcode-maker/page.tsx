import { createToolMetadata } from "@/lib/toolMetadata";
import { BarcodeMakerClient } from "./BarcodeMakerClient";

export const metadata = createToolMetadata("barcode-maker", {
  title: "สร้างบาร์โค้ด CODE128 ดาวน์โหลด PNG",
  description:
    "สร้างบาร์โค้ดมาตรฐาน CODE128 (Set B) บนเบราว์เซอร์ 100% พื้นหลังขาวพร้อมสแกนจริง ปรับความกว้าง-ความสูง และดาวน์โหลดเป็นไฟล์ PNG",
});

export default function BarcodeMakerPage() {
  return <BarcodeMakerClient />;
}
