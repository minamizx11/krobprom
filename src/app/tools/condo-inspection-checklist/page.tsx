import { createToolMetadata } from "@/lib/toolMetadata";
import { CondoInspectionChecklistClient } from "./CondoInspectionChecklistClient";

export const metadata = createToolMetadata("condo-inspection-checklist");

export default function CondoInspectionChecklistPage() {
  return <CondoInspectionChecklistClient />;
}
