import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ProductChannelHero from "@/components/ProductChannelHero";
import { Mic, PhoneCall, Users } from "lucide-react";

export const metadata: Metadata = {
  title: "Multilingual Voice AI Engine — Namuste",
  description:
    "Namuste Voice AI handles inbound telephone calls, qualifies callers, resolves FAQs, books appointments, and routes transfers with sub-second human cadence.",
  alternates: { canonical: "/product/voice-ai" },
};

export default async function VoiceAIPage() {
  const t = await getTranslations("VoiceAIPage");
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
          secondaryCta={{ label: t("secondaryCta"), href: "/industries/doctors-and-clinics" }}
          closingLine={t("closingLine")}
          closingAccent={t("closingAccent")}
          cards={[
            { icon: <Mic size={18} />, title: t("card1Title"), desc: t("card1Desc") },
            { icon: <PhoneCall size={18} />, title: t("card2Title"), desc: t("card2Desc") },
            { icon: <Users size={18} />, title: t("card3Title"), desc: t("card3Desc") },
          ]}
        />
      </main>
      <Footer />
    </>
  );
}
