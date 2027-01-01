import { createToolMetadata } from "@/lib/toolMetadata";
import { CronbachAlphaClient } from "./CronbachAlphaClient";

export const metadata = createToolMetadata("cronbach-alpha");

export default function CronbachAlphaPage() {
  return <CronbachAlphaClient />;
}
