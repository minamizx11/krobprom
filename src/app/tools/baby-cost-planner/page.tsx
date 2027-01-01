import { createToolMetadata } from "@/lib/toolMetadata";
import { BabyCostPlannerClient } from "./BabyCostPlannerClient";

export const metadata = createToolMetadata("baby-cost-planner");

export default function BabyCostPlannerPage() {
  return <BabyCostPlannerClient />;
}
