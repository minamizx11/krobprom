import { createToolMetadata } from "@/lib/toolMetadata";
import { GroupTaskSplitterClient } from "./GroupTaskSplitterClient";

export const metadata = createToolMetadata("group-task-splitter");

export default function GroupTaskSplitterPage() {
  return <GroupTaskSplitterClient />;
}
