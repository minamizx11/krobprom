import { createToolMetadata } from "@/lib/toolMetadata";
import { ToeicPrepChecklistClient } from "./ToeicPrepChecklistClient";

export const metadata = createToolMetadata("toeic-prep-checklist");

export default function ToeicPrepChecklistPage() {
  return <ToeicPrepChecklistClient />;
}
