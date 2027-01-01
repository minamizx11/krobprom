import { createToolMetadata } from "@/lib/toolMetadata";
import { HolidayOtCalcClient } from "./HolidayOtCalcClient";

export const metadata = createToolMetadata("holiday-ot-calc");

export default function HolidayOtCalcPage() {
  return <HolidayOtCalcClient />;
}
