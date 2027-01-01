import { createToolMetadata } from "@/lib/toolMetadata";
import { GroupTripSplitterClient } from "./GroupTripSplitterClient";

export const metadata = createToolMetadata("group-trip-splitter");

export default function GroupTripSplitterPage() {
  return <GroupTripSplitterClient />;
}
