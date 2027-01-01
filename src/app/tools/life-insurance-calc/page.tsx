import { createToolMetadata } from "@/lib/toolMetadata";
import { LifeInsuranceCalcClient } from "./LifeInsuranceCalcClient";

export const metadata = createToolMetadata("life-insurance-calc");

export default function LifeInsuranceCalcPage() {
  return <LifeInsuranceCalcClient />;
}
