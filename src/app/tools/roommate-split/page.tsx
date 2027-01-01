import { createToolMetadata } from "@/lib/toolMetadata";
import { RoommateSplitClient } from "./RoommateSplitClient";

export const metadata = createToolMetadata("roommate-split");

export default function RoommateSplitPage() {
  return <RoommateSplitClient />;
}
