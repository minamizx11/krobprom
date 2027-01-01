import type { Metadata } from "next";
import Link from "next/link";
import { FileText, AlertTriangle } from "lucide-react";

export const metadata: Metadata = {
  title: "ข้อกำหนดการใช้งาน & ข้อสงวนสิทธิ์ (Terms of Use)",
  description:
    "ข้อกำหนดการใช้งานและข้อสงวนสิทธิ์ความรับผิดชอบของ KrobProm (ครบพร้อม) สำหรับเครื่องมือเอกสาร ราชการ การเงิน ภาษี และสุขภาพ",
};

export default function TermsPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 sm:py-14 space-y-8">
      <div className="space-y-3">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-[#FDE68A] bg-[#FFFBEB] px-3 py-1 text-xs font-semibold text-[#B45309]">
          <FileText className="h-3.5 w-3.5" />
          Terms of Use & Disclaimer
        </span>
        <h1 className="text-3xl font-extrabold tracking-tight text-[#1E293B] sm:text-4xl">
          ข้อกำหนดการใช้งานและข้อสงวนสิทธิ์ (Terms of Use)
        </h1>
        <p className="text-sm text-slate-500">อัปเดตล่าสุด: มกราคม 2570 (2027)</p>
      </div>

      <div className="rounded-2xl border border-[#FDE68A] bg-[#FFFBEB] p-5 flex items-start gap-3">
        <AlertTriangle className="h-5 w-5 shrink-0 text-[#D97706] mt-0.5" />
        <p className="text-xs leading-relaxed text-amber-950">
          <strong>โปรดทราบ:</strong> ผลลัพธ์จากเครื่องมือคำนวณ แบบฟอร์ม และเช็กลิสต์ทั้งหมดบน KrobProm (ครบพร้อม)
          จัดทำขึ้นเพื่อช่วยประมาณการและวางแผนเบื้องต้นเท่านั้น ไม่ถือเป็นคำแนะนำทางกฎหมาย ภาษี การแพทย์ หรือการเงินอย่างเป็นทางการ
        </p>
      </div>

      <div className="space-y-6 rounded-2xl border border-[#E2E8F0] bg-white p-6 text-sm leading-relaxed text-slate-700">
        <section className="space-y-2">
          <h2 className="text-base font-bold text-[#1E293B]">1. การยอมรับข้อกำหนด</h2>
          <p>
            การเข้าใช้งานเว็บไซต์ KrobProm (ครบพร้อม) ถือว่าคุณรับทราบและยอมรับข้อกำหนดการใช้งานฉบับนี้
            เว็บไซต์เปิดให้ใช้งานเครื่องมือฟรีตามสภาพที่เป็นอยู่ (As-Is) เพื่อประโยชน์ส่วนบุคคล การศึกษา และการทำงานทั่วไป
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-base font-bold text-[#1E293B]">2. ไม่ใช่เว็บไซต์ของหน่วยงานราชการ</h2>
          <p>
            KrobProm เป็นแพลตฟอร์มอิสระ ไม่มีความเกี่ยวข้องหรือได้รับการรับรองจากหน่วยงานราชการ รัฐวิสาหกิจ
            หรือสถาบันการเงินใดๆ อัตราภาษี ค่าธรรมเนียม ระเบียบราชการ และสิทธิประโยชน์อาจเปลี่ยนแปลงได้ตามประกาศล่าสุดของทางการ
            ผู้ใช้ควรตรวจสอบข้อมูลกับหน่วยงานที่เกี่ยวข้องโดยตรงก่อนยื่นเอกสารหรือทำธุรกรรมจริง
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-base font-bold text-[#1E293B]">3. ขอบเขตความรับผิดชอบด้านการเงิน ภาษี กฎหมาย และสุขภาพ</h2>
          <ul className="list-disc pl-5 space-y-1.5 text-slate-600">
            <li>
              <strong>เครื่องมือการเงิน ภาษี สินเชื่อ และการลงทุน:</strong> เป็นการจำลองตัวเลขตามสมมติฐานที่ผู้ใช้กรอก
              ไม่รวมเงื่อนไขเฉพาะรายบุคคล ค่าธรรมเนียมแฝง หรือความผันผวนของตลาดจริง
            </li>
            <li>
              <strong>แบบฟอร์มสัญญาและเอกสาร:</strong> เป็นโครงร่างมาตรฐานเบื้องต้น ควรปรับแก้และปรึกษาผู้เชี่ยวชาญด้านกฎหมายสำหรับธุรกรรมมูลค่าสูง
            </li>
            <li>
              <strong>เครื่องมือสุขภาพ (เช่น BMR/TDEE, น้ำดื่ม, ออกกำลังกาย):</strong> ใช้เพื่อการดูแลสุขภาพทั่วไปเท่านั้น
              ไม่สามารถทดแทนการวินิจฉัยหรือคำแนะนำจากแพทย์ได้
            </li>
          </ul>
        </section>

        <section className="space-y-2">
          <h2 className="text-base font-bold text-[#1E293B]">4. ความรับผิดชอบของผู้ใช้งาน</h2>
          <p>
            ผู้ใช้ตกลงว่าจะไม่นำเครื่องมือบนเว็บไซต์ไปใช้เพื่อวัตถุประสงค์ที่ผิดกฎหมาย ปลอมแปลงเอกสาร หรือละเมิดสิทธิของผู้อื่น
            และควรตรวจสอบความถูกต้องของเอกสาร/ตัวเลขที่สร้างขึ้นก่อนนำไปใช้งานจริงทุกครั้ง
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-base font-bold text-[#1E293B]">5. การปรับปรุงบริการและข้อกำหนด</h2>
          <p>
            เราอาจเพิ่ม ปรับปรุง หรือเปลี่ยนแปลงเครื่องมือ รวมถึงแก้ไขข้อกำหนดการใช้งานนี้เป็นครั้งคราวเพื่อให้ทันสมัย
            หากพบข้อผิดพลาดของสูตรคำนวณหรือข้อมูล สามารถแจ้งทีมงานได้ที่หน้า{" "}
            <Link href="/contact" className="font-semibold text-[#0F766E] underline underline-offset-4">
              ติดต่อเรา
            </Link>
          </p>
        </section>
      </div>
    </div>
  );
}
