import { createToolMetadata } from "@/lib/toolMetadata";
import { SimpleGanttBuilderClient } from "./SimpleGanttBuilderClient";

export const metadata = createToolMetadata("simple-gantt-builder");

export default function SimpleGanttBuilderPage() {
  return <SimpleGanttBuilderClient />;
}
