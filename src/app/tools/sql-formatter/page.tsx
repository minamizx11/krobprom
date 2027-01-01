import { createToolMetadata } from "@/lib/toolMetadata";
import { SqlFormatterClient } from "./SqlFormatterClient";

export const metadata = createToolMetadata("sql-formatter");

export default function SqlFormatterPage() {
  return <SqlFormatterClient />;
}
