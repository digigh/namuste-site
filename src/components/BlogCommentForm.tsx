"use client";

import React, { useState } from "react";

const CMS_URL = (process.env.NEXT_PUBLIC_CMS_URL || "http://localhost:3100").replace(/\/$/, "");

export default function BlogCommentForm({ postId }: { postId: number }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [body, setBody] = useState("");
  const [status, setStatus] = useState<"idle" | "submitting" | "done" | "error">("idle");
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !body.trim()) return;

    setStatus("submitting");
    setError("");

    try {
      const res = await fetch(`${CMS_URL}/api/comments`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ post: postId, name, email, body }),
      });

      if (!res.ok) throw new Error("Could not submit your comment. Please try again.");

      setStatus("done");
      setName("");
      setEmail("");
      setBody("");
    } catch (err) {
      setStatus("error");
      setError(err instanceof Error ? err.message : "Something went wrong.");
    }
  };

  if (status === "done") {
    return (
      <div className="blog-comment-done">
        Thanks — your comment is in for review and will appear once approved.
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="blog-comment-form">
      <div className="blog-comment-row">
        <input
          type="text"
          placeholder="Your name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />
        <input
          type="email"
          placeholder="Your email (not published)"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
      </div>
      <textarea
        placeholder="Write a comment…"
        value={body}
        onChange={(e) => setBody(e.target.value)}
        rows={4}
        required
      />
      {error && <div className="blog-comment-error">{error}</div>}
      <button type="submit" disabled={status === "submitting"}>
        {status === "submitting" ? "Submitting…" : "Post comment"}
      </button>

      <style>{`
        .blog-comment-form { display: flex; flex-direction: column; gap: 12px; }
        .blog-comment-row { display: flex; gap: 12px; flex-wrap: wrap; }
        .blog-comment-row input, .blog-comment-form textarea {
          flex: 1 1 220px;
          padding: 12px 14px;
          border-radius: 10px;
          border: 1px solid var(--border2);
          background: var(--surface);
          color: var(--text-ivory);
          font-size: 14px;
          font-family: inherit;
        }
        .blog-comment-form textarea { resize: vertical; }
        .blog-comment-form button {
          align-self: flex-start;
          padding: 11px 22px;
          border-radius: 999px;
          border: none;
          background: linear-gradient(135deg,#00E575 0%,#00B853 45%,#9BEA16 100%);
          color: #05180D;
          font-weight: 800;
          font-size: 13.5px;
          cursor: pointer;
        }
        .blog-comment-form button:disabled { opacity: 0.6; cursor: default; }
        .blog-comment-error { color: var(--coral); font-size: 13px; }
        .blog-comment-done {
          padding: 18px 20px;
          border-radius: 12px;
          background: var(--surface2);
          border: 1px solid var(--border);
          color: var(--text-body);
          font-size: 14.5px;
        }
      `}</style>
    </form>
  );
}
