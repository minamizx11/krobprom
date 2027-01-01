import { createToolMetadata } from "@/lib/toolMetadata";
import { JsonFormatterClient } from "./JsonFormatterClient";

export const metadata = createToolMetadata("json-formatter");

export default function JsonFormatterPage() {
  return <JsonFormatterClient />;
}
