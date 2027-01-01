import { createToolMetadata } from "@/lib/toolMetadata";
import { StudyTimetableClient } from "./StudyTimetableClient";

export const metadata = createToolMetadata("study-timetable");

export default function StudyTimetablePage() {
  return <StudyTimetableClient />;
}
