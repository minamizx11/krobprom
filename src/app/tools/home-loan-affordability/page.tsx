import { createToolMetadata } from "@/lib/toolMetadata";
import { HomeLoanAffordabilityClient } from "./HomeLoanAffordabilityClient";

export const metadata = createToolMetadata("home-loan-affordability");

export default function HomeLoanAffordabilityPage() {
  return <HomeLoanAffordabilityClient />;
}
