import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import IndustryJourney from "@/components/IndustryJourney";
import { PhoneCall, MessageSquare, PackageSearch, Headset, Truck, MapPinned } from "lucide-react";

export const metadata: Metadata = {
  title: "Distribution & Field Teams AI Assistant — Namuste",
  description:
    "Voice and chat support for order status, dealer helplines, and delivery tracking across distribution networks and field teams — Namuste answers every call, around the clock.",
  alternates: { canonical: "/industries/distribution" },
};

export default function DistributionPage() {
  return (
    <>
      <Navbar />
      <main style={{ background: "var(--bg)", minHeight: "100vh", overflowX: "hidden" }}>
        <IndustryJourney
          breadcrumbLabel="Distribution & Field"
          headline={
            <>
              Every dealer call answered, <span style={{ color: "var(--green)" }}>every route covered.</span>
            </>
          }
          description="Namusté handles order status checks, dealer helplines, and dispatch updates around the clock — so your distribution network never waits on hold."
          capabilityBar={["Check order status", "Support dealers", "Track dispatch"]}
          flow={[
            { tone: "alert", icon: <PhoneCall size={18} />, label: "Dealer:", text: "Has my order for 50 cartons shipped yet?" },
            { tone: "response", icon: <MessageSquare size={18} />, label: "Namusté:", text: "Dispatched this morning — arriving by 6 PM today." },
            { tone: "outcome", icon: null, label: "", text: "Dispatch confirmed" },
          ]}
          closingLine={
            <>A <span style={{ color: "var(--green)", fontWeight: 700 }}>quieter</span> helpline. A <span style={{ color: "var(--green)", fontWeight: 700 }}>faster</span> dispatch.</>
          }
          trialBadge="DISTRIBUTOR LAUNCH OFFER"
          trialHeading="Try the Distribution AI Platform Free for 7 Days"
          trialSubtext="Let Namusté answer dealer calls, check order and stock status, and route delivery questions — zero hardware and setup in 2 minutes."
          trialPerks={["Order Status Lookup", "Dealer Helpline Coverage"]}
          trialIndustry="Distribution & Wholesale"
          photoSrc="/industry-scenes/distribution.webp"
          photoLabel="Distribution & Field"
          demoEyebrow="INTERACTIVE PLAYGROUND"
          demoHeading={
            <>Test the <span style={{ color: "var(--green)" }}>Distributor Assistant</span> in action.</>
          }
          demoDescription="See how Namusté checks live stock, quotes pricing, and captures a real order end to end — the same engine behind our distributor and wholesale demos."
          demoIndustry="agri"
          capabilitiesEyebrow="OPERATIONS SUPERPOWERS"
          capabilitiesHeading={
            <>Everything your dealer network asks, <span style={{ color: "var(--green)" }}>instantly answered.</span></>
          }
          capabilities={[
            { icon: <PackageSearch size={20} />, title: "Order Status Checks", desc: "Answers where an order stands — placed, dispatched, or delivered — without a call to your ops team." },
            { icon: <Headset size={20} />, title: "Dealer Support Helpline", desc: "Handles routine dealer questions on pricing, stock, and account status in their own language." },
            { icon: <Truck size={20} />, title: "Dispatch & Delivery Tracking", desc: "Gives real-time updates on dispatch schedules and expected delivery windows." },
            { icon: <MapPinned size={20} />, title: "Territory Routing Enquiries", desc: "Directs enquiries to the right regional contact or warehouse based on territory." },
          ]}
          trustTitle="Strict Operational Scope — No Pricing Overrides"
          trustDesc={
            <>Namusté reads from your live order and stock data. It <strong style={{ color: "var(--text-ivory)" }}>never quotes a price or delivery date your systems haven&rsquo;t confirmed</strong>, and hands anything unusual straight to your ops team.</>
          }
          closingHeading={
            <>Give your dealer network a <span style={{ color: "var(--green)" }}>line that always answers.</span></>
          }
          closingDesc="Set up Namusté for your distribution network in under 48 hours with zero hardware required."
        />
      </main>
      <Footer />
    </>
  );
}
