import { createToolMetadata } from "@/lib/toolMetadata";
import { PresentationTimerClient } from "./PresentationTimerClient";

export const metadata = createToolMetadata("presentation-timer");

export default function PresentationTimerPage() {
  return <PresentationTimerClient />;
}
