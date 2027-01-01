import { createToolMetadata } from "@/lib/toolMetadata";
import { MatrixCalcClient } from "./MatrixCalcClient";

export const metadata = createToolMetadata("matrix-calc");

export default function MatrixCalcPage() {
  return <MatrixCalcClient />;
}
