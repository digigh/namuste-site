import type { MetadataRoute } from "next";
import { INDUSTRIES, PROFESSIONS } from "@/lib/experienceSimulations";
import { getPosts } from "@/lib/cms";

const SITE_URL = "https://namuste.com";

const STATIC_ROUTES: Array<{ path: string; changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"]; priority: number }> = [
  { path: "/", changeFrequency: "weekly", priority: 1 },
  { path: "/platform", changeFrequency: "monthly", priority: 0.8 },
  { path: "/product", changeFrequency: "monthly", priority: 0.8 },
  { path: "/product/voice-ai", changeFrequency: "monthly", priority: 0.7 },
  { path: "/product/web-ai", changeFrequency: "monthly", priority: 0.7 },
  { path: "/product/whatsapp-ai", changeFrequency: "monthly", priority: 0.7 },
  { path: "/solutions", changeFrequency: "monthly", priority: 0.7 },
  { path: "/how-it-works", changeFrequency: "monthly", priority: 0.7 },
  { path: "/pricing", changeFrequency: "monthly", priority: 0.8 },
  { path: "/use-cases", changeFrequency: "monthly", priority: 0.6 },
  { path: "/enterprise", changeFrequency: "monthly", priority: 0.6 },
  { path: "/dentist_reach", changeFrequency: "monthly", priority: 0.6 },
  { path: "/contact", changeFrequency: "monthly", priority: 0.5 },
  { path: "/blog", changeFrequency: "daily", priority: 0.7 },
  { path: "/industries/agriculture", changeFrequency: "monthly", priority: 0.6 },
  { path: "/industries/distribution", changeFrequency: "monthly", priority: 0.6 },
  { path: "/industries/doctors-and-clinics", changeFrequency: "monthly", priority: 0.6 },
  { path: "/industries/education", changeFrequency: "monthly", priority: 0.6 },
  { path: "/industries/fmcg", changeFrequency: "monthly", priority: 0.6 },
  { path: "/industries/pharmaceuticals", changeFrequency: "monthly", priority: 0.6 },
  { path: "/industries/professional-services", changeFrequency: "monthly", priority: 0.6 },
  { path: "/industries/research", changeFrequency: "monthly", priority: 0.6 },
  { path: "/industries/salons", changeFrequency: "monthly", priority: 0.6 },
  { path: "/responsible-ai", changeFrequency: "yearly", priority: 0.3 },
  { path: "/trust", changeFrequency: "yearly", priority: 0.3 },
  { path: "/privacy", changeFrequency: "yearly", priority: 0.3 },
  { path: "/privacy-policy", changeFrequency: "yearly", priority: 0.3 },
  { path: "/terms", changeFrequency: "yearly", priority: 0.3 },
  { path: "/terms-of-use", changeFrequency: "yearly", priority: 0.3 },
];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const now = new Date();

  const staticEntries: MetadataRoute.Sitemap = STATIC_ROUTES.map((route) => ({
    url: `${SITE_URL}${route.path}`,
    lastModified: now,
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));

  const experienceEntries: MetadataRoute.Sitemap = [
    ...PROFESSIONS.map((p) => ({
      url: `${SITE_URL}/experience/professionals/${p.slug}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
    ...INDUSTRIES.map((i) => ({
      url: `${SITE_URL}/experience/enterprises/${i.slug}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
  ];

  let postEntries: MetadataRoute.Sitemap = [];
  try {
    const posts = await getPosts();
    postEntries = posts.map((post) => ({
      url: `${SITE_URL}/blog/${post.slug}`,
      lastModified: post.publishedAt ? new Date(post.publishedAt) : now,
      changeFrequency: "monthly" as const,
      priority: 0.6,
    }));
  } catch {
    // CMS unreachable at build/request time — ship the sitemap without posts rather than failing it entirely.
  }

  return [...staticEntries, ...experienceEntries, ...postEntries];
}
