import { createToolMetadata } from "@/lib/toolMetadata";
import { JobOfferCompareClient } from "./JobOfferCompareClient";

export const metadata = createToolMetadata("job-offer-compare");

export default function JobOfferComparePage() {
  return <JobOfferCompareClient />;
}
