import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ComingSoonPage from "@/components/ComingSoonPage";

const LABELS: Record<string, string> = {
  fmcg: "FMCG & Retail",
  pharmaceuticals: "Pharmaceuticals",
};

export function generateStaticParams() {
  return Object.keys(LABELS).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const label = LABELS[slug] ?? "This experience";
  return {
    title: `${label} — Coming Soon — Namuste`,
    robots: { index: false, follow: false },
    alternates: { canonical: `/coming-soon/${slug}` },
  };
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const label = LABELS[slug];
  if (!label) notFound();
  return <ComingSoonPage label={label} />;
}
