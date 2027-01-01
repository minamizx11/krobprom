import { createToolMetadata } from "@/lib/toolMetadata";
import { WholesaleRetailPricingClient } from "./WholesaleRetailPricingClient";

export const metadata = createToolMetadata("wholesale-retail-pricing");

export default function WholesaleRetailPricingPage() {
  return <WholesaleRetailPricingClient />;
}
