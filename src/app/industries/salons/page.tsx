import type { Metadata } from "next";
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

export const metadata: Metadata = {
  title: "AI Receptionist & Booking Assistant for Salons — Namuste",
  description:
    "Namuste answers salon calls 24/7, books against your stylist calendar, confirms over WhatsApp, and quotes your service menu — so walk-ins and the phone never compete for the same receptionist.",
  alternates: { canonical: "/industries/salons" },
};

export default function SalonsPage() {
  return (
    <>
      <Navbar />
      <main style={{ background: "var(--bg)", minHeight: "100vh", overflowX: "hidden" }}>
        <IndustryJourney
          breadcrumbLabel="Salons & Aesthetics"
          headline={
            <>
              Your chairs are busy. Your phone <span style={{ color: "var(--green)" }}>shouldn&rsquo;t go unanswered.</span>
            </>
          }
          description="Namusté books services, manages stylist schedules, and confirms appointments over WhatsApp — so walk-ins and calls never compete for the same receptionist."
          capabilityBar={["Book appointments", "Manage stylists", "Send reminders"]}
          flow={[
            { tone: "alert", icon: <PhoneCall size={18} />, label: "Client:", text: "Do you have a slot for balayage this Saturday?" },
            { tone: "response", icon: <MessageSquare size={18} />, label: "Namusté:", text: "Priya's free at 11:30 — shall I hold it for you?" },
            { tone: "outcome", icon: null, label: "", text: "Appointment confirmed" },
          ]}
          closingLine={
            <>A <span style={{ color: "var(--green)", fontWeight: 700 }}>fuller</span> chart. A <span style={{ color: "var(--green)", fontWeight: 700 }}>calmer</span> front desk.</>
          }
          trialBadge="SALON LAUNCH OFFER"
          trialHeading="Try the Salon AI Platform Free for 7 Days"
          trialSubtext="Let Namusté answer service enquiries, book against your stylist calendar, and confirm over WhatsApp. Zero hardware and setup in 2 minutes."
          trialPerks={["Stylist Calendar Sync", "WhatsApp Confirmations"]}
          trialIndustry="Salons & Aesthetics"
          photoSrc="/industry-scenes/salons.webp"
          photoLabel="Salons & Aesthetics"
          demoEyebrow="INTERACTIVE PLAYGROUND"
          demoHeading={
            <>Test the <span style={{ color: "var(--green)" }}>Salon Assistant</span> in action.</>
          }
          demoDescription="See how Namusté checks stylist availability, quotes service pricing, and books a real appointment end to end."
          demoIndustry="salon"
          capabilitiesEyebrow="FRONT-DESK SUPERPOWERS"
          capabilitiesHeading={
            <>Every client question, <span style={{ color: "var(--green)" }}>answered on the first ring.</span></>
          }
          capabilities={[
            { icon: <Sparkles size={20} />, title: "Service & Pricing Enquiries", desc: "Quotes your listed services, add-ons, and prices without a call to the front desk." },
            { icon: <Calendar size={20} />, title: "Stylist Schedule Coordination", desc: "Checks real stylist availability and books against your salon calendar without double-booking." },
            { icon: <MessageSquare size={20} />, title: "WhatsApp Booking Confirmations", desc: "Sends instant WhatsApp confirmations with date, time, stylist, and a 1-tap reschedule link." },
            { icon: <Clock size={20} />, title: "Appointment Reminders & No-Show Reduction", desc: "Automated reminder messages ahead of the slot keep your chart full and your no-shows down." },
            { icon: <Scissors size={20} />, title: "Walk-In & Waitlist Handling", desc: "Lets clients join a waitlist by text when every chair is booked, instead of losing the enquiry." },
          ]}
          trustTitle="Strict Service Scope — No Cosmetic or Medical Advice"
          trustDesc={
            <>Namusté operates as a booking and enquiry concierge. It quotes listed services and prices and checks stylist availability. It <strong style={{ color: "var(--text-ivory)" }}>never gives skin, hair, or cosmetic treatment advice</strong> beyond what your salon has explicitly listed.</>
          }
          closingHeading={
            <>Give your front desk a <span style={{ color: "var(--green)" }}>fuller calendar.</span></>
          }
          closingDesc="Set up Namusté for your salon in under 48 hours with zero hardware required."
        />
      </main>
      <Footer />
    </>
  );
}
