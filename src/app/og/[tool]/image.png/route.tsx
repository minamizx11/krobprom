import { TOOLS, getCategoryLabel } from "@/data/tools";
import { createOgImageResponse } from "@/lib/ogCard";

export const dynamic = "force-static";

export function generateStaticParams() {
  return TOOLS.map((tool) => ({ tool: tool.slug }));
}

export async function GET(
  _request: Request,
  context: { params: Promise<{ tool: string }> }
) {
  const { tool: slug } = await context.params;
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
