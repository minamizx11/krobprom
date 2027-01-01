import { createToolMetadata } from "@/lib/toolMetadata";
import { ThaiEsgRmfPlannerClient } from "./ThaiEsgRmfPlannerClient";

export const metadata = createToolMetadata("thai-esg-rmf-planner");

export default function ThaiEsgRmfPlannerPage() {
  return <ThaiEsgRmfPlannerClient />;
}
