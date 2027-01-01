import type { NextRequest } from "next/server";
import { TOOLS, getCategoryLabel } from "@/data/tools";
import { createOgImageResponse } from "@/lib/ogCard";

export async function GET(request: NextRequest) {
  const slug = request.nextUrl.searchParams.get("tool")?.trim() ?? "";
  const tool = TOOLS.find((t) => t.slug === slug);

  if (!tool) {
    return createOgImageResponse({
      title: "KrobProm (ครบพร้อม)",
      subtitle: `${TOOLS.length} เครื่องมือฟรีเพื่อคนไทย — จัดการเอกสาร ราชการ สิทธิ และวางแผนชีวิตในเบราว์เซอร์ 100%`,
      categoryLabel: `${TOOLS.length} เครื่องมือฟรีเพื่อคนไทย`,
    });
  }

  return createOgImageResponse({
    title: tool.name,
    subtitle: tool.tagline,
    categoryLabel: getCategoryLabel(tool.category),
    badgeText: "Client-side 100% • ไม่อัปโหลดไฟล์",
  });
}
