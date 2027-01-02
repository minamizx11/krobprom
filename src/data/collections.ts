import type { ToolCategory } from "./toolMeta";

export interface CollectionStep {
  slug: string;
  stepTitle: string;
  stepHint: string;
}

export interface ToolCollection {
  slug: string;
  title: string;
  shortTitle: string;
  subtitle: string;
  description: string;
  category: ToolCategory;
  badge: string;
  estimatedMinutes: number;
  steps: CollectionStep[];
}

export const TOOL_COLLECTIONS: ToolCollection[] = [
  {
    slug: "job-gov-application",
    title: "ชุดเตรียมเอกสารสมัครงาน & สมัครราชการ",
    shortTitle: "สมัครงาน & สมัครราชการ",
    subtitle: "จัดชุดเอกสารครบพร้อมยื่น ปลอดภัยตามหลัก PDPA ไม่ต้องพึ่งร้านถ่ายรูป",
    description:
      "รวมขั้นตอนเตรียมเอกสารสมัครงานและสอบราชการครบจบในชุดเดียว ตั้งแต่เช็กรายการเอกสาร ขีดคร่อมสำเนาบัตรประชาชน จัดรูปติดบัตร 4×6 สร้างเรซูเม่ ไปจนถึงรวมและย่อไฟล์ PDF พร้อมส่ง",
    category: "docs-gov",
    badge: "ยอดนิยม",
    estimatedMinutes: 10,
    steps: [
      {
        slug: "checklist",
        stepTitle: "ตรวจเช็กรายการเอกสารที่ต้องใช้",
        stepHint: "เช็กเอกสารบังคับและจำนวนสำเนาตามหน่วยงานที่จะยื่น",
      },
      {
        slug: "watermark",
        stepTitle: "ขีดคร่อมสำเนาบัตรประชาชนให้ปลอดภัย",
        stepHint: "ใส่เส้นขีดคร่อม ระบุวัตถุประสงค์ และวันที่ พ.ศ. ในเบราว์เซอร์ 100%",
      },
      {
        slug: "id-photo",
        stepTitle: "จัดรูปติดบัตร 1 / 1.5 / 2 นิ้ว ลงกระดาษ 4×6",
        stepHint: "พร้อมเส้นตัดมาตรฐาน 300 DPI ส่งอัดร้านหรือใช้แนบออนไลน์ได้ทันที",
      },
      {
        slug: "resume-builder",
        stepTitle: "จัดทำเรซูเม่ (Resume) แบบมืออาชีพ",
        stepHint: "กรอกประวัติการศึกษา ประสบการณ์ และพิมพ์หรือบันทึกเป็น PDF",
      },
      {
        slug: "pdf-merge-split",
        stepTitle: "รวมเอกสารทั้งหมดเป็นไฟล์ PDF เดียว",
        stepHint: "เรียงลำดับหน้าเรซูเม่ ใบรับรอง และสำเนาบัตรให้เรียบร้อย",
      },
      {
        slug: "pdf-prep",
        stepTitle: "ย่อขนาดไฟล์ PDF ให้ไม่เกินโควตาระบบรับสมัคร",
        stepHint: "ลดขนาดไฟล์ให้พอดีกับพอร์ทัลรับสมัครงานและราชการ",
      },
      {
        slug: "job-offer-compare",
        stepTitle: "เปรียบเทียบข้อเสนองานและสวัสดิการ",
        stepHint: "เทียบเงินเดือน โบนัส ค่าเดินทาง และเวลาทำงานเมื่อได้ Offer",
      },
    ],
  },
  {
    slug: "dorm-condo-movein",
    title: "ชุดเช็กก่อนเซ็นสัญญาเช่าหอพัก/คอนโด",
    shortTitle: "เช่าหอพัก & โอนคอนโด",
    subtitle: "กันโดนเอาเปรียบตามประกาศ สคบ. เช็กจุดชำรุด และประเมินค่าน้ำค่าไฟล่วงหน้า",
    description:
      "รวมเครื่องมือสำคัญสำหรับนักศึกษาและคนทำงานที่กำลังจะย้ายเข้าหอพักหรือคอนโด ตรวจเงื่อนไขสัญญาเช่า เช็ก Defect ห้อง คำนวณค่าไฟ TOU ค่าน้ำ และหารค่าใช้จ่ายกับรูมเมท",
    category: "rights-consumer",
    badge: "คุ้มครองสิทธิ",
    estimatedMinutes: 12,
    steps: [
      {
        slug: "dorm-contract",
        stepTitle: "ตรวจสัญญาเช่าหอพักตามประกาศ สคบ.",
        stepHint: "เช็กเงินประกัน ค่าเช่าล่วงหน้า และเงื่อนไขที่ห้ามเอาเปรียบผู้เช่า",
      },
      {
        slug: "dorm-movein-checklist",
        stepTitle: "ตรวจเช็กสภาพห้องหอพักก่อนรับกุญแจ",
        stepHint: "บันทึกร่องรอยเดิมก่อนเข้าอยู่เพื่อป้องกันปัญหาตอนคืนเงินประกัน",
      },
      {
        slug: "condo-inspection-checklist",
        stepTitle: "เช็กลิสต์ตรวจรับคอนโด/บ้าน (Defect Checklist)",
        stepHint: "ไล่ตรวจระบบไฟ ประปา พื้น-ผนัง และสรุปรายการแจ้งแก้ไข",
      },
      {
        slug: "electric-tou",
        stepTitle: "ประเมินค่าไฟรายเดือนและเทียบมิเตอร์ TOU",
        stepHint: "คำนวณค่าไฟตามอัตราการไฟฟ้าจริงเทียบกับเรตหอพัก",
      },
      {
        slug: "water-bill-calc",
        stepTitle: "คำนวณค่าน้ำประปาตามหน่วยที่ใช้",
        stepHint: "เช็กอัตราค่าน้ำและการคำนวณต่อเดือน",
      },
      {
        slug: "roommate-split",
        stepTitle: "หารค่าเช่า ค่าน้ำ ค่าไฟ กับรูมเมท",
        stepHint: "แบ่งสัดส่วนยุติธรรมพร้อมสรุปยอดโอนต่อคน",
      },
      {
        slug: "packing-checklist",
        stepTitle: "เช็กลิสต์จัดของย้ายเข้าหอ",
        stepHint: "เตรียมของใช้จำเป็นไม่ให้ลืมในวันขนย้าย",
      },
    ],
  },
  {
    slug: "exam-study-planner",
    title: "ชุดวางแผนอ่านหนังสือ & สอบปลายภาค",
    shortTitle: "วางแผนเรียน & สอบ",
    subtitle: "เช็กเกรดที่ต้องทำ จัดตารางอ่านหนังสือ และฝึกจำด้วยเทคนิคที่ได้ผลจริง",
    description:
      "ครบเครื่องสำหรับนักเรียนและนักศึกษาก่อนสอบมิดเทอม/ปลายภาค คำนวณ GPA เป้าหมาย หาคะแนนสอบที่ต้องทำ นับถอยหลังวันสอบ จัดตารางอ่านหนังสือ จับเวลา Pomodoro และทำ Flashcards",
    category: "work-study",
    badge: "วัยเรียน",
    estimatedMinutes: 8,
    steps: [
      {
        slug: "gpa-calc",
        stepTitle: "คำนวณเกรด GPA / GPAX ปัจจุบัน",
        stepHint: "เช็กฐานเกรดเฉลี่ยสะสมและหน่วยกิตทั้งหมด",
      },
      {
        slug: "grade-needed",
        stepTitle: "คำนวณคะแนนปลายภาคที่ต้องทำเพื่อเกรดเป้า",
        stepHint: "รู้ทันทีว่าต้องเก็บอีกกี่คะแนนเพื่อให้ถึง A หรือ B+",
      },
      {
        slug: "exam-countdown",
        stepTitle: "ตั้งเวลานับถอยหลังวันสอบแต่ละวิชา",
        stepHint: "เห็นจำนวนวันที่เหลือเพื่อจัดลำดับความสำคัญ",
      },
      {
        slug: "study-timetable",
        stepTitle: "จัดตารางอ่านหนังสือรายสัปดาห์",
        stepHint: "แบ่งเวลาอ่านแต่ละวิชาให้สมดุลไม่เทหน้าตักคืนสุดท้าย",
      },
      {
        slug: "pomodoro",
        stepTitle: "จับเวลาโฟกัสอ่านหนังสือแบบ Pomodoro",
        stepHint: "อ่าน 25 นาที พัก 5 นาที ลดอาการล้าและเพิ่มสมาธิ",
      },
      {
        slug: "cornell-notes",
        stepTitle: "จดสรุปบทเรียนแบบ Cornell Notes",
        stepHint: "แยกประเด็นคำถาม คำสำคัญ และสรุปท้ายหน้า",
      },
      {
        slug: "flashcards",
        stepTitle: "ทบทวนความจำด้วย Flashcards",
        stepHint: "ฝึกตอบคำถามซ้ำเพื่อจำศัพท์และสูตรได้แม่นยำ",
      },
    ],
  },
  {
    slug: "year-end-tax-finance",
    title: "ชุดคำนวณภาษี & วางแผนการเงินสิ้นปี",
    shortTitle: "ภาษี & การเงินสิ้นปี",
    subtitle: "เช็กฐานภาษี วางแผนลดหย่อน RMF/ThaiESG และจัดสรรโบนัสให้คุ้มค่าที่สุด",
    description:
      "รวมเครื่องมือการเงินสำหรับมนุษย์เงินเดือนช่วงปลายปีและต้นปีภาษี คำนวณภาษี ภ.ง.ด.90/91 วางแผนซื้อกองทุนลดหย่อน ประเมินกองทุนสำรองเลี้ยงชีพ คำนวณโบนัสสุทธิ และตั้งเป้าอิสรภาพการเงิน",
    category: "finance-life",
    badge: "การเงิน",
    estimatedMinutes: 10,
    steps: [
      {
        slug: "thai-tax",
        stepTitle: "คำนวณภาษีเงินได้บุคคลธรรมดา (ภ.ง.ด.90/91)",
        stepHint: "รู้ฐานภาษีปัจจุบันและยอดภาษีที่ต้องจ่ายเพิ่มหรือได้คืน",
      },
      {
        slug: "thai-esg-rmf-planner",
        stepTitle: "วางแผนโควตาลดหย่อน ThaiESG & RMF",
        stepHint: "คำนวณวงเงินลงทุนที่ซื้อได้สูงสุดโดยไม่เกินเพดานสรรพากร",
      },
      {
        slug: "pvd-fund-calc",
        stepTitle: "จำลองเงินสะสมกองทุนสำรองเลี้ยงชีพ (PVD)",
        stepHint: "ดูผลกระทบของการปรับอัตราหักสะสมต่อเงินก้อนวัยเกษียณ",
      },
      {
        slug: "net-bonus-calc",
        stepTitle: "คำนวณโบนัสสุทธิหลังหักภาษี ณ ที่จ่าย",
        stepHint: "วางแผนแบ่งโบนัสไปโปะหนี้ ลงทุน และเก็บออม",
      },
      {
        slug: "emergency-fund-calc",
        stepTitle: "เช็กเป้าหมายเงินสำรองฉุกเฉิน 6–12 เดือน",
        stepHint: "ตรวจสอบความมั่นคงทางการเงินก่อนนำเงินไปลงทุนเสี่ยง",
      },
      {
        slug: "fire-retirement-calc",
        stepTitle: "วางแผนเกษียณเร็ว (FIRE Number)",
        stepHint: "จำลองพอร์ตลงทุนระยะยาวและอายุที่บรรลุอิสรภาพทางการเงิน",
      },
    ],
  },
  {
    slug: "urgent-pdf-image",
    title: "ชุดจัดการไฟล์ PDF & รูปภาพเร่งด่วน",
    shortTitle: "จัดการ PDF & รูปภาพ",
    subtitle: "รวม แยก เซ็นชื่อ ย่อไฟล์ และล้างพิกัด GPS ในเบราว์เซอร์ 100% ไม่อัปโหลด",
    description:
      "รวมเครื่องมือไฟล์และรูปภาพที่ใช้บ่อยที่สุดในชีวิตประจำวัน จัดการเอกสาร PDF และปรับแต่งรูปภาพได้ทันทีในเครื่องโดยไม่ต้องกังวลเรื่องไฟล์รั่วไหลขึ้นเซิร์ฟเวอร์",
    category: "media-files",
    badge: "Zero Upload",
    estimatedMinutes: 5,
    steps: [
      {
        slug: "pdf-merge-split",
        stepTitle: "รวมหลายไฟล์ PDF หรือแยกเฉพาะหน้าที่ต้องการ",
        stepHint: "สลับลำดับหน้าและส่งออกเป็นไฟล์ใหม่ได้ทันที",
      },
      {
        slug: "pdf-sign",
        stepTitle: "เซ็นชื่ออิเล็กทรอนิกส์ลงบนไฟล์ PDF",
        stepHint: "วาดลายเซ็นหรือวางรูปลายเซ็นลงตำแหน่งที่ต้องการแล้วดาวน์โหลด",
      },
      {
        slug: "pdf-prep",
        stepTitle: "ย่อขนาดไฟล์ PDF ให้ส่งเมลหรืออัปโหลดผ่านง่าย",
        stepHint: "ปรับคุณภาพและความละเอียดให้พอดีกับข้อกำหนด",
      },
      {
        slug: "pdf-to-images",
        stepTitle: "แปลงหน้า PDF เป็นรูปภาพ PNG/JPG",
        stepHint: "สำหรับส่งในแชทหรือแนบในสไลด์นำเสนอ",
      },
      {
        slug: "image-converter",
        stepTitle: "แปลงไฟล์และย่อขนาดรูปภาพหลายใบพร้อมกัน",
        stepHint: "รองรับ JPG, PNG, WebP ปรับคุณภาพได้ตามต้องการ",
      },
      {
        slug: "exif-stripper",
        stepTitle: "ล้างข้อมูล EXIF และพิกัด GPS ออกจากรูปก่อนโพสต์",
        stepHint: "ปกป้องความเป็นส่วนตัวไม่ให้หลุดตำแหน่งบ้านหรือที่ทำงาน",
      },
      {
        slug: "image-cropper",
        stepTitle: "ครอปตัดสัดส่วนรูปภาพให้พอดีใช้งาน",
        stepHint: "รองรับสัดส่วน 1:1, 4:3, 16:9 และปรับอิสระ",
      },
    ],
  },
  {
    slug: "freelance-starter",
    title: "ชุดเริ่มต้นงานฟรีแลนซ์ & ออกเอกสารลูกค้า",
    shortTitle: "ฟรีแลนซ์ & ออกบิล",
    subtitle: "ตั้งราคาค่าแรง ทำสัญญาจ้าง ออกใบแจ้งหนี้ หัก ณ ที่จ่าย และรับโอนพร้อมเพย์",
    description:
      "รวมเครื่องมือครบวงจรสำหรับฟรีแลนซ์และเจ้าของธุรกิจรายย่อย ตั้งแต่คิดเรตค่าแรงต่อชั่วโมง ร่างสัญญาจ้าง ออกใบแจ้งหนี้/ใบเสร็จ คำนวณภาษีหัก ณ ที่จ่าย 3% และ VAT 7% จนถึงสร้าง QR พร้อมเพย์",
    category: "work-study",
    badge: "ฟรีแลนซ์",
    estimatedMinutes: 10,
    steps: [
      {
        slug: "freelance-hourly-rate",
        stepTitle: "คำนวณเรตค่าแรงฟรีแลนซ์ที่คุ้มต้นทุน",
        stepHint: "คำนวณจากรายได้เป้าหมาย วันหยุด และค่าใช้จ่ายแฝง",
      },
      {
        slug: "freelance-contract-maker",
        stepTitle: "สร้างร่างสัญญาจ้างงานฟรีแลนซ์",
        stepHint: "ระบุขอบเขตงาน งวดชำระเงิน และสิทธิ์แก้ไขงานชัดเจน",
      },
      {
        slug: "invoice-maker",
        stepTitle: "ออกใบเสนอราคา / ใบแจ้งหนี้ (Invoice)",
        stepHint: "กรอกรายการงาน คำนวณยอดรวม และสั่งพิมพ์เป็น PDF ได้ทันที",
      },
      {
        slug: "wht-calc",
        stepTitle: "คำนวณภาษีหัก ณ ที่จ่าย 3% (WHT)",
        stepHint: "เช็กยอดเงินโอนจริงและยอดภาษีที่ลูกค้าต้องออกใบ 50 ทวิ",
      },
      {
        slug: "vat-calc",
        stepTitle: "คำนวณบวก/ถอด VAT 7%",
        stepHint: "รองรับกรณีจดทะเบียนภาษีมูลค่าเพิ่มหรือเทียบราคาก่อน/รวม VAT",
      },
      {
        slug: "receipt-maker",
        stepTitle: "ออกใบเสร็จรับเงินส่งลูกค้า",
        stepHint: "สร้างใบเสร็จพร้อมเลขที่เอกสารและสรุปยอดเงินภาษาไทย",
      },
      {
        slug: "promptpay-split",
        stepTitle: "สร้าง QR Code พร้อมเพย์ระบุยอดโอนแม่นยำ",
        stepHint: "ลูกค้าสแกนจ่ายได้ทันทีไม่ผิดยอด",
      },
    ],
  },
];

export function getCollectionBySlug(slug: string): ToolCollection | undefined {
  return TOOL_COLLECTIONS.find((c) => c.slug === slug);
}
