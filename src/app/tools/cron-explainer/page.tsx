import { createToolMetadata } from "@/lib/toolMetadata";
import { CronExplainerClient } from "./CronExplainerClient";

export const metadata = createToolMetadata("cron-explainer");

export default function CronExplainerPage() {
  return <CronExplainerClient />;
}
