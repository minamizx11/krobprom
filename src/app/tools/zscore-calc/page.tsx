import { createToolMetadata } from "@/lib/toolMetadata";
import { ZScoreCalcClient } from "./ZScoreCalcClient";

export const metadata = createToolMetadata("zscore-calc");

export default function ZScoreCalcPage() {
  return <ZScoreCalcClient />;
}
