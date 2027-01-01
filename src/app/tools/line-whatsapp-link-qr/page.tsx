import { createToolMetadata } from "@/lib/toolMetadata";
import { LineWhatsappLinkQrClient } from "./LineWhatsappLinkQrClient";

export const metadata = createToolMetadata("line-whatsapp-link-qr");

export default function LineWhatsappLinkQrPage() {
  return <LineWhatsappLinkQrClient />;
}
