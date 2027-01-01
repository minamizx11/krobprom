import { createToolMetadata } from "@/lib/toolMetadata";
import { MonthlyCarCostClient } from "./MonthlyCarCostClient";

export const metadata = createToolMetadata("monthly-car-cost");

export default function MonthlyCarCostPage() {
  return <MonthlyCarCostClient />;
}
