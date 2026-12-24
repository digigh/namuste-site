import React from "react";
import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import HeroSplit from "@/components/HeroSplit";
import { locales } from "@/i18n/routing";

export function generateMetadata(): Metadata {
  // Every locale of the homepage is a genuine translation (not a stub), so this
  // is the one page in Phase 1 that gets real hreflang alternates.
  const languages: Record<string, string> = { "x-default": "/" };
  for (const locale of locales) {
    languages[locale] = locale === "en" ? "/" : `/${locale}`;
  }
  return {
    metadataBase: new URL("https://www.namuste.com"),
    alternates: { canonical: "/", languages },
  };
}

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main style={{ background: "var(--bg)", minHeight: "100vh", overflowX: "hidden" }}>
        {/* =========================================================================
            HP-01: PROFESSIONALS / ENTERPRISES SPLIT HERO — routes straight into
            each curated journey page, so the rest of the homepage no longer
            needs to carry the pitch itself.
            ========================================================================= */}
        <HeroSplit />
      </main>
      <Footer />
    </>
  );
}
