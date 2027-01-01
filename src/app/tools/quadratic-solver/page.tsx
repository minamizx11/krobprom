import { createToolMetadata } from "@/lib/toolMetadata";
import { QuadraticSolverClient } from "./QuadraticSolverClient";

export const metadata = createToolMetadata("quadratic-solver");

export default function QuadraticSolverPage() {
  return <QuadraticSolverClient />;
}
