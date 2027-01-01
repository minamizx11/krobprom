import { createToolMetadata } from "@/lib/toolMetadata";
import { JobSwitchBreakevenClient } from "./JobSwitchBreakevenClient";

export const metadata = createToolMetadata("job-switch-breakeven");

export default function JobSwitchBreakevenPage() {
  return <JobSwitchBreakevenClient />;
}
