// Thin client for the Namuste CMS (a separate Payload service — see namuste-cms repo).
// Server-side reads hit the CMS directly; nothing here ever exposes write access beyond
// the CMS's own public "create a comment" endpoint, which the CMS itself locks down.

export const CMS_URL = (process.env.CMS_URL || "http://localhost:3100").replace(/\/$/, "");

export type CmsMedia = {
  id: number;
  url: string;
  alt: string;
  width?: number;
  height?: number;
  mimeType?: string;
};

export type CmsTag = {
  id: number;
  name: string;
  slug: string;
};

export type LexicalNode = {
  type: string;
  format?: number | string;
  text?: string;
  children?: LexicalNode[];
  tag?: string;
  listType?: "bullet" | "number";
  fields?: { url?: string; newTab?: boolean };
  value?: number | CmsMedia;
  [key: string]: unknown;
};

export type CmsPost = {
  id: number;
  title: string;
  slug: string;
  excerpt?: string;
  publishedAt?: string;
  createdAt: string;
  updatedAt: string;
  coverImage?: CmsMedia | null;
  tags?: CmsTag[];
  content: { root: LexicalNode };
};

export type CmsComment = {
  id: number;
  name: string;
  body: string;
  createdAt: string;
};

// Absolute URL for an asset the CMS returned (its `url` fields are relative to its own origin).
export function cmsAssetUrl(url?: string | null): string | undefined {
  if (!url) return undefined;
  return url.startsWith("http") ? url : `${CMS_URL}${url}`;
}

async function cmsFetch<T>(
  path: string,
  revalidateSeconds: number,
  headers?: Record<string, string>,
): Promise<T | null> {
  try {
    const res = await fetch(`${CMS_URL}${path}`, {
      headers,
      // Preview requests must never be cached, and must each hit the CMS fresh.
      ...(headers ? { cache: "no-store" } : { next: { revalidate: revalidateSeconds } }),
    });
    if (!res.ok) return null;
    return (await res.json()) as T;
  } catch {
    // The CMS being briefly unreachable shouldn't take the whole site down.
    return null;
  }
}

// Checks a preview request's secret against the CMS's PREVIEW_SECRET (must match exactly —
// set in both this project's and namuste-cms's env vars).
export function isPreviewAuthorized(secret: string | undefined | null): boolean {
  const expected = process.env.PREVIEW_SECRET;
  return Boolean(expected && secret && secret === expected);
}

export async function getPosts(): Promise<CmsPost[]> {
  const data = await cmsFetch<{ docs: CmsPost[] }>(
    "/api/posts?depth=1&limit=100&sort=-publishedAt",
    60,
  );
  return data?.docs ?? [];
}

export async function getPostBySlug(slug: string, preview = false): Promise<CmsPost | null> {
  const draftParam = preview ? "&draft=true" : "";
  const data = await cmsFetch<{ docs: CmsPost[] }>(
    `/api/posts?depth=1&where[slug][equals]=${encodeURIComponent(slug)}${draftParam}`,
    60,
    preview && process.env.PREVIEW_SECRET
      ? { "x-preview-secret": process.env.PREVIEW_SECRET }
      : undefined,
  );
  return data?.docs?.[0] ?? null;
}

export async function getApprovedComments(postId: number): Promise<CmsComment[]> {
  const data = await cmsFetch<{ docs: CmsComment[] }>(
    `/api/comments?where[post][equals]=${postId}&sort=-createdAt&limit=100`,
    0,
  );
  return data?.docs ?? [];
}
