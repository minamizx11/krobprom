import { createToolMetadata } from "@/lib/toolMetadata";
import { MeetingCostCalcClient } from "./MeetingCostCalcClient";

export const metadata = createToolMetadata("meeting-cost-calc");

export default function MeetingCostCalcPage() {
  return <MeetingCostCalcClient />;
}
