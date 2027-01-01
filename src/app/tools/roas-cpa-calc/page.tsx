import { createToolMetadata } from "@/lib/toolMetadata";
import { RoasCpaCalcClient } from "./RoasCpaCalcClient";

export const metadata = createToolMetadata("roas-cpa-calc");

export default function RoasCpaCalcPage() {
  return <RoasCpaCalcClient />;
}
