import {
  TOOLS,
  TOOL_CATEGORIES,
  type ToolCategory,
  type ToolItem,
} from "@/data/tools";

export interface ToolFaqItem {
  question: string;
  answer: string;
}

const CATEGORY_LABEL_MAP: Record<ToolCategory, string> = Object.fromEntries(
  TOOL_CATEGORIES.map((c) => [c.id, c.label])
) as Record<ToolCategory, string>;

const CATEGORY_ADVICE: Record<ToolCategory, string> = {
  "docs-gov":
    "แนะนำให้ตรวจสอบรูปแบบและรายการเอกสารกับหน่วยงานปลายทางอีกครั้งก่อนยื่นจริง และควรขีดคร่อมระบุวัตถุประสงค์พร้อมวันที่ พ.ศ. ให้ชัดเจนทุกครั้งที่ใช้สำเนาเอกสารส่วนตัว",
  "rights-consumer":
    "ข้อมูลในเครื่องมือนี้เป็นแนวทางและเกณฑ์อ้างอิงเบื้องต้นตามกฎหมายและประกาศทั่วไป หากมีข้อพิพาทหรือกรณีเฉพาะควรเก็บหลักฐานและสอบถามหน่วยงานที่เกี่ยวข้องโดยตรง เช่น สคบ. หรือสำนักงานประกันสังคม",
  "finance-life":
    "ตัวเลขที่ได้เป็นการคำนวณประมาณการตามสูตรมาตรฐานเพื่อช่วยวางแผนเบื้องต้น ยอดจริงอาจแตกต่างเล็กน้อยตามเงื่อนไข ดอกเบี้ย หรือค่าธรรมเนียมของแต่ละสถาบันการเงินและหน่วยงาน",
  "media-files":
    "เนื่องจากทุกขั้นตอนประมวลผลบนเบราว์เซอร์ในเครื่องของคุณโดยตรง ความเร็วและขนาดไฟล์สูงสุดที่รองรับจะขึ้นอยู่กับหน่วยความจำ (RAM) ของอุปกรณ์ และไม่ต้องกังวลเรื่องไฟล์ส่วนตัวรั่วไหล",
  "work-study":
    "คุณสามารถคัดลอกผลลัพธ์ ดาวน์โหลด หรือนำไปใช้งานต่อในเอกสาร รายงาน งานวิจัย และการวางแผนประจำวันได้ทันทีโดยไม่ติดลายน้ำหรือจำกัดจำนวนครั้ง",
};

const CUSTOM_TOOL_FAQS: Partial<Record<string, ToolFaqItem[]>> = {
  watermark: [
    {
      question: "ขีดคร่อมสำเนาบัตรประชาชนอย่างไรให้ปลอดภัยตามหลัก PDPA?",
      answer:
        "ควรลากเส้นขีดคร่อมคู่ขนานทับบริเวณรูปถ่ายหรือข้อมูลสำคัญโดยไม่บังใบหน้าและเลขบัตรจนอ่านไม่ได้ พร้อมระบุข้อความว่า \"ใช้สำหรับ...เท่านั้น\" ระบุวันที่ พ.ศ. และลงลายมือชื่อรับรองสำเนาถูกต้อง เพื่อป้องกันการนำสำเนาไปใช้ซ้ำในเรื่องอื่น",
    },
    {
      question: "รูปบัตรประชาชนที่อัปโหลดเข้าเครื่องมือนี้ถูกส่งไปเก็บที่เซิร์ฟเวอร์ไหม?",
      answer:
        "ไม่มีการส่งไฟล์ออกนอกเครื่อง 100% ทุกขั้นตอนการวาดเส้นขีดคร่อม ใส่ลายน้ำ และแปลงเป็นโหมดขาว-ดำทำงานบน HTML5 Canvas ภายในเบราว์เซอร์ของคุณเอง และมีบัตรตัวอย่างให้ทดลองใช้งานก่อนได้",
    },
  ],
  "id-photo": [
    {
      question: "จัดรูปติดบัตร 1 นิ้ว / 2 นิ้ว ลงกระดาษ 4x6 นิ้ว แล้วเอาไปอัดร้านได้เลยไหม?",
      answer:
        "ได้ทันทีครับ เครื่องมือจัดสัดส่วนเป็นขนาดมาตรฐาน 4x6 นิ้ว (ความละเอียด 300 DPI) พร้อมเส้นประสำหรับตัดแบ่ง สามารถเซฟไฟล์ PNG/JPG แล้วส่งอัดตามร้านถ่ายรูปหรือร้านสะดวกซื้อในราคาใบละไม่กี่บาทได้เลย",
    },
  ],
  "yamane-sample-size": [
    {
      question: "สูตร Taro Yamane (1973) ใช้คำนวณกลุ่มตัวอย่างงานวิจัยอย่างไร?",
      answer:
        "ใช้สูตร n = N / (1 + N × e²) โดย N คือจำนวนประชากรทั้งหมด และ e คือระดับความคลาดเคลื่อนที่ยอมรับได้ (นิยมใช้ 0.05 สำหรับความเชื่อมั่น 95%) เครื่องมือจะคำนวณขนาดกลุ่มตัวอย่างขั้นต่ำและช่วยปัดเศษขึ้นให้พร้อมนำไปเขียนในบทที่ 3 ของงานวิจัย",
    },
  ],
  "severance-calc": [
    {
      question: "ถูกเลิกจ้างโดยไม่มีความผิด ได้รับค่าชดเชยกี่เดือนตามกฎหมายแรงงาน?",
      answer:
        "ตาม พ.ร.บ.คุ้มครองแรงงาน มาตรา 118 อัตราค่าชดเชยขึ้นอยู่กับอายุงาน ตั้งแต่ 30 วัน (อายุงาน 120 วัน–ไม่ถึง 1 ปี) ไปจนถึงสูงสุด 400 วัน (อายุงานตั้งแต่ 20 ปีขึ้นไป) โดยยังไม่รวมสินจ้างแทนการบอกกล่าวล่วงหน้าหากไม่ได้แจ้งล่วงหน้า 1 งวดค่าจ้าง",
    },
  ],
  "sso-pension": [
    {
      question: "ส่งประกันสังคม ม.33 ครบ 15 ปี (180 เดือน) จะได้เงินบำนาญชราภาพเดือนละเท่าไหร่?",
      answer:
        "ผู้ประกันตนที่ส่งเงินสมทบครบ 180 เดือนและอายุครบ 55 ปีบริบูรณ์ (สิ้นสุดความเป็นผู้ประกันตน) จะได้รับบำนาญชราภาพ 20% ของค่าจ้างเฉลี่ย 60 เดือนสุดท้าย และหากส่งเกิน 180 เดือน จะบวกเพิ่มอีก 1.5% ต่อทุกๆ 12 เดือนที่ส่งเพิ่ม",
    },
  ],
  "dorm-contract": [
    {
      question: "สัญญาเช่าหอพักแบบไหนที่ถือว่าเอาเปรียบผู้เช่าตามประกาศ สคบ.?",
      answer:
        "ตามประกาศ สคบ. เรื่องธุรกิจการให้เช่าอาคารเพื่ออยู่อาศัย ห้ามเรียกเก็บเงินประกันและค่าเช่าล่วงหน้ารวมกันเกิน 3 เดือน ห้ามคิดค่าน้ำค่าไฟเกินอัตราที่การไฟฟ้า/การประปาเรียกเก็บจริง (กรณีเข้าข่ายผู้ประกอบธุรกิจ) และต้องคืนเงินประกันทันทีหรือภายใน 7 วันหลังตรวจสอบความเสียหาย",
    },
  ],
  "electric-tou": [
    {
      question: "มิเตอร์ไฟ TOU คุ้มกว่ามิเตอร์ปกติเมื่อไหร่?",
      answer:
        "มิเตอร์ TOU จะคิดค่าไฟถูกมากในช่วง Off-Peak (22:00–09:00 น. วันจันทร์–ศุกร์ และตลอดทั้งวันเสาร์–อาทิตย์ รวมถึงวันหยุดราชการ) จึงมักคุ้มกว่ามากสำหรับบ้านที่ชาร์จรถ EV หรือเปิดแอร์ตอนกลางคืนและอยู่บ้านช่วงวันหยุดเป็นหลัก",
    },
  ],
  "student-loan-calc": [
    {
      question: "กยศ. เริ่มผ่อนชำระคืนเมื่อไหร่ และคิดดอกเบี้ยอย่างไร?",
      answer:
        "ผู้กู้ กยศ. มีระยะเวลาปลอดหนี้ 2 ปีหลังสำเร็จการศึกษา จากนั้นจึงเริ่มผ่อนชำระรายปีตามตารางอัตราส่วน (สูงสุด 15 ปี) โดยมีอัตราดอกเบี้ยไม่เกิน 1% ต่อปีและเบี้ยปรับลดลงตามกฎหมาย กยศ. ฉบับปรับปรุง",
    },
  ],
};

const TOOL_INDEX_MAP: ReadonlyMap<string, number> = new Map(
  TOOLS.map((t, index) => [t.id, index])
);

const TOOL_BY_HREF_MAP: ReadonlyMap<string, ToolItem> = new Map(
  TOOLS.map((t) => [t.href, t])
);

const TOOL_NORMALIZED_KEYWORDS: ReadonlyMap<string, string[]> = new Map(
  TOOLS.map((t) => [
    t.id,
    t.keywords.map((k) => k.trim().toLowerCase()).filter(Boolean),
  ])
);

export function getCategoryLabel(category: ToolCategory): string {
  return CATEGORY_LABEL_MAP[category] ?? "เครื่องมือทั่วไป";
}

export function getToolByPathname(pathname: string | null | undefined): ToolItem | undefined {
  if (!pathname) return undefined;
  const normalized = pathname.replace(/\/+$/, "");
  return TOOL_BY_HREF_MAP.get(normalized);
}

/**
 * Deterministic related-tools selector for internal linking (SEO + UX).
 * Avoids randomness so SSG/SSR HTML matches client hydration identically.
 */
export function getRelatedTools(currentTool: ToolItem, limit = 6): ToolItem[] {
  const currentIndex = TOOL_INDEX_MAP.get(currentTool.id) ?? -1;
  const currentKeywords = new Set(
    TOOL_NORMALIZED_KEYWORDS.get(currentTool.id) ??
      currentTool.keywords.map((k) => k.trim().toLowerCase()).filter(Boolean)
  );
  const currentLongKeywords = [...currentKeywords].filter((k) => k.length >= 3);
  const total = TOOLS.length;

  const scored: Array<{ candidate: ToolItem; score: number; cyclicDistance: number }> = [];

  for (let candidateIndex = 0; candidateIndex < total; candidateIndex++) {
    const candidate = TOOLS[candidateIndex];
    if (candidate.id === currentTool.id) continue;

    let score = candidate.category === currentTool.category ? 10 : 0;
    const candidateKeywords = TOOL_NORMALIZED_KEYWORDS.get(candidate.id) ?? [];

    for (let i = 0; i < candidateKeywords.length; i++) {
      const normalizedKw = candidateKeywords[i];
      if (currentKeywords.has(normalizedKw)) {
        score += 6;
      } else if (normalizedKw.length >= 3) {
        for (let j = 0; j < currentLongKeywords.length; j++) {
          const ckw = currentLongKeywords[j];
          if (normalizedKw.includes(ckw) || ckw.includes(normalizedKw)) {
            score += 3;
            break;
          }
        }
      }
    }

    // Cyclic forward distance ensures every tool links to distinct neighbors
    // rather than all pages only linking to the first 6 items in each category.
    const cyclicDistance =
      currentIndex >= 0
        ? (candidateIndex - currentIndex + total) % total
        : candidateIndex;

    scored.push({ candidate, score, cyclicDistance });
  }

  scored.sort((a, b) => {
    if (b.score !== a.score) return b.score - a.score;
    return a.cyclicDistance - b.cyclicDistance;
  });

  return scored.slice(0, Math.max(0, limit)).map((item) => item.candidate);
}

/**
 * Builds natural Thai SEO FAQs for any tool page (custom flagship Q&As + tailored defaults).
 */
export function getToolFaqs(tool: ToolItem): ToolFaqItem[] {
  const custom = CUSTOM_TOOL_FAQS[tool.slug] ?? [];
  const highlightsText =
    tool.highlights.length > 0
      ? ` จุดเด่นหลักได้แก่ ${tool.highlights.join(" • ")}`
      : "";

  const defaults: ToolFaqItem[] = [
    {
      question: `${tool.shortName} ใช้ทำอะไรได้บ้าง?`,
      answer: `${tool.tagline} — ${tool.description}${highlightsText}`,
    },
    {
      question: `ใช้งาน${tool.shortName}ปลอดภัยไหม มีการอัปโหลดไฟล์หรือเก็บข้อมูลส่วนตัวหรือไม่?`,
      answer:
        "ปลอดภัย 100% ครับ เครื่องมือนี้ประมวลผลแบบ Client-side ภายในเบราว์เซอร์บนอุปกรณ์ของคุณโดยตรง ไม่มีการอัปโหลดไฟล์ รูปภาพ หรือข้อมูลส่วนตัวขึ้นเซิร์ฟเวอร์ภายนอก จึงสอดคล้องกับหลักคุ้มครองข้อมูลส่วนบุคคล (PDPA)",
    },
    {
      question: `ใช้งาน${tool.shortName}ฟรีไหม รองรับมือถือหรือเปล่า?`,
      answer:
        "ใช้งานฟรี 100% ไม่ต้องสมัครสมาชิก ไม่ต้องล็อกอิน และไม่ติดลายน้ำโฆษณา รองรับทั้งมือถือ (iOS / Android) แท็บเล็ต และคอมพิวเตอร์ รวมถึงสามารถติดตั้งเป็นแอปบนหน้าจอหลัก (PWA) เพื่อเรียกใช้งานซ้ำได้ทันที",
    },
    {
      question: `มีข้อควรรู้ก่อนนำผลลัพธ์จาก${tool.shortName}ไปใช้งานจริงไหม?`,
      answer: CATEGORY_ADVICE[tool.category],
    },
  ];

  // Combine custom flagship Q&As first, then fill with non-duplicate default Q&As (4 total max 5)
  const merged = [...custom];
  for (const faq of defaults) {
    if (merged.length >= 4) break;
    // Skip generic privacy FAQ if custom already covers server/upload safety
    if (
      custom.some((c) => c.question.includes("เซิร์ฟเวอร์") || c.question.includes("อัปโหลด")) &&
      faq.question.includes("อัปโหลดไฟล์")
    ) {
      continue;
    }
    merged.push(faq);
  }

  return merged;
}

/**
 * Generates Schema.org JSON-LD (@graph: WebApplication + BreadcrumbList + FAQPage)
 * for rich Google Search snippets.
 */
export function buildToolJsonLd(
  tool: ToolItem,
  faqs: ToolFaqItem[],
  siteUrl: string
) {
  const cleanSiteUrl = siteUrl.replace(/\/+$/, "");
  const pageUrl = `${cleanSiteUrl}${tool.href}`;

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebApplication",
        name: `${tool.name} — KrobProm (ครบพร้อม)`,
        alternateName: tool.shortName,
        url: pageUrl,
        description: tool.description,
        applicationCategory: "UtilitiesApplication",
        operatingSystem: "Any",
        inLanguage: "th",
        isAccessibleForFree: true,
        offers: {
          "@type": "Offer",
          price: "0",
          priceCurrency: "THB",
        },
        publisher: {
          "@type": "Organization",
          name: "KrobProm (ครบพร้อม)",
          url: cleanSiteUrl,
        },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "หน้าหลัก",
            item: `${cleanSiteUrl}/`,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: getCategoryLabel(tool.category),
            item: `${cleanSiteUrl}/`,
          },
          {
            "@type": "ListItem",
            position: 3,
            name: tool.name,
            item: pageUrl,
          },
        ],
      },
      {
        "@type": "FAQPage",
        mainEntity: faqs.map((faq) => ({
          "@type": "Question",
          name: faq.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: faq.answer,
          },
        })),
      },
    ],
  };
}

export const HOME_FAQS: ToolFaqItem[] = [
  {
    question: "KrobProm (ครบพร้อม) คืออะไร ใช้งานฟรีจริงไหม?",
    answer: `KrobProm (ครบพร้อม) คือศูนย์รวม ${TOOLS.length} เครื่องมือออนไลน์ฟรีสำหรับคนไทย ครอบคลุมตั้งแต่การขีดคร่อมสำเนาบัตรประชาชน จัดรูปติดบัตร 4x6 จัดการไฟล์ PDF และรูปภาพ คำนวณภาษี-เงินเดือน-ค่าไฟ TOU เช็กสิทธิประกันสังคม ไปจนถึงเครื่องมือวิจัยและเรียนออนไลน์ ใช้งานได้ฟรี 100% ไม่มีค่าใช้จ่ายแอบแฝง`,
  },
  {
    question: "ทำไม KrobProm ถึงปลอดภัยกว่าเว็บแปลงไฟล์หรือขีดคร่อมบัตรทั่วไป?",
    answer:
      "เพราะทุกเครื่องมือถูกออกแบบให้ประมวลผลแบบ Client-side 100% (Zero Upload) ภายในเบราว์เซอร์บนอุปกรณ์ของคุณเอง ไม่มีการส่งรูปบัตรประชาชน ไฟล์ PDF หรือข้อมูลส่วนตัวขึ้นเซิร์ฟเวอร์ภายนอก จึงลดความเสี่ยงข้อมูลรั่วไหลและสอดคล้องกับหลัก PDPA",
  },
  {
    question: "ต้องสมัครสมาชิกหรือดาวน์โหลดโปรแกรมก่อนใช้งานไหม?",
    answer:
      "ไม่ต้องสมัครสมาชิก ไม่ต้องล็อกอิน และไม่ต้องติดตั้งโปรแกรมเสริม เปิดเบราว์เซอร์บนคอมพิวเตอร์หรือมือถือแล้วใช้งานได้ทันทีทุกเครื่องมือ พร้อมรองรับการปักหมุดเครื่องมือที่ใช้บ่อยและประวัติใช้งานล่าสุดในเครื่องของคุณเอง",
  },
  {
    question: "สามารถติดตั้งเป็นแอปบนมือถือหรือใช้งานแบบ PWA ได้ไหม?",
    answer:
      "ได้ครับ เว็บไซต์รองรับมาตรฐาน PWA (Progressive Web App) สามารถกดปุ่มติดตั้ง (Install) หรือเพิ่มลงหน้าจอหลักบน Chrome, Edge และ Safari เพื่อเปิดใช้งานได้รวดเร็วเหมือนแอปในเครื่อง",
  },
];

/**
 * Generates Schema.org JSON-LD for the Home Page:
 * WebSite (with SearchAction), Organization, ItemList, and FAQPage.
 */
export function buildHomeJsonLd(siteUrl: string) {
  const cleanSiteUrl = siteUrl.replace(/\/+$/, "");

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${cleanSiteUrl}/#website`,
        name: "KrobProm (ครบพร้อม)",
        alternateName: ["ครบพร้อม", "KrobProm"],
        url: `${cleanSiteUrl}/`,
        inLanguage: "th",
        description: `รวม ${TOOLS.length} เครื่องมือเอกสาร ราชการ สิทธิคนไทย การเงิน PDF รูปภาพ และการเรียนแบบ Client-side 100% ฟรีและไม่อัปโหลดไฟล์`,
        potentialAction: {
          "@type": "SearchAction",
          target: {
            "@type": "EntryPoint",
            urlTemplate: `${cleanSiteUrl}/?q={search_term_string}`,
          },
          "query-input": "required name=search_term_string",
        },
      },
      {
        "@type": "Organization",
        "@id": `${cleanSiteUrl}/#organization`,
        name: "KrobProm (ครบพร้อม)",
        url: `${cleanSiteUrl}/`,
        logo: `${cleanSiteUrl}/icons/icon-512.png`,
      },
      {
        "@type": "ItemList",
        name: `รายการเครื่องมือทั้งหมดของ KrobProm (${TOOLS.length} เครื่องมือ)`,
        numberOfItems: TOOLS.length,
        itemListElement: TOOLS.slice(0, 20).map((tool, index) => ({
          "@type": "ListItem",
          position: index + 1,
          name: tool.name,
          url: `${cleanSiteUrl}${tool.href}`,
        })),
      },
      {
        "@type": "FAQPage",
        mainEntity: HOME_FAQS.map((faq) => ({
          "@type": "Question",
          name: faq.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: faq.answer,
          },
        })),
      },
    ],
  };
}

