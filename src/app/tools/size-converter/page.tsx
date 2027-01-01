import { createToolMetadata } from "@/lib/toolMetadata";
import { SizeConverterClient } from "./SizeConverterClient";

export const metadata = createToolMetadata("size-converter", {
  title: "เทียบไซซ์เสื้อผ้า & รองเท้า (CM / EU / US / UK & XS–3XL)",
  description:
    "ตารางเทียบไซซ์รองเท้าชาย/หญิงจากความยาวเท้า CM เป็น EU / US / UK และเทียบไซซ์เสื้อผ้า XS ถึง 3XL ทั้งหน่วยนิ้วและเซนติเมตร",
});

export default function SizeConverterPage() {
  return <SizeConverterClient />;
}
