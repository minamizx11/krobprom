import { createToolMetadata } from "@/lib/toolMetadata";
import { SubnetCidrCalcClient } from "./SubnetCidrCalcClient";

export const metadata = createToolMetadata("subnet-cidr-calc");

export default function SubnetCidrCalcPage() {
  return <SubnetCidrCalcClient />;
}
