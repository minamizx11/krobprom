import { createToolMetadata } from "@/lib/toolMetadata";
import { BmrTdeeMacroCalcClient } from "./BmrTdeeMacroCalcClient";

export const metadata = createToolMetadata("bmr-tdee-macro-calc");

export default function BmrTdeeMacroCalcPage() {
  return <BmrTdeeMacroCalcClient />;
}
