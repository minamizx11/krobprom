import { createToolMetadata } from "@/lib/toolMetadata";
import { IeeeVancouverClient } from "./IeeeVancouverClient";

export const metadata = createToolMetadata("ieee-vancouver-citation");

export default function IeeeVancouverPage() {
  return <IeeeVancouverClient />;
}
