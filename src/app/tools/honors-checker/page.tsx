import { createToolMetadata } from "@/lib/toolMetadata";
import { HonorsCheckerClient } from "./HonorsCheckerClient";

export const metadata = createToolMetadata("honors-checker");

export default function HonorsCheckerPage() {
  return <HonorsCheckerClient />;
}
