import { createToolMetadata } from "@/lib/toolMetadata";
import { GroupRandomizerClient } from "./GroupRandomizerClient";

export const metadata = createToolMetadata("group-randomizer");

export default function GroupRandomizerPage() {
  return <GroupRandomizerClient />;
}
