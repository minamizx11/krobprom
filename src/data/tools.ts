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
    | "ScanQrCode"
    | "Calculator"
    | "Wallet"
    | "Home"
    | "Car"
    | "PiggyBank"
    | "Banknote"
    | "FileSpreadsheet"
    | "Percent"
    | "Store"
    | "Languages"
    | "Ruler"
    | "KeyRound"
    | "Fuel"
    | "FileBadge"
    | "Wind"
    | "Map"
    | "Clock"
    | "Luggage"
    | "GraduationCap"
    | "CheckSquare"
    | "HeartPulse"
    | "ChefHat"
    | "Dices"
    | "Timer"
    | "Crop"
    | "EyeOff"
    | "GalleryVerticalEnd"
    | "FlipHorizontal2"
    | "Hash"
    | "Stamp"
    | "RotateCw"
    | "FileImage"
    | "Pipette"
    | "AppWindow"
    | "CreditCard"
    | "RefreshCw"
    | "Sunset"
    | "TrendingUp"
    | "LineChart"
    | "CalendarClock"
    | "Coins"
    | "Globe"
    | "PieChart"
    | "Scale"
    | "Shield"
    | "Landmark"
    | "ScrollText"
    | "ShoppingBasket"
    | "Coffee"
    | "Barcode"
    | "Mail"
    | "Briefcase"
    | "Tag"
    | "Sparkles"
    | "GitCompare"
    | "ListFilter"
    | "ArrowLeftRight"
    | "Award"
    | "Binary"
    | "Divide"
    | "Shapes"
    | "BookOpen"
    | "Layers"
    | "Heart"
    | "Wand2"
    | "Moon"
    | "CalendarHeart"
    | "Keyboard"
    | "Clover"
    | "Grid3x3"
    | "Frame"
    | "Disc3"
    | "Globe2"
    | "BookMarked"
    | "Users"
    | "BadgeCheck"
    | "Receipt"
    | "Droplets"
    | "CalendarCheck2"
    | "ArrowUpRight"
    | "BarChart3"
    | "FileText"
    | "ClipboardList";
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
    description: "เครื่องมือช่วยทำงาน วิจัย นักศึกษา แปลงข้อความ และวางแผนชีวิตประจำวัน",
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
  {
    id: "thai-tax",
    slug: "thai-tax",
    href: "/tools/thai-tax",
    name: "คำนวณภาษี ภ.ง.ด.90/91",
    shortName: "คำนวณภาษีไทย",
    tagline: "คำนวณภาษีเงินได้บุคคลธรรมดาตามขั้นบันไดไทย พร้อมเทียบยอดจ่ายเพิ่มหรือได้คืน",
    description:
      "หักค่าใช้จ่าย 40(1) อัตโนมัติ รองรับลดหย่อนส่วนตัว ประกันสังคม ประกันชีวิต/สุขภาพ กองทุน ดอกเบี้ยบ้าน บุตร/บิดามารดา พร้อมตารางขั้นบันได 0%–35%",
    category: "finance-life",
    iconName: "Calculator",
    clientOnlyBadge: true,
    keywords: ["ภาษี", "ภ.ง.ด.90", "ภ.ง.ด.91", "ลดหย่อนภาษี", "ขอคืนภาษี", "tax"],
    highlights: ["ตารางขั้นบันได 0%–35%", "เทียบจ่ายเพิ่ม vs ได้คืน", "คำนวณในเครื่อง 100%"],
  },
  {
    id: "salary-ot",
    slug: "salary-ot",
    href: "/tools/salary-ot",
    name: "คำนวณเงินเดือนสุทธิ & ค่า OT",
    shortName: "เงินเดือนสุทธิ & OT",
    tagline: "จำลองสลิปเงินเดือน หักประกันสังคม PVD ภาษี และคำนวณค่า OT 1.5×/2×/3×",
    description:
      "เลือกเพดานประกันสังคม 15,000 หรือ 17,500 บาท ปรับ % PVD และกรอกชั่วโมง OT ตามกฎหมายแรงงานไทย เพื่อดูเงินเข้าบัญชีสุทธิทันที",
    category: "finance-life",
    iconName: "Wallet",
    clientOnlyBadge: true,
    keywords: ["เงินเดือน", "OT", "ประกันสังคม", "PVD", "เงินสุทธิ", "สลิปเงินเดือน"],
    highlights: ["รองรับเพดาน สปส. 15k/17.5k", "สูตร OT 1.5×/2×/3×", "สรุปสลิปชัดเจน"],
  },
  {
    id: "home-loan",
    slug: "home-loan",
    href: "/tools/home-loan",
    name: "คำนวณผ่อนบ้าน & โปะบ้านลดดอก",
    shortName: "ผ่อนบ้าน & โปะลดดอก",
    tagline: "จำลองค่างวดบ้านลดต้นลดดอก 2 ช่วงอัตราดอกเบี้ย พร้อมคำนวณยอดโปะเพิ่ม",
    description:
      "กรอกวงเงินกู้ ดอกเบี้ย 3 ปีแรกและปีที่ 4+ แล้วลองเลื่อนสไลเดอร์โปะเพิ่มรายเดือน เพื่อดูว่าประหยัดดอกเบี้ยและผ่อนหมดเร็วขึ้นกี่ปี",
    category: "finance-life",
    iconName: "Home",
    clientOnlyBadge: true,
    keywords: ["ผ่อนบ้าน", "สินเชื่อบ้าน", "โปะบ้าน", "ลดต้นลดดอก", "ดอกเบี้ยบ้าน", "รีไฟแนนซ์"],
    highlights: ["ดอกเบี้ย 2 ช่วง (1–3 ปี / 4+)", "จำลองโปะเพิ่มรายเดือน", "โชว์ดอกเบี้ยที่ประหยัดได้"],
  },
  {
    id: "car-loan",
    slug: "car-loan",
    href: "/tools/car-loan",
    name: "คำนวณผ่อนรถ Flat vs Effective",
    shortName: "ผ่อนรถ Flat vs Effective",
    tagline: "คำนวณค่างวดรถยนต์รวม VAT 7% พร้อมแปลงดอกเบี้ย Flat เป็น Effective แท้จริง",
    description:
      "รู้ทันดอกเบี้ยเช่าซื้อรถ Flat Rate ว่าคิดเป็นอัตราดอกเบี้ยลดต้นลดดอก (Effective Rate / IRR) แท้จริงกี่เปอร์เซ็นต์ต่อปี พร้อมยอดจ่ายรวมตลอดสัญญา",
    category: "finance-life",
    iconName: "Car",
    clientOnlyBadge: true,
    keywords: ["ผ่อนรถ", "ค่างวดรถ", "Flat Rate", "Effective Rate", "เช่าซื้อ", "ไฟแนนซ์"],
    highlights: ["รวม VAT 7% ในค่างวด", "แปลง Flat → Effective (IRR)", "ดาวน์เป็นบาทหรือ % ได้"],
  },
  {
    id: "saving-goal",
    slug: "saving-goal",
    href: "/tools/saving-goal",
    name: "วางแผนออมเงิน & ดอกเบี้ยทบต้น",
    shortName: "วางแผนออมเงิน",
    tagline: "คำนวณยอดออมต่อเดือนให้ถึงเป้า หรือจำลองเงินก้อนอนาคตจากดอกเบี้ยทบต้น",
    description:
      "มีพรีเซ็ตเป้าหมายยอดฮิต (กองทุนฉุกเฉิน เที่ยวญี่ปุ่น เงินดาวน์บ้าน) พร้อมกราฟแท่งเปรียบเทียบเงินต้นที่ออมเองกับดอกเบี้ยทบต้น",
    category: "finance-life",
    iconName: "PiggyBank",
    clientOnlyBadge: true,
    keywords: ["ออมเงิน", "ดอกเบี้ยทบต้น", "กองทุนฉุกเฉิน", "เป้าหมายการเงิน", "compound"],
    highlights: ["2 โหมด: หาค่างวด / หาเงินก้อน", "พรีเซ็ตเป้าหมายยอดฮิต", "กราฟเทียบเงินต้น vs ดอกเบี้ย"],
  },
  {
    id: "baht-text",
    slug: "baht-text",
    href: "/tools/baht-text",
    name: "แปลงตัวเลขเป็นคำอ่านบาทถ้วน",
    shortName: "แปลงบาทถ้วน (BAHTTEXT)",
    tagline: "แปลงจำนวนเงินเป็นตัวอักษรภาษาไทยมาตรฐานราชบัณฑิตฯ สำหรับเช็คและใบเสร็จ",
    description:
      "รองรับทศนิยม 2 ตำแหน่ง (สตางค์) หลักพันล้าน และกฎเอ็ด/ยี่อย่างถูกต้องเหมือนสูตร BAHTTEXT ใน Excel พร้อมปุ่มคัดลอกทันที",
    category: "finance-life",
    iconName: "Banknote",
    clientOnlyBadge: true,
    keywords: ["บาทถ้วน", "BAHTTEXT", "เขียนเช็ค", "ใบเสร็จ", "แปลงตัวเลขเป็นตัวหนังสือ"],
    highlights: ["มาตรฐานราชบัณฑิตฯ", "รองรับสตางค์ & หลักล้าน+", "คัดลอกลงคลิปบอร์ดทันที"],
  },
  {
    id: "invoice-maker",
    slug: "invoice-maker",
    href: "/tools/invoice-maker",
    name: "สร้างใบเสนอราคา / ใบแจ้งหนี้ / ใบเสร็จ PDF",
    shortName: "ใบเสนอราคา / ใบเสร็จ",
    tagline: "ออกเอกสารการค้าไทยพร้อมคำอ่านบาทถ้วนและ QR พร้อมเพย์ พิมพ์ A4 ทันที",
    description:
      "รองรับใบเสนอราคา ใบแจ้งหนี้ และใบเสร็จรับเงิน คำนวณ VAT 7% + หัก ณ ที่จ่าย 3% แปลงบาทถ้วนอัตโนมัติ แนบ QR พร้อมเพย์ท้ายบิล และพิมพ์ A4/PDF ได้ทันที",
    category: "work-study",
    iconName: "FileSpreadsheet",
    clientOnlyBadge: true,
    keywords: ["ใบเสนอราคา", "ใบแจ้งหนี้", "ใบเสร็จ", "invoice", "quotation", "ฟรีแลนซ์"],
    highlights: ["ครบ 3 เอกสารการค้า", "แนบ QR พร้อมเพย์อัตโนมัติ", "พิมพ์ A4/PDF สะอาดตา"],
  },
  {
    id: "wht-calc",
    slug: "wht-calc",
    href: "/tools/wht-calc",
    name: "คำนวณหัก ณ ที่จ่าย 3% (WHT) ฟรีแลนซ์",
    shortName: "หัก ณ ที่จ่าย (WHT)",
    tagline: "คำนวณภาษีหัก ณ ที่จ่ายทั้งคิดเดินหน้าและคิดย้อนกลับ (Gross-up) รวม VAT 7%",
    description:
      "รองรับอัตราหัก ณ ที่จ่ายไทย 1% / 2% / 3% / 5% คิดจากฐานก่อน VAT ตามกฎหมาย พร้อมโหมดคำนวณย้อนกลับจากยอดเงินที่ต้องการรับสุทธิ",
    category: "finance-life",
    iconName: "Percent",
    clientOnlyBadge: true,
    keywords: ["หัก ณ ที่จ่าย", "WHT", "3%", "ฟรีแลนซ์", "Gross-up", "ภาษีหัก ณ ที่จ่าย"],
    highlights: ["คิดเดินหน้า & Gross-up", "พรีเซ็ต 1%/2%/3%/5%", "คัดลอกสรุปส่งลูกค้า"],
  },
  {
    id: "ecommerce-margin",
    slug: "ecommerce-margin",
    href: "/tools/ecommerce-margin",
    name: "คำนวณกำไรขายของออนไลน์",
    shortName: "กำไรขายออนไลน์",
    tagline: "คำนวณกำไรสุทธิ Margin ROI และราคาจุดคุ้มทุนบน Shopee / Lazada / TikTok",
    description:
      "รวมต้นทุนสินค้า ค่าแพ็ก ค่าส่ง ค่าแอด ค่าธรรมเนียมแพลตฟอร์ม และค่าคอม Affiliate เพื่อดูว่าขายราคานี้เหลือกำไรจริงกี่บาทและจุดคุ้มทุนอยู่ที่เท่าไร",
    category: "work-study",
    iconName: "Store",
    clientOnlyBadge: true,
    keywords: ["กำไร", "Shopee", "Lazada", "TikTok Shop", "Margin", "ROI", "จุดคุ้มทุน"],
    highlights: ["พรีเซ็ต 3 แพลตฟอร์มดัง", "หาจุดคุ้มทุน (Break-even)", "แถบสัดส่วนต้นทุนชัดเจน"],
  },
  {
    id: "thai-text-tools",
    slug: "thai-text-tools",
    href: "/tools/thai-text-tools",
    name: "นับคำไทย & แปลงเลขไทย–อารบิก",
    shortName: "นับคำไทย & แปลงเลข",
    tagline: "นับคำภาษาไทยแม่นยำด้วย Intl.Segmenter พร้อมแปลงเลขไทย–อารบิกในคลิกเดียว",
    description:
      "นับจำนวนคำไทย อักขระ บรรทัด และเวลาอ่าน พร้อมปุ่มแปลงเลขไทย/อารบิก ลบช่องว่างซ้ำ และสลับตัวพิมพ์ใหญ่-เล็กในเครื่อง 100%",
    category: "work-study",
    iconName: "Languages",
    clientOnlyBadge: true,
    keywords: ["นับคำไทย", "เลขไทย", "เลขอารบิก", "ลบช่องว่าง", "word count", "อักขระ"],
    highlights: ["ตัดคำไทยแม่นยำ", "แปลงเลขไทย ⇄ อารบิก", "ล้างช่องว่างเกินในคลิกเดียว"],
  },
  {
    id: "size-converter",
    slug: "size-converter",
    href: "/tools/size-converter",
    name: "เทียบไซซ์เสื้อผ้า & รองเท้า",
    shortName: "เทียบไซซ์เสื้อผ้า/รองเท้า",
    tagline: "ตารางเทียบไซซ์รองเท้า (CM / EU / US / UK) และเสื้อผ้า XS–3XL ชัดเจน",
    description:
      "เลือกความยาวเท้าเป็นเซนติเมตรหรือไซซ์รองเท้าชาย/หญิงเพื่อไฮไลต์แถวที่ตรงกันทันที พร้อมตารางเทียบเสื้อผ้าหน่วยนิ้วและเซนติเมตร",
    category: "rights-consumer",
    iconName: "Ruler",
    clientOnlyBadge: true,
    keywords: ["ไซซ์รองเท้า", "ไซซ์เสื้อ", "EU US UK", "CM", "ช้อปออนไลน์", "ขนาดเสื้อผ้า"],
    highlights: ["รองเท้าชาย/หญิง CM-EU-US-UK", "เสื้อผ้า XS–3XL นิ้ว & ซม.", "ไฮไลต์แถวที่เลือกทันที"],
  },
  {
    id: "password-studio",
    slug: "password-studio",
    href: "/tools/password-studio",
    name: "สร้างรหัสผ่านปลอดภัย",
    shortName: "สร้างรหัสผ่านปลอดภัย",
    tagline: "สุ่มรหัสผ่านด้วย Web Crypto API (ไม่มี Modulo Bias) พร้อมวัดค่า Entropy",
    description:
      "กำหนดความยาว 8–64 ตัว เลือกชุดอักขระ ตัดอักขระคล้ายกัน (O0Il1) พร้อมวัดค่า Entropy (bits) และระดับความปลอดภัยในเบราว์เซอร์ 100%",
    category: "work-study",
    iconName: "KeyRound",
    clientOnlyBadge: true,
    keywords: ["รหัสผ่าน", "password generator", "Entropy", "ความปลอดภัย", "สุ่มรหัส"],
    highlights: ["Web Crypto API แท้", "วัดค่า Entropy (bits)", "ไม่ส่งรหัสออกนอกเครื่อง"],
  },
  {
    id: "fuel-ev-calc",
    slug: "fuel-ev-calc",
    href: "/tools/fuel-ev-calc",
    name: "เทียบค่าน้ำมัน vs ชาร์จรถ EV",
    shortName: "ค่าน้ำมัน vs EV",
    tagline: "เปรียบเทียบค่าเดินทางรถน้ำมันกับรถไฟฟ้า EV และหารค่าน้ำมันตามจำนวนคน",
    description:
      "คำนวณค่าน้ำมันต่อทริปเทียบกับค่าชาร์จรถ EV (พรีเซ็ตไฟบ้าน TOU / ไฟบ้านปกติ / ตู้ DC) พร้อมแสดงบาท/กม. และส่วนต่างประหยัดต่อปี",
    category: "finance-life",
    iconName: "Fuel",
    clientOnlyBadge: true,
    keywords: ["ค่าน้ำมัน", "รถไฟฟ้า", "EV", "ชาร์จไฟ", "TOU", "หารค่าน้ำมัน"],
    highlights: ["พรีเซ็ตค่าไฟ TOU / DC", "เทียบต้นทุนบาท/กม.", "หารค่าเดินทางตามจำนวนคน"],
  },
  {
    id: "car-tax",
    slug: "car-tax",
    href: "/tools/car-tax",
    name: "คำนวณภาษีรถยนต์ประจำปี & พ.ร.บ.",
    shortName: "ภาษีรถยนต์ & พ.ร.บ.",
    tagline: "คำนวณภาษีรถเก๋ง (รย.1) ตามซีซี + ส่วนลดอายุรถ 10%–50% และแจ้งเตือนตรวจ ตรอ.",
    description:
      "รองรับรถยนต์นั่งไม่เกิน 7 คนและรถจักรยานยนต์ คำนวณภาษีขั้นบันไดกรมขนส่งฯ พร้อมส่วนลดอายุรถ ค่า พ.ร.บ. โดยประมาณ และป้ายเตือนตรวจสภาพ ตรอ.",
    category: "docs-gov",
    iconName: "FileBadge",
    clientOnlyBadge: true,
    keywords: ["ภาษีรถยนต์", "ต่อภาษีรถ", "พ.ร.บ.", "ตรอ.", "ซีซี", "กรมการขนส่งทางบก"],
    highlights: ["สูตรขั้นบันไดกรมขนส่งฯ", "หักส่วนลดอายุรถอัตโนมัติ", "เตือนตรวจสภาพ ตรอ."],
  },
  {
    id: "ac-btu",
    slug: "ac-btu",
    href: "/tools/ac-btu",
    name: "คำนวณขนาดแอร์ (BTU)",
    shortName: "คำนวณขนาดแอร์ BTU",
    tagline: "คำนวณขนาดแอร์ที่เหมาะกับพื้นที่ห้อง ความสูงฝ้า ทิศแดด และจำนวนคน",
    description:
      "กรอกกว้าง×ยาว×สูงของห้อง เลือกประเภทห้อง/ทิศรับแดด และจำนวนคนในห้อง ระบบจะแนะนำขนาด BTU มาตรฐานที่ประหยัดไฟที่สุด",
    category: "finance-life",
    iconName: "Wind",
    clientOnlyBadge: true,
    keywords: ["แอร์", "BTU", "ขนาดแอร์", "เครื่องปรับอากาศ", "ประหยัดไฟ"],
    highlights: ["ปรับตามความสูงฝ้า & แดด", "บวกจำนวนคนในห้อง", "แนะนำขนาด BTU มาตรฐาน"],
  },
  {
    id: "thai-land-unit",
    slug: "thai-land-unit",
    href: "/tools/thai-land-unit",
    name: "แปลงหน่วยที่ดินไทย (ไร่–งาน–ตร.วา)",
    shortName: "แปลงหน่วยที่ดินไทย",
    tagline: "แปลงไร่–งาน–ตร.วา ⇄ ตร.ม. เอเคอร์ เฮกตาร์ พร้อมคำนวณราคาที่ดินและค่าโอน 2%",
    description:
      "มาตรฐานที่ดินไทย 1 ไร่ = 4 งาน = 400 ตร.วา = 1,600 ตร.ม. แปลงได้ทั้งสองทิศทาง พร้อมประเมินมูลค่าที่ดินและค่าธรรมเนียมโอนเบื้องต้น",
    category: "finance-life",
    iconName: "Map",
    clientOnlyBadge: true,
    keywords: ["ไร่", "งาน", "ตารางวา", "ตารางเมตร", "ที่ดิน", "ค่าโอนที่ดิน"],
    highlights: ["แปลง 2 ทิศทางแม่นยำ", "เทียบเอเคอร์ & เฮกตาร์", "ประเมินราคา & ค่าโอน 2%"],
  },
  {
    id: "thai-date-calc",
    slug: "thai-date-calc",
    href: "/tools/thai-date-calc",
    name: "คำนวณอายุ พ.ศ. & นับวันทำงาน",
    shortName: "คำนวณอายุ & วันทำงาน",
    tagline: "คำนวณอายุเป๊ะเป็นปี–เดือน–วัน แปลง พ.ศ.↔ค.ศ. และนับวันทำการไม่รวมเสาร์-อาทิตย์",
    description:
      "หาอายุที่แท้จริงเป็นปี เดือน วัน และจำนวนวันทั้งหมด พร้อมแท็บนับจำนวนวันทำงานระหว่างสองวันที่โดยหักวันเสาร์-อาทิตย์อัตโนมัติ",
    category: "work-study",
    iconName: "Clock",
    clientOnlyBadge: true,
    keywords: ["คำนวณอายุ", "พ.ศ.", "ค.ศ.", "นับวันทำงาน", "working days", "ปฏิทิน"],
    highlights: ["อายุเป๊ะ ปี/เดือน/วัน", "แปลง พ.ศ. ⇄ ค.ศ.", "นับวันทำงานหัก ส.-อา."],
  },
  {
    id: "packing-checklist",
    slug: "packing-checklist",
    href: "/tools/packing-checklist",
    name: "เช็กลิสต์จัดกระเป๋า & กฎพาวเวอร์แบงก์",
    shortName: "จัดกระเป๋า & พาวเวอร์แบงก์",
    tagline: "เช็กลิสต์จัดกระเป๋า 4 สไตล์ทริป + คำนวณความจุพาวเวอร์แบงก์ (Wh) ขึ้นเครื่อง",
    description:
      "เช็กลิสต์จัดกระเป๋าบันทึกในเครื่องอัตโนมัติ คู่กับตัวคำนวณ mAh → Wh ตรวจเช็กกฎการบิน IATA (≤100 Wh / 100–160 Wh / ห้ามนำขึ้นเครื่อง)",
    category: "rights-consumer",
    iconName: "Luggage",
    clientOnlyBadge: true,
    keywords: ["จัดกระเป๋า", "พาวเวอร์แบงก์", "Wh", "mAh", "ขึ้นเครื่อง", "ท่องเที่ยว", "IATA"],
    highlights: ["เช็กลิสต์ 4 ประเภททริป", "คำนวณ mAh → Wh", "ตรวจกฎการบิน IATA"],
  },
  {
    id: "gpa-calc",
    slug: "gpa-calc",
    href: "/tools/gpa-calc",
    name: "คำนวณเกรด GPA / GPAX",
    shortName: "คำนวณเกรด GPA/GPAX",
    tagline: "คำนวณเกรดเฉลี่ยเทอม เกรดสะสม GPAX และจำลองเกรดที่ต้องทำในเทอมหน้า",
    description:
      "รองรับเกรดมาตรฐานไทย 8 ระดับ (A ถึง F) เพิ่ม/ลบรายวิชาได้ไม่จำกัด กรอก GPAX เดิมเพื่อคำนวณเกรดสะสมใหม่และวางแผนเกรดเป้าหมาย",
    category: "work-study",
    iconName: "GraduationCap",
    clientOnlyBadge: true,
    keywords: ["GPA", "GPAX", "เกรดเฉลี่ย", "เกรดสะสม", "มหาลัย", "การเรียน"],
    highlights: ["เกรดไทย 8 ระดับ A–F", "คำนวณ GPAX สะสม", "จำลองเกรดเป้าหมายเทอมหน้า"],
  },
  {
    id: "attendance-quota",
    slug: "attendance-quota",
    href: "/tools/attendance-quota",
    name: "คำนวณโควต้าขาดเรียน 80%",
    shortName: "โควต้าขาดเรียน 80%",
    tagline: "เช็กจำนวนครั้งที่ยังขาดเรียนได้ตามเกณฑ์เข้าเรียน 80% ป้องกันติด มส.",
    description:
      "กรอกจำนวนคาบเรียนตลอดเทอมและจำนวนครั้งที่ขาดไปแล้ว เพื่อดูเปอร์เซ็นต์การเข้าเรียน โควต้าคงเหลือ และป้ายเตือนเมื่อใกล้ติด มส.",
    category: "work-study",
    iconName: "CheckSquare",
    clientOnlyBadge: true,
    keywords: ["ขาดเรียน", "มส.", "เข้าเรียน 80%", "โควต้าขาดเรียน", "นักศึกษา"],
    highlights: ["เกณฑ์มาตรฐาน 80%", "Progress Bar ชัดเจน", "เตือนก่อนติด มส."],
  },
  {
    id: "health-calc",
    slug: "health-calc",
    href: "/tools/health-calc",
    name: "คำนวณ BMI, BMR, TDEE & น้ำดื่ม",
    shortName: "คำนวณ BMI & TDEE",
    tagline: "คำนวณดัชนีมวลกายเกณฑ์เอเชีย-แปซิฟิก พลังงานต่อวัน และปริมาณน้ำดื่มแนะนำ",
    description:
      "ใช้เกณฑ์ BMI เอเชีย-แปซิฟิก (WHO Asia-Pacific) สูตร BMR Mifflin-St Jeor คำนวณ TDEE ตามระดับกิจกรรม และปริมาณน้ำดื่มต่อวัน",
    category: "rights-consumer",
    iconName: "HeartPulse",
    clientOnlyBadge: true,
    keywords: ["BMI", "BMR", "TDEE", "แคลอรี", "ลดน้ำหนัก", "น้ำดื่ม", "สุขภาพ"],
    highlights: ["เกณฑ์ BMI เอเชีย-แปซิฟิก", "สูตร BMR Mifflin-St Jeor", "แนะนำน้ำดื่มต่อวัน"],
  },
  {
    id: "cooking-unit",
    slug: "cooking-unit",
    href: "/tools/cooking-unit",
    name: "แปลงหน่วยตวงทำอาหาร & อบขนม",
    shortName: "แปลงหน่วยทำอาหาร",
    tagline: "แปลงถ้วย ช้อนโต๊ะ ช้อนชา กรัม ออนซ์ อุณหภูมิเตาอบ °C⇄°F และคูณสูตรอาหาร",
    description:
      "แปลงปริมาตร (ml/tsp/tbsp/cup/l) น้ำหนัก (g/kg/oz/lb) อุณหภูมิเตาอบ °C ⇄ °F พร้อมตัวปรับคูณสูตรอาหารตามจำนวนเสิร์ฟ",
    category: "rights-consumer",
    iconName: "ChefHat",
    clientOnlyBadge: true,
    keywords: ["ตวงอาหาร", "อบขนม", "ช้อนโต๊ะ", "ถ้วยตวง", "องศาเตาอบ", "ปรับสูตร"],
    highlights: ["ปริมาตร / น้ำหนัก / เตาอบ", "°C ⇄ °F แม่นยำ", "ตัวปรับคูณสูตรอาหาร"],
  },
  {
    id: "random-picker",
    slug: "random-picker",
    href: "/tools/random-picker",
    name: "สุ่มจับฉลาก & แบ่งกลุ่ม",
    shortName: "สุ่มจับฉลาก / แบ่งทีม",
    tagline: "สุ่มผู้โชคดีไม่ซ้ำ สุ่มเมนูข้าวเที่ยง และแบ่งกลุ่มแบบสมดุลด้วย Web Crypto",
    description:
      "วางรายชื่อบรรทัดละ 1 ชื่อ เลือกสุ่มผู้โชคดี N คนไม่ซ้ำหรือแบ่งเป็น N ทีมอย่างยุติธรรมด้วย Web Crypto API พร้อมพรีเซ็ตเมนูข้าวเที่ยง",
    category: "work-study",
    iconName: "Dices",
    clientOnlyBadge: true,
    keywords: ["สุ่มชื่อ", "จับฉลาก", "แบ่งกลุ่ม", "แบ่งทีม", "สุ่มเมนูข้าวเที่ยง", "random"],
    highlights: ["สุ่มด้วย Web Crypto แท้", "พรีเซ็ตเมนูข้าวเที่ยง", "แบ่งทีมสมดุล + คัดลอกผล"],
  },
  {
    id: "pomodoro",
    slug: "pomodoro",
    href: "/tools/pomodoro",
    name: "จับเวลา Pomodoro & โฟกัส",
    shortName: "จับเวลา Pomodoro",
    tagline: "นาฬิกาจับเวลาโฟกัส 25/5/15 นาที พร้อมเสียงแจ้งเตือน Offline และรายการ Task",
    description:
      "ปรับนาทีโฟกัสและเวลาพักได้อิสระ มีเสียงแจ้งเตือนผ่าน Web Audio API (ทำงาน Offline 100%) พร้อมจดรายการ Task ประจำวันในเครื่อง",
    category: "work-study",
    iconName: "Timer",
    clientOnlyBadge: true,
    keywords: ["Pomodoro", "จับเวลา", "โฟกัส", "อ่านหนังสือ", "ทำงาน", "Task"],
    highlights: ["ปรับเวลาโฟกัส/พักได้", "เสียง Web Audio Offline", "รายการ Task ในเครื่อง"],
  },
  {
    id: "image-cropper",
    slug: "image-cropper",
    href: "/tools/image-cropper",
    name: "ครอบรูปตามสัดส่วนโซเชียล",
    shortName: "ครอบรูปโซเชียล",
    tagline: "ครอปรูป 1:1, 4:5, 16:9, 9:16, 3:2 หรืออิสระ ปรับซูม/เลื่อนตำแหน่งในเครื่อง",
    description:
      "เลือกสัดส่วนภาพสำหรับ IG, Facebook, YouTube, TikTok หรือปรับอิสระ ซูมและเลื่อนตำแหน่งบน Canvas แล้วส่งออก PNG / JPG / WebP ทันที",
    category: "media-files",
    iconName: "Crop",
    clientOnlyBadge: true,
    keywords: ["ครอปรูป", "ครอบรูป", "crop", "1:1", "4:5", "16:9", "9:16", "โซเชียล"],
    highlights: ["พรีเซ็ต 1:1 / 4:5 / 16:9 / 9:16", "ซูม & เลื่อนตำแหน่งได้", "ส่งออก PNG/JPG/WebP"],
  },
  {
    id: "image-blur",
    slug: "image-blur",
    href: "/tools/image-blur",
    name: "เบลอ / เซ็นเซอร์จุดสำคัญบนรูป",
    shortName: "เบลอ / เซ็นเซอร์รูป",
    tagline: "ลากกรอบทำโมเสก (Pixelate) หรือเบลอปิดหน้า ทะเบียนรถ และเลขบัตรก่อนแชร์",
    description:
      "ลากเมาส์หรือนิ้วเพื่อเซ็นเซอร์จุดสำคัญบนภาพ รองรับทั้งแบบโมเสกและเบลอ มีปุ่ม Undo / ล้างทั้งหมด และดาวน์โหลดในเบราว์เซอร์ 100%",
    category: "media-files",
    iconName: "EyeOff",
    clientOnlyBadge: true,
    keywords: ["เบลอรูป", "เซ็นเซอร์", "โมเสก", "pixelate", "ปิดหน้า", "ทะเบียนรถ", "ปิดเลขบัตร"],
    highlights: ["ลากกรอบด้วยเมาส์/นิ้ว", "เลือกโมเสกหรือเบลอได้", "Undo & ล้างทั้งหมดได้"],
  },
  {
    id: "image-stitch",
    slug: "image-stitch",
    href: "/tools/image-stitch",
    name: "ต่อรูปแนวตั้ง – แนวนอน",
    shortName: "ต่อรูปแนวตั้ง/แนวนอน",
    tagline: "รวมสลิป แชต หรือหลายภาพเป็นรูปยาวใบเดียว ปรับระยะห่างและสีพื้นหลังได้",
    description:
      "เลือกหลายรูปจัดเรียงลำดับขึ้น-ลง ต่อแนวตั้งหรือแนวนอนอัตโนมัติ ปรับระยะห่าง (gap) และสีพื้นหลัง ส่งออก PNG/JPG ในเครื่อง 100%",
    category: "media-files",
    iconName: "GalleryVerticalEnd",
    clientOnlyBadge: true,
    keywords: ["ต่อรูป", "รวมรูป", "รวมสลิป", "ต่อแชต", "stitch", "แนวตั้ง", "แนวนอน"],
    highlights: ["ต่อแนวตั้ง / แนวนอน", "ปรับระยะห่าง & พื้นหลัง", "เหมาะรวมสลิปและแชต"],
  },
  {
    id: "image-transform",
    slug: "image-transform",
    href: "/tools/image-transform",
    name: "หมุน พลิก & ย่อขนาดรูป",
    shortName: "หมุน พลิก & ย่อรูป",
    tagline: "หมุนซ้าย/ขวา 90° พลิกภาพ และย่อขนาดพิกเซลพร้อมเทียบขนาดไฟล์ก่อน-หลัง",
    description:
      "หมุนภาพ 90 องศา พลิกแนวนอน/แนวตั้ง และกำหนดความกว้าง-สูงแบบล็อกสัดส่วน พร้อมแสดงขนาดไฟล์ก่อนและหลังแบบเรียลไทม์",
    category: "media-files",
    iconName: "FlipHorizontal2",
    clientOnlyBadge: true,
    keywords: ["หมุนรูป", "พลิกรูป", "ย่อขนาดรูป", "rotate", "flip", "resize"],
    highlights: ["หมุน 90° & พลิกซ้าย-ขวา/บน-ล่าง", "ล็อกสัดส่วนอัตโนมัติ", "เทียบขนาดไฟล์ก่อน-หลัง"],
  },
  {
    id: "pdf-page-numbers",
    slug: "pdf-page-numbers",
    href: "/tools/pdf-page-numbers",
    name: "ใส่เลขหน้า PDF อัตโนมัติ",
    shortName: "ใส่เลขหน้า PDF",
    tagline: "วางเลขหน้า 6 ตำแหน่ง รองรับภาษาไทย 'หน้า 1' ข้ามหน้าปก และตั้งเลขเริ่มต้น",
    description:
      "ใส่เลขหน้าเอกสาร PDF ด้วย pdf-lib เลือกตำแหน่งบน/ล่าง ซ้าย/กลาง/ขวา รองรับข้อความไทย 'หน้า 1' แบบไม่เพี้ยน และข้ามหน้าปกได้",
    category: "media-files",
    iconName: "Hash",
    clientOnlyBadge: true,
    keywords: ["ใส่เลขหน้า PDF", "เลขหน้า", "page number", "รายงาน", "เอกสาร PDF"],
    highlights: ["รองรับภาษาไทย 'หน้า 1'", "วางได้ 6 ตำแหน่ง", "ข้ามหน้าปกได้"],
  },
  {
    id: "pdf-watermark",
    slug: "pdf-watermark",
    href: "/tools/pdf-watermark",
    name: "คาดลายน้ำ PDF ทั้งไฟล์",
    shortName: "ลายน้ำ PDF ทั้งไฟล์",
    tagline: "คาดข้อความลายน้ำภาษาไทย/อังกฤษทุกหน้า ปรับขนาด สี ความเข้ม และมุมเอียง",
    description:
      "วาดข้อความลายน้ำความละเอียดสูงรองรับภาษาไทย 100% แล้วประทับลงทุกหน้าของไฟล์ PDF ด้วย pdf-lib โดยไม่อัปโหลดไฟล์",
    category: "media-files",
    iconName: "Stamp",
    clientOnlyBadge: true,
    keywords: ["ลายน้ำ PDF", "คาดลายน้ำ", "pdf watermark", "สำเนาถูกต้อง", "เอกสารลับ"],
    highlights: ["รองรับฟอนต์ไทย 100%", "ปรับสี ความเข้ม มุมเอียง", "ประทับทุกหน้าอัตโนมัติ"],
  },
  {
    id: "pdf-rotate",
    slug: "pdf-rotate",
    href: "/tools/pdf-rotate",
    name: "หมุน ลบ & จัดเรียงหน้า PDF",
    shortName: "หมุน & เรียงหน้า PDF",
    tagline: "ดูพรีวิว Thumbnail ทุกหน้า กดหมุน 90° ลบหน้า หรือสลับลำดับหน้า PDF",
    description:
      "เรนเดอร์ Thumbnail ทุกหน้าด้วย pdfjs-dist กดหมุนเฉพาะหน้าที่เอียง ลบหน้าที่ไม่ต้องการ หรือเลื่อนสลับลำดับแล้วบันทึก PDF ใหม่ทันที",
    category: "media-files",
    iconName: "RotateCw",
    clientOnlyBadge: true,
    keywords: ["หมุนหน้า PDF", "ลบหน้า PDF", "เรียงหน้า PDF", "rotate pdf", "reorder pdf"],
    highlights: ["พรีวิว Thumbnail ทุกหน้า", "หมุนทีละหน้า 90°", "ลบ & สลับลำดับหน้าได้"],
  },
  {
    id: "pdf-to-images",
    slug: "pdf-to-images",
    href: "/tools/pdf-to-images",
    name: "แปลง PDF เป็นรูปภาพ",
    shortName: "PDF เป็นรูปภาพ",
    tagline: "แปลงทุกหน้าหรือเฉพาะช่วงหน้าที่เลือกเป็นไฟล์ PNG / JPG ความคมชัดสูง",
    description:
      "เลือกแปลงทุกหน้าหรือระบุช่วงหน้า (เช่น 1-3, 5) ปรับความคมชัด 1x / 1.5x / 2x แล้วดาวน์โหลดเป็นไฟล์ PNG หรือ JPG ในเครื่อง 100%",
    category: "media-files",
    iconName: "FileImage",
    clientOnlyBadge: true,
    keywords: ["PDF เป็นรูป", "pdf to image", "pdf to jpg", "pdf to png", "แปลง PDF"],
    highlights: ["เลือกช่วงหน้าได้อิสระ", "คมชัดสูงสุด 2x", "ส่งออก PNG หรือ JPG"],
  },
  {
    id: "color-picker",
    slug: "color-picker",
    href: "/tools/color-picker",
    name: "ดูดสีจากรูป & แปลงโค้ดสี",
    shortName: "ดูดสี & แปลงโค้ดสี",
    tagline: "คลิกจิ้มดูดสีจากภาพ แสดง HEX / RGB / HSL พร้อมสกัดชุดสีเด่น 5 สี",
    description:
      "อัปโหลดรูปแล้วคลิกดูดสีตรงจุดที่ต้องการ คัดลอกโค้ด HEX / RGB / HSL ในคลิกเดียว สกัด Dominant Palette 5 สี และแปลงโค้ดสีแบบกรอกเองได้",
    category: "media-files",
    iconName: "Pipette",
    clientOnlyBadge: true,
    keywords: ["ดูดสี", "color picker", "HEX", "RGB", "HSL", "ชุดสี", "palette"],
    highlights: ["จิ้มดูดสีจากรูปตรงจุด", "สกัด Dominant Palette 5 สี", "แปลง HEX ⇄ RGB ⇄ HSL"],
  },
  {
    id: "favicon-maker",
    slug: "favicon-maker",
    href: "/tools/favicon-maker",
    name: "สร้างชุด Favicon & App Icon",
    shortName: "สร้าง Favicon & Icon",
    tagline: "อัปโหลดรูปเดียวสร้างไอคอน PNG ครบ 5 ขนาด (16–512 px) พร้อมโค้ด HTML",
    description:
      "ปรับมุมโค้ง (สี่เหลี่ยม / มุมมน / วงกลม) และสีพื้นหลัง สร้างไอคอน 16×16, 32×32, 180×180, 192×192 และ 512×512 px พร้อมโค้ด <link> ให้ก๊อปปี้",
    category: "media-files",
    iconName: "AppWindow",
    clientOnlyBadge: true,
    keywords: ["Favicon", "App Icon", "PWA icon", "192x192", "512x512", "apple-touch-icon"],
    highlights: ["ครบ 5 ขนาดมาตรฐานเว็บ", "ปรับมุมมน/วงกลมได้", "มีโค้ด <link> HTML พร้อมใช้"],
  },
  {
    id: "credit-card-payoff",
    slug: "credit-card-payoff",
    href: "/tools/credit-card-payoff",
    name: "วางแผนปิดหนี้บัตรเครดิต",
    shortName: "ปิดหนี้บัตรเครดิต",
    tagline: "เทียบแผนจ่ายขั้นต่ำ vs จ่ายเพิ่มต่อเดือน ดูจำนวนเดือนและดอกเบี้ยที่ประหยัดได้",
    description:
      "คำนวณระยะเวลาปิดหนี้บัตรเครดิต (ดอกเบี้ยมาตรฐานไทย 16%/ปี) เทียบกับการจ่ายขั้นต่ำ 8% พร้อมแจ้งเตือนทันทีหากยอดจ่ายต่ำกว่าดอกเบี้ยรายเดือน",
    category: "finance-life",
    iconName: "CreditCard",
    clientOnlyBadge: true,
    keywords: ["บัตรเครดิต", "ปิดหนี้", "ดอกเบี้ย 16%", "จ่ายขั้นต่ำ", "วางแผนหนี้"],
    highlights: ["เทียบจ่ายขั้นต่ำ vs จ่ายเพิ่ม", "เตือนหากจ่ายต่ำกว่าดอกเบี้ย", "ดูยอดดอกเบี้ยที่ประหยัดได้"],
  },
  {
    id: "refinance-calc",
    slug: "refinance-calc",
    href: "/tools/refinance-calc",
    name: "คำนวณความคุ้มค่ารีไฟแนนซ์บ้าน",
    shortName: "รีไฟแนนซ์บ้าน",
    tagline: "เทียบดอกเบี้ยเดิม vs ใหม่ หักค่าจดจำนอง 1% และค่าประเมิน ดูจุดคุ้มทุนกี่เดือน",
    description:
      "คำนวณค่างวดบ้านใหม่ ดอกเบี้ยที่ประหยัดได้ในช่วง 3 ปีแรกและตลอดสัญญา หักค่าใช้จ่ายวันโอน (จดจำนอง ค่าประเมิน อากร) พร้อมหาเดือนที่คุ้มทุน",
    category: "finance-life",
    iconName: "RefreshCw",
    clientOnlyBadge: true,
    keywords: ["รีไฟแนนซ์", "refinance", "สินเชื่อบ้าน", "จดจำนอง 1%", "จุดคุ้มทุน", "ลดดอกเบี้ย"],
    highlights: ["เทียบประหยัดดอกเบี้ย 3 ปีแรก", "หักค่าจดจำนอง & ประเมิน", "คำนวณจุดคุ้มทุนเป็นเดือน"],
  },
  {
    id: "retirement-calc",
    slug: "retirement-calc",
    href: "/tools/retirement-calc",
    name: "วางแผนเงินเกษียณ (ปรับเงินเฟ้อ)",
    shortName: "วางแผนเงินเกษียณ",
    tagline: "คำนวณค่าใช้จ่ายวันเกษียณหลังปรับเงินเฟ้อ เงินก้อนเป้าหมาย และยอดออมต่อเดือน",
    description:
      "ประเมินค่าครองชีพในอนาคตด้วยอัตราเงินเฟ้อ คำนวณเงินก้อนที่ต้องมี ณ วันเกษียณ หักเงินออมที่มีอยู่แล้ว และหายอดออมเพิ่มต่อเดือน",
    category: "finance-life",
    iconName: "Sunset",
    clientOnlyBadge: true,
    keywords: ["เกษียณ", "เงินเฟ้อ", "วางแผนเกษียณ", "เงินก้อน", "ออมเงิน"],
    highlights: ["ปรับค่าใช้จ่ายตามเงินเฟ้อ", "คำนวณเงินก้อนวันเกษียณ", "หายอดออมเพิ่มรายเดือน"],
  },
  {
    id: "dividend-calc",
    slug: "dividend-calc",
    href: "/tools/dividend-calc",
    name: "คำนวณเงินปันผลหุ้น & เครดิตภาษี",
    shortName: "ปันผลหุ้น & เครดิตภาษี",
    tagline: "คำนวณปันผลรับสุทธิหลังหักภาษี 10%, Dividend Yield % และเครดิตภาษีเงินปันผล",
    description:
      "กรอกจำนวนหุ้น ต้นทุนเฉลี่ย และปันผลต่อหุ้น เพื่อดูเงินปันผลก่อน/หลังหัก ณ ที่จ่าย 10% อัตราปันผล (%) และประมาณการเครดิตภาษีตามอัตราภาษีนิติบุคคล",
    category: "finance-life",
    iconName: "TrendingUp",
    clientOnlyBadge: true,
    keywords: ["เงินปันผล", "หุ้น", "Dividend Yield", "เครดิตภาษี", "หัก ณ ที่จ่าย 10%"],
    highlights: ["คำนวณปันผลสุทธิหลังหัก 10%", "แสดง Gross & Net Yield %", "ประมาณการเครดิตภาษี 20%"],
  },
  {
    id: "dca-calc",
    slug: "dca-calc",
    href: "/tools/dca-calc",
    name: "จำลองพอร์ตลงทุน DCA รายเดือน",
    shortName: "จำลองลงทุน DCA",
    tagline: "จำลองการลงทุนถัวเฉลี่ยรายเดือนทบต้น ดูสัดส่วนเงินต้น vs กำไร และตารางรายปี",
    description:
      "กรอกยอดลงทุนรายเดือน เงินตั้งต้น ผลตอบแทนคาดหวังต่อปี และระยะเวลา เพื่อดูมูลค่าพอร์ตสุดท้าย สัดส่วนกำไรทบต้น และตารางเติบโตแยกทีละปี",
    category: "finance-life",
    iconName: "LineChart",
    clientOnlyBadge: true,
    keywords: ["DCA", "ลงทุนรายเดือน", "ดอกเบี้ยทบต้น", "กองทุนรวม", "หุ้น", "พอร์ตลงทุน"],
    highlights: ["คำนวณทบต้นรายเดือน", "แยกสัดส่วนเงินต้น vs กำไร", "ตารางมูลค่าพอร์ตรายปี"],
  },
  {
    id: "installment-calc",
    slug: "installment-calc",
    href: "/tools/installment-calc",
    name: "เทียบผ่อน 0% vs ผ่อนมีดอกเบี้ย",
    shortName: "เทียบผ่อน 0% vs ดอกเบี้ย",
    tagline: "เลือกงวด 3–24 เดือน กรอกดอกเบี้ยรายเดือน (Flat Rate) ดูส่วนต่างดอกเบี้ยทันที",
    description:
      "เปรียบเทียบค่างวดและยอดจ่ายรวมระหว่างผ่อน 0% กับผ่อนมีดอกเบี้ยรายเดือน (เช่น 0.74%/เดือน) พร้อมแสดงดอกเบี้ยรวมที่ต้องจ่ายเพิ่ม",
    category: "finance-life",
    iconName: "CalendarClock",
    clientOnlyBadge: true,
    keywords: ["ผ่อน 0%", "ผ่อนสินค้า", "ดอกเบี้ยรายเดือน", "Flat Rate", "ค่างวด"],
    highlights: ["เลือกงวด 3/6/10/12/24 เดือน", "เทียบค่างวด 0% vs มีดอกเบี้ย", "แสดงส่วนต่างดอกเบี้ยรวม"],
  },
  {
    id: "gold-calc",
    slug: "gold-calc",
    href: "/tools/gold-calc",
    name: "คำนวณราคาทองคำไทย & ค่ากำเหน็จ",
    shortName: "คำนวณราคาทองคำ",
    tagline: "แปลงหน่วยบาท/สลึง/กรัม (15.244 / 15.16 กรัม) รวมค่ากำเหน็จ และจุดคุ้มทุนขายคืน",
    description:
      "คำนวณราคาซื้อทองคำแท่งและทองรูปพรรณตามมาตรฐานน้ำหนักไทย รวมค่ากำเหน็จ และคำนวณราคาทองที่ต้องขึ้นถึงจะคุ้มทุนเมื่อขายคืน",
    category: "finance-life",
    iconName: "Coins",
    clientOnlyBadge: true,
    keywords: ["ทองคำ", "ราคาทอง", "ค่ากำเหน็จ", "ทองรูปพรรณ", "ทองแท่ง", "สลึง", "กรัม"],
    highlights: ["มาตรฐานน้ำหนักทองไทยเป๊ะ", "รวมค่ากำเหน็จอัตโนมัติ", "คำนวณราคาจุดคุ้มทุนขายคืน"],
  },
  {
    id: "fx-fee-calc",
    slug: "fx-fee-calc",
    href: "/tools/fx-fee-calc",
    name: "เทียบเรตรูดบัตรต่างประเทศ (FX Fee)",
    shortName: "เทียบเรตรูดบัตร ตปท.",
    tagline: "เทียบบัตรเครดิตทั่วไป (+2.5% FX Markup) กับ Travel Card (0%) สำหรับสกุลเงินยอดฮิต",
    description:
      "เลือกสกุลเงินยอดนิยม (JPY, USD, EUR, SGD, KRW, GBP) กรอกยอดใช้จ่ายและเรตกลาง เพื่อดูค่าความเสี่ยงอัตราแลกเปลี่ยนที่ประหยัดได้",
    category: "finance-life",
    iconName: "Globe",
    clientOnlyBadge: true,
    keywords: ["FX Fee", "รูดบัตรต่างประเทศ", "Travel Card", "ค่าความเสี่ยง 2.5%", "JPY", "USD"],
    highlights: ["สกุลเงินยอดฮิต 6 สกุล", "เทียบ FX Markup 2.5% vs 0%", "แสดงยอดประหยัดเป็นบาท"],
  },
  {
    id: "condo-fee-calc",
    slug: "condo-fee-calc",
    href: "/tools/condo-fee-calc",
    name: "คำนวณค่าส่วนกลางคอนโด & Sinking Fund",
    shortName: "ค่าส่วนกลางคอนโด",
    tagline: "คำนวณค่าส่วนกลางรายเดือน/รายปี และกองทุนสำรอง (Sinking Fund) วันโอนกรรมสิทธิ์",
    description:
      "กรอกพื้นที่ห้อง (ตร.ม.) อัตราค่าส่วนกลางต่อ ตร.ม. จำนวนเดือนที่เก็บล่วงหน้า และค่า Sinking Fund เพื่อเตรียมงบวันโอนและรายจ่ายประจำปี",
    category: "finance-life",
    iconName: "Building2",
    clientOnlyBadge: true,
    keywords: ["ค่าส่วนกลาง", "คอนโด", "Sinking Fund", "กองทุนสำรอง", "วันโอนคอนโด"],
    highlights: ["คำนวณรายเดือน & รายปี", "รวมค่า Sinking Fund ครั้งแรก", "สรุปยอดจ่ายวันโอนครบ"],
  },
  {
    id: "budget-50-30-20",
    slug: "budget-50-30-20",
    href: "/tools/budget-50-30-20",
    name: "จัดงบเงินเดือน 50/30/20",
    shortName: "จัดงบเงินเดือน 50/30/20",
    tagline: "แบ่งรายได้สุทธิเป็นก้อนจำเป็น ความสุข และออม/ลงทุน ปรับสัดส่วนเองได้ทันที",
    description:
      "วางแผนแบ่งเงินเดือนสุทธิตามสูตร 50/30/20 หรือปรับสัดส่วนเองตามไลฟ์สไตล์ พร้อมระบบตรวจผลรวม 100% และแถบสัดส่วนชัดเจน",
    category: "finance-life",
    iconName: "PieChart",
    clientOnlyBadge: true,
    keywords: ["50/30/20", "จัดงบเงินเดือน", "บริหารเงิน", "ออมเงิน", "วางแผนการเงิน"],
    highlights: ["พรีเซ็ต 50/30/20 & สูตรออมหนัก", "ปรับสัดส่วนเอง + ตรวจครบ 100%", "แถบสัดส่วนอ่านง่าย"],
  },
  {
    id: "severance-calc",
    slug: "severance-calc",
    href: "/tools/severance-calc",
    name: "คำนวณค่าชดเชยเลิกจ้าง (พ.ร.บ.แรงงาน)",
    shortName: "ค่าชดเชยเลิกจ้าง",
    tagline: "คำนวณค่าชดเชยเลิกจ้าง 6 ขั้น (30–400 วัน) ตาม ม.118 พร้อมค่าบอกกล่าวล่วงหน้า",
    description:
      "กรอกเงินเดือนและอายุงาน (ปี/เดือน/วัน) เพื่อดูสิทธิค่าชดเชยตาม พ.ร.บ.คุ้มครองแรงงาน ม.118 ทั้ง 6 ระดับ พร้อมคำนวณค่าสินจ้างแทนการบอกกล่าวล่วงหน้า (ค่าตกใจ)",
    category: "rights-consumer",
    iconName: "Scale",
    clientOnlyBadge: true,
    keywords: ["ค่าชดเชย", "เลิกจ้าง", "พ.ร.บ.แรงงาน", "ม.118", "ค่าตกใจ", "บอกกล่าวล่วงหน้า"],
    highlights: ["ครบ 6 ขั้น (30–400 วัน)", "รวมค่าบอกกล่าวล่วงหน้า", "คำนวณจากฐานวันละเงินเดือน÷30"],
  },
  {
    id: "sso-pension",
    slug: "sso-pension",
    href: "/tools/sso-pension",
    name: "คำนวณบำเหน็จ/บำนาญชราภาพ ประกันสังคม",
    shortName: "บำนาญประกันสังคม",
    tagline: "คำนวณเงินชราภาพ ม.33 (ส่ง <180 เดือนรับบำเหน็จ / ≥180 เดือนรับบำนาญรายเดือน)",
    description:
      "กรอกจำนวนเดือนที่ส่งสมทบและเงินเดือนเฉลี่ย 60 เดือนสุดท้าย (เพดาน 15,000 บาท) คำนวณบำเหน็จก้อนเดียวหรือบำนาญรายเดือน 20% + เพิ่มปีละ 1.5%",
    category: "rights-consumer",
    iconName: "Shield",
    clientOnlyBadge: true,
    keywords: ["ประกันสังคม", "บำนาญชราภาพ", "บำเหน็จชราภาพ", "ม.33", "180 เดือน", "อายุ 55"],
    highlights: ["แยกบำเหน็จ vs บำนาญอัตโนมัติ", "สูตร 20% + 1.5% ต่อปีที่เกิน", "เพดานฐานเงินเดือน 15,000 บาท"],
  },
  {
    id: "land-tax-calc",
    slug: "land-tax-calc",
    href: "/tools/land-tax-calc",
    name: "ประมาณการภาษีที่ดินและสิ่งปลูกสร้าง",
    shortName: "ภาษีที่ดินและสิ่งปลูกสร้าง",
    tagline: "คำนวณภาษีที่ดินรายปีแบบขั้นบันได (เกษตร / บ้านหลังแรก / หลังที่ 2 / พาณิชย์ / รกร้าง)",
    description:
      "เลือกประเภทการใช้ประโยชน์และกรอกราคาประเมินทุนทรัพย์ แสดงภาษีรายปี ตารางขั้นบันได และสิทธิยกเว้น 50 ล้านบาทแรกสำหรับบ้านหลังหลัก/เกษตรกรรม",
    category: "finance-life",
    iconName: "Landmark",
    clientOnlyBadge: true,
    keywords: ["ภาษีที่ดิน", "สิ่งปลูกสร้าง", "บ้านหลังแรก", "ที่ดินรกร้าง", "ราคาประเมิน"],
    highlights: ["ครบ 5 ประเภทการใช้ประโยชน์", "ยกเว้น 50 ล้านบ้านหลังหลัก", "ตารางขั้นบันไดชัดเจน"],
  },
  {
    id: "land-transfer-fee",
    slug: "land-transfer-fee",
    href: "/tools/land-transfer-fee",
    name: "คำนวณค่าโอนบ้าน-ที่ดิน ณ กรมที่ดิน",
    shortName: "ค่าโอนบ้าน-ที่ดิน",
    tagline: "ประมาณการค่าโอน 2%, จดจำนอง 1%, อากร 0.5% หรือภาษีธุรกิจเฉพาะ 3.3%",
    description:
      "กรอกราคาประเมิน ราคาซื้อขาย ระยะเวลาถือครอง การมีชื่อในทะเบียนบ้าน และยอดกู้ เพื่อสรุปค่าใช้จ่ายทั้งหมดที่ต้องเตรียมวันโอนกรรมสิทธิ์",
    category: "finance-life",
    iconName: "ScrollText",
    clientOnlyBadge: true,
    keywords: ["ค่าโอนที่ดิน", "ค่าโอนบ้าน", "จดจำนอง 1%", "ภาษีธุรกิจเฉพาะ", "อากรแสตมป์", "กรมที่ดิน"],
    highlights: ["เลือกอากร 0.5% vs ธุรกิจเฉพาะ 3.3%", "รวมค่าจดจำนอง 1% (ตัวเลือก)", "สรุปงบวันโอนครบจบ"],
  },
  {
    id: "unit-price-compare",
    slug: "unit-price-compare",
    href: "/tools/unit-price-compare",
    name: "เทียบราคาสินค้าต่อหน่วย (หาความคุ้มค่า)",
    shortName: "เทียบราคาต่อหน่วย",
    tagline: "เปรียบเทียบสินค้า 2–6 ขนาด (กรัม/มล./ชิ้น) หาแพ็กที่ถูกและคุ้มที่สุดทันที",
    description:
      "เพิ่มสินค้าได้สูงสุด 6 รายการ กรอกราคาและปริมาณ ระบบจะคำนวณราคาต่อหน่วย จัดอันดับความคุ้มค่า และบอกส่วนต่างประหยัดเป็น % ทันที",
    category: "rights-consumer",
    iconName: "ShoppingBasket",
    clientOnlyBadge: true,
    keywords: ["เทียบราคา", "ราคาต่อหน่วย", "คุ้มค่า", "ช้อปปิ้ง", "ซูเปอร์มาร์เก็ต", "unit price"],
    highlights: ["เทียบได้พร้อมกัน 2–6 รายการ", "ไฮไลต์ตัวที่คุ้มที่สุดอัตโนมัติ", "แสดง % ประหยัดเทียบตัวแพงสุด"],
  },
  {
    id: "breakeven-shop",
    slug: "breakeven-shop",
    href: "/tools/breakeven-shop",
    name: "คำนวณจุดคุ้มทุนร้านค้า / คาเฟ่",
    shortName: "จุดคุ้มทุนร้านค้า",
    tagline: "คำนวณจำนวนชิ้นและยอดขายที่ต้องทำได้ต่อเดือน/ต่อวันเพื่อให้ร้านคืนทุน",
    description:
      "กรอกค่าใช้จ่ายคงที่รายเดือน (ค่าเช่า พนักงาน น้ำไฟ) ราคาขาย และต้นทุนผันแปรต่อชิ้น เพื่อดูกำไรส่วนเกิน (Contribution Margin) และจุดคุ้มทุนทันที",
    category: "work-study",
    iconName: "Coffee",
    clientOnlyBadge: true,
    keywords: ["จุดคุ้มทุน", "breakeven", "เปิดร้าน", "คาเฟ่", "SME", "ต้นทุนคงที่"],
    highlights: ["คำนวณยอดคุ้มทุนต่อเดือน & ต่อวัน", "แสดง Contribution Margin", "เตือนทันทีหากตั้งราคาต่ำกว่าทุน"],
  },
  {
    id: "barcode-maker",
    slug: "barcode-maker",
    href: "/tools/barcode-maker",
    name: "สร้างบาร์โค้ด CODE128 ดาวน์โหลด PNG",
    shortName: "สร้างบาร์โค้ด CODE128",
    tagline: "สร้างบาร์โค้ด CODE128 คมชัดพร้อมสแกนจริง ปรับขนาดได้ ดาวน์โหลด PNG ในเครื่อง",
    description:
      "พิมพ์รหัสสินค้า/เลขพัสดุ (ภาษาอังกฤษ ตัวเลข สัญลักษณ์) วาดบาร์โค้ด CODE128 Set B บน Canvas พื้นหลังขาวสำหรับสแกนจริง ปรับขนาดและดาวน์โหลด PNG ทันที",
    category: "work-study",
    iconName: "Barcode",
    clientOnlyBadge: true,
    keywords: ["บาร์โค้ด", "CODE128", "barcode", "สร้างบาร์โค้ด", "PNG", "รหัสสินค้า"],
    highlights: ["มาตรฐาน CODE128 สแกนได้จริง", "พื้นหลังขาวคมชัด ปรับขนาดได้", "ดาวน์โหลด PNG 100% Client-side"],
  },
  {
    id: "email-signature",
    slug: "email-signature",
    href: "/tools/email-signature",
    name: "สร้างลายเซ็นอีเมล (Email Signature)",
    shortName: "สร้างลายเซ็นอีเมล",
    tagline: "ออกแบบลายเซ็นอีเมลมืออาชีพ 3 สไตล์ คัดลอก Rich HTML วางใน Gmail/Outlook ได้เลย",
    description:
      "กรอกชื่อ ตำแหน่ง บริษัท เบอร์โทร อีเมล และเว็บไซต์ เลือกเทมเพลตสีสะอาดตา คัดลอกแบบ Rich HTML เพื่อวางใน Gmail/Outlook หรือคัดลอกโค้ด HTML ได้ทันที",
    category: "work-study",
    iconName: "Mail",
    clientOnlyBadge: true,
    keywords: ["ลายเซ็นอีเมล", "Email Signature", "Gmail", "Outlook", "HTML Signature"],
    highlights: ["3 สไตล์มืออาชีพสะอาดตา", "ปุ่มคัดลอก Rich HTML วางได้ทันที", "ปลอดภัย XSS ด้วย HTML Escape"],
  },
  {
    id: "business-reg-checklist",
    slug: "business-reg-checklist",
    href: "/tools/business-reg-checklist",
    name: "เช็กลิสต์เตรียมจดทะเบียนบริษัท / หจก. / ร้านค้า",
    shortName: "เช็กลิสต์จดทะเบียนธุรกิจ",
    tagline: "เช็กลิสต์เอกสารและขั้นตอนจดทะเบียนธุรกิจ 3 รูปแบบ พร้อมบันทึกความคืบหน้าในเครื่อง",
    description:
      "เลือกรูปแบบกิจการ (บุคคลธรรมดา / ห้างหุ้นส่วนจำกัด / บริษัทจำกัด) ติ๊กเช็กเอกสารสำคัญ ขั้นตอนจองชื่อ DBD และจด VAT พร้อมบันทึกในเบราว์เซอร์อัตโนมัติ",
    category: "work-study",
    iconName: "Briefcase",
    clientOnlyBadge: true,
    keywords: ["จดทะเบียนบริษัท", "หจก.", "ทะเบียนพาณิชย์", "DBD", "เปิดบริษัท", "เช็กลิสต์"],
    highlights: ["ครบ 3 รูปแบบกิจการ", "บันทึกความคืบหน้าในเครื่อง", "สรุปขั้นตอน DBD & ภาษี"],
  },
  {
    id: "sku-generator",
    slug: "sku-generator",
    href: "/tools/sku-generator",
    name: "สร้างรหัสสินค้า SKU อัตโนมัติ (Bulk + CSV)",
    shortName: "สร้างรหัส SKU",
    tagline: "สร้างชุดรหัส SKU มาตรฐานจากหมวดหมู่ สี ไซซ์ แบบ Bulk พร้อมส่งออกไฟล์ CSV",
    description:
      "กรอกหมวดหมู่ ชนิดสินค้า รายการสี/รุ่น และไซซ์ที่ต้องการ ระบบจะจับคู่สร้างชุดรหัส SKU ตัวพิมพ์ใหญ่สะอาดตา พร้อมคัดลอกทั้งหมดหรือดาวน์โหลด CSV ทันที",
    category: "work-study",
    iconName: "Tag",
    clientOnlyBadge: true,
    keywords: ["SKU", "รหัสสินค้า", "สต็อก", "ขายของออนไลน์", "CSV", "Bulk SKU"],
    highlights: ["สร้างรหัส SKU ทีละหลายรายการ", "จัดรูปแบบตัวพิมพ์ใหญ่มาตรฐาน", "คัดลอกทั้งหมด & ส่งออก CSV"],
  },
  {
    id: "slug-cleaner",
    slug: "slug-cleaner",
    href: "/tools/slug-cleaner",
    name: "ทำความสะอาดชื่อไฟล์ & URL Slug",
    shortName: "ล้างชื่อไฟล์ & URL Slug",
    tagline: "ลบอักขระต้องห้าม แปลงช่องว่างเป็น - หรือ _ รองรับภาษาไทย-อังกฤษ คัดลอกคลิกเดียว",
    description:
      "แปลงข้อความเป็นชื่อไฟล์ที่ปลอดภัยบนทุก OS (ลบ <>:\"/\\|?*), สร้าง URL Slug สำหรับ SEO หรือจัดระเบียบช่องว่างซ้ำซ้อนได้ทันที",
    category: "work-study",
    iconName: "Sparkles",
    clientOnlyBadge: true,
    keywords: ["URL slug", "ชื่อไฟล์", "clean filename", "ลบช่องว่าง", "SEO"],
    highlights: ["3 โหมด: Slug / ชื่อไฟล์ / ล้างช่องว่าง", "รองรับภาษาไทย & อังกฤษ", "คัดลอกผลลัพธ์คลิกเดียว"],
  },
  {
    id: "text-diff",
    slug: "text-diff",
    href: "/tools/text-diff",
    name: "เปรียบเทียบข้อความ 2 ชุด (Text Diff)",
    shortName: "เทียบข้อความ (Text Diff)",
    tagline: "วางข้อความเก่า vs ใหม่ ไฮไลต์บรรทัดที่เพิ่ม (เขียว) และลบ (แดง) ด้วยอัลกอริทึม LCS",
    description:
      "เปรียบเทียบเอกสาร สัญญา หรือโค้ด 2 เวอร์ชันทีละบรรทัด แสดงไฮไลต์ส่วนที่เพิ่ม ลบ และคงเดิม พร้อมตัวเลขสรุปความแตกต่างชัดเจน",
    category: "work-study",
    iconName: "GitCompare",
    clientOnlyBadge: true,
    keywords: ["Text Diff", "เทียบข้อความ", "เปรียบเทียบเอกสาร", "diff", "ตรวจแก้งาน"],
    highlights: ["เทียบทีละบรรทัดด้วย LCS", "ไฮไลต์สีเขียว/แดงชัดเจน", "สรุปจำนวนบรรทัดเพิ่ม/ลบ"],
  },
  {
    id: "list-dedupe",
    slug: "list-dedupe",
    href: "/tools/list-dedupe",
    name: "ตัดรายการซ้ำ & เรียงลำดับบรรทัด",
    shortName: "ตัดซ้ำ & เรียงบรรทัด",
    tagline: "วางรายชื่อ/รายการยาวๆ ตัดซ้ำอัตโนมัติ เรียง ก–ฮ / A–Z พร้อมดาวน์โหลด .txt",
    description:
      "ลบรายการที่ซ้ำกันและบรรทัดว่างออกจากลิสต์ยาวๆ รองรับตัวเลือกไม่สนตัวพิมพ์เล็ก-ใหญ่ เรียงลำดับ ก–ฮ / A–Z หรือย้อนกลับ และดาวน์โหลดเป็นไฟล์ .txt",
    category: "work-study",
    iconName: "ListFilter",
    clientOnlyBadge: true,
    keywords: ["ตัดซ้ำ", "dedupe", "เรียงรายชื่อ", "เรียง ก-ฮ", "sort lines", "txt"],
    highlights: ["ตัดบรรทัดซ้ำอัตโนมัติ", "เรียง ก–ฮ / A–Z แม่นยำ", "คัดลอก & ดาวน์โหลด .txt"],
  },
  {
    id: "csv-json-converter",
    slug: "csv-json-converter",
    href: "/tools/csv-json-converter",
    name: "แปลงไฟล์ CSV ↔ JSON",
    shortName: "แปลง CSV ⇄ JSON",
    tagline: "สลับโหมดแปลง CSV เป็น JSON และ JSON เป็น CSV รองรับมาตรฐาน RFC 4180 ในเครื่อง",
    description:
      "วางข้อความหรืออัปโหลดไฟล์ .csv / .json เพื่อแปลงสลับไปมา รองรับเครื่องหมายคำพูดและคอมม่าในช่องข้อมูล พร้อมปุ่มคัดลอกและดาวน์โหลดผลลัพธ์",
    category: "work-study",
    iconName: "ArrowLeftRight",
    clientOnlyBadge: true,
    keywords: ["CSV", "JSON", "แปลงไฟล์", "converter", "ข้อมูลตาราง", "RFC 4180"],
    highlights: ["แปลงสลับ CSV ⇄ JSON", "รองรับ \"\" และคอมม่าในช่อง", "อัปโหลด & ดาวน์โหลดไฟล์ได้"],
  },
  {
    id: "tcas-score-calc",
    slug: "tcas-score-calc",
    href: "/tools/tcas-score-calc",
    name: "คำนวณคะแนนสอบ TCAS (TGAT/TPAT/A-Level)",
    shortName: "คำนวณคะแนน TCAS",
    tagline: "กรอกคะแนนดิบและค่าน้ำหนัก % ของแต่ละวิชา คำนวณคะแนนรวมเต็ม 100 พร้อมพรีเซ็ต",
    description:
      "เพิ่ม/ลบรายวิชา TGAT, TPAT และ A-Level กรอกคะแนนที่ได้ คะแนนเต็ม และค่าน้ำหนัก % ระบบตรวจผลรวมน้ำหนัก 100% และคำนวณคะแนนรวมอัตโนมัติ",
    category: "work-study",
    iconName: "Award",
    clientOnlyBadge: true,
    keywords: ["TCAS", "TGAT", "TPAT", "A-Level", "คำนวณคะแนนสอบ", "แอดมิชชัน"],
    highlights: ["พรีเซ็ตสายวิทย์ / ศิลป์ / บริหาร", "ตรวจค่าน้ำหนักรวมครบ 100%", "เพิ่ม/ลบวิชาได้อิสระ"],
  },
  {
    id: "number-base",
    slug: "number-base",
    href: "/tools/number-base",
    name: "แปลงเลขฐาน 2 / 8 / 10 / 16",
    shortName: "แปลงเลขฐาน 2/8/10/16",
    tagline: "กรอกเลขฐานใดก็ได้ แปลงครบทั้ง 4 ฐานทันทีด้วย BigInt รองรับเลขขนาดใหญ่",
    description:
      "แปลงเลขฐานสอง (Binary), ฐานแปด (Octal), ฐานสิบ (Decimal) และฐานสิบหก (Hexadecimal) ด้วย BigInt รองรับค่าติดลบและตัวเลขขนาดใหญ่เกิน 64-bit",
    category: "work-study",
    iconName: "Binary",
    clientOnlyBadge: true,
    keywords: ["เลขฐาน", "Binary", "Hexadecimal", "Octal", "Decimal", "แปลงเลขฐาน"],
    highlights: ["แปลงพร้อมกันครบทั้ง 4 ฐาน", "รองรับเลขใหญ่ด้วย BigInt", "คัดลอกแต่ละฐานในคลิกเดียว"],
  },
  {
    id: "percentage-calc",
    slug: "percentage-calc",
    href: "/tools/percentage-calc",
    name: "เครื่องคิดเลขเปอร์เซ็นต์ 4 โหมด",
    shortName: "คิดเลขเปอร์เซ็นต์",
    tagline: "หา X% ของ Y, X เป็นกี่ % ของ Y, เปอร์เซ็นต์เพิ่ม/ลด และหาราคาเต็มก่อนลด",
    description:
      "รวม 4 สูตรเปอร์เซ็นต์ที่ใช้บ่อยที่สุดในชีวิตประจำวันและการทำงาน พร้อมแสดงวิธีคิดชัดเจนและป้องกันการหารด้วยศูนย์",
    category: "work-study",
    iconName: "Divide",
    clientOnlyBadge: true,
    keywords: ["เปอร์เซ็นต์", "คิดเปอร์เซ็นต์", "ส่วนลด", "percentage", "ราคาเต็มก่อนลด"],
    highlights: ["ครบ 4 โหมดเปอร์เซ็นต์ยอดฮิต", "หาราคาเต็มก่อนลดราคาได้", "แสดงสูตรและวิธีคิดชัดเจน"],
  },
  {
    id: "geometry-calc",
    slug: "geometry-calc",
    href: "/tools/geometry-calc",
    name: "คำนวณพื้นที่ & ปริมาตรเรขาคณิต",
    shortName: "พื้นที่ & ปริมาตรเรขาคณิต",
    tagline: "คำนวณพื้นที่ เส้นรอบวง พื้นที่ผิว และปริมาตรของรูปทรง 2D/3D ครบ 7 รูปทรง",
    description:
      "รองรับสี่เหลี่ยม สามเหลี่ยม วงกลม สี่เหลี่ยมคางหมู ทรงกระบอก ทรงกลม และทรงกรวย แสดงทั้งสูตรคำนวณและผลลัพธ์แม่นยำทันที",
    category: "work-study",
    iconName: "Shapes",
    clientOnlyBadge: true,
    keywords: ["พื้นที่", "ปริมาตร", "เรขาคณิต", "ทรงกระบอก", "วงกลม", "คณิตศาสตร์"],
    highlights: ["ครบ 7 รูปทรง 2D และ 3D", "แสดงสูตรคำนวณกำกับทุกข้อ", "คำนวณทั้งพื้นที่ผิว & ปริมาตร"],
  },
  {
    id: "apa-citation",
    slug: "apa-citation",
    href: "/tools/apa-citation",
    name: "สร้างบรรณานุกรม APA 7th อัตโนมัติ",
    shortName: "บรรณานุกรม APA 7th",
    tagline: "สร้างบรรณานุกรมหนังสือ เว็บไซต์ และวารสารตามมาตรฐาน APA 7th รองรับไทย-อังกฤษ",
    description:
      "กรอกข้อมูลผู้แต่ง ปี (พ.ศ./ค.ศ.) ชื่อเรื่อง แหล่งที่มา และ URL สร้างรูปแบบ APA 7th อัตโนมัติ พร้อมสะสมเป็นรายการบรรณานุกรมและคัดลอกทั้งหมดได้",
    category: "work-study",
    iconName: "BookOpen",
    clientOnlyBadge: true,
    keywords: ["APA 7", "บรรณานุกรม", "อ้างอิง", "citation", "รายงาน", "วิจัย"],
    highlights: ["ครบ 3 ประเภท: หนังสือ/เว็บ/วารสาร", "รองรับปี พ.ศ. ไทย & อังกฤษ", "สะสม Bibliography List คัดลอกรวม"],
  },
  {
    id: "flashcards",
    slug: "flashcards",
    href: "/tools/flashcards",
    name: "การ์ดคำศัพท์ช่วยจำ (Flashcards)",
    shortName: "Flashcards ช่วยจำ",
    tagline: "สร้างชุดการ์ดคำถาม-คำตอบ พลิกดูเฉลย สุ่มลำดับ ติ๊กจำได้แล้ว และนำเข้า/ส่งออก CSV",
    description:
      "ฝึกท่องจำคำศัพท์หรือเนื้อหาสอบด้วยการ์ดพลิกหน้า-หลัง บันทึกลงเครื่องอัตโนมัติ สุ่มสลับการ์ด ติดตามความคืบหน้า และนำเข้า/ส่งออกเป็นข้อความ/CSV ได้",
    category: "work-study",
    iconName: "Layers",
    clientOnlyBadge: true,
    keywords: ["Flashcards", "การ์ดคำศัพท์", "ท่องศัพท์", "อ่านหนังสือสอบ", "CSV"],
    highlights: ["พลิกการ์ด + สุ่มลำดับ (Shuffle)", "บันทึกอัตโนมัติในเครื่อง", "นำเข้า & ส่งออก CSV ได้"],
  },
  {
    id: "love-days",
    slug: "love-days",
    href: "/tools/love-days",
    name: "นับวันคบกัน & การ์ดครบรอบลง Story",
    shortName: "นับวันคบกัน & การ์ดครบรอบ",
    tagline: "คำนวณจำนวนวันที่คบกัน นับถอยหลังวันครบรอบสำคัญ พร้อมสร้างการ์ด PNG ลง Story",
    description:
      "กรอกชื่อเล่น 2 คนและวันเริ่มคบ แสดงจำนวนวัน เดือน ปี นับถอยหลังครบ 100/365/1,000 วัน และดาวน์โหลดการ์ดครบรอบสวยๆ ลง IG Story ได้ทันที",
    category: "rights-consumer",
    iconName: "Heart",
    clientOnlyBadge: true,
    keywords: ["นับวันคบกัน", "วันครบรอบ", "anniversary", "คู่รัก", "การ์ดลงสตอรี่", "love days"],
    highlights: ["นับวัน/เดือน/ปี + วันครบรอบถัดไป", "สร้างการ์ดครบรอบ PNG ลง Story", "ทำในเครื่อง 100% ไม่อัปโหลด"],
  },
  {
    id: "fancy-text",
    slug: "fancy-text",
    href: "/tools/fancy-text",
    name: "ฟอนต์สวย & อักษรพิเศษแต่ง Bio IG / TikTok",
    shortName: "ฟอนต์สวยแต่ง Bio IG",
    tagline: "แปลงข้อความเป็นอักษร Unicode 7 สไตล์ + สัญลักษณ์ตกแต่งน่ารัก คัดลอกคลิกเดียว",
    description:
      "พิมพ์ข้อความครั้งเดียวแสดงผลครบทั้ง 7 สไตล์ (Bold, Italic, Script, Monospace, Bubble, Smallcaps, Vaporwave) คงภาษาไทยและอีโมจิไว้ครบ พร้อมคัดลอกวางใน IG/TikTok",
    category: "work-study",
    iconName: "Wand2",
    clientOnlyBadge: true,
    keywords: ["ฟอนต์สวย", "อักษรพิเศษ", "แต่ง Bio", "IG", "TikTok", "ชื่อเกม", "fancy text"],
    highlights: ["ครบ 7 สไตล์อักษร Unicode", "ชุดสัญลักษณ์ตกแต่งน่ารัก", "กดคัดลอกใช้งานได้ทันที"],
  },
  {
    id: "sleep-cycle",
    slug: "sleep-cycle",
    href: "/tools/sleep-cycle",
    name: "คำนวณเวลานอน & เวลาตื่นไม่ให้เพลีย (Sleep Cycle)",
    shortName: "คำนวณเวลานอน 90 นาที",
    tagline: "คำนวณรอบการนอน 90 นาที (4–6 รอบ) เพื่อตื่นสดชื่นไม่มึนงง ทั้งโหมดอยากตื่น/นอนเลย",
    description:
      "เลือกเวลาที่ต้องการตื่นหรือเวลาที่จะเข้านอนตอนนี้ ระบบจะคำนวณรอบการนอน 90 นาทีบวกเวลาผล็อยหลับ 15 นาที แนะนำช่วงเวลาที่ตื่นแล้วสดชื่นที่สุด",
    category: "rights-consumer",
    iconName: "Moon",
    clientOnlyBadge: true,
    keywords: ["เวลานอน", "Sleep Cycle", "ตื่นไม่เพลีย", "รอบการนอน 90 นาที", "สุขภาพการนอน"],
    highlights: ["สลับโหมดอยากตื่น / นอนตอนนี้", "คำนวณรอบหลับ 90 นาทีแม่นยำ", "ป้ายแนะนำรอบ 5–6 รอบ (7.5–9 ชม.)"],
  },
  {
    id: "period-tracker",
    slug: "period-tracker",
    href: "/tools/period-tracker",
    name: "คำนวณรอบเดือน & วันตกไข่โดยประมาณ",
    shortName: "คำนวณรอบเดือน & ตกไข่",
    tagline: "คาดการณ์วันมีประจำเดือน 3 รอบถัดไป และช่วงวันตกไข่โดยประมาณแบบส่วนตัว 100%",
    description:
      "กรอกวันแรกของรอบเดือนล่าสุด ระยะรอบเดือน และจำนวนวันที่มีประจำเดือน เพื่อดูปฏิทินคาดการณ์ 3 รอบถัดไปโดยไม่เก็บข้อมูลส่วนตัวบนเซิร์ฟเวอร์",
    category: "rights-consumer",
    iconName: "CalendarHeart",
    clientOnlyBadge: true,
    keywords: ["รอบเดือน", "ประจำเดือน", "วันตกไข่", "period tracker", "ปฏิทินรอบเดือน"],
    highlights: ["คาดการณ์ล่วงหน้า 3 รอบเดือน", "แสดงช่วงวันตกไข่โดยประมาณ", "เป็นส่วนตัว 100% ในเครื่อง"],
  },
  {
    id: "typing-speed",
    slug: "typing-speed",
    href: "/tools/typing-speed",
    name: "ทดสอบความเร็วพิมพ์ดีด ไทย–อังกฤษ (WPM)",
    shortName: "ทดสอบพิมพ์ดีด WPM",
    tagline: "วัดความเร็วพิมพ์ดีดภาษาไทยและอังกฤษ (30 / 60 วินาที) ไฮไลต์ถูก-ผิด Real-time",
    description:
      "สลับโหมดบทความภาษาไทยและภาษาอังกฤษ จับเวลา 30 หรือ 60 วินาที แสดงไฮไลต์ตัวอักษรถูก/ผิดทันที พร้อมสรุปคะแนน WPM, CPM และความแม่นยำ %",
    category: "work-study",
    iconName: "Keyboard",
    clientOnlyBadge: true,
    keywords: ["พิมพ์ดีด", "WPM", "typing test", "ฝึกพิมพ์ไทย", "ฝึกพิมพ์อังกฤษ", "ความเร็วพิมพ์"],
    highlights: ["รองรับทั้งภาษาไทย & อังกฤษ", "เลือกจับเวลา 30 / 60 วินาที", "สรุป WPM, CPM & ความแม่นยำ %"],
  },
  {
    id: "lucky-number",
    slug: "lucky-number",
    href: "/tools/lucky-number",
    name: "คำนวณผลรวมเบอร์โทร & ทะเบียนรถ",
    shortName: "ผลรวมเบอร์โทร / ทะเบียนรถ",
    tagline: "คำนวณผลรวมตัวเลข ผลรวมเลขตัวเดียว คู่เลขเรียงลำดับ และคำทำนายสนุกๆ",
    description:
      "กรอกเบอร์โทรศัพท์หรือเลขทะเบียนรถ (มีตัวอักษรไทยปนได้) ระบบดึงตัวเลขคำนวณผลรวมทั้งหมด Digital Root และแจกแจงคู่เลขพร้อมคำอธิบายสนุกๆ เพื่อความบันเทิง",
    category: "rights-consumer",
    iconName: "Clover",
    clientOnlyBadge: true,
    keywords: ["เบอร์มงคล", "ผลรวมเบอร์โทร", "ทะเบียนรถ", "คู่เลข", "ดูดวงเบอร์"],
    highlights: ["รองรับทั้งเบอร์โทร & ทะเบียนรถ", "แยกคู่เลขเรียงลำดับอัตโนมัติ", "คำอธิบายผลรวมสนุกๆ"],
  },
  {
    id: "ig-grid-splitter",
    slug: "ig-grid-splitter",
    href: "/tools/ig-grid-splitter",
    name: "ตัดรูปลง IG Grid (3×1 / 3×2 / 3×3)",
    shortName: "ตัดรูปลง IG Grid",
    tagline: "ตัดภาพเดียวเป็นช่องสี่เหลี่ยมจัตุรัสลงโปรไฟล์ IG พร้อมหมายเลขลำดับการโพสต์",
    description:
      "อัปโหลดรูปเดียว เลือกรูปแบบ 3×1, 3×2 หรือ 3×3 พรีวิวเส้นตัดและหมายเลขลำดับโพสต์ (1 จากขวาล่างไปซ้ายบน) พร้อมปุ่มดาวน์โหลดทีละช่องในเครื่อง 100%",
    category: "media-files",
    iconName: "Grid3x3",
    clientOnlyBadge: true,
    keywords: ["IG Grid", "ตัดรูป 9 ช่อง", "Instagram", "แบ่งรูป", "grid splitter"],
    highlights: ["รองรับ 3×1, 3×2 และ 3×3", "บอกลำดับโพสต์รูปไหนลงก่อน", "ดาวน์โหลด PNG คมชัดทีละช่อง"],
  },
  {
    id: "aesthetic-frame",
    slug: "aesthetic-frame",
    href: "/tools/aesthetic-frame",
    name: "ใส่กรอบโพลารอยด์ & กรอบขาวลง IG",
    shortName: "กรอบโพลารอยด์ & กรอบขาว",
    tagline: "ใส่กรอบขาวสไตล์มินิมอล 1:1 / 4:5 / โพลารอยด์ พร้อมแคปชันและวันที่ด้านล่าง",
    description:
      "อัปโหลดรูป เลือกสไตล์กรอบโพลารอยด์หรือกรอบขาวลง IG ปรับสีพื้นกรอบ ใส่ข้อความแคปชันและวันที่ด้านล่าง แล้วดาวน์โหลดเป็นไฟล์ PNG/JPG ได้ทันที",
    category: "media-files",
    iconName: "Frame",
    clientOnlyBadge: true,
    keywords: ["กรอบโพลารอยด์", "กรอบขาว IG", "polaroid", "แต่งรูป", "aesthetic frame"],
    highlights: ["โหมดโพลารอยด์ / 1:1 / 4:5", "ใส่แคปชัน & วันที่บนกรอบได้", "เลือกสีกรอบ & โหลด PNG/JPG"],
  },
  {
    id: "spin-wheel",
    slug: "spin-wheel",
    href: "/tools/spin-wheel",
    name: "วงล้อสุ่มเสี่ยงทาย (Spin the Wheel)",
    shortName: "วงล้อสุ่มเสี่ยงทาย",
    tagline: "หมุนวงล้อสุ่มจริงบน Canvas พร้อมพรีเซ็ตวัยรุ่น กินอะไรดี / ใครเลี้ยงชาบู / ดูหนัง",
    description:
      "วงล้อสุ่มแบบมีแรงเฉื่อยชะลอหยุดจริง เลือกพรีเซ็ตสนุกๆ หรือเพิ่ม/ลบตัวเลือกเองได้ตามใจ ใช้งานได้ทันทีไม่ต้องติดตั้งแอป",
    category: "work-study",
    iconName: "Disc3",
    clientOnlyBadge: true,
    keywords: ["วงล้อสุ่ม", "Spin the Wheel", "กินอะไรดี", "สุ่มชื่อ", "เกมวงล้อ"],
    highlights: ["หมุนวงล้อจริงมีแรงเฉื่อย", "4 พรีเซ็ตวัยรุ่นยอดฮิต", "เพิ่ม/ลบตัวเลือกได้อิสระ"],
  },
  {
    id: "world-clock",
    slug: "world-clock",
    href: "/tools/world-clock",
    name: "เทียบเวลาไทยกับต่างประเทศ (KST / JST / GMT / US)",
    shortName: "เทียบเวลาไทย–ตปท.",
    tagline: "นาฬิกาเวลาจริง + แปลงเวลาไทยเป็นเกาหลี ญี่ปุ่น อังกฤษ อเมริกา สำหรับเช็กเวลากดบัตร/ปล่อย MV",
    description:
      "ดูเวลาจริงของประเทศยอดนิยมพร้อมตัวแปลงเวลาไทย (UTC+7) เป็น KST, JST, GMT/BST, EST และ PST พร้อมบอกชัดเจนว่าเป็นวันเดียวกัน วันก่อนหน้า หรือวันถัดไป",
    category: "work-study",
    iconName: "Globe2",
    clientOnlyBadge: true,
    keywords: ["เทียบเวลา", "เวลาเกาหลี", "KST", "JST", "EST", "PST", "กดบัตรคอนเสิร์ต", "ปล่อย MV"],
    highlights: ["นาฬิกาสด 6 ไทม์โซนยอดฮิต", "แปลงเวลากดบัตร/ไลฟ์สดแม่นยำ", "บอกวันก่อนหน้า/วันถัดไปชัดเจน"],
  },
  {
    id: "student-loan-calc",
    slug: "student-loan-calc",
    href: "/tools/student-loan-calc",
    name: "คำนวณตารางผ่อนชำระหนี้ กยศ.",
    shortName: "ตารางผ่อนหนี้ กยศ.",
    tagline: "ตารางผ่อน กยศ. แผน 15 / 10 / 5 ปี พร้อมดอกเบี้ย 1% เฉลี่ยรายปี รายเดือน และรายวัน",
    description:
      "กรอกยอดหนี้ กยศ. และเลือกแผนผ่อนชำระมาตรฐาน 15 / 10 / 5 ปี แสดงตารางเงินต้นที่ต้องจ่ายแต่ละปี ดอกเบี้ย 1% ยอดเฉลี่ยต่อเดือนและต่อวันครบทุกปี",
    category: "finance-life",
    iconName: "BookMarked",
    clientOnlyBadge: true,
    keywords: ["กยศ.", "ผ่อน กยศ.", "ตารางผ่อน กยศ.", "หนี้การศึกษา", "ดอกเบี้ย 1%"],
    highlights: ["ครบ 3 แผนผ่อน (15 / 10 / 5 ปี)", "คำนวณดอกเบี้ย 1% ตามเงินต้นคงเหลือ", "แสดงยอดเฉลี่ยรายเดือน & รายวัน"],
  },
  {
    id: "yamane-sample-size",
    slug: "yamane-sample-size",
    href: "/tools/yamane-sample-size",
    name: "คำนวณขนาดกลุ่มตัวอย่างวิจัย (Yamane & Cochran)",
    shortName: "กลุ่มตัวอย่าง Yamane/Cochran",
    tagline: "คำนวณขนาดกลุ่มตัวอย่างทั้งแบบทราบ/ไม่ทราบประชากร พร้อมเผื่ออัตราตอบกลับ %",
    description:
      "สลับสูตร Taro Yamane (ทราบจำนวนประชากร) และ Cochran (ไม่ทราบประชากร) เลือกระดับความเชื่อมั่น 90/95/99%, ค่าคลาดเคลื่อน e และปรับเผื่ออัตราตอบกลับอัตโนมัติ",
    category: "work-study",
    iconName: "Users",
    clientOnlyBadge: true,
    keywords: ["Taro Yamane", "Cochran", "กลุ่มตัวอย่าง", "วิจัย", "วิทยานิพนธ์", "sample size"],
    highlights: ["ครบทั้งสูตร Yamane & Cochran", "เลือกความเชื่อมั่น 90/95/99%", "คำนวณเผื่ออัตราตอบกลับ %"],
  },
  {
    id: "gov-pension-calc",
    slug: "gov-pension-calc",
    href: "/tools/gov-pension-calc",
    name: "คำนวณบำเหน็จ–บำนาญข้าราชการ & กบข.",
    shortName: "บำนาญข้าราชการ & กบข.",
    tagline: "คำนวณบำนาญรายเดือน บำเหน็จก้อนเดียว บำเหน็จตกทอด 30 เท่า และเพดาน 70% ของ กบข.",
    description:
      "สลับโหมดสมาชิก กบข. (ฐานเฉลี่ย 60 เดือน เพดาน 70%) และบำนาญปกติ กรอกเงินเดือนและอายุราชการ แสดงบำนาญรายเดือน บำเหน็จ และบำเหน็จตกทอด 30 เท่า",
    category: "docs-gov",
    iconName: "BadgeCheck",
    clientOnlyBadge: true,
    keywords: ["บำนาญข้าราชการ", "กบข.", "บำเหน็จ", "บำเหน็จตกทอด 30 เท่า", "เกษียณราชการ"],
    highlights: ["รองรับทั้งสมาชิก กบข. & บำนาญปกติ", "ตรวจเพดาน 70% อัตโนมัติ", "คำนวณบำเหน็จตกทอด 30 เท่า"],
  },
  {
    id: "vat-calc",
    slug: "vat-calc",
    href: "/tools/vat-calc",
    name: "คำนวณถอด VAT / บวก VAT 7%",
    shortName: "ถอด / บวก VAT 7%",
    tagline: "สลับโหมดบวก VAT 7% หรือถอด VAT ออกจากราคารวม แสดงฐานภาษีและภาษีมูลค่าเพิ่มทันที",
    description:
      "คำนวณราคาก่อน VAT, ภาษีมูลค่าเพิ่ม 7% และยอดรวมสุทธิได้อย่างรวดเร็วทั้งโหมดบวกเพิ่มและโหมดถอด VAT จากราคาหน้าบิล พร้อมปุ่มคัดลอกสรุป",
    category: "finance-life",
    iconName: "Receipt",
    clientOnlyBadge: true,
    keywords: ["VAT 7%", "ถอด VAT", "บวก VAT", "ภาษีมูลค่าเพิ่ม", "ใบกำกับภาษี"],
    highlights: ["สลับบวก VAT / ถอด VAT ทันที", "ปรับอัตราภาษีได้อิสระ", "คัดลอกสรุปยอดคลิกเดียว"],
  },
  {
    id: "water-bill-calc",
    slug: "water-bill-calc",
    href: "/tools/water-bill-calc",
    name: "คำนวณค่าน้ำประปา (กปน. / กปภ.)",
    shortName: "คำนวณค่าน้ำ กปน./กปภ.",
    tagline: "ประมาณการค่าน้ำประปาที่อยู่อาศัยแบบอัตราก้าวหน้า กปน. / กปภ. + ค่าบริการ + VAT 7%",
    description:
      "กรอกจำนวนหน่วยน้ำที่ใช้ (ลบ.ม.) เลือกการประปานครหลวง (กปน.) หรือการประปาส่วนภูมิภาค (กปภ.) คำนวณค่าน้ำขั้นบันได ค่าบริการ และ VAT 7%",
    category: "finance-life",
    iconName: "Droplets",
    clientOnlyBadge: true,
    keywords: ["ค่าน้ำประปา", "กปน.", "กปภ.", "MWA", "PWA", "คำนวณค่าน้ำ"],
    highlights: ["รองรับทั้ง กปน. (กทม.) & กปภ. (ตจว.)", "คำนวณขั้นบันไดจริง + ค่าบริการ", "รวม VAT 7% ชัดเจน"],
  },
  {
    id: "probation-calc",
    slug: "probation-calc",
    href: "/tools/probation-calc",
    name: "คำนวณวันผ่านโปร (119 / 120 วัน) & แจ้งลาออก",
    shortName: "คำนวณวันผ่านโปร 119 วัน",
    tagline: "กรอกวันเริ่มงาน ดูวันครบ 90 / 119 / 120 วัน วันครบ 1 ปี และวันแจ้งลาออกล่วงหน้า 30 วัน",
    description:
      "คำนวณวันสิ้นสุดทดลองงาน (90 / 119 / 120 วัน) วันครบรอบ 1 ปี และวันกำหนดแจ้งลาออกล่วงหน้า 30 วัน แสดงเป็นวันที่ พ.ศ. ชัดเจนแบบ UTC-safe",
    category: "work-study",
    iconName: "CalendarCheck2",
    clientOnlyBadge: true,
    keywords: ["ผ่านโปร", "ทดลองงาน", "119 วัน", "120 วัน", "แจ้งลาออกล่วงหน้า", "HR"],
    highlights: ["แสดงครบ 90 / 119 / 120 วัน", "แสดงวันครบรอบ 1 ปี (พ.ศ.)", "คำนวณวันแจ้งลาออกล่วงหน้า 30 วัน"],
  },
  {
    id: "salary-raise-calc",
    slug: "salary-raise-calc",
    href: "/tools/salary-raise-calc",
    name: "คำนวณปรับฐานเงินเดือน & เทียบข้อเสนองานใหม่",
    shortName: "เทียบ Job Offer / เงินเดือน",
    tagline: "เทียบแพ็กเกจรายได้รวมต่อปี (เงินเดือน + โบนัส + สวัสดิการ − ค่าเดินทาง) ดู % ที่คุ้มกว่า",
    description:
      "เปรียบเทียบงานปัจจุบันกับข้อเสนองานใหม่แบบครบทุกมิติ ทั้งเงินเดือน โบนัสกี่เดือน สวัสดิการ และค่าเดินทางรายเดือน เพื่อตัดสินใจย้ายงานอย่างมีข้อมูล",
    category: "finance-life",
    iconName: "ArrowUpRight",
    clientOnlyBadge: true,
    keywords: ["เทียบเงินเดือน", "ย้ายงาน", "Job Offer", "ปรับฐานเงินเดือน", "โบนัส"],
    highlights: ["เทียบรายได้รวมสุทธิต่อปี", "หักค่าเดินทาง & บวกโบนัส/สวัสดิการ", "แสดงส่วนต่างเป็นบาทและ %"],
  },
  {
    id: "likert-stats-calc",
    slug: "likert-stats-calc",
    href: "/tools/likert-stats-calc",
    name: "คำนวณค่าเฉลี่ย S.D. & แปลผลแบบสอบถาม (Likert 5 ระดับ)",
    shortName: "ค่าเฉลี่ย S.D. แบบสอบถาม",
    tagline: "คำนวณ Mean, S.D. (Sample/Pop) และแปลผลความพึงพอใจ 5 ระดับมาตรฐานงานวิจัยไทย",
    description:
      "กรอกจำนวนผู้ตอบแต่ละระดับ 1–5 หรือวางชุดตัวเลขดิบ เพื่อคำนวณค่าเฉลี่ย ส่วนเบี่ยงเบนมาตรฐาน (S.D.) และแปลผลระดับความพึงพอใจ 5 ระดับทันที",
    category: "work-study",
    iconName: "BarChart3",
    clientOnlyBadge: true,
    keywords: ["Likert", "ค่าเฉลี่ย", "S.D.", "ส่วนเบี่ยงเบนมาตรฐาน", "แปลผลแบบสอบถาม", "วิจัย"],
    highlights: ["รองรับกรอกความถี่ 1–5 & ตัวเลขดิบ", "คำนวณ Mean + S.D. Sample/Pop", "แปลผล 5 ระดับงานวิจัยไทยอัตโนมัติ"],
  },
  {
    id: "resume-builder",
    slug: "resume-builder",
    href: "/tools/resume-builder",
    name: "สร้างเรซูเม่สมัครงาน A4 (ATS-Friendly PDF)",
    shortName: "สร้างเรซูเม่ A4 (PDF)",
    tagline: "กรอกประวัติ การศึกษา ประสบการณ์ โครงงาน ทักษะ พรีวิว A4 สะอาดตา พิมพ์เป็น PDF ทันที",
    description:
      "สร้างเรซูเม่สไตล์ ATS-Friendly ที่ระบบคัดกรองอ่านง่าย บันทึกข้อมูลอัตโนมัติในเบราว์เซอร์ พรีวิวกระดาษ A4 จริง และกดพิมพ์/บันทึกเป็น PDF ได้เลย",
    category: "work-study",
    iconName: "FileText",
    clientOnlyBadge: true,
    keywords: ["เรซูเม่", "Resume", "CV", "สมัครงาน", "ATS", "PDF A4"],
    highlights: ["โครงสร้าง ATS-Friendly อ่านง่าย", "บันทึกอัตโนมัติในเครื่อง", "พรีวิว A4 พิมพ์/บันทึก PDF ทันที"],
  },
  {
    id: "meeting-minutes",
    slug: "meeting-minutes",
    href: "/tools/meeting-minutes",
    name: "สร้างบันทึกการประชุม & Action Items",
    shortName: "บันทึกการประชุม (MOM)",
    tagline: "จดวาระ มติที่ประชุม และตาราง Action Items คัดลอกส่ง LINE/Email หรือพิมพ์ A4/PDF ได้เลย",
    description:
      "กรอกหัวข้อประชุม วันที่ พ.ศ. ผู้เข้าร่วม วาระ มติ และรายการ Action Items (งาน/ผู้รับผิดชอบ/กำหนดส่ง) พร้อมคัดลอกสรุปส่ง LINE หรือพิมพ์เอกสาร A4/PDF",
    category: "work-study",
    iconName: "ClipboardList",
    clientOnlyBadge: true,
    keywords: ["บันทึกการประชุม", "MOM", "Meeting Minutes", "Action Items", "สรุปประชุม"],
    highlights: ["ตาราง Action Items ครบผู้รับผิดชอบ", "ปุ่มคัดลอกสรุปส่ง LINE / Email", "พรีวิว A4 พิมพ์เป็น PDF ได้"],
  },
];

export function getCategoryLabel(category: ToolCategory): string {
  return (
    TOOL_CATEGORIES.find((c) => c.id === category)?.label ?? "เครื่องมือทั่วไป"
  );
}
