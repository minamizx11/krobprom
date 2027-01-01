import { createToolMetadata } from "@/lib/toolMetadata";
import { FreelanceHourlyRateClient } from "./FreelanceHourlyRateClient";

export const metadata = createToolMetadata("freelance-hourly-rate");

export default function FreelanceHourlyRatePage() {
  return <FreelanceHourlyRateClient />;
}
