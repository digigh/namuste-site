import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import IndustryJourney from "@/components/IndustryJourney";
import { PhoneCall, MessageSquare, PackageSearch, Tag, ClipboardList, Languages } from "lucide-react";

export const metadata: Metadata = {
  title: "FMCG & Retail Trade AI Assistant — Namuste",
  description:
    "Namuste answers retailer and distributor calls on stock, pricing, and promotions at FMCG call volumes — in every regional language your trade network speaks.",
  alternates: { canonical: "/industries/fmcg" },
};

export default function FmcgPage() {
  return (
    <>
      <Navbar />
      <main style={{ background: "var(--bg)", minHeight: "100vh", overflowX: "hidden" }}>
        <IndustryJourney
          breadcrumbLabel="FMCG & Retail"
          headline={
            <>
              Every retailer call handled, <span style={{ color: "var(--green)" }}>at the volume you actually run.</span>
            </>
          }
          description="Namusté answers retailer and distributor enquiries on stock, pricing, and promotions — in every regional language your trade network speaks — so high call volumes never mean long holds."
          capabilityBar={["Check stock & pricing", "Run promotions", "Route trade queries"]}
          flow={[
            { tone: "alert", icon: <PhoneCall size={18} />, label: "Retailer:", text: "Is the festive combo pack still available at the old price?" },
            { tone: "response", icon: <MessageSquare size={18} />, label: "Namusté:", text: "Yes, valid till Sunday — shall I log 20 units for you?" },
            { tone: "outcome", icon: null, label: "", text: "Order logged for the trade team" },
          ]}
          closingLine={
            <>A <span style={{ color: "var(--green)", fontWeight: 700 }}>quieter</span> trade desk. A <span style={{ color: "var(--green)", fontWeight: 700 }}>faster</span> order cycle.</>
          }
          trialBadge="FMCG LAUNCH OFFER"
          trialHeading="Try the FMCG AI Platform Free for 7 Days"
          trialSubtext="Let Namusté answer retailer and distributor calls, quote live stock and scheme validity, and log orders for your trade team — zero hardware and setup in 2 minutes."
          trialPerks={["Stock & Promotion Lookup", "Trade Desk Routing"]}
          trialIndustry="FMCG & Retail"
          photoSrc="/industry-scenes/fmcg.webp"
          photoLabel="FMCG & Retail"
          demoEyebrow="INTERACTIVE PLAYGROUND"
          demoHeading={
            <>Test the <span style={{ color: "var(--green)" }}>FMCG Trade Assistant</span> in action.</>
          }
          demoDescription="See how Namusté checks live stock, validates scheme pricing, and captures a real retailer order end to end — the same engine behind our trade-desk demos."
          demoIndustry="agri"
          capabilitiesEyebrow="TRADE DESK SUPERPOWERS"
          capabilitiesHeading={
            <>Every retailer question, <span style={{ color: "var(--green)" }}>answered at scale.</span></>
          }
          capabilities={[
            { icon: <PackageSearch size={20} />, title: "Stock & Price Enquiries", desc: "Quotes live stock levels and current pricing without a call to your trade desk." },
            { icon: <Tag size={20} />, title: "Promotion & Scheme Validity", desc: "Confirms whether a combo, discount, or seasonal scheme is still active before a retailer orders." },
            { icon: <ClipboardList size={20} />, title: "Retailer Order Capture", desc: "Logs structured orders — SKU, quantity, scheme applied — straight into your trade team's queue." },
            { icon: <Languages size={20} />, title: "Regional Language Support", desc: "Handles retailer and distributor calls in the regional languages your trade network actually speaks." },
          ]}
          trustTitle="Strict Pricing Scope — No Unapproved Discounts"
          trustDesc={
            <>Namusté quotes only schemes and prices already live in your system. It <strong style={{ color: "var(--text-ivory)" }}>never improvises a discount or promise outside your approved pricing</strong>, and escalates anything unusual to your trade team.</>
          }
          closingHeading={
            <>Give your trade desk a <span style={{ color: "var(--green)" }}>line that scales with you.</span></>
          }
          closingDesc="Set up Namusté for your FMCG trade network in under 48 hours with zero hardware required."
        />
      </main>
      <Footer />
    </>
  );
}
