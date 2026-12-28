import type { Metadata } from "next";
import ClinicOSLandingClient from "@/components/ClinicOSLandingClient";

export const metadata: Metadata = {
  title: "ClinicOS — AI Receptionist for Doctors & Clinics | 7-Day Free Trial | Namuste",
  description:
    "Namuste's AI receptionist answers patient calls, manages appointments, sends WhatsApp confirmations and automates reminders — so your clinic never misses a patient. Start your 7-day free trial with 100 free minutes.",
  alternates: { canonical: "/clinicos" },
};

export default function ClinicOSPage() {
  return <ClinicOSLandingClient />;
}
