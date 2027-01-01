import { createToolMetadata } from "@/lib/toolMetadata";
import { LectureSpeedCalcClient } from "./LectureSpeedCalcClient";

export const metadata = createToolMetadata("lecture-speed-calc");

export default function LectureSpeedCalcPage() {
  return <LectureSpeedCalcClient />;
}
