import { createToolMetadata } from "@/lib/toolMetadata";
import { OffboardingChecklistClient } from "./OffboardingChecklistClient";

export const metadata = createToolMetadata("offboarding-checklist");

export default function OffboardingChecklistPage() {
  return <OffboardingChecklistClient />;
}
