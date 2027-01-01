import { createToolMetadata } from "@/lib/toolMetadata";
import { ExpenseClaimMakerClient } from "./ExpenseClaimMakerClient";

export const metadata = createToolMetadata("expense-claim-maker");

export default function ExpenseClaimMakerPage() {
  return <ExpenseClaimMakerClient />;
}
