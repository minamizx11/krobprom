export type ToolCategory =
  | "docs-gov"
  | "rights-consumer"
  | "finance-life";

export interface ToolCategoryMeta {
  id: ToolCategory;
  label: string;
  shortLabel: string;
  description: string;
}

export interface ToolItem {
  id: string;
  slug: string;
  href: string;
  name: string;
  shortName: string;
  tagline: string;
  description: string;
  category: ToolCategory;
  iconName:
    | "FileCheck2"
    | "ClipboardCheck"
    | "ShieldCheck"
    | "Building2"
    | "Zap"
    | "CalendarDays"
    | "SearchCheck";
  clientOnlyBadge?: boolean;
  keywords: string[];
  highlights: string[];
}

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
    description: "คำนวณค่าไฟเทียบมิเตอร์ TOU และวางแผนวันลาหยุดยาวให้คุ้มที่สุด",
  },
];

export const TOOLS: ToolItem[] = [
  {
    id: "watermark",
    slug: "watermark",
    href: "/tools/watermark",
    name: "พร้อมยื่น (ขีดคร่อมสำเนาบัตร)",
    shortName: "ขีดคร่อมสำเนาบัตร",
    tagline: "ใส่ลายน้ำ-ขีดคร่อมสำเนาบัตรประชาชนในเบราว์เซอร์ 100%",
    description:
      "รองรับบัตรตัวอย่างสำหรับทดสอบและรูปจากเครื่อง ปรับข้อความรับรอง วันที่ พ.ศ. ความเข้ม โหมดขาว-ดำ และดาวน์โหลด PNG ทันทีโดยไม่อัปโหลดไฟล์",
    category: "docs-gov",
    iconName: "FileCheck2",
    clientOnlyBadge: true,
    keywords: [
      "สำเนาบัตร",
      "ขีดคร่อม",
      "ลายน้ำ",
      "บัตรประชาชน",
      "รับรองสำเนาถูกต้อง",
      "watermark",
      "สมัครงาน",
    ],
    highlights: ["ไม่อัปโหลดไฟล์ 100%", "มีบัตรตัวอย่างทดสอบ", "ดาวน์โหลด PNG ทันที"],
  },
  {
    id: "checklist",
    slug: "checklist",
    href: "/tools/checklist",
    name: "Smart Checklist ติดต่อราชการ",
    shortName: "เช็กลิสต์ติดต่อราชการ",
    tagline: "เช็กเอกสารที่ต้องเตรียมก่อนไปหน่วยงานรัฐ ไม่เสียเที่ยว",
    description:
      "เลือกธุระยอดฮิต (ทำพาสปอร์ต ต่อใบขับขี่ โอนรถยนต์ ย้ายทะเบียนบ้าน) ปรับเงื่อนไขมอบอำนาจ/อายุต่ำกว่า 20 ปี บันทึกความคืบหน้าในเครื่อง พร้อมลิงก์ทางการ",
    category: "docs-gov",
    iconName: "ClipboardCheck",
    keywords: [
      "พาสปอร์ต",
      "ใบขับขี่",
      "โอนรถยนต์",
      "ทะเบียนบ้าน",
      "ราชการ",
      "มอบอำนาจ",
      "เอกสาร",
    ],
    highlights: ["ปรับตามเงื่อนไขจริง", "บันทึกในเครื่องอัตโนมัติ", "ลิงก์หน่วยงานทางการ"],
  },
  {
    id: "rights",
    slug: "rights",
    href: "/tools/rights",
    name: "เช็กสิทธิรัฐ & ประกันสังคม",
    shortName: "เช็กสิทธิรัฐ & ประกันสังคม",
    tagline: "สรุปสิทธิพื้นฐานตามสถานะ ม.33 / ม.39 / ม.40 / บัตรทอง",
    description:
      "เลือกสิทธิการรักษา ช่วงอายุ และสถานะการยื่นภาษี เพื่อดูรายการสิทธิที่ควรตรวจสอบ เช่น ทำฟัน ตรวจสุขภาพ ว่างงาน และลดหย่อนภาษี",
    category: "rights-consumer",
    iconName: "ShieldCheck",
    keywords: [
      "ประกันสังคม",
      "ม.33",
      "ม.39",
      "ม.40",
      "บัตรทอง",
      "ทำฟัน",
      "ตรวจสุขภาพ",
      "ลดหย่อนภาษี",
      "ทางรัฐ",
    ],
    highlights: ["ครอบคลุม ม.33/39/40/บัตรทอง", "คัดตามช่วงอายุ", "ลิงก์เช็กวงเงินล่าสุด"],
  },
  {
    id: "dorm-contract",
    slug: "dorm-contract",
    href: "/tools/dorm-contract",
    name: "ตรวจจุดเสี่ยงสัญญาเช่าหอพัก (สคบ.)",
    shortName: "ตรวจสัญญาเช่าหอพัก",
    tagline: "คัดกรองเงื่อนไขสัญญาเช่าที่อาจเข้าข่ายเอาเปรียบตามประกาศ สคบ.",
    description:
      "ตรวจสอบค่าไฟ ค่าน้ำ เงินประกัน+ค่าเช่าล่วงหน้า และเงื่อนไขล็อกห้องหรือห้ามยกเลิกสัญญา พร้อมสรุปจุดเสี่ยงสี Amber และช่องทางร้องเรียน สคบ. 1166",
    category: "rights-consumer",
    iconName: "Building2",
    keywords: [
      "หอพัก",
      "สัญญาเช่า",
      "สคบ",
      "ค่าไฟหอพัก",
      "ค่าน้ำหอพัก",
      "เงินประกัน",
      "ล็อกห้อง",
    ],
    highlights: ["อ้างอิงประกาศ สคบ.", "เตือนจุดเสี่ยงชัดเจน", "ข้อมูลสายด่วน 1166"],
  },
  {
    id: "electric-tou",
    slug: "electric-tou",
    href: "/tools/electric-tou",
    name: "คำนวณค่าไฟบ้าน & เปรียบเทียบมิเตอร์ TOU",
    shortName: "คำนวณค่าไฟ & TOU",
    tagline: "เปรียบเทียบค่าไฟอัตราปกติกับมิเตอร์ TOU รวมค่า Ft และ VAT 7%",
    description:
      "ปรับจำนวนหน่วยไฟต่อเดือน สัดส่วนใช้ไฟช่วง Off-Peak และค่า Ft เองได้ พร้อมกราฟแท่งเปรียบเทียบและคำแนะนำว่าเปลี่ยนมิเตอร์ TOU คุ้มหรือไม่",
    category: "finance-life",
    iconName: "Zap",
    keywords: [
      "ค่าไฟ",
      "TOU",
      "มิเตอร์",
      "Off-Peak",
      "On-Peak",
      "Ft",
      "การไฟฟ้า",
      "ชาร์จรถไฟฟ้า",
      "EV",
    ],
    highlights: ["ปรับค่า Ft เองได้", "กราฟเทียบชัดเจน", "รวม VAT 7% ครบถ้วน"],
  },
  {
    id: "leave-planner",
    slug: "leave-planner",
    href: "/tools/leave-planner",
    name: "Smart Thai Leave Planner",
    shortName: "วางแผนลาหยุดยาว",
    tagline: "จัดตารางลาพักร้อนเชื่อมวันหยุดนักขัตฤกษ์ให้หยุดยาวคุ้มที่สุด",
    description:
      "เลือกโควต้าวันลาพักร้อนเพื่อคัดช่วงวันหยุดยาวที่คุ้มค่าที่สุด พร้อมสร้างและดาวน์โหลดไฟล์ปฏิทิน .ics ไปเพิ่มใน Google Calendar หรือ Apple Calendar ได้ทันที",
    category: "finance-life",
    iconName: "CalendarDays",
    keywords: [
      "วันหยุด",
      "ลาพักร้อน",
      "วันหยุดยาว",
      "ปฏิทิน",
      "ics",
      "Google Calendar",
      "Apple Calendar",
    ],
    highlights: ["คัดช่วงลาคุ้มสุด", "ส่งออกไฟล์ .ics จริง", "ใช้ได้ทั้ง Google/Apple"],
  },
  {
    id: "scam-check",
    slug: "scam-check",
    href: "/tools/scam-check",
    name: "ศูนย์รวมเช็กความน่าเชื่อถือก่อนโอนเงิน",
    shortName: "เช็กก่อนโอน",
    tagline: "ตรวจสูตรเลข 13 หลัก สแกนข้อความต้องสงสัย และลิงก์เช็ก DBD / อย.",
    description:
      "ตรวจ Checksum เลข 13 หลักแบบ Offline สแกนคำอันตรายใน SMS/แชต พร้อมปุ่มลิงก์ตรงไปยังระบบตรวจสอบนิติบุคคล DBD DataWarehouse และเลข อย.",
    category: "rights-consumer",
    iconName: "SearchCheck",
    clientOnlyBadge: true,
    keywords: [
      "มิจฉาชีพ",
      "เช็กก่อนโอน",
      "เลข 13 หลัก",
      "Checksum",
      "SMS",
      "DBD",
      "อย.",
      "1441",
    ],
    highlights: ["สแกนข้อความ Offline", "ตรวจสูตรเลข 13 หลัก", "ลิงก์ตรง DBD & อย."],
  },
];

export function getCategoryLabel(category: ToolCategory): string {
  return (
    TOOL_CATEGORIES.find((c) => c.id === category)?.label ?? "เครื่องมือทั่วไป"
  );
}
