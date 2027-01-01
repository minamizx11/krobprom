import { createToolMetadata } from "@/lib/toolMetadata";
import { RegexTesterClient } from "./RegexTesterClient";

export const metadata = createToolMetadata("regex-tester");

export default function RegexTesterPage() {
  return <RegexTesterClient />;
}
