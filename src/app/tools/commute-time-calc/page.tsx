import { createToolMetadata } from "@/lib/toolMetadata";
import { CommuteTimeClient } from "./CommuteTimeClient";

export const metadata = createToolMetadata("commute-time-calc");

export default function CommuteTimePage() {
  return <CommuteTimeClient />;
}
