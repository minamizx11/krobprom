import { createToolMetadata } from "@/lib/toolMetadata";
import { FireRetirementCalcClient } from "./FireRetirementCalcClient";

export const metadata = createToolMetadata("fire-retirement-calc");

export default function FireRetirementCalcPage() {
  return <FireRetirementCalcClient />;
}
