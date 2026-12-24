import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import IndustryJourney from "@/components/IndustryJourney";
import { PhoneCall, MessageSquare, Languages, Cloud, Truck, ClipboardList } from "lucide-react";

export const metadata: Metadata = {
  title: "Agriculture & Rural Commerce AI Assistant — Namuste",
  description:
    "Multilingual voice and chat support for farmers, dealers, and rural commerce — crop advisory, dealer orders, and field survey assistance in Hindi, Bengali, and more.",
  alternates: { canonical: "/industries/agriculture" },
};

export default function AgriculturePage() {
  return (
    <>
      <Navbar />
      <main style={{ background: "var(--bg)", minHeight: "100vh", overflowX: "hidden" }}>
        <IndustryJourney
          breadcrumbLabel="Agriculture & Rural Commerce"
          headline={
            <>
              Vernacular voice support for <span style={{ color: "var(--green)" }}>farmers, dealers &amp; field teams.</span>
            </>
          }
          description="Namusté answers calls and messages in regional languages — helping with crop advisory queries, dealer orders, and field data collection — so rural commerce never waits on a callback."
          capabilityBar={["Advise on crops", "Take dealer orders", "Collect field data"]}
          flow={[
            { tone: "alert", icon: <PhoneCall size={18} />, label: "Farmer:", text: "मेरी सोयाबीन के पत्ते पीले पड़ रहे हैं" },
            { tone: "response", icon: <MessageSquare size={18} />, label: "Namusté:", text: "Sounds like a nitrogen deficiency — here's the recommended dose." },
            { tone: "outcome", icon: null, label: "", text: "Advisory given, order logged" },
          ]}
          closingLine={
            <>A <span style={{ color: "var(--green)", fontWeight: 700 }}>calmer</span> helpline. A <span style={{ color: "var(--green)", fontWeight: 700 }}>faster</span> harvest.</>
          }
          trialBadge="AGRIBUSINESS LAUNCH OFFER"
          trialHeading="Try the Agribusiness AI Platform Free for 7 Days"
          trialSubtext="Let Namusté answer farmer and dealer calls in their own language, quote live stock and prices, and log orders — zero hardware and setup in 2 minutes."
          trialPerks={["Vernacular Voice Support", "Live Stock & Price Quotes"]}
          trialIndustry="Agriculture & Rural Helplines"
          photoSrc="/industry-scenes/agriculture.webp"
          photoLabel="Agriculture & Rural Commerce"
          demoEyebrow="INTERACTIVE PLAYGROUND"
          demoHeading={
            <>Test the <span style={{ color: "var(--green)" }}>Agribusiness Assistant</span> in action.</>
          }
          demoDescription="See how Namusté answers crop questions in regional languages, quotes live stock and pricing, and logs a real order end to end."
          demoIndustry="agri"
          capabilitiesEyebrow="FIELD SUPERPOWERS"
          capabilitiesHeading={
            <>Every farmer and dealer call, <span style={{ color: "var(--green)" }}>answered in their language.</span></>
          }
          capabilities={[
            { icon: <Languages size={20} />, title: "Vernacular Voice Support", desc: "Converses naturally in Hindi, Bengali, and other regional languages farmers and dealers actually speak." },
            { icon: <Cloud size={20} />, title: "Crop Advisory Enquiries", desc: "Answers common questions on seasonal guidance, weather-linked advice, and pricing based on your knowledge base." },
            { icon: <Truck size={20} />, title: "Dealer & Distributor Orders", desc: "Handles order status checks, stock availability, and delivery updates for your dealer network." },
            { icon: <ClipboardList size={20} />, title: "Field Survey Assistance", desc: "Captures structured data from field agents and farmers through simple voice or WhatsApp conversations." },
          ]}
          trustTitle="Strict Advisory Scope — Label Dose Limits Enforced"
          trustDesc={
            <>Namusté <strong style={{ color: "var(--text-ivory)" }}>never recommends more than the label dose</strong> for any crop input, and always reads quantities back before confirming an order.</>
          }
          closingHeading={
            <>Give every farmer call <span style={{ color: "var(--green)" }}>a voice that understands them.</span></>
          }
          closingDesc="Set up Namusté for your agribusiness network in under 48 hours with zero hardware required."
        />
      </main>
      <Footer />
    </>
  );
}
