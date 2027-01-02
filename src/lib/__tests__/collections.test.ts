import { describe, expect, it } from "vitest";
import { TOOL_COLLECTIONS, getCollectionBySlug } from "@/data/collections";
import { TOOLS, TOOL_CATEGORIES } from "@/data/tools";
import { buildBreadcrumbJsonLd, buildToolJsonLd, getToolFaqs } from "@/lib/toolSeo";

describe("TOOL_COLLECTIONS integrity & SEO breadcrumbs", () => {
  const validSlugs = new Set(TOOLS.map((t) => t.slug));
  const validCategories = new Set(TOOL_CATEGORIES.map((c) => c.id));

  it("contains at least 6 collections with unique slugs and valid categories", () => {
    expect(TOOL_COLLECTIONS.length).toBeGreaterThanOrEqual(6);
    const slugSet = new Set(TOOL_COLLECTIONS.map((c) => c.slug));
    expect(slugSet.size).toBe(TOOL_COLLECTIONS.length);

    for (const col of TOOL_COLLECTIONS) {
      expect(validCategories.has(col.category)).toBe(true);
      expect(col.steps.length).toBeGreaterThanOrEqual(5);
      expect(getCollectionBySlug(col.slug)?.slug).toBe(col.slug);
    }
  });

  it("references only real tool slugs that exist in TOOLS (100% valid)", () => {
    const missing: string[] = [];
    for (const col of TOOL_COLLECTIONS) {
      for (const step of col.steps) {
        if (!validSlugs.has(step.slug)) {
          missing.push(`${col.slug}:${step.slug}`);
        }
      }
    }
    expect(missing).toEqual([]);
  });

  it("builds valid Schema.org BreadcrumbList JSON-LD", () => {
    const jsonLd = buildBreadcrumbJsonLd(
      [
        { name: "หน้าหลัก", path: "/" },
        { name: "การเงิน & วางแผนชีวิต", path: "/categories/finance-life" },
      ],
      "https://krobprom.online/"
    );

    expect(jsonLd["@type"]).toBe("BreadcrumbList");
    expect(jsonLd.itemListElement).toEqual([
      {
        "@type": "ListItem",
        position: 1,
        name: "หน้าหลัก",
        item: "https://krobprom.online/",
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "การเงิน & วางแผนชีวิต",
        item: "https://krobprom.online/categories/finance-life",
      },
    ]);
  });

  it("links tool BreadcrumbList category step to /categories/[id]", () => {
    const sample = TOOLS[0];
    const schema = buildToolJsonLd(sample, getToolFaqs(sample), "https://krobprom.online");
    const breadcrumb = schema["@graph"].find((n) => n["@type"] === "BreadcrumbList") as {
      itemListElement: Array<{ position: number; item: string }>;
    };
    expect(breadcrumb).toBeDefined();
    expect(breadcrumb.itemListElement[1].item).toBe(
      `https://krobprom.online/categories/${sample.category}`
    );
  });
});
