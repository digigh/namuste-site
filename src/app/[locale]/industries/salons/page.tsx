import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import IndustryJourney from "@/components/IndustryJourney";
import {
  PhoneCall,
  MessageSquare,
  Scissors,
  Calendar,
  Clock,
  Sparkles,
} from "lucide-react";
import { accentRich, strongRich } from "@/lib/richText";

export const metadata: Metadata = {
  title: "AI Receptionist & Booking Assistant for Salons — Namuste",
  description:
    "Namuste answers salon calls 24/7, books against your stylist calendar, confirms over WhatsApp, and quotes your service menu — so walk-ins and the phone never compete for the same receptionist.",
  alternates: { canonical: "/industries/salons" },
};

export default async function SalonsPage() {
  const t = await getTranslations("SalonsPage");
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
            { tone: "alert", icon: <PhoneCall size={18} />, label: t("flowClientLabel"), text: t("flowClientText") },
            { tone: "response", icon: <MessageSquare size={18} />, label: t("flowNamusteLabel"), text: t("flowResponseText") },
            { tone: "outcome", icon: null, label: "", text: t("flowOutcomeText") },
          ]}
          closingLine={t.rich("closingLine", accentRich)}
          trialBadge={t("trialBadge")}
          trialHeading={t("trialHeading")}
          trialSubtext={t("trialSubtext")}
          trialPerks={[t("trialPerk1"), t("trialPerk2")]}
          trialIndustry="Salons & Aesthetics"
          photoSrc="/industry-scenes/salons.webp"
          photoLabel={t("photoLabel")}
          demoEyebrow={t("demoEyebrow")}
          demoHeading={t.rich("demoHeading", accentRich)}
          demoDescription={t("demoDescription")}
          demoIndustry="salon"
          capabilitiesEyebrow={t("capabilitiesEyebrow")}
          capabilitiesHeading={t.rich("capabilitiesHeading", accentRich)}
          capabilities={[
            { icon: <Sparkles size={20} />, title: t("cap1Title"), desc: t("cap1Desc") },
            { icon: <Calendar size={20} />, title: t("cap2Title"), desc: t("cap2Desc") },
            { icon: <MessageSquare size={20} />, title: t("cap3Title"), desc: t("cap3Desc") },
            { icon: <Clock size={20} />, title: t("cap4Title"), desc: t("cap4Desc") },
            { icon: <Scissors size={20} />, title: t("cap5Title"), desc: t("cap5Desc") },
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
