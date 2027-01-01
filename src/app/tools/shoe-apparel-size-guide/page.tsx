import { createToolMetadata } from "@/lib/toolMetadata";
import { ShoeApparelSizeGuideClient } from "./ShoeApparelSizeGuideClient";

export const metadata = createToolMetadata("shoe-apparel-size-guide");

export default function ShoeApparelSizeGuidePage() {
  return <ShoeApparelSizeGuideClient />;
}
