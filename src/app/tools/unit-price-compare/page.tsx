import { createToolMetadata } from "@/lib/toolMetadata";
import { UnitPriceCompareClient } from "./UnitPriceCompareClient";

export const metadata = createToolMetadata("unit-price-compare", {
  title: "เทียบราคาสินค้าต่อหน่วย (หาความคุ้มค่า)",
  description:
    "เปรียบเทียบราคาสินค้า 2–6 ขนาด (กรัม / มล. / ชิ้น) คำนวณราคาต่อหน่วยและไฮไลต์แพ็กที่คุ้มค่าที่สุดพร้อมส่วนต่างเป็นเปอร์เซ็นต์",
});

export default function UnitPriceComparePage() {
  return <UnitPriceCompareClient />;
}
