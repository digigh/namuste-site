import React from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import HeroSplit from "@/components/HeroSplit";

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
