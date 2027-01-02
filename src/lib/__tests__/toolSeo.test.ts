import { describe, expect, it } from "vitest";
import { TOOLS } from "@/data/tools";
import {
  CUSTOM_TOOL_FAQS,
  HOME_FAQS,
  buildHomeJsonLd,
  buildToolJsonLd,
  getRelatedTools,
  getToolByPathname,
  getToolFaqs,
} from "../toolSeo";

describe("toolSeo helpers", () => {
  it("resolves tool by pathname with or without trailing slash", () => {
    const watermark = getToolByPathname("/tools/watermark");
    expect(watermark?.slug).toBe("watermark");

    const watermarkSlash = getToolByPathname("/tools/watermark/");
    expect(watermarkSlash?.slug).toBe("watermark");

    expect(getToolByPathname("/tools/non-existent")).toBeUndefined();
    expect(getToolByPathname(null)).toBeUndefined();
  });

  it("returns 6 deterministic related tools excluding self for every tool", () => {
    for (const tool of TOOLS) {
      const relatedA = getRelatedTools(tool, 6);
      const relatedB = getRelatedTools(tool, 6);

      expect(relatedA).toHaveLength(6);
      expect(relatedA.map((t) => t.id)).toEqual(relatedB.map((t) => t.id));
      expect(relatedA.some((t) => t.id === tool.id)).toBe(false);
      expect(new Set(relatedA.map((t) => t.id)).size).toBe(6);
      expect(relatedA.some((t) => t.category === tool.category)).toBe(true);
    }
  });

  it("produces at least 4 non-empty Thai FAQs for all 100 tools", () => {
    for (const tool of TOOLS) {
      const faqs = getToolFaqs(tool);
      expect(faqs.length).toBeGreaterThanOrEqual(4);
      for (const faq of faqs) {
        expect(faq.question.trim().length).toBeGreaterThan(5);
        expect(faq.answer.trim().length).toBeGreaterThan(20);
      }
    }
  });

  it("includes custom flagship FAQ for watermark tool", () => {
    const watermark = TOOLS.find((t) => t.slug === "watermark")!;
    const faqs = getToolFaqs(watermark);
    expect(faqs[0].question).toContain("PDPA");
  });

  it("ensures every CUSTOM_TOOL_FAQS slug exists in TOOLS and has no duplicate questions", () => {
    const validSlugs = new Set(TOOLS.map((t) => t.slug));
    const customEntries = Object.entries(CUSTOM_TOOL_FAQS);
    expect(customEntries.length).toBeGreaterThanOrEqual(28);

    const allCustomQuestions = new Set<string>();

    for (const [slug, items] of customEntries) {
      expect(validSlugs.has(slug), `Unknown slug in CUSTOM_TOOL_FAQS: ${slug}`).toBe(true);
      expect(items && items.length > 0, `Empty FAQ list for slug: ${slug}`).toBe(true);

      for (const faq of items ?? []) {
        const normalizedQ = faq.question.trim().toLowerCase();
        expect(normalizedQ.length).toBeGreaterThan(10);
        expect(faq.answer.trim().length).toBeGreaterThan(30);
        expect(
          allCustomQuestions.has(normalizedQ),
          `Duplicate custom FAQ question detected: ${faq.question}`
        ).toBe(false);
        allCustomQuestions.add(normalizedQ);
      }

      const tool = TOOLS.find((t) => t.slug === slug)!;
      const mergedFaqs = getToolFaqs(tool);
      const mergedQuestions = mergedFaqs.map((f) => f.question.trim().toLowerCase());
      expect(new Set(mergedQuestions).size).toBe(mergedQuestions.length);
    }
  });

  it("builds valid Schema.org JSON-LD graph with WebApplication, BreadcrumbList, and FAQPage", () => {
    const tool = TOOLS[0];
    const faqs = getToolFaqs(tool);
    const jsonLd = buildToolJsonLd(tool, faqs, "https://example.com/");

    expect(jsonLd["@context"]).toBe("https://schema.org");
    expect(jsonLd["@graph"]).toHaveLength(3);

    const types = jsonLd["@graph"].map((node) => node["@type"]);
    expect(types).toEqual(["WebApplication", "BreadcrumbList", "FAQPage"]);

    const webApp = jsonLd["@graph"][0] as { url: string; inLanguage: string };
    expect(webApp.url).toBe(`https://example.com${tool.href}`);
    expect(webApp.inLanguage).toBe("th");

    const faqPage = jsonLd["@graph"][2] as { mainEntity: unknown[] };
    expect(faqPage.mainEntity).toHaveLength(faqs.length);
  });

  it("builds valid Home JSON-LD with WebSite SearchAction, Organization, ItemList, and FAQPage", () => {
    const jsonLd = buildHomeJsonLd("https://example.com/");
    expect(jsonLd["@context"]).toBe("https://schema.org");
    expect(jsonLd["@graph"]).toHaveLength(4);

    const types = jsonLd["@graph"].map((node) => node["@type"]);
    expect(types).toEqual(["WebSite", "Organization", "ItemList", "FAQPage"]);

    const webSite = jsonLd["@graph"][0] as {
      potentialAction: { target: { urlTemplate: string } };
    };
    expect(webSite.potentialAction.target.urlTemplate).toBe(
      "https://example.com/?q={search_term_string}"
    );
    expect(HOME_FAQS.length).toBeGreaterThanOrEqual(4);
  });
});
