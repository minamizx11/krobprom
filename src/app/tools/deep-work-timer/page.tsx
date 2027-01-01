import { createToolMetadata } from "@/lib/toolMetadata";
import { DeepWorkTimerClient } from "./DeepWorkTimerClient";

export const metadata = createToolMetadata("deep-work-timer");

export default function DeepWorkTimerPage() {
  return <DeepWorkTimerClient />;
}
