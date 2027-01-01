import { createToolMetadata } from "@/lib/toolMetadata";
import { MeetingAgendaBuilderClient } from "./MeetingAgendaBuilderClient";

export const metadata = createToolMetadata("meeting-agenda-builder");

export default function MeetingAgendaBuilderPage() {
  return <MeetingAgendaBuilderClient />;
}
