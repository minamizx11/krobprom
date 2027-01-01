import { createToolMetadata } from "@/lib/toolMetadata";
import { FreelanceContractMakerClient } from "./FreelanceContractMakerClient";

export const metadata = createToolMetadata("freelance-contract-maker");

export default function FreelanceContractMakerPage() {
  return <FreelanceContractMakerClient />;
}
