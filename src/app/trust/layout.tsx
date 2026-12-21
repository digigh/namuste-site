import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Trust, Governance & Boundaries — Namuste",
  description:
    "How Namuste operates with strict domain boundaries, verifiable data governance, PII masking, and deterministic human escalation.",
  alternates: { canonical: "/trust" },
};

export default function TrustLayout({ children }: { children: React.ReactNode }) {
  return children;
}
