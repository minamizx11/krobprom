import { createToolMetadata } from "@/lib/toolMetadata";
import { RentVsBuyHomeClient } from "./RentVsBuyHomeClient";

export const metadata = createToolMetadata("rent-vs-buy-home");

export default function RentVsBuyHomePage() {
  return <RentVsBuyHomeClient />;
}
