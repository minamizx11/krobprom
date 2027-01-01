import { createToolMetadata } from "@/lib/toolMetadata";
import { GradeNeededClient } from "./GradeNeededClient";

export const metadata = createToolMetadata("grade-needed");

export default function GradeNeededPage() {
  return <GradeNeededClient />;
}
