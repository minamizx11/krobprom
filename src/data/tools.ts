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
    | "SearchCheck"
    | "UserSquare2"
    | "FileDown"
    | "QrCode"
    | "PenTool"
    | "Files"
    | "FileSignature"
    | "ImageDown"
    | "MapPinOff"
    | "ScanQrCode";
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
    description: "เครื่องมือเสริมประสิทธิภาพการทำงานและการเรียน (ขยายเพิ่มในเฟสถัดไป)",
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
  {
    id: "id-photo",
    slug: "id-photo",
    href: "/tools/id-photo",
    name: "จัดรูปติดบัตรลงกระดาษ 4×6 นิ้ว",
    shortName: "จัดรูปติดบัตร 4×6",
    tagline: "จัดเรียงรูปติดบัตร 1 / 1.5 / 2 นิ้ว และพาสปอร์ต 300 DPI พร้อมส่งอัดทันที",
    description:
      "รองรับขนาดมาตรฐานไทย 1 นิ้ว (12 รูป), 1.5 นิ้ว (8 รูป), 2 นิ้ว (6 รูป) และพาสปอร์ต ปรับซูม-เลื่อนตำแหน่งพร้อมเส้นประแนวสายตาและรอยตัด ส่งออก JPG 300 DPI ในเครื่อง 100%",
    category: "docs-gov",
    iconName: "UserSquare2",
    clientOnlyBadge: true,
    keywords: [
      "รูปติดบัตร",
      "1 นิ้ว",
      "1.5 นิ้ว",
      "2 นิ้ว",
      "พาสปอร์ต",
      "4x6",
      "อัดรูป",
      "300 DPI",
    ],
    highlights: ["กระดาษ 4×6 นิ้ว 300 DPI", "มีเส้นนำสายตา & รอยตัด", "ไม่อัปโหลดรูป 100%"],
  },
  {
    id: "pdf-prep",
    slug: "pdf-prep",
    href: "/tools/pdf-prep",
    name: "รวมรูปเป็น PDF & ย่อขนาดไฟล์ PDF",
    shortName: "รวมรูป & ย่อ PDF",
    tagline: "รวมภาพเอกสารเป็น PDF และบีบอัดไฟล์ PDF ให้เล็กผ่านเว็บราชการ",
    description:
      "รวมหลายภาพ (JPG/PNG/WebP) เป็น PDF จัดเรียงหน้าได้ หรือย่อขนาดไฟล์ PDF ที่ใหญ่เกินเกณฑ์เว็บยื่นเอกสาร ประมวลผลในเบราว์เซอร์ 100% ไม่ต้องพึ่งเซิร์ฟเวอร์",
    category: "docs-gov",
    iconName: "FileDown",
    clientOnlyBadge: true,
    keywords: [
      "PDF",
      "รวมรูปเป็น PDF",
      "ย่อขนาด PDF",
      "บีบอัด PDF",
      "ส่งเอกสารออนไลน์",
      "A4",
    ],
    highlights: ["รวมรูปได้สูงสุด 30 หน้า", "ย่อ PDF พร้อมเทียบขนาด", "ประมวลผล Offline 100%"],
  },
  {
    id: "promptpay-split",
    slug: "promptpay-split",
    href: "/tools/promptpay-split",
    name: "หารบิล & สร้าง QR พร้อมเพย์",
    shortName: "หารบิล & QR พร้อมเพย์",
    tagline: "หารค่าอาหารทั้งแบบเท่ากันและตามรายการ พร้อมสร้าง QR พร้อมเพย์ส่งเข้ากลุ่ม",
    description:
      "คำนวณ Service Charge และ VAT 7% อัตโนมัติ แยกยอดรายคน สร้าง QR พร้อมเพย์มาตรฐาน EMVCo (CRC16) คัดลอกสรุปส่ง LINE และดาวน์โหลดการ์ดสรุปพร้อม QR เป็นภาพ PNG",
    category: "finance-life",
    iconName: "QrCode",
    clientOnlyBadge: true,
    keywords: [
      "หารบิล",
      "หารค่าอาหาร",
      "พร้อมเพย์",
      "PromptPay",
      "QR Code",
      "Service Charge",
      "VAT",
    ],
    highlights: ["หารเท่ากัน / ตามรายการ", "สร้าง QR มาตรฐาน ธปท.", "ดาวน์โหลดการ์ดส่ง LINE"],
  },
  {
    id: "pdf-sign",
    slug: "pdf-sign",
    href: "/tools/pdf-sign",
    name: "เซ็นชื่อลง PDF",
    shortName: "เซ็นชื่อลง PDF",
    tagline: "วาดลายเซ็นหรืออัปโหลดลายเซ็น PNG ประทับลงหน้า PDF ในเครื่อง 100%",
    description:
      "อัปโหลดไฟล์ PDF พรีวิวหน้าที่ต้องการ วาดลายเซ็นด้วยเมาส์/นิ้วหรือใช้รูปลายเซ็น PNG ปรับตำแหน่งและขนาดแล้วประทับลง PDF ดาวน์โหลดทันที",
    category: "docs-gov",
    iconName: "PenTool",
    clientOnlyBadge: true,
    keywords: ["เซ็นชื่อ", "ลายเซ็น", "PDF", "เซ็นเอกสาร", "e-signature", "sign"],
    highlights: ["วาดลายเซ็นหรือใช้ PNG", "เลื่อนตำแหน่งทับหน้าจริง", "ไม่อัปโหลดไฟล์ 100%"],
  },
  {
    id: "pdf-merge-split",
    slug: "pdf-merge-split",
    href: "/tools/pdf-merge-split",
    name: "รวม & แยกหน้า PDF",
    shortName: "รวม & แยก PDF",
    tagline: "รวมหลายไฟล์ PDF เป็นฉบับเดียว หรือดึงเฉพาะช่วงหน้าที่ต้องการ",
    description:
      "รองรับรวมสูงสุด 20 ไฟล์จัดเรียงลำดับได้ และโหมดแยกหน้าตามช่วง เช่น 1-3, 5, 7-8 ประมวลผลด้วย pdf-lib ในเบราว์เซอร์ 100%",
    category: "media-files",
    iconName: "Files",
    clientOnlyBadge: true,
    keywords: ["รวม PDF", "แยกหน้า PDF", "merge pdf", "split pdf", "ตัดหน้า PDF"],
    highlights: ["รวมได้สูงสุด 20 ไฟล์", "เลือกช่วงหน้าได้อิสระ", "ประมวลผล Offline 100%"],
  },
  {
    id: "doc-templates",
    slug: "doc-templates",
    href: "/tools/doc-templates",
    name: "สร้างใบมอบอำนาจ / ใบลาสำเร็จรูป",
    shortName: "แบบฟอร์มเอกสารไทย",
    tagline: "กรอกฟอร์มแล้วพิมพ์ A4 หรือบันทึก PDF ทันที (มอบอำนาจ / ใบลา / ลาออก)",
    description:
      "3 เทมเพลตมาตรฐานภาษาไทยพร้อมวันที่ พ.ศ. อัตโนมัติ พรีวิวหน้ากระดาษ A4 สะอาดตา รองรับสั่งพิมพ์/บันทึกเป็น PDF และคัดลอกข้อความ",
    category: "docs-gov",
    iconName: "FileSignature",
    clientOnlyBadge: true,
    keywords: ["ใบมอบอำนาจ", "ใบลาป่วย", "ใบลากิจ", "หนังสือลาออก", "แบบฟอร์ม", "A4"],
    highlights: ["3 เทมเพลตภาษาไทย", "พิมพ์ A4 สะอาดตา", "คัดลอกข้อความได้ทันที"],
  },
  {
    id: "image-converter",
    slug: "image-converter",
    href: "/tools/image-converter",
    name: "แปลงไฟล์ & ย่อขนาดรูปหลายใบ",
    shortName: "แปลง & ย่อรูป",
    tagline: "แปลง JPG / WebP / PNG และย่อความกว้างพร้อมกันสูงสุด 20 รูปในเครื่อง",
    description:
      "เลือกฟอร์แมตปลายทาง ปรับคุณภาพ 50%–95% และจำกัดความกว้างสูงสุด พร้อมเทียบขนาดเดิม vs ใหม่เป็น % รายรูป",
    category: "media-files",
    iconName: "ImageDown",
    clientOnlyBadge: true,
    keywords: ["แปลงรูป", "ย่อรูป", "WebP", "JPG", "PNG", "ลดขนาดรูป", "resize"],
    highlights: ["ทำพร้อมกันสูงสุด 20 รูป", "แปลง JPG/WebP/PNG", "เทียบขนาดเดิม vs ใหม่"],
  },
  {
    id: "exif-stripper",
    slug: "exif-stripper",
    href: "/tools/exif-stripper",
    name: "ตรวจ & ลบพิกัด GPS (EXIF) ออกจากรูป",
    shortName: "ลบพิกัด GPS รูปภาพ",
    tagline: "ตรวจหา EXIF/พิกัด GPS ที่แฝงในภาพถ่ายและล้างออก 100% ก่อนแชร์",
    description:
      "สแกนหาข้อมูล APP1 EXIF และ GPS Tag ในไฟล์ภาพแบบ Offline แล้วสร้างภาพใหม่ผ่าน Canvas เพื่อล้าง Metadata ทั้งหมดอย่างปลอดภัย",
    category: "media-files",
    iconName: "MapPinOff",
    clientOnlyBadge: true,
    keywords: ["EXIF", "GPS", "ลบพิกัด", "Metadata", "ความเป็นส่วนตัว", "รูปถ่าย"],
    highlights: ["ตรวจ GPS Tag อัตโนมัติ", "ล้าง Metadata 100%", "Zero Upload ในเครื่อง"],
  },
  {
    id: "qr-studio",
    slug: "qr-studio",
    href: "/tools/qr-studio",
    name: "สร้าง QR Code อเนกประสงค์",
    shortName: "สร้าง QR Code",
    tagline: "สร้าง QR สำหรับลิงก์ Wi-Fi เบอร์โทร/SMS และข้อความ ส่งออก PNG / SVG",
    description:
      "ปรับสี QR สีพื้นหลัง และความละเอียด 300/512/1024 px พร้อมรองรับ Wi-Fi (WPA/WEP/None) และดาวน์โหลดได้ทั้งไฟล์ PNG และ SVG",
    category: "media-files",
    iconName: "ScanQrCode",
    clientOnlyBadge: true,
    keywords: ["QR Code", "Wi-Fi QR", "URL QR", "สร้างคิวอาร์โค้ด", "SVG", "PNG"],
    highlights: ["ครบ 4 โหมดรวม Wi-Fi", "ส่งออกทั้ง PNG & SVG", "ปรับสีและขนาดได้"],
  },
];

export function getCategoryLabel(category: ToolCategory): string {
  return (
    TOOL_CATEGORIES.find((c) => c.id === category)?.label ?? "เครื่องมือทั่วไป"
  );
}
