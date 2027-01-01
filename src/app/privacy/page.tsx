import type { Metadata } from "next";
import Link from "next/link";
import { ShieldCheck } from "lucide-react";

export const metadata: Metadata = {
  title: "นโยบายความเป็นส่วนตัว (Privacy Policy)",
  description:
    "นโยบายความเป็นส่วนตัวของ KrobProm (ครบพร้อม) ภายใต้ พ.ร.บ. คุ้มครองข้อมูลส่วนบุคคล (PDPA) การประมวลผลฝั่ง Client-side 100% และการใช้คุกกี้โฆษณาของ Google AdSense",
};

export default function PrivacyPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 sm:py-14 space-y-8">
      <div className="space-y-3">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-[#99F6E4] bg-[#F0FDFA] px-3 py-1 text-xs font-semibold text-[#0F766E]">
          <ShieldCheck className="h-3.5 w-3.5" />
          Privacy Policy • PDPA
        </span>
        <h1 className="text-3xl font-extrabold tracking-tight text-[#1E293B] sm:text-4xl">
          นโยบายความเป็นส่วนตัว (Privacy Policy)
        </h1>
        <p className="text-sm text-slate-500">อัปเดตล่าสุด: มกราคม 2570 (2027)</p>
      </div>

      <div className="rounded-2xl border border-[#99F6E4] bg-[#F0FDFA] p-5 text-sm leading-relaxed text-[#115E59]">
        <strong>หลักการสำคัญของ KrobProm (ครบพร้อม):</strong> เครื่องมือทั้งหมดบนเว็บไซต์ทำงานแบบ{" "}
        <strong>Client-side 100%</strong> ภายในเบราว์เซอร์ของคุณ ไฟล์เอกสาร รูปภาพ สำเนาบัตรประชาชน
        ไฟล์ PDF และตัวเลขที่คุณกรอกจะ<strong>ไม่ถูกอัปโหลดหรือจัดเก็บไว้บนเซิร์ฟเวอร์ของเรา</strong>
      </div>

      <div className="space-y-6 rounded-2xl border border-[#E2E8F0] bg-white p-6 text-sm leading-relaxed text-slate-700">
        <section className="space-y-2">
          <h2 className="text-base font-bold text-[#1E293B]">1. ข้อมูลที่เราไม่เก็บรวบรวม (Zero-Upload)</h2>
          <p>
            เมื่อคุณใช้งานเครื่องมือจัดการรูปภาพ, ขีดคร่อมสำเนาบัตร, จัดการ PDF, คำนวณภาษี/การเงิน
            หรือแบบฟอร์มเอกสารใดๆ บน KrobProm การประมวลผลจะเกิดขึ้นในหน่วยความจำของเบราว์เซอร์บนอุปกรณ์ของคุณเท่านั้น
            เราไม่มีฐานข้อมูลสำหรับเก็บไฟล์ที่ผู้ใช้เลือกและไม่สามารถเข้าถึงข้อมูลเหล่านั้นได้
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-base font-bold text-[#1E293B]">2. การจัดเก็บข้อมูลในเบราว์เซอร์ของคุณ (Local Storage)</h2>
          <p>
            บางฟีเจอร์ เช่น การเลือกโหมดมืด/สว่าง (Theme), รายการเครื่องมือโปรด (Favorites) หรือเช็กลิสต์ที่บันทึกไว้ชั่วคราว
            อาจใช้ <code className="rounded bg-slate-100 px-1.5 py-0.5 text-xs">localStorage</code> บนเครื่องของคุณเอง
            เพื่อความสะดวกในการใช้งานครั้งถัดไป คุณสามารถลบข้อมูลดังกล่าวได้ตลอดเวลาผ่านการตั้งค่าล้างข้อมูลเว็บไซต์ของเบราว์เซอร์
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-base font-bold text-[#1E293B]">
            3. โฆษณาและคุกกี้ของบุคคลที่สาม (Google AdSense & Advertising Cookies)
          </h2>
          <p>
            เพื่อสนับสนุนให้เว็บไซต์เปิดบริการฟรีได้ต่อเนื่อง เว็บไซต์อาจแสดงโฆษณาผ่าน{" "}
            <strong>Google AdSense</strong> และพันธมิตรโฆษณาบุคคลที่สาม ซึ่งอาจใช้คุกกี้ (Cookies) หรือเว็บบีคอน
            เพื่อแสดงโฆษณาที่สอดคล้องกับการเข้าชมเว็บไซต์นี้และเว็บไซต์อื่นๆ ของคุณในอดีต
          </p>
          <ul className="list-disc pl-5 space-y-1.5 text-slate-600">
            <li>
              การใช้คุกกี้โฆษณาของ Google ช่วยให้ Google และพันธมิตรสามารถแสดงโฆษณาแก่ผู้ใช้ตามประวัติการเข้าชมเว็บไซต์
            </li>
            <li>
              คุณสามารถเลือกปิดการแสดงโฆษณาแบบปรับให้เหมาะกับแต่ละบุคคล (Personalized Advertising) ได้ตลอดเวลา
              ผ่านหน้าตั้งค่าโฆษณาของ Google (Google Ads Settings) หรือปิดรับคุกกี้บุคคลที่สามในการตั้งค่าเบราว์เซอร์ของคุณ
            </li>
          </ul>
        </section>

        <section className="space-y-2">
          <h2 className="text-base font-bold text-[#1E293B]">4. บันทึกการเข้าชมพื้นฐานและความปลอดภัย (Server & CDN Logs)</h2>
          <p>
            เว็บไซต์ให้บริการผ่านโครงสร้างพื้นฐานของ Cloudflare เพื่อความรวดเร็วและป้องกันการโจมตีทางไซเบอร์
            ซึ่งอาจมีการบันทึกข้อมูลทางเทคนิคพื้นฐาน เช่น ที่อยู่ IP, ประเภทเบราว์เซอร์ และเวลาที่เข้าถึง
            ตามมาตรฐานความปลอดภัยเครือข่ายโดยไม่เชื่อมโยงกับข้อมูลที่คุณกรอกในเครื่องมือ
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-base font-bold text-[#1E293B]">5. สิทธิของเจ้าของข้อมูลส่วนบุคคล (PDPA)</h2>
          <p>
            เราเคารพสิทธิของคุณตามพระราชบัญญัติคุ้มครองข้อมูลส่วนบุคคล พ.ศ. 2562 (PDPA)
            หากคุณส่งข้อความติดต่อหรือแจ้งปัญหาผ่านอีเมล เราจะใช้ข้อมูลนั้นเพื่อตอบกลับและปรับปรุงบริการเท่านั้น
            และคุณสามารถแจ้งขอลบประวัติการติดต่อได้ทุกเมื่อ
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-base font-bold text-[#1E293B]">6. การติดต่อสอบถามเกี่ยวกับความเป็นส่วนตัว</h2>
          <p>
            หากมีคำถามหรือข้อเสนอแนะเกี่ยวกับนโยบายความเป็นส่วนตัวฉบับนี้ สามารถติดต่อเราได้ที่หน้า{" "}
            <Link href="/contact" className="font-semibold text-[#0F766E] underline underline-offset-4">
              ติดต่อเรา (Contact Us)
            </Link>{" "}
            หรืออีเมล <code className="rounded bg-slate-100 px-1.5 py-0.5 text-xs">contact@krobprom.online</code>
          </p>
        </section>
      </div>
    </div>
  );
}
