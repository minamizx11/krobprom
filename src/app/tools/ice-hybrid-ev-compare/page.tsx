import { createToolMetadata } from "@/lib/toolMetadata";
import { IceHybridEvCompareClient } from "./IceHybridEvCompareClient";

export const metadata = createToolMetadata("ice-hybrid-ev-compare");

export default function IceHybridEvComparePage() {
  return <IceHybridEvCompareClient />;
}
