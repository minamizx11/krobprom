import { createToolMetadata } from "@/lib/toolMetadata";
import { ReadingTimeClient } from "./ReadingTimeClient";

export const metadata = createToolMetadata("reading-time-calc");

export default function ReadingTimePage() {
  return <ReadingTimeClient />;
}
