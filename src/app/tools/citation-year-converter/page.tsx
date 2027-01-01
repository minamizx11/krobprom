import { createToolMetadata } from "@/lib/toolMetadata";
import { CitationYearConverterClient } from "./CitationYearConverterClient";

export const metadata = createToolMetadata("citation-year-converter");

export default function CitationYearConverterPage() {
  return <CitationYearConverterClient />;
}
