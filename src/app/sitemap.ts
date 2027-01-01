import type { MetadataRoute } from "next";
import { TOOLS } from "@/data/tools";

export const dynamic = "force-static";

const BASE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://krobprom.pages.dev"
).replace(/\/+$/, "");

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  const homeEntry: MetadataRoute.Sitemap[number] = {
    url: `${BASE_URL}/`,
    lastModified,
    changeFrequency: "weekly",
    priority: 1,
  };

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

  return [homeEntry, ...staticPages, ...toolEntries];
}
