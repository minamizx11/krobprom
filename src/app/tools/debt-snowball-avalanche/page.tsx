import { createToolMetadata } from "@/lib/toolMetadata";
import { DebtSnowballAvalancheClient } from "./DebtSnowballAvalancheClient";

export const metadata = createToolMetadata("debt-snowball-avalanche");

export default function DebtSnowballAvalanchePage() {
  return <DebtSnowballAvalancheClient />;
}
