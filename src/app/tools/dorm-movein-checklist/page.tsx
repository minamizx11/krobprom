import { createToolMetadata } from "@/lib/toolMetadata";
import { DormMoveinChecklistClient } from "./DormMoveinChecklistClient";

export const metadata = createToolMetadata("dorm-movein-checklist");

export default function DormMoveinChecklistPage() {
  return <DormMoveinChecklistClient />;
}
