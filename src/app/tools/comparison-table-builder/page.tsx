import { createToolMetadata } from "@/lib/toolMetadata";
import { ComparisonTableBuilderClient } from "./ComparisonTableBuilderClient";

export const metadata = createToolMetadata("comparison-table-builder");

export default function ComparisonTableBuilderPage() {
  return <ComparisonTableBuilderClient />;
}
