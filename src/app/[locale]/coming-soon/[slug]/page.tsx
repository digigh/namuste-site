import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getTranslations } from "next-intl/server";
import ComingSoonPage from "@/components/ComingSoonPage";

const SLUGS = ["fmcg", "pharmaceuticals"] as const;
const LABEL_KEYS: Record<string, string> = {
  fmcg: "fmcgRetail",
  pharmaceuticals: "pharmaceuticals",
};

export function generateStaticParams() {
  return SLUGS.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const t = await getTranslations("Footer");
  const key = LABEL_KEYS[slug];
  const label = key ? t(key) : "This experience";
  return {
    title: `${label} — Coming Soon — Namuste`,
    robots: { index: false, follow: false },
    alternates: { canonical: `/coming-soon/${slug}` },
  };
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const key = LABEL_KEYS[slug];
  if (!key) notFound();
  const t = await getTranslations("Footer");
  return <ComingSoonPage label={t(key)} />;
}
