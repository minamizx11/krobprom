# KrobProm (ครบพร้อม)

[![CI](https://github.com/minamizx11/krobprom/actions/workflows/ci.yml/badge.svg)](https://github.com/minamizx11/krobprom/actions/workflows/ci.yml)

ชุดเครื่องมือจัดการเอกสาร ราชการ สิทธิ และวางแผนชีวิตสำหรับคนไทยแบบ **Client-side 100% (Zero Upload)** พัฒนาด้วย Next.js (App Router), TypeScript, Tailwind CSS และ Vitest

> **หมายเหตุ:** KrobProm เป็นเครื่องมืออิสระพัฒนาเพื่ออำนวยความสะดวกประชาชน ไม่ใช่เว็บไซต์ของหน่วยงานราชการ

## เครื่องมือทั้ง 10 รายการ
1. **พร้อมยื่น (`/tools/watermark`)** — ขีดคร่อมสำเนาบัตรประชาชนบน HTML5 Canvas ส่งออก JPG/PNG ในเครื่อง 100%
2. **จัดรูปติดบัตร 4×6 นิ้ว (`/tools/id-photo`)** — จัดเรียงรูป 1 / 1.5 / 2 นิ้ว และพาสปอร์ต 300 DPI พร้อมเส้นนำสายตาและรอยตัด
3. **รวมรูป & ย่อ PDF (`/tools/pdf-prep`)** — รวมหลายภาพเป็น PDF และย่อขนาดไฟล์ PDF ในเบราว์เซอร์ 100%
4. **Smart Checklist ติดต่อราชการ (`/tools/checklist`)** — เช็กลิสต์เอกสารตามเงื่อนไขจริงพร้อมบันทึกใน `localStorage`
5. **เช็กสิทธิรัฐ & ประกันสังคม (`/tools/rights`)** — สรุปสิทธิ ม.33 / ม.39 / ม.40 / บัตรทอง ตามช่วงอายุและภาษี
6. **ตรวจจุดเสี่ยงสัญญาเช่าหอพัก (`/tools/dorm-contract`)** — คัดกรองเงื่อนไขสัญญาเช่าอ้างอิงประกาศ สคบ.
7. **ศูนย์รวมเช็กก่อนโอน (`/tools/scam-check`)** — ตรวจสูตร Checksum เลข 13 หลักและสแกนคำต้องสงสัยใน SMS/แชตแบบ Offline
8. **คำนวณค่าไฟ & มิเตอร์ TOU (`/tools/electric-tou`)** — เปรียบเทียบอัตราก้าวหน้าจริง (กฟน./กฟภ. 1.1.2) กับมิเตอร์ TOU
9. **Smart Thai Leave Planner (`/tools/leave-planner`)** — วางแผนวันลาหยุดยาวและส่งออกไฟล์ปฏิทิน `.ics`
10. **หารบิล & สร้าง QR พร้อมเพย์ (`/tools/promptpay-split`)** — หารเท่ากัน/ตามรายการ + สร้าง QR พร้อมเพย์มาตรฐาน ธปท. (EMVCo CRC16)

## คำสั่งสำหรับพัฒนาและทดสอบ

```bash
npm install
npm run dev       # รันเซิร์ฟเวอร์พัฒนาที่ http://localhost:3000
npm test          # รัน Vitest Unit Tests
npm run lint      # ตรวจสอบ ESLint
npm run build     # Build Production
```
