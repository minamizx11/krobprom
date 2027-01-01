import { createToolMetadata } from "@/lib/toolMetadata";
import { ThesisOutlineClient } from "./ThesisOutlineClient";

export const metadata = createToolMetadata("thesis-outline");

export default function ThesisOutlinePage() {
  return <ThesisOutlineClient />;
}
