import { createToolMetadata } from "@/lib/toolMetadata";
import { EisenhowerMatrixClient } from "./EisenhowerMatrixClient";

export const metadata = createToolMetadata("eisenhower-matrix");

export default function EisenhowerMatrixPage() {
  return <EisenhowerMatrixClient />;
}
