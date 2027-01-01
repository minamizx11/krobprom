import { createToolMetadata } from "@/lib/toolMetadata";
import { AnnualLeaveCarryoverClient } from "./AnnualLeaveCarryoverClient";

export const metadata = createToolMetadata("annual-leave-carryover");

export default function AnnualLeaveCarryoverPage() {
  return <AnnualLeaveCarryoverClient />;
}
