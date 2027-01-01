import { createToolMetadata } from "@/lib/toolMetadata";
import { EssayKeywordDensityClient } from "./EssayKeywordDensityClient";

export const metadata = createToolMetadata("essay-keyword-density");

export default function EssayKeywordDensityPage() {
  return <EssayKeywordDensityClient />;
}
