import { notFound } from "next/navigation";
import {
  UNIVERSAL_TOOLS,
  getUniversalToolBySlug,
} from "@/data/catalog1000";
import { createToolMetadata } from "@/lib/toolMetadata";
import { UniversalToolClient } from "@/components/UniversalToolClient";

export const dynamic = "force-static";
export const dynamicParams = false;

export function generateStaticParams() {
  return UNIVERSAL_TOOLS.map((spec) => ({ slug: spec.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  return createToolMetadata(slug);
}

export default async function UniversalToolPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const spec = getUniversalToolBySlug(slug);
  if (!spec) {
    notFound();
  }
  return <UniversalToolClient key={spec.slug} spec={spec} />;
}
