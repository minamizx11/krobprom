import { createToolMetadata } from "@/lib/toolMetadata";
import { SocialCaptionFormatterClient } from "./SocialCaptionFormatterClient";

export const metadata = createToolMetadata("social-caption-formatter");

export default function SocialCaptionFormatterPage() {
  return <SocialCaptionFormatterClient />;
}
