"use client";

import React, { useMemo, useState } from "react";
import {
  ShieldCheck,
  HeartPulse,
  Briefcase,
  Receipt,
  Sparkles,
  ExternalLink,
  CheckCircle2,
  Info,
} from "lucide-react";
import { ToolShell } from "@/components/ToolShell";

type SchemeId = "m33" | "m39" | "m40" | "goldcard";
type AgeGroup = "under25" | "25-34" | "35-44" | "45-59" | "60plus";
type TaxStatus = "filing" | "below-threshold" | "unsure";

interface BenefitCard {
  id: string;
  category: "ทำฟัน" | "ตรวจสุขภาพ" | "ว่างงาน / ชดเชยรายได้" | "ลดหย่อนภาษี";
  title: string;
  summary: string;
  details: string[];
  actionTip: string;
  highlighted?: boolean;
}

const SCHEMES: { id: SchemeId; label: string; sub: string }[] = [
  { id: "m33", label: "ประกันสังคม ม.33", sub: "พนักงานประจำ / ลูกจ้างเอกชน" },
  { id: "m39", label: "ประกันสังคม ม.39", sub: "ส่งต่อเองหลังออกจาก ม.33" },
  { id: "m40", label: "ประกันสังคม ม.40", sub: "อาชีพอิสระ / ฟรีแลนซ์" },
  { id: "goldcard", label: "บัตรทอง 30 บาท (สปสช.)", sub: "สิทธิหลักประกันสุขภาพแห่งชาติ" },
];

const AGE_GROUPS: { id: AgeGroup; label: string }[] = [
  { id: "under25", label: "ต่ำกว่า 25 ปี" },
  { id: "25-34", label: "25 – 34 ปี" },
  { id: "35-44", label: "35 – 44 ปี" },
  { id: "45-59", label: "45 – 59 ปี" },
  { id: "60plus", label: "60 ปีขึ้นไป" },
];

const TAX_STATUSES: { id: TaxStatus; label: string }[] = [
  { id: "filing", label: "ยื่นภาษีเงินได้บุคคลธรรมดา" },
  { id: "below-threshold", label: "รายได้ไม่ถึงเกณฑ์เสียภาษี" },
  { id: "unsure", label: "ไม่แน่ใจ / อยากดูรายการลดหย่อนไว้ก่อน" },
];

const OFFICIAL_PORTALS = [
  {
    name: "แอปทางรัฐ (Thang Rat)",
    desc: "รวมบริการภาครัฐ ตรวจสอบสิทธิรักษาพยาบาลและสิทธิสวัสดิการในจุดเดียว",
    url: "https://www.dga.or.th/",
  },
  {
    name: "สำนักงานประกันสังคม (SSO)",
    desc: "เช็กยอดเงินสมทบ สิทธิทำฟัน ตรวจสุขภาพ และเปลี่ยนโรงพยาบาลประจำปี",
    url: "https://www.sso.go.th/",
  },
  {
    name: "สำนักงานหลักประกันสุขภาพแห่งชาติ (สปสช.)",
    desc: "ตรวจสอบสิทธิบัตรทอง 30 บาทรักษาทุกที่ และสิทธิสร้างเสริมสุขภาพ (P&P)",
    url: "https://www.nhso.go.th/",
  },
];

export function RightsClient() {
  const [scheme, setScheme] = useState<SchemeId>("m33");
  const [ageGroup, setAgeGroup] = useState<AgeGroup>("25-34");
  const [taxStatus, setTaxStatus] = useState<TaxStatus>("filing");

  const benefits = useMemo<BenefitCard[]>(() => {
    const list: BenefitCard[] = [];

    // 1. Dental
    if (scheme === "m33" || scheme === "m39") {
      list.push({
        id: "dental",
        category: "ทำฟัน",
        title: "สิทธิทันตกรรมประจำปี (ขูด อุด ถอน ผ่าฟันคุด)",
        summary:
          "ผู้ประกันตน ม.33 และ ม.39 มีสิทธิเบิกค่าทำฟันตามวงเงินประจำปี (เช่น 900 บาท/ปี ตามประกาศปัจจุบัน) ที่คลินิกที่เข้าร่วมโดยไม่ต้องสำรองจ่าย",
        details: [
          "ใช้บัตรประชาชนใบเดียวที่คลินิกทำฟันที่มีป้ายรับประกันสังคม",
          "ควรเช็กวงเงินคงเหลือประจำปีผ่านระบบ SSO ก่อนใช้สิทธิ",
          "สิทธิเป็นรายปีปฏิทิน (ม.ค. – ธ.ค.) ไม่สะสมทบปีถัดไป",
        ],
        actionTip: "ตรวจสอบวงเงินทำฟันล่าสุดผ่านแอป SSO Connect หรือเว็บ sso.go.th",
        highlighted: true,
      });
    } else if (scheme === "m40") {
      list.push({
        id: "dental",
        category: "ทำฟัน",
        title: "สิทธิทันตกรรมผ่านสิทธิบัตรทอง (สปสช.)",
        summary:
          "ม.40 ไม่ได้รวมสิทธิรักษาพยาบาล/ทำฟันของประกันสังคม แต่ผู้ประกันตน ม.40 ยังคงใช้สิทธิบัตรทอง (30 บาท) ในการทำฟันได้",
        details: [
          "ขูดหินปูน อุดฟัน ถอนฟัน เคลือบฟลูออไรด์ ได้ที่หน่วยบริการประจำสิทธิหรือคลินิกทันตกรรมชุมชนอบอุ่นที่เข้าร่วม",
          "เช็กหน่วยบริการใกล้บ้านผ่านแอปเป๋าตัง (เมนูกระเป๋าสุขภาพ) หรือ สปสช.",
        ],
        actionTip: "เช็กสิทธิและจองคิวคลินิกทันตกรรมใกล้บ้านผ่าน สปสช. / กระเป๋าสุขภาพ",
      });
    } else {
      list.push({
        id: "dental",
        category: "ทำฟัน",
        title: "สิทธิทันตกรรมบัตรทอง 30 บาท (สปสช.)",
        summary:
          "ครอบคลุมการตรวจสุขภาพช่องปาก ขูดหินปูน อุดฟัน ถอนฟัน และผ่าฟันคุดตามข้อบ่งชี้แพทย์ ณ หน่วยบริการตามสิทธิและคลินิกที่เข้าร่วม",
        details: [
          "รองรับคลินิกทันตกรรมชุมชนอบอุ่นตามโครงการ 30 บาทรักษาทุกที่ (จำกัดจำนวนครั้ง/ปีตามประกาศ สปสช.)",
          "พกบัตรประชาชนตัวจริงเพื่อยืนยันตัวตนก่อนรับบริการ",
        ],
        actionTip: "ตรวจสอบรายชื่อคลินิกทันตกรรมที่เข้าร่วมผ่านแอปเป๋าตังหรือสายด่วน 1330",
        highlighted: true,
      });
    }

    // 2. Health Checkup (tailored by age & scheme)
    const ageCheckupItems: string[] = [];
    if (ageGroup === "under25" || ageGroup === "25-34") {
      ageCheckupItems.push(
        "ตรวจร่างกายทั่วไป ชั่งน้ำหนัก วัดความดันโลหิต และประเมินความเสี่ยงโรคไม่ติดต่อ (NCDs)",
        "ตรวจคัดกรองไวรัสตับอักเสบและตรวจสุขภาพช่องปาก/สายตาตามเกณฑ์อายุ"
      );
    } else if (ageGroup === "35-44") {
      ageCheckupItems.push(
        "ตรวจน้ำตาลในเลือด (FBS) และตรวจไขมันในเลือด (Cholesterol / HDL) ตามช่วงอายุ",
        "ตรวจปัสสาวะ ตรวจการทำงานของไต และคัดกรองมะเร็งปากมดลูก (สำหรับสตรี)"
      );
    } else if (ageGroup === "45-59") {
      ageCheckupItems.push(
        "ตรวจเลือดหาค่าน้ำตาล ไขมัน การทำงานของไต และเอกซเรย์ปอดตามเกณฑ์ประจำปี",
        "ตรวจคัดกรองมะเร็งลำไส้ใหญ่ (อายุ 50 ปีขึ้นไป) และตรวจคลื่นไฟฟ้าหัวใจตามข้อบ่งชี้"
      );
    } else {
      ageCheckupItems.push(
        "ตรวจสุขภาพประจำปีครบชุด (น้ำตาล ไขมัน ไต เอกซเรย์ปอด คัดกรองภาวะเสื่อมผู้สูงอายุ)",
        "วัคซีนไข้หวัดใหญ่ประจำปีสำหรับกลุ่มเสี่ยงและผู้สูงอายุ 65 ปีขึ้นไปตามประกาศ สปสช."
      );
    }

    list.push({
      id: "checkup",
      category: "ตรวจสุขภาพ",
      title:
        scheme === "m33" || scheme === "m39"
          ? "ตรวจสุขภาพประจำปีฟรี (ประกันสังคม + สิทธิ P&P สปสช.)"
          : "ตรวจสุขภาพและสร้างเสริมสุขภาพป้องกันโรค (P&P สปสช.)",
      summary:
        scheme === "m33" || scheme === "m39"
          ? "ผู้ประกันตนตรวจสุขภาพประจำปีฟรีตามช่วงอายุได้ที่โรงพยาบาลตามสิทธิ และยังใช้สิทธิสร้างเสริมสุขภาพ (P&P) ของ สปสช. เพิ่มเติมได้"
          : "คนไทยทุกคนมีสิทธิสร้างเสริมสุขภาพและป้องกันโรค (P&P) ตามกลุ่มอายุโดยไม่เสียค่าใช้จ่าย",
      details: ageCheckupItems,
      actionTip:
        "เช็กรายการตรวจตามอายุของคุณในเมนู 'กระเป๋าสุขภาพ' บนแอปเป๋าตัง หรือโรงพยาบาลตามสิทธิ",
      highlighted: ageGroup === "35-44" || ageGroup === "45-59" || ageGroup === "60plus",
    });

    // 3. Unemployment / Income Compensation
    if (scheme === "m33") {
      list.push({
        id: "unemployment",
        category: "ว่างงาน / ชดเชยรายได้",
        title: "สิทธิกรณีว่างงานและชดเชยรายได้เมื่อเจ็บป่วย",
        summary:
          "หากส่งเงินสมทบครบเงื่อนไข (เช่น 6 เดือนภายใน 15 เดือน) มีสิทธิรับเงินทดแทนกรณีลาออกหรือถูกเลิกจ้าง รวมถึงเงินชดเชยขาดรายได้เมื่อลาป่วยเกิน 30 วัน",
        details: [
          "ต้องขึ้นทะเบียนผู้ว่างงานผ่านระบบกรมการจัดหางานภายใน 30 วันหลังออกจากงาน",
          "กรณีลาออก vs เลิกจ้าง มีอัตราเปอร์เซ็นต์และจำนวนวันที่ได้รับแตกต่างกัน",
          "อย่าลืมเช็กสิทธิเงินสงเคราะห์บุตรและเงินบำเหน็จ/บำนาญชราภาพสะสม",
        ],
        actionTip: "ขึ้นทะเบียนและรายงานตัวว่างงานออนไลน์ผ่านกรมการจัดหางาน + เช็กยอดใน SSO",
      });
    } else if (scheme === "m39") {
      list.push({
        id: "unemployment",
        category: "ว่างงาน / ชดเชยรายได้",
        title: "คุ้มครอง 6 กรณี (ไม่รวมกรณีว่างงาน)",
        summary:
          "ผู้ประกันตน ม.39 ได้รับความคุ้มครอง เจ็บป่วย คลอดบุตร ทุพพลภาพ ตาย สงเคราะห์บุตร และชราภาพ แต่ไม่ได้รับสิทธิกรณีว่างงาน",
        details: [
          "หากเจ็บป่วยต้องหยุดพักรักษาตัวตามใบรับรองแพทย์ มีสิทธิเบิกเงินทดแทนการขาดรายได้ตามเกณฑ์",
          "ระวังเรื่องฐานคำนวณบำนาญชราภาพหากเคยส่ง ม.33 ด้วยฐานเงินเดือนสูง ควรศึกษาผลกระทบก่อนส่ง ม.39 ต่อเนื่อง",
        ],
        actionTip: "ตรวจสอบประวัติการส่งเงินสมทบและประมาณการเงินชราภาพในแอป SSO Connect",
      });
    } else if (scheme === "m40") {
      list.push({
        id: "unemployment",
        category: "ว่างงาน / ชดเชยรายได้",
        title: "เงินทดแทนการขาดรายได้เมื่อเจ็บป่วย (ตามทางเลือก 1 / 2 / 3)",
        summary:
          "ม.40 เน้นเงินทดแทนรายได้เมื่อนอนโรงพยาบาลหรือแพทย์สั่งหยุดพักรักษาตัว รวมถึงเงินบำเหน็จชราภาพและสงเคราะห์บุตรตามทางเลือกที่สมัคร",
        details: [
          "ต้องจ่ายเงินสมทบให้ครบเงื่อนไข (เช่น 3 ใน 4 เดือนก่อนเจ็บป่วย) เพื่อใช้สิทธิเงินทดแทน",
          "ทางเลือกที่ 2 และ 3 มีเงินออมบำเหน็จชราภาพสะสมพร้อมรัฐร่วมสมทบ",
        ],
        actionTip: "เช็กสถานะการจ่ายเงินสมทบ ม.40 และทางเลือกปัจจุบันผ่านเว็บประกันสังคม",
      });
    } else {
      list.push({
        id: "unemployment",
        category: "ว่างงาน / ชดเชยรายได้",
        title: "สิทธิคุ้มครองค่ารักษา & พิจารณาสมัคร ม.40 เสริม",
        summary:
          "บัตรทองคุ้มครองค่ารักษาพยาบาลเป็นหลัก ไม่มีเงินชดเชยรายได้ขณะหยุดงาน หากประกอบอาชีพอิสระอาจพิจารณาสมัครประกันสังคม ม.40 ควบคู่",
        details: [
          "สามารถใช้สิทธิบัตรทองร่วมกับการออมผ่าน กอช. (กองทุนการออมแห่งชาติ) เพื่อรับเงินสมทบจากรัฐ",
          "กรณีฉุกเฉินวิกฤต (UCEP) เข้ารับการรักษาโรงพยาบาลใกล้ที่สุดได้ฟรี 72 ชั่วโมงแรกตามเกณฑ์ประเมิน",
        ],
        actionTip: "ตรวจสอบสิทธิสวัสดิการเพิ่มเติมและสถานะ กอช. ผ่านแอปทางรัฐ",
      });
    }

    // 4. Tax Deductions
    if (taxStatus === "filing" || taxStatus === "unsure") {
      const taxItems: string[] = [
        "ค่าลดหย่อนส่วนตัว 60,000 บาท (ทุกคนได้รับอัตโนมัติ)",
      ];
      if (scheme === "m33" || scheme === "m39" || scheme === "m40") {
        taxItems.push(
          "เงินสมทบกองทุนประกันสังคมที่จ่ายจริงตลอดปีภาษี (ลดหย่อนได้ตามที่จ่ายจริงไม่เกินเพดานตามกฎหมาย)"
        );
      }
      taxItems.push(
        "เบี้ยประกันชีวิต / ประกันสุขภาพตนเองและบิดามารดา (ตามเพดานที่กรมสรรพากรกำหนด)",
        "กองทุนสำรองเลี้ยงชีพ (PVD) / RMF / Thai ESG และโครงการลดหย่อนประจำปี (เช่น Easy E-Receipt หากมีประกาศในปีภาษีนั้น)"
      );

      list.push({
        id: "tax",
        category: "ลดหย่อนภาษี",
        title: "รายการสิทธิลดหย่อนภาษีที่ควรเช็กก่อนยื่น ภ.ง.ด.",
        summary:
          taxStatus === "filing"
            ? "อย่าลืมรวบรวมหนังสือรับรองการหักภาษี ณ ที่จ่าย (50 ทวิ) และหลักฐานลดหย่อนในระบบ My Tax Account ของกรมสรรพากร"
            : "แม้ไม่แน่ใจว่าต้องเสียภาษีหรือไม่ แต่หากมีรายได้ถึงเกณฑ์ต้องยื่นแบบ ควรเช็กสิทธิลดหย่อนเพื่อขอคืนภาษีที่ถูกหัก ณ ที่จ่าย",
        details: taxItems,
        actionTip: "ตรวจข้อมูลลดหย่อนอัตโนมัติผ่าน My Tax Account บนเว็บกรมสรรพากร (rd.go.th)",
        highlighted: taxStatus === "filing",
      });
    } else {
      list.push({
        id: "tax",
        category: "ลดหย่อนภาษี",
        title: "รายได้ไม่ถึงเกณฑ์เสียภาษี — ตรวจสอบภาษีหัก ณ ที่จ่าย",
        summary:
          "หากระหว่างปีคุณเคยถูกหักภาษี ณ ที่จ่าย (เช่น งานฟรีแลนซ์ 3% หรือดอกเบี้ยเงินฝากบางประเภท) การยื่นแบบ ภ.ง.ด.90/91 จะช่วยให้ขอคืนเงินภาษีส่วนนั้นได้",
        details: [
          "ตรวจสอบใบ 50 ทวิ ทั้งหมดที่ได้รับตลอดปีภาษี",
          "ยื่นออนไลน์ผ่านระบบ D-MyTax ของกรมสรรพากรและผูกพร้อมเพย์เพื่อรับเงินคืนได้สะดวก",
        ],
        actionTip: "เช็กข้อมูลรายได้และภาษีที่ถูกหักไว้ใน My Tax Account (rd.go.th)",
      });
    }

    return list;
  }, [scheme, ageGroup, taxStatus]);

  const getCategoryIcon = (cat: BenefitCard["category"]) => {
    switch (cat) {
      case "ทำฟัน":
        return Sparkles;
      case "ตรวจสุขภาพ":
        return HeartPulse;
      case "ว่างงาน / ชดเชยรายได้":
        return Briefcase;
      case "ลดหย่อนภาษี":
        return Receipt;
    }
  };

  return (
    <ToolShell
      categoryLabel="สิทธิ & คุ้มครองผู้บริโภค"
      title="เช็กสิทธิรัฐ & ประกันสังคม"
      description="เลือกสิทธิการรักษา ช่วงอายุ และสถานะการยื่นภาษี เพื่อสรุปรายการสิทธิประโยชน์พื้นฐานที่คุณไม่ควรพลาด พร้อมช่องทางตรวจสอบวงเงินล่าสุดจากหน่วยงานทางการ"
      disclaimer="ข้อมูลนี้เป็นสรุปภาพรวมเบื้องต้นเพื่อช่วยวางแผนการใช้สิทธิ วงเงินและเงื่อนไขอาจเปลี่ยนแปลงตามมติคณะกรรมการ/กฎหมายล่าสุด กรุณาตรวจสอบยอดและสิทธิคงเหลือจริงผ่านแอปทางรัฐ SSO หรือ สปสช."
    >
      <div className="grid gap-6 lg:grid-cols-12">
        {/* Left: Input Form */}
        <div className="lg:col-span-4 space-y-5">
          <div className="rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-xs space-y-5">
            <div>
              <h2 className="text-sm font-bold text-[#1E293B] mb-2.5">
                1. เลือกสิทธิหลักของคุณ
              </h2>
              <div className="space-y-2">
                {SCHEMES.map((item) => {
                  const active = scheme === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setScheme(item.id)}
                      className={`w-full rounded-xl border p-3 text-left transition-all cursor-pointer ${
                        active
                          ? "border-[#0F766E] bg-[#F0FDFA] ring-1 ring-[#99F6E4]"
                          : "border-[#E2E8F0] bg-white hover:border-slate-300"
                      }`}
                    >
                      <p
                        className={`text-sm font-bold ${
                          active ? "text-[#0F766E]" : "text-[#1E293B]"
                        }`}
                      >
                        {item.label}
                      </p>
                      <p className="text-xs text-slate-500 mt-0.5">{item.sub}</p>
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <label
                htmlFor="rights-age"
                className="block text-sm font-bold text-[#1E293B] mb-2"
              >
                2. ช่วงอายุของคุณ
              </label>
              <select
                id="rights-age"
                value={ageGroup}
                onChange={(e) => setAgeGroup(e.target.value as AgeGroup)}
                className="w-full rounded-xl border border-[#CBD5E1] bg-white px-3.5 py-2.5 text-sm font-medium text-[#1E293B] focus:border-[#0F766E] focus:outline-none focus:ring-2 focus:ring-[#99F6E4]"
              >
                {AGE_GROUPS.map((g) => (
                  <option key={g.id} value={g.id}>
                    {g.label}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <span className="block text-sm font-bold text-[#1E293B] mb-2">
                3. สถานะการยื่นภาษี
              </span>
              <div className="space-y-2">
                {TAX_STATUSES.map((st) => {
                  const active = taxStatus === st.id;
                  return (
                    <label
                      key={st.id}
                      className={`flex items-center gap-2.5 rounded-xl border px-3.5 py-2.5 text-xs font-medium cursor-pointer transition-colors ${
                        active
                          ? "border-[#0F766E] bg-[#F0FDFA] text-[#115E59]"
                          : "border-[#E2E8F0] bg-[#F8FAFC] text-slate-700"
                      }`}
                    >
                      <input
                        type="radio"
                        name="tax-status"
                        checked={active}
                        onChange={() => setTaxStatus(st.id)}
                        className="accent-[#0F766E]"
                      />
                      <span>{st.label}</span>
                    </label>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Official Verification Portals */}
          <div className="rounded-2xl border border-[#99F6E4] bg-[#F0FDFA] p-5 space-y-3">
            <div className="flex items-center gap-2 text-sm font-bold text-[#115E59]">
              <ShieldCheck className="h-4 w-4 text-[#0F766E]" />
              <span>เช็กวงเงินและสิทธิล่าสุด (ทางการ)</span>
            </div>
            <p className="text-xs text-[#0F766E] leading-relaxed">
              เพื่อความแม่นยำ 100% แนะนำตรวจสอบยอดคงเหลือและโรงพยาบาลตามสิทธิผ่านช่องทางต่อไปนี้:
            </p>
            <div className="space-y-2">
              {OFFICIAL_PORTALS.map((portal) => (
                <a
                  key={portal.name}
                  href={portal.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between gap-2 rounded-xl border border-[#99F6E4] bg-white p-3 text-xs hover:border-[#0F766E] transition-colors"
                >
                  <div>
                    <p className="font-bold text-[#0F766E]">{portal.name}</p>
                    <p className="text-slate-500 mt-0.5">{portal.desc}</p>
                  </div>
                  <ExternalLink className="h-4 w-4 shrink-0 text-[#0F766E]" />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Right: Tailored Benefit Results */}
        <div className="lg:col-span-8 space-y-4">
          <div className="rounded-2xl border border-[#E2E8F0] bg-white p-4 sm:p-5 flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="text-xs font-semibold text-slate-500">
                สรุปสิทธิที่ควรตรวจสอบสำหรับ
              </p>
              <p className="text-base font-bold text-[#1E293B]">
                {SCHEMES.find((s) => s.id === scheme)?.label} • อายุ{" "}
                {AGE_GROUPS.find((a) => a.id === ageGroup)?.label}
              </p>
            </div>
            <span className="rounded-full bg-[#F0FDFA] border border-[#99F6E4] px-3 py-1 text-xs font-semibold text-[#0F766E]">
              พบ {benefits.length} หมวดสิทธิสำคัญ
            </span>
          </div>

          <div className="space-y-4">
            {benefits.map((card) => {
              const Icon = getCategoryIcon(card.category);
              return (
                <div
                  key={card.id}
                  className={`rounded-2xl border bg-white p-5 sm:p-6 shadow-xs ${
                    card.highlighted ? "border-[#99F6E4]" : "border-[#E2E8F0]"
                  }`}
                >
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#F0FDFA] text-[#0F766E]">
                        <Icon className="h-5 w-5" />
                      </div>
                      <div>
                        <span className="text-[11px] font-bold uppercase tracking-wider text-[#0F766E]">
                          {card.category}
                        </span>
                        <h3 className="text-base sm:text-lg font-bold text-[#1E293B]">
                          {card.title}
                        </h3>
                      </div>
                    </div>
                  </div>

                  <p className="mt-3 text-sm leading-relaxed text-slate-600">
                    {card.summary}
                  </p>

                  <ul className="mt-4 space-y-2">
                    {card.details.map((d) => (
                      <li
                        key={d}
                        className="flex items-start gap-2 text-xs sm:text-sm text-slate-700"
                      >
                        <CheckCircle2 className="h-4 w-4 shrink-0 text-[#0F766E] mt-0.5" />
                        <span>{d}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-4 flex items-start gap-2 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] px-3.5 py-2.5 text-xs text-slate-600">
                    <Info className="h-4 w-4 shrink-0 text-[#0F766E] mt-0.5" />
                    <span>
                      <strong className="text-[#1E293B]">คำแนะนำ:</strong>{" "}
                      {card.actionTip}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </ToolShell>
  );
}
