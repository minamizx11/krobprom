import { createToolMetadata } from "@/lib/toolMetadata";
import { InternshipHoursClient } from "./InternshipHoursClient";

export const metadata = createToolMetadata("internship-hours");

export default function InternshipHoursPage() {
  return <InternshipHoursClient />;
}
