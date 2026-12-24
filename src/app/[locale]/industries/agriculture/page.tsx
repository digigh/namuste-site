import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import IndustryJourney from "@/components/IndustryJourney";
import { PhoneCall, MessageSquare, Languages, Cloud, Truck, ClipboardList } from "lucide-react";
import { accentRich, strongRich } from "@/lib/richText";

export const metadata: Metadata = {
  title: "Agriculture & Rural Commerce AI Assistant — Namuste",
  description:
    "Multilingual voice and chat support for farmers, dealers, and rural commerce — crop advisory, dealer orders, and field survey assistance in Hindi, Bengali, and more.",
  alternates: { canonical: "/industries/agriculture" },
};

export default async function AgriculturePage() {
  const t = await getTranslations("AgriculturePage");
  return (
    <>
      <Navbar />
      <main style={{ background: "var(--bg)", minHeight: "100vh", overflowX: "hidden" }}>
        <IndustryJourney
          breadcrumbLabel={t("breadcrumbLabel")}
          headline={t.rich("headline", accentRich)}
          description={t("description")}
          capabilityBar={[t("capabilityBar1"), t("capabilityBar2"), t("capabilityBar3")]}
          flow={[
            { tone: "alert", icon: <PhoneCall size={18} />, label: t("flowFarmerLabel"), text: "मेरी सोयाबीन के पत्ते पीले पड़ रहे हैं" },
            { tone: "response", icon: <MessageSquare size={18} />, label: t("flowNamusteLabel"), text: t("flowResponseText") },
            { tone: "outcome", icon: null, label: "", text: t("flowOutcomeText") },
          ]}
          closingLine={t.rich("closingLine", accentRich)}
          trialBadge={t("trialBadge")}
          trialHeading={t("trialHeading")}
          trialSubtext={t("trialSubtext")}
          trialPerks={[t("trialPerk1"), t("trialPerk2")]}
          trialIndustry="Agriculture & Rural Helplines"
          photoSrc="/industry-scenes/agriculture.webp"
          photoLabel={t("photoLabel")}
          demoEyebrow={t("demoEyebrow")}
          demoHeading={t.rich("demoHeading", accentRich)}
          demoDescription={t("demoDescription")}
          demoIndustry="agri"
          capabilitiesEyebrow={t("capabilitiesEyebrow")}
          capabilitiesHeading={t.rich("capabilitiesHeading", accentRich)}
          capabilities={[
            { icon: <Languages size={20} />, title: t("cap1Title"), desc: t("cap1Desc") },
            { icon: <Cloud size={20} />, title: t("cap2Title"), desc: t("cap2Desc") },
            { icon: <Truck size={20} />, title: t("cap3Title"), desc: t("cap3Desc") },
            { icon: <ClipboardList size={20} />, title: t("cap4Title"), desc: t("cap4Desc") },
          ]}
          trustTitle={t("trustTitle")}
          trustDesc={t.rich("trustDesc", strongRich)}
          closingHeading={t.rich("closingHeading", accentRich)}
          closingDesc={t("closingDesc")}
        />
      </main>
      <Footer />
    </>
  );
}
