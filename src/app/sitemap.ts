import type { MetadataRoute } from "next";
import { TOOLS, TOOL_CATEGORIES } from "@/data/tools";
import { TOOL_COLLECTIONS } from "@/data/collections";

export const dynamic = "force-static";

const BASE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://krobprom.online"
).replace(/\/+$/, "");

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  const homeEntry: MetadataRoute.Sitemap[number] = {
    url: `${BASE_URL}/`,
    lastModified,
    changeFrequency: "weekly",
    priority: 1,
  };

  const hubEntries: MetadataRoute.Sitemap = [
    {
      url: `${BASE_URL}/tools`,
      lastModified,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${BASE_URL}/collections`,
      lastModified,
      changeFrequency: "weekly",
      priority: 0.9,
    },
  ];

  const categoryEntries: MetadataRoute.Sitemap = TOOL_CATEGORIES.map((cat) => ({
    url: `${BASE_URL}/categories/${cat.id}`,
    lastModified,
    changeFrequency: "weekly",
    priority: 0.85,
  }));

  const collectionEntries: MetadataRoute.Sitemap = TOOL_COLLECTIONS.map(
    (col) => ({
      url: `${BASE_URL}/collections/${col.slug}`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.85,
    })
  );

  const staticPages: MetadataRoute.Sitemap = [
    "/about",
    "/privacy",
    "/terms",
    "/contact",
  ].map((path) => ({
    url: `${BASE_URL}${path}`,
    lastModified,
    changeFrequency: "monthly",
    priority: 0.5,
  }));

  const toolEntries: MetadataRoute.Sitemap = TOOLS.map((tool) => ({
    url: `${BASE_URL}${tool.href}`,
    lastModified,
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  return [
    homeEntry,
    ...hubEntries,
    ...categoryEntries,
    ...collectionEntries,
    ...staticPages,
    ...toolEntries,
  ];
}
