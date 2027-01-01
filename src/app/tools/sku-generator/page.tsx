import { createToolMetadata } from "@/lib/toolMetadata";
import { SkuGeneratorClient } from "./SkuGeneratorClient";

export const metadata = createToolMetadata("sku-generator", {
  title: "สร้างรหัสสินค้า SKU อัตโนมัติ (Bulk + ส่งออก CSV)",
  description:
    "สร้างชุดรหัสสินค้า SKU มาตรฐานตัวพิมพ์ใหญ่จากหมวดหมู่ ชนิด สี/รุ่น และไซซ์แบบ Bulk พร้อมปุ่มคัดลอกทั้งหมดและดาวน์โหลด CSV",
});

export default function SkuGeneratorPage() {
  return <SkuGeneratorClient />;
}
