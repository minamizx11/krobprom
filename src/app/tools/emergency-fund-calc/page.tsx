import { createToolMetadata } from "@/lib/toolMetadata";
import { EmergencyFundCalcClient } from "./EmergencyFundCalcClient";

export const metadata = createToolMetadata("emergency-fund-calc");

export default function EmergencyFundCalcPage() {
  return <EmergencyFundCalcClient />;
}
