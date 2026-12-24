import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import IndustryOverview from "@/components/IndustryOverview";
import { GraduationCap, CalendarCheck, ListChecks, MessageCircleQuestion } from "lucide-react";

export const metadata: Metadata = {
  title: "Education & Admissions AI Assistant — Namuste",
  description:
    "AI-driven admissions counselling, campus tour scheduling, and eligibility checks for schools, colleges, and academies.",
  alternates: { canonical: "/industries/education" },
};

export default async function EducationPage() {
  const t = await getTranslations("EducationPage");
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
              icon: <GraduationCap size={20} />,
              title: t("cap1Title"),
              desc: t("cap1Desc"),
            },
            {
              icon: <ListChecks size={20} />,
              title: t("cap2Title"),
              desc: t("cap2Desc"),
            },
            {
              icon: <CalendarCheck size={20} />,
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
