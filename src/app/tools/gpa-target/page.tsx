import { createToolMetadata } from "@/lib/toolMetadata";
import { GpaTargetClient } from "./GpaTargetClient";

export const metadata = createToolMetadata("gpa-target");

export default function GpaTargetPage() {
  return <GpaTargetClient />;
}
