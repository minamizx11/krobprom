export interface ChecklistItem {
  id: string;
  label: string;
  detail?: string;
  condition?: "always" | "proxy" | "under20";
  required: boolean;
}

export interface OfficialLink {
  label: string;
  agency: string;
  url: string;
}

export interface ErrandChecklist {
  id: "passport" | "driver-license" | "car-transfer" | "house-registration";
  title: string;
  subtitle: string;
  estimatedFee: string;
  estimatedTime: string;
  supportsProxy: boolean;
  proxyNote?: string;
  supportsUnder20: boolean;
  under20Note?: string;
  tips: string[];
  items: ChecklistItem[];
  officialLinks: OfficialLink[];
}

export const ERRAND_CHECKLISTS: ErrandChecklist[] = [
  {
    id: "passport",
    title: "ทำหนังสือเดินทาง (พาสปอร์ต)",
    subtitle: "ทำเล่มใหม่หรือต่ออายุหนังสือเดินทางบุคคลทั่วไป (5 ปี / 10 ปี)",
    estimatedFee: "1,000 บาท (5 ปี) หรือ 1,500 บาท (10 ปี) + ค่าส่ง EMS 40 บาท",
    estimatedTime: "ประมาณ 15–30 นาที (หากจองคิวล่วงหน้า)",
    supportsProxy: false,
    proxyNote:
      "การทำพาสปอร์ตต้องมายื่นด้วยตนเองเท่านั้น เนื่องจากต้องเก็บข้อมูลชีวมาตร (สแกนใบหน้าและม่านตา) ไม่สามารถมอบอำนาจได้",
    supportsUnder20: true,
    under20Note:
      "ผู้เยาว์อายุต่ำกว่า 20 ปีบริบูรณ์ ต้องได้รับความยินยอมจากบิดาและมารดา (หรือผู้มีอำนาจปกครองตามกฎหมาย)",
    tips: [
      "จองคิวออนไลน์ล่วงหน้าผ่านระบบ QPassport เพื่อลดเวลารอคิว",
      "ผู้ที่มีอายุต่ำกว่า 20 ปี สามารถทำได้เฉพาะเล่มอายุไม่เกิน 5 ปี",
      "หากเคยเปลี่ยนชื่อ-นามสกุล ให้เตรียมใบเปลี่ยนชื่อ-นามสกุลฉบับจริงไปด้วย",
    ],
    items: [
      {
        id: "pp-idcard",
        label: "บัตรประจำตัวประชาชนฉบับจริง (ที่ยังไม่หมดอายุ)",
        detail: "กรณีผู้เยาว์อายุต่ำกว่า 15 ปี ใช้สูติบัตรฉบับจริง หรือบัตรประชาชนเด็ก",
        condition: "always",
        required: true,
      },
      {
        id: "pp-old",
        label: "หนังสือเดินทางเล่มเดิม (กรณีเคยมีและยังไม่หมดอายุ)",
        detail: "เพื่อนำมายกเลิกเล่มเดิมและโอนย้ายข้อมูลที่จำเป็น",
        condition: "always",
        required: false,
      },
      {
        id: "pp-namechange",
        label: "ใบเปลี่ยนชื่อ / นามสกุล หรือทะเบียนสมรส (ฉบับจริง)",
        detail: "เฉพาะกรณีข้อมูลชื่อ-นามสกุลไม่ตรงกับหนังสือเดินทางเล่มเดิม",
        condition: "always",
        required: false,
      },
      {
        id: "pp-queue",
        label: "หลักฐานการจองคิวออนไลน์ (QR Code) หรือเตรียมไป Walk-in",
        detail: "เช็กสาขาที่เปิดให้บริการตู้ Kiosk หรือเคาน์เตอร์ล่วงหน้า",
        condition: "always",
        required: false,
      },
      {
        id: "pp-u20-parents",
        label: "บิดาและมารดามาลงนามยินยอมพร้อมบัตรประชาชนฉบับจริงทั้งสองท่าน",
        detail:
          "หากฝ่ายใดมาไม่ได้ ต้องมีหนังสือยินยอมให้ผู้เยาว์เดินทางไปต่างประเทศที่ออกโดยอำเภอ/เขต",
        condition: "under20",
        required: true,
      },
      {
        id: "pp-u20-birth",
        label: "สูติบัตรฉบับจริง หรือสำเนาทะเบียนบ้านของบุตร",
        detail: "เพื่อยืนยันความสัมพันธ์บิดา-มารดาและบุตร",
        condition: "under20",
        required: true,
      },
      {
        id: "pp-u20-custody",
        label: "หลักฐานอำนาจปกครองบุตร (กรณีบิดามารดาหย่าร้าง/ไม่จดทะเบียนสมรส)",
        detail: "เช่น ใบสำคัญการหย่าพร้อมบันทึกข้อตกลง (คร.6) หรือคำสั่งศาล",
        condition: "under20",
        required: false,
      },
    ],
    officialLinks: [
      {
        label: "จองคิวทำพาสปอร์ตออนไลน์ (QPassport)",
        agency: "กรมการกงสุล กระทรวงการต่างประเทศ",
        url: "https://www.qpassport.in.th/",
      },
      {
        label: "ข้อมูลเอกสารและอัตราค่าธรรมเนียม",
        agency: "กรมการกงสุล กระทรวงการต่างประเทศ",
        url: "https://consular.mfa.go.th/",
      },
    ],
  },
  {
    id: "driver-license",
    title: "ต่อใบอนุญาตขับขี่ (5 ปี เป็น 5 ปี)",
    subtitle: "ต่ออายุใบขับขี่รถยนต์หรือรถจักรยานยนต์ส่วนบุคคล",
    estimatedFee: "รถยนต์ 505 บาท / รถจักรยานยนต์ 255 บาท",
    estimatedTime: "ประมาณ 1–2 ชั่วโมง (เมื่ออบรมออนไลน์ล่วงหน้าแล้ว)",
    supportsProxy: false,
    proxyNote:
      "การต่อใบขับขี่ต้องไปดำเนินการด้วยตนเอง เนื่องจากต้องทดสอบสมรรถภาพร่างกาย (ตาบอดสี สายตา ปฏิกิริยาเบรก) และถ่ายรูปบัตรใหม่",
    supportsUnder20: true,
    under20Note:
      "ใบขับขี่ 5 ปี ผู้ขอต่ออายุต้องผ่านการถือใบขับขี่ชั่วคราว 2 ปีมาก่อนและมีอายุครบตามเกณฑ์ประเภทใบอนุญาต",
    tips: [
      "อบรมต่ออายุใบขับขี่ออนไลน์ล่วงหน้าผ่าน DLT e-Learning เพื่อลดเวลาที่สำนักงานขนส่ง",
      "ใบรับรองแพทย์ต้องออกไม่เกิน 1 เดือนก่อนวันยื่นคำขอ และเป็นแบบมาตรฐานแพทยสภา",
      "สามารถต่ออายุล่วงหน้าได้สูงสุด 6 เดือนก่อนวันหมดอายุ",
    ],
    items: [
      {
        id: "dl-idcard",
        label: "บัตรประจำตัวประชาชนฉบับจริง",
        condition: "always",
        required: true,
      },
      {
        id: "dl-old",
        label: "ใบอนุญาตขับขี่ฉบับเดิม",
        condition: "always",
        required: true,
      },
      {
        id: "dl-medical",
        label: "ใบรับรองแพทย์ (อายุไม่เกิน 1 เดือน)",
        detail: "แบบฟอร์มมาตรฐานแพทยสภา ระบุว่าไม่มีโรคต้องห้ามในการขับรถ",
        condition: "always",
        required: true,
      },
      {
        id: "dl-elearning",
        label: "หลักฐานผ่านการอบรมออนไลน์ (QR Code จาก DLT e-Learning)",
        detail: "บันทึกภาพหน้าจอผลการอบรม (มีอายุ 6 เดือนนับจากวันอบรม)",
        condition: "always",
        required: true,
      },
      {
        id: "dl-queue",
        label: "หลักฐานการจองคิวผ่านแอป DLT Smart Queue",
        detail: "บางสำนักงานรองรับ Walk-in แต่แนะนำให้จองคิวล่วงหน้า",
        condition: "always",
        required: false,
      },
      {
        id: "dl-u20-check",
        label: "ตรวจสอบเงื่อนไขอายุขั้นต่ำตามประเภทรถ",
        detail: "รถยนต์ส่วนบุคคลต้องอายุครบ 18 ปีบริบูรณ์ขึ้นไป",
        condition: "under20",
        required: true,
      },
    ],
    officialLinks: [
      {
        label: "อบรมใบขับขี่ออนไลน์ (DLT e-Learning)",
        agency: "กรมการขนส่งทางบก",
        url: "https://www.dlt-elearning.com/",
      },
      {
        label: "เว็บไซต์กรมการขนส่งทางบก",
        agency: "กรมการขนส่งทางบก",
        url: "https://www.dlt.go.th/",
      },
    ],
  },
  {
    id: "car-transfer",
    title: "โอนกรรมสิทธิ์รถยนต์ (โอนตรง / โอนลอย)",
    subtitle: "จดทะเบียนโอนเปลี่ยนชื่อเจ้าของรถที่สำนักงานขนส่ง",
    estimatedFee: "ค่าคำขอ 5 บาท + ค่าโอน 100 บาท + อากรแสตมป์ 500 บาท ต่อราคาประเมินแสนละ 100,000 บาท",
    estimatedTime: "ประมาณ 1–3 ชั่วโมง (รวมตรวจสภาพรถที่ขนส่ง)",
    supportsProxy: true,
    proxyNote:
      "สามารถมอบอำนาจให้ผู้อื่นดำเนินการแทนได้ โดยต้องติดอากรแสตมป์ 10 บาทในหนังสือมอบอำนาจ และแนบสำเนาบัตรประชาชนที่รับรองสำเนาถูกต้อง",
    supportsUnder20: true,
    under20Note:
      "ผู้เยาว์อายุต่ำกว่า 20 ปีในการทำนิติกรรมซื้อขาย/โอนรถ ควรมีหนังสือยินยอมจากผู้แทนโดยชอบธรรม (บิดา/มารดา)",
    tips: [
      "การโอนกรรมสิทธิ์ต้องนำรถไปตรวจสภาพที่สำนักงานขนส่ง (ยกเว้นบางกรณีตามเงื่อนไขกรมขนส่ง)",
      "ควรขีดคร่อมสำเนาบัตรประชาชนทุกใบว่า 'ใช้สำหรับโอนรถยนต์ทะเบียน ... เท่านั้น'",
      "ต้องดำเนินการโอนภายใน 15 วันนับจากวันลงนามในสัญญาซื้อขาย เพื่อเลี่ยงค่าปรับ",
    ],
    items: [
      {
        id: "ct-book",
        label: "เล่มทะเบียนรถฉบับจริง (สมุดคู่มือจดทะเบียนรถ)",
        condition: "always",
        required: true,
      },
      {
        id: "ct-transfer-form",
        label: "แบบคำขอโอนและรับโอน (ลงลายมือชื่อผู้โอนและผู้รับโอนครบถ้วน)",
        condition: "always",
        required: true,
      },
      {
        id: "ct-contract",
        label: "สัญญาซื้อขาย / ใบเสร็จรับเงิน / ใบกำกับภาษี",
        condition: "always",
        required: true,
      },
      {
        id: "ct-id-both",
        label: "สำเนาบัตรประชาชนผู้โอนและผู้รับโอน (รับรองสำเนาถูกต้อง)",
        detail: "แนะนำใช้เครื่องมือ 'พร้อมยื่น' ขีดคร่อมสำเนาบัตรให้ชัดเจนก่อนยื่น",
        condition: "always",
        required: true,
      },
      {
        id: "ct-car",
        label: "นำรถยนต์คันที่โอนเข้าตรวจสภาพที่สำนักงานขนส่ง",
        detail: "ตรวจสอบเลขตัวถังและเลขเครื่องยนต์ให้ตรงกับเล่มทะเบียน",
        condition: "always",
        required: true,
      },
      {
        id: "ct-proxy-doc",
        label: "หนังสือมอบอำนาจ (ติดอากรแสตมป์ 10 บาท)",
        detail: "ระบุรายละเอียดการมอบอำนาจโอนรถและเลขทะเบียนให้ชัดเจน",
        condition: "proxy",
        required: true,
      },
      {
        id: "ct-proxy-id",
        label: "บัตรประชาชนฉบับจริงและสำเนาของผู้รับมอบอำนาจ",
        condition: "proxy",
        required: true,
      },
      {
        id: "ct-u20-consent",
        label: "หนังสือยินยอมจากบิดา/มารดา หรือผู้แทนโดยชอบธรรม พร้อมสำเนาบัตร",
        condition: "under20",
        required: true,
      },
    ],
    officialLinks: [
      {
        label: "คู่มือบริการโอนเปลี่ยนเจ้าของรถ",
        agency: "กรมการขนส่งทางบก",
        url: "https://www.dlt.go.th/",
      },
    ],
  },
  {
    id: "house-registration",
    title: "แจ้งย้ายทะเบียนบ้าน (ย้ายปลายทาง)",
    subtitle: "แจ้งย้ายเข้า-ออกทะเบียนบ้านที่สำนักทะเบียนอำเภอหรือสำนักงานเขต",
    estimatedFee: "ค่าธรรมเนียมแจ้งย้ายปลายทาง 20 บาท",
    estimatedTime: "ประมาณ 15–30 นาที",
    supportsProxy: true,
    proxyNote:
      "เจ้าบ้านหรือผู้ย้ายสามารถมอบอำนาจได้ โดยต้องเตรียมหนังสือมอบอำนาจพร้อมสำเนาบัตรประชาชนรับรองสำเนาถูกต้อง",
    supportsUnder20: true,
    under20Note:
      "กรณีผู้ย้ายเป็นผู้เยาว์อายุต่ำกว่า 20 ปี บิดา มารดา หรือผู้ปกครองสามารถดำเนินการแจ้งย้ายแทนได้",
    tips: [
      "ปัจจุบันสามารถแจ้งย้ายทะเบียนบ้านแบบดิจิทัลผ่านแอป ThaID (ไทยดี) ได้ในหลายกรณีโดยไม่ต้องเดินทาง",
      "การแจ้งย้ายปลายทางสะดวกที่สุด เพราะยื่นที่อำเภอ/เขตของบ้านที่จะย้ายเข้าได้เลยโดยไม่ต้องกลับไปบ้านเดิม",
    ],
    items: [
      {
        id: "hr-id-mover",
        label: "บัตรประจำตัวประชาชนฉบับจริงของผู้แจ้งย้าย",
        condition: "always",
        required: true,
      },
      {
        id: "hr-book-dest",
        label: "เล่มทะเบียนบ้านฉบับเจ้าบ้าน (บ้านที่ต้องการย้ายเข้า)",
        condition: "always",
        required: true,
      },
      {
        id: "hr-host-id",
        label: "บัตรประชาชนฉบับจริงของเจ้าบ้านที่จะย้ายเข้า (กรณีเจ้าบ้านมาด้วยตนเอง)",
        detail: "หากเจ้าบ้านไม่มา ต้องมีหนังสือยินยอมจากเจ้าบ้านพร้อมสำเนาบัตรประชาชน",
        condition: "always",
        required: true,
      },
      {
        id: "hr-proxy-doc",
        label: "หนังสือมอบอำนาจจากผู้ย้าย และ/หรือ หนังสือยินยอมจากเจ้าบ้าน",
        detail: "ลงลายมือชื่อพร้อมแนบสำเนาบัตรประชาชนรับรองสำเนาถูกต้อง",
        condition: "proxy",
        required: true,
      },
      {
        id: "hr-proxy-id",
        label: "บัตรประจำตัวประชาชนฉบับจริงของผู้รับมอบอำนาจ",
        condition: "proxy",
        required: true,
      },
      {
        id: "hr-u20-guardian",
        label: "บัตรประชาชนบิดา/มารดา หรือผู้ปกครอง และสูติบัตร/หลักฐานความสัมพันธ์",
        condition: "under20",
        required: true,
      },
    ],
    officialLinks: [
      {
        label: "ระบบทะเบียนราษฎร & แอป ThaID",
        agency: "สำนักบริหารการทะเบียน กรมการปกครอง",
        url: "https://www.bora.dopa.go.th/",
      },
    ],
  },
];
