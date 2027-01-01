import { createToolMetadata } from "@/lib/toolMetadata";
import { ClientTimeTrackerClient } from "./ClientTimeTrackerClient";

export const metadata = createToolMetadata("client-time-tracker");

export default function ClientTimeTrackerPage() {
  return <ClientTimeTrackerClient />;
}
