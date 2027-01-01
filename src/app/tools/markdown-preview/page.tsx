import { createToolMetadata } from "@/lib/toolMetadata";
import { MarkdownPreviewClient } from "./MarkdownPreviewClient";

export const metadata = createToolMetadata("markdown-preview");

export default function MarkdownPreviewPage() {
  return <MarkdownPreviewClient />;
}
