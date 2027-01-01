import { createToolMetadata } from "@/lib/toolMetadata";
import { PvdFundCalcClient } from "./PvdFundCalcClient";

export const metadata = createToolMetadata("pvd-fund-calc");

export default function PvdFundCalcPage() {
  return <PvdFundCalcClient />;
}
