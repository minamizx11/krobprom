import { createToolMetadata } from "@/lib/toolMetadata";
import { EnglishEssayCounterClient } from "./EnglishEssayCounterClient";

export const metadata = createToolMetadata("english-essay-counter");

export default function EnglishEssayCounterPage() {
  return <EnglishEssayCounterClient />;
}
