import { createToolMetadata } from "@/lib/toolMetadata";
import { CommuteVsWfhClient } from "./CommuteVsWfhClient";

export const metadata = createToolMetadata("commute-vs-wfh");

export default function CommuteVsWfhPage() {
  return <CommuteVsWfhClient />;
}
