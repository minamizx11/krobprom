import { createToolMetadata } from "@/lib/toolMetadata";
import { MindmapTextBuilderClient } from "./MindmapTextBuilderClient";

export const metadata = createToolMetadata("mindmap-text-builder");

export default function MindmapTextBuilderPage() {
  return <MindmapTextBuilderClient />;
}
