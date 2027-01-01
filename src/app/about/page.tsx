import type { Metadata } from "next";
import Link from "next/link";
import { ShieldCheck, Sparkles, Lock, Layers, ArrowRight } from "lucide-react";
import { TOOLS } from "@/data/tools";

export const metadata: Metadata = {
  title: "เกี่ยวกับครบพร้อม (About Us)",
  description:
    "รู้จัก KrobProm (ครบพร้อม) แพลตฟอร์มรวมเครื่องมือเอกสาร ราชการ การเงิน การเรียน และชีวิตประจำวันสำหรับคนไทย แบบ Client-side 100% ไม่อัปโหลดไฟล์ส่วนตัว",
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 sm:py-14 space-y-8">
      <div className="space-y-3">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-[#99F6E4] bg-[#F0FDFA] px-3 py-1 text-xs font-semibold text-[#0F766E]">
          <Sparkles className="h-3.5 w-3.5" />
          เกี่ยวกับเรา • About KrobProm
        </span>
        <h1 className="text-3xl font-extrabold tracking-tight text-[#1E293B] sm:text-4xl">
          KrobProm (ครบพร้อม) — เครื่องมือชีวิตประจำวันเพื่อคนไทย ที่เคารพความเป็นส่วนตัว 100%
        </h1>
        <p className="text-base leading-relaxed text-slate-600">
          KrobProm (ครบพร้อม) พัฒนาขึ้นเพื่อแก้ปัญหาเรื่องเอกสาร ราชการ การเงิน การเรียน และงานประจำวันของคนไทย
          ที่ปกติมักต้องเปิดหลายเว็บไซต์หรืออัปโหลดเอกสารสำคัญ (เช่น สำเนาบัตรประชาชน ไฟล์ PDF หรือสลิปเงินเดือน)
          ขึ้นเซิร์ฟเวอร์ที่ไม่รู้จัก เราจึงรวมกว่า {TOOLS.length} เครื่องมือไว้ในที่เดียว โดยให้ทุกอย่างประมวลผลภายในเบราว์เซอร์ของคุณเท่านั้น
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <div className="rounded-2xl border border-[#99F6E4] bg-[#F0FDFA] p-5 space-y-2">
          <Lock className="h-6 w-6 text-[#0F766E]" />
          <h2 className="text-sm font-bold text-[#1E293B]">Zero-Upload Client-side 100%</h2>
          <p className="text-xs leading-relaxed text-slate-600">
            รูปภาพ เอกสาร PDF ตัวเลขภาษี และข้อมูลส่วนตัวของคุณไม่ถูกส่งออกจากอุปกรณ์ของคุณไปยังเซิร์ฟเวอร์ใดๆ
          </p>
        </div>
        <div className="rounded-2xl border border-[#E2E8F0] bg-white p-5 space-y-2">
          <Layers className="h-6 w-6 text-[#0F766E]" />
          <h2 className="text-sm font-bold text-[#1E293B]">ครบกว่า {TOOLS.length} เครื่องมือ</h2>
          <p className="text-xs leading-relaxed text-slate-600">
            ครอบคลุมตั้งแต่เอกสารราชการ ขีดคร่อมบัตร ภาษีเงินได้ เงินกู้บ้าน-รถ นักเรียนนักศึกษา ไปจนถึงฟรีแลนซ์และวัยทำงาน
          </p>
        </div>
        <div className="rounded-2xl border border-[#FDE68A] bg-[#FFFBEB] p-5 space-y-2">
          <ShieldCheck className="h-6 w-6 text-[#D97706]" />
          <h2 className="text-sm font-bold text-[#1E293B]">ฟรีและเปิดกว้าง</h2>
          <p className="text-xs leading-relaxed text-slate-600">
            ออกแบบให้ใช้งานได้ทันทีทั้งบนมือถือและคอมพิวเตอร์ ไม่ต้องสมัครสมาชิก ไม่ต้องล็อกอิน และรองรับการใช้งานแบบ PWA
          </p>
        </div>
      </div>

      <section className="rounded-2xl border border-[#E2E8F0] bg-white p-6 space-y-4">
        <h2 className="text-lg font-bold text-[#1E293B]">หมวดหมู่เครื่องมือหลักบนครบพร้อม</h2>
        <ul className="space-y-2.5 text-sm text-slate-600 list-disc pl-5">
          <li>
            <strong className="text-[#1E293B]">เอกสาร & ราชการ:</strong> ขีดคร่อมสำเนาบัตรประชาชน, จัดรูปติดบัตร 1–2 นิ้ว,
            เช็กลิสต์เอกสารติดต่อราชการ และคำนวณวันสำคัญ/อายุราชการ
          </li>
          <li>
            <strong className="text-[#1E293B]">สิทธิ & คุ้มครองผู้บริโภค:</strong> เช็กสิทธิประกันสังคม ม.33/ม.39/ม.40,
            ตรวจสัญญาเช่าหอพัก, คำนวณค่าชดเชยเลิกจ้าง และคัดกรองข้อความต้องสงสัยมิจฉาชีพ
          </li>
          <li>
            <strong className="text-[#1E293B]">การเงิน & วางแผนชีวิต:</strong> คำนวณภาษีเงินได้บุคคลธรรมดา, วางแผน Thai ESG/RMF,
            กู้บ้าน-รีไฟแนนซ์, เปรียบเทียบรถน้ำมัน/ไฮบริด/EV, คำนวณค่าไฟ TOU และแผนเกษียณเร็ว FIRE
          </li>
          <li>
            <strong className="text-[#1E293B]">รูปภาพ & ไฟล์ PDF:</strong> รวม/แยก/หมุน/ใส่เลขหน้า/เซ็นชื่อลง PDF,
            ย่อขนาดและแปลงไฟล์รูปภาพ และลบพิกัด GPS (EXIF) ก่อนแชร์ออนไลน์
          </li>
          <li>
            <strong className="text-[#1E293B]">ทำงาน & การเรียน:</strong> คำนวณ GPA/TCAS, อ้างอิง APA/IEEE,
            สร้างใบเสนอราคา/ใบเสร็จ/สัญญาฟรีแลนซ์, คิดต้นทุนขายของออนไลน์ และเครื่องมือสายเทค/นักพัฒนา
          </li>
        </ul>
      </section>

      <section className="rounded-2xl border border-[#FDE68A] bg-[#FFFBEB] p-5 space-y-2">
        <h2 className="text-sm font-bold text-amber-950">ประกาศความเป็นอิสระ (Non-Affiliation Notice)</h2>
        <p className="text-xs leading-relaxed text-amber-900/90">
          KrobProm (ครบพร้อม) เป็นโครงการอิสระที่พัฒนาขึ้นเพื่ออำนวยความสะดวกประชาชนทั่วไป
          ไม่ได้เป็นเว็บไซต์ในสังกัดหรือดำเนินการโดยหน่วยงานราชการ สถาบันการเงิน หรือองค์กรของรัฐแต่อย่างใด
          ข้อมูลและสูตรคำนวณทั้งหมดจัดทำขึ้นเพื่อช่วยวางแผนเบื้องต้นเท่านั้น
        </p>
      </section>

      <div className="flex flex-wrap gap-3 pt-2">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 rounded-xl bg-[#0F766E] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#115E59]"
        >
          ดูเครื่องมือทั้งหมด ({TOOLS.length})
          <ArrowRight className="h-4 w-4" />
        </Link>
        <Link
          href="/contact"
          className="inline-flex items-center gap-1.5 rounded-xl border border-[#CBD5E1] bg-white px-4 py-2.5 text-sm font-semibold text-[#1E293B] hover:bg-slate-50"
        >
          ติดต่อเรา / แจ้งปัญหา
        </Link>
      </div>
    </div>
  );
}
