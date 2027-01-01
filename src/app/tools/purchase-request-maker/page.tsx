import { createToolMetadata } from "@/lib/toolMetadata";
import { PurchaseRequestMakerClient } from "./PurchaseRequestMakerClient";

export const metadata = createToolMetadata("purchase-request-maker");

export default function PurchaseRequestMakerPage() {
  return <PurchaseRequestMakerClient />;
}
