import { createToolMetadata } from "@/lib/toolMetadata";
import { CornellNotesClient } from "./CornellNotesClient";

export const metadata = createToolMetadata("cornell-notes");

export default function CornellNotesPage() {
  return <CornellNotesClient />;
}
