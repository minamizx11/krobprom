import { createToolMetadata } from "@/lib/toolMetadata";
import { PromoPriceTagMakerClient } from "./PromoPriceTagMakerClient";

export const metadata = createToolMetadata("promo-price-tag-maker");

export default function PromoPriceTagMakerPage() {
  return <PromoPriceTagMakerClient />;
}
