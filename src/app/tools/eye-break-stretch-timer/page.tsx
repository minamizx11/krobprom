import { createToolMetadata } from "@/lib/toolMetadata";
import { EyeBreakStretchTimerClient } from "./EyeBreakStretchTimerClient";

export const metadata = createToolMetadata("eye-break-stretch-timer");

export default function EyeBreakStretchTimerPage() {
  return <EyeBreakStretchTimerClient />;
}
