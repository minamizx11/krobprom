import { createToolMetadata } from "@/lib/toolMetadata";
import { StudentBudgetClient } from "./StudentBudgetClient";

export const metadata = createToolMetadata("student-budget");

export default function StudentBudgetPage() {
  return <StudentBudgetClient />;
}
