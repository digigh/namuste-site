"use client";

import React, { useRef, useState } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import {
  ArrowRight,
  ArrowLeft,
  ArrowUpRight,
  Users,
  Building2,
  Stethoscope,
  Scissors,
  Truck,
  Sprout,
  ShoppingBasket,
  Pill,
  type LucideIcon,
} from "lucide-react";

type View = "split" | "pro" | "ent";
type Accent = "pro" | "ent";

type Option = {
  key: string;
  label: string;
  desc: string;
  icon: LucideIcon;
  image: string;
  href: string;
  comingSoon?: boolean;
};

const EASE = [0.16, 1, 0.3, 1] as const;

const PRO_OPTIONS: Option[] = [
  { key: "doctor", label: "Clinic", desc: "Patient calls, appointment booking, confirmations.", icon: Stethoscope, image: "/industry-scenes/doctors-and-clinics.webp", href: "/industries/doctors-and-clinics" },
  { key: "salon", label: "Salon", desc: "Service enquiries, slot booking, reminders.", icon: Scissors, image: "/industry-scenes/salons.webp", href: "/industries/salons" },
  { key: "distributor", label: "Distributorship", desc: "Stock checks, order capture, dispatch updates.", icon: Truck, image: "/industry-scenes/distribution.webp", href: "/industries/distribution" },
];

const ENT_OPTIONS: Option[] = [
  { key: "agribusiness", label: "Agribusiness", desc: "Grower enquiries, field-team routing.", icon: Sprout, image: "/industry-scenes/agriculture.webp", href: "/industries/agriculture" },
  { key: "fmcg", label: "FMCG", desc: "Retailer & distributor coordination at scale.", icon: ShoppingBasket, image: "/industry-scenes/fmcg.webp", href: "/coming-soon/fmcg", comingSoon: true },
  { key: "pharma", label: "Pharmaceuticals", desc: "Stockist enquiries, regional trade-desk routing.", icon: Pill, image: "/industry-scenes/pharmaceuticals.webp", href: "/coming-soon/pharmaceuticals", comingSoon: true },
];

export default function HeroSplit() {
  const [view, setView] = useState<View>("split");
  const [revealing, setRevealing] = useState(false);

  function expand(next: "pro" | "ent") {
    setRevealing(true);
    setView(next);
    window.setTimeout(() => setRevealing(false), 700);
  }

  function goBack() {
    setView("split");
  }

  return (
    <section className="hsplit-section">
      <div className="hsplit-grid">
        <AnimatePresence initial={false}>
          {view !== "ent" && (
            <motion.div
              key="pro"
              layout
              className={`hsplit-panel hsplit-panel-pro ${view === "pro" ? "is-expanded" : ""}`}
              initial={false}
              exit={{ opacity: 0, x: -50 }}
              transition={{ layout: { duration: 0.65, ease: EASE }, opacity: { duration: 0.3 }, x: { duration: 0.4 } }}
            >
              <AnimatePresence mode="wait">
                {view === "pro" ? (
                  <PanelOptions
                    key="pro-options"
                    heading="Great — what do you run?"
                    options={PRO_OPTIONS}
                    revealing={revealing}
                    onBack={goBack}
                    accent="pro"
                  />
                ) : (
                  <PanelPitch
                    key="pro-pitch"
                    kickerIcon={<Users size={14} />}
                    kickerLabel="For Professionals"
                    title={<>Your business never <span className="hsplit-accent-pro">misses a call.</span></>}
                    sub="Doctors, dentists, salons, distributors — Namusté answers, books, and confirms appointments, around the clock."
                    ctaLabel="Start Free Trial"
                    accent="pro"
                    photoSrc="/hero-assets/doctor-card.jpg"
                    onExpand={() => expand("pro")}
                  />
                )}
              </AnimatePresence>
            </motion.div>
          )}

          {view !== "pro" && (
            <motion.div
              key="ent"
              layout
              className={`hsplit-panel hsplit-panel-ent ${view === "ent" ? "is-expanded" : ""}`}
              initial={false}
              exit={{ opacity: 0, x: 50 }}
              transition={{ layout: { duration: 0.65, ease: EASE }, opacity: { duration: 0.3 }, x: { duration: 0.4 } }}
            >
              <AnimatePresence mode="wait">
                {view === "ent" ? (
                  <PanelOptions
                    key="ent-options"
                    heading="Perfect — pick your sector."
                    options={ENT_OPTIONS}
                    revealing={revealing}
                    onBack={goBack}
                    accent="ent"
                  />
                ) : (
                  <PanelPitch
                    key="ent-pitch"
                    kickerIcon={<Building2 size={14} />}
                    kickerLabel="For Enterprises"
                    title={<>Your operations never <span className="hsplit-accent-ent">go quiet.</span></>}
                    sub="Agribusiness, FMCG, and pharma teams — Namusté handles enquiries at scale, in every language your customers speak."
                    ctaLabel="Book a Demo"
                    accent="ent"
                    photoSrc="/hero-assets/enterprise-card.jpg"
                    onExpand={() => expand("ent")}
                  />
                )}
              </AnimatePresence>
            </motion.div>
          )}
        </AnimatePresence>

        <AnimatePresence>
          {view === "split" && (
            <motion.div
              className="hsplit-divider"
              key="divider"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              aria-hidden
            >
              <span className="hsplit-divider-line" />
              <span className="hsplit-divider-badge">OR</span>
              <span className="hsplit-divider-line" />
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <style>{`
        .hsplit-section {
          min-height: 100vh;
          display: flex;
          align-items: stretch;
          background: var(--bg);
          position: relative;
          padding-top: 88px;
          overflow: hidden;
        }
        .hsplit-grid {
          position: relative;
          display: flex;
          width: 100%;
        }
        .hsplit-panel {
          display: flex;
          align-items: center;
          flex: 1 1 50%;
          min-width: 0;
          padding: 64px 56px;
          position: relative;
          overflow: hidden;
        }
        .hsplit-panel-pro { background: var(--bg); justify-content: flex-end; }
        .hsplit-panel-ent { background: var(--surface2); justify-content: flex-start; }
        .hsplit-panel.is-expanded { justify-content: center; }

        .hsplit-panel::after {
          content: "";
          position: absolute;
          top: 50%;
          width: 420px;
          height: 420px;
          border-radius: 50%;
          transform: translateY(-50%) scale(0.85);
          pointer-events: none;
          opacity: 0;
          transition: opacity 0.4s ease, transform 0.4s ease;
        }
        .hsplit-panel-pro::after { right: -140px; background: radial-gradient(circle, var(--green-glow-strong) 0%, transparent 70%); }
        .hsplit-panel-ent::after { left: -140px; background: radial-gradient(circle, var(--overlay-3) 0%, transparent 70%); }
        .hsplit-panel:not(.is-expanded):hover::after { opacity: 1; transform: translateY(-50%) scale(1); }

        .hsplit-panel-inner { position: relative; z-index: 1; max-width: 480px; width: 100%; transition: transform 0.4s cubic-bezier(0.16, 1, 0.3, 1); }
        .hsplit-mobile-photo { display: none; }
        .hsplit-panel-inner[role="button"] { cursor: pointer; }
        .hsplit-panel-inner[role="button"]:focus-visible { outline: 2px solid var(--green); outline-offset: 6px; border-radius: 12px; }
        .hsplit-panel:not(.is-expanded):hover .hsplit-panel-inner { transform: translateY(-4px); }
        .hsplit-panel-pro .hsplit-panel-inner { text-align: right; margin-left: auto; }
        .hsplit-panel-ent .hsplit-panel-inner { text-align: left; margin-right: auto; }

        .hsplit-kicker {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          font-family: var(--font-sans);
          font-size: 12px;
          font-weight: 800;
          letter-spacing: 0.04em;
          text-transform: uppercase;
          padding: 9px 16px;
          border-radius: 10px;
          margin-bottom: 24px;
        }
        .hsplit-panel-pro .hsplit-kicker { flex-direction: row-reverse; }
        .hsplit-kicker-pro {
          background: var(--green);
          color: #ffffff;
          box-shadow: 0 10px 24px -8px var(--green-glow-strong);
        }
        .hsplit-kicker-ent {
          background: var(--text-ivory);
          color: var(--bg);
          box-shadow: var(--shadow-subtle);
        }

        .hsplit-title {
          font-family: var(--font-sans);
          font-weight: 700;
          font-size: clamp(30px, 3.4vw, 46px);
          line-height: 1.08;
          letter-spacing: -0.03em;
          color: var(--text-ivory);
          margin: 0 0 20px;
        }
        .hsplit-accent-pro { color: var(--green); }
        .hsplit-accent-ent {
          font-family: 'Newsreader', 'Playfair Display', Georgia, serif;
          font-style: italic;
          font-weight: 500;
          color: var(--text-ivory);
        }

        .hsplit-sub {
          font-size: clamp(14.5px, 1.1vw, 16.5px);
          line-height: 1.6;
          color: var(--text-muted);
          margin: 0 0 32px;
        }

        .hsplit-cta {
          position: relative;
          display: inline-flex;
          align-items: center;
          gap: 14px;
          font-size: 15px;
          font-weight: 800;
          letter-spacing: -0.01em;
          font-family: inherit;
        }
        .hsplit-panel-pro .hsplit-cta { flex-direction: row-reverse; }
        .hsplit-cta-pro { color: var(--green); }
        .hsplit-cta-ent { color: var(--text-ivory); }

        .hsplit-cta-underline { position: relative; }
        .hsplit-cta-underline::after {
          content: "";
          position: absolute;
          left: 0;
          right: 0;
          bottom: -5px;
          height: 2px;
          background: currentColor;
          transform: scaleX(0);
          transform-origin: left;
          transition: transform 0.35s cubic-bezier(0.16, 1, 0.3, 1);
        }
        .hsplit-panel-pro .hsplit-cta-underline::after { transform-origin: right; }
        .hsplit-panel:hover .hsplit-cta-underline::after { transform: scaleX(1); }

        .hsplit-cta-arrow-circle {
          flex-shrink: 0;
          width: 42px;
          height: 42px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: all 0.35s cubic-bezier(0.16, 1, 0.3, 1);
        }
        .hsplit-cta-pro .hsplit-cta-arrow-circle {
          background: linear-gradient(135deg, #00E575 0%, #00B853 45%, #9BEA16 100%);
          color: #05180D;
          box-shadow: 0 10px 24px -8px var(--green-glow-strong);
        }
        .hsplit-cta-ent .hsplit-cta-arrow-circle {
          background: var(--text-ivory);
          color: var(--bg);
          box-shadow: var(--shadow-subtle);
        }
        .hsplit-panel-pro:hover .hsplit-cta-arrow-circle { transform: translateX(-5px) scale(1.08); }
        .hsplit-panel-ent:hover .hsplit-cta-arrow-circle { transform: translateX(5px) scale(1.08); }

        /* ---------- CURATED OPTIONS (expanded panel) ---------- */
        .hsplit-options { width: 100%; max-width: 760px; margin: 0 auto; }
        .hsplit-back {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          background: none;
          border: none;
          cursor: pointer;
          font-family: inherit;
          font-size: 13px;
          font-weight: 600;
          color: var(--text-muted);
          padding: 0;
          margin-bottom: 36px;
          transition: color 0.2s ease;
        }
        .hsplit-back:hover { color: var(--text-ivory); }

        .hsplit-curating {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 12px;
          padding: 48px 0;
          color: var(--text-muted);
          font-size: 14.5px;
          font-weight: 600;
        }
        .hsplit-curating-dots { display: inline-flex; gap: 5px; }
        .hsplit-curating-dots span {
          width: 6px;
          height: 6px;
          border-radius: 50%;
          background: var(--green);
          animation: hsplitDotBounce 1s infinite ease-in-out;
        }
        .hsplit-curating-dots span:nth-child(2) { animation-delay: 0.15s; }
        .hsplit-curating-dots span:nth-child(3) { animation-delay: 0.3s; }
        @keyframes hsplitDotBounce {
          0%, 60%, 100% { transform: translateY(0); opacity: 0.5; }
          30% { transform: translateY(-5px); opacity: 1; }
        }

        .hsplit-options-heading {
          font-family: var(--font-sans);
          font-weight: 700;
          font-size: clamp(22px, 2.6vw, 30px);
          letter-spacing: -0.02em;
          color: var(--text-ivory);
          text-align: center;
          margin: 0 0 28px;
        }
        .hsplit-options-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 18px;
        }
        .hsplit-option-card {
          position: relative;
          display: flex;
          flex-direction: column;
          align-items: flex-start;
          width: 100%;
          min-height: 224px;
          padding: 0 0 26px;
          border-radius: 22px;
          border: 1px solid var(--border2);
          background: var(--bg);
          text-align: left;
          cursor: pointer;
          font-family: inherit;
          overflow: hidden;
          transition: all 0.35s cubic-bezier(0.16, 1, 0.3, 1);
        }
        .hsplit-option-card-ent { background: var(--surface); }
        .hsplit-option-card::before {
          content: "";
          position: absolute;
          top: -46px;
          right: -46px;
          width: 150px;
          height: 150px;
          border-radius: 50%;
          pointer-events: none;
          opacity: 0;
          transition: opacity 0.35s ease;
        }
        .hsplit-option-card-pro::before { background: radial-gradient(circle, var(--green-glow-strong) 0%, transparent 70%); }
        .hsplit-option-card-ent::before { background: radial-gradient(circle, var(--overlay-3) 0%, transparent 70%); }
        .hsplit-option-card:hover::before { opacity: 1; }
        .hsplit-option-card:hover {
          transform: translateY(-6px);
          box-shadow: var(--shadow-subtle);
        }
        .hsplit-option-card-pro:hover { border-color: var(--border-green); }
        .hsplit-option-card-ent:hover { border-color: var(--text-dim); }

        .hsplit-option-card-soon { opacity: 0.55; }
        .hsplit-option-card-soon:hover { opacity: 0.8; }
        .hsplit-option-card-soon .hsplit-option-image-wrap img { filter: grayscale(0.5); }

        .hsplit-soon-badge {
          position: absolute;
          z-index: 3;
          top: 10px;
          right: 10px;
          font-family: 'SF Mono', 'Menlo', monospace;
          font-size: 9.5px;
          font-weight: 700;
          letter-spacing: 0.08em;
          color: #fff;
          background: rgba(10, 13, 12, 0.65);
          padding: 4px 9px;
          border-radius: 999px;
          backdrop-filter: blur(4px);
        }

        .hsplit-option-image-wrap {
          position: relative;
          width: 100%;
          height: 130px;
          flex-shrink: 0;
          overflow: hidden;
          cursor: pointer;
          margin-bottom: 36px;
          border-radius: 21px 21px 0 0;
        }
        .hsplit-option-image-tilt { width: 100%; height: 100%; position: relative; }
        .hsplit-option-image-wrap img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
          transition: transform 0.5s cubic-bezier(0.16, 1, 0.3, 1);
        }
        .hsplit-option-card:hover .hsplit-option-image-wrap img { transform: scale(1.08); }
        .hsplit-option-image-scrim {
          position: absolute;
          inset: 0;
          background: linear-gradient(to top, rgba(5, 10, 8, 0.55) 0%, transparent 55%);
          pointer-events: none;
        }
        .hsplit-option-image-shine {
          position: absolute;
          inset: 0;
          background: linear-gradient(115deg, transparent 30%, rgba(255, 255, 255, 0.4) 50%, transparent 70%);
          background-size: 250% 250%;
          mix-blend-mode: overlay;
          pointer-events: none;
        }

        .hsplit-icon-badge {
          position: absolute;
          z-index: 2;
          top: 108px;
          left: 22px;
          width: 44px;
          height: 44px;
          border-radius: 13px;
          display: flex;
          align-items: center;
          justify-content: center;
          box-shadow: 0 10px 20px -6px rgba(0, 0, 0, 0.4);
          transition: transform 0.35s cubic-bezier(0.16, 1, 0.3, 1);
        }
        .hsplit-option-card:hover .hsplit-icon-badge { transform: scale(1.1) rotate(-5deg); }
        .hsplit-icon-badge-pro {
          background: linear-gradient(135deg, #00E575 0%, #00B853 45%, #9BEA16 100%);
          color: #05180D;
        }
        .hsplit-icon-badge-ent {
          background: linear-gradient(135deg, #3A3F3C 0%, #1B1F1D 55%, #050806 100%);
          color: #F5F5F0;
        }

        .hsplit-option-content { position: relative; z-index: 1; padding: 0 26px; }
        .hsplit-option-label { position: relative; z-index: 1; display: block; font-size: 19px; font-weight: 800; color: var(--text-ivory); margin-bottom: 7px; }
        .hsplit-option-desc { position: relative; z-index: 1; display: block; font-size: 13px; color: var(--text-muted); line-height: 1.55; margin: 0; }

        .hsplit-option-footer {
          position: relative;
          z-index: 1;
          display: flex;
          align-items: center;
          gap: 6px;
          font-size: 13px;
          font-weight: 700;
          max-height: 0;
          opacity: 0;
          margin-top: 0;
          overflow: hidden;
          transition: all 0.3s ease;
        }
        .hsplit-option-card:hover .hsplit-option-footer { max-height: 24px; opacity: 1; margin-top: 16px; }
        .hsplit-option-card-pro .hsplit-option-footer { color: var(--green); }
        .hsplit-option-card-ent .hsplit-option-footer { color: var(--text-ivory); }
        .hsplit-option-footer svg { transition: transform 0.25s ease; }
        .hsplit-option-card:hover .hsplit-option-footer svg { transform: translate(3px, -3px); }

        .hsplit-navigating {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 12px;
          padding: 48px 0;
          color: var(--text-muted);
          font-size: 14.5px;
          font-weight: 600;
        }

        .hsplit-divider {
          position: absolute;
          top: 0;
          left: 50%;
          height: 100%;
          width: 0;
          transform: translateX(-50%);
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          z-index: 2;
          pointer-events: none;
        }
        .hsplit-divider-line { width: 1px; flex: 1; background: var(--border2); }
        .hsplit-divider-badge {
          flex-shrink: 0;
          width: 40px;
          height: 40px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          background: var(--bg);
          border: 1px solid var(--border2);
          box-shadow: var(--shadow-subtle);
          font-family: 'SF Mono', 'Menlo', monospace;
          font-size: 10.5px;
          font-weight: 700;
          letter-spacing: 0.06em;
          color: var(--text-dim);
          margin: 14px 0;
        }

        @media (max-width: 900px) {
          .hsplit-section { padding-top: 76px; min-height: auto; }
          .hsplit-grid { flex-direction: column; gap: 14px; padding: 0 16px 20px; }
          .hsplit-options-grid { grid-template-columns: 1fr; }
          .hsplit-divider { display: none; }
          .hsplit-panel-pro { order: 1; }
          .hsplit-panel-ent { order: 2; }

          .hsplit-panel {
            padding: 24px;
            justify-content: flex-start !important;
            border-radius: 24px;
            min-height: 320px;
          }
          .hsplit-panel::after { display: none; }
          .hsplit-panel-pro { background: linear-gradient(160deg, #E3F3E6 0%, #BFE4C6 100%); }
          .hsplit-panel-ent { background: linear-gradient(160deg, #E7E3F4 0%, #C9BEE8 100%); }

          .hsplit-mobile-photo {
            display: block;
            position: absolute;
            inset: 0;
            -webkit-mask-image: linear-gradient(100deg, transparent 0%, transparent 42%, black 68%);
            mask-image: linear-gradient(100deg, transparent 0%, transparent 42%, black 68%);
          }

          .hsplit-panel-inner,
          .hsplit-panel-pro .hsplit-panel-inner,
          .hsplit-panel-ent .hsplit-panel-inner {
            text-align: left !important;
            margin: 0 !important;
            max-width: 72%;
            position: relative;
            z-index: 2;
            display: flex;
            flex-direction: column;
            justify-content: space-between;
            height: 100%;
          }

          .hsplit-kicker, .hsplit-panel-pro .hsplit-kicker {
            flex-direction: column !important;
            align-items: flex-start !important;
            background: none !important;
            box-shadow: none !important;
            padding: 0;
            border-radius: 0;
            gap: 10px;
            margin-bottom: 14px;
          }
          .hsplit-kicker-icon {
            width: 38px;
            height: 38px;
            border-radius: 50%;
            display: flex;
            align-items: center;
            justify-content: center;
            background: rgba(255, 255, 255, 0.75);
            color: #0b0f0d;
          }
          .hsplit-kicker-ent .hsplit-kicker-icon { background: rgba(11, 15, 13, 0.85); color: #fff; }
          .hsplit-kicker-label {
            font-size: 13px;
            font-weight: 600;
            text-transform: none;
            letter-spacing: 0;
            color: rgba(11, 15, 13, 0.65);
          }

          .hsplit-title { font-size: 24px; color: #0b0f0d; margin-bottom: 0; }
          .hsplit-accent-ent { color: #0b0f0d; }
          .hsplit-sub { display: none; }

          .hsplit-cta-underline { display: none; }
          .hsplit-cta-arrow-circle { width: 46px; height: 46px; }

          .hsplit-options-heading { color: #0b0f0d; }
          .hsplit-back { color: rgba(11, 15, 13, 0.6); }
          .hsplit-back:hover { color: #0b0f0d; }
          .hsplit-curating { color: rgba(11, 15, 13, 0.6); }
        }
      `}</style>
    </section>
  );
}

function PanelPitch({
  kickerIcon,
  kickerLabel,
  title,
  sub,
  ctaLabel,
  accent,
  photoSrc,
  onExpand,
}: {
  kickerIcon: React.ReactNode;
  kickerLabel: string;
  title: React.ReactNode;
  sub: string;
  ctaLabel: string;
  accent: Accent;
  photoSrc: string;
  onExpand: () => void;
}) {
  // Only one <h1> per page: the Professionals panel carries it since clinics
  // are the primary sold product; Enterprises renders as an <h2>.
  const Heading = accent === "pro" ? "h1" : "h2";
  return (
    <>
      <div className="hsplit-mobile-photo" aria-hidden>
        <Image src={photoSrc} alt="" fill sizes="60vw" style={{ objectFit: "cover" }} />
      </div>
      <motion.div
        className="hsplit-panel-inner"
        role="button"
        tabIndex={0}
        onClick={onExpand}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            onExpand();
          }
        }}
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -8 }}
        transition={{ duration: 0.3, ease: EASE }}
      >
        <span className={`hsplit-kicker hsplit-kicker-${accent}`}>
          <span className="hsplit-kicker-icon">{kickerIcon}</span>
          <span className="hsplit-kicker-label">{kickerLabel}</span>
        </span>
        <Heading className="hsplit-title">{title}</Heading>
        <p className="hsplit-sub">{sub}</p>
        <span className={`hsplit-cta hsplit-cta-${accent}`}>
          <span className="hsplit-cta-underline">{ctaLabel}</span>
          <span className="hsplit-cta-arrow-circle">
            <ArrowRight size={16} />
          </span>
        </span>
      </motion.div>
    </>
  );
}

function PanelOptions({
  heading,
  options,
  revealing,
  onBack,
  accent,
}: {
  heading: string;
  options: Option[];
  revealing: boolean;
  onBack: () => void;
  accent: Accent;
}) {
  const router = useRouter();
  const [navigatingTo, setNavigatingTo] = useState<Option | null>(null);

  function go(opt: Option) {
    setNavigatingTo(opt);
    window.setTimeout(() => router.push(opt.href), 550);
  }

  return (
    <motion.div
      className="hsplit-options"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
    >
      <button type="button" className="hsplit-back" onClick={onBack}>
        <ArrowLeft size={14} /> Back
      </button>

      <AnimatePresence mode="wait">
        {revealing || navigatingTo ? (
          <motion.div
            key="curating"
            className="hsplit-curating"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <span className="hsplit-curating-dots">
              <span />
              <span />
              <span />
            </span>
            {navigatingTo ? `Opening the ${navigatingTo.label} experience…` : "Curating your experience…"}
          </motion.div>
        ) : (
          <motion.div
            key="options"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: EASE }}
          >
            <h2 className="hsplit-options-heading">{heading}</h2>
            <div className="hsplit-options-grid">
              {options.map((opt, i) => (
                <motion.button
                  key={opt.key}
                  type="button"
                  className={`hsplit-option-card hsplit-option-card-${accent}${opt.comingSoon ? " hsplit-option-card-soon" : ""}`}
                  onClick={() => go(opt)}
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: opt.comingSoon ? 0.55 : 1, y: 0 }}
                  transition={{ duration: 0.4, delay: 0.08 * i, ease: EASE }}
                >
                  {opt.comingSoon && <span className="hsplit-soon-badge">COMING SOON</span>}
                  <TiltImage src={opt.image} alt={opt.label} />
                  <span className={`hsplit-icon-badge hsplit-icon-badge-${accent}`}>
                    <opt.icon size={18} />
                  </span>
                  <span className="hsplit-option-content">
                    <span className="hsplit-option-label">{opt.label}</span>
                    <span className="hsplit-option-desc">{opt.desc}</span>
                    <span className="hsplit-option-footer">
                      Explore {opt.label} <ArrowUpRight size={14} />
                    </span>
                  </span>
                </motion.button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

function TiltImage({ src, alt }: { src: string; alt: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rotateX = useSpring(useTransform(y, [-0.5, 0.5], [12, -12]), { stiffness: 220, damping: 20 });
  const rotateY = useSpring(useTransform(x, [-0.5, 0.5], [-12, 12]), { stiffness: 220, damping: 20 });
  const shinePos = useTransform(x, [-0.5, 0.5], ["0% 50%", "100% 50%"]);

  function handleMove(e: React.MouseEvent<HTMLDivElement>) {
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;
    x.set((e.clientX - rect.left) / rect.width - 0.5);
    y.set((e.clientY - rect.top) / rect.height - 0.5);
  }
  function handleLeave() {
    x.set(0);
    y.set(0);
  }

  return (
    <div
      ref={ref}
      className="hsplit-option-image-wrap"
      style={{ perspective: 600 }}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
    >
      <motion.div
        className="hsplit-option-image-tilt"
        style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
      >
        <Image src={src} alt={alt} fill sizes="(max-width: 768px) 100vw, 400px" />
        <div className="hsplit-option-image-scrim" />
        <motion.div className="hsplit-option-image-shine" style={{ backgroundPosition: shinePos }} />
      </motion.div>
    </div>
  );
}
