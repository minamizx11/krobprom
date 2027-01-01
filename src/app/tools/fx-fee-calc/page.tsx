import { createToolMetadata } from "@/lib/toolMetadata";
import { FxFeeClient } from "./FxFeeClient";

export const metadata = createToolMetadata("fx-fee-calc", {
  title: "เทียบเรตรูดบัตรต่างประเทศ (FX Markup 2.5% vs Travel Card)",
  description:
    "คำนวณยอดเงินบาทจริงเมื่อรูดบัตรเครดิตต่างประเทศ (+2.5% FX Fee) เทียบกับบัตร Travel Card (0%) สำหรับสกุล JPY, USD, EUR, SGD, KRW, GBP",
});

export default function FxFeePage() {
  return <FxFeeClient />;
}
