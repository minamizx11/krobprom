import { createToolMetadata } from "@/lib/toolMetadata";
import { TcasRankHelperClient } from "./TcasRankHelperClient";

export const metadata = createToolMetadata("tcas-rank-helper");

export default function TcasRankHelperPage() {
  return <TcasRankHelperClient />;
}
