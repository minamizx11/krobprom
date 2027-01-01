import { createToolMetadata } from "@/lib/toolMetadata";
import { EcommerceMarginClient } from "./EcommerceMarginClient";

export const metadata = createToolMetadata("ecommerce-margin", {
  title: "คำนวณกำไรขายของออนไลน์ (Shopee / Lazada / TikTok Shop) & จุดคุ้มทุน",
  description:
    "คำนวณกำไรสุทธิต่อชิ้น Margin % ROI % และราคาขายจุดคุ้มทุน (Break-even) รวมค่าธรรมเนียมแพลตฟอร์ม ค่าคอม Affiliate ค่าแพ็ก และค่าแอด",
});

export default function EcommerceMarginPage() {
  return <EcommerceMarginClient />;
}
