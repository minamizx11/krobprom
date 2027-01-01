import { createToolMetadata } from "@/lib/toolMetadata";
import { ExamCountdownClient } from "./ExamCountdownClient";

export const metadata = createToolMetadata("exam-countdown");

export default function ExamCountdownPage() {
  return <ExamCountdownClient />;
}
