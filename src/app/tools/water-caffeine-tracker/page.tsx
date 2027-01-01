import { createToolMetadata } from "@/lib/toolMetadata";
import { WaterCaffeineTrackerClient } from "./WaterCaffeineTrackerClient";

export const metadata = createToolMetadata("water-caffeine-tracker");

export default function WaterCaffeineTrackerPage() {
  return <WaterCaffeineTrackerClient />;
}
