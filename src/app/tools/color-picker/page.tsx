import { createToolMetadata } from "@/lib/toolMetadata";
import { ColorPickerClient } from "./ColorPickerClient";

export const metadata = createToolMetadata("color-picker", {
  title: "ดูดสีจากภาพ & แปลงโค้ดสี (Color Picker & Palette)",
  description:
    "คลิกดูดสีจากรูปภาพ แปลงโค้ดสี HEX / RGB / HSL พร้อมสกัดพาเลตต์สีเด่น 5 สีจากภาพ ประมวลผลในเบราว์เซอร์ 100%",
});

export default function ColorPickerPage() {
  return <ColorPickerClient />;
}
