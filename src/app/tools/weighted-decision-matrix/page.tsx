import { createToolMetadata } from "@/lib/toolMetadata";
import { WeightedDecisionMatrixClient } from "./WeightedDecisionMatrixClient";

export const metadata = createToolMetadata("weighted-decision-matrix");

export default function WeightedDecisionMatrixPage() {
  return <WeightedDecisionMatrixClient />;
}
