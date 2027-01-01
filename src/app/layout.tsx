import type { Metadata, Viewport } from "next";
import { IBM_Plex_Sans_Thai, Inter } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { PrivacyModal, PrivacyModalProvider } from "@/components/PrivacyModal";
import { ToastProvider } from "@/components/Toast";
import { PwaRegister } from "@/components/PwaRegister";
import {
  CommandPalette,
  CommandPaletteProvider,
} from "@/components/CommandPalette";
import { TOOLS } from "@/data/tools";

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

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || "https://krobprom.vercel.app";

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#0F766E" },
    { media: "(prefers-color-scheme: dark)", color: "#0F172A" },
  ],
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default:
      "KrobProm (ครบพร้อม) — ชุดเครื่องมือเอกสาร ราชการ และสิทธิคนไทยแบบ Client-side 100%",
    template: "%s | KrobProm (ครบพร้อม)",
  },
  description: `รวม ${TOOLS.length} เครื่องมือฟรีเพื่อคนไทย ขีดคร่อมสำเนาบัตร จัดรูปติดบัตร เซ็นชื่อลง PDF รวม/แยก/ย่อ PDF แปลงย่อรูป ลบพิกัด GPS สร้าง QR Code เช็กลิสต์ราชการ เช็กสิทธิ ตรวจสัญญาหอพัก ค่าไฟ TOU และหารบิลพร้อมเพย์ ประมวลผลในเบราว์เซอร์ 100% ไม่อัปโหลดไฟล์`,
  icons: {
    icon: [
      { url: "/icons/icon-192.png", sizes: "192x192", type: "image/png" },
      { url: "/icons/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
    apple: [
      { url: "/icons/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
    ],
  },
  openGraph: {
    type: "website",
    locale: "th_TH",
    siteName: "KrobProm (ครบพร้อม)",
    title: `KrobProm (ครบพร้อม) — ${TOOLS.length} เครื่องมือเอกสาร ราชการ และสิทธิคนไทยแบบ Client-side 100%`,
    description: `รวม ${TOOLS.length} เครื่องมือฟรีเพื่อคนไทย ทำงานในเบราว์เซอร์ 100% ไม่อัปโหลดไฟล์ส่วนตัวขึ้นเซิร์ฟเวอร์`,
  },
  twitter: {
    card: "summary_large_image",
    title: `KrobProm (ครบพร้อม) — ${TOOLS.length} เครื่องมือฟรีเพื่อคนไทย`,
    description:
      "ขีดคร่อมบัตร จัดรูปติดบัตร ย่อ/เซ็น PDF ภาษี เงินเดือน ผ่อนบ้าน/รถ ใบเสนอราคา GPA และเครื่องมือชีวิตประจำวัน แบบ Client-side 100%",
  },
  verification: {
    google: "kVdR0uzOUxIHUGQwCeOY99rsnVHCvX-XUDB9XBETujA",
  },
  other: {
    "google-adsense-account": "ca-pub-9635427268263197",
  },
};

const THEME_INIT_SCRIPT = `(function(){try{var t=localStorage.getItem('krobprom-theme');var d=t==='dark'||(!t&&window.matchMedia('(prefers-color-scheme: dark)').matches);if(d)document.documentElement.classList.add('dark');}catch(e){}})();`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="th"
      suppressHydrationWarning
      className={`${ibmPlexSansThai.variable} ${inter.variable} h-full antialiased`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
      </head>
      <body className="min-h-full flex flex-col bg-[#F8FAFC] text-[#1E293B]">
        <PrivacyModalProvider>
          <CommandPaletteProvider>
            <ToastProvider>
              <Navbar />
              <main className="flex-1">{children}</main>
              <Footer />
              <PrivacyModal />
              <CommandPalette />
              <PwaRegister />
            </ToastProvider>
          </CommandPaletteProvider>
        </PrivacyModalProvider>
      </body>
    </html>
  );
}
