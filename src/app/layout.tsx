import type { Metadata } from "next";
import { IBM_Plex_Sans_Thai, Inter } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { PrivacyModal, PrivacyModalProvider } from "@/components/PrivacyModal";
import { ToastProvider } from "@/components/Toast";

const ibmPlexSansThai = IBM_Plex_Sans_Thai({
  subsets: ["thai", "latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-ibm-plex-thai",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "KrobProm (ครบพร้อม) — ชุดเครื่องมือเอกสาร ราชการ และสิทธิคนไทยแบบ Client-side 100%",
    template: "%s | KrobProm (ครบพร้อม)",
  },
  description:
    "ชุดเครื่องมือฟรีสำหรับคนไทย ขีดคร่อมสำเนาบัตรประชาชน เช็กลิสต์ติดต่อราชการ เช็กสิทธิประกันสังคม ตรวจสัญญาเช่าหอพัก คำนวณค่าไฟ TOU วางแผนวันลาหยุดยาว และเช็กก่อนโอน ประมวลผลในเบราว์เซอร์ 100% ไม่อัปโหลดไฟล์",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="th"
      className={`${ibmPlexSansThai.variable} ${inter.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#F8FAFC] text-[#1E293B]">
        <PrivacyModalProvider>
          <ToastProvider>
            <Navbar />
            <main className="flex-1">{children}</main>
            <Footer />
            <PrivacyModal />
          </ToastProvider>
        </PrivacyModalProvider>
      </body>
    </html>
  );
}
