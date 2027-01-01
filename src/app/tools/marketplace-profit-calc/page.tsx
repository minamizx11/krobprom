import { createToolMetadata } from "@/lib/toolMetadata";
import { MarketplaceProfitCalcClient } from "./MarketplaceProfitCalcClient";

export const metadata = createToolMetadata("marketplace-profit-calc");

export default function MarketplaceProfitCalcPage() {
  return <MarketplaceProfitCalcClient />;
}
