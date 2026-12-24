import React from "react";
import { getTranslations } from "next-intl/server";
import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import BlogCommentForm from "@/components/BlogCommentForm";
import { getPostBySlug, getApprovedComments, getPosts, cmsAssetUrl, isPreviewAuthorized } from "@/lib/cms";
import { RenderLexical } from "@/lib/renderLexical";

export const dynamic = "force-dynamic";

export async function generateStaticParams() {
  const posts = await getPosts();
  return posts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
  searchParams,
}: {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ preview?: string; secret?: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const { preview: previewParam, secret } = await searchParams;
  const preview = previewParam === "true" && isPreviewAuthorized(secret);
  const post = await getPostBySlug(slug, preview);
  if (!post) return { title: "Post not found — Namusté Blog" };
  return {
    title: `${post.title} — Namusté Blog`,
    description: post.excerpt,
    alternates: { canonical: `/blog/${slug}` },
    openGraph: post.coverImage ? { images: [{ url: cmsAssetUrl(post.coverImage.url) || "" }] } : undefined,
  };
}

function formatDate(iso?: string) {
  if (!iso) return "";
  return new Date(iso).toLocaleDateString("en-IN", { year: "numeric", month: "long", day: "numeric" });
}

export default async function BlogPostPage({
  params,
  searchParams,
}: {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ preview?: string; secret?: string }>;
}) {
  const { slug } = await params;
  const { preview: previewParam, secret } = await searchParams;
  const preview = previewParam === "true" && isPreviewAuthorized(secret);

  const post = await getPostBySlug(slug, preview);

  if (!post) notFound();

  const comments = await getApprovedComments(post.id);
  const t = await getTranslations("BlogPostPage");

  return (
    <>
      <Navbar />
      <main style={{ background: "var(--bg)", minHeight: "100vh" }}>
        {preview && (
          <div className="blog-preview-banner">{t("previewBanner")}</div>
        )}
        <article className="blog-post">
          <div className="blog-post-head">
            {post.tags && post.tags.length > 0 && (
              <div className="blog-card-tags">
                {post.tags.map((tag) => (
                  <span key={tag.id} className="blog-tag-chip">
                    {tag.name}
                  </span>
                ))}
              </div>
            )}
            <h1 className="blog-post-title">{post.title}</h1>
            <span className="blog-post-date">{formatDate(post.publishedAt)}</span>
          </div>

          {post.coverImage && (
            <div className="blog-post-cover-wrap">
              <Image
                src={cmsAssetUrl(post.coverImage.url) || ""}
                alt={post.coverImage.alt || post.title}
                fill
                sizes="(max-width: 800px) 100vw, 760px"
                priority
                className="blog-post-cover"
              />
            </div>
          )}

          <div className="blog-post-body">
            <RenderLexical root={post.content.root} />
          </div>

          <section className="blog-comments">
            <h2 className="blog-comments-title">
              {comments.length > 0 ? t("commentsCount", { count: comments.length }) : t("comments")}
            </h2>

            <div className="blog-comments-list">
              {comments.map((comment) => (
                <div key={comment.id} className="blog-comment-item">
                  <div className="blog-comment-meta">
                    <strong>{comment.name}</strong>
                    <span>{formatDate(comment.createdAt)}</span>
                  </div>
                  <p>{comment.body}</p>
                </div>
              ))}
            </div>

            <BlogCommentForm postId={post.id} />
          </section>
        </article>
      </main>
      <Footer />

      <style>{`
        .blog-preview-banner {
          position: sticky;
          top: 0;
          z-index: 50;
          text-align: center;
          padding: 10px 16px;
          background: #1F4D10;
          color: #fff;
          font-size: 13px;
          font-weight: 700;
          letter-spacing: 0.01em;
        }
        .blog-post {
          max-width: 760px;
          margin: 0 auto;
          padding: 140px 24px 120px;
        }
        .blog-post-head { text-align: center; margin-bottom: 36px; }
        .blog-card-tags { display: flex; gap: 6px; flex-wrap: wrap; justify-content: center; margin-bottom: 16px; }
        .blog-tag-chip {
          font-family: 'SF Mono', 'Menlo', monospace;
          font-size: 10px; font-weight: 700; letter-spacing: 0.05em;
          color: var(--green); background: var(--surface3);
          border-radius: 999px; padding: 4px 10px;
        }
        .blog-post-title {
          font-size: clamp(30px, 4.6vw, 44px);
          font-weight: 400; letter-spacing: -0.02em; line-height: 1.15;
          color: var(--text-ivory); margin: 0 0 14px;
        }
        .blog-post-date {
          font-family: 'SF Mono', 'Menlo', monospace;
          font-size: 12px; color: var(--text-dim);
        }
        .blog-post-cover-wrap {
          position: relative;
          width: 100%;
          aspect-ratio: 16 / 9;
          border-radius: var(--radius-4xl, 20px);
          margin-bottom: 40px;
          overflow: hidden;
        }
        .blog-post-cover {
          object-fit: cover;
        }
        .blog-post-body {
          font-size: 17px;
          line-height: 1.75;
          color: var(--text-body);
        }
        .blog-post-body h2 {
          font-size: 26px; font-weight: 700; color: var(--text-ivory);
          margin: 36px 0 14px; letter-spacing: -0.01em;
        }
        .blog-post-body h3 {
          font-size: 21px; font-weight: 700; color: var(--text-ivory);
          margin: 28px 0 12px;
        }
        .blog-post-body p { margin: 0 0 18px; }
        .blog-post-body ul { margin: 0 0 18px; padding-left: 22px; list-style: disc; }
        .blog-post-body ol { margin: 0 0 18px; padding-left: 22px; list-style: decimal; }
        .blog-post-body li { margin-bottom: 8px; }
        .blog-post-body a { color: var(--green); }
        .blog-post-body blockquote {
          border-left: 3px solid var(--green);
          margin: 0 0 18px; padding: 4px 0 4px 18px;
          color: var(--text-muted); font-style: italic;
        }
        .blog-post-body img { width: 100%; border-radius: 14px; margin: 10px 0 24px; }

        .blog-comments { margin-top: 64px; border-top: 1px solid var(--border); padding-top: 40px; }
        .blog-comments-title { font-size: 20px; font-weight: 700; color: var(--text-ivory); margin: 0 0 24px; }
        .blog-comments-list { display: flex; flex-direction: column; gap: 20px; margin-bottom: 32px; }
        .blog-comment-item {
          padding: 16px 18px; border-radius: 12px;
          background: var(--surface2); border: 1px solid var(--border);
        }
        .blog-comment-meta {
          display: flex; justify-content: space-between; align-items: baseline;
          font-size: 13px; color: var(--text-ivory); margin-bottom: 6px;
        }
        .blog-comment-meta span { color: var(--text-dim); font-family: 'SF Mono', 'Menlo', monospace; font-size: 11px; }
        .blog-comment-item p { margin: 0; color: var(--text-body); font-size: 14.5px; line-height: 1.6; }
      `}</style>
    </>
  );
}
