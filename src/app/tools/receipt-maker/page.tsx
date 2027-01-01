import { createToolMetadata } from "@/lib/toolMetadata";
import { ReceiptMakerClient } from "./ReceiptMakerClient";

export const metadata = createToolMetadata("receipt-maker");

export default function ReceiptMakerPage() {
  return <ReceiptMakerClient />;
}
