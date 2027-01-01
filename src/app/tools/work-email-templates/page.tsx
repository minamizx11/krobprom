import { createToolMetadata } from "@/lib/toolMetadata";
import { WorkEmailTemplatesClient } from "./WorkEmailTemplatesClient";

export const metadata = createToolMetadata("work-email-templates");

export default function WorkEmailTemplatesPage() {
  return <WorkEmailTemplatesClient />;
}
