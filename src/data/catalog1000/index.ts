import {
  universalSpecToToolItem,
  type UniversalToolSpec,
} from "@/lib/universalEngine";
import type { ToolItem } from "@/data/tools";
import { STUDENT_TOOLS } from "./studentPack";
import { WORK_TOOLS } from "./workPack";

export const UNIVERSAL_TOOLS: UniversalToolSpec[] = [
  ...STUDENT_TOOLS,
  ...WORK_TOOLS,
];

export const UNIVERSAL_TOOLS_MAP: ReadonlyMap<string, UniversalToolSpec> =
  new Map(UNIVERSAL_TOOLS.map((spec) => [spec.slug, spec]));

export const UNIVERSAL_SLUGS_SET: ReadonlySet<string> = new Set(
  UNIVERSAL_TOOLS.map((spec) => spec.slug)
);

export const UNIVERSAL_TOOL_ITEMS: ToolItem[] = UNIVERSAL_TOOLS.map(
  universalSpecToToolItem
);

export function getUniversalToolBySlug(
  slug: string
): UniversalToolSpec | undefined {
  return UNIVERSAL_TOOLS_MAP.get(slug);
}

export { STUDENT_TOOLS, WORK_TOOLS };
