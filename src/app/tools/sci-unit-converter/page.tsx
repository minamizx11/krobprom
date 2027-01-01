import { createToolMetadata } from "@/lib/toolMetadata";
import { SciUnitConverterClient } from "./SciUnitConverterClient";

export const metadata = createToolMetadata("sci-unit-converter");

export default function SciUnitConverterPage() {
  return <SciUnitConverterClient />;
}
