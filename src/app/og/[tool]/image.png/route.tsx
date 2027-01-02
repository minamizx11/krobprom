import {
  TOOLS,
  TOOL_CATEGORIES,
  getCategoryLabel,
  type ToolCategory,
} from "@/data/tools";
import { UNIVERSAL_SLUGS_SET } from "@/data/catalog1000";
import { createOgImageResponse } from "@/lib/ogCard";

export const dynamic = "force-static";

export function generateStaticParams() {
  const coreParams = TOOLS.filter((tool) => !UNIVERSAL_SLUGS_SET.has(tool.slug)).map(
    (tool) => ({ tool: tool.slug })
  );
  const categoryParams = TOOL_CATEGORIES.map((cat) => ({
    tool: `cat-${cat.id}`,
  }));
  return [...coreParams, ...categoryParams];
}

export async function GET(
  _request: Request,
  context: { params: Promise<{ tool: string }> }
) {
  const { tool: slug } = await context.params;

  if (slug.startsWith("cat-")) {
    const catId = slug.slice(4) as ToolCategory;
    const catMeta = TOOL_CATEGORIES.find((c) => c.id === catId);
    if (catMeta) {
      return createOgImageResponse({
        title: `หมวด${catMeta.label}`,
        subtitle: catMeta.description,
        categoryLabel: `KrobProm • ${TOOLS.length} เครื่องมือฟรี`,
        badgeText: "Client-side 100% • ไม่อัปโหลดไฟล์",
      });
    }
  }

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
