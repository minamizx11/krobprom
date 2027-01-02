import type {
  ChecklistConfig,
  ConverterConfig,
  FormulaConfig,
  FormulaField,
  FormulaKernel,
  ScorecardConfig,
  TemplateConfig,
  TextUtilityConfig,
  UniversalToolSpec,
} from "@/lib/universalEngine";
import type { ToolCategory, ToolItem } from "@/data/tools";

type IconName = ToolItem["iconName"];

const STU_FIN_DISCLAIMER =
  "ตัวเลขเป็นการคำนวณประมาณการตามสูตรมาตรฐานเพื่อช่วยวางแผนเบื้องต้น ยอดจริงอาจต่างตามประกาศสถาบันหรือเงื่อนไขล่าสุด";
const STU_HEALTH_DISCLAIMER =
  "ผลลัพธ์เป็นการประเมินเบื้องต้นเพื่อการดูแลสุขภาพทั่วไป ไม่ใช่การวินิจฉัยทางการแพทย์ หากมีอาการผิดปกติควรปรึกษาแพทย์ผู้เชี่ยวชาญ";

function makeFormulaTool(
  slug: string,
  name: string,
  shortName: string,
  tagline: string,
  category: ToolCategory,
  iconName: IconName,
  kernel: FormulaKernel,
  formulaText: string,
  fields: FormulaField[],
  resultLabel: string,
  resultUnit: string,
  keywords: string[],
  params?: Record<string, number | string>,
  disclaimer?: string
): UniversalToolSpec {
  const config: FormulaConfig = {
    kind: "formula",
    kernel,
    formulaText,
    fields,
    params,
    resultLabel,
    resultUnit,
    secondaryLabel: "ค่าประกอบ / เปรียบเทียบ",
    tertiaryLabel: "สรุปเกณฑ์ / เผื่อความคลาดเคลื่อน",
  };
  return {
    slug,
    name,
    shortName,
    tagline,
    description: `${tagline} คำนวณสดบนเบราว์เซอร์ทันทีพร้อมสูตรอ้างอิงและปุ่มคัดลอกสรุปผลสำหรับวัยเรียนและนักศึกษา`,
    category,
    audience: "student",
    iconName,
    keywords: [...keywords, "วัยเรียน", "นักศึกษา", "คำนวณเรียน"],
    highlights: ["คำนวณสดทันทีในเครื่อง", "แสดงสูตรอ้างอิงชัดเจน", "คัดลอกผลลงรายงานได้"],
    disclaimer,
    config,
  };
}

function makeConverterTool(
  slug: string,
  name: string,
  shortName: string,
  tagline: string,
  iconName: IconName,
  defaultValue: number,
  units: ConverterConfig["units"],
  keywords: string[],
  disclaimer?: string
): UniversalToolSpec {
  return {
    slug,
    name,
    shortName,
    tagline,
    description: `${tagline} แปลงหน่วยไป-กลับได้ทันทีพร้อมตารางเปรียบเทียบทุกหน่วยในหน้าเดียวสำหรับงานเรียนและห้องแล็บ`,
    category: "work-study",
    audience: "student",
    iconName,
    keywords: [...keywords, "แปลงหน่วย", "วัยเรียน"],
    highlights: ["แปลงหน่วยไป-กลับทันที", "ตารางเทียบทุกหน่วยพร้อมกัน", "รองรับงานแล็บและการบ้าน"],
    disclaimer,
    config: {
      kind: "converter",
      defaultValue,
      defaultFrom: units[0].id,
      defaultTo: units[1]?.id ?? units[0].id,
      units,
    },
  };
}

function makeTemplateTool(
  slug: string,
  name: string,
  shortName: string,
  tagline: string,
  category: ToolCategory,
  iconName: IconName,
  fields: TemplateConfig["fields"],
  templateBody: string,
  keywords: string[]
): UniversalToolSpec {
  return {
    slug,
    name,
    shortName,
    tagline,
    description: `${tagline} กรอกข้อมูลแล้วได้โครงร่างภาษาไทย/อังกฤษที่สุภาพเป็นทางการ พร้อมคัดลอกหรือดาวน์โหลดไฟล์ .txt ทันที`,
    category,
    audience: "student",
    iconName,
    keywords: [...keywords, "แบบฟอร์ม", "วัยเรียน", "นักศึกษา"],
    highlights: ["สร้างข้อความพร้อมใช้ทันที", "คัดลอกหรือโหลด .txt ได้", "ไม่อัปโหลดข้อมูลส่วนตัว"],
    config: {
      kind: "template",
      fields,
      templateBody,
      fileNamePrefix: slug,
    },
  };
}

function makeChecklistTool(
  slug: string,
  name: string,
  shortName: string,
  tagline: string,
  category: ToolCategory,
  iconName: IconName,
  groups: ChecklistConfig["groups"],
  keywords: string[]
): UniversalToolSpec {
  return {
    slug,
    name,
    shortName,
    tagline,
    description: `${tagline} ติ๊กตรวจความพร้อมทีละข้อ แยกสถานะผ่าน/ต้องแก้ไข พร้อมสรุปรายงานคัดลอกส่งเพื่อนหรืออาจารย์ได้`,
    category,
    audience: "student",
    iconName,
    keywords: [...keywords, "เช็กลิสต์", "วัยเรียน"],
    highlights: ["ติ๊กแยกสถานะ ผ่าน / ต้องแก้", "แถบความคืบหน้าเรียลไทม์", "คัดลอกสรุปรายการได้"],
    config: {
      kind: "checklist",
      groups,
    },
  };
}

function makeScorecardTool(
  slug: string,
  name: string,
  shortName: string,
  tagline: string,
  iconName: IconName,
  criteria: ScorecardConfig["criteria"],
  highAdvice: string,
  midAdvice: string,
  lowAdvice: string,
  keywords: string[],
  disclaimer?: string
): UniversalToolSpec {
  return {
    slug,
    name,
    shortName,
    tagline,
    description: `${tagline} ประเมินคะแนนแบบถ่วงน้ำหนัก 1–5 เพื่อดูจุดแข็ง จุดที่ควรรีบปรับ และแผนพัฒนาต่อทันที`,
    category: "work-study",
    audience: "student",
    iconName,
    keywords: [...keywords, "แบบประเมิน", "วัยเรียน"],
    highlights: ["คิดคะแนนถ่วงน้ำหนักอัตโนมัติ", "สรุประดับความพร้อมทันที", "แนะนำแนวทางพัฒนาต่อ"],
    disclaimer,
    config: {
      kind: "scorecard",
      criteria,
      highAdvice,
      midAdvice,
      lowAdvice,
    },
  };
}

function makeTextTool(
  slug: string,
  name: string,
  shortName: string,
  tagline: string,
  iconName: IconName,
  mode: TextUtilityConfig["mode"],
  inputLabel: string,
  sampleInput: string,
  outputLabel: string,
  keywords: string[]
): UniversalToolSpec {
  return {
    slug,
    name,
    shortName,
    tagline,
    description: `${tagline} ประมวลผลข้อความในเบราว์เซอร์ทันที ไม่ส่งข้อมูลขึ้นเซิร์ฟเวอร์ เหมาะสำหรับรายงานและการบ้าน`,
    category: "work-study",
    audience: "student",
    iconName,
    keywords: [...keywords, "จัดการข้อความ", "วัยเรียน"],
    highlights: ["ประมวลผลทันทีในเครื่อง", "มีตัวอย่างให้กดลองใช้", "คัดลอกผลลัพธ์ได้ในคลิกเดียว"],
    config: {
      kind: "text-utility",
      mode,
      inputLabel,
      inputPlaceholder: "พิมพ์หรือวางข้อความที่นี่...",
      sampleInput,
      outputLabel,
    },
  };
}

// ============================================================================
// 1. คณิตศาสตร์ สถิติ และเรขาคณิต (50 เครื่องมือ)
// ============================================================================
const MATH_TOPICS: Array<{
  id: string;
  name: string;
  short: string;
  tag: string;
  kernel: FormulaKernel;
  formula: string;
  f: [string, string, number, number?][];
  resLabel: string;
  resUnit: string;
  params?: Record<string, number | string>;
}> = [
  { id: "stu-math-triangle-area", name: "คำนวณพื้นที่สามเหลี่ยม", short: "พื้นที่สามเหลี่ยม", tag: "คำนวณพื้นที่สามเหลี่ยมจากความยาวฐานและความสูง", kernel: "science_law", formula: "Area = 0.5 × ฐาน × สูง", f: [["ฐาน", "ซม.", 10], ["ความสูง", "ซม.", 8]], resLabel: "พื้นที่สามเหลี่ยม", resUnit: "ตร.ซม.", params: { k: 0.5, pa: 1, pb: 1, pc: 0 } },
  { id: "stu-math-circle-area", name: "คำนวณพื้นที่วงกลม", short: "พื้นที่วงกลม", tag: "คำนวณพื้นที่วงกลมจากรัศมี (πr²)", kernel: "science_law", formula: "Area = π × r²", f: [["รัศมี (r)", "ซม.", 7], ["จำนวนวง", "วง", 1]], resLabel: "พื้นที่วงกลม", resUnit: "ตร.ซม.", params: { k: 3.14159265, pa: 2, pb: 1, pc: 0 } },
  { id: "stu-math-circle-circumference", name: "คำนวณเส้นรอบวงกลม", short: "เส้นรอบวงกลม", tag: "คำนวณความยาวเส้นรอบวงจากรัศมี (2πr)", kernel: "science_law", formula: "C = 2 × π × r", f: [["รัศมี (r)", "ซม.", 7], ["จำนวนรอบ", "รอบ", 1]], resLabel: "เส้นรอบวง", resUnit: "ซม.", params: { k: 6.2831853, pa: 1, pb: 1, pc: 0 } },
  { id: "stu-math-cylinder-volume", name: "คำนวณปริมาตรทรงกระบอก", short: "ปริมาตรทรงกระบอก", tag: "คำนวณปริมาตรทรงกระบอกจากรัศมีและความสูง (πr²h)", kernel: "science_law", formula: "V = π × r² × h", f: [["รัศมี (r)", "ซม.", 5], ["ความสูง (h)", "ซม.", 12]], resLabel: "ปริมาตร", resUnit: "ลบ.ซม.", params: { k: 3.14159265, pa: 2, pb: 1, pc: 0 } },
  { id: "stu-math-cone-volume", name: "คำนวณปริมาตรทรงกรวย", short: "ปริมาตรทรงกรวย", tag: "คำนวณปริมาตรกรวยกลมจากรัศมีและความสูง (⅓πr²h)", kernel: "science_law", formula: "V = (1/3) × π × r² × h", f: [["รัศมีฐาน (r)", "ซม.", 6], ["ความสูง (h)", "ซม.", 10]], resLabel: "ปริมาตรกรวย", resUnit: "ลบ.ซม.", params: { k: 1.04719755, pa: 2, pb: 1, pc: 0 } },
  { id: "stu-math-sphere-volume", name: "คำนวณปริมาตรทรงกลม", short: "ปริมาตรทรงกลม", tag: "คำนวณปริมาตรทรงกลมจากรัศมี (4/3 × πr³)", kernel: "science_law", formula: "V = (4/3) × π × r³", f: [["รัศมี (r)", "ซม.", 5], ["จำนวนลูก", "ลูก", 1]], resLabel: "ปริมาตรทรงกลม", resUnit: "ลบ.ซม.", params: { k: 4.1887902, pa: 3, pb: 1, pc: 0 } },
  { id: "stu-math-sphere-surface", name: "คำนวณพื้นที่ผิวทรงกลม", short: "พื้นที่ผิวทรงกลม", tag: "คำนวณพื้นที่ผิวทรงกลมจากรัศมี (4πr²)", kernel: "science_law", formula: "A = 4 × π × r²", f: [["รัศมี (r)", "ซม.", 5], ["จำนวนลูก", "ลูก", 1]], resLabel: "พื้นที่ผิว", resUnit: "ตร.ซม.", params: { k: 12.5663706, pa: 2, pb: 1, pc: 0 } },
  { id: "stu-math-prism-volume", name: "คำนวณปริมาตรปริซึมสี่เหลี่ยม", short: "ปริมาตรปริซึม", tag: "คำนวณปริมาตรทรงสี่เหลี่ยมมุมฉากจากพื้นที่ฐานและความสูง", kernel: "science_law", formula: "V = พื้นที่ฐาน × สูง", f: [["พื้นที่ฐาน", "ตร.ซม.", 24], ["ความสูง", "ซม.", 10]], resLabel: "ปริมาตรปริซึม", resUnit: "ลบ.ซม.", params: { k: 1, pa: 1, pb: 1, pc: 0 } },
  { id: "stu-math-pyramid-volume", name: "คำนวณปริมาตรพีระมิด", short: "ปริมาตรพีระมิด", tag: "คำนวณปริมาตรพีระมิดจากพื้นที่ฐานและความสูงตรง", kernel: "science_law", formula: "V = (1/3) × พื้นที่ฐาน × สูง", f: [["พื้นที่ฐาน", "ตร.ซม.", 36], ["ความสูงตรง", "ซม.", 9]], resLabel: "ปริมาตรพีระมิด", resUnit: "ลบ.ซม.", params: { k: 0.3333333, pa: 1, pb: 1, pc: 0 } },
  { id: "stu-math-trapezoid-area", name: "คำนวณพื้นที่สี่เหลี่ยมคางหมู", short: "พื้นที่คางหมู", tag: "คำนวณพื้นที่สี่เหลี่ยมคางหมูจากผลบวกด้านคู่ขนานและความสูง", kernel: "science_law", formula: "A = 0.5 × ผลบวกด้านคู่ขนาน × สูง", f: [["ผลบวกด้านคู่ขนาน", "ซม.", 16], ["ความสูง", "ซม.", 5]], resLabel: "พื้นที่คางหมู", resUnit: "ตร.ซม.", params: { k: 0.5, pa: 1, pb: 1, pc: 0 } },
  { id: "stu-math-rhombus-area", name: "คำนวณพื้นที่สี่เหลี่ยมขนมเปียกปูน", short: "พื้นที่ขนมเปียกปูน", tag: "คำนวณพื้นที่จากผลคูณเส้นทแยงมุมทั้งสอง", kernel: "science_law", formula: "A = 0.5 × d₁ × d₂", f: [["เส้นทแยงมุม d₁", "ซม.", 12], ["เส้นทแยงมุม d₂", "ซม.", 8]], resLabel: "พื้นที่", resUnit: "ตร.ซม.", params: { k: 0.5, pa: 1, pb: 1, pc: 0 } },
  { id: "stu-math-ellipse-area", name: "คำนวณพื้นที่วงรี (Ellipse)", short: "พื้นที่วงรี", tag: "คำนวณพื้นที่วงรีจากกึ่งแกนเอก (a) และกึ่งแกนโท (b)", kernel: "science_law", formula: "A = π × a × b", f: [["กึ่งแกนเอก (a)", "ซม.", 8], ["กึ่งแกนโท (b)", "ซม.", 5]], resLabel: "พื้นที่วงรี", resUnit: "ตร.ซม.", params: { k: 3.14159265, pa: 1, pb: 1, pc: 0 } },
  { id: "stu-math-cube-volume", name: "คำนวณปริมาตรลูกบาศก์", short: "ปริมาตรลูกบาศก์", tag: "คำนวณปริมาตรลูกบาศก์จากความยาวด้าน (a³)", kernel: "science_law", formula: "V = a³", f: [["ความยาวด้าน (a)", "ซม.", 6], ["จำนวนกล่อง", "กล่อง", 1]], resLabel: "ปริมาตร", resUnit: "ลบ.ซม.", params: { k: 1, pa: 3, pb: 1, pc: 0 } },
  { id: "stu-math-cube-surface", name: "คำนวณพื้นที่ผิวลูกบาศก์", short: "พื้นที่ผิวลูกบาศก์", tag: "คำนวณพื้นที่ผิวรวม 6 ด้านของลูกบาศก์ (6a²)", kernel: "science_law", formula: "A = 6 × a²", f: [["ความยาวด้าน (a)", "ซม.", 6], ["จำนวนกล่อง", "กล่อง", 1]], resLabel: "พื้นที่ผิวรวม", resUnit: "ตร.ซม.", params: { k: 6, pa: 2, pb: 1, pc: 0 } },
  { id: "stu-math-sector-area", name: "คำนวณพื้นที่เซกเตอร์วงกลม", short: "พื้นที่เซกเตอร์", tag: "คำนวณพื้นที่เสี้ยววงกลมจากรัศมีและมุมองศา", kernel: "science_law", formula: "A = (θ / 360) × π × r²", f: [["รัศมี (r)", "ซม.", 10], ["มุม (θ)", "องศา", 90]], resLabel: "พื้นที่เซกเตอร์", resUnit: "ตร.ซม.", params: { k: 0.00872665, pa: 2, pb: 1, pc: 0 } },
  { id: "stu-math-arc-length", name: "คำนวณความยาวส่วนโค้งวงกลม", short: "ความยาวส่วนโค้ง", tag: "คำนวณความยาวส่วนโค้ง (Arc Length) จากรัศมีและมุมองศา", kernel: "science_law", formula: "L = (θ / 360) × 2πr", f: [["รัศมี (r)", "ซม.", 10], ["มุม (θ)", "องศา", 60]], resLabel: "ความยาวส่วนโค้ง", resUnit: "ซม.", params: { k: 0.01745329, pa: 1, pb: 1, pc: 0 } },
  { id: "stu-math-percent-score", name: "คำนวณร้อยละคะแนนสอบ", short: "ร้อยละคะแนนสอบ", tag: "แปลงคะแนนสอบดิบเป็นเปอร์เซ็นต์และตรวจเกณฑ์ผ่าน", kernel: "ratio_pct", formula: "% = (คะแนนที่ได้ / คะแนนเต็ม) × 100", f: [["คะแนนที่ได้", "คะแนน", 42], ["คะแนนเต็ม", "คะแนน", 50]], resLabel: "คิดเป็นร้อยละ", resUnit: "คะแนน" },
  { id: "stu-math-percent-error", name: "คำนวณเปอร์เซ็นต์ความคลาดเคลื่อนแล็บ", short: "% ความคลาดเคลื่อนแล็บ", tag: "คำนวณ Percentage Error ระหว่างค่าทดลองกับค่าทฤษฎี", kernel: "ratio_pct", formula: "%Error = (|ค่าคลาดเคลื่อน| / ค่าทฤษฎี) × 100", f: [["ผลต่างค่าทดลองกับทฤษฎี", "หน่วย", 0.3], ["ค่าตามทฤษฎี", "หน่วย", 9.8]], resLabel: "ความคลาดเคลื่อน", resUnit: "หน่วย" },
  { id: "stu-math-percent-yield", name: "คำนวณร้อยละผลได้ (Percent Yield)", short: "% ผลได้เคมี", tag: "คำนวณ Percent Yield ในการทดลองเคมีจากผลได้จริงและทฤษฎี", kernel: "ratio_pct", formula: "%Yield = (ผลได้จริง / ผลได้ทฤษฎี) × 100", f: [["ผลได้จริง (Actual)", "กรัม", 18.5], ["ผลได้ทฤษฎี (Theoretical)", "กรัม", 22]], resLabel: "Percent Yield", resUnit: "กรัม" },
  { id: "stu-math-ratio-scale", name: "คำนวณมาตราส่วนแผนที่และโมเดล", short: "มาตราส่วนโมเดล", tag: "คำนวณระยะจริงหรือขนาดโมเดลจากมาตราส่วน 1 : N", kernel: "science_law", formula: "ระยะจริง = ระยะในแบบ × มาตราส่วน", f: [["ระยะในแบบ", "ซม.", 12], ["ตัวคูณมาตราส่วน (N)", "เท่า", 100]], resLabel: "ระยะจริง", resUnit: "ซม.", params: { k: 1, pa: 1, pb: 1, pc: 0 } },
  { id: "stu-math-weighted-exam", name: "คำนวณคะแนนรวมถ่วงน้ำหนัก 4 ส่วน", short: "คะแนนรวมถ่วงน้ำหนัก", tag: "รวมคะแนนเก็บ มิดเทอม ปลายภาค และงานกลุ่มตามสัดส่วน", kernel: "weighted_avg", formula: "คะแนนรวม = Σ(คะแนน × น้ำหนัก) / Σน้ำหนัก", f: [["คะแนนเก็บ (20%)", "คะแนน", 85, 20], ["มิดเทอม (30%)", "คะแนน", 74, 30], ["โครงงาน (20%)", "คะแนน", 88, 20], ["ปลายภาค (30%)", "คะแนน", 78, 30]], resLabel: "คะแนนเฉลี่ยรวม", resUnit: "คะแนน", params: { maxScale: 100 } },
  { id: "stu-math-zscore-simple", name: "คำนวณค่ามาตรฐาน Z-Score", short: "คำนวณ Z-Score", tag: "คำนวณค่า Z-Score เพื่อเทียบตำแหน่งคะแนนกับค่าเฉลี่ยห้อง", kernel: "science_law", formula: "Z = (X - μ) / σ", f: [["ผลต่างคะแนน (X - μ)", "คะแนน", 12], ["ส่วนเบี่ยงเบนมาตรฐาน (σ)", "คะแนน", 8]], resLabel: "ค่า Z-Score", resUnit: "SD", params: { k: 1, pa: 1, pb: 0, pc: 1 } },
  { id: "stu-math-standard-error", name: "คำนวณความคลาดเคลื่อนมาตรฐาน (SE)", short: "Standard Error (SE)", tag: "คำนวณ Standard Error ของค่าเฉลี่ยจาก SD และจำนวนกลุ่มตัวอย่าง", kernel: "science_law", formula: "SE = SD / √n", f: [["ส่วนเบี่ยงเบนมาตรฐาน (SD)", "หน่วย", 12], ["จำนวนตัวอย่าง (n)", "คน", 36]], resLabel: "Standard Error", resUnit: "หน่วย", params: { k: 1, pa: 1, pb: 0, pc: 0.5 } },
  { id: "stu-math-variance-from-sd", name: "คำนวณความแปรปรวน (Variance) จาก SD", short: "ความแปรปรวน (σ²)", tag: "แปลงส่วนเบี่ยงเบนมาตรฐานเป็นความแปรปรวนสำหรับงานสถิติ", kernel: "science_law", formula: "Variance = SD²", f: [["ส่วนเบี่ยงเบนมาตรฐาน (SD)", "หน่วย", 4.5]], resLabel: "ความแปรปรวน (Variance)", resUnit: "หน่วย²", params: { k: 1, pa: 2, pb: 0, pc: 0 } },
  { id: "stu-math-probability-basic", name: "คำนวณความน่าจะเป็นพื้นฐาน P(E)", short: "ความน่าจะเป็น P(E)", tag: "คำนวณโอกาสเกิดเหตุการณ์จากจำนวนวิธีที่สนใจต่อวิธีทั้งหมด", kernel: "ratio_pct", formula: "P(E) = n(E) / n(S)", f: [["จำนวนวิธีที่สนใจ n(E)", "วิธี", 3], ["จำนวนวิธีทั้งหมด n(S)", "วิธี", 12]], resLabel: "ความน่าจะเป็น (%)", resUnit: "วิธี" },
  { id: "stu-math-slope-line", name: "คำนวณความชันเส้นตรง (Slope m)", short: "ความชันเส้นตรง", tag: "คำนวณความชันกราฟเส้นตรงจาก Δy และ Δx", kernel: "science_law", formula: "m = Δy / Δx", f: [["ผลต่างแกน Y (Δy)", "หน่วย", 15], ["ผลต่างแกน X (Δx)", "หน่วย", 5]], resLabel: "ความชัน (m)", resUnit: "", params: { k: 1, pa: 1, pb: 0, pc: 1 } },
  { id: "stu-math-compound-interest", name: "คำนวณดอกเบี้ยทบต้นคณิต ม.ปลาย", short: "ดอกเบี้ยทบต้น ม.ปลาย", tag: "คำนวณเงินรวมทบต้นตามบทเรียนคณิตศาสตร์การเงิน ม.5–ม.6", kernel: "compound_growth", formula: "A = P(1 + r/12)^(12t)", f: [["เงินต้น (P)", "บาท", 10000], ["ฝากเพิ่มต่อเดือน", "บาท", 500], ["อัตราดอกเบี้ยต่อปี", "%", 3], ["จำนวนปี (t)", "ปี", 4]], resLabel: "เงินรวมเมื่อครบกำหนด", resUnit: "บาท" },
  { id: "stu-math-simple-interest", name: "คำนวณดอกเบี้ยคงต้น (I = Prt)", short: "ดอกเบี้ยคงต้น Prt", tag: "คำนวณดอกเบี้ยคงต้นจากเงินต้น อัตราดอกเบี้ย และเวลา", kernel: "science_law", formula: "I = P × (r/100) × t", f: [["เงินต้น (P)", "บาท", 20000], ["อัตราดอกเบี้ยต่อปี (%)", "%", 5], ["ระยะเวลา (t)", "ปี", 1]], resLabel: "ดอกเบี้ยรวม", resUnit: "บาท", params: { k: 0.01, pa: 1, pb: 1, pc: -1 } },
  { id: "stu-math-speed-avg", name: "คำนวณอัตราเร็วเฉลี่ย (v = s/t)", short: "อัตราเร็วเฉลี่ย", tag: "คำนวณอัตราเร็วเฉลี่ยจากระยะทางทั้งหมดและเวลาที่ใช้", kernel: "rate_time", formula: "เวลา = ระยะทาง / อัตราเร็ว", f: [["ระยะทางทั้งหมด", "กม.", 120], ["อัตราเร็วเฉลี่ย", "กม./ชม.", 60], ["จำนวนช่วงเดินทาง", "ช่วง", 2]], resLabel: "เวลาที่ใช้เดินทาง", resUnit: "ชั่วโมง" },
  { id: "stu-math-work-rate", name: "คำนวณอัตราการทำงานร่วมกัน", short: "อัตราการทำงาน", tag: "คำนวณเวลาที่ต้องใช้เมื่อแบ่งงานตามอัตราการทำต่อชั่วโมง", kernel: "rate_time", formula: "เวลา = ปริมาณงาน / อัตราต่อชม.", f: [["ปริมาณงานทั้งหมด", "หน้า", 60], ["อัตราการทำต่อชั่วโมง", "หน้า/ชม.", 5], ["จำนวนวันทำงาน", "วัน", 6]], resLabel: "เวลารวมที่ต้องใช้", resUnit: "ชั่วโมง" },
  { id: "stu-math-gpa-credit-points", name: "คำนวณแต้มระดับคะแนนรวม (Grade Points)", short: "แต้มคะแนนหน่วยกิต", tag: "คำนวณผลรวมแต้มเกรดจากหน่วยกิตและเกรดเฉลี่ยที่คาดหวัง", kernel: "science_law", formula: "Grade Points = หน่วยกิต × GPA", f: [["จำนวนหน่วยกิตที่ลงทะเบียน", "หน่วยกิต", 18], ["เกรดเฉลี่ยที่คาดหวัง", "GPA", 3.5]], resLabel: "แต้มคะแนนสะสม", resUnit: "แต้ม", params: { k: 1, pa: 1, pb: 1, pc: 0 } },
  { id: "stu-math-attendance-quota", name: "คำนวณโควตาขาดเรียนได้สูงสุด (เกณฑ์ 80%)", short: "โควตาขาดเรียน 80%", tag: "คำนวณจำนวนคาบที่ขาดได้ไม่ให้ติด มส. ตามเกณฑ์เข้าเรียน 80%", kernel: "tax_split", formula: "เข้าเรียนขั้นต่ำ = คาบทั้งหมด × (100% - เกณฑ์ขาดได้%)", f: [["จำนวนคาบเรียนตลอดเทอม", "คาบ", 15], ["เกณฑ์ขาดได้สูงสุด (%)", "%", 20], ["คาบยกเลิก/หยุดพิเศษ", "คาบ", 0]], resLabel: "คาบที่ต้องเข้าเรียนขั้นต่ำ", resUnit: "คาบ" },
  { id: "stu-math-midterm-rescue", name: "คำนวณคะแนนปลายภาคที่ต้องทำให้ผ่านเกรดเป้า", short: "คะแนนปลายภาคที่ต้องทำ", tag: "วางแผนคะแนนไฟนอลที่ต้องเก็บเพิ่มเพื่อให้ถึงเกรดเป้าหมาย", kernel: "goal_planner", formula: "คะแนนที่ขาด = เป้าหมาย - คะแนนสะสมปัจจุบัน", f: [["คะแนนเกรดเป้าหมาย (เช่น A=80)", "คะแนน", 80], ["คะแนนเก็บ+มิดเทอมที่มี", "คะแนน", 48], ["จำนวนข้อสอบหลักที่เหลือ", "ชุด", 1]], resLabel: "คะแนนที่ต้องทำเพิ่ม", resUnit: "คะแนน" },
  { id: "stu-math-reading-pace", name: "คำนวณจำนวนหน้าหนังสือที่ต้องอ่านต่อวัน", short: "แผนอ่านหนังสือต่อวัน", tag: "แบ่งจำนวนหน้าตำราและชีทสรุปให้จบก่อนวันสอบแบบไม่ลน", kernel: "goal_planner", formula: "หน้าต่อวัน = (หน้าทั้งหมด - อ่านแล้ว) / วันคงเหลือ", f: [["จำนวนหน้าทั้งหมด", "หน้า", 240], ["อ่านจบแล้ว", "หน้า", 40], ["จำนวนวันก่อนสอบ", "วัน", 10]], resLabel: "ต้องอ่านเฉลี่ยวันละ", resUnit: "หน้า/วัน" },
  { id: "stu-math-video-lecture-time", name: "คำนวณเวลาดูคลิปเลกเชอร์ที่ความเร็ว 1.5x–2x", short: "เวลาดูคลิปเลกเชอร์", tag: "คำนวณเวลาจริงในการดูคลิปเรียนย้อนหลังเมื่อปรับสปีด", kernel: "rate_time", formula: "เวลาจริง = ความยาวคลิปรวม / ความเร็วเล่น", f: [["ความยาวคลิปรวม", "นาที", 180], ["ความเร็วเล่น (เช่น 1.5)", "เท่า", 1.5], ["จำนวนวันแบ่งดู", "วัน", 3]], resLabel: "เวลาดูจริงทั้งหมด", resUnit: "นาที" },
  { id: "stu-math-flashcard-quota", name: "คำนวณโควตาท่องศัพท์ต่อวันก่อนสอบ", short: "โควตาท่องศัพท์ต่อวัน", tag: "คำนวณจำนวนคำศัพท์ที่ต้องท่องต่อวันให้ครบคลังก่อนวันสอบ", kernel: "goal_planner", formula: "คำต่อวัน = (ศัพท์ทั้งหมด - จำได้แล้ว) / วันคงเหลือ", f: [["คลังศัพท์ทั้งหมด", "คำ", 1000], ["จำแม่นแล้ว", "คำ", 250], ["จำนวนวันก่อนสอบ", "วัน", 30]], resLabel: "ต้องท่องวันละ", resUnit: "คำ/วัน" },
  { id: "stu-math-problem-drill-pace", name: "คำนวณเวลาทำข้อสอบเฉลี่ยต่อข้อ", short: "เวลาทำข้อสอบต่อข้อ", tag: "คำนวณเวลาเฉลี่ยต่อข้อเพื่อบริหารเวลาในห้องสอบไม่ให้ทำไม่ทัน", kernel: "rate_time", formula: "นาที/ข้อ = เวลาสอบทั้งหมด / จำนวนข้อ", f: [["เวลาสอบทั้งหมด", "นาที", 90], ["จำนวนข้อสอบทั้งหมด", "ข้อ", 60], ["จำนวนพาร์ท", "พาร์ท", 3]], resLabel: "เวลาเฉลี่ยต่อข้อ", resUnit: "นาที/ข้อ" },
  { id: "stu-math-group-score-split", name: "คำนวณคะแนนส่วนแบ่งงานกลุ่มตามสัดส่วน", short: "แบ่งคะแนนงานกลุ่ม", tag: "ประเมินคะแนนงานกลุ่มและสัดส่วนความรับผิดชอบของสมาชิก", kernel: "ratio_pct", formula: "สัดส่วนงาน = (งานที่ทำ / งานทั้งหมด) × 100", f: [["จำนวนชิ้นงานที่รับผิดชอบ", "ส่วน", 3], ["ชิ้นงานทั้งหมดของกลุ่ม", "ส่วน", 10]], resLabel: "สัดส่วนความรับผิดชอบ", resUnit: "ส่วน" },
  { id: "stu-math-thesis-word-target", name: "คำนวณเป้าหมายเขียนรายงาน/วิทยานิพนธ์ต่อวัน", short: "เป้ารายงานต่อวัน", tag: "วางแผนจำนวนคำที่ต้องเขียนต่อวันให้ส่งเล่มทันกำหนด", kernel: "goal_planner", formula: "คำต่อวัน = (คำเป้าหมาย - เขียนแล้ว) / วันก่อนส่ง", f: [["จำนวนคำเป้าหมาย", "คำ", 5000], ["เขียนไปแล้ว", "คำ", 1200], ["จำนวนวันก่อนเดดไลน์", "วัน", 14]], resLabel: "ต้องเขียนวันละ", resUnit: "คำ/วัน" },
  { id: "stu-math-scholarship-gpa-gap", name: "คำนวณเกรดเทอมนี้เพื่อรักษาทุนการศึกษา", short: "เกรดรักษาทุน", tag: "เช็กว่าเทอมนี้ต้องทำ GPA เท่าไหร่เพื่อรักษาเกณฑ์ทุน", kernel: "weighted_avg", formula: "GPA สะสมคาดการณ์ = เฉลี่ยถ่วงน้ำหนักเกรดเก่าและใหม่", f: [["เกรดสะสมเดิม (GPAX)", "GPA", 3.15], ["เกรดที่คาดว่าจะได้เทอมนี้", "GPA", 3.65]], resLabel: "GPAX คาดการณ์ใหม่", resUnit: "GPA", params: { maxScale: 4 } },
  { id: "stu-math-honors-check", name: "คำนวณเกณฑ์เกียรตินิยมอันดับ 1 และ 2", short: "เช็กเกณฑ์เกียรตินิยม", tag: "ตรวจสอบระยะห่าง GPAX ปัจจุบันเทียบเกณฑ์เกียรตินิยม 3.50 / 3.25", kernel: "goal_planner", formula: "ส่วนต่าง = เกณฑ์เกียรตินิยม - GPAX ปัจจุบัน", f: [["เกณฑ์เกียรตินิยมเป้าหมาย", "GPA", 3.5], ["GPAX ปัจจุบัน", "GPA", 3.32], ["จำนวนเทอมที่เหลือ", "เทอม", 2]], resLabel: "ต้องขยับเพิ่มเฉลี่ยเทอมละ", resUnit: "GPA" },
  { id: "stu-math-credit-tuition", name: "คำนวณค่าลงทะเบียนเรียนรายหน่วยกิต", short: "ค่าลงทะเบียนหน่วยกิต", tag: "ประมาณการค่าเทอมจากค่าหน่วยกิตรวม ค่าบำรุงการศึกษา และค่าธรรมเนียมพื้นฐาน", kernel: "linear_sum", formula: "ค่าเทอมรวม = ค่าลงทะเบียนหน่วยกิตรวม + ค่าบำรุงการศึกษา + ค่าธรรมเนียมอื่น", f: [["ค่าลงทะเบียนรายหน่วยกิตรวม", "บาท", 9000], ["ค่าบำรุงการศึกษา/ห้องสมุด", "บาท", 3500], ["ค่าธรรมเนียมแล็บ/กิจกรรม", "บาท", 500]], resLabel: "ประมาณการค่าเทอมรวม", resUnit: "บาท", params: { divisor: 18 } },
  { id: "stu-math-dorm-bill-split", name: "คำนวณหารค่าเช่าหอ ค่าน้ำ ค่าไฟ กับรูมเมท", short: "หารค่าหอรูมเมท", tag: "สรุปยอดค่าหอพักรายเดือนและยอดหารต่อคนสำหรับนักศึกษา", kernel: "linear_sum", formula: "รวม = ค่าห้อง + ค่าไฟ + ค่าน้ำ + อินเทอร์เน็ต", f: [["ค่าเช่าห้องพัก", "บาท", 5500], ["ค่าไฟฟ้าเดือนนี้", "บาท", 1200], ["ค่าน้ำประปา", "บาท", 200], ["ค่าเน็ต/ส่วนกลาง", "บาท", 300]], resLabel: "ยอดค่าหอรวมทั้งหมด", resUnit: "บาท", params: { divisor: 2 } },
  { id: "stu-math-daily-allowance", name: "คำนวณงบค่าขนมรายวันของนักศึกษา", short: "งบค่าขนมรายวัน", tag: "หักค่าใช้จ่ายประจำแล้วหารงบค่ากินรายวันไม่ให้ช็อตปลายเดือน", kernel: "goal_planner", formula: "งบรายวัน = (รายรับเดือนนี้ - รายจ่ายคงที่) / จำนวนวัน", f: [["เงินค่าขนม/รายรับเดือนนี้", "บาท", 9000], ["ค่าหอ/ค่าเดินทางคงที่", "บาท", 3500], ["จำนวนวันในเดือน", "วัน", 30]], resLabel: "งบใช้จ่ายได้วันละ", resUnit: "บาท/วัน" },
  { id: "stu-math-parttime-wage", name: "คำนวณรายได้งานพาร์ทไทม์นักศึกษา", short: "รายได้พาร์ทไทม์", tag: "คำนวณรายได้รวมต่อเดือนจากค่าแรงรายชั่วโมงและจำนวนกะ", kernel: "energy_cost", formula: "รายได้ = ชม./วัน × วัน/เดือน × ค่าแรง/ชม.", f: [["จำนวนกะต่อวัน", "กะ", 1], ["ชั่วโมงทำงานต่อวัน", "ชม.", 5], ["จำนวนวันทำต่อเดือน", "วัน", 20], ["ค่าแรงต่อชั่วโมง", "บาท", 60]], resLabel: "รายได้พาร์ทไทม์ต่อเดือน", resUnit: "บาท", params: { scale: 1 } },
  { id: "stu-math-print-cost", name: "คำนวณค่าปริ้นต์ชีทและเข้าเล่มรายงาน", short: "ค่าปริ้นต์ชีทเรียน", tag: "ประมาณการค่าถ่ายเอกสาร ปริ้นต์สี-ขาวดำ และค่าเข้าเล่ม", kernel: "linear_sum", formula: "รวม = ค่าปริ้นต์ขาวดำ + ค่าปริ้นต์สี + ค่าเข้าเล่ม", f: [["ค่าปริ้นต์ขาว-ดำรวม", "บาท", 120], ["ค่าปริ้นต์สีรวม", "บาท", 80], ["ค่าเข้าเล่ม/ปกใส", "บาท", 45]], resLabel: "ค่าใช้จ่ายปริ้นต์รวม", resUnit: "บาท", params: { divisor: 1 } },
  { id: "stu-math-coffee-study-budget", name: "คำนวณงบคาเฟ่และเครื่องดื่มช่วงอ่านสอบ", short: "งบคาเฟ่อ่านสอบ", tag: "เช็กค่าใช้จ่ายเครื่องดื่มและขนมตลอดเดือนของสายอ่านหนังสือคาเฟ่", kernel: "energy_cost", formula: "ค่าใช้จ่าย = แก้ว/วัน × วัน/เดือน × ราคา/แก้ว", f: [["จำนวนแก้วต่อวัน", "แก้ว", 1], ["ชั่วโมงนั่ง", "ชม.", 1], ["จำนวนวันต่อเดือน", "วัน", 15], ["ราคาเฉลี่ยต่อแก้ว", "บาท", 75]], resLabel: "งบคาเฟ่ต่อเดือน", resUnit: "บาท", params: { scale: 1 } },
  { id: "stu-math-commute-campus", name: "คำนวณค่าเดินทางไปโรงเรียน/มหาลัยรายเดือน", short: "ค่าเดินทางไปเรียน", tag: "คำนวณค่ารถเมล์ รถไฟฟ้า หรือวินมอเตอร์ไซค์ตลอดทั้งเทอม", kernel: "energy_cost", formula: "ค่าเดินทาง = เที่ยว/วัน × วัน/เดือน × ค่าโดยสาร/เที่ยว", f: [["จำนวนเที่ยวต่อวัน (ไป-กลับ)", "เที่ยว", 2], ["จำนวนวันไปเรียน/เดือน", "วัน", 20], ["ค่าโดยสารเฉลี่ยต่อเที่ยว", "บาท", 35]], resLabel: "ค่าเดินทางต่อเดือน", resUnit: "บาท", params: { scale: 1 } },
  { id: "stu-math-savings-gadget", name: "คำนวณแผนเก็บเงินซื้อ iPad/โน้ตบุ๊กเรียน", short: "เก็บเงินซื้อ iPad เรียน", tag: "วางแผนออมเงินรายเดือนเพื่อซื้ออุปกรณ์การเรียนโดยไม่เป็นหนี้", kernel: "goal_planner", formula: "ออมต่อเดือน = (ราคาเป้าหมาย - เงินที่มี) / จำนวนเดือน", f: [["ราคา iPad/โน้ตบุ๊กเป้าหมาย", "บาท", 24900], ["เงินเก็บที่มีตอนนี้", "บาท", 6000], ["จำนวนเดือนที่ต้องการซื้อ", "เดือน", 10]], resLabel: "ต้องออมเดือนละ", resUnit: "บาท/เดือน" },
  { id: "stu-math-study-hours-week", name: "คำนวณชั่วโมงอ่านหนังสือทบทวนรายสัปดาห์", short: "ชั่วโมงทบทวนรายสัปดาห์", tag: "วางตารางชั่วโมงอ่านทบทวนรายวิชาตามกฎ 2 ชั่วโมงต่อ 1 หน่วยกิต", kernel: "science_law", formula: "ชั่วโมงทบทวน = หน่วยกิต × ตัวคูณชั่วโมง", f: [["จำนวนหน่วยกิตที่เรียน", "หน่วยกิต", 18], ["ชั่วโมงทบทวนต่อ 1 หน่วยกิต", "ชม.", 2]], resLabel: "ชั่วโมงทบทวนแนะนำ/สัปดาห์", resUnit: "ชั่วโมง", params: { k: 1, pa: 1, pb: 1, pc: 0 } },
];

// ============================================================================
// 2. ฟิสิกส์ เคมี ชีวะ และวิศวกรรมพื้นฐาน (50 เครื่องมือ)
// ============================================================================
const SCIENCE_TOPICS: Array<{
  id: string;
  name: string;
  short: string;
  tag: string;
  formula: string;
  f: [string, string, number][];
  resLabel: string;
  resUnit: string;
  params: Record<string, number>;
}> = [
  { id: "stu-phy-ohm-voltage", name: "คำนวณแรงดันไฟฟ้า กฎของโอห์ม (V = IR)", short: "กฎของโอห์ม V=IR", tag: "คำนวณแรงดันไฟฟ้า (Volt) จากกระแสไฟฟ้าและความต้านทาน", formula: "V = I × R", f: [["กระแสไฟฟ้า (I)", "A", 2], ["ความต้านทาน (R)", "Ω", 12]], resLabel: "แรงดันไฟฟ้า (V)", resUnit: "โวลต์ (V)", params: { k: 1, pa: 1, pb: 1, pc: 0 } },
  { id: "stu-phy-electric-power", name: "คำนวณกำลังไฟฟ้า (P = VI)", short: "กำลังไฟฟ้า P=VI", tag: "คำนวณกำลังไฟฟ้า (Watt) จากแรงดันและกระแสไฟฟ้า", formula: "P = V × I", f: [["แรงดันไฟฟ้า (V)", "V", 220], ["กระแสไฟฟ้า (I)", "A", 4.5]], resLabel: "กำลังไฟฟ้า (P)", resUnit: "วัตต์ (W)", params: { k: 1, pa: 1, pb: 1, pc: 0 } },
  { id: "stu-phy-newton-force", name: "คำนวณแรงตามกฎข้อ 2 ของนิวตัน (F = ma)", short: "กฎนิวตัน F=ma", tag: "คำนวณแรงลัพธ์ (Newton) จากมวลและความเร่งของวัตถุ", formula: "F = m × a", f: [["มวล (m)", "kg", 10], ["ความเร่ง (a)", "m/s²", 3.5]], resLabel: "แรงลัพธ์ (F)", resUnit: "นิวตัน (N)", params: { k: 1, pa: 1, pb: 1, pc: 0 } },
  { id: "stu-phy-kinetic-energy", name: "คำนวณพลังงานจลน์ (Ek = ½mv²)", short: "พลังงานจลน์ Ek", tag: "คำนวณพลังงานจลน์ของวัตถุที่กำลังเคลื่อนที่จากมวลและความเร็ว", formula: "Ek = 0.5 × m × v²", f: [["มวล (m)", "kg", 4], ["ความเร็ว (v)", "m/s", 6]], resLabel: "พลังงานจลน์ (Ek)", resUnit: "จูล (J)", params: { k: 0.5, pa: 1, pb: 2, pc: 0 } },
  { id: "stu-phy-potential-energy", name: "คำนวณพลังงานศักย์โน้มถ่วง (Ep = mgh)", short: "พลังงานศักย์ Ep", tag: "คำนวณพลังงานศักย์โน้มถ่วงที่ความสูง h (g = 9.81 m/s²)", formula: "Ep = m × 9.81 × h", f: [["มวล (m)", "kg", 5], ["ความสูง (h)", "m", 10]], resLabel: "พลังงานศักย์ (Ep)", resUnit: "จูล (J)", params: { k: 9.81, pa: 1, pb: 1, pc: 0 } },
  { id: "stu-phy-momentum", name: "คำนวณโมเมนตัม (p = mv)", short: "โมเมนตัม p=mv", tag: "คำนวณโมเมนตัมของวัตถุจากมวลและความเร็ว", formula: "p = m × v", f: [["มวล (m)", "kg", 8], ["ความเร็ว (v)", "m/s", 12]], resLabel: "โมเมนตัม (p)", resUnit: "kg·m/s", params: { k: 1, pa: 1, pb: 1, pc: 0 } },
  { id: "stu-phy-work-done", name: "คำนวณงานทางฟิสิกส์ (W = Fs)", short: "งานฟิสิกส์ W=Fs", tag: "คำนวณงานที่เกิดจากการออกแรงกระทำในแนวเดียวกับการกระจัด", formula: "W = F × s", f: [["แรง (F)", "N", 50], ["การกระจัด (s)", "m", 8]], resLabel: "งาน (W)", resUnit: "จูล (J)", params: { k: 1, pa: 1, pb: 1, pc: 0 } },
  { id: "stu-phy-mechanical-power", name: "คำนวณกำลังกล (P = W/t)", short: "กำลังกล P=W/t", tag: "คำนวณกำลังกลจากปริมาณงานและเวลาที่ใช้", formula: "P = W / t", f: [["งาน (W)", "J", 1200], ["เวลา (t)", "วินาที", 15]], resLabel: "กำลังกล (P)", resUnit: "วัตต์ (W)", params: { k: 1, pa: 1, pb: 0, pc: 1 } },
  { id: "stu-phy-pressure", name: "คำนวณความดัน (P = F/A)", short: "ความดัน P=F/A", tag: "คำนวณความดันในหน่วยปาสคาล (Pa) จากแรงและพื้นที่หน้าตัด", formula: "P = F / A", f: [["แรงตั้งฉาก (F)", "N", 500], ["พื้นที่หน้าตัด (A)", "ตร.ม.", 0.25]], resLabel: "ความดัน (P)", resUnit: "ปาสคาล (Pa)", params: { k: 1, pa: 1, pb: 0, pc: 1 } },
  { id: "stu-phy-density", name: "คำนวณความหนาแน่น (ρ = m/V)", short: "ความหนาแน่น ρ", tag: "คำนวณความหนาแน่นของสารจากมวลและปริมาตร", formula: "ρ = m / V", f: [["มวล (m)", "กรัม", 250], ["ปริมาตร (V)", "ลบ.ซม.", 100]], resLabel: "ความหนาแน่น (ρ)", resUnit: "g/cm³", params: { k: 1, pa: 1, pb: 0, pc: 1 } },
  { id: "stu-phy-wave-speed", name: "คำนวณอัตราเร็วคลื่น (v = fλ)", short: "อัตราเร็วคลื่น v=fλ", tag: "คำนวณอัตราเร็วคลื่นจากความถี่และความยาวคลื่น", formula: "v = f × λ", f: [["ความถี่ (f)", "Hz", 500], ["ความยาวคลื่น (λ)", "m", 0.68]], resLabel: "อัตราเร็วคลื่น (v)", resUnit: "m/s", params: { k: 1, pa: 1, pb: 1, pc: 0 } },
  { id: "stu-phy-hooke-spring", name: "คำนวณแรงดึงสปริง กฎของฮุก (F = kx)", short: "กฎของฮุก F=kx", tag: "คำนวณแรงคืนตัวของสปริงจากค่านิจสปริงและระยะยืดหด", formula: "F = k × x", f: [["ค่านิจสปริง (k)", "N/m", 200], ["ระยะยืดหด (x)", "m", 0.15]], resLabel: "แรงสปริง (F)", resUnit: "นิวตัน (N)", params: { k: 1, pa: 1, pb: 1, pc: 0 } },
  { id: "stu-phy-spring-energy", name: "คำนวณพลังงานศักย์ยืดหยุ่น (Es = ½kx²)", short: "พลังงานสปริง Es", tag: "คำนวณพลังงานสะสมในสปริงจากค่านิจและระยะยืด", formula: "Es = 0.5 × k × x²", f: [["ค่านิจสปริง (k)", "N/m", 300], ["ระยะยืด (x)", "m", 0.2]], resLabel: "พลังงานศักย์ยืดหยุ่น", resUnit: "จูล (J)", params: { k: 0.5, pa: 1, pb: 2, pc: 0 } },
  { id: "stu-phy-centripetal-force", name: "คำนวณแรงเข้าสู่ศูนย์กลาง (Fc = mv²/r)", short: "แรงเข้าสู่ศูนย์กลาง", tag: "คำนวณแรงสู่ศูนย์กลางของการเคลื่อนที่แบบวงกลม", formula: "Fc = (m × v²) / r", f: [["มวล (m)", "kg", 2], ["ความเร็ว (v)", "m/s", 5], ["รัศมีความโค้ง (r)", "m", 2.5]], resLabel: "แรงสู่ศูนย์กลาง (Fc)", resUnit: "นิวตัน (N)", params: { k: 1, pa: 1, pb: 2, pc: 1 } },
  { id: "stu-phy-torque", name: "คำนวณทอร์ก/โมเมนต์ของแรง (τ = rF)", short: "ทอร์ก/โมเมนต์", tag: "คำนวณโมเมนต์ของแรงจากระยะแขนหมุนและแรงตั้งฉาก", formula: "τ = r × F", f: [["ระยะแขนหมุน (r)", "m", 0.4], ["แรงตั้งฉาก (F)", "N", 80]], resLabel: "ทอร์ก (τ)", resUnit: "N·m", params: { k: 1, pa: 1, pb: 1, pc: 0 } },
  { id: "stu-phy-friction", name: "คำนวณแรงเสียดทาน (f = μN)", short: "แรงเสียดทาน f=μN", tag: "คำนวณแรงเสียดทานจากสัมประสิทธิ์ความเสียดทานและแรงปฏิกิริยาตั้งฉาก", formula: "f = μ × N", f: [["สัมประสิทธิ์ความเสียดทาน (μ)", "", 0.35], ["แรงตั้งฉาก (N)", "N", 100]], resLabel: "แรงเสียดทาน (f)", resUnit: "นิวตัน (N)", params: { k: 1, pa: 1, pb: 1, pc: 0 } },
  { id: "stu-phy-hydrostatic", name: "คำนวณความดันเกจของเหลว (P = ρgh)", short: "ความดันของเหลว", tag: "คำนวณความดันใต้ผิวน้ำจากความหนาแน่นและระดับความลึก", formula: "P = ρ × 9.81 × h", f: [["ความหนาแน่นของเหลว (ρ)", "kg/m³", 1000], ["ความลึก (h)", "m", 5]], resLabel: "ความดันเกจ (P)", resUnit: "ปาสคาล (Pa)", params: { k: 9.81, pa: 1, pb: 1, pc: 0 } },
  { id: "stu-phy-buoyancy", name: "คำนวณแรงพยุงของเหลว อาร์คิมิดีส", short: "แรงพยุงของเหลว", tag: "คำนวณแรงลอยตัวของวัตถุที่จมในของเหลว (Fb = ρVg)", formula: "Fb = ρ × V × 9.81", f: [["ความหนาแน่นของเหลว (ρ)", "kg/m³", 1000], ["ปริมาตรส่วนที่จม (V)", "m³", 0.05]], resLabel: "แรงพยุง (Fb)", resUnit: "นิวตัน (N)", params: { k: 9.81, pa: 1, pb: 1, pc: 0 } },
  { id: "stu-phy-heat-specific", name: "คำนวณปริมาณความร้อน (Q = mcΔT)", short: "ปริมาณความร้อน Q", tag: "คำนวณพลังงานความร้อนที่ใช้เปลี่ยนอุณหภูมิของสาร", formula: "Q = m × c × ΔT (น้ำ c=4.186)", f: [["มวลสาร (m)", "กรัม", 200], ["อุณหภูมิที่เปลี่ยน (ΔT)", "°C", 30]], resLabel: "ความร้อน (Q สำหรับน้ำ)", resUnit: "จูล (J)", params: { k: 4.186, pa: 1, pb: 1, pc: 0 } },
  { id: "stu-phy-capacitor-charge", name: "คำนวณประจุในตัวเก็บประจุ (Q = CV)", short: "ประจุตัวเก็บประจุ", tag: "คำนวณประจุไฟฟ้าสะสมจากค่าความจุและแรงดันไฟฟ้า", formula: "Q = C × V", f: [["ความจุไฟฟ้า (C)", "µF", 100], ["แรงดันไฟฟ้า (V)", "V", 12]], resLabel: "ประจุสะสม (Q)", resUnit: "µC", params: { k: 1, pa: 1, pb: 1, pc: 0 } },
  { id: "stu-phy-capacitor-energy", name: "คำนวณพลังงานในตัวเก็บประจุ (E = ½CV²)", short: "พลังงานตัวเก็บประจุ", tag: "คำนวณพลังงานสะสมในตัวเก็บประจุไฟฟ้า", formula: "E = 0.5 × C × V²", f: [["ความจุไฟฟ้า (C)", "mF", 10], ["แรงดันไฟฟ้า (V)", "V", 12]], resLabel: "พลังงานสะสม (E)", resUnit: "mJ", params: { k: 0.5, pa: 1, pb: 2, pc: 0 } },
  { id: "stu-phy-photon-energy", name: "คำนวณพลังงานโฟตอน (E = hf)", short: "พลังงานโฟตอน E=hf", tag: "คำนวณพลังงานแสงระดับควอนตัมจากความถี่ (หน่วย 10⁻¹⁹ J)", formula: "E = 6.626 × f (×10¹⁴ Hz)", f: [["ความถี่แสง (×10¹⁴ Hz)", "×10¹⁴ Hz", 5], ["จำนวนโฟตอน", "โฟตอน", 1]], resLabel: "พลังงานโฟตอน", resUnit: "×10⁻²⁰ J", params: { k: 6.626, pa: 1, pb: 1, pc: 0 } },
  { id: "stu-phy-freefall-dist", name: "คำนวณระยะทางตกอิสระ (s = ½gt²)", short: "ระยะตกอิสระ", tag: "คำนวณระยะทางที่วัตถุตกลงมาในแนวดิ่งภายใต้แรงโน้มถ่วงโลก", formula: "s = 0.5 × 9.81 × t²", f: [["เวลาที่ตก (t)", "วินาที", 3]], resLabel: "ระยะทางที่ตก (s)", resUnit: "เมตร (m)", params: { k: 4.905, pa: 2, pb: 0, pc: 0 } },
  { id: "stu-phy-electric-charge", name: "คำนวณประจุไฟฟ้าจากกระแส (Q = It)", short: "ประจุไฟฟ้า Q=It", tag: "คำนวณปริมาณประจุไฟฟ้าที่ไหลผ่านตัวนำในช่วงเวลาหนึ่ง", formula: "Q = I × t", f: [["กระแสไฟฟ้า (I)", "A", 3], ["เวลา (t)", "วินาที", 60]], resLabel: "ประจุไฟฟ้า (Q)", resUnit: "คูลอมบ์ (C)", params: { k: 1, pa: 1, pb: 1, pc: 0 } },
  { id: "stu-phy-period-freq", name: "คำนวณคาบเวลาจากความถี่ (T = 1/f)", short: "คาบเวลา T=1/f", tag: "คำนวณคาบการสั่นหรือคลื่นจากค่าความถี่ในหน่วยเฮิรตซ์", formula: "T = 1 / f", f: [["จำนวนรอบ", "รอบ", 1], ["ความถี่ (f)", "Hz", 50]], resLabel: "คาบเวลา (T)", resUnit: "วินาที (s)", params: { k: 1, pa: 1, pb: 0, pc: 1 } },
  { id: "stu-chem-moles-mass", name: "คำนวณจำนวนโมลจากมวล (n = g/MW)", short: "จำนวนโมลเคมี", tag: "คำนวณจำนวนโมลของสารเคมีจากน้ำหนักกรัมและมวลโมเลกุล", formula: "n = มวล (g) / มวลโมเลกุล (MW)", f: [["มวลของสาร (g)", "กรัม", 18], ["มวลโมเลกุล (MW)", "g/mol", 18]], resLabel: "จำนวนโมล (n)", resUnit: "mol", params: { k: 1, pa: 1, pb: 0, pc: 1 } },
  { id: "stu-chem-molarity", name: "คำนวณความเข้มข้นโมลาร์ (M = n/V)", short: "ความเข้มข้นโมลาร์", tag: "คำนวณความเข้มข้นสารละลาย (mol/L) จากจำนวนโมลและปริมาตร", formula: "M = n / V", f: [["จำนวนโมลตัวถูกละลาย (n)", "mol", 0.5], ["ปริมาตรสารละลาย (V)", "ลิตร", 0.25]], resLabel: "ความเข้มข้น (M)", resUnit: "mol/L (M)", params: { k: 1, pa: 1, pb: 0, pc: 1 } },
  { id: "stu-chem-dilution", name: "คำนวณการเจือจางสารละลาย (C₁V₁ = C₂V₂)", short: "เจือจางสาร C1V1", tag: "คำนวณปริมาตรสารตั้งต้นที่ต้องปิเปตเพื่อเตรียมความเข้มข้นใหม่", formula: "V₁ = (C₂ × V₂) / C₁", f: [["ความเข้มข้นเป้าหมาย (C₂)", "M", 0.5], ["ปริมาตรเป้าหมาย (V₂)", "mL", 250], ["ความเข้มข้นเดิม (C₁)", "M", 2]], resLabel: "ปริมาตรที่ต้องตวง (V₁)", resUnit: "mL", params: { k: 1, pa: 1, pb: 1, pc: 1 } },
  { id: "stu-chem-ideal-gas-p", name: "คำนวณความดันแก๊สอุดมคติ (PV = nRT)", short: "แก๊สอุดมคติ PV=nRT", tag: "คำนวณความดันแก๊สในหน่วย atm จากจำนวนโมล อุณหภูมิเคลวิน และปริมาตร", formula: "P = (n × 0.0821 × T) / V", f: [["จำนวนโมล (n)", "mol", 1], ["อุณหภูมิ (T)", "K", 298], ["ปริมาตร (V)", "ลิตร", 22.4]], resLabel: "ความดันแก๊ส (P)", resUnit: "atm", params: { k: 0.0821, pa: 1, pb: 1, pc: 1 } },
  { id: "stu-chem-boyle-law", name: "คำนวณกฎของบอยล์ (P₁V₁ = P₂V₂)", short: "กฎของบอยล์", tag: "คำนวณความดันใหม่เมื่อเปลี่ยนปริมาตรแก๊สที่อุณหภูมิคงที่", formula: "P₂ = (P₁ × V₁) / V₂", f: [["ความดันเริ่มต้น (P₁)", "atm", 1], ["ปริมาตรเริ่มต้น (V₁)", "L", 10], ["ปริมาตรใหม่ (V₂)", "L", 4]], resLabel: "ความดันใหม่ (P₂)", resUnit: "atm", params: { k: 1, pa: 1, pb: 1, pc: 1 } },
  { id: "stu-chem-charles-law", name: "คำนวณกฎของชาร์ล (V₁/T₁ = V₂/T₂)", short: "กฎของชาร์ล", tag: "คำนวณปริมาตรแก๊สใหม่เมื่อเปลี่ยนอุณหภูมิเคลวินที่ความดันคงที่", formula: "V₂ = (V₁ × T₂) / T₁", f: [["ปริมาตรเริ่มต้น (V₁)", "L", 5], ["อุณหภูมิใหม่ (T₂)", "K", 350], ["อุณหภูมิเริ่มต้น (T₁)", "K", 300]], resLabel: "ปริมาตรใหม่ (V₂)", resUnit: "ลิตร (L)", params: { k: 1, pa: 1, pb: 1, pc: 1 } },
  { id: "stu-chem-ppm-conc", name: "คำนวณความเข้มข้น ppm (mg/L)", short: "ความเข้มข้น ppm", tag: "คำนวณความเข้มข้นในหน่วยส่วนในล้านส่วนสำหรับงานแล็บสิ่งแวดล้อม", formula: "ppm = มวลตัวถูกละลาย (mg) / ปริมาตรน้ำ (L)", f: [["มวลสาร (mg)", "mg", 25], ["ปริมาตรสารละลาย", "ลิตร", 5]], resLabel: "ความเข้มข้น", resUnit: "ppm", params: { k: 1, pa: 1, pb: 0, pc: 1 } },
  { id: "stu-chem-mass-pct", name: "คำนวณร้อยละโดยมวล (% w/w)", short: "ร้อยละโดยมวล %w/w", tag: "คำนวณความเข้มข้นร้อยละโดยมวลของสารละลาย", formula: "%w/w = (มวลตัวถูกละลาย / มวลสารละลาย) × 100", f: [["มวลตัวถูกละลาย", "กรัม", 15], ["มวลสารละลายรวม", "กรัม", 150]], resLabel: "ความเข้มข้น (% w/w)", resUnit: "%", params: { k: 100, pa: 1, pb: 0, pc: 1 } },
  { id: "stu-chem-molality", name: "คำนวณความเข้มข้นโมแลล (m = mol/kg)", short: "โมแลลิตี (m)", tag: "คำนวณความเข้มข้นโมแลลจากจำนวนโมลตัวถูกละลายและมวลตัวทำละลาย", formula: "m = mol / กิโลกรัมตัวทำละลาย", f: [["จำนวนโมลตัวถูกละลาย", "mol", 0.5], ["มวลตัวทำละลาย", "kg", 0.5]], resLabel: "ความเข้มข้นโมแลล", resUnit: "mol/kg (m)", params: { k: 1, pa: 1, pb: 0, pc: 1 } },
  { id: "stu-chem-osmotic-pressure", name: "คำนวณความดันออสโมติก (π = MRT)", short: "ความดันออสโมติก", tag: "คำนวณความดันออสโมติกของสารละลายในห้องแล็บเคมี-ชีวะ", formula: "π = M × 0.0821 × T", f: [["ความเข้มข้นโมลาร์ (M)", "mol/L", 0.2], ["อุณหภูมิ (T)", "K", 298]], resLabel: "ความดันออสโมติก (π)", resUnit: "atm", params: { k: 0.0821, pa: 1, pb: 1, pc: 0 } },
  { id: "stu-chem-boiling-elevation", name: "คำนวณจุดเดือดที่เพิ่มขึ้น (ΔTb = Kb·m)", short: "จุดเดือดเพิ่มขึ้น ΔTb", tag: "คำนวณการเพิ่มขึ้นของจุดเดือดสารละลายในน้ำ (Kb = 0.512)", formula: "ΔTb = 0.512 × m", f: [["ความเข้มข้นโมแลล (m)", "mol/kg", 2], ["ค่า van't Hoff (i)", "", 1]], resLabel: "จุดเดือดเพิ่มขึ้น (ΔTb)", resUnit: "°C", params: { k: 0.512, pa: 1, pb: 1, pc: 0 } },
  { id: "stu-chem-freezing-depression", name: "คำนวณจุดเยือกแข็งที่ลดลง (ΔTf = Kf·m)", short: "จุดเยือกแข็งลดลง ΔTf", tag: "คำนวณการลดลงของจุดเยือกแข็งสารละลายในน้ำ (Kf = 1.86)", formula: "ΔTf = 1.86 × m", f: [["ความเข้มข้นโมแลล (m)", "mol/kg", 1.5], ["ค่า van't Hoff (i)", "", 1]], resLabel: "จุดเยือกแข็งลดลง (ΔTf)", resUnit: "°C", params: { k: 1.86, pa: 1, pb: 1, pc: 0 } },
  { id: "stu-bio-microscope-mag", name: "คำนวณกำลังขยายกล้องจุลทรรศน์", short: "กำลังขยายกล้องจุลทรรศน์", tag: "คำนวณกำลังขยายรวมจากเลนส์ใกล้ตาและเลนส์ใกล้วัตถุ", formula: "กำลังขยายรวม = เลนส์ใกล้ตา × เลนส์ใกล้วัตถุ", f: [["เลนส์ใกล้ตา (Ocular)", "X", 10], ["เลนส์ใกล้วัตถุ (Objective)", "X", 40]], resLabel: "กำลังขยายรวม", resUnit: "เท่า (X)", params: { k: 1, pa: 1, pb: 1, pc: 0 } },
  { id: "stu-bio-cell-actual-size", name: "คำนวณขนาดจริงของเซลล์จากภาพขยาย", short: "ขนาดจริงของเซลล์", tag: "คำนวณขนาดจริงของตัวอย่างชีววิทยาจากขนาดภาพและกำลังขยาย", formula: "ขนาดจริง = ขนาดภาพ (µm) / กำลังขยาย", f: [["ขนาดที่วัดได้ในภาพ", "µm", 4000], ["กำลังขยายรวม", "เท่า", 400]], resLabel: "ขนาดจริงของเซลล์", resUnit: "µm", params: { k: 1, pa: 1, pb: 0, pc: 1 } },
  { id: "stu-bio-cell-density", name: "คำนวณความหนาแน่นเซลล์ (Hemocytometer)", short: "นับเซลล์ Hemocytometer", tag: "คำนวณจำนวนเซลล์ต่อมิลลิลิตรจากค่าเฉลี่ยต่อช่องและอัตราเจือจาง", formula: "Cells/mL = ค่าเฉลี่ยต่อช่อง × อัตราเจือจาง × 10⁴", f: [["ค่าเฉลี่ยจำนวนเซลล์/ช่อง", "เซลล์", 45], ["อัตราเจือจาง (Dilution)", "เท่า", 2]], resLabel: "ความหนาแน่นเซลล์", resUnit: "×10⁴ cells/mL", params: { k: 1, pa: 1, pb: 1, pc: 0 } },
  { id: "stu-eng-stress", name: "คำนวณความเค้นทางกล (Stress σ = F/A)", short: "ความเค้น σ=F/A", tag: "คำนวณความเค้นตั้งฉากในวิชา Mechanics of Materials", formula: "σ = แรง (N) / พื้นที่หน้าตัด (mm²)", f: [["แรงดึง/กด (F)", "N", 10000], ["พื้นที่หน้าตัด (A)", "mm²", 200]], resLabel: "ความเค้น (σ)", resUnit: "MPa", params: { k: 1, pa: 1, pb: 0, pc: 1 } },
  { id: "stu-eng-strain", name: "คำนวณความเครียดทางกล (Strain ε = ΔL/L)", short: "ความเครียด ε", tag: "คำนวณความเครียดตามยาวจากระยะยืดและความยาวเดิม", formula: "ε = ΔL / L₀", f: [["ระยะยืด (ΔL)", "mm", 0.5], ["ความยาวเดิม (L₀)", "mm", 500]], resLabel: "ความเครียด (ε)", resUnit: "mm/mm", params: { k: 1, pa: 1, pb: 0, pc: 1 } },
  { id: "stu-eng-flow-rate", name: "คำนวณอัตราการไหลในท่อ (Q = Av)", short: "อัตราการไหล Q=Av", tag: "คำนวณอัตราการไหลเชิงปริมาตรในวิชากลศาสตร์ของไหล", formula: "Q = A × v", f: [["พื้นที่หน้าตัดท่อ (A)", "ตร.ม.", 0.02], ["ความเร็วของไหล (v)", "m/s", 2.5]], resLabel: "อัตราการไหล (Q)", resUnit: "m³/s", params: { k: 1, pa: 1, pb: 1, pc: 0 } },
  { id: "stu-eng-reynolds", name: "คำนวณเลขเรย์โนลด์สเบื้องต้น (Re = vD/ν)", short: "เลขเรย์โนลด์ส (Re)", tag: "ตรวจสอบการไหลแบบราบเรียบหรือปั่นป่วนในท่อกลม", formula: "Re = (v × D) / ν", f: [["ความเร็วของไหล (v)", "m/s", 1.5], ["เส้นผ่านศูนย์กลางท่อ (D)", "m", 0.05], ["ความหนืดจลน์ (ν ×10⁻⁶)", "×10⁻⁶", 1]], resLabel: "Reynolds Number", resUnit: "×10⁶", params: { k: 1, pa: 1, pb: 1, pc: 1 } },
  { id: "stu-eng-gear-ratio", name: "คำนวณอัตราทดเกียร์ (Gear Ratio)", short: "อัตราทดเกียร์", tag: "คำนวณอัตราทดระหว่างเฟืองตามและเฟืองขับสำหรับโครงงานหุ่นยนต์", formula: "Ratio = ฟันเฟืองตาม / ฟันเฟืองขับ", f: [["จำนวนฟันเฟืองตาม", "ซี่", 48], ["จำนวนฟันเฟืองขับ", "ซี่", 16]], resLabel: "อัตราทดเกียร์", resUnit: ": 1", params: { k: 1, pa: 1, pb: 0, pc: 1 } },
  { id: "stu-eng-led-resistor", name: "คำนวณตัวต้านทานต่ออนุกรม LED", short: "ตัวต้านทาน LED", tag: "คำนวณค่าโอห์มขั้นต่ำสำหรับวงจร Arduino / ไมโครคอนโทรลเลอร์", formula: "R = (Vs - Vf) × 1000 / I (mA)", f: [["แรงดันตกคร่อม (Vs - Vf)", "V", 3], ["กระแส LED (I)", "mA", 20]], resLabel: "ค่าความต้านทานแนะนำ", resUnit: "โอห์ม (Ω)", params: { k: 1000, pa: 1, pb: 0, pc: 1 } },
  { id: "stu-eng-battery-runtime", name: "คำนวณเวลาใช้งานแบตเตอรี่โครงงาน", short: "เวลาใช้งานแบตเตอรี่", tag: "คำนวณชั่วโมงใช้งานแบตเตอรี่ mAh ของบอร์ด IoT / โครงงาน", formula: "ชั่วโมง = (ความจุ mAh × 0.85) / กระแสโหลด mA", f: [["ความจุแบตเตอรี่", "mAh", 2500], ["กระแสใช้งานเฉลี่ย", "mA", 120]], resLabel: "เวลาใช้งานโดยประมาณ", resUnit: "ชั่วโมง", params: { k: 0.85, pa: 1, pb: 0, pc: 1 } },
  { id: "stu-eng-bandwidth-time", name: "คำนวณเวลาอัปโหลด/ดาวน์โหลดไฟล์งาน", short: "เวลาส่งไฟล์งาน", tag: "คำนวณเวลาที่ใช้ส่งไฟล์โปรเจกต์ขนาดใหญ่ตามความเร็วเน็ต", formula: "วินาที = (ขนาด MB × 8) / ความเร็ว Mbps", f: [["ขนาดไฟล์ทั้งหมด", "MB", 500], ["ความเร็วเน็ต", "Mbps", 100]], resLabel: "เวลาส่งไฟล์โดยประมาณ", resUnit: "วินาที", params: { k: 8, pa: 1, pb: 0, pc: 1 } },
  { id: "stu-eng-storage-video", name: "คำนวณพื้นที่เก็บไฟล์วิดีโอโปรเจกต์", short: "ขนาดไฟล์วิดีโอ", tag: "ประมาณการขนาดไฟล์วิดีโอ (MB) จากบิตเรตและความยาวคลิป", formula: "MB = (Bitrate Mbps × นาที × 60) / 8", f: [["Bitrate วิดีโอ", "Mbps", 15], ["ความยาวคลิป", "นาที", 10]], resLabel: "ขนาดไฟล์ประมาณการ", resUnit: "MB", params: { k: 7.5, pa: 1, pb: 1, pc: 0 } },
  { id: "stu-eng-dpi-print-size", name: "คำนวณขนาดภาพพิมพ์โปสเตอร์วิชาการ (นิ้ว)", short: "ขนาดพิมพ์โปสเตอร์", tag: "คำนวณขนาดพิมพ์จริง (นิ้ว) จากความละเอียดพิกเซลและค่า DPI", formula: "นิ้ว = พิกเซล / DPI", f: [["ความกว้างภาพ (Pixels)", "px", 3600], ["ความละเอียดพิมพ์ (DPI)", "DPI", 300]], resLabel: "ขนาดพิมพ์คมชัด", resUnit: "นิ้ว", params: { k: 1, pa: 1, pb: 0, pc: 1 } },
];

// ============================================================================
// 3. TCAS / TGAT / TPAT / A-Level & คะแนนสอบเข้ามหาลัย (50 เครื่องมือ)
// ============================================================================
const TCAS_FACULTIES: Array<[string, string, string, [string, number][]]> = [
  ["stu-tcas-medicine", "คำนวณคะแนนสอบเข้าแพทยศาสตร์ (กสพท.)", "คะแนน กสพท. แพทย์", [["TPAT1 วิชาเฉพาะแพทย์", 30], ["A-Level วิทย์ (ฟิสิกส์/เคมี/ชีวะ)", 28], ["A-Level คณิต1 + อังกฤษ", 28], ["A-Level ไทย + สังคม", 14]]],
  ["stu-tcas-dentistry", "คำนวณคะแนนสอบเข้าทันตแพทยศาสตร์", "คะแนนทันตแพทย์", [["TPAT1 ความถนัดแพทย์", 30], ["A-Level วิทยาศาสตร์", 28], ["A-Level คณิต+อังกฤษ", 28], ["A-Level ไทย+สังคม", 14]]],
  ["stu-tcas-pharmacy", "คำนวณคะแนนสอบเข้าเภสัชศาสตร์", "คะแนนเภสัชศาสตร์", [["TGAT ความถนัดทั่วไป", 20], ["A-Level เคมี+ชีวะ", 40], ["A-Level คณิต+ฟิสิกส์", 20], ["A-Level อังกฤษ", 20]]],
  ["stu-tcas-vet", "คำนวณคะแนนสอบเข้าสัตวแพทยศาสตร์", "คะแนนสัตวแพทย์", [["TGAT / TPAT1", 25], ["A-Level ชีววิทยา", 25], ["A-Level เคมี+ฟิสิกส์", 25], ["A-Level อังกฤษ+คณิต", 25]]],
  ["stu-tcas-nursing", "คำนวณคะแนนสอบเข้าพยาบาลศาสตร์", "คะแนนพยาบาลศาสตร์", [["TGAT", 25], ["A-Level ชีวะ+เคมี", 35], ["A-Level อังกฤษ", 25], ["A-Level คณิต", 15]]],
  ["stu-tcas-allied-health", "คำนวณคะแนนสอบเข้าสหเวชศาสตร์/เทคนิคการแพทย์", "คะแนนสหเวชศาสตร์", [["TGAT", 20], ["A-Level ชีววิทยา", 30], ["A-Level เคมี", 25], ["A-Level อังกฤษ+คณิต", 25]]],
  ["stu-tcas-eng-general", "คำนวณคะแนนสอบเข้าวิศวกรรมศาสตร์", "คะแนนวิศวกรรมศาสตร์", [["TPAT3 ความถนัดวิทย์-วิศวะ", 30], ["A-Level คณิตศาสตร์ 1", 30], ["A-Level ฟิสิกส์", 25], ["A-Level เคมี/อังกฤษ", 15]]],
  ["stu-tcas-eng-comp", "คำนวณคะแนนสอบเข้าวิศวกรรมคอมพิวเตอร์", "คะแนนวิศวะคอมฯ", [["TPAT3 วิทย์-เทคโนโลยี", 35], ["A-Level คณิตศาสตร์ 1", 35], ["A-Level ฟิสิกส์", 15], ["A-Level ภาษาอังกฤษ", 15]]],
  ["stu-tcas-cs-it", "คำนวณคะแนนสอบเข้าวิทยาการคอมพิวเตอร์ / IT", "คะแนนวิทย์คอมฯ/IT", [["TGAT", 25], ["TPAT3 เทคโนโลยี", 25], ["A-Level คณิตศาสตร์", 30], ["A-Level อังกฤษ", 20]]],
  ["stu-tcas-data-science", "คำนวณคะแนนสอบเข้าวิทยาการข้อมูล (Data Science)", "คะแนน Data Science", [["TGAT", 20], ["TPAT3", 20], ["A-Level คณิตศาสตร์ 1", 40], ["A-Level อังกฤษ", 20]]],
  ["stu-tcas-arch", "คำนวณคะแนนสอบเข้าสถาปัตยกรรมศาสตร์", "คะแนนสถาปัตย์", [["TPAT4 ความถนัดสถาปัตย์", 40], ["TGAT", 20], ["A-Level คณิต+ฟิสิกส์", 20], ["A-Level อังกฤษ", 20]]],
  ["stu-tcas-accounting", "คำนวณคะแนนสอบเข้าบัญชี / บริหารธุรกิจ", "คะแนนบัญชี-บริหาร", [["TGAT", 30], ["A-Level คณิตศาสตร์", 40], ["A-Level ภาษาอังกฤษ", 30]]],
  ["stu-tcas-economics", "คำนวณคะแนนสอบเข้าเศรษฐศาสตร์", "คะแนนเศรษฐศาสตร์", [["TGAT", 25], ["A-Level คณิตศาสตร์", 40], ["A-Level อังกฤษ", 25], ["A-Level สังคม", 10]]],
  ["stu-tcas-law", "คำนวณคะแนนสอบเข้านิติศาสตร์", "คะแนนนิติศาสตร์", [["TGAT", 35], ["A-Level ภาษาไทย", 25], ["A-Level สังคมศึกษา", 25], ["A-Level ภาษาอังกฤษ", 15]]],
  ["stu-tcas-polsci", "คำนวณคะแนนสอบเข้ารัฐศาสตร์", "คะแนนรัฐศาสตร์", [["TGAT", 30], ["A-Level สังคมศึกษา", 30], ["A-Level ภาษาไทย", 20], ["A-Level ภาษาอังกฤษ", 20]]],
  ["stu-tcas-comm-arts", "คำนวณคะแนนสอบเข้านิเทศศาสตร์", "คะแนนนิเทศศาสตร์", [["TGAT", 40], ["A-Level ภาษาไทย", 25], ["A-Level อังกฤษ", 25], ["A-Level สังคม", 10]]],
  ["stu-tcas-arts-humanities", "คำนวณคะแนนสอบเข้าอักษรศาสตร์ / มนุษยศาสตร์", "คะแนนอักษร-มนุษย์", [["TGAT", 25], ["A-Level ภาษาอังกฤษ", 35], ["A-Level ภาษาไทย", 20], ["A-Level สังคม/ภาษาที่ 3", 20]]],
  ["stu-tcas-education", "คำนวณคะแนนสอบเข้าครุศาสตร์ / ศึกษาศาสตร์", "คะแนนครุศาสตร์", [["TPAT5 ความถนัดครุศาสตร์", 35], ["TGAT", 25], ["A-Level วิชาเอก", 25], ["A-Level อังกฤษ/ไทย", 15]]],
  ["stu-tcas-psychology", "คำนวณคะแนนสอบเข้าจิตวิทยา", "คะแนนจิตวิทยา", [["TGAT", 35], ["A-Level คณิต/วิทย์", 30], ["A-Level ภาษาอังกฤษ", 25], ["A-Level ไทย/สังคม", 10]]],
  ["stu-tcas-science", "คำนวณคะแนนสอบเข้าคณะวิทยาศาสตร์", "คะแนนวิทยาศาสตร์", [["TGAT", 20], ["A-Level คณิตศาสตร์ 1", 25], ["A-Level วิทย์ 2 วิชา", 40], ["A-Level อังกฤษ", 15]]],
  ["stu-tcas-agriculture", "คำนวณคะแนนสอบเข้าเกษตรศาสตร์", "คะแนนเกษตรศาสตร์", [["TGAT", 25], ["A-Level ชีววิทยา", 30], ["A-Level เคมี", 25], ["A-Level อังกฤษ/คณิต", 20]]],
  ["stu-tcas-fine-arts", "คำนวณคะแนนสอบเข้าศิลปกรรมศาสตร์", "คะแนนศิลปกรรม", [["TPAT2 ศิลปกรรมศาสตร์", 50], ["TGAT", 25], ["A-Level ไทย+อังกฤษ", 25]]],
  ["stu-tcas-tourism", "คำนวณคะแนนสอบเข้าการท่องเที่ยวและการโรงแรม", "คะแนนท่องเที่ยว-โรงแรม", [["TGAT", 45], ["A-Level ภาษาอังกฤษ", 35], ["A-Level ไทย/สังคม", 20]]],
  ["stu-tcas-public-health", "คำนวณคะแนนสอบเข้าสาธารณสุขศาสตร์", "คะแนนสาธารณสุข", [["TGAT", 30], ["A-Level ชีววิทยา", 30], ["A-Level เคมี/วิทย์ประยุกต์", 25], ["A-Level อังกฤษ", 15]]],
  ["stu-tcas-logistics", "คำนวณคะแนนสอบเข้าโลจิสติกส์และซัพพลายเชน", "คะแนนโลจิสติกส์", [["TGAT", 35], ["A-Level คณิตศาสตร์", 35], ["A-Level ภาษาอังกฤษ", 30]]],
  ["stu-tcas-tgat-composite", "คำนวณคะแนนรวม TGAT 1+2+3", "คะแนนรวม TGAT", [["TGAT1 สื่อสารอังกฤษ", 33.3], ["TGAT2 การคิดอย่างมีเหตุผล", 33.3], ["TGAT3 สมรรถนะการทำงาน", 33.4]]],
  ["stu-tcas-tpat1-parts", "คำนวณคะแนนรวม TPAT1 (เชาวน์-จริยธรรม-เชื่อมโยง)", "คะแนนรวม TPAT1", [["พาร์ทเชาวน์ปัญญา", 33.3], ["พาร์ทจริยธรรมแพทย์", 33.3], ["พาร์ทความคิดเชื่อมโยง", 33.4]]],
  ["stu-tcas-tpat3-parts", "คำนวณคะแนนรวม TPAT3 วิทย์-เทคโนโลยี-วิศวะ", "คะแนนรวม TPAT3", [["ความถนัดเชิงตัวเลข/มิติสัมพันธ์", 40], ["เชิงกลและฟิสิกส์", 30], ["ข่าวสารวิทย์-เทคโนโลยี", 30]]],
  ["stu-tcas-portfolio-score", "คำนวณคะแนนพอร์ตโฟลิโอ TCAS รอบ 1", "ประเมินพอร์ต TCAS 1", [["GPAX และผลการเรียน", 30], ["ผลงานแข่งขัน/เกียรติบัตร", 35], ["กิจกรรมจิตอาสา/ผู้นำ", 15], ["การสัมภาษณ์และ SOP", 20]]],
  ["stu-tcas-quota-score", "คำนวณคะแนนโควตา TCAS รอบ 2", "คะแนนโควตา TCAS 2", [["GPAX 5–6 เทอม", 20], ["TGAT/TPAT", 35], ["A-Level วิชาหลัก", 45]]],
  ["stu-tcas-inter-sat", "คำนวณคะแนนรวม SAT ยื่นอินเตอร์ (1600)", "คะแนนรวม SAT อินเตอร์", [["SAT Math (800)", 50], ["SAT Reading & Writing (800)", 50]]],
  ["stu-tcas-ielts-band", "คำนวณ IELTS Band Score เฉลี่ย 4 ทักษะ", "คำนวณ IELTS Band", [["Listening (0-9)", 25], ["Reading (0-9)", 25], ["Writing (0-9)", 25], ["Speaking (0-9)", 25]]],
  ["stu-tcas-toeic-total", "คำนวณคะแนนรวม TOEIC Listening & Reading", "คะแนนรวม TOEIC", [["Listening (5-495)", 50], ["Reading (5-495)", 50]]],
  ["stu-tcas-toefl-ibt", "คำนวณคะแนนรวม TOEFL iBT (120)", "คะแนนรวม TOEFL iBT", [["Reading (0-30)", 25], ["Listening (0-30)", 25], ["Speaking (0-30)", 25], ["Writing (0-30)", 25]]],
  ["stu-tcas-cu-tep", "คำนวณคะแนนประเมิน CU-TEP (120)", "คะแนนประเมิน CU-TEP", [["Listening (0-30)", 25], ["Reading (0-60)", 50], ["Writing (0-30)", 25]]],
  ["stu-tcas-tu-get", "คำนวณคะแนนประเมิน TU-GET PBT (1000)", "คะแนนประเมิน TU-GET", [["Grammar/Structure", 25], ["Vocabulary", 25], ["Reading Comprehension", 50]]],
  ["stu-tcas-hsk-score", "คำนวณคะแนนสอบวัดระดับภาษาจีน HSK", "คะแนนสอบ HSK", [["การฟัง (Listening)", 33.3], ["การอ่าน (Reading)", 33.3], ["การเขียน (Writing)", 33.4]]],
  ["stu-tcas-jlpt-score", "คำนวณคะแนนสอบวัดระดับญี่ปุ่น JLPT (180)", "คะแนนสอบ JLPT", [["คำศัพท์-ไวยากรณ์ (60)", 33.3], ["การอ่าน (60)", 33.3], ["การฟัง (60)", 33.4]]],
  ["stu-tcas-topik-score", "คำนวณคะแนนสอบวัดระดับเกาหลี TOPIK", "คะแนนสอบ TOPIK", [["การฟัง (100)", 33.3], ["การเขียน (100)", 33.3], ["การอ่าน (100)", 33.4]]],
  ["stu-tcas-onet-m6", "คำนวณคะแนนเฉลี่ย O-NET ม.6 (5 วิชาหลัก)", "คะแนนเฉลี่ย O-NET", [["ภาษาไทย", 20], ["สังคมศึกษา", 20], ["ภาษาอังกฤษ", 20], ["คณิตศาสตร์ + วิทยาศาสตร์", 40]]],
  ["stu-tcas-m4-entrance", "คำนวณคะแนนสอบเข้า ม.4 สายวิทย์-คณิต", "คะแนนสอบเข้า ม.4", [["คณิตศาสตร์", 30], ["วิทยาศาสตร์", 30], ["ภาษาอังกฤษ", 25], ["ภาษาไทย-สังคม", 15]]],
  ["stu-tcas-m1-entrance", "คำนวณคะแนนสอบเข้า ม.1 ห้องพิเศษ/กิฟเต็ด", "คะแนนสอบเข้า ม.1", [["คณิตศาสตร์", 35], ["วิทยาศาสตร์", 35], ["ภาษาอังกฤษ", 30]]],
  ["stu-tcas-vocational-gpa", "คำนวณเกรดเฉลี่ย ปวช./ปวส. รายภาค", "เกรด ปวช./ปวส.", [["หมวดวิชาสมรรถนะแกนกลาง", 30], ["หมวดวิชาสมรรถนะวิชาชีพ", 50], ["หมวดวิชาเลือกเสรี", 20]]],
  ["stu-tcas-intern-eval", "คำนวณคะแนนประเมินฝึกงาน/สหกิจศึกษา", "คะแนนฝึกงานสหกิจ", [["ความประพฤติและวินัย", 25], ["คุณภาพงานที่ได้รับมอบหมาย", 35], ["รายงานและนำเสนอผลงาน", 25], ["อาจารย์นิเทศก์ประเมิน", 15]]],
  ["stu-tcas-capstone-eval", "คำนวณคะแนนสอบโครงงานจบ (Capstone/Project)", "คะแนนสอบโครงงานจบ", [["ความสมบูรณ์ของชิ้นงาน/ระบบ", 40], ["เล่มรายงานและเอกสาร", 25], ["การนำเสนอและตอบคำถาม", 25], ["ความก้าวหน้าระหว่างภาค", 10]]],
  ["stu-tcas-lab-report-score", "คำนวณคะแนนรายงานปฏิบัติการแล็บ", "คะแนนแล็บปฏิบัติการ", [["การทดลองและบันทึกผล", 35], ["การวิเคราะห์และกราฟ", 35], ["สรุปผลและอภิปราย", 20], ["ความเรียบร้อย/ส่งตรงเวลา", 10]]],
  ["stu-tcas-presentation-rubric", "คำนวณคะแนนการนำเสนองานหน้าชั้นเรียน", "คะแนนพรีเซนต์งาน", [["ความถูกต้องของเนื้อหา", 40], ["สื่อสไลด์และความสวยงาม", 25], ["ทักษะการพูดและเวลา", 20], ["การตอบคำถาม", 15]]],
  ["stu-tcas-essay-rubric", "คำนวณคะแนนเรียงความ/บทความวิชาการ", "คะแนนเรียงความ", [["โครงสร้างและการลำดับความคิด", 30], ["หลักฐานและการอ้างอิง", 30], ["การใช้ภาษาและไวยากรณ์", 25], ["ความคิดสร้างสรรค์/วิเคราะห์", 15]]],
  ["stu-tcas-debate-score", "คำนวณคะแนนการโต้วาที/อภิปรายวิชาการ", "คะแนนโต้วาที", [["น้ำหนักเหตุผลและหลักฐาน", 40], ["การหักล้างประเด็นคู่แข่ง", 30], ["บุคลิกภาพและการสื่อสาร", 20], ["การทำงานเป็นทีม", 10]]],
  ["stu-tcas-hackathon-score", "คำนวณคะแนนประเมินผลงาน Hackathon นักศึกษา", "คะแนน Hackathon", [["นวัตกรรมและความแปลกใหม่", 30], ["การใช้งานจริง/Demo", 30], ["ผลกระทบและตลาด", 20], ["การ Pitching", 20]]],
];

// ============================================================================
// 4. ตัวแปลงหน่วยสำหรับห้องแล็บ วิศวะ คอม และภาษา (50 เครื่องมือ)
// ============================================================================
const STUDENT_CONVERTERS: Array<{
  id: string;
  name: string;
  short: string;
  tag: string;
  def: number;
  units: ConverterConfig["units"];
  kw: string[];
}> = [
  { id: "stu-conv-length-si", name: "แปลงหน่วยความยาว SI (mm / cm / m / km)", short: "แปลงความยาว SI", tag: "แปลงหน่วยความยาวระบบเมตริกสำหรับฟิสิกส์และคณิตศาสตร์", def: 100, units: [{ id: "mm", label: "มิลลิเมตร (mm)", factor: 0.001 }, { id: "cm", label: "เซนติเมตร (cm)", factor: 0.01 }, { id: "m", label: "เมตร (m)", factor: 1 }, { id: "km", label: "กิโลเมตร (km)", factor: 1000 }], kw: ["ความยาว", "เมตริก"] },
  { id: "stu-conv-mass-lab", name: "แปลงหน่วยมวลห้องแล็บ (µg / mg / g / kg)", short: "แปลงมวลห้องแล็บ", tag: "แปลงน้ำหนักสารเคมีตั้งแต่ไมโครกรัมถึงกิโลกรัม", def: 500, units: [{ id: "ug", label: "ไมโครกรัม (µg)", factor: 1e-6 }, { id: "mg", label: "มิลลิกรัม (mg)", factor: 0.001 }, { id: "g", label: "กรัม (g)", factor: 1 }, { id: "kg", label: "กิโลกรัม (kg)", factor: 1000 }], kw: ["มวล", "กรัม", "แล็บเคมี"] },
  { id: "stu-conv-volume-lab", name: "แปลงหน่วยปริมาตรแล็บ (µL / mL / L / m³)", short: "แปลงปริมาตรแล็บ", tag: "แปลงปริมาตรของเหลวสำหรับปิเปตและบีกเกอร์", def: 250, units: [{ id: "uL", label: "ไมโครลิตร (µL)", factor: 0.001 }, { id: "mL", label: "มิลลิลิตร (mL / cm³)", factor: 1 }, { id: "L", label: "ลิตร (L / dm³)", factor: 1000 }, { id: "m3", label: "ลูกบาศก์เมตร (m³)", factor: 1000000 }], kw: ["ปริมาตร", "มิลลิลิตร", "ลิตร"] },
  { id: "stu-conv-temp-kelvin", name: "แปลงอุณหภูมิ เซลเซียส ↔ เคลวิน (เคมี/ฟิสิกส์)", short: "แปลง °C ↔ เคลวิน", tag: "แปลงอุณหภูมิระหว่างองศาเซลเซียสและเคลวินสำหรับสูตรแก๊ส", def: 25, units: [{ id: "c", label: "องศาเซลเซียส (°C)", factor: 1, offset: 273.15 }, { id: "k", label: "เคลวิน (K)", factor: 1, offset: 0 }], kw: ["อุณหภูมิ", "เคลวิน"] },
  { id: "stu-conv-pressure-atm", name: "แปลงหน่วยความดัน (Pa / kPa / atm / mmHg / bar)", short: "แปลงหน่วยความดัน", tag: "แปลงความดันแก๊สและของไหลที่ใช้บ่อยในฟิสิกส์-เคมี", def: 1, units: [{ id: "atm", label: "บรรยากาศ (atm)", factor: 101325 }, { id: "pa", label: "ปาสคาล (Pa)", factor: 1 }, { id: "kpa", label: "กิโลปาสคาล (kPa)", factor: 1000 }, { id: "mmhg", label: "มิลลิเมตรปรอท (mmHg/Torr)", factor: 133.322 }, { id: "bar", label: "บาร์ (bar)", factor: 100000 }], kw: ["ความดัน", "atm", "mmHg"] },
  { id: "stu-conv-energy-joule", name: "แปลงหน่วยพลังงาน (J / kJ / cal / kcal / eV)", short: "แปลงหน่วยพลังงาน", tag: "แปลงหน่วยพลังงานทางฟิสิกส์ เคมี และโภชนาการ", def: 1000, units: [{ id: "j", label: "จูล (J)", factor: 1 }, { id: "kj", label: "กิโลจูล (kJ)", factor: 1000 }, { id: "cal", label: "แคลอรี (cal)", factor: 4.184 }, { id: "kcal", label: "กิโลแคลอรี (kcal)", factor: 4184 }, { id: "wh", label: "วัตต์-ชั่วโมง (Wh)", factor: 3600 }], kw: ["พลังงาน", "จูล", "แคลอรี"] },
  { id: "stu-conv-angle-rad", name: "แปลงหน่วยมุม องศา ↔ เรเดียน ↔ กราเดียน", short: "แปลงองศา ↔ เรเดียน", tag: "แปลงหน่วยมุมสำหรับตรีโกณมิติ แคลคูลัส และฟิสิกส์", def: 180, units: [{ id: "deg", label: "องศา (°)", factor: 0.0174532925 }, { id: "rad", label: "เรเดียน (rad)", factor: 1 }, { id: "grad", label: "กราเดียน (grad)", factor: 0.0157079633 }, { id: "rev", label: "รอบ (rev)", factor: 6.283185307 }], kw: ["องศา", "เรเดียน", "ตรีโกณ"] },
  { id: "stu-conv-speed-ms", name: "แปลงความเร็ว m/s ↔ km/h ↔ mph ↔ knots", short: "แปลง m/s ↔ km/h", tag: "แปลงหน่วยอัตราเร็วสำหรับโจทย์กลศาสตร์และฟิสิกส์", def: 72, units: [{ id: "kmh", label: "กม./ชม. (km/h)", factor: 0.2777778 }, { id: "ms", label: "เมตร/วินาที (m/s)", factor: 1 }, { id: "mph", label: "ไมล์/ชม. (mph)", factor: 0.44704 }, { id: "knot", label: "นอต (knots)", factor: 0.514444 }], kw: ["ความเร็ว", "m/s", "km/h"] },
  { id: "stu-conv-force-newton", name: "แปลงหน่วยแรง (N / kN / kgf / lbf / dyne)", short: "แปลงหน่วยแรง", tag: "แปลงหน่วยแรงในวิชากลศาสตร์และวิศวกรรมพื้นฐาน", def: 100, units: [{ id: "n", label: "นิวตัน (N)", factor: 1 }, { id: "kn", label: "กิโลนิวตัน (kN)", factor: 1000 }, { id: "kgf", label: "กิโลกรัมแรง (kgf)", factor: 9.80665 }, { id: "lbf", label: "ปอนด์แรง (lbf)", factor: 4.44822 }], kw: ["แรง", "นิวตัน"] },
  { id: "stu-conv-power-watt", name: "แปลงหน่วยกำลัง (W / kW / MW / HP)", short: "แปลงวัตต์ ↔ แรงม้า", tag: "แปลงกำลังไฟฟ้าและกำลังเครื่องยนต์เป็นแรงม้า (HP)", def: 1500, units: [{ id: "w", label: "วัตต์ (W)", factor: 1 }, { id: "kw", label: "กิโลวัตต์ (kW)", factor: 1000 }, { id: "hp", label: "แรงม้า (HP)", factor: 745.7 }, { id: "mw", label: "เมกะวัตต์ (MW)", factor: 1000000 }], kw: ["กำลัง", "วัตต์", "แรงม้า"] },
  { id: "stu-conv-data-bytes", name: "แปลงขนาดข้อมูลคอมพิวเตอร์ (B / KB / MB / GB / TB)", short: "แปลง KB / MB / GB", tag: "แปลงหน่วยความจุข้อมูลฐาน 1024 สำหรับนักศึกษาไอที", def: 1024, units: [{ id: "kb", label: "กิโลไบต์ (KB)", factor: 1024 }, { id: "mb", label: "เมกะไบต์ (MB)", factor: 1048576 }, { id: "gb", label: "กิกะไบต์ (GB)", factor: 1073741824 }, { id: "tb", label: "เทราไบต์ (TB)", factor: 1099511627776 }], kw: ["ไบต์", "MB", "GB"] },
  { id: "stu-conv-bitrate", name: "แปลงความเร็วเน็ต (kbps / Mbps / Gbps / MB/s)", short: "แปลง Mbps ↔ MB/s", tag: "แปลงบิตเรตเครือข่ายเป็นความเร็วดาวน์โหลดจริง MB/s", def: 100, units: [{ id: "mbps", label: "เมกะบิต/วิ (Mbps)", factor: 1 }, { id: "mbs", label: "เมกะไบต์/วิ (MB/s)", factor: 8 }, { id: "kbps", label: "กิโลบิต/วิ (kbps)", factor: 0.001 }, { id: "gbps", label: "กิกะบิต/วิ (Gbps)", factor: 1000 }], kw: ["Mbps", "MB/s", "เน็ต"] },
  { id: "stu-conv-freq-hz", name: "แปลงหน่วยความถี่ (Hz / kHz / MHz / GHz)", short: "แปลงความถี่ Hz", tag: "แปลงความถี่คลื่นเสียง สัญญาณวิทยุ และซีพียู", def: 2400, units: [{ id: "hz", label: "เฮิรตซ์ (Hz)", factor: 1 }, { id: "khz", label: "กิโลเฮิรตซ์ (kHz)", factor: 1000 }, { id: "mhz", label: "เมกะเฮิรตซ์ (MHz)", factor: 1e6 }, { id: "ghz", label: "กิกะเฮิรตซ์ (GHz)", factor: 1e9 }], kw: ["ความถี่", "MHz", "GHz"] },
  { id: "stu-conv-time-sci", name: "แปลงหน่วยเวลาละเอียด (ns / µs / ms / s / min)", short: "แปลงเวลา ms / µs", tag: "แปลงหน่วยเวลาขนาดเล็กสำหรับคอมพิวเตอร์และแล็บฟิสิกส์", def: 500, units: [{ id: "ns", label: "นาโนวินาที (ns)", factor: 1e-9 }, { id: "us", label: "ไมโครวินาที (µs)", factor: 1e-6 }, { id: "ms", label: "มิลลิวินาที (ms)", factor: 0.001 }, { id: "s", label: "วินาที (s)", factor: 1 }, { id: "min", label: "นาที (min)", factor: 60 }], kw: ["มิลลิวินาที", "เวลา"] },
  { id: "stu-conv-area-metric", name: "แปลงหน่วยพื้นที่ (ตร.ซม. / ตร.ม. / เฮกตาร์ / ไร่)", short: "แปลงพื้นที่ ตร.ม./ไร่", tag: "แปลงพื้นที่เมตริกและหน่วยไร่ไทยสำหรับงานสำรวจ", def: 1600, units: [{ id: "cm2", label: "ตร.ซม. (cm²)", factor: 0.0001 }, { id: "m2", label: "ตร.ม. (m²)", factor: 1 }, { id: "rai", label: "ไร่ไทย", factor: 1600 }, { id: "ha", label: "เฮกตาร์ (ha)", factor: 10000 }], kw: ["พื้นที่", "ตร.ม.", "ไร่"] },
  { id: "stu-conv-electric-res", name: "แปลงหน่วยความต้านทานไฟฟ้า (Ω / kΩ / MΩ)", short: "แปลงโอห์ม Ω / kΩ", tag: "แปลงค่าความต้านทานวงจรอิเล็กทรอนิกส์", def: 4700, units: [{ id: "ohm", label: "โอห์ม (Ω)", factor: 1 }, { id: "kohm", label: "กิโลโอห์ม (kΩ)", factor: 1000 }, { id: "mohm", label: "เมกะโอห์ม (MΩ)", factor: 1e6 }], kw: ["โอห์ม", "วงจรไฟฟ้า"] },
  { id: "stu-conv-capacitance", name: "แปลงค่าความจุไฟฟ้า (pF / nF / µF / mF)", short: "แปลงความจุ µF/nF", tag: "แปลงค่าตัวเก็บประจุสำหรับงานวงจรและอิเล็กทรอนิกส์", def: 100, units: [{ id: "pf", label: "พิโคฟารัด (pF)", factor: 1e-12 }, { id: "nf", label: "นาโนฟารัด (nF)", factor: 1e-9 }, { id: "uf", label: "ไมโครฟารัด (µF)", factor: 1e-6 }, { id: "mf", label: "มิลลิฟารัด (mF)", factor: 1e-3 }], kw: ["ฟารัด", "ตัวเก็บประจุ"] },
  { id: "stu-conv-current", name: "แปลงหน่วยกระแสไฟฟ้า (µA / mA / A)", short: "แปลงกระแส mA ↔ A", tag: "แปลงกระแสไฟฟ้าขนาดเล็กในวงจรไมโครคอนโทรลเลอร์", def: 250, units: [{ id: "ua", label: "ไมโครแอมป์ (µA)", factor: 1e-6 }, { id: "ma", label: "มิลลิแอมป์ (mA)", factor: 0.001 }, { id: "a", label: "แอมแปร์ (A)", factor: 1 }], kw: ["แอมแปร์", "mA"] },
  { id: "stu-conv-voltage", name: "แปลงหน่วยแรงดันไฟฟ้า (mV / V / kV)", short: "แปลงโวลต์ mV ↔ V", tag: "แปลงแรงดันสัญญาณเซนเซอร์และไฟฟ้ากำลัง", def: 3300, units: [{ id: "mv", label: "มิลลิโวลต์ (mV)", factor: 0.001 }, { id: "v", label: "โวลต์ (V)", factor: 1 }, { id: "kv", label: "กิโลโวลต์ (kV)", factor: 1000 }], kw: ["โวลต์", "mV"] },
  { id: "stu-conv-micro-length", name: "แปลงความยาวระดับเซลล์ (nm / µm / mm)", short: "แปลง nm / µm / mm", tag: "แปลงหน่วยความยาวระดับจุลภาคสำหรับชีววิทยาและนาโนเทคโนโลยี", def: 500, units: [{ id: "nm", label: "นาโนเมตร (nm)", factor: 1e-9 }, { id: "um", label: "ไมโครเมตร (µm)", factor: 1e-6 }, { id: "mm", label: "มิลลิเมตร (mm)", factor: 0.001 }], kw: ["นาโนเมตร", "ไมโครเมตร"] },
  { id: "stu-conv-astro-dist", name: "แปลงระยะทางดาราศาสตร์ (km / AU / ปีแสง)", short: "แปลงระยะดาราศาสตร์", tag: "แปลงระยะทางอวกาศระหว่างกิโลเมตร หน่วยดาราศาสตร์ และปีแสง", def: 1, units: [{ id: "au", label: "หน่วยดาราศาสตร์ (AU)", factor: 149597870.7 }, { id: "km", label: "กิโลเมตร (km)", factor: 1 }, { id: "ly", label: "ปีแสง (Light-year)", factor: 9.4607e12 }], kw: ["ดาราศาสตร์", "ปีแสง", "AU"] },
  { id: "stu-conv-density-unit", name: "แปลงหน่วยความหนาแน่น (g/cm³ ↔ kg/m³)", short: "แปลง g/cm³ ↔ kg/m³", tag: "แปลงความหนาแน่นสารระหว่างหน่วยแล็บเคมีและ SI", def: 1, units: [{ id: "gcm3", label: "กรัม/ลบ.ซม. (g/cm³)", factor: 1000 }, { id: "kgm3", label: "กิโลกรัม/ลบ.ม. (kg/m³)", factor: 1 }, { id: "gl", label: "กรัม/ลิตร (g/L)", factor: 1 }], kw: ["ความหนาแน่น"] },
  { id: "stu-conv-torque-unit", name: "แปลงหน่วยทอร์ก (N·m / kgf·m / lbf·ft)", short: "แปลงหน่วยทอร์ก", tag: "แปลงโมเมนต์แรงบิดสำหรับวิศวกรรมเครื่องกล", def: 50, units: [{ id: "nm", label: "นิวตัน-เมตร (N·m)", factor: 1 }, { id: "kgfm", label: "kgf·m", factor: 9.80665 }, { id: "lbfft", label: "ฟุต-ปอนด์ (lbf·ft)", factor: 1.35582 }], kw: ["ทอร์ก", "แรงบิด"] },
  { id: "stu-conv-flow-unit", name: "แปลงอัตราการไหล (L/min / m³/h / mL/s)", short: "แปลงอัตราการไหล", tag: "แปลงหน่วยการไหลของน้ำและของเหลวในห้องแล็บ", def: 10, units: [{ id: "lmin", label: "ลิตร/นาที (L/min)", factor: 1 }, { id: "mls", label: "มิลลิลิตร/วินาที (mL/s)", factor: 0.06 }, { id: "m3h", label: "ลบ.ม./ชั่วโมง (m³/h)", factor: 16.6667 }], kw: ["อัตราการไหล"] },
  { id: "stu-conv-css-units", name: "แปลงหน่วยออกแบบเว็บ (px / rem / pt / cm)", short: "แปลง px ↔ rem ↔ pt", tag: "แปลงหน่วย CSS และงานสิ่งพิมพ์ (ฐาน 16px = 1rem)", def: 16, units: [{ id: "px", label: "พิกเซล (px)", factor: 1 }, { id: "rem", label: "rem (ฐาน 16px)", factor: 16 }, { id: "pt", label: "พอยต์ฟอนต์ (pt)", factor: 1.333333 }, { id: "cm", label: "เซนติเมตร (96 DPI)", factor: 37.7953 }], kw: ["px", "rem", "CSS"] },
  { id: "stu-conv-gpa-scale", name: "เทียบเกรดเฉลี่ย 4.00 ↔ ร้อยละ 100 ↔ 5.00", short: "เทียบเกรด 4.00 ↔ %", tag: "เทียบสเกลเกรดเฉลี่ยไทยกับระบบเปอร์เซ็นต์ต่างประเทศ", def: 3.5, units: [{ id: "g4", label: "ระบบ 4.00 (ไทย/สหรัฐฯ)", factor: 25 }, { id: "pct", label: "ร้อยละ (%)", factor: 1 }, { id: "g5", label: "ระบบ 5.00", factor: 20 }], kw: ["GPA", "เทียบเกรด"] },
  { id: "stu-conv-english-cefr", name: "เทียบคะแนนภาษาอังกฤษ IELTS ↔ TOEIC ↔ CEFR", short: "เทียบ IELTS ↔ TOEIC", tag: "เทียบระดับคะแนนภาษาอังกฤษมาตรฐานสากลโดยประมาณ", def: 6.5, units: [{ id: "ielts", label: "IELTS Band (0-9)", factor: 110 }, { id: "toeic", label: "TOEIC (10-990)", factor: 1 }, { id: "toefl", label: "TOEFL iBT (0-120)", factor: 8.25 }], kw: ["IELTS", "TOEIC", "CEFR"] },
  { id: "stu-conv-thai-buddhist-year", name: "แปลงปี พ.ศ. ↔ ค.ศ. ↔ ร.ศ. (ประวัติศาสตร์)", short: "แปลง พ.ศ. ↔ ค.ศ. ↔ ร.ศ.", tag: "แปลงศักราชสำหรับเขียนรายงานประวัติศาสตร์และอ้างอิง", def: 2569, units: [{ id: "be", label: "พ.ศ. (พุทธศักราช)", factor: 1, offset: -543 }, { id: "ad", label: "ค.ศ. (คริสต์ศักราช)", factor: 1, offset: 0 }, { id: "rs", label: "ร.ศ. (รัตนโกสินทรศก)", factor: 1, offset: 1781 }], kw: ["พ.ศ.", "ค.ศ.", "ร.ศ."] },
  { id: "stu-conv-paper-words", name: "แปลงจำนวนคำ ↔ หน้ากระดาษ A4 รายงาน", short: "แปลงจำนวนคำ ↔ หน้า A4", tag: "ประมาณจำนวนหน้ากระดาษรายงานจากจำนวนคำ (เฉลี่ย 350 คำ/หน้า)", def: 1500, units: [{ id: "words", label: "จำนวนคำ (Words)", factor: 1 }, { id: "pages", label: "หน้ากระดาษ A4 (Double)", factor: 300 }, { id: "pages1", label: "หน้ากระดาษ A4 (Single)", factor: 500 }], kw: ["จำนวนคำ", "หน้ากระดาษ"] },
  { id: "stu-conv-study-credit-hrs", name: "แปลงหน่วยกิต ↔ ชั่วโมงเรียนตลอดเทอม (15 สัปดาห์)", short: "หน่วยกิต ↔ ชม.เรียน", tag: "แปลงหน่วยกิตบรรยายและแล็บเป็นชั่วโมงเรียนรวมตลอดภาคการศึกษา", def: 3, units: [{ id: "credit", label: "หน่วยกิตบรรยาย", factor: 15 }, { id: "hours", label: "ชั่วโมงเรียน/เทอม", factor: 1 }, { id: "lab", label: "หน่วยกิตปฏิบัติการ", factor: 45 }], kw: ["หน่วยกิต", "ชั่วโมงเรียน"] },
  { id: "stu-conv-inch-cm-proj", name: "แปลงนิ้ว ↔ ฟุต ↔ ซม. ↔ ม. (งานออกแบบ/สถาปัตย์)", short: "แปลงนิ้ว ↔ ซม./ฟุต", tag: "แปลงขนาดงานโมเดลและแบบแปลนระหว่างระบบอิมพีเรียลกับเมตริก", def: 12, units: [{ id: "inch", label: "นิ้ว (inch)", factor: 2.54 }, { id: "ft", label: "ฟุต (ft)", factor: 30.48 }, { id: "cm", label: "เซนติเมตร (cm)", factor: 1 }, { id: "m", label: "เมตร (m)", factor: 100 }], kw: ["นิ้ว", "ฟุต", "เซนติเมตร"] },
  { id: "stu-conv-music-bpm", name: "แปลงจังหวะดนตรี BPM ↔ มิลลิวินาที/บีต", short: "แปลง BPM ดนตรี", tag: "แปลงความเร็วจังหวะเพลงสำหรับนักศึกษาดนตรีและตัดต่อ", def: 120, units: [{ id: "bpm", label: "BPM (บีต/นาที)", factor: 1 }, { id: "bps", label: "บีต/วินาที (Hz)", factor: 60 }], kw: ["BPM", "ดนตรี"] },
  { id: "stu-conv-fps-ms", name: "แปลงเฟรมเรตวิดีโอ FPS ↔ เฟรม/นาที", short: "แปลง FPS วิดีโอ", tag: "คำนวณจำนวนเฟรมทั้งหมดสำหรับงานแอนิเมชันและกราฟิก", def: 24, units: [{ id: "fps", label: "เฟรม/วินาที (FPS)", factor: 1 }, { id: "fpm", label: "เฟรม/นาที", factor: 1 / 60 }], kw: ["FPS", "แอนิเมชัน"] },
  { id: "stu-conv-illuminance", name: "แปลงความสว่างแสง (Lux / Foot-candle)", short: "แปลงความสว่าง Lux", tag: "แปลงหน่วยความสว่างห้องอ่านหนังสือและงานแล็บแสง", def: 500, units: [{ id: "lux", label: "ลักซ์ (Lux)", factor: 1 }, { id: "fc", label: "ฟุต-แคนเดิล (fc)", factor: 10.7639 }], kw: ["Lux", "ความสว่าง"] },
  { id: "stu-conv-magnetic", name: "แปลงสนามแม่เหล็ก (Tesla / Gauss / mT)", short: "แปลง Tesla ↔ Gauss", tag: "แปลงหน่วยความเข้มสนามแม่เหล็กในฟิสิกส์แม่เหล็กไฟฟ้า", def: 1, units: [{ id: "t", label: "เทสลา (T)", factor: 10000 }, { id: "mt", label: "มิลลิเทสลา (mT)", factor: 10 }, { id: "g", label: "เกาส์ (Gauss)", factor: 1 }], kw: ["Tesla", "Gauss", "แม่เหล็ก"] },
  { id: "stu-conv-radiation", name: "แปลงหน่วยรังสี (Sv / mSv / µSv)", short: "แปลงหน่วยรังสี Sv", tag: "แปลงปริมาณรังสีสมมูลสำหรับฟิสิกส์นิวเคลียร์และรังสีเทคนิค", def: 1, units: [{ id: "sv", label: "ซีเวิร์ต (Sv)", factor: 1000000 }, { id: "msv", label: "มิลลิซีเวิร์ต (mSv)", factor: 1000 }, { id: "usv", label: "ไมโครซีเวิร์ต (µSv)", factor: 1 }], kw: ["รังสี", "ซีเวิร์ต"] },
  { id: "stu-conv-fuel-lab", name: "แปลงอัตราสิ้นเปลือง (km/L ↔ L/100km ↔ mpg)", short: "แปลง km/L ↔ mpg", tag: "แปลงหน่วยประหยัดพลังงานสำหรับโครงงานยานยนต์", def: 15, units: [{ id: "kml", label: "กม./ลิตร (km/L)", factor: 1 }, { id: "mpg", label: "ไมล์/แกลลอน US (mpg)", factor: 0.425144 }], kw: ["km/L", "mpg"] },
  { id: "stu-conv-cooking-homeec", name: "แปลงหน่วยตวงอาหารคหกรรม (ช้อนชา/ช้อนโต๊ะ/ถ้วย/mL)", short: "แปลงช้อนโต๊ะ/ถ้วย/mL", tag: "แปลงปริมาตรตวงส่วนผสมสำหรับวิชาคหกรรมและวิทยาศาสตร์อาหาร", def: 1, units: [{ id: "cup", label: "ถ้วยตวง (240 mL)", factor: 240 }, { id: "tbsp", label: "ช้อนโต๊ะ (15 mL)", factor: 15 }, { id: "tsp", label: "ช้อนชา (5 mL)", factor: 5 }, { id: "ml", label: "มิลลิลิตร (mL)", factor: 1 }], kw: ["ถ้วยตวง", "ช้อนโต๊ะ"] },
  { id: "stu-conv-viscosity", name: "แปลงความหนืดของไหล (Pa·s / cP / P)", short: "แปลงความหนืด cP", tag: "แปลงหน่วยความหนืดพลวัตในวิชากลศาสตร์ของไหลและเคมี", def: 1, units: [{ id: "pas", label: "Pa·s", factor: 1000 }, { id: "p", label: "Poise (P)", factor: 100 }, { id: "cp", label: "Centipoise (cP)", factor: 1 }], kw: ["ความหนืด", "cP"] },
  { id: "stu-conv-molar-mass-conc", name: "แปลงความเข้มข้น mg/L ↔ g/L ↔ µg/mL", short: "แปลง mg/L ↔ µg/mL", tag: "แปลงหน่วยความเข้มข้นสารละลายในห้องปฏิบัติการชีวเคมี", def: 50, units: [{ id: "mgl", label: "mg/L (ppm)", factor: 1 }, { id: "ugml", label: "µg/mL", factor: 1 }, { id: "gl", label: "g/L", factor: 1000 }, { id: "ugl", label: "µg/L (ppb)", factor: 0.001 }], kw: ["mg/L", "ppm", "ppb"] },
  { id: "stu-conv-inductance", name: "แปลงค่าความเหนี่ยวนำไฟฟ้า (µH / mH / H)", short: "แปลงความเหนี่ยวนำ H", tag: "แปลงค่าขดลวดเหนี่ยวนำสำหรับวิชาไฟฟ้าและอิเล็กทรอนิกส์", def: 100, units: [{ id: "uh", label: "ไมโครเฮนรี (µH)", factor: 1e-6 }, { id: "mh", label: "มิลลิเฮนรี (mH)", factor: 0.001 }, { id: "h", label: "เฮนรี (H)", factor: 1 }], kw: ["เฮนรี", "ขดลวด"] },
  { id: "stu-conv-charge-unit", name: "แปลงประจุไฟฟ้า (C / mC / µC / mAh)", short: "แปลงคูลอมบ์ ↔ mAh", tag: "แปลงประจุคูลอมบ์กับความจุแบตเตอรี่ mAh", def: 1000, units: [{ id: "mah", label: "มิลลิแอมป์-ชม. (mAh)", factor: 3.6 }, { id: "c", label: "คูลอมบ์ (C)", factor: 1 }, { id: "mc", label: "มิลลิคูลอมบ์ (mC)", factor: 0.001 }], kw: ["คูลอมบ์", "mAh"] },
  { id: "stu-conv-conductance", name: "แปลงค่าความนำไฟฟ้า (µS / mS / S)", short: "แปลงความนำไฟฟ้า S", tag: "แปลงค่า EC ความนำไฟฟ้าของน้ำและดินสำหรับงานแล็บเกษตร", def: 500, units: [{ id: "us", label: "ไมโครซีเมนส์ (µS)", factor: 1e-6 }, { id: "ms", label: "มิลลิซีเมนส์ (mS)", factor: 0.001 }, { id: "s", label: "ซีเมนส์ (S)", factor: 1 }], kw: ["ค่า EC", "ซีเมนส์"] },
  { id: "stu-conv-luminous-flux", name: "แปลงฟลักซ์แสง ลูเมน ↔ แรงเทียน (cd)", short: "แปลงลูเมน ↔ แรงเทียน", tag: "แปลงหน่วยแสงสว่างสำหรับวิชาฟิสิกส์แสงและสถาปัตยกรรม", def: 800, units: [{ id: "lm", label: "ลูเมน (lm)", factor: 1 }, { id: "cd", label: "แคนเดลา (4π sr)", factor: 12.56637 }], kw: ["ลูเมน", "แคนเดลา"] },
  { id: "stu-conv-sound-wavelength", name: "แปลงความยาวคลื่นแสง (nm ↔ µm ↔ Å)", short: "แปลง nm ↔ อังสตรอม", tag: "แปลงหน่วยความยาวคลื่นแสงและรังสีเอกซ์", def: 550, units: [{ id: "nm", label: "นาโนเมตร (nm)", factor: 1 }, { id: "ang", label: "อังสตรอม (Å)", factor: 0.1 }, { id: "um", label: "ไมโครเมตร (µm)", factor: 1000 }], kw: ["อังสตรอม", "ความยาวคลื่น"] },
  { id: "stu-conv-typography-em", name: "แปลงขนาดฟอนต์งานพิมพ์ (pt / mm / in)", short: "แปลง pt ↔ mm", tag: "แปลงขนาดตัวอักษรสำหรับจัดหน้ารายงานและโปสเตอร์", def: 16, units: [{ id: "pt", label: "พอยต์ (pt)", factor: 0.352778 }, { id: "mm", label: "มิลลิเมตร (mm)", factor: 1 }, { id: "in", label: "นิ้ว (in)", factor: 25.4 }], kw: ["ฟอนต์", "พอยต์"] },
  { id: "stu-conv-accel-g", name: "แปลงความเร่ง (m/s² ↔ ค่า g ↔ ft/s²)", short: "แปลง m/s² ↔ ค่า g", tag: "แปลงความเร่งเชิงเส้นและแรงจีสำหรับฟิสิกส์กลศาสตร์", def: 9.81, units: [{ id: "ms2", label: "เมตร/วินาที² (m/s²)", factor: 1 }, { id: "g", label: "แรงจี (g)", factor: 9.80665 }, { id: "fts2", label: "ฟุต/วินาที² (ft/s²)", factor: 0.3048 }], kw: ["ความเร่ง", "แรงจี"] },
  { id: "stu-conv-angular-vel", name: "แปลงความเร็วเชิงมุม (RPM ↔ rad/s ↔ deg/s)", short: "แปลง RPM ↔ rad/s", tag: "แปลงรอบหมุนมอเตอร์เป็นความเร็วเชิงมุม", def: 60, units: [{ id: "rpm", label: "รอบ/นาที (RPM)", factor: 0.1047198 }, { id: "rads", label: "เรเดียน/วิ (rad/s)", factor: 1 }, { id: "degs", label: "องศา/วิ (deg/s)", factor: 0.0174533 }], kw: ["RPM", "rad/s"] },
  { id: "stu-conv-thermal-cond", name: "แปลงค่าพลังงานไฟฟ้า kWh ↔ จูล ↔ MJ", short: "แปลง kWh ↔ เมกะจูล", tag: "แปลงหน่วยไฟฟ้า kWh เป็นจูลสำหรับโจทย์ฟิสิกส์ ม.ปลาย", def: 1, units: [{ id: "kwh", label: "กิโลวัตต์-ชั่วโมง (kWh)", factor: 3.6 }, { id: "mj", label: "เมกะจูล (MJ)", factor: 1 }, { id: "kj", label: "กิโลจูล (kJ)", factor: 0.001 }], kw: ["kWh", "เมกะจูล"] },
  { id: "stu-conv-calorie-exercise", name: "แปลงก้าวเดิน ↔ กิโลเมตร ↔ แคลอรี (พละ)", short: "แปลงก้าวเดิน ↔ กม.", tag: "ประมาณระยะทางจากจำนวนก้าวเดินสำหรับวิชาพลศึกษาและสุขภาพ", def: 5000, units: [{ id: "steps", label: "จำนวนก้าว", factor: 0.00075 }, { id: "km", label: "กิโลเมตร (km)", factor: 1 }, { id: "m", label: "เมตร (m)", factor: 0.001 }], kw: ["ก้าวเดิน", "พลศึกษา"] },
];

// ============================================================================
// 5. แบบฟอร์ม จดหมาย อีเมล และโครงร่างรายงานวัยเรียน (50 เครื่องมือ)
// ============================================================================
const STUDENT_TEMPLATES: Array<[string, string, string, string, string]> = [
  ["stu-tpl-sick-leave", "ร่างใบลาป่วยส่งอาจารย์/ครูประจำชั้น", "ร่างใบลาป่วยเรียน", "สร้างข้อความขอลาป่วยที่สุภาพครบถ้วนสำหรับส่งอีเมลหรือไลน์", "เรียน อาจารย์{{teacher}}\n\nดิฉัน/กระผม {{student}} รหัสนักศึกษา {{id}} ขอความอนุเคราะห์ลาป่วยในรายวิชา {{subject}} วันที่ {{date}} เนื่องจาก {{reason}} และจะติดตามงานย้อนหลังให้ครบถ้วนครับ/ค่ะ\n\nขอแสดงความนับถือ\n{{student}}"],
  ["stu-tpl-personal-leave", "ร่างใบลากิจนักศึกษา/นักเรียน", "ร่างใบลากิจเรียน", "สร้างข้อความขอลากิจอย่างสุภาพเพื่อแจ้งอาจารย์ล่วงหน้า", "เรียน อาจารย์{{teacher}}\n\nกระผม/ดิฉัน {{student}} ({{id}}) ขออนุญาตลากิจในรายวิชา {{subject}} วันที่ {{date}} เนื่องจาก {{reason}} ทั้งนี้ได้ประสานเพื่อนร่วมชั้นเพื่อตามงานเรียบร้อยแล้วครับ/ค่ะ\n\nขอแสดงความนับถือ\n{{student}}"],
  ["stu-tpl-email-advisor", "ร่างอีเมลนัดพบอาจารย์ที่ปรึกษา", "อีเมลนัดอาจารย์", "สร้างอีเมลขอนัดหมายเข้าพบอาจารย์ที่ปรึกษาอย่างมืออาชีพ", "เรื่อง: ขอนัดหมายเข้าพบเพื่อปรึกษา{{subject}}\n\nเรียน อาจารย์{{teacher}}\n\nกระผม/ดิฉัน {{student}} รหัส {{id}} ขออนุญาตนัดเข้าพบเพื่อปรึกษาเรื่อง {{reason}} ในช่วงวันที่ {{date}} หากอาจารย์สะดวกช่วงเวลาใดรบกวนแจ้งได้เลยครับ/ค่ะ\n\nขอแสดงความนับถือ\n{{student}}"],
  ["stu-tpl-ask-rec-letter", "ร่างอีเมลขอจดหมายรับรอง (Recommendation Letter)", "ขอจดหมายรับรอง", "ร่างอีเมลขอ Recommendation Letter จากอาจารย์เพื่อยื่นทุนหรือเรียนต่อ", "เรื่อง: ขอความอนุเคราะห์จดหมายรับรอง (Recommendation Letter)\n\nเรียน อาจารย์{{teacher}}\n\nกระผม/ดิฉัน {{student}} ({{id}}) เคยเรียนวิชา {{subject}} กับอาจารย์ ขณะนี้กำลังสมัคร {{reason}} กำหนดส่งวันที่ {{date}} จึงขอความอนุเคราะห์จดหมายรับรองจากอาจารย์ครับ/ค่ะ\n\nขอแสดงความนับถือ\n{{student}}"],
  ["stu-tpl-extension-req", "ร่างอีเมลขอขยายเวลาส่งงาน/รายงาน", "ขอเลื่อนส่งงาน", "ร่างคำขอผ่อนผันเวลาส่งงานอย่างสุภาพและมีความรับผิดชอบ", "เรื่อง: ขออนุญาตขยายเวลาส่งงานวิชา {{subject}}\n\nเรียน อาจารย์{{teacher}}\n\nกระผม/ดิฉัน {{student}} ({{id}}) ขออนุญาตชี้แจงเหตุจำเป็น {{reason}} และขอความอนุเคราะห์ส่งงานภายในวันที่ {{date}} ครับ/ค่ะ\n\nขอแสดงความนับถือ\n{{student}}"],
  ["stu-tpl-grade-inquiry", "ร่างอีเมลสอบถามคะแนน/ขอดูผลสอบ", "อีเมลสอบถามคะแนน", "ร่างอีเมลขอดูรายละเอียดคะแนนอย่างสุภาพไม่ก้าวร้าว", "เรื่อง: ขอความอนุเคราะห์ตรวจสอบคะแนนวิชา {{subject}}\n\nเรียน อาจารย์{{teacher}}\n\nกระผม/ดิฉัน {{student}} ({{id}}) ขออนุญาตสอบถามรายละเอียดคะแนนในส่วน {{reason}} เพื่อนำไปปรับปรุงการเรียนให้ดียิ่งขึ้นครับ/ค่ะ\n\nขอแสดงความนับถือ\n{{student}}"],
  ["stu-tpl-intern-apply", "ร่างอีเมลสมัครฝึกงาน/สหกิจศึกษา", "อีเมลสมัครฝึกงาน", "สร้างอีเมลสมัครฝึกงานภาษาไทยที่โดดเด่นพร้อมแนบเรซูเม่", "เรื่อง: สมัครฝึกงานตำแหน่ง {{subject}} — {{student}}\n\nเรียน ฝ่ายทรัพยากรบุคคล {{teacher}}\n\nกระผม/ดิฉัน {{student}} นักศึกษา {{id}} มีความสนใจสมัครฝึกงานในตำแหน่ง {{subject}} ช่วงวันที่ {{date}} โดยมีความถนัดด้าน {{reason}} พร้อมแนบเรซูเม่และทรานสคริปต์มาเพื่อพิจารณาครับ/ค่ะ\n\nขอแสดงความนับถือ\n{{student}}"],
  ["stu-tpl-intern-followup", "ร่างอีเมลติดตามผลสมัครฝึกงาน", "ติดตามผลฝึกงาน", "ร่างอีเมลสอบถามความคืบหน้าการสมัครฝึกงานอย่างสุภาพ", "เรื่อง: ติดตามผลการสมัครฝึกงานตำแหน่ง {{subject}} — {{student}}\n\nเรียน ฝ่ายบุคคล {{teacher}}\n\nสืบเนื่องจากได้ส่งใบสมัครฝึกงานเมื่อวันที่ {{date}} กระผม/ดิฉัน {{student}} ({{id}}) ขออนุญาตสอบถามความคืบหน้าและยินดีให้ข้อมูลเพิ่มเติมด้าน {{reason}} ครับ/ค่ะ\n\nขอแสดงความนับถือ\n{{student}}"],
  ["stu-tpl-intern-thankyou", "ร่างอีเมลขอบคุณหลังสัมภาษณ์ฝึกงาน", "ขอบคุณสัมภาษณ์ฝึกงาน", "สร้างอีเมลขอบคุณพี่เลี้ยง/HR หลังจบการสัมภาษณ์ฝึกงาน", "เรื่อง: ขอบคุณสำหรับโอกาสในการสัมภาษณ์ตำแหน่ง {{subject}}\n\nเรียน {{teacher}}\n\nกระผม/ดิฉัน {{student}} ({{id}}) ขอขอบพระคุณสำหรับเวลาและคำแนะนำในการสัมภาษณ์วันที่ {{date}} ซึ่งทำให้เข้าใจบทบาท {{reason}} มากยิ่งขึ้นครับ/ค่ะ\n\nขอแสดงความนับถือ\n{{student}}"],
  ["stu-tpl-scholarship-sop", "ร่างโครงร่างเรียงความขอทุนการศึกษา (SOP)", "โครงเรียงความขอทุน", "วางโครงสร้าง Statement of Purpose สำหรับสมัครทุนการศึกษา", "เรียงความขอรับทุนการศึกษา: {{subject}}\nผู้สมัคร: {{student}} ({{id}})\n\n1. แรงบันดาลใจและเป้าหมาย: {{reason}}\n2. ผลงานและความมุ่งมั่นที่ผ่านมา: ระบุโครงการ/เกรด/กิจกรรมเด่น\n3. แผนการใช้ทุนและประโยชน์ต่อสังคมในอนาคต ({{date}})\n4. สรุปคำมั่นสัญญาต่อคณะกรรมการ {{teacher}}"],
  ["stu-tpl-tcas-portfolio-intro", "ร่างคำนำ Portfolio TCAS รอบ 1", "คำนำ Portfolio TCAS", "สร้างข้อความคำนำแฟ้มสะสมผลงานยื่นเข้ามหาวิทยาลัย", "คำนำ\n\nแฟ้มสะสมผลงาน (Portfolio) เล่มนี้จัดทำขึ้นโดย {{student}} ({{id}}) เพื่อนำเสนอความสามารถและผลงานด้าน {{subject}} เพื่อประกอบการพิจารณาเข้าศึกษาต่อที่ {{teacher}} ในปีการศึกษา {{date}}\n\nความมุ่งมั่นหลัก: {{reason}}"],
  ["stu-tpl-report-preface", "ร่างคำนำรายงานวิชาการ", "คำนำรายงานวิชาการ", "สร้างหน้าคำนำรายงานมาตรฐานครบองค์ประกอบ", "คำนำ\n\nรายงานฉบับนี้เป็นส่วนหนึ่งของรายวิชา {{subject}} จัดทำโดย {{student}} ({{id}}) โดยมีวัตถุประสงค์เพื่อศึกษาเรื่อง {{reason}} เสนอต่อ {{teacher}} วันที่ {{date}}\n\nผู้จัดทำหวังเป็นอย่างยิ่งว่ารายงานฉบับนี้จะเป็นประโยชน์ต่อผู้สนใจ"],
  ["stu-tpl-abstract-th", "ร่างโครงบทคัดย่อวิจัยภาษาไทย", "โครงบทคัดย่อวิจัย", "วางโครงสร้างบทคัดย่อ (Abstract) ให้ครบวัตถุประสงค์ วิธีวิจัย และผลลัพธ์", "บทคัดย่อ\n\nเรื่อง: {{subject}}\nผู้วิจัย: {{student}} ({{id}}) | อาจารย์ที่ปรึกษา: {{teacher}} | ปี: {{date}}\n\nการวิจัยนี้มีวัตถุประสงค์เพื่อ {{reason}} กลุ่มตัวอย่างที่ใช้ในการศึกษาคือ ... เครื่องมือวิจัยประกอบด้วย ... ผลการวิจัยพบว่า ..."],
  ["stu-tpl-survey-intro", "ร่างคำชี้แจงแบบสอบถามงานวิจัย (PDPA)", "คำชี้แจงแบบสอบถาม", "สร้างข้อความขอความร่วมมือตอบแบบสอบถามพร้อมแจ้งคุ้มครองข้อมูล", "แบบสอบถามเพื่อการวิจัยเรื่อง: {{subject}}\n\nแบบสอบถามนี้จัดทำโดย {{student}} ({{id}}) ภายใต้การดูแลของ {{teacher}} เพื่อศึกษาเรื่อง {{reason}} ข้อมูลของท่านจะถูกเก็บเป็นความลับและนำเสนอในภาพรวมเท่านั้น ({{date}})"],
  ["stu-tpl-interview-consent", "ร่างหนังสือขอสัมภาษณ์เก็บข้อมูลวิจัย", "หนังสือขอสัมภาษณ์", "สร้างข้อความติดต่อผู้ให้สัมภาษณ์เพื่อขอเก็บข้อมูลโครงงาน", "เรื่อง: ขอความอนุเคราะห์สัมภาษณ์เพื่อเก็บข้อมูลวิชา {{subject}}\n\nเรียน {{teacher}}\n\nกระผม/ดิฉัน {{student}} ({{id}}) กำลังทำโครงงานเรื่อง {{reason}} จึงใคร่ขอความอนุเคราะห์สัมภาษณ์ท่านในวันที่ {{date}} ใช้เวลาประมาณ 15–20 นาทีครับ/ค่ะ"],
  ["stu-tpl-site-visit", "ร่างจดหมายขออนุญาตศึกษาดูงาน", "ขออนุญาตศึกษาดูงาน", "สร้างร่างหนังสือขอเข้าศึกษาดูงานสำหรับชมรมหรือรายวิชา", "เรื่อง: ขอความอนุเคราะห์เข้าศึกษาดูงาน\n\nเรียน {{teacher}}\n\nนักศึกษารายวิชา {{subject}} นำโดย {{student}} ({{id}}) มีความประสงค์ขอเข้าศึกษาดูงานเรื่อง {{reason}} ในวันที่ {{date}} เพื่อเสริมสร้างประสบการณ์จริงครับ/ค่ะ"],
  ["stu-tpl-sponsor-club", "ร่างจดหมายขอสปอนเซอร์กิจกรรมชมรม/ค่าย", "ขอสปอนเซอร์ค่าย", "ร่างข้อความขอรับการสนับสนุนจากองค์กรสำหรับค่ายอาสาและชมรม", "เรื่อง: ขอความอนุเคราะห์สนับสนุนโครงการ {{subject}}\n\nเรียน {{teacher}}\n\nชมรม/คณะผู้จัดทำโดย {{student}} ({{id}}) จะจัดกิจกรรม {{reason}} ในวันที่ {{date}} จึงใคร่ขอรับการสนับสนุนงบประมาณหรือผลิตภัณฑ์จากองค์กรของท่านครับ/ค่ะ"],
  ["stu-tpl-club-announce", "ร่างประกาศรับสมัครสมาชิกชมรม/ค่าย", "ประกาศรับสมัครค่าย", "สร้างโพสต์ประชาสัมพันธ์เปิดรับสมัครกิจกรรมนักศึกษา", "เปิดรับสมัครแล้ว! โครงการ {{subject}}\n\nรายละเอียด: {{reason}}\nกำหนดการ: {{date}}\nจัดโดย: {{teacher}}\nติดต่อสอบถาม: {{student}} ({{id}})"],
  ["stu-tpl-group-charter", "ร่างข้อตกลงแบ่งหน้าที่งานกลุ่ม", "ข้อตกลงงานกลุ่ม", "สร้างบันทึกแบ่งหน้าที่และเดดไลน์งานกลุ่มป้องกันปัญหาฟรีไรเดอร์", "บันทึกข้อตกลงงานกลุ่มวิชา {{subject}}\nหัวหน้ากลุ่ม: {{student}} ({{id}}) | อาจารย์ผู้สอน: {{teacher}}\nเดดไลน์ส่งงาน: {{date}}\nขอบเขตและหน้าที่แต่ละคน:\n- {{reason}}"],
  ["stu-tpl-meeting-minutes-stu", "ร่างบันทึกการประชุมงานกลุ่มนักศึกษา", "บันทึกประชุมงานกลุ่ม", "สรุปมติการประชุมกลุ่มและงานค้างของสมาชิกแต่ละคน", "สรุปการประชุมงานกลุ่ม: {{subject}}\nวันที่: {{date}} | ผู้จดบันทึก: {{student}} ({{id}})\nผู้เข้าร่วม/อาจารย์ที่ปรึกษา: {{teacher}}\nมติและงานที่ต้องทำต่อ:\n{{reason}}"],
  ["stu-tpl-presentation-script", "ร่างสคริปต์เปิด-ปิดการพรีเซนต์งาน", "สคริปต์พรีเซนต์งาน", "สร้างบทพูดเปิดและปิดการนำเสนอหน้าชั้นเรียนอย่างมั่นใจ", "สวัสดีครับ/ค่ะ อาจารย์{{teacher}} และเพื่อนๆ ทุกคน\n\nวันนี้ {{student}} ({{id}}) ขอนำเสนอเรื่อง {{subject}} โดยมีประเด็นสำคัญคือ {{reason}} ({{date}})\n\nขอขอบคุณที่รับฟังครับ/ค่ะ หากมีคำถามสามารถสอบถามได้เลยครับ/ค่ะ"],
  ["stu-tpl-defense-qa", "ร่างโครงตอบคำถามสอบป้องกันโครงงาน", "โครงตอบคำถามสอบจบ", "เตรียมกรอบคำตอบเมื่อกรรมการซักถามในวันสอบโปรเจกต์จบ", "แนวทางตอบคำถามสอบป้องกัน: {{subject}}\nผู้นำเสนอ: {{student}} ({{id}}) | กรรมการ: {{teacher}} | วันที่: {{date}}\n\n1. ขอบคุณสำหรับคำถามครับ/ค่ะ\n2. ประเด็นชี้แจงหลัก: {{reason}}\n3. แนวทางพัฒนาต่อในอนาคต: ..."],
  ["stu-tpl-tutor-post", "ร่างประกาศรับสอนพิเศษสำหรับนักศึกษา", "ประกาศรับสอนพิเศษ", "สร้างข้อความโปรโมตบริการติวหนังสือสำหรับหารายได้เสริม", "รับติวตัวต่อตัว / ออนไลน์ วิชา {{subject}}\nผู้สอน: {{student}} ({{id}} / {{teacher}})\nแนวการสอน: {{reason}}\nเวลาที่สะดวก: {{date}}\nทักแชทสอบถามตารางเรียนได้เลย!"],
  ["stu-tpl-dorm-notice-moveout", "ร่างแจ้งย้ายออกหอพักนักศึกษา", "แจ้งย้ายออกหอพัก", "ร่างข้อความแจ้งเจ้าของหอพักล่วงหน้าเพื่อขอคืนเงินประกันเต็มจำนวน", "เรียน ผู้ดูแลหอพัก {{teacher}}\n\nกระผม/ดิฉัน {{student}} ห้อง {{id}} ขออนุญาตแจ้งความประสงค์ย้ายออกในวันที่ {{date}} เรื่อง {{subject}} ({{reason}}) จึงขอความอนุเคราะห์นัดตรวจสภาพห้องและคืนเงินประกันครับ/ค่ะ"],
  ["stu-tpl-dorm-repair", "ร่างแจ้งซ่อมอุปกรณ์ในหอพัก", "แจ้งซ่อมหอพัก", "สร้างข้อความแจ้งซ่อมแอร์ น้ำรั่ว หรือเฟอร์นิเจอร์กับนิติหอพัก", "แจ้งซ่อมห้องพัก {{id}} ({{teacher}})\nผู้แจ้ง: {{student}} | รายการที่ชำรุด: {{subject}}\nอาการเบื้องต้น: {{reason}}\nเวลาที่สะดวกให้ช่างเข้าตรวจ: {{date}}"],
  ["stu-tpl-add-drop-req", "ร่างคำร้องขอเพิ่ม-ถอนรายวิชา", "คำร้องเพิ่ม-ถอนวิชา", "ร่างเหตุผลประกอบคำร้องขอเพิ่มหรือถอนรายวิชาส่งอาจารย์", "เรียน อาจารย์{{teacher}}\n\nกระผม/ดิฉัน {{student}} รหัส {{id}} ขออนุญาตยื่นคำร้องเพิ่ม/ถอนรายวิชา {{subject}} วันที่ {{date}} เนื่องจาก {{reason}} จึงเรียนมาเพื่อโปรดพิจารณาอนุมัติครับ/ค่ะ"],
  ["stu-tpl-exam-conflict", "ร่างคำร้องแจ้งตารางสอบซ้อน", "แจ้งตารางสอบซ้อน", "ร่างข้อความแจ้งสำนักทะเบียนหรืออาจารย์กรณีวันสอบชนกัน", "เรียน {{teacher}}\n\nกระผม/ดิฉัน {{student}} รหัส {{id}} พบว่าตารางสอบรายวิชา {{subject}} วันที่ {{date}} ซ้อนทับกับอีกวิชาหนึ่ง ({{reason}}) จึงขอความอนุเคราะห์แนวทางจัดสอบทดแทนครับ/ค่ะ"],
  ["stu-tpl-student-id-lost", "ร่างบันทึกแจ้งบัตรนักศึกษาหาย", "แจ้งบัตรนักศึกษาหาย", "ร่างคำร้องขอทำบัตรนักศึกษาใหม่กับสำนักทะเบียน", "คำร้องขอออกบัตรนักศึกษาใหม่\nชื่อ-สกุล: {{student}} | รหัสนักศึกษา: {{id}}\nคณะ/สาขา: {{subject}} | วันที่แจ้ง: {{date}}\nสาเหตุ: {{reason}} (เสนอต่อ {{teacher}})"],
  ["stu-tpl-github-readme-stu", "ร่าง README.md โปรเจกต์นักศึกษา", "ร่าง README โปรเจกต์", "สร้างโครง README.md มืออาชีพสำหรับส่งงานเขียนโปรแกรมบน GitHub", "# {{subject}}\n\nจัดทำโดย: {{student}} ({{id}}) | รายวิชา/อาจารย์: {{teacher}} | อัปเดต: {{date}}\n\n## รายละเอียดโครงงาน\n{{reason}}\n\n## วิธีติดตั้งและรัน\n1. `npm install`\n2. `npm run dev`"],
  ["stu-tpl-bug-report-lab", "ร่างรายงานบั๊ก/ปัญหาแล็บคอมพิวเตอร์", "รายงานบั๊กแล็บ", "สร้างแบบฟอร์มแจ้งปัญหาโค้ดหรือเซิร์ฟเวอร์แล็บให้ผู้ช่วยสอน", "รายงานปัญหา: {{subject}}\nผู้แจ้ง: {{student}} ({{id}}) | ผู้ดูแล: {{teacher}} | วันที่: {{date}}\n\nอาการที่พบและขั้นตอนทำซ้ำ:\n{{reason}}"],
  ["stu-tpl-book-review", "ร่างโครงรีวิวหนังสือส่งอาจารย์", "โครงรีวิวหนังสือ", "วางโครงสร้างบทวิจารณ์หนังสือให้ครบเนื้อหา จุดเด่น และข้อคิด", "บทวิจารณ์หนังสือ: {{subject}}\nผู้จัดทำ: {{student}} ({{id}}) | เสนอ: {{teacher}} | วันที่: {{date}}\n\nสรุปใจความสำคัญและข้อคิดที่ได้:\n{{reason}}"],
  ["stu-tpl-lab-conclusion", "ร่างโครงสรุปผลการทดลองวิทยาศาสตร์", "โครงสรุปผลแล็บ", "สร้างโครงร่างบทสรุปและอภิปรายผลการทดลอง", "สรุปและอภิปรายผลการทดลอง: {{subject}}\nผู้ทดลอง: {{student}} ({{id}}) | อาจารย์: {{teacher}} | วันที่: {{date}}\n\nผลการทดลองหลักและสาเหตุความคลาดเคลื่อน:\n{{reason}}"],
  ["stu-tpl-study-plan-week", "ร่างแผนอ่านหนังสือสอบ 7 วัน", "แผนอ่านสอบ 7 วัน", "สร้างโครงตารางอ่านหนังสือแบบแบ่งวันและเป้าหมายชัดเจน", "แผนติวสอบรายวิชา: {{subject}}\nผู้วางแผน: {{student}} ({{id}}) | เป้าหมาย/วันสอบ: {{date}}\n\nโฟกัสหลัก: {{reason}} (ทบทวนกับ: {{teacher}})"],
  ["stu-tpl-peer-review", "ร่างแบบประเมินผลงานเพื่อนร่วมชั้น", "ประเมินงานเพื่อน", "สร้างคอมเมนต์ติชมงานเพื่อนอย่างสร้างสรรค์ตามหลัก Sandwich", "แบบประเมินงานเพื่อน: {{subject}}\nผู้ประเมิน: {{student}} ({{id}}) | เจ้าของงาน: {{teacher}} | วันที่: {{date}}\n\nจุดเด่นและข้อเสนอแนะเพื่อพัฒนา:\n{{reason}}"],
  ["stu-tpl-parent-update", "ร่างสรุปผลการเรียน/แผนการเรียนแจ้งผู้ปกครอง", "สรุปผลเรียนแจ้งผู้ปกครอง", "สรุปความคืบหน้าการเรียนและงบประมาณเพื่อสื่อสารกับครอบครัว", "สรุปความคืบหน้าการเรียนภาคการศึกษา {{date}}\nชื่อ: {{student}} ({{id}}) | สาขา: {{subject}}\n\nความคืบหน้าและแผนต่อไป:\n{{reason}} (อาจารย์ที่ปรึกษา: {{teacher}})"],
  ["stu-tpl-exchange-sop", "ร่างโครงเรียงความสมัครนักเรียนแลกเปลี่ยน", "เรียงความแลกเปลี่ยน", "วางโครง Statement of Purpose สมัครโครงการแลกเปลี่ยนต่างประเทศ", "Exchange Program Application: {{subject}}\nApplicant: {{student}} ({{id}}) | Host/Advisor: {{teacher}} | Term: {{date}}\n\nMotivation & Cultural Goals:\n{{reason}}"],
  ["stu-tpl-club-budget", "ร่างคำขออนุมัติงบประมาณกิจกรรมนักศึกษา", "ขออนุมัติงบชมรม", "สร้างร่างบันทึกข้อความขออนุมัติงบจัดกิจกรรมจากกิจการนักศึกษา", "บันทึกข้อความ ขออนุมัติงบประมาณโครงการ {{subject}}\nเรียน {{teacher}}\nผู้รับผิดชอบ: {{student}} ({{id}}) | วันที่จัดงาน: {{date}}\nรายการงบประมาณและเหตุผล:\n{{reason}}"],
  ["stu-tpl-room-booking-stu", "ร่างข้อความขอใช้ห้องเรียน/ห้องประชุมมหาลัย", "ขอใช้ห้องกิจกรรม", "ร่างคำขอจองห้องสำหรับติวหนังสือหรือจัดกิจกรรมชมรม", "เรื่อง: ขออนุญาตใช้สถานที่จัดกิจกรรม {{subject}}\nเรียน {{teacher}}\nผู้ขอใช้: {{student}} ({{id}}) | วันเวลา: {{date}}\nวัตถุประสงค์: {{reason}}"],
  ["stu-tpl-equipment-borrow", "ร่างแบบฟอร์มขอยืมอุปกรณ์คณะ/ชมรม", "ขอยืมอุปกรณ์คณะ", "ร่างบันทึกขอยืมกล้อง โปรเจกเตอร์ หรืออุปกรณ์แล็บ", "แบบฟอร์มขอยืมอุปกรณ์: {{subject}}\nผู้ยืม: {{student}} ({{id}}) | ผู้ดูแล: {{teacher}} | กำหนดคืน: {{date}}\nรายละเอียดอุปกรณ์และงานที่ใช้:\n{{reason}}"],
  ["stu-tpl-eng-email-prof", "ร่างอีเมลภาษาอังกฤษติดต่ออาจารย์ต่างชาติ", "อีเมลอังกฤษถึงอาจารย์", "สร้างอีเมลภาษาอังกฤษระดับวิชาการที่สุภาพและกระชับ", "Subject: Inquiry regarding {{subject}} ({{id}})\n\nDear Professor {{teacher}},\n\nMy name is {{student}} (ID: {{id}}). I am writing regarding {{reason}} scheduled for {{date}}. Thank you very much for your time and guidance.\n\nBest regards,\n{{student}}"],
  ["stu-tpl-eng-intern-cover", "ร่าง Cover Letter ภาษาอังกฤษสมัครฝึกงาน", "Cover Letter ฝึกงาน", "สร้างโครงจดหมายสมัครฝึกงานภาษาอังกฤษพร้อมส่งบริษัทข้ามชาติ", "Subject: Internship Application — {{subject}}\n\nDear {{teacher}} Hiring Team,\n\nI am {{student}} ({{id}}), eager to apply for the {{subject}} internship starting {{date}}. My key strengths include {{reason}}.\n\nSincerely,\n{{student}}"],
  ["stu-tpl-linkedin-student", "ร่างประวัติแนะนำตัว LinkedIn สำหรับนักศึกษา", "โปรไฟล์ LinkedIn นักศึกษา", "เขียน Headline และ About บน LinkedIn ให้สะดุดตา HR", "Headline: {{student}} | {{subject}} Student ({{id}})\n\nAbout:\nPassionate student at {{teacher}} focusing on {{reason}}. Open for internship opportunities starting {{date}}."],
  ["stu-tpl-resume-summary-stu", "ร่าง Career Objective เรซูเม่เด็กจบใหม่", "Objective เรซูเม่จบใหม่", "เขียนย่อหน้าแนะนำตัวบนสุดของเรซูเม่สำหรับนักศึกษาจบใหม่", "{{student}} — นักศึกษา/บัณฑิตจบใหม่สาขา {{subject}} ({{id}})\nเป้าหมายอาชีพ: {{reason}} พร้อมเริ่มงาน/ฝึกงาน {{date}} (อ้างอิง: {{teacher}})"],
  ["stu-tpl-interview-self-intro", "ร่างบทพูดแนะนำตัวสัมภาษณ์เรียนต่อ/ฝึกงาน 1 นาที", "บทแนะนำตัวสัมภาษณ์", "เตรียมสคริปต์แนะนำตัวกระชับ 60 วินาทีให้ลื่นไหล", "สวัสดีครับ/ค่ะ หนู/ผมชื่อ {{student}} ({{id}}) จาก {{teacher}} สาขา {{subject}} จุดเด่นและผลงานที่ภูมิใจคือ {{reason}} และตั้งใจจะมาร่วมเรียนรู้ในรอบ {{date}} ครับ/ค่ะ"],
  ["stu-tpl-volunteer-cert", "ร่างหนังสือรับรองการเข้าร่วมจิตอาสา กยศ.", "บันทึกจิตอาสา กยศ.", "สรุปรายละเอียดกิจกรรมจิตอาสาเพื่อยื่นบันทึกชั่วโมง กยศ.", "บันทึกกิจกรรมจิตอาสา: {{subject}}\nผู้เข้าร่วม: {{student}} ({{id}}) | ผู้รับรอง: {{teacher}} | วันที่: {{date}}\nรายละเอียดการปฏิบัติงาน:\n{{reason}}"],
  ["stu-tpl-graduation-invite", "ร่างข้อความเชิญร่วมงานรับปริญญา", "ข้อความเชิญรับปริญญา", "สร้างข้อความเชิญเพื่อนและครอบครัวมาถ่ายรูปวันรับปริญญา", "เรียนเชิญมาร่วมแสดงความยินดีวันรับปริญญาของ {{student}}!\nคณะ/สาขา: {{subject}} ({{teacher}})\nวัน-เวลาและจุดนัดพบ: {{date}} ({{id}})\nหมายเหตุ: {{reason}}"],
  ["stu-tpl-study-group-invite", "ร่างข้อความชวนเพื่อนตั้งกลุ่มติวสอบ", "ชวนตั้งกลุ่มติว", "สร้างข้อความนัดเพื่อนอ่านหนังสือและแบ่งหัวข้อสรุป", "ชวนติววิชา {{subject}}!\nหัวหน้ากลุ่ม: {{student}} ({{id}}) | สถานที่/ลิงก์: {{teacher}}\nวันเวลา: {{date}}\nหัวข้อที่จะติวร่วมกัน: {{reason}}"],
  ["stu-tpl-feedback-course", "ร่างข้อเสนอแนะประเมินรายวิชาอย่างสร้างสรรค์", "ประเมินรายวิชา", "เขียนความเห็นประเมินการสอนท้ายเทอมอย่างสุภาพและมีประโยชน์", "ข้อเสนอแนะรายวิชา: {{subject}} (อาจารย์ {{teacher}})\nภาคเรียน: {{date}} | ผู้เรียน: {{student}} ({{id}})\nข้อคิดเห็นและจุดที่อยากให้พัฒนา:\n{{reason}}"],
  ["stu-tpl-thesis-ack", "ร่างกิตติกรรมประกาศวิทยานิพนธ์/โครงงาน", "กิตติกรรมประกาศ", "สร้างหน้ากิตติกรรมประกาศขอบคุณอาจารย์ ครอบครัว และผู้สนับสนุน", "กิตติกรรมประกาศ\n\nโครงงานเรื่อง {{subject}} สำเร็จลุล่วงได้ด้วยความกรุณาจากอาจารย์ {{teacher}} รวมถึงกำลังใจจากครอบครัวและเพื่อนร่วมรุ่น ({{reason}})\n\n{{student}} ({{id}})\n{{date}}"],
  ["stu-tpl-post-exam-reflect", "ร่างบันทึกทบทวนหลังสอบ (Post-Exam Reflection)", "ทบทวนหลังสอบ", "สรุปจุดที่ทำได้ดีและบทเรียนจากการสอบเพื่ออัปเกรดเทอมหน้า", "บันทึกหลังสอบวิชา {{subject}} ({{date}})\nผู้บันทึก: {{student}} ({{id}}) | อาจารย์: {{teacher}}\nบทเรียนและแผนปรับปรุงครั้งหน้า:\n{{reason}}"],
];

// ============================================================================
// 6. เช็กลิสต์เตรียมสอบ ยื่นเอกสาร หอพัก และฝึกงาน (50 เครื่องมือ)
// ============================================================================
const STUDENT_CHECKLIST_TOPICS: Array<[string, string, string, string[]]> = [
  ["stu-chk-tcas-exam-day", "เช็กลิสต์วันเข้าห้องสอบ TCAS / A-Level", "เช็กลิสต์วันสอบ TCAS", ["บัตรประชาชนตัวจริง/บัตรสอบ", "ดินสอ 2B เหลาแล้วอย่างน้อย 2 แท่ง + ยางลบ", "ปากกาลูกลื่นสีน้ำเงิน + นาฬิกาเข็มธรรมดา", "ตรวจสอบสนามสอบและเผื่อเวลาเดินทาง 60 นาที", "ห้ามนำมือถือและสมาร์ทวอทช์เข้าห้องสอบ"]],
  ["stu-chk-portfolio-10pages", "เช็กลิสต์ตรวจพอร์ตโฟลิโอ 10 หน้าก่อนส่ง", "ตรวจพอร์ต 10 หน้า", ["ปกหน้า-คำนำ-ประวัติส่วนตัวตรงเกณฑ์คณะ", "จำนวนหน้าเนื้อหาไม่เกิน 10 หน้า (ไม่รวมปก)", "ผลงานเด่นเรียงจากล่าสุดและตรงสาขาที่ยื่น", "ไฟล์ PDF ขนาดไม่เกินกำหนด (มักไม่เกิน 10MB)", "ตรวจคำผิด ชื่อคณะ และรหัสมหาวิทยาลัยครบถ้วน"]],
  ["stu-chk-scholarship-docs", "เช็กลิสต์เอกสารสมัครทุนการศึกษา", "เอกสารสมัครทุน", ["ใบแสดงผลการเรียน (Transcript) ฉบับทางการ", "หนังสือรับรองรายได้ผู้ปกครอง/สลิปเงินเดือน", "สำเนาบัตรประชาชนและทะเบียนบ้าน (ขีดคร่อมแล้ว)", "จดหมายรับรองจากอาจารย์ที่ปรึกษา", "เรียงความแนะนำตัวและแผนการใช้ทุน"]],
  ["stu-chk-student-loan-kys", "เช็กลิสต์เอกสารยื่นกู้ กยศ. รายใหม่/รายเก่า", "เอกสารยื่นกู้ กยศ.", ["แบบคำขอกู้ยืมผ่านระบบ DSL เรียบร้อย", "หนังสือรับรองรายได้ครอบครัวและผู้รับรอง", "บันทึกชั่วโมงจิตอาสาครบตามเกณฑ์ (36 ชม./ปี)", "สำเนาหน้าสมุดบัญชีธนาคารกรุงไทย/อิสลาม", "สัญญากู้ยืมและลายเซ็นผู้แทนโดยชอบธรรม"]],
  ["stu-chk-dorm-movein", "เช็กลิสต์ย้ายเข้าหอพักนักศึกษาใหม่", "ย้ายเข้าหอพักใหม่", ["ถ่ายรูปและวิดีโอรอยตำหนิห้องก่อนขนของเข้า", "จดเลขมิเตอร์น้ำและมิเตอร์ไฟวันแรก", "ตรวจสัญญาเช่าเรื่องเงินประกันและค่าน้ำไฟ", "เตรียมของใช้จำเป็น: ปลั๊กพ่วง มอก. ผ้าปู เครื่องเขียน", "เก็บเบอร์ติดต่อผู้ดูแลหอพักและช่างซ่อม"]],
  ["stu-chk-dorm-moveout", "เช็กลิสต์ย้ายออกหอพัก (รับประกันคืนครบ)", "ย้ายออกหอพัก", ["แจ้งย้ายออกล่วงหน้าตามสัญญา (ปกติ 30 วัน)", "ทำความสะอาดห้อง ล้างแอร์/ห้องน้ำตามเงื่อนไข", "ถ่ายรูปสภาพห้องหลังเก็บของเสร็จทุกมุม", "ส่งคืนกุญแจ คีย์การ์ด และรีโมทครบชุด", "ขอใบสรุปหักค่าใช้จ่ายและกำหนดคืนเงินประกัน"]],
  ["stu-chk-thesis-submit", "เช็กลิสต์ตรวจเล่มรายงาน/วิทยานิพนธ์ก่อนส่ง", "ตรวจเล่มก่อนส่ง", ["ตั้งค่าขอบกระดาษ ฟอนต์ และเลขหน้าตรงคู่มือคณะ", "สารบัญ สารบัญตาราง และสารบัญภาพตรงเลขหน้าจริง", "รายการอ้างอิงครบถ้วนตรงกับในเนื้อหา (APA/IEEE)", "ตรวจคำผิดและเว้นวรรคภาษาไทย-อังกฤษทั้งเล่ม", "ตรวจค่าความคล้ายคลึง (Plagiarism) ผ่านเกณฑ์"]],
  ["stu-chk-defense-prep", "เช็กลิสต์เตรียมตัวสอบป้องกันโครงงานจบ", "เตรียมสอบป้องกันจบ", ["สไลด์สรุปกระชับ ไม่เกิน 15–20 สไลด์", "ซ้อมจับเวลาพูดจริงให้พอดีกรอบที่กำหนด", "เตรียมระบบ Demo สำรอง/วิดีโออัดหน้าจอเผื่อเน็ตหลุด", "เก็งคำถามยอดฮิตจากกรรมการพร้อมคำตอบ", "เตรียมเล่มรายงานฉบับร่างและปากกาจดคำแนะนำ"]],
  ["stu-chk-intern-prep", "เช็กลิสต์เตรียมตัวเริ่มฝึกงานวันแรก", "เตรียมฝึกงานวันแรก", ["ตรวจสอบชุดแต่งกายและเวลาเข้างานของบริษัท", "เตรียมเอกสารส่งตัวจากมหาวิทยาลัยและสำเนาบัตร", "ศึกษาข้อมูลบริษัทและโปรเจกต์ของทีมล่วงหน้า", "เตรียมสมุดจด ปากกา และโน้ตบุ๊กให้พร้อม", "วางแผนเส้นทางเดินทางเผื่อเวลาวันแรก"]],
  ["stu-chk-ielts-day", "เช็กลิสต์วันสอบ IELTS / TOEIC", "เช็กลิสต์วันสอบ IELTS", ["พาสปอร์ตหรือบัตรประชาชนตัวจริงตรงกับที่ลงทะเบียน", "ตรวจสถานที่สอบและเวลาลงทะเบียนล่วงหน้า 45 นาที", "พักผ่อนให้เพียงพออย่างน้อย 7 ชั่วโมงก่อนวันสอบ", "เตรียมเสื้อกันหนาวเผื่อห้องสอบแอร์เย็น", "ทบทวนโครงสร้าง Writing Task 1 & 2 รอบสุดท้าย"]],
  ["stu-chk-midterm-week", "เช็กลิสต์รับมือสัปดาห์สอบกลางภาค", "เช็กลิสต์สอบมิดเทอม", ["เช็กวัน เวลา และเลขห้องสอบทุกวิชาลงปฏิทิน", "รวบรวมชีทสรุปและข้อสอบเก่าครบทุกบท", "เคลียร์งานเก็บคะแนนก่อนสอบให้เรียบร้อย", "จัดตารางนอนและพักเบรกไม่โต้รุ่งก่อนสอบ", "เตรียมเครื่องคิดเลขรุ่นที่อาจารย์อนุญาต"]],
  ["stu-chk-final-week", "เช็กลิสต์สัปดาห์สอบปลายภาค", "เช็กลิสต์สอบไฟนอล", ["คำนวณคะแนนที่ต้องทำเพิ่มในแต่ละวิชา", "โฟกัสติววิชาที่หน่วยกิตสูงและคะแนนสัดส่วนเยอะ", "ตรวจสอบการส่งเล่มรายงานและโปรเจกต์ทุกวิชา", "เตรียมอุปกรณ์สอบครบชุดตั้งแต่คืนก่อนสอบ", "ประเมินรายวิชาในระบบทะเบียนให้ครบ"]],
  ["stu-chk-freshy-reg", "เช็กลิสต์รายงานตัวนักศึกษาใหม่ (เฟรชชี่)", "รายงานตัวเฟรชชี่", ["ปพ.1 ฉบับสมบูรณ์ (ระบุวันจบการศึกษา)", "รูปถ่ายชุดนักศึกษา 1 นิ้ว / 2 นิ้ว ตามจำนวน", "ผลตรวจสุขภาพและใบรับรองแพทย์", "หลักฐานการชำระค่าลงทะเบียนแรกเข้า", "เปิดใช้งานอีเมลและระบบทะเบียนนักศึกษา"]],
  ["stu-chk-graduation", "เช็กลิสต์ยื่นขอสำเร็จการศึกษาและรับปริญญา", "เช็กลิสต์เรียนจบ", ["ตรวจสอบหน่วยกิตครบตามโครงสร้างหลักสูตร", "ผ่านเกณฑ์ภาษาอังกฤษและกิจกรรมบังคับของมหาลัย", "ชำระค่าธรรมเนียมขึ้นทะเบียนบัณฑิตและเช่าชุดครุย", "คืนหนังสือห้องสมุดและเคลียร์หนี้สินคณะครบ", "ตรวจตัวสะกดชื่อไทย-อังกฤษในระบบให้ถูกต้อง"]],
  ["stu-chk-exchange-visa", "เช็กลิสต์เตรียมตัวไปแลกเปลี่ยนต่างประเทศ", "เตรียมไปแลกเปลี่ยน", ["พาสปอร์ตอายุคงเหลือมากกว่า 6 เดือน + วีซ่านักเรียน", "ใบตอบรับ (Acceptance Letter) และประกันสุขภาพ", "จองตั๋วเครื่องบินและที่พักช่วงแรกเรียบร้อย", "แลกเงินสดสำรองและเปิดบัตร Travel Card", "สำเนาเอกสารสำคัญเก็บไว้ทั้งกระดาษและคลาวด์"]],
  ["stu-chk-lab-safety", "เช็กลิสต์ความปลอดภัยก่อนเข้าห้องแล็บเคมี", "ความปลอดภัยห้องแล็บ", ["สวมเสื้อกาวน์ แว่นตานิรภัย และรองเท้าหุ้มส้น", "รวบผมให้เรียบร้อย ไม่นำอาหารและน้ำเข้าห้องแล็บ", "อ่านคู่มือปฏิบัติการและรู้จักสารเคมีที่ใช้ล่วงหน้า", "รู้ตำแหน่งอ่างล้างตา ฝักบัวฉุกเฉิน และถังดับเพลิง", "แยกทิ้งขยะสารเคมีและล้างมือหลังจบแล็บ"]],
  ["stu-chk-group-project", "เช็กลิสต์บริหารงานกลุ่มให้รอดทุกเทอม", "เช็กลิสต์งานกลุ่ม", ["ตั้งกลุ่มแชทและโฟลเดอร์ไฟล์กลางตั้งแต่สัปดาห์แรก", "แบ่งหน้าที่และกำหนดเดดไลน์ย่อยชัดเจนทุกคน", "นัดเช็กความคืบหน้าอย่างน้อยสัปดาห์ละ 1 ครั้ง", "รวมเล่มและตรวจรูปแบบให้เป็นโทนเดียวกันก่อนส่ง", "ซ้อมพรีเซนต์รวมกันอย่างน้อย 1 รอบ"]],
  ["stu-chk-coding-submit", "เช็กลิสต์ตรวจโปรเจกต์เขียนโปรแกรมก่อนส่ง", "ตรวจโค้ดก่อนส่ง", ["รันทดสอบ Clean Install บนเครื่องใหม่แล้วไม่พัง", "ลบ API Key/รหัสผ่านออกจากโค้ดก่อน Push ขึ้น GitHub", "เขียน README อธิบายวิธีรันและภาพตัวอย่างครบ", "จัดระเบียบโค้ดและคอมเมนต์ส่วนสำคัญให้อ่านง่าย", "ทดสอบ Edge Cases และ Error Handling ครบถ้วน"]],
  ["stu-chk-presentation-day", "เช็กลิสต์วันพรีเซนต์งานหน้าชั้นเรียน", "วันพรีเซนต์งาน", ["เซฟไฟล์สไลด์ทั้งแบบ .pptx และ .pdf เผื่อฟอนต์เพี้ยน", "สำรองไฟล์ไว้ในแฟลชไดรฟ์และอีเมล/คลาวด์", "ทดสอบสายเชื่อมต่อ HDMI/USB-C และเสียงล่วงหน้า", "แบ่งคิวพูดและจังหวะกดสไลด์ให้ชัดเจน", "เตรียมสคริปต์ย่อและน้ำดื่มก่อนขึ้นพูด"]],
  ["stu-chk-research-ethics", "เช็กลิสต์จริยธรรมการวิจัยนักศึกษา", "จริยธรรมการวิจัย", ["ชี้แจงวัตถุประสงค์และขอความยินยอมผู้ตอบแบบสอบถาม", "ไม่เก็บข้อมูลระบุตัวตนเกินจำเป็นตามหลัก PDPA", "อ้างอิงแหล่งที่มาทุกภาพ ตาราง และแนวคิดอย่างถูกต้อง", "ไม่คัดลอกผลงานผู้อื่น (Zero Plagiarism)", "เก็บข้อมูลดิบไว้อย่างปลอดภัยและทำลายเมื่อครบกำหนด"]],
  ["stu-chk-club-event", "เช็กลิสต์จัดกิจกรรมค่าย/ชมรมนักศึกษา", "จัดกิจกรรมค่ายชมรม", ["ยื่นขออนุมัติโครงการและสถานที่ล่วงหน้าอย่างน้อย 3 สัปดาห์", "จัดทำงบประมาณและบัญชีรายรับ-รายจ่ายโปร่งใส", "วางแผนความปลอดภัย ปฐมพยาบาล และแผนสำรองฝนตก", "เตรียมป้ายชื่อ เอกสารลงทะเบียน และแบบประเมินงาน", "สรุปเล่มปิดโครงการและส่งใบเสร็จภายในกำหนด"]],
  ["stu-chk-laptop-exam", "เช็กลิสต์เตรียมโน้ตบุ๊กก่อนสอบออนไลน์", "เตรียมคอมสอบออนไลน์", ["อัปเดตเบราว์เซอร์และปิดโปรแกรมแจ้งเตือนทั้งหมด", "ทดสอบกล้อง ไมโครโฟน และความเร็วอินเทอร์เน็ต", "เสียบสายชาร์จและเตรียมฮอตสปอตมือถือสำรอง", "เคลียร์โต๊ะอ่านหนังสือให้เรียบร้อยตามกฎคุมสอบ", "เข้าระบบสอบล่วงหน้าอย่างน้อย 15 นาที"]],
  ["stu-chk-resume-student", "เช็กลิสต์ตรวจเรซูเม่นักศึกษา/จบใหม่", "ตรวจเรซูเม่นักศึกษา", ["ความยาวกระชับพอดี 1 หน้า A4 อ่านง่ายภายใน 10 วินาที", "ระบุโปรเจกต์เรียน ฝึกงาน และผลลัพธ์เป็นตัวเลขชัดเจน", "ใช้อีเมลที่ดูเป็นทางการและใส่ลิงก์ Portfolio/GitHub", "ตรวจคำสะกดภาษาไทย-อังกฤษไม่มีพิมพ์ผิด", "ส่งออกเป็นไฟล์ PDF ตั้งชื่อไฟล์แบบ Name_Position.pdf"]],
  ["stu-chk-interview-online", "เช็กลิสต์สัมภาษณ์ฝึกงาน/เรียนต่อออนไลน์", "สัมภาษณ์ออนไลน์", ["เช็กแสงหน้าให้สว่าง ฉากหลังเรียบร้อยไม่มีเสียงรบกวน", "แต่งกายสุภาพและปรับระดับกล้องให้อยู่ระดับสายตา", "เตรียมเรซูเม่และพอร์ตเปิดไว้พร้อมแชร์หน้าจอ", "เตรียมคำถาม 2–3 ข้อเพื่อถามผู้สัมภาษณ์กลับ", "ทดสอบลิงก์ Zoom/Meet ล่วงหน้า 15 นาที"]],
  ["stu-chk-summer-course", "เช็กลิสต์ลงทะเบียนเรียนภาคฤดูร้อน (ซัมเมอร์)", "ลงทะเบียนซัมเมอร์", ["เช็กวิชาที่เปิดสอนและไม่ติดเงื่อนไขวิชาบังคับก่อน", "ตรวจสอบตารางเรียนและวันสอบไม่ให้ชนกัน", "คำนวณค่าหน่วยกิตและชำระเงินภายในกำหนด", "วางแผนเวลาทบทวนเพราะซัมเมอร์เนื้อหาอัดแน่น", "เก็บหลักฐานใบเสร็จลงทะเบียนไว้ครบถ้วน"]],
  ["stu-chk-library-research", "เช็กลิสต์สืบค้นฐานข้อมูลวิจัยห้องสมุด", "สืบค้นวิจัยห้องสมุด", ["กำหนดคำสำคัญ (Keywords) ทั้งภาษาไทยและอังกฤษ", "คัดเลือกงานวิจัยย้อนหลังไม่เกิน 5–10 ปี", "ดาวน์โหลดไฟล์ PDF พร้อมเก็บข้อมูลอ้างอิงทันที", "จัดหมวดหมู่ไฟล์ตามตัวแปรและบทที่จะใช้อ้าง", "สรุปใจความสำคัญลงตาราง Literature Review"]],
  ["stu-chk-study-desk", "เช็กลิสต์จัดโต๊ะอ่านหนังสือเพิ่มสมาธิ", "จัดโต๊ะอ่านหนังสือ", ["แสงสว่างเพียงพอ ไม่ย้อนแสงและไม่ปวดตา", "เคลียร์ของไม่จำเป็นและวางมือถือไว้นอกระยะเอื้อม", "ปรับระดับเก้าอี้และหน้าจอให้อยู่ในท่าที่ถูกหลักสรีรศาสตร์", "เตรียมน้ำดื่มและเครื่องเขียนที่ใช้ประจำให้หยิบง่าย", "จัดระเบียบสายไฟให้ปลอดภัย"]],
  ["stu-chk-hackathon-pack", "เช็กลิสต์เตรียมทีมแข่ง Hackathon", "เตรียมแข่ง Hackathon", ["แบ่งบทบาทชัดเจน: Dev / Design / Business / Pitch", "เตรียม Starter Template และเครื่องมือออกแบบล่วงหน้า", "เตรียมปลั๊กพ่วง สายชาร์จ และอะแดปเตอร์ครบชุด", "โฟกัสทำ MVP ที่กดโชว์ได้จริงภายในเวลา", "ซ้อม Pitching 3 นาทีให้จบตรงเวลา"]],
  ["stu-chk-art-portfolio", "เช็กลิสต์พอร์ตสายศิลปะ/ออกแบบ/สถาปัตย์", "พอร์ตสายศิลปะออกแบบ", ["คัดผลงานที่ดีที่สุด 8–12 ชิ้น แสดงกระบวนการคิด", "ถ่ายภาพผลงานสเก็ตช์/โมเดลด้วยแสงธรรมชาติคมชัด", "ใส่คำอธิบายแนวคิด ขนาด และเทคนิคที่ใช้ทุกชิ้น", "คุมโทนสีและกริดหน้ากระดาษให้สะอาดตา", "เช็กสเปกไฟล์ที่คณะกำหนด"]],
  ["stu-chk-science-fair", "เช็กลิสต์เตรียมประกวดโครงงานวิทยาศาสตร์", "ประกวดโครงงานวิทย์", ["แผงโครงงานอ่านง่าย เห็นสมมติฐานและกราฟผลชัด", "เตรียมเล่มรายงานและสมุดบันทึกการทดลองตัวจริง", "จัดเตรียมชิ้นงาน/ตัวอย่างทดลองให้ปลอดภัย", "ซ้อมอธิบายให้คนทั่วไปเข้าใจได้ภายใน 2 นาที", "เตรียมตอบคำถามเรื่องตัวแปรควบคุมและข้อจำกัด"]],
  ["stu-chk-debate-prep", "เช็กลิสต์เตรียมแข่งโต้วาที/สุนทรพจน์", "เตรียมแข่งโต้วาที", ["นิยามญัตติและวางประเด็นหลัก 3 ข้อชัดเจน", "หาสถิติและแหล่งอ้างอิงที่น่าเชื่อถือรองรับ", "เตรียมประเด็นหักล้างฝั่งตรงข้ามล่วงหน้า", "ซ้อมจับเวลาพูดและคุมจังหวะน้ำเสียง", "เตรียมบัตรโน้ตหัวข้อสั้นๆ ไม่ก้มอ่านทั้งแผ่น"]],
  ["stu-chk-camp-packing", "เช็กลิสต์จัดกระเป๋าไปค่ายอาสา/ออกภาคสนาม", "จัดกระเป๋าออกค่าย", ["เสื้อผ้าแห้งไว รองเท้าผ้าใบ/ลุย และหมวกกันแดด", "ยาประจำตัว พลาสเตอร์ ยากันยุง และครีมกันแดด", "ขวดน้ำพกพา ไฟฉาย และพาวเวอร์แบงก์", "บัตรประชาชนและบัตรนักศึกษา", "ถุงแยกผ้าเปียกและของใช้ส่วนตัวครบ"]],
  ["stu-chk-internship-end", "เช็กลิสต์ปิดจบฝึกงานสัปดาห์สุดท้าย", "ปิดจบฝึกงาน", ["ส่งมอบงานและไฟล์ทั้งหมดให้พี่เลี้ยงเรียบร้อย", "ขอให้พี่เลี้ยงประเมินและเซ็นเอกสารรับรองฝึกงาน", "ขอใบผ่านการฝึกงานจากฝ่ายบุคคล", "สรุปผลงานที่ทำเก็บใส่ Portfolio (ไม่เปิดความลับบริษัท)", "กล่าวขอบคุณทีมงานและขอช่องทางติดต่อไว้"]],
  ["stu-chk-budget-semester", "เช็กลิสต์วางแผนการเงินนักศึกษาต้นเทอม", "วางแผนเงินต้นเทอม", ["แยกเงินค่าเทอม ค่าหอ และค่าหนังสือออกก่อน", "ตั้งงบค่ากินรายสัปดาห์ไม่ให้เกินรายรับ", "กันเงินสำรองฉุกเฉินอย่างน้อย 10% ของรายได้", "ใช้สิทธิส่วนลดนักศึกษา (รถไฟฟ้า ซอฟต์แวร์ พิพิธภัณฑ์)", "จดบันทึกรายจ่ายประจำสัปดาห์"]],
  ["stu-chk-digital-security-stu", "เช็กลิสต์ความปลอดภัยบัญชีเรียนออนไลน์", "ความปลอดภัยบัญชีเรียน", ["เปิด 2FA บนอีเมลมหาวิทยาลัยและ GitHub", "ตั้งรหัสผ่านไม่ซ้ำกันระหว่างระบบทะเบียนกับโซเชียล", "สำรองไฟล์รายงานสำคัญไว้ 2 แหล่ง (เครื่อง + คลาวด์)", "ระวังลิงก์ปลอมแอบอ้างทุนหรือค่าเทอม", "ล็อกเอาต์ทุกครั้งหลังใช้คอมพิวเตอร์ห้องสมุด"]],
  ["stu-chk-english-essay", "เช็กลิสต์ตรวจ Essay ภาษาอังกฤษก่อนส่ง", "ตรวจ Essay อังกฤษ", ["มี Thesis Statement ชัดเจนในย่อหน้าแรก", "แต่ละย่อหน้ามี Topic Sentence และตัวอย่างรองรับ", "ตรวจ Subject-Verb Agreement และ Tense ให้สม่ำเสมอ", "ใช้คำเชื่อม (Transitions) ลื่นไหล ไม่ใช้คำซ้ำ", "ตรวจจำนวนคำให้อยู่ในช่วงที่กำหนด"]],
  ["stu-chk-math-exam-review", "เช็กลิสต์ทบทวนก่อนสอบคณิตศาสตร์", "ทบทวนสอบคณิต", ["สรุปสูตรสำคัญทุกบทลงกระดาษ 1 แผ่น", "ฝึกทำโจทย์แบบไม่ดูเฉลยอย่างน้อยบทละ 5 ข้อ", "ทบทวนจุดที่เคยคิดเลขผิดบ่อย (เครื่องหมาย/หน่วย)", "ฝึกแปลงโจทย์ปัญหาเป็นสมการ", "เช็กวิธีตรวจคำตอบย้อนกลับ"]],
  ["stu-chk-physics-exam", "เช็กลิสต์ทบทวนก่อนสอบฟิสิกส์", "ทบทวนสอบฟิสิกส์", ["วาด Free Body Diagram ให้คล่องทุกแนวโจทย์", "ตรวจการแปลงหน่วย SI ให้ถูกต้องก่อนแทนค่า", "จำค่าคงที่พื้นฐาน (g, c, h, R) ที่ไม่ให้มาในข้อสอบ", "ฝึกวิเคราะห์กราฟความชันและพื้นที่ใต้กราฟ", "ทบทวนทิศทางเวกเตอร์และเครื่องหมาย"]],
  ["stu-chk-chem-exam", "เช็กลิสต์ทบทวนก่อนสอบเคมี", "ทบทวนสอบเคมี", ["ดุลสมการเคมีให้แม่นยำก่อนคำนวณปริมาณสาร", "จำหมู่ธาตุสำคัญและเลขออกซิเดชันพื้นฐาน", "ทบทวนสูตรโมล ความเข้มข้น และการเจือจาง", "เช็กหน่วยอุณหภูมิเคลวินและปริมาตรลิตร", "ฝึกอ่านชื่อสารประกอบอินทรีย์และหมู่ฟังก์ชัน"]],
  ["stu-chk-bio-exam", "เช็กลิสต์ทบทวนก่อนสอบชีววิทยา", "ทบทวนสอบชีวะ", ["วาดแผนภาพกระบวนการสำคัญด้วยตัวเอง (เช่น สังเคราะห์แสง)", "สรุปตารางเปรียบเทียบโครงสร้างและหน้าที่", "ทบทวนคำศัพท์ชีวะและรากศัพท์ละติน", "ฝึกวิเคราะห์กราฟการทดลองและพันธุศาสตร์", "ทบทวนเชื่อมโยงระบบร่างกายแต่ละระบบ"]],
  ["stu-chk-first-day-uni", "เช็กลิสต์เปิดเทอมวันแรกในรั้วมหาลัย", "เปิดเทอมวันแรก", ["เช็กตารางเรียนและตำแหน่งตึกเรียนล่วงหน้า", "เตรียมสมุด/แท็บเล็ตและพาวเวอร์แบงก์ให้พร้อม", "โหลดไฟล์ Course Syllabus ของทุกวิชามาดูเกณฑ์เก็บคะแนน", "จดวันสอบกลางภาคและปลายภาคลงปฏิทิน", "ทำความรู้จักเพื่อนร่วมคลาสและกลุ่มไลน์วิชา"]],
  ["stu-chk-transfer-credit", "เช็กลิสต์ยื่นเทียบโอนหน่วยกิต", "เทียบโอนหน่วยกิต", ["เตรียมใบแสดงผลการเรียน (Transcript) ฉบับจริง", "เตรียมคำอธิบายรายวิชา (Course Description) ครบทุกตัว", "ตรวจสอบเกรดขั้นต่ำที่อนุญาตให้เทียบโอน (มัก C ขึ้นไป)", "ยื่นคำร้องภายในกำหนดเวลาของคณะ", "ติดตามผลอนุมัติเพื่อวางแผนลงทะเบียนเทอมถัดไป"]],
  ["stu-chk-tuition-defer", "เช็กลิสต์ยื่นขอผ่อนผันค่าเล่าเรียน", "ผ่อนผันค่าเทอม", ["เช็กวันเปิด-ปิดรับคำร้องผ่อนผันของมหาวิทยาลัย", "เตรียมคำร้องและเอกสารรับรองเหตุจำเป็นจากผู้ปกครอง", "ขอความเห็นชอบจากอาจารย์ที่ปรึกษาและคณะ", "จดกำหนดวันชำระงวดที่ผ่อนผันไว้เตือนความจำ", "เก็บสำเนาคำร้องที่อนุมัติแล้วเป็นหลักฐาน"]],
  ["stu-chk-dorm-safety", "เช็กลิสต์ความปลอดภัยหอพักนักศึกษา", "ความปลอดภัยหอพัก", ["ตรวจกลอนประตู โซ่คล้อง และตาแมวให้ใช้งานได้", "เช็กทางหนีไฟและถังดับเพลิงประจำชั้น", "ใช้ปลั๊กพ่วงมาตรฐาน มอก. ไม่เสียบเครื่องใช้ไฟกำลังสูงรวมกัน", "ไม่เปิดประตูให้คนแปลกหน้าโดยไม่ตรวจสอบ", "บันทึกเบอร์ฉุกเฉิน 191 / 1669 และรปภ.หอพัก"]],
  ["stu-chk-thesis-survey", "เช็กลิสต์ก่อนปล่อยแบบสอบถามออนไลน์", "ก่อนปล่อยแบบสอบถาม", ["ตรวจสอบว่าข้อคำถามตรงกับวัตถุประสงค์วิจัยทุกข้อ", "ให้ผู้เชี่ยวชาญตรวจความตรงเชิงเนื้อหา (IOC)", "ทดสอบลองทำจริง (Try-out) เพื่อตรวจความเข้าใจง่าย", "ตั้งค่าเก็บข้อมูลแบบไม่ระบุตัวตนและป้องกันตอบซ้ำ", "ทดสอบเปิดดูบนหน้าจอมือถือว่าอ่านง่าย"]],
  ["stu-chk-study-abroad-pack", "เช็กลิสต์เอกสารสมัครเรียนต่อต่างประเทศ", "สมัครเรียนต่อนอก", ["Transcript ฉบับภาษาอังกฤษและใบรับรองเกรด", "ผลสอบภาษาอังกฤษ (IELTS/TOEFL) ที่ยังไม่หมดอายุ", "Statement of Purpose (SOP) และ CV วิชาการ", "จดหมายรับรอง (LOR) 2–3 ฉบับจากอาจารย์/หัวหน้า", "เช็กเดดไลน์ยื่นสมัครและทุนการศึกษา"]],
  ["stu-chk-vocational-proj", "เช็กลิสต์ตรวจโครงงานวิชาชีพ ปวช./ปวส.", "ตรวจโครงงาน ปวช./ปวส.", ["แบบเสนอโครงการ (คก.02/04) ผ่านการอนุมัติครบ", "ชิ้นงาน/ระบบทำงานได้ตรงตามวัตถุประสงค์", "คู่มือการใช้งานและเล่มรายงาน 5 บทครบถ้วน", "บันทึกค่าใช้จ่ายและหลักฐานการทดสอบคุณภาพ", "ซ้อมสาธิตการทำงานจริงก่อนวันสอบ"]],
  ["stu-chk-sports-day-stu", "เช็กลิสต์เตรียมตัวแข่งกีฬามหาลัย/โรงเรียน", "เตรียมแข่งกีฬา", ["บัตรนักศึกษาและเอกสารขึ้นทะเบียนนักกีฬา", "วอร์มอัพและเช็กอุปกรณ์กีฬาให้อยู่ในสภาพพร้อม", "เตรียมน้ำดื่ม เกลือแร่ และอุปกรณ์ปฐมพยาบาล", "เช็กตารางแข่งและเวลาลงสนามล่วงหน้า", "พักผ่อนและรับประทานอาหารล่วงหน้า 2 ชั่วโมง"]],
  ["stu-chk-podcast-video-proj", "เช็กลิสต์ส่งงานคลิปวิดีโอ/พอดแคสต์วิชาเรียน", "ตรวจคลิปส่งอาจารย์", ["ตรวจเสียงพูดคมชัด ไม่มีเสียงลมหรือเพลงกลบ", "ใส่ซับไตเติลและเครดิตแหล่งอ้างอิง/เพลงฟรีลิขสิทธิ์", "เช็กความละเอียด (1080p) และความยาวตรงตามโจทย์", "ทดสอบเปิดไฟล์หลัง Export ตั้งแต่ต้นจนจบ", "ตั้งชื่อไฟล์และอัปโหลดให้ถูกโฟลเดอร์ส่งงาน"]],
  ["stu-chk-semester-close", "เช็กลิสต์ปิดเทอมอย่างเป็นระบบ", "เช็กลิสต์ปิดเทอม", ["ตรวจเช็กเกรดทุกวิชาหลังประกาศผล", "สำรองไฟล์ชีทและงานสำคัญขึ้นคลาวด์แบ่งตามเทอม", "เคลียร์อุปกรณ์และหนังสือเรียนที่ไม่ได้ใช้", "วางแผนลงทะเบียนเรียนล่วงหน้าสำหรับเทอมถัดไป", "ตั้งเป้าหมายพัฒนาทักษะเสริมช่วงปิดเทอม"]],
];

// ============================================================================
// 7. แบบประเมินความพร้อมวัยเรียน (Scorecard 50 เครื่องมือ)
// ============================================================================
const STUDENT_SCORECARD_TOPICS: Array<[string, string, string, string[]]> = [
  ["stu-sc-exam-ready", "แบบประเมินความพร้อมก่อนสอบ", "ประเมินพร้อมสอบ", ["เก็บเนื้อหาครบทุกบท", "ฝึกทำโจทย์เก่าจับเวลา", "สรุปสูตร/Mindmap ด้วยตัวเอง", "พักผ่อนและสุขภาพพร้อม", "วางแผนเวลาในห้องสอบ"]],
  ["stu-sc-tcas-ready", "แบบประเมินความพร้อมยื่น TCAS", "ประเมินพร้อม TCAS", ["เกรด GPAX ตรงเกณฑ์คณะเป้า", "คะแนนจำลอง TGAT/TPAT/A-Level", "ผลงานพอร์ตโฟลิโอและกิจกรรม", "การศึกษาระเบียบการรับสมัคร", "แผนสำรองอันดับ 2–4"]],
  ["stu-sc-major-fit", "แบบประเมินความเหมาะกับคณะ/สาขาที่เลือก", "ประเมินเลือกคณะ", ["ความชอบในเนื้อหาวิชาหลัก", "ความถนัดและทักษะพื้นฐาน", "แนวโน้มอาชีพหลังเรียนจบ", "สภาพแวดล้อมและค่าใช้จ่ายที่ไหว", "ได้ลองศึกษาหรือเข้าค่ายสายนี้แล้ว"]],
  ["stu-sc-thesis-ready", "แบบประเมินความพร้อมสอบป้องกันวิทยานิพนธ์", "พร้อมสอบป้องกันจบ", ["ความชัดเจนของโจทย์วิจัย", "ความสมบูรณ์ของข้อมูลและผลวิเคราะห์", "ความเรียบร้อยของเล่ม 5 บท", "คุณภาพสไลด์และการซ้อมพูด", "ความมั่นใจในการตอบคำถามกรรมการ"]],
  ["stu-sc-intern-ready", "แบบประเมินความพร้อมสมัครฝึกงาน", "พร้อมสมัครฝึกงาน", ["ความพร้อมของเรซูเม่และพอร์ต", "ทักษะวิชาชีพตรงตำแหน่ง", "การสื่อสารและการทำงานเป็นทีม", "การซ้อมตอบคำถามสัมภาษณ์", "ความพร้อมด้านเวลาและเดินทาง"]],
  ["stu-sc-study-habit", "แบบประเมินนิสัยการอ่านหนังสือ", "ประเมินนิสัยการเรียน", ["ทบทวนบทเรียนสม่ำเสมอไม่ดอง", "จดสรุปเป็นภาษาของตัวเอง", "โฟกัสได้โดยไม่หยิบมือถือ", "กล้าถามเมื่อไม่เข้าใจ", "จัดสมดุลเรียน-พักผ่อน"]],
  ["stu-sc-english-skill", "แบบประเมินความพร้อมทักษะภาษาอังกฤษ", "ประเมินภาษาอังกฤษ", ["การอ่านบทความวิชาการ", "การฟังเลกเชอร์/พอดแคสต์", "การเขียนอีเมลและเรียงความ", "ความมั่นใจในการพูดสื่อสาร", "คลังคำศัพท์และไวยากรณ์"]],
  ["stu-sc-coding-skill", "แบบประเมินความพร้อมทักษะเขียนโปรแกรม", "ประเมินทักษะโค้ด", ["พื้นฐานตรรกะและโครงสร้างข้อมูล", "การแก้บั๊กและอ่าน Error เอง", "การใช้ Git และทำงานร่วมทีม", "การสร้างโปรเจกต์ใช้งานได้จริง", "การเขียนโค้ดสะอาดอ่านง่าย"]],
  ["stu-sc-time-mgmt", "แบบประเมินการบริหารเวลาวัยเรียน", "ประเมินบริหารเวลา", ["จดเดดไลน์งานทุกวิชาลงปฏิทิน", "เริ่มทำงานก่อนกำหนดไม่เผาคืนสุดท้าย", "จัดลำดับความสำคัญงานด่วน-สำคัญ", "ควบคุมเวลาเล่นโซเชียลได้", "มีเวลานอนเพียงพอ 7–8 ชม."]],
  ["stu-sc-group-health", "แบบประเมินสุขภาพการทำงานกลุ่ม", "ประเมินงานกลุ่ม", ["ความชัดเจนของการแบ่งหน้าที่", "การสื่อสารตอบแชทตรงเวลา", "ความรับผิดชอบส่งงานตามนัด", "การรับฟังความเห็นที่ต่างกัน", "ความยุติธรรมของภาระงาน"]],
  ["stu-sc-burnout-stu", "แบบประเมินความเสี่ยงหมดไฟในการเรียน", "เช็กหมดไฟการเรียน", ["ระดับพลังงานในแต่ละวัน", "แรงจูงใจในการเข้าเรียน/อ่านหนังสือ", "คุณภาพการนอนหลับ", "เวลาพักผ่อนและงานอดิเรก", "การมีคนปรึกษาเมื่อเครียด"]],
  ["stu-sc-budget-health", "แบบประเมินวินัยการเงินนักศึกษา", "วินัยการเงินนักศึกษา", ["ใช้จ่ายไม่เกินงบต่อเดือน", "มีเงินออมสำรองฉุกเฉิน", "จดบันทึกรายรับ-รายจ่าย", "ไม่ก่อหนี้ผ่อนของฟุ่มเฟือย", "วางแผนค่าใช้จ่ายล่วงหน้า"]],
  ["stu-sc-note-taking", "แบบประเมินประสิทธิภาพการจดโน้ต", "ประเมินการจดโน้ต", ["จับประเด็นหลักได้ไม่ลอกทุกคำ", "จัดหมวดหมู่หัวข้ออ่านย้อนง่าย", "ใช้ภาพ/ตาราง/สีช่วยจำ", "กลับมาทบทวนโน้ตภายใน 24 ชม.", "สรุปคำถามค้างคาไว้หาคำตอบ"]],
  ["stu-sc-presentation", "แบบประเมินทักษะการพรีเซนต์งาน", "ประเมินการพรีเซนต์", ["การเปิดเรื่องดึงความสนใจ", "โครงสร้างเนื้อหาชัดเจนกระชับ", "ความสะอาดและอ่านง่ายของสไลด์", "น้ำเสียง จังหวะ และสบตาผู้ฟัง", "การคุมเวลาและตอบคำถาม"]],
  ["stu-sc-research-design", "แบบประเมินความแข็งแรงโครงร่างวิจัย", "ประเมินโครงร่างวิจัย", ["ปัญหาวิจัยชัดเจนและมีคุณค่า", "ทบทวนวรรณกรรมครอบคลุมทันสมัย", "เครื่องมือและกลุ่มตัวอย่างเหมาะสม", "แผนวิเคราะห์สถิติตรงวัตถุประสงค์", "ทำได้จริงภายในกรอบเวลา"]],
  ["stu-sc-scholarship-fit", "แบบประเมินโอกาสคว้าทุนการศึกษา", "ประเมินโอกาสได้ทุน", ["เกรดเฉลี่ยตรงหรือสูงกว่าเกณฑ์", "ความโดดเด่นของผลงาน/กิจกรรม", "ความชัดเจนของ SOP และเป้าหมาย", "ความครบถ้วนของเอกสารและผู้รับรอง", "ความพร้อมด้านภาษาและการสัมภาษณ์"]],
  ["stu-sc-dorm-choice", "แบบประเมินเลือกหอพักนักศึกษา", "ประเมินเลือกหอพัก", ["ระยะทางและความสะดวกไปมหาลัย", "ความปลอดภัย คีย์การ์ด และกล้อง", "ความคุ้มค่าราคา ค่าน้ำ ค่าไฟ", "สภาพห้อง ความเงียบ และเน็ต", "ความชัดเจนของสัญญาเช่า"]],
  ["stu-sc-laptop-choice", "แบบประเมินเลือกซื้อโน้ตบุ๊กเพื่อการเรียน", "ประเมินเลือกโน้ตบุ๊ก", ["สเปก CPU/RAM รองรับโปรแกรมสาขา", "น้ำหนักและแบตเตอรี่พกไปเรียนสะดวก", "ความคุ้มค่าเทียบงบประมาณ", "ประกันและศูนย์บริการใกล้บ้าน", "พอร์ตเชื่อมต่อครบไม่ต้องพกฮับเยอะ"]],
  ["stu-sc-online-course", "แบบประเมินความคุ้มค่าคอร์สเรียนเสริม", "ประเมินคอร์สเรียน", ["เนื้อหาตรงทักษะที่อยากพัฒนา", "มีโปรเจกต์ให้ลงมือทำจริง", "รีวิวและผลงานของผู้สอน", "ราคาเทียบงบและเวลาที่มี", "ได้ใบรับรองหรือผลงานใส่พอร์ต"]],
  ["stu-sc-exchange-ready", "แบบประเมินความพร้อมไปแลกเปลี่ยน", "พร้อมไปแลกเปลี่ยน", ["ทักษะภาษาและการสื่อสาร", "การดูแลตัวเองและปรับตัวต่างแดน", "ความพร้อมงบประมาณ/ทุน", "การวางแผนเทียบโอนหน่วยกิต", "การสนับสนุนจากครอบครัว"]],
  ["stu-sc-ielts-ready", "แบบประเมินความพร้อมสอบ IELTS", "พร้อมสอบ IELTS", ["ทำ Listening ทันและสะกดถูก", "ทำ Reading จบ 3 บทความทันเวลา", "เขียน Task 1-2 ครบคำและโครงสร้าง", "พูดโต้ตอบ Part 1-3 ได้คล่อง", "ลองทำ Mock Test ได้แตะแบนด์เป้า"]],
  ["stu-sc-toeic-ready", "แบบประเมินความพร้อมสอบ TOEIC", "พร้อมสอบ TOEIC", ["คุ้นเคยสำเนียง Part 1–4", "แม่นไวยากรณ์ Part 5–6", "อ่าน Part 7 ทัน 200 ข้อใน 2 ชม.", "รู้คลังศัพท์ธุรกิจพื้นฐาน", "ฝึกฝนข้อสอบเสมือนจริงแล้ว"]],
  ["stu-sc-math-foundation", "แบบประเมินพื้นฐานคณิตศาสตร์ก่อนขึ้นชั้นใหม่", "ประเมินพื้นฐานคณิต", ["พีชคณิตและการแก้สมการ", "ฟังก์ชันและกราฟ", "เรขาคณิตและตรีโกณมิติ", "ความน่าจะเป็นและสถิติ", "การวิเคราะห์โจทย์ปัญหา"]],
  ["stu-sc-science-lab-skill", "แบบประเมินทักษะปฏิบัติการวิทยาศาสตร์", "ประเมินทักษะแล็บ", ["การใช้อุปกรณ์ตวงวัดแม่นยำ", "การปฏิบัติตามกฎความปลอดภัย", "การบันทึกข้อมูลดิบเป็นระบบ", "การสร้างกราฟและวิเคราะห์ผล", "การสรุปความคลาดเคลื่อนอย่างมีเหตุผล"]],
  ["stu-sc-ai-study-ethics", "แบบประเมินการใช้ AI ช่วยเรียนอย่างฉลาดและถูกหลัก", "ประเมินใช้ AI ช่วยเรียน", ["ใช้ AI อธิบายแนวคิดแทนการลอกตอบ", "ตรวจสอบความถูกต้องจากตำราเสมอ", "ไม่ส่งงานที่สร้างจาก AI โดยไม่เข้าใจ", "ระวังไม่ป้อนข้อมูลส่วนตัวลงแชท", "เปิดเผยการใช้งานตามกฎรายวิชา"]],
  ["stu-sc-sleep-study", "แบบประเมินคุณภาพการนอนช่วงเรียนและสอบ", "คุณภาพการนอนวัยเรียน", ["นอนหลับได้ 7–8 ชม. เป็นประจำ", "เข้านอนและตื่นเวลาใกล้เคียงเดิม", "งดหน้าจอก่อนนอน 30 นาที", "ลดคาเฟอีนช่วงบ่าย-ค่ำ", "ตื่นมาสดชื่นไม่ง่วงในห้องเรียน"]],
  ["stu-sc-reading-comprehension", "แบบประเมินทักษะการอ่านจับใจความ", "ประเมินอ่านจับใจความ", ["จับประเด็นหลักของย่อหน้าได้ไว", "แยกข้อเท็จจริงกับความคิดเห็นออก", "เชื่อมโยงความรู้เดิมกับเรื่องที่อ่าน", "สรุปใจความด้วยคำพูดตัวเองได้", "อ่านต่อเนื่องได้โดยไม่วอกแวก"]],
  ["stu-sc-critical-thinking", "แบบประเมินทักษะการคิดวิเคราะห์", "ประเมินคิดวิเคราะห์", ["ตั้งคำถามต่อแหล่งที่มาของข้อมูล", "แยกเหตุและผลได้อย่างเป็นระบบ", "พิจารณาหลักฐานก่อนสรุปความเห็น", "มองปัญหาได้หลายมุมมอง", "สังเคราะห์ทางออกที่นำไปใช้ได้จริง"]],
  ["stu-sc-memory-retention", "แบบประเมินประสิทธิภาพการจำบทเรียน", "ประเมินการจำบทเรียน", ["ใช้ Active Recall ทดสอบตัวเอง", "ทบทวนแบบเว้นระยะ (Spaced Repetition)", "เชื่อมโยงเรื่องยากกับภาพหรือเรื่องเล่า", "สอนหรืออธิบายให้เพื่อนฟังได้", "ทบทวนก่อนนอนและหลังตื่น"]],
  ["stu-sc-club-balance", "แบบประเมินสมดุลกิจกรรมชมรมกับการเรียน", "สมดุลกิจกรรม-เรียน", ["เกรดเฉลี่ยไม่ตกเพราะกิจกรรม", "ไม่ขาดเรียนวิชาหลักเพื่อทำกิจกรรม", "ได้ทักษะใหม่และคอนเนกชันที่ดี", "แบ่งเวลานอนและพักผ่อนเพียงพอ", "รู้จักปฏิเสธเมื่อภาระงานล้น"]],
  ["stu-sc-parttime-balance", "แบบประเมินสมดุลเรียนควบงานพาร์ทไทม์", "สมดุลเรียน-พาร์ทไทม์", ["ตารางกะไม่ชนเวลาเรียนและสอบ", "มีเวลาทำการบ้านและทบทวน", "สุขภาพและเวลานอนยังดีอยู่", "รายได้ที่ได้คุ้มค่ากับเวลาและค่ารถ", "มีแผนลดกะช่วงสัปดาห์สอบ"]],
  ["stu-sc-focus-environment", "แบบประเมินความพร้อมสภาพแวดล้อมอ่านหนังสือ", "สภาพแวดล้อมอ่านหนังสือ", ["ระดับความเงียบและการคุมเสียง", "แสงสว่างและอุณหภูมิสบาย", "ความสบายของโต๊ะและเก้าอี้", "ปราศจากสิ่งรบกวนจากมือถือ", "เข้าถึงแหล่งข้อมูลและอุปกรณ์ง่าย"]],
  ["stu-sc-career-clarity", "แบบประเมินความชัดเจนเป้าหมายอาชีพนักศึกษา", "เป้าหมายอาชีพนักศึกษา", ["รู้สายงานที่สนใจอย่างน้อย 2 แนวทาง", "รู้จักทักษะที่ตลาดงานต้องการ", "มีผลงานหรือโปรเจกต์ที่เกี่ยวข้อง", "เคยพูดคุยหรือศึกษาจากรุ่นพี่ในสายงาน", "มีแผนพัฒนาตัวเองก่อนเรียนจบ"]],
  ["stu-sc-portfolio-impact", "แบบประเมินความโดดเด่นของ Portfolio", "ประเมินพอร์ตโฟลิโอ", ["โครงเรื่องเล่าตัวตนชัดเจน", "ผลงานตรงสายและมีหลักฐานจับต้องได้", "การจัดวางหน้าสะอาดอ่านสบายตา", "มีผลลัพธ์หรือรางวัลยืนยัน", "ปราศจากคำผิดและลิงก์เสีย"]],
  ["stu-sc-writing-clarity", "แบบประเมินความชัดเจนงานเขียนวิชาการ", "ประเมินงานเขียนวิชาการ", ["ภาษาเป็นทางการและกระชับ", "ย่อหน้าเชื่อมโยงกันอย่างมีตรรกะ", "อ้างอิงแหล่งข้อมูลน่าเชื่อถือ", "ไม่มีการคัดลอกโดยไม่อ้างอิง", "สรุปตอบโจทย์หัวข้อที่ตั้งไว้"]],
  ["stu-sc-team-leadership", "แบบประเมินภาวะผู้นำในงานกลุ่ม/ชมรม", "ภาวะผู้นำวัยเรียน", ["สื่อสารเป้าหมายให้ทีมเข้าใจตรงกัน", "กระจายงานเหมาะกับความถนัดแต่ละคน", "รับฟังปัญหาและช่วยแก้เมื่อติดขัด", "เป็นแบบอย่างด้านความรับผิดชอบ", "ให้เครดิตและขอบคุณสมาชิกทีม"]],
  ["stu-sc-public-speaking", "แบบประเมินความมั่นใจในการพูดในที่สาธารณะ", "ประเมินพูดหน้าชั้น", ["คุมความตื่นเต้นก่อนขึ้นเวที", "ออกเสียงชัดเจนและคุมความเร็วพูด", "ใช้ภาษากายและสบตาผู้ฟัง", "รับมือได้เมื่อลืมสคริปต์", "ตอบคำถามสดอย่างมีสติ"]],
  ["stu-sc-digital-literacy", "แบบประเมินทักษะดิจิทัลสำหรับการเรียน", "ทักษะดิจิทัลวัยเรียน", ["ใช้โปรแกรมเอกสาร/สเปรดชีต/สไลด์คล่อง", "จัดระเบียบไฟล์บนคลาวด์ค้นหาง่าย", "สืบค้นข้อมูลวิชาการได้แม่นยำ", "รู้เท่าทันข่าวปลอมและภัยไซเบอร์", "ใช้เครื่องมือช่วยเรียนออนไลน์เป็น"]],
  ["stu-sc-project-feasibility", "แบบประเมินความเป็นไปได้หัวข้อโปรเจกต์จบ", "ประเมินหัวข้อโปรเจกต์", ["ขอบเขตไม่กว้างหรือเล็กเกินไป", "มีแหล่งข้อมูลและเครื่องมือพร้อม", "ทักษะของทีมรองรับการลงมือทำ", "งบประมาณอยู่ในขอบเขตที่รับไหว", "เสร็จทันกำหนดส่งแน่นอน"]],
  ["stu-sc-math-anxiety", "แบบประเมินความมั่นใจในการเรียนคณิตศาสตร์", "ความมั่นใจเรียนคณิต", ["กล้าลองทำโจทย์ที่ไม่คุ้นเคย", "เข้าใจที่มาของสูตรไม่ใช่แค่ท่องจำ", "ไม่ท้อเมื่อทำผิดและไล่หาจุดพลาด", "กล้าถามครูหรือเพื่อนเมื่อติดขัด", "ฝึกทำโจทย์สม่ำเสมอ"]],
  ["stu-sc-creative-project", "แบบประเมินความสร้างสรรค์ชิ้นงานนักศึกษา", "ประเมินงานสร้างสรรค์", ["ความแปลกใหม่ของแนวคิด", "การแก้ปัญหาที่ผู้ใช้พบจริง", "ความสวยงามและประณีต", "ความกลมกลืนขององค์ประกอบ", "การนำเสนอเรื่องราวให้น่าสนใจ"]],
  ["stu-sc-internship-company", "แบบประเมินเลือกบริษัทฝึกงานที่ใช่", "ประเมินเลือกที่ฝึกงาน", ["เนื้องานตรงสาขาได้ลงมือทำจริง", "มีพี่เลี้ยงดูแลและให้ฟีดแบ็ก", "วัฒนธรรมองค์กรและสภาพแวดล้อม", "ค่าเดินทาง/เบี้ยเลี้ยงเหมาะสม", "โอกาสต่อยอดสมัครงานหลังจบ"]],
  ["stu-sc-grad-school", "แบบประเมินความพร้อมเรียนต่อปริญญาโท", "พร้อมเรียนต่อ ป.โท", ["เป้าหมายชัดเจนว่าทำไมต้องเรียนต่อ", "พื้นฐานความรู้และเกรดพร้อม", "ทักษะภาษาอังกฤษผ่านเกณฑ์", "งบประมาณหรือทุนรองรับ", "การจัดสรรเวลาเรียนและวิจัย"]],
  ["stu-sc-startup-campus", "แบบประเมินไอเดียสตาร์ทอัพนักศึกษา", "ประเมินไอเดียสตาร์ทอัพ", ["ปัญหาที่แก้มีคนเจอจริง", "ทางออกแตกต่างจากที่มีในตลาด", "มีกลุ่มลูกค้าทดลองใช้งานจริง", "ทีมมีครบสายเทคนิคและธุรกิจ", "โมเดลรายได้ชัดเจน"]],
  ["stu-sc-coding-interview", "แบบประเมินความพร้อมสอบสัมภาษณ์สาย Dev จบใหม่", "พร้อมสัมภาษณ์ Dev", ["แก้โจทย์ Algorithm พื้นฐานได้", "อธิบายโปรเจกต์ในเรซูเม่ได้ลึก", "เข้าใจพื้นฐานฐานข้อมูลและเว็บ", "เขียนโค้ดสะอาดและเทสต์เป็น", "สื่อสารวิธีคิดระหว่างแก้โจทย์ได้"]],
  ["stu-sc-health-campus", "แบบประเมินสุขภาพกายวัยเรียน", "สุขภาพกายวัยเรียน", ["กินอาหารครบมื้อไม่ข้ามมื้อเช้า", "ดื่มน้ำเพียงพอวันละ 1.5–2 ลิตร", "ออกกำลังกายอย่างน้อยสัปดาห์ละ 3 ครั้ง", "ยืดเหยียดลดอาการปวดคอ-หลัง", "พักสายตาจากหน้าจอเป็นระยะ"]],
  ["stu-sc-social-campus", "แบบประเมินความสุขและการปรับตัวในรั้วมหาลัย", "การปรับตัวในมหาลัย", ["มีกลุ่มเพื่อนที่ช่วยเหลือกันเรื่องเรียน", "สื่อสารกับอาจารย์ได้สะดวกใจ", "เข้าร่วมกิจกรรมที่เหมาะกับตัวเอง", "จัดการความเหงาหรือความกดดันได้", "รู้สึกภูมิใจในพัฒนาการของตัวเอง"]],
  ["stu-sc-library-skills", "แบบประเมินทักษะการค้นคว้าและอ้างอิง", "ทักษะค้นคว้าวิจัย", ["เลือกใช้ฐานข้อมูลวิชาการเป็น", "คัดกรองความน่าเชื่อถือแหล่งข้อมูล", "บันทึกข้อมูลอ้างอิงอย่างเป็นระบบ", "สรุปและสังเคราะห์หลายแหล่งเข้าด้วยกัน", "จัดรูปแบบบรรณานุกรมถูกต้อง"]],
  ["stu-sc-exam-strategy", "แบบประเมินกลยุทธ์การทำข้อสอบปรนัย-อัตนัย", "กลยุทธ์ทำข้อสอบ", ["อ่านคำสั่งและโจทย์รอบคอบไม่ข้ามคำ", "ทำข้อที่มั่นใจก่อนไม่ติดหล่มข้อเดียว", "ใช้เทคนิคตัดตัวเลือกอย่างมีเหตุผล", "วางโครงคำตอบก่อนเขียนอัตนัย", "เผื่อเวลาตรวจทานกระดาษคำตอบ 10 นาที"]],
  ["stu-sc-goal-semester", "แบบประเมินความชัดเจนเป้าหมายประจำเทอม", "เป้าหมายประจำเทอม", ["ตั้งเป้าหมาย GPA ที่วัดผลได้", "ระบุวิชาที่ต้องโฟกัสพิเศษ", "วางแผนทักษะเสริมนอกห้องเรียน", "กำหนดรางวัลและวิธีติดตามผล", "ทบทวนแผนทุกกลางเทอม"]],
];

// ============================================================================
// 8. เครื่องมือจัดการข้อความ อ้างอิง แฟลชการ์ด และโค้ดวัยเรียน (50 เครื่องมือ)
// ============================================================================
const STUDENT_TEXT_TOPICS: Array<[string, string, string, TextUtilityConfig["mode"], string, string]> = [
  ["stu-txt-apa7-book", "สร้างบรรณานุกรม APA 7th (หนังสือ)", "บรรณานุกรม APA หนังสือ", "citation-apa", "ผู้แต่ง | ปี พ.ศ. | ชื่อหนังสือ | สำนักพิมพ์", "สมชาย ใจดี | 2568 | คู่มือการวิจัยสมัยใหม่ | สำนักพิมพ์จุฬาลงกรณ์มหาวิทยาลัย"],
  ["stu-txt-apa7-journal", "สร้างบรรณานุกรม APA 7th (บทความวารสาร)", "บรรณานุกรม APA วารสาร", "citation-apa", "ผู้แต่ง | ปี | ชื่อบทความ | ชื่อวารสาร ปีที่(ฉบับที่), หน้า", "วิภาดา รักษ์เรียน | 2567 | การเรียนรู้เชิงรุกในยุคดิจิทัล | วารสารครุศาสตร์ 52(1), 45-60"],
  ["stu-txt-apa7-web", "สร้างบรรณานุกรม APA 7th (เว็บไซต์)", "บรรณานุกรม APA เว็บ", "citation-apa", "ผู้เขียน/หน่วยงาน | ปี | ชื่อบทความ | ชื่อเว็บไซต์", "สำนักงานสถิติแห่งชาติ | 2568 | รายงานสถิติการศึกษาไทย | เว็บไซต์สำนักงานสถิติแห่งชาติ"],
  ["stu-txt-apa7-thesis", "สร้างบรรณานุกรม APA 7th (วิทยานิพนธ์)", "บรรณานุกรม APA วิทยานิพนธ์", "citation-apa", "ผู้วิจัย | ปี | ชื่อวิทยานิพนธ์ | ระดับปริญญาและมหาวิทยาลัย", "กิตติพงษ์ สร้างสรรค์ | 2567 | ระบบช่วยวางแผนการเรียน | วิทยานิพนธ์ปริญญามหาบัณฑิต มหาวิทยาลัยเกษตรศาสตร์"],
  ["stu-txt-apa7-video", "สร้างบรรณานุกรม APA 7th (วิดีโอ/YouTube)", "บรรณานุกรม APA วิดีโอ", "citation-apa", "ชื่อช่อง/ผู้สร้าง | ปี | ชื่อวิดีโอ [วิดีโอ] | แพลตฟอร์ม", "KrobProm Academy | 2568 | พื้นฐานสถิติวิจัย [วิดีโอ] | YouTube"],
  ["stu-txt-apa7-interview", "สร้างบรรณานุกรม APA 7th (สัมภาษณ์)", "บรรณานุกรม APA สัมภาษณ์", "citation-apa", "ผู้ให้สัมภาษณ์ | ปี | หัวข้อสัมภาษณ์ | บทสัมภาษณ์ส่วนบุคคล", "ดร.อรุณ วิชาการ | 2568 | แนวโน้มการศึกษาไทย | การสัมภาษณ์ส่วนบุคคล"],
  ["stu-txt-word-count-essay", "นับคำ อักขระ และเวลาอ่านเรียงความ", "นับคำเรียงความ", "word-stats", "วางเรียงความหรือบทความ", "การศึกษาในยุคปัจจุบันเปิดโอกาสให้ผู้เรียนเข้าถึงแหล่งความรู้ได้หลากหลายมากยิ่งขึ้น"],
  ["stu-txt-abstract-count", "ตรวจความยาวบทคัดย่อ (Abstract Counter)", "ตรวจความยาวบทคัดย่อ", "word-stats", "วางบทคัดย่อภาษาไทยหรืออังกฤษ", "This study investigates the impact of active recall techniques on university exam performance."],
  ["stu-txt-sop-count", "นับคำ Statement of Purpose (SOP)", "นับคำ SOP สมัครเรียน", "word-stats", "วางเรียงความ SOP", "My passion for computer science began when I built my first web utility for classmates."],
  ["stu-txt-speech-time", "คำนวณเวลาพูดสคริปต์พรีเซนต์งาน", "จับเวลาสคริปต์พูด", "word-stats", "วางสคริปต์ที่จะใช้พูดหน้าชั้น", "สวัสดีอาจารย์และเพื่อนๆ ทุกคน วันนี้กลุ่มของเราจะมานำเสนอโครงงานช่วยจัดการตารางเรียน"],
  ["stu-txt-clean-pdf-paste", "ล้างบรรทัดแตกเมื่อก๊อปข้อความจาก PDF", "ล้างข้อความก๊อปจาก PDF", "clean-format", "วางข้อความที่ก๊อปจาก PDF", "การวิจัยครั้งนี้   มีวัตถุประสงค์\n\n\nเพื่อศึกษาพฤติกรรมการอ่านหนังสือ   ของนักศึกษา"],
  ["stu-txt-clean-whitespace", "จัดระเบียบช่องว่างรายงานให้สะอาด", "จัดระเบียบช่องว่าง", "clean-format", "วางข้อความรายงาน", "บทที่ 1   บทนำ\n   ความสำคัญของปัญหา   ในยุคดิจิทัล"],
  ["stu-txt-clean-notes", "จัดระเบียบโน้ตเลกเชอร์ที่จดรีบๆ", "จัดระเบียบโน้ตเรียน", "clean-format", "วางโน้ตที่จดจากห้องเรียน", "หัวข้อ 1:   กฎของนิวตัน\n\n\nข้อ 1   กฎความเฉื่อย"],
  ["stu-txt-flashcard-vocab", "แปลงรายการคำศัพท์เป็นแฟลชการ์ดทบทวน", "แฟลชการ์ดคำศัพท์", "flashcard-drill", "พิมพ์ คำศัพท์ : คำแปล (บรรทัดละข้อ)", "Resilient : ยืดหยุ่น ปรับตัวเก่ง\nHypothesis : สมมติฐาน\nEmpirical : เชิงประจักษ์"],
  ["stu-txt-flashcard-bio", "แปลงสรุปชีววิทยาเป็นแฟลชการ์ด", "แฟลชการ์ดชีววิทยา", "flashcard-drill", "พิมพ์ คำศัพท์/ออร์แกเนลล์ : หน้าที่", "Mitochondria : แหล่งสร้างพลังงาน ATP ของเซลล์\nRibosome : แหล่งสังเคราะห์โปรตีน"],
  ["stu-txt-flashcard-chem", "แปลงตารางธาตุ/สูตรเคมีเป็นแฟลชการ์ด", "แฟลชการ์ดสูตรเคมี", "flashcard-drill", "พิมพ์ สูตรเคมี : ชื่อสาร/คุณสมบัติ", "NaCl : โซเดียมคลอไรด์ (เกลือแกง)\nH2SO4 : กรดซัลฟิวริก"],
  ["stu-txt-flashcard-phy", "แปลงสูตรฟิสิกส์เป็นแฟลชการ์ดท่องจำ", "แฟลชการ์ดสูตรฟิสิกส์", "flashcard-drill", "พิมพ์ ชื่อสูตร : สมการและหน่วย", "กฎของโอห์ม : V = IR (โวลต์ = แอมป์ × โอห์ม)\nพลังงานจลน์ : Ek = 0.5mv²"],
  ["stu-txt-flashcard-history", "แปลงเหตุการณ์ประวัติศาสตร์เป็นแฟลชการ์ด", "แฟลชการ์ดประวัติศาสตร์", "flashcard-drill", "พิมพ์ ปี/เหตุการณ์ : สาระสำคัญ", "พ.ศ. 2475 : การเปลี่ยนแปลงการปกครองสยาม\nพ.ศ. 2325 : สถาปนากรุงรัตนโกสินทร์"],
  ["stu-txt-flashcard-law", "แปลงมาตราสำคัญเป็นแฟลชการ์ดนิติศาสตร์", "แฟลชการ์ดนิติศาสตร์", "flashcard-drill", "พิมพ์ มาตรา : หลักกฎหมายสำคัญ", "ป.พ.พ. มาตรา 420 : ละเมิดต้องชดใช้ค่าสินไหมทดแทน\nพ.ร.บ.แรงงาน มาตรา 118 : อัตราค่าชดเชยเลิกจ้าง"],
  ["stu-txt-flashcard-coding", "แปลงคำสั่งโค้ด/Git เป็นแฟลชการ์ด", "แฟลชการ์ดคำสั่งโค้ด", "flashcard-drill", "พิมพ์ คำสั่ง : หน้าที่", "git status : ตรวจสถานะไฟล์ที่แก้ไข\ngit checkout -b : สร้างและสลับไป branch ใหม่"],
  ["stu-txt-flashcard-jp", "แปลงคำศัพท์ภาษาญี่ปุ่นเป็นแฟลชการ์ด", "แฟลชการ์ดญี่ปุ่น", "flashcard-drill", "พิมพ์ คำศัพท์ : ความหมาย", "勉強 (Benkyou) : การเรียน\n図書館 (Toshokan) : ห้องสมุด"],
  ["stu-txt-flashcard-cn", "แปลงคำศัพท์ภาษาจีน HSK เป็นแฟลชการ์ด", "แฟลชการ์ดจีน HSK", "flashcard-drill", "พิมพ์ คำศัพท์ : พินอินและความหมาย", "学习 (xuéxí) : เรียนรู้\n考试 (kǎoshì) : สอบ"],
  ["stu-txt-flashcard-kr", "แปลงคำศัพท์เกาหลี TOPIK เป็นแฟลชการ์ด", "แฟลชการ์ดเกาหลี", "flashcard-drill", "พิมพ์ คำศัพท์ : ความหมาย", "공부 (Gongbu) : การเรียน\n대학교 (Daehakgyo) : มหาวิทยาลัย"],
  ["stu-txt-flashcard-med", "แปลงศัพท์แพทย์/พยาบาลเป็นแฟลชการ์ด", "แฟลชการ์ดศัพท์แพทย์", "flashcard-drill", "พิมพ์ คำศัพท์ : ความหมาย", "Hypertension : ความดันโลหิตสูง\nTachycardia : หัวใจเต้นเร็วผิดปกติ"],
  ["stu-txt-flashcard-econ", "แปลงศัพท์เศรษฐศาสตร์เป็นแฟลชการ์ด", "แฟลชการ์ดเศรษฐศาสตร์", "flashcard-drill", "พิมพ์ คำศัพท์ : ความหมาย", "Inflation : เงินเฟ้อ ระดับราคาสินค้าสูงขึ้นต่อเนื่อง\nGDP : ผลิตภัณฑ์มวลรวมในประเทศ"],
  ["stu-txt-bullet-lecture", "แตกย่อหน้าเลกเชอร์เป็นข้อย่อยอ่านง่าย", "แตกย่อหน้าเป็นข้อ", "bullet-summary", "วางย่อหน้ายาวๆ จากชีทเรียน", "การวางแผนอ่านหนังสือควรเริ่มจากการจัดลำดับความสำคัญ. แบ่งเวลาเป็นรอบละ 25 นาที. พักสายตาทุกชั่วโมงและทบทวนก่อนนอน."],
  ["stu-txt-bullet-outline", "จัดโครงร่างหัวข้อรายงานเป็นลำดับเลข", "จัดโครงหัวข้อรายงาน", "bullet-summary", "วางรายการหัวข้อที่ต้องการจัดลำดับ", "บทนำและความสำคัญของปัญหา. วัตถุประสงค์ของการศึกษา. ขอบเขตและวิธีดำเนินการ. สรุปผลและข้อเสนอแนะ."],
  ["stu-txt-bullet-todo-study", "แปลงรายการการบ้านเป็นเช็กลิสต์เรียงข้อ", "เรียงรายการการบ้าน", "bullet-summary", "วางรายการงานที่ต้องส่ง", "ส่งแบบฝึกหัดแคลคูลัสวันอังคาร. นัดคุยกลุ่มโปรเจกต์วันพุธ. อ่านบทที่ 4 เตรียมควิซวันศุกร์."],
  ["stu-txt-bullet-minutes", "สรุปประเด็นสำคัญจากการบรรยายเป็นข้อ", "สรุปประเด็นบรรยาย", "bullet-summary", "วางข้อความจากการจดบรรยาย", "อาจารย์เน้นเรื่องขอบเขตงานวิจัย. ต้องส่งโครงร่างภายในสิ้นเดือน. แนบอ้างอิงอย่างน้อย 10 แหล่ง."],
  ["stu-txt-bullet-keytakeaway", "แยก Key Takeaways บทความวิชาการ", "แยกประเด็นบทความ", "bullet-summary", "วางสรุปบทความ", "กลุ่มตัวอย่างมีจำนวน 400 คน. พบความสัมพันธ์เชิงบวกระหว่างการนอนและเกรดเฉลี่ย. ควรศึกษาเพิ่มเติมในระดับมัธยม."],
  ["stu-txt-formal-email", "ปรับข้อความแชทเป็นภาษาทางการส่งอาจารย์", "ปรับภาษาส่งอาจารย์", "thai-formal", "พิมพ์ข้อความภาษาพูดที่อยากปรับให้สุภาพ", "อาจารย์ครับ วันนี้ผมไม่สบายขอลาเรียนนะครับ เดี๋ยวตามงานเองครับ โอเคมั้ยครับ"],
  ["stu-txt-formal-request", "ปรับคำขอทั่วไปเป็นข้อความคำร้องทางการ", "ปรับข้อความคำร้อง", "thai-formal", "พิมพ์เรื่องที่ต้องการขอ", "อยากขอเลื่อนส่งรายงานไปวันศุกร์ครับ เพราะข้อมูลแล็บยังไม่ครบครับ"],
  ["stu-txt-formal-club", "ปรับข้อความเชิญเป็นประกาศชมรมทางการ", "ปรับประกาศชมรม", "thai-formal", "พิมพ์รายละเอียดกิจกรรม", "เชิญเพื่อนๆ มาร่วมกิจกรรมค่ายอาสาวันเสาร์นี้ครับ เดี๋ยวมีของแจกด้วยครับ"],
  ["stu-txt-formal-intern", "ปรับข้อความทักแชท HR เป็นอีเมลสุภาพ", "ปรับแชทสมัครฝึกงาน", "thai-formal", "พิมพ์ข้อความแนะนำตัว", "สวัสดีครับ สนใจสมัครฝึกงานตำแหน่งโปรแกรมเมอร์ครับ ต้องส่งเอกสารยังไงครับ"],
  ["stu-txt-formal-survey", "ปรับข้อความชวนตอบแบบสอบถามให้สุภาพ", "ปรับข้อความขอตอบแบบสอบถาม", "thai-formal", "พิมพ์ข้อความชวนตอบ", "ช่วยตอบแบบสอบถามงานวิจัยให้หน่อยครับ ใช้เวลา 2 นาทีเองครับ"],
  ["stu-txt-slug-blog", "สร้าง URL Slug และแท็กสำหรับบล็อกนักศึกษา", "สร้าง Slug บล็อก", "slug-seo", "พิมพ์หัวข้อบทความหรือโปรเจกต์", "สรุปวิธีเตรียมสอบ TCAS ให้ติดคณะในฝัน"],
  ["stu-txt-slug-repo", "สร้างชื่อ Repository GitHub ให้สวยเป็นมาตรฐาน", "ตั้งชื่อ GitHub Repo", "slug-seo", "พิมพ์ชื่อโปรเจกต์", "Smart Campus Timetable App 2026"],
  ["stu-txt-slug-portfolio", "สร้างชื่อลิงก์และแฮชแท็ก Portfolio", "สร้าง Slug พอร์ตโฟลิโอ", "slug-seo", "พิมพ์ชื่อผลงาน", "Mobile App Design for Thai Students"],
  ["stu-txt-slug-youtube", "สร้างชื่อคลิปและแฮชแท็กส่งงาน YouTube", "แฮชแท็กคลิปส่งงาน", "slug-seo", "พิมพ์หัวข้อคลิป", "โครงงานวิทยาศาสตร์เครื่องกรองน้ำประหยัดพลังงาน"],
  ["stu-txt-slug-filename", "แปลงชื่อรายงานเป็นชื่อไฟล์ส่งงานมาตรฐาน", "ตั้งชื่อไฟล์ส่งงาน", "slug-seo", "พิมพ์ชื่อรายงานและรหัสนักศึกษา", "Report Chapter 1 66010123"],
  ["stu-txt-csv-json-lab", "แปลงตารางผลแล็บ CSV เป็น JSON", "แปลงผลแล็บ CSV→JSON", "json-csv", "วางข้อมูล CSV (หัวตารางบรรทัดแรก)", "trial,temp_c,time_sec\n1,25,12.4\n2,35,9.8\n3,45,7.2"],
  ["stu-txt-csv-json-grades", "แปลงตารางเกรด CSV เป็น JSON", "แปลงตารางเกรด→JSON", "json-csv", "วางตารางวิชา,หน่วยกิต,เกรด", "subject,credit,grade\nMath,3,4.0\nPhysics,3,3.5\nEnglish,3,4.0"],
  ["stu-txt-csv-json-survey", "แปลงข้อมูลแบบสอบถาม CSV เป็น JSON", "แปลงแบบสอบถาม→JSON", "json-csv", "วางข้อมูลแบบสอบถามคั่นด้วยจุลภาค", "id,age,score\n01,20,4.5\n02,21,4.0"],
  ["stu-txt-csv-json-timetable", "แปลงตารางเรียน CSV เป็น JSON", "แปลงตารางเรียน→JSON", "json-csv", "วางตารางวัน,เวลา,วิชา", "day,time,course\nMon,09:00,Calculus\nTue,13:00,Database"],
  ["stu-txt-csv-json-roster", "แปลงรายชื่อสมาชิกกลุ่ม CSV เป็น JSON", "แปลงรายชื่อกลุ่ม→JSON", "json-csv", "วางรายชื่อรหัส,ชื่อ,หน้าที่", "student_id,name,role\n660101,Somchai,Frontend\n660102,Suda,Backend"],
  ["stu-txt-clean-bib-list", "จัดระเบียบรายการบรรณานุกรมให้เรียบร้อย", "จัดระเบียบบรรณานุกรม", "clean-format", "วางรายการอ้างอิงหลายบรรทัด", "สมชาย ใจดี.  (2568).   การวิจัย.\n\n\nวิภาดา รักษ์เรียน.  (2567).  สถิติเบื้องต้น."],
  ["stu-txt-count-caption", "นับตัวอักษรแคปชันโปรโมตค่าย/กิจกรรม", "นับตัวอักษรแคปชัน", "word-stats", "วางแคปชันกิจกรรมชมรม", "เปิดรับสมัครแล้ว ค่ายเยาวชนนักพัฒนา รุ่นที่ 5 สมัครฟรีไม่มีค่าใช้จ่าย!"],
  ["stu-txt-count-tweet", "นับคำสรุปเนื้อหาสั้น (Micro-Summary)", "นับคำสรุปสั้น", "word-stats", "วางสรุปย่อ 1 ย่อหน้า", "Active Recall คือการดึงข้อมูลออกจากความจำโดยไม่เปิดดูเฉลย ช่วยให้จำได้นานขึ้นมาก"],
  ["stu-txt-apa7-book-en", "สร้างบรรณานุกรม APA 7th (English Book)", "APA 7th English Book", "citation-apa", "Author | Year | Book Title | Publisher", "Creswell, J. W. | 2023 | Research Design | SAGE Publications"],
  ["stu-txt-apa7-ieee-ref", "สร้างโครงอ้างอิงบทความวิศวะ/คอมพิวเตอร์", "โครงอ้างอิงวิศวะ/คอม", "citation-apa", "Author | Year | Paper Title | Conference/Journal", "A. Somchai & B. Suda | 2026 | Client-Side Web Utilities | IEEE Student Conference"],
];

const STU_FIN_IDS = new Set([
  "stu-math-compound-interest",
  "stu-math-simple-interest",
  "stu-math-credit-tuition",
  "stu-math-dorm-bill-split",
  "stu-math-daily-allowance",
  "stu-math-parttime-wage",
  "stu-math-savings-gadget",
]);

const TCAS_SCALE_OVERRIDES: Partial<
  Record<
    string,
    {
      kernel?: FormulaKernel;
      formulaText?: string;
      resultLabel?: string;
      resultUnit?: string;
      maxScale?: number;
      partDefaults: Array<{ defaultValue: number; max: number; step?: number; unit?: string }>;
    }
  >
> = {
  "stu-tcas-inter-sat": {
    kernel: "linear_sum",
    formulaText: "คะแนนรวม SAT = SAT Math (สูงสุด 800) + SAT Reading & Writing (สูงสุด 800)",
    resultLabel: "คะแนนรวม SAT (เต็ม 1600)",
    partDefaults: [
      { defaultValue: 680, max: 800, step: 10 },
      { defaultValue: 640, max: 800, step: 10 },
    ],
  },
  "stu-tcas-ielts-band": {
    resultLabel: "IELTS Band Score เฉลี่ย",
    resultUnit: "Band",
    maxScale: 9,
    partDefaults: [
      { defaultValue: 6.5, max: 9, step: 0.5, unit: "Band" },
      { defaultValue: 6.5, max: 9, step: 0.5, unit: "Band" },
      { defaultValue: 6.0, max: 9, step: 0.5, unit: "Band" },
      { defaultValue: 6.5, max: 9, step: 0.5, unit: "Band" },
    ],
  },
  "stu-tcas-toeic-total": {
    kernel: "linear_sum",
    formulaText: "คะแนนรวม TOEIC = Listening (5–495) + Reading (5–495)",
    resultLabel: "คะแนนรวม TOEIC (เต็ม 990)",
    partDefaults: [
      { defaultValue: 380, max: 495, step: 5 },
      { defaultValue: 340, max: 495, step: 5 },
    ],
  },
  "stu-tcas-toefl-ibt": {
    kernel: "linear_sum",
    formulaText: "คะแนนรวม TOEFL iBT = ผลรวมทั้ง 4 ทักษะ (เต็ม 120)",
    resultLabel: "คะแนนรวม TOEFL iBT (เต็ม 120)",
    partDefaults: [
      { defaultValue: 24, max: 30, step: 1 },
      { defaultValue: 24, max: 30, step: 1 },
      { defaultValue: 22, max: 30, step: 1 },
      { defaultValue: 23, max: 30, step: 1 },
    ],
  },
  "stu-tcas-cu-tep": {
    kernel: "linear_sum",
    formulaText: "คะแนนรวม CU-TEP = Listening (30) + Reading (60) + Writing (30)",
    resultLabel: "คะแนนรวม CU-TEP (เต็ม 120)",
    partDefaults: [
      { defaultValue: 22, max: 30, step: 1 },
      { defaultValue: 45, max: 60, step: 1 },
      { defaultValue: 21, max: 30, step: 1 },
    ],
  },
  "stu-tcas-tu-get": {
    kernel: "linear_sum",
    formulaText: "คะแนนรวม TU-GET PBT = Grammar (250) + Vocabulary (250) + Reading (500)",
    resultLabel: "คะแนนรวม TU-GET (เต็ม 1000)",
    partDefaults: [
      { defaultValue: 180, max: 250, step: 10 },
      { defaultValue: 180, max: 250, step: 10 },
      { defaultValue: 360, max: 500, step: 10 },
    ],
  },
  "stu-tcas-jlpt-score": {
    kernel: "linear_sum",
    formulaText: "คะแนนรวม JLPT = คำศัพท์-ไวยากรณ์ (60) + การอ่าน (60) + การฟัง (60)",
    resultLabel: "คะแนนรวม JLPT (เต็ม 180)",
    partDefaults: [
      { defaultValue: 42, max: 60, step: 1 },
      { defaultValue: 40, max: 60, step: 1 },
      { defaultValue: 45, max: 60, step: 1 },
    ],
  },
  "stu-tcas-vocational-gpa": {
    resultLabel: "เกรดเฉลี่ย ปวช./ปวส.",
    resultUnit: "GPA",
    maxScale: 4,
    partDefaults: [
      { defaultValue: 3.25, max: 4, step: 0.05, unit: "GPA" },
      { defaultValue: 3.5, max: 4, step: 0.05, unit: "GPA" },
      { defaultValue: 3.75, max: 4, step: 0.05, unit: "GPA" },
    ],
  },
};

export const STUDENT_TOOLS: UniversalToolSpec[] = [
  ...MATH_TOPICS.map((t) =>
    makeFormulaTool(
      t.id,
      t.name,
      t.short,
      t.tag,
      "work-study",
      "Calculator",
      t.kernel,
      t.formula,
      t.f.map(([label, unit, defaultValue, weight], idx) => ({
        id: `f${idx}`,
        label,
        unit,
        defaultValue,
        ...(weight !== undefined ? { weight } : {}),
      })),
      t.resLabel,
      t.resUnit,
      [t.short, "คณิตศาสตร์", "คำนวณ"],
      t.params,
      STU_FIN_IDS.has(t.id) ? STU_FIN_DISCLAIMER : undefined
    )
  ),
  ...SCIENCE_TOPICS.map((t) =>
    makeFormulaTool(
      t.id,
      t.name,
      t.short,
      t.tag,
      "work-study",
      "Zap",
      "science_law",
      t.formula,
      t.f.map(([label, unit, defaultValue], idx) => ({
        id: `f${idx}`,
        label,
        unit,
        defaultValue,
      })),
      t.resLabel,
      t.resUnit,
      [t.short, "วิทยาศาสตร์", "ห้องแล็บ"],
      t.params
    )
  ),
  ...TCAS_FACULTIES.map(([id, name, short, parts]) => {
    const ov = TCAS_SCALE_OVERRIDES[id];
    const kernel = ov?.kernel ?? "weighted_avg";
    const isSum = kernel === "linear_sum";
    return makeFormulaTool(
      id,
      name,
      short,
      `คำนวณคะแนนสำหรับ ${short} เพื่อเช็กโอกาสสอบติดและวางแผนเก็บคะแนน`,
      "work-study",
      "GraduationCap",
      kernel,
      ov?.formulaText ?? "คะแนนรวม = Σ(คะแนนแต่ละพาร์ท × น้ำหนัก%)",
      parts.map(([label, weight], idx) => {
        const pd = ov?.partDefaults[idx];
        return {
          id: `p${idx}`,
          label,
          unit: pd?.unit ?? "คะแนน",
          defaultValue: pd?.defaultValue ?? 70,
          min: 0,
          max: pd?.max ?? 100,
          ...(pd?.step !== undefined ? { step: pd.step } : {}),
          ...(isSum ? {} : { weight }),
        };
      }),
      ov?.resultLabel ?? "คะแนนรวมเฉลี่ยถ่วงน้ำหนัก",
      ov?.resultUnit ?? "คะแนน",
      [short, "TCAS", "สอบเข้ามหาลัย"],
      isSum ? { divisor: parts.length } : { maxScale: ov?.maxScale ?? 100 }
    );
  }),
  ...STUDENT_CONVERTERS.map((c) =>
    makeConverterTool(
      c.id,
      c.name,
      c.short,
      c.tag,
      "ArrowLeftRight",
      c.def,
      c.units,
      c.kw,
      c.id === "stu-conv-calorie-exercise" ? STU_HEALTH_DISCLAIMER : undefined
    )
  ),
  ...STUDENT_TEMPLATES.map(([id, name, short, tag, body]) =>
    makeTemplateTool(
      id,
      name,
      short,
      tag,
      "docs-gov",
      "FileSignature",
      [
        { id: "student", label: "ชื่อ-นามสกุลผู้จัดทำ", placeholder: "เช่น นางสาวสมหญิง รักเรียน", defaultValue: "นายสมชาย รักเรียน" },
        { id: "id", label: "รหัสนักศึกษา / ห้องเรียน", placeholder: "เช่น 66010123", defaultValue: "66010123" },
        { id: "teacher", label: "ชื่ออาจารย์ / หน่วยงานปลายทาง", placeholder: "เช่น ผศ.ดร.สมศรี", defaultValue: "อาจารย์ประจำวิชา" },
        { id: "subject", label: "ชื่อรายวิชา / โครงการ / ตำแหน่ง", placeholder: "เช่น โครงงานคอมพิวเตอร์", defaultValue: "รายวิชาการวิจัยเบื้องต้น" },
        { id: "date", label: "วันที่ / ภาคการศึกษา", placeholder: "เช่น 15 พฤษภาคม 2569", defaultValue: "15 พฤษภาคม 2569" },
        { id: "reason", label: "รายละเอียด / เหตุผล / สาระสำคัญ", placeholder: "กรอกรายละเอียดเพิ่มเติม...", defaultValue: "รายละเอียดสำคัญตามวัตถุประสงค์ที่กำหนด", multiline: true },
      ],
      body,
      [short, "ร่างเอกสาร", "จดหมาย"]
    )
  ),
  ...STUDENT_CHECKLIST_TOPICS.map(([id, name, short, items]) =>
    makeChecklistTool(
      id,
      name,
      short,
      `เช็กลิสต์ตรวจสอบความพร้อมสำหรับ ${short} แยกสถานะผ่าน/ต้องแก้ไขได้ทันที`,
      "work-study",
      "ClipboardCheck",
      [
        { title: "รายการหลักที่ต้องตรวจสอบ", items: items.slice(0, 3) },
        { title: "รายการเสริมและตรวจทานรอบสุดท้าย", items: items.slice(3) },
      ],
      [short, "เช็กลิสต์เรียน"]
    )
  ),
  ...STUDENT_SCORECARD_TOPICS.map(([id, name, short, crit]) =>
    makeScorecardTool(
      id,
      name,
      short,
      `แบบประเมินคะแนนถ่วงน้ำหนักสำหรับ ${short} เพื่อเช็กความพร้อมและจุดที่ควรพัฒนา`,
      "CheckSquare",
      crit.map((label, idx) => ({
        id: `c${idx}`,
        label,
        weight: idx === 0 ? 3 : 2,
        hint: "ให้คะแนน 1 (น้อยมาก) ถึง 5 (พร้อมมาก)",
      })),
      "ความพร้อมอยู่ในเกณฑ์ดีมาก! รักษามาตรฐานและทบทวนจุดเล็กๆ ก่อนถึงวันจริงได้เลย",
      "ความพร้อมอยู่ในเกณฑ์ปานกลาง แนะนำให้โฟกัสอุดจุดที่ได้คะแนนต่ำกว่า 3 เป็นลำดับแรก",
      "ยังต้องเร่งเตรียมตัวเพิ่ม แนะนำแบ่งเวลาเป็นรอบสั้นๆ วันละ 1–2 ชม. และทำทีละหัวข้อสำคัญ",
      [short, "ประเมินความพร้อม"],
      id === "stu-sc-sleep-study" || id === "stu-sc-health-campus"
        ? STU_HEALTH_DISCLAIMER
        : undefined
    )
  ),
  ...STUDENT_TEXT_TOPICS.map(([id, name, short, mode, inputLabel, sample]) =>
    makeTextTool(
      id,
      name,
      short,
      `เครื่องมือช่วยจัดการข้อความสำหรับ ${short} ทำงานทันทีในเบราว์เซอร์`,
      "FileText",
      mode,
      inputLabel,
      sample,
      "ผลลัพธ์พร้อมคัดลอกใช้งาน",
      [short, "ข้อความ", "รายงาน"]
    )
  ),
];
