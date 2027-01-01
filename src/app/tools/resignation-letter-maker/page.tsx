import { createToolMetadata } from "@/lib/toolMetadata";
import { ResignationLetterMakerClient } from "./ResignationLetterMakerClient";

export const metadata = createToolMetadata("resignation-letter-maker");

export default function ResignationLetterMakerPage() {
  return <ResignationLetterMakerClient />;
}
