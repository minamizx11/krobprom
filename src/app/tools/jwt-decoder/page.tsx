import { createToolMetadata } from "@/lib/toolMetadata";
import { JwtDecoderClient } from "./JwtDecoderClient";

export const metadata = createToolMetadata("jwt-decoder");

export default function JwtDecoderPage() {
  return <JwtDecoderClient />;
}
