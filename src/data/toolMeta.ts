import type { ToolItem } from "./tools";

export type ToolCategory =
  | "docs-gov"
  | "rights-consumer"
  | "finance-life"
  | "media-files"
  | "work-study";

export interface ToolCategoryMeta {
  id: ToolCategory;
  label: string;
  shortLabel: string;
  description: string;
}

export const TOOL_COUNT = 1000;

export const TOOL_CATEGORIES: ToolCategoryMeta[] = [
  {
    id: "docs-gov",
    label: "เอกสาร & ราชการ",
    shortLabel: "เอกสาร & ราชการ",
    description: "เตรียมสำเนาบัตรและเอกสารติดต่อหน่วยงานรัฐให้ครบจบในรอบเดียว",
  },
  {
    id: "rights-consumer",
    label: "สิทธิ & คุ้มครองผู้บริโภค",
    shortLabel: "สิทธิ & ผู้บริโภค",
    description: "เช็กสิทธิพื้นฐาน สัญญาเช่าหอพัก และตรวจความน่าเชื่อถือก่อนโอนเงิน",
  },
  {
    id: "finance-life",
    label: "การเงิน & วางแผนชีวิต",
    shortLabel: "การเงิน & วางแผน",
    description: "คำนวณค่าไฟเทียบมิเตอร์ TOU วางแผนวันลาหยุดยาว และหารบิลพร้อมเพย์",
  },
  {
    id: "media-files",
    label: "รูปภาพ & ไฟล์",
    shortLabel: "รูปภาพ & ไฟล์",
    description: "จัดการไฟล์ PDF แปลง/ย่อรูปหลายใบ ล้างพิกัด GPS และสร้าง QR Code",
  },
  {
    id: "work-study",
    label: "ทำงาน & การเรียน",
    shortLabel: "ทำงาน & การเรียน",
    description: "เครื่องมือช่วยทำงาน วิจัย นักศึกษา แปลงข้อความ และวางแผนชีวิตประจำวัน",
  },
];

const CATEGORY_LABEL_LOOKUP: Record<ToolCategory, string> = {
  "docs-gov": "เอกสาร & ราชการ",
  "rights-consumer": "สิทธิ & คุ้มครองผู้บริโภค",
  "finance-life": "การเงิน & วางแผนชีวิต",
  "media-files": "รูปภาพ & ไฟล์",
  "work-study": "ทำงาน & การเรียน",
};

export function getCategoryLabel(category: ToolCategory): string {
  return CATEGORY_LABEL_LOOKUP[category] ?? "เครื่องมือทั่วไป";
}

export interface IndexedToolItem {
  tool: ToolItem;
  searchText: string;
}

let cachedToolsPromise: Promise<ToolItem[]> | null = null;
let cachedIndexPromise: Promise<IndexedToolItem[]> | null = null;

/**
 * Lazily loads the full 1,000-tool catalog chunk so initial page paint and
 * hydration stay fast (< 200 KB gzipped). Cached in memory after first load.
 */
export function loadAllTools(): Promise<ToolItem[]> {
  if (!cachedToolsPromise) {
    cachedToolsPromise = import("./tools").then((mod) => mod.TOOLS);
  }
  return cachedToolsPromise;
}

/**
 * Lazily loads and pre-indexes all 1,000 tools into lowercase search strings
 * once so subsequent keystrokes filter in < 1ms without repeated toLowerCase().
 */
export function loadIndexedTools(): Promise<IndexedToolItem[]> {
  if (!cachedIndexPromise) {
    cachedIndexPromise = loadAllTools().then((tools) =>
      tools.map((tool) => ({
        tool,
        searchText: [
          tool.name,
          tool.shortName,
          tool.tagline,
          tool.description,
          getCategoryLabel(tool.category),
          ...tool.keywords,
        ]
          .join(" ")
          .toLowerCase(),
      }))
    );
  }
  return cachedIndexPromise;
}
