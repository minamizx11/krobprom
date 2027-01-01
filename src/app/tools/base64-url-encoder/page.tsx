import { createToolMetadata } from "@/lib/toolMetadata";
import { Base64UrlEncoderClient } from "./Base64UrlEncoderClient";

export const metadata = createToolMetadata("base64-url-encoder");

export default function Base64UrlEncoderPage() {
  return <Base64UrlEncoderClient />;
}
