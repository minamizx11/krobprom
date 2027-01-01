import { createToolMetadata } from "@/lib/toolMetadata";
import { OnboardingChecklistClient } from "./OnboardingChecklistClient";

export const metadata = createToolMetadata("onboarding-checklist");

export default function OnboardingChecklistPage() {
  return <OnboardingChecklistClient />;
}
