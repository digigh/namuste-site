import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ProductChannelHero from "@/components/ProductChannelHero";
import { Zap, Target, Palette } from "lucide-react";

export const metadata: Metadata = {
  title: "Website Concierge & Conversational Lead Assistant — Namuste",
  description:
    "Engage website visitors instantly. Guide potential clients to relevant services, answer technical FAQs, and book qualified discovery calls 24/7.",
  alternates: { canonical: "/product/web-ai" },
};

export default async function WebAIPage() {
  const t = await getTranslations("WebAIPage");
  return (
    <>
      <Navbar />
      <main style={{ background: "var(--bg)", minHeight: "100vh", overflowX: "hidden" }}>
        <ProductChannelHero
          eyebrow={t("eyebrow")}
          headline={t("headline")}
          headlineAccent={t("headlineAccent")}
          description={t("description")}
          primaryCta={{ label: t("primaryCta"), href: "/contact" }}
          secondaryCta={{ label: t("secondaryCta"), href: "/how-it-works" }}
          closingLine={t("closingLine")}
          closingAccent={t("closingAccent")}
          cards={[
            { icon: <Zap size={18} />, title: t("card1Title"), desc: t("card1Desc") },
            { icon: <Target size={18} />, title: t("card2Title"), desc: t("card2Desc") },
            { icon: <Palette size={18} />, title: t("card3Title"), desc: t("card3Desc") },
          ]}
        />
      </main>
      <Footer />
    </>
  );
}
