import React from "react";
import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { getPosts, cmsAssetUrl } from "@/lib/cms";

export const metadata: Metadata = {
  title: "Blog — Namusté",
  description:
    "Ideas, playbooks and updates on AI voice and chat receptionists for clinics, salons, distributors and more.",
  alternates: { canonical: "/blog" },
};

function formatDate(iso?: string) {
  if (!iso) return "";
  return new Date(iso).toLocaleDateString("en-IN", { year: "numeric", month: "short", day: "numeric" });
}

export default async function BlogIndexPage() {
  const posts = await getPosts();

  return (
    <>
      <Navbar />
      <main style={{ background: "var(--bg)", minHeight: "100vh" }}>
        <section className="blog-hero">
          <span className="blog-kicker">NAMUSTÉ BLOG</span>
          <h1 className="blog-h1">
            Ideas on never <span className="blog-accent">missing a call</span>.
          </h1>
          <p className="blog-sub">
            Playbooks, product updates and stories from clinics, salons, distributors and the teams
            building with Namusté.
          </p>
        </section>

        <section className="blog-grid-wrap">
          {posts.length === 0 ? (
            <p className="blog-empty">No posts yet — check back soon.</p>
          ) : (
            <div className="blog-grid">
              {posts.map((post) => (
                <Link key={post.id} href={`/blog/${post.slug}`} className="blog-card">
                  <div className="blog-card-image-wrap">
                    {post.coverImage ? (
                      <Image
                        src={cmsAssetUrl(post.coverImage.url) || ""}
                        alt={post.coverImage.alt || post.title}
                        className="blog-card-image"
                        fill
                        sizes="(max-width: 700px) 100vw, (max-width: 1100px) 50vw, 380px"
                      />
                    ) : (
                      <div className="blog-card-image-fallback" />
                    )}
                  </div>
                  <div className="blog-card-body">
                    {post.tags && post.tags.length > 0 && (
                      <div className="blog-card-tags">
                        {post.tags.slice(0, 2).map((tag) => (
                          <span key={tag.id} className="blog-tag-chip">
                            {tag.name}
                          </span>
                        ))}
                      </div>
                    )}
                    <h2 className="blog-card-title">{post.title}</h2>
                    {post.excerpt && <p className="blog-card-excerpt">{post.excerpt}</p>}
                    <span className="blog-card-date">{formatDate(post.publishedAt)}</span>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </section>
      </main>
      <Footer />

      <style>{`
        .blog-hero {
          max-width: 860px;
          margin: 0 auto;
          padding: 140px 24px 50px;
          text-align: center;
        }
        .blog-kicker {
          display: inline-block;
          font-family: 'SF Mono', 'Menlo', monospace;
          font-size: 11px;
          font-weight: 700;
          letter-spacing: 0.1em;
          color: var(--green);
          margin-bottom: 18px;
        }
        .blog-h1 {
          font-size: clamp(32px, 5vw, 52px);
          font-weight: 400;
          letter-spacing: -0.02em;
          line-height: 1.12;
          color: var(--text-ivory);
          margin: 0 0 16px;
        }
        .blog-accent {
          font-family: 'Newsreader', 'Playfair Display', Georgia, serif;
          font-style: italic;
          color: var(--green);
        }
        .blog-sub {
          font-size: 16px;
          color: var(--text-muted);
          line-height: 1.6;
          max-width: 560px;
          margin: 0 auto;
        }
        .blog-grid-wrap {
          max-width: 1200px;
          margin: 0 auto;
          padding: 10px 24px 120px;
        }
        .blog-empty {
          text-align: center;
          color: var(--text-muted);
          padding: 60px 0;
        }
        .blog-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 28px;
        }
        .blog-card {
          display: flex;
          flex-direction: column;
          text-decoration: none;
          border-radius: var(--radius-4xl, 20px);
          overflow: hidden;
          background: var(--surface2);
          border: 1px solid var(--border);
          transition: transform 0.25s ease, box-shadow 0.25s ease;
        }
        .blog-card:hover {
          transform: translateY(-4px);
          box-shadow: var(--shadow-subtle, 0 20px 60px rgba(0,0,0,.12));
        }
        .blog-card-image-wrap {
          position: relative;
          width: 100%;
          aspect-ratio: 16 / 10;
          overflow: hidden;
          background: var(--surface3);
        }
        .blog-card-image {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }
        .blog-card-image-fallback {
          width: 100%;
          height: 100%;
          background: linear-gradient(135deg, var(--surface3), var(--surface2));
        }
        .blog-card-body {
          padding: 20px 22px 24px;
          display: flex;
          flex-direction: column;
          gap: 10px;
        }
        .blog-card-tags {
          display: flex;
          gap: 6px;
          flex-wrap: wrap;
        }
        .blog-tag-chip {
          font-family: 'SF Mono', 'Menlo', monospace;
          font-size: 10px;
          font-weight: 700;
          letter-spacing: 0.05em;
          color: var(--green);
          background: var(--surface3);
          border-radius: 999px;
          padding: 4px 10px;
        }
        .blog-card-title {
          font-size: 19px;
          font-weight: 700;
          letter-spacing: -0.01em;
          color: var(--text-ivory);
          margin: 0;
          line-height: 1.3;
        }
        .blog-card-excerpt {
          font-size: 14px;
          color: var(--text-muted);
          line-height: 1.55;
          margin: 0;
          display: -webkit-box;
          -webkit-line-clamp: 3;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }
        .blog-card-date {
          font-family: 'SF Mono', 'Menlo', monospace;
          font-size: 11px;
          color: var(--text-dim);
          margin-top: auto;
        }
        @media (max-width: 900px) {
          .blog-grid { grid-template-columns: 1fr; }
        }
      `}</style>
    </>
  );
}
