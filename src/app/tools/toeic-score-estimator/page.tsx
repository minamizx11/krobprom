import { createToolMetadata } from "@/lib/toolMetadata";
import { ToeicScoreEstimatorClient } from "./ToeicScoreEstimatorClient";

export const metadata = createToolMetadata("toeic-score-estimator");

export default function ToeicScoreEstimatorPage() {
  return <ToeicScoreEstimatorClient />;
}
