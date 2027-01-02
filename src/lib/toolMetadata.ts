import type { Metadata } from "next";
import { TOOLS } from "@/data/tools";
import { UNIVERSAL_SLUGS_SET } from "@/data/catalog1000";

export function createToolMetadata(
  slug: string,
  overrides?: { title?: string; description?: string }
): Metadata {
  const tool = TOOLS.find((t) => t.slug === slug);
  const title = overrides?.title ?? tool?.name ?? "KrobProm (ครบพร้อม)";
  const description =
    overrides?.description ??
    tool?.description ??
    "ชุดเครื่องมือจัดการเอกสาร ราชการ และสิทธิคนไทยแบบ Client-side 100%";
  const ogImageUrl =
    tool && UNIVERSAL_SLUGS_SET.has(slug)
      ? `/og/cat-${encodeURIComponent(tool.category)}/image.png`
      : `/og/${encodeURIComponent(slug)}/image.png`;

  return {
    title,
    description,
    keywords: tool?.keywords,
    alternates: tool ? { canonical: tool.href } : undefined,
    openGraph: {
      title: `${title} | KrobProm (ครบพร้อม)`,
      description,
      type: "website",
      locale: "th_TH",
      siteName: "KrobProm (ครบพร้อม)",
      images: [
        {
          url: ogImageUrl,
          width: 1200,
          height: 630,
          alt: title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} | KrobProm (ครบพร้อม)`,
      description,
      images: [ogImageUrl],
    },
  };
}
