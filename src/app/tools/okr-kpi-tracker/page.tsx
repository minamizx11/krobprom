import { createToolMetadata } from "@/lib/toolMetadata";
import { OkrKpiTrackerClient } from "./OkrKpiTrackerClient";

export const metadata = createToolMetadata("okr-kpi-tracker");

export default function OkrKpiTrackerPage() {
  return <OkrKpiTrackerClient />;
}
