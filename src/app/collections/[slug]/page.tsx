import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Clock, Layers } from "lucide-react";
import { TOOL_COLLECTIONS, getCollectionBySlug } from "@/data/collections";
import { TOOLS } from "@/data/tools";
import { getCategoryLabel } from "@/data/toolMeta";
import { buildBreadcrumbJsonLd } from "@/lib/toolSeo";
import {
  CollectionWorkflowClient,
  type ResolvedCollectionStep,
} from "./CollectionWorkflowClient";

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || "https://krobprom.online";

export const dynamic = "force-static";
export const dynamicParams = false;

export function generateStaticParams() {
  return TOOL_COLLECTIONS.map((col) => ({ slug: col.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const col = getCollectionBySlug(slug);
  if (!col) return { title: "ไม่พบชุดเครื่องมือ" };

  return {
    title: `${col.title} (${col.steps.length} ขั้นตอน)`,
    description: col.description,
    alternates: {
      canonical: `/collections/${col.slug}`,
    },
    openGraph: {
      title: `${col.title} | KrobProm (ครบพร้อม)`,
      description: col.subtitle,
      url: `${SITE_URL}/collections/${col.slug}`,
    },
  };
}

export default async function CollectionDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const col = getCollectionBySlug(slug);
  if (!col) {
    notFound();
  }

  const bySlug = new Map(TOOLS.map((t) => [t.slug, t]));
  const resolvedSteps: ResolvedCollectionStep[] = col.steps
    .map((step) => {
      const tool = bySlug.get(step.slug);
      if (!tool) return null;
      return { ...step, tool };
    })
    .filter((item): item is ResolvedCollectionStep => Boolean(item));

  const otherCollections = TOOL_COLLECTIONS.filter((c) => c.slug !== col.slug);

  const breadcrumbJsonLd = JSON.stringify(
    buildBreadcrumbJsonLd(
      [
        { name: "หน้าหลัก", path: "/" },
        { name: "ชุดเครื่องมือตามสถานการณ์", path: "/collections" },
        { name: col.shortTitle, path: `/collections/${col.slug}` },
      ],
      SITE_URL
    )
  ).replace(/</g, "\\u003c");

  return (
    <div className="mx-auto w-full max-w-5xl px-4 py-6 sm:px-6 sm:py-10 space-y-8">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: breadcrumbJsonLd }}
      />

      <nav
        aria-label="เส้นทางหน้า"
        className="flex flex-wrap items-center gap-2 text-xs font-semibold text-slate-600"
      >
        <Link
          href="/collections"
          prefetch={false}
          className="liquid-glass inline-flex min-h-[40px] items-center gap-1.5 rounded-xl px-3.5 py-2 hover:text-[#0F766E] transition-colors"
        >
          <ArrowLeft className="h-3.5 w-3.5" strokeWidth={1.75} />
          ชุดเครื่องมือทั้งหมด
        </Link>
        <span className="text-slate-500">/</span>
        <Link
          href={`/categories/${col.category}`}
          prefetch={false}
          className="hover:text-[#0F766E] transition-colors"
        >
          {getCategoryLabel(col.category)}
        </Link>
        <span className="text-slate-500">/</span>
        <span className="text-[#0F766E]">{col.shortTitle}</span>
      </nav>

      <header className="ambient-hero-bg rounded-3xl border border-[#E2E8F0] p-6 sm:p-8 space-y-3">
        <div className="flex flex-wrap items-center gap-2">
          <span className="rounded-lg border border-[#FDE68A] bg-[#FFFBEB] px-2.5 py-1 text-xs font-bold text-[#B45309]">
            {col.badge}
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#99F6E4] bg-[#F0FDFA] px-3 py-1 text-xs font-semibold text-[#0F766E] tabular-nums">
            <Layers className="h-3.5 w-3.5" />
            {resolvedSteps.length} ขั้นตอน
          </span>
          <span className="inline-flex items-center gap-1 text-xs font-semibold text-slate-600 tabular-nums">
            <Clock className="h-3.5 w-3.5" />
            ใช้เวลาประมาณ {col.estimatedMinutes} นาที
          </span>
        </div>
        <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-[#1E293B] leading-tight">
          {col.title}
        </h1>
        <p className="text-sm sm:text-base font-medium text-slate-700 leading-relaxed">
          {col.subtitle}
        </p>
        <p className="text-xs sm:text-sm text-slate-600 leading-relaxed max-w-3xl">
          {col.description}
        </p>
      </header>

      <CollectionWorkflowClient
        collectionSlug={col.slug}
        steps={resolvedSteps}
      />

      {/* Other Collections */}
      <section aria-labelledby="other-collections-heading" className="space-y-4">
        <h2
          id="other-collections-heading"
          className="text-base sm:text-lg font-bold text-[#1E293B]"
        >
          ชุดเครื่องมือสถานการณ์อื่นที่น่าสนใจ
        </h2>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {otherCollections.map((other) => (
            <Link
              key={other.slug}
              href={`/collections/${other.slug}`}
              prefetch={false}
              className="liquid-glass-card rounded-2xl p-4 hover:-translate-y-0.5 transition-all"
            >
              <span className="text-[11px] font-bold text-[#0F766E]">
                {other.steps.length} ขั้นตอน • {other.badge}
              </span>
              <p className="mt-1 text-sm font-bold text-[#1E293B]">
                {other.shortTitle}
              </p>
              <p className="mt-1 line-clamp-2 text-xs text-slate-600 leading-relaxed">
                {other.subtitle}
              </p>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
