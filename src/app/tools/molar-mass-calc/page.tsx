import { createToolMetadata } from "@/lib/toolMetadata";
import { MolarMassClient } from "./MolarMassClient";

export const metadata = createToolMetadata("molar-mass-calc");

export default function MolarMassPage() {
  return <MolarMassClient />;
}
