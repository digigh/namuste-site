import type { Metadata } from "next";
import PrivacyPolicyPage from "@/app/[locale]/privacy-policy/page";

export const metadata: Metadata = {
  title: "Privacy Policy — Namuste Technologies",
  description:
    "Privacy Policy for Namuste Technologies Pvt. Ltd. Detailed information on data protection, payment processing, voice & chat conversation handling, and DPDP compliance.",
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return <PrivacyPolicyPage />;
}
