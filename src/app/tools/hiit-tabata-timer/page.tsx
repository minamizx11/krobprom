import { createToolMetadata } from "@/lib/toolMetadata";
import { HiitTabataTimerClient } from "./HiitTabataTimerClient";

export const metadata = createToolMetadata("hiit-tabata-timer");

export default function HiitTabataTimerPage() {
  return <HiitTabataTimerClient />;
}
