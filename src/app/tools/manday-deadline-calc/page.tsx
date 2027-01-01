import { createToolMetadata } from "@/lib/toolMetadata";
import { MandayDeadlineCalcClient } from "./MandayDeadlineCalcClient";

export const metadata = createToolMetadata("manday-deadline-calc");

export default function MandayDeadlineCalcPage() {
  return <MandayDeadlineCalcClient />;
}
