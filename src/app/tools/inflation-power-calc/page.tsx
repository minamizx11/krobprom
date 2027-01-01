import { createToolMetadata } from "@/lib/toolMetadata";
import { InflationPowerCalcClient } from "./InflationPowerCalcClient";

export const metadata = createToolMetadata("inflation-power-calc");

export default function InflationPowerCalcPage() {
  return <InflationPowerCalcClient />;
}
