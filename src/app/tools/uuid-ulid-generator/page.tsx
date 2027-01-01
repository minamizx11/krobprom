import { createToolMetadata } from "@/lib/toolMetadata";
import { UuidUlidGeneratorClient } from "./UuidUlidGeneratorClient";

export const metadata = createToolMetadata("uuid-ulid-generator");

export default function UuidUlidGeneratorPage() {
  return <UuidUlidGeneratorClient />;
}
