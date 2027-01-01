import { createToolMetadata } from "@/lib/toolMetadata";
import { TuitionPlannerClient } from "./TuitionPlannerClient";

export const metadata = createToolMetadata("tuition-planner");

export default function TuitionPlannerPage() {
  return <TuitionPlannerClient />;
}
