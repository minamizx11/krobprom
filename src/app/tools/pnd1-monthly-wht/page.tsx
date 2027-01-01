import { createToolMetadata } from "@/lib/toolMetadata";
import { Pnd1MonthlyWhtClient } from "./Pnd1MonthlyWhtClient";

export const metadata = createToolMetadata("pnd1-monthly-wht");

export default function Pnd1MonthlyWhtPage() {
  return <Pnd1MonthlyWhtClient />;
}
