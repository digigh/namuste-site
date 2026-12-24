import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import IndustryOverview from "@/components/IndustryOverview";
import { UserPlus, CalendarClock, FileText, MessageCircleQuestion } from "lucide-react";

export const metadata: Metadata = {
  title: "Professional Services AI Client Intake — Namuste",
  description:
    "AI-assisted client intake and scheduling for lawyers, accountants, architects, and consultants — captures enquiries and books consultations 24/7.",
  alternates: { canonical: "/industries/professional-services" },
};

export default async function ProfessionalServicesPage() {
  const t = await getTranslations("ProfessionalServicesPage");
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
              icon: <UserPlus size={20} />,
              title: t("cap1Title"),
              desc: t("cap1Desc"),
            },
            {
              icon: <CalendarClock size={20} />,
              title: t("cap2Title"),
              desc: t("cap2Desc"),
            },
            {
              icon: <FileText size={20} />,
              title: t("cap3Title"),
              desc: t("cap3Desc"),
            },
            {
              icon: <MessageCircleQuestion size={20} />,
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
