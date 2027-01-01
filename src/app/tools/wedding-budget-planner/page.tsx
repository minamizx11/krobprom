import { createToolMetadata } from "@/lib/toolMetadata";
import { WeddingBudgetPlannerClient } from "./WeddingBudgetPlannerClient";

export const metadata = createToolMetadata("wedding-budget-planner");

export default function WeddingBudgetPlannerPage() {
  return <WeddingBudgetPlannerClient />;
}
