import { createToolMetadata } from "@/lib/toolMetadata";
import { ReportCoverMakerClient } from "./ReportCoverMakerClient";

export const metadata = createToolMetadata("report-cover-maker");

export default function ReportCoverMakerPage() {
  return <ReportCoverMakerClient />;
}
