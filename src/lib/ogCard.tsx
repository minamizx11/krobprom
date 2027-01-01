import fs from "node:fs";
import path from "node:path";
import { ImageResponse } from "next/og";

export const OG_SIZE = {
  width: 1200,
  height: 630,
};

let cachedRegularFont: Buffer | null = null;
let cachedBoldFont: Buffer | null = null;

function loadThaiFonts() {
  if (!cachedRegularFont) {
    cachedRegularFont = fs.readFileSync(
      path.join(process.cwd(), "src/assets/fonts/IBMPlexSansThai-Regular.ttf")
    );
  }
  if (!cachedBoldFont) {
    cachedBoldFont = fs.readFileSync(
      path.join(process.cwd(), "src/assets/fonts/IBMPlexSansThai-Bold.ttf")
    );
  }
  return {
    regular: cachedRegularFont,
    bold: cachedBoldFont,
  };
}

export interface OgCardOptions {
  title: string;
  subtitle: string;
  categoryLabel: string;
  badgeText?: string;
}

export function createOgImageResponse(options: OgCardOptions): ImageResponse {
  const { regular, bold } = loadThaiFonts();
  const badgeText = options.badgeText ?? "Client-side 100% • ไม่อัปโหลดไฟล์";

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "56px 64px",
          background:
            "linear-gradient(135deg, #0F766E 0%, #115E59 52%, #0F172A 100%)",
          color: "#FFFFFF",
          fontFamily: '"IBM Plex Sans Thai"',
          position: "relative",
        }}
      >
        {/* Top row: Category + Client-side capsule */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            width: "100%",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              padding: "10px 22px",
              borderRadius: "9999px",
              backgroundColor: "rgba(253, 230, 138, 0.16)",
              border: "2px solid #FDE68A",
              color: "#FDE68A",
              fontSize: 22,
              fontWeight: 700,
            }}
          >
            {options.categoryLabel}
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              padding: "10px 22px",
              borderRadius: "9999px",
              backgroundColor: "rgba(240, 253, 250, 0.14)",
              border: "2px solid rgba(153, 246, 228, 0.65)",
              color: "#CCFBF1",
              fontSize: 20,
              fontWeight: 700,
            }}
          >
            {badgeText}
          </div>
        </div>

        {/* Middle: Title & Subtitle */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "20px",
            marginTop: "12px",
            marginBottom: "12px",
          }}
        >
          <div
            style={{
              fontSize: 58,
              fontWeight: 700,
              lineHeight: 1.2,
              color: "#FFFFFF",
              letterSpacing: "-0.01em",
            }}
          >
            {options.title}
          </div>
          <div
            style={{
              fontSize: 28,
              fontWeight: 400,
              lineHeight: 1.45,
              color: "#E2E8F0",
              maxWidth: "980px",
            }}
          >
            {options.subtitle}
          </div>
        </div>

        {/* Bottom brand bar */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "1px solid rgba(153, 246, 228, 0.3)",
            paddingTop: "24px",
            width: "100%",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
            <div
              style={{
                width: "48px",
                height: "48px",
                borderRadius: "14px",
                backgroundColor: "#F0FDFA",
                color: "#0F766E",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 26,
                fontWeight: 700,
              }}
            >
              ค
            </div>
            <div style={{ display: "flex", flexDirection: "column" }}>
              <div style={{ fontSize: 26, fontWeight: 700, color: "#FFFFFF" }}>
                KrobProm (ครบพร้อม)
              </div>
              <div style={{ fontSize: 18, fontWeight: 400, color: "#99F6E4" }}>
                ชุดเครื่องมือเอกสาร ราชการ และสิทธิคนไทย
              </div>
            </div>
          </div>

          <div
            style={{
              fontSize: 20,
              fontWeight: 700,
              color: "#99F6E4",
            }}
          >
            Zero Upload • ใช้ฟรีไม่ต้องสมัครสมาชิก
          </div>
        </div>
      </div>
    ),
    {
      ...OG_SIZE,
      fonts: [
        {
          name: "IBM Plex Sans Thai",
          data: regular,
          weight: 400,
          style: "normal",
        },
        {
          name: "IBM Plex Sans Thai",
          data: bold,
          weight: 700,
          style: "normal",
        },
      ],
    }
  );
}
