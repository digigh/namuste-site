import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ProductChannelHero from "@/components/ProductChannelHero";
import { FileText, RotateCcw, Bell } from "lucide-react";

export const metadata: Metadata = {
  title: "Official WhatsApp AI Automation & Workflows — Namuste",
  description:
    "Turn WhatsApp into an intelligent 24/7 self-service counter. Dispatch appointment confirmations, PDFs, payment links, and interactive catalogs automatically.",
  alternates: { canonical: "/product/whatsapp-ai" },
};

export default async function WhatsAppAIPage() {
  const t = await getTranslations("WhatsAppAIPage");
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
            { icon: <FileText size={18} />, title: t("card1Title"), desc: t("card1Desc") },
            { icon: <RotateCcw size={18} />, title: t("card2Title"), desc: t("card2Desc") },
            { icon: <Bell size={18} />, title: t("card3Title"), desc: t("card3Desc") },
          ]}
        />
      </main>
      <Footer />
    </>
  );
}
