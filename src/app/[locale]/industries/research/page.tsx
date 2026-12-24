import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import IndustryOverview from "@/components/IndustryOverview";
import { Mic, MessageSquare, ShieldCheck, BarChart3 } from "lucide-react";

export const metadata: Metadata = {
  title: "Multilingual Voice & Chat Survey Agent — Namuste",
  description:
    "Structured multilingual voice and chat surveys at scale with verified data capture — for market research, field studies, and large-scale polling.",
  alternates: { canonical: "/industries/research" },
};

export default async function ResearchPage() {
  const t = await getTranslations("ResearchPage");
  return (
    <>
      <Navbar />
      <main style={{ background: "var(--bg)", minHeight: "100vh", overflowX: "hidden" }}>
        <IndustryOverview
          breadcrumbLabel={t("breadcrumbLabel")}
          eyebrow={t("eyebrow")}
          headline={t("headline")}
          headlineAccent={t("headlineAccent")}
          description={t("description")}
          capabilities={[
            {
              icon: <Mic size={20} />,
              title: t("cap1Title"),
              desc: t("cap1Desc"),
            },
            {
              icon: <MessageSquare size={20} />,
              title: t("cap2Title"),
              desc: t("cap2Desc"),
            },
            {
              icon: <ShieldCheck size={20} />,
              title: t("cap3Title"),
              desc: t("cap3Desc"),
            },
            {
              icon: <BarChart3 size={20} />,
              title: t("cap4Title"),
              desc: t("cap4Desc"),
            },
          ]}
        />
      </main>
      <Footer />
    </>
  );
}
