import { createToolMetadata } from "@/lib/toolMetadata";
import { OralExamRandomizerClient } from "./OralExamRandomizerClient";

export const metadata = createToolMetadata("oral-exam-randomizer");

export default function OralExamRandomizerPage() {
  return <OralExamRandomizerClient />;
}
