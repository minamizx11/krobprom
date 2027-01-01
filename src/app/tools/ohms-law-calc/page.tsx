import { createToolMetadata } from "@/lib/toolMetadata";
import { OhmsLawClient } from "./OhmsLawClient";

export const metadata = createToolMetadata("ohms-law-calc");

export default function OhmsLawPage() {
  return <OhmsLawClient />;
}
