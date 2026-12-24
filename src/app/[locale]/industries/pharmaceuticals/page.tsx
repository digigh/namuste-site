import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import IndustryJourney from "@/components/IndustryJourney";
import { PhoneCall, MessageSquare, PackageSearch, ClipboardCheck, ClipboardList, ShieldAlert } from "lucide-react";

export const metadata: Metadata = {
  title: "Pharmaceuticals & Stockist AI Assistant — Namuste",
  description:
    "Namuste answers pharmacy and stockist calls on SKU availability, batch and scheme queries, and routes anything regulatory straight to your trade desk — around the clock.",
  alternates: { canonical: "/industries/pharmaceuticals" },
};

export default function PharmaceuticalsPage() {
  return (
    <>
      <Navbar />
      <main style={{ background: "var(--bg)", minHeight: "100vh", overflowX: "hidden" }}>
        <IndustryJourney
          breadcrumbLabel="Pharmaceuticals"
          headline={
            <>
              Every stockist call answered, <span style={{ color: "var(--green)" }}>every batch question routed right.</span>
            </>
          }
          description="Namusté handles pharmacy and stockist enquiries on SKU availability, batch and scheme queries, and routes anything regulatory straight to your trade desk."
          capabilityBar={["Check SKU availability", "Log stockist orders", "Route regulatory queries"]}
          flow={[
            { tone: "alert", icon: <PhoneCall size={18} />, label: "Stockist:", text: "Do you have stock of the 500mg batch for this month?" },
            { tone: "response", icon: <MessageSquare size={18} />, label: "Namusté:", text: "Yes, 40 units available — logging your order now." },
            { tone: "outcome", icon: null, label: "", text: "Ticket created for the trade desk" },
          ]}
          closingLine={
            <>A <span style={{ color: "var(--green)", fontWeight: 700 }}>quieter</span> helpline. A <span style={{ color: "var(--green)", fontWeight: 700 }}>cleaner</span> audit trail.</>
          }
          trialBadge="PHARMA LAUNCH OFFER"
          trialHeading="Try the Pharmaceuticals AI Platform Free for 7 Days"
          trialSubtext="Let Namusté answer stockist and pharmacy calls, check SKU and batch availability, and log orders — zero hardware and setup in 2 minutes."
          trialPerks={["SKU & Batch Lookup", "Regulatory-Safe Escalation"]}
          trialIndustry="Pharmaceuticals"
          photoSrc="/industry-scenes/pharmaceuticals.webp"
          photoLabel="Pharmaceuticals"
          demoEyebrow="INTERACTIVE PLAYGROUND"
          demoHeading={
            <>Test the <span style={{ color: "var(--green)" }}>Pharma Trade Assistant</span> in action.</>
          }
          demoDescription="See how Namusté checks live SKU stock, confirms scheme validity, and logs a real stockist order end to end — the same engine behind our trade-desk demos."
          demoIndustry="agri"
          capabilitiesEyebrow="TRADE DESK SUPERPOWERS"
          capabilitiesHeading={
            <>Every stockist question, <span style={{ color: "var(--green)" }}>answered without a wait.</span></>
          }
          capabilities={[
            { icon: <PackageSearch size={20} />, title: "SKU & Stock Enquiries", desc: "Quotes live availability for any SKU or batch without a call to your trade desk." },
            { icon: <ClipboardCheck size={20} />, title: "Scheme & Batch Validity", desc: "Confirms whether a scheme, discount, or specific batch is currently valid before a stockist orders." },
            { icon: <ClipboardList size={20} />, title: "Stockist Order Logging", desc: "Captures structured orders — SKU, batch, quantity — straight into your trade team's queue with a clean audit trail." },
            { icon: <ShieldAlert size={20} />, title: "Regulatory Escalation Routing", desc: "Any clinical, dosage, or compliance question is immediately handed to a licensed team member, never answered by the assistant." },
          ]}
          trustTitle="Strict Regulatory Boundary — No Clinical or Dosage Advice"
          trustDesc={
            <>Namusté <strong style={{ color: "var(--text-ivory)" }}>never gives medical dosage advice or interprets a prescription</strong>. It handles only stock, ordering, and scheme logistics, and hands anything clinical or regulatory to a licensed team member.</>
          }
          closingHeading={
            <>Give your trade desk a <span style={{ color: "var(--green)" }}>line that&rsquo;s always compliant.</span></>
          }
          closingDesc="Set up Namusté for your pharmaceuticals trade network in under 48 hours with zero hardware required."
        />
      </main>
      <Footer />
    </>
  );
}
