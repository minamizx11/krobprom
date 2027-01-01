import { createToolMetadata } from "@/lib/toolMetadata";
import { InternshipLetterClient } from "./InternshipLetterClient";

export const metadata = createToolMetadata("internship-letter");

export default function InternshipLetterPage() {
  return <InternshipLetterClient />;
}
