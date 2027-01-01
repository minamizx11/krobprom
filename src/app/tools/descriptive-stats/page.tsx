import { createToolMetadata } from "@/lib/toolMetadata";
import { DescriptiveStatsClient } from "./DescriptiveStatsClient";

export const metadata = createToolMetadata("descriptive-stats");

export default function DescriptiveStatsPage() {
  return <DescriptiveStatsClient />;
}
