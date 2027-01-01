import { createToolMetadata } from "@/lib/toolMetadata";
import { WcagContrastCheckerClient } from "./WcagContrastCheckerClient";

export const metadata = createToolMetadata("wcag-contrast-checker");

export default function WcagContrastCheckerPage() {
  return <WcagContrastCheckerClient />;
}
