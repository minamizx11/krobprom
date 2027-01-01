import { createToolMetadata } from "@/lib/toolMetadata";
import { NetBonusCalcClient } from "./NetBonusCalcClient";

export const metadata = createToolMetadata("net-bonus-calc");

export default function NetBonusCalcPage() {
  return <NetBonusCalcClient />;
}
