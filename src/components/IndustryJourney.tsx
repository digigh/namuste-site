import React from "react";
import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import Image from "next/image";
import { ArrowRight, ArrowUpRight, CheckCircle2, ShieldAlert } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import LeadTrialTriggerButton from "@/components/LeadTrialTriggerButton";
import ClinicLiveAgent, { type IndustryId } from "@/components/ClinicLiveAgent";
import IndustryJourneyTrail from "@/components/IndustryJourneyTrail";

export interface JourneyFlowNode {
  icon: React.ReactNode;
  label: string;
  text: string;
  tone: "alert" | "response" | "outcome";
}

export interface JourneyCapability {
  icon: React.ReactNode;
  title: string;
  desc: string;
}

export interface IndustryJourneyProps {
  breadcrumbLabel: string;
  headline: React.ReactNode;
  description: string;
  capabilityBar: string[];
  flow: JourneyFlowNode[];
  closingLine: React.ReactNode;

  trialBadge: string;
  trialHeading: string;
  trialSubtext: string;
  trialPerks: string[];
  trialIndustry: string;

  photoSrc: string;
  photoLabel: string;

  demoEyebrow: string;
  demoHeading: React.ReactNode;
  demoDescription: string;
  demoIndustry: IndustryId;

  capabilitiesEyebrow: string;
  capabilitiesHeading: React.ReactNode;
  capabilities: JourneyCapability[];

  trustTitle: string;
  trustDesc: React.ReactNode;

  closingHeading: React.ReactNode;
  closingDesc: string;
}

export default async function IndustryJourney({
  breadcrumbLabel,
  headline,
  description,
  capabilityBar,
  flow,
  closingLine,
  trialBadge,
  trialHeading,
  trialSubtext,
  trialPerks,
  trialIndustry,
  photoSrc,
  photoLabel,
  demoEyebrow,
  demoHeading,
  demoDescription,
  demoIndustry,
  capabilitiesEyebrow,
  capabilitiesHeading,
  capabilities,
  trustTitle,
  trustDesc,
  closingHeading,
  closingDesc,
}: IndustryJourneyProps) {
  const t = await getTranslations("IndustryJourney");
  return (
    <>
      {/* HERO */}
      <section className="ij-hero-pad">
        <div className="ij-container-wide">
          <div className="ij-breadcrumb">
            <Link href="/">{t("industries")}</Link>
            <span>/</span>
            <span className="is-current">{breadcrumbLabel}</span>
          </div>

          <div className="ij-hero-grid">
            <div>
              <h1 className="ij-headline">{headline}</h1>
              <p className="ij-desc">{description}</p>

              <div className="ij-capability-bar">
                {capabilityBar.map((c, i) => (
                  <React.Fragment key={i}>
                    {i > 0 && <span className="ij-dot">•</span>}
                    <span>{c}</span>
                  </React.Fragment>
                ))}
              </div>

              <div className="ij-actions">
                <a href="#journey-demo" className="ij-btn-primary">
                  {t("experienceAssistant")} <ArrowRight size={15} />
                </a>
                <Link href="/contact" className="ij-btn-secondary">
                  {t("bookDemo")} <ArrowRight size={15} />
                </Link>
              </div>
            </div>

            <IndustryJourneyTrail flow={flow} />
          </div>
        </div>

        <div className="ij-hero-line">{closingLine}</div>
      </section>

      {/* LAUNCH OFFER */}
      <section className="ij-trial-section">
        <div className="ij-container-wide">
          <div className="ij-trial-card">
            <div className="ij-trial-glow" />
            <div className="ij-trial-body">
              <div className="ij-trial-info">
                <div className="ij-trial-badge-row">
                  <span className="ij-trial-badge">{trialBadge}</span>
                  <span className="ij-trial-pill">{t("trialPill")}</span>
                </div>
                <h3 className="ij-trial-heading">{trialHeading}</h3>
                <p className="ij-trial-subtext">{trialSubtext}</p>
                <div className="ij-trial-perks-row">
                  {trialPerks.map((p, i) => (
                    <span key={i} className="ij-trial-perk">
                      <CheckCircle2 size={14} /> {p}
                    </span>
                  ))}
                </div>
              </div>

              <div className="ij-trial-cta-col">
                <LeadTrialTriggerButton className="ij-trial-cta-btn" industry={trialIndustry}>
                  <span className="ij-trial-btn-shine" />
                  <span>{t("startTrial")}</span>
                  <ArrowUpRight size={15} />
                </LeadTrialTriggerButton>
                <Link href="/pricing" className="ij-trial-pricing-link">
                  {t("viewPlans")} <ArrowRight size={13} />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PHOTO BANNER */}
      <section className="ij-section-pad" style={{ paddingBottom: 0, background: "var(--bg)" }}>
        <div className="ij-container-wide">
          <div className="ij-photo-banner">
            <Image src={photoSrc} alt={photoLabel} fill sizes="(max-width: 900px) 100vw, 1200px" />
            <div className="ij-photo-scrim" />
            <div className="ij-photo-label">{photoLabel}</div>
          </div>
        </div>
      </section>

      {/* LIVE DEMO */}
      <section id="journey-demo" className="ij-section-pad" style={{ background: "var(--bg2)", borderTop: "1px solid var(--border)" }}>
        <div className="ij-container">
          <div className="ij-section-head">
            <div className="ij-eyebrow" style={{ justifyContent: "center" }}>
              <span className="ij-eyebrow-dot" />
              {demoEyebrow}
            </div>
            <h2 className="ij-h2">{demoHeading}</h2>
            <p className="ij-section-desc">{demoDescription}</p>
          </div>

          <ClinicLiveAgent defaultIndustry={demoIndustry} />
        </div>
      </section>

      {/* CAPABILITIES */}
      <section className="ij-section-pad" style={{ background: "var(--bg)", borderTop: "1px solid var(--border)" }}>
        <div className="ij-container-wide">
          <div className="ij-section-head" style={{ textAlign: "left", margin: "0 0 48px" }}>
            <div className="ij-eyebrow">
              <span className="ij-eyebrow-dot" />
              {capabilitiesEyebrow}
            </div>
            <h2 className="ij-h2" style={{ margin: 0 }}>{capabilitiesHeading}</h2>
          </div>

          <div className="ij-cards-grid">
            {capabilities.map((c, idx) => (
              <Card key={idx} className="ij-cap-card">
                <CardContent className="flex flex-col gap-3">
                  <span className="ij-cap-icon">{c.icon}</span>
                  <h3 className="ij-cap-title">{c.title}</h3>
                  <p className="ij-cap-desc">{c.desc}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* TRUST */}
      <section className="ij-section-pad" style={{ background: "var(--bg2)", borderTop: "1px solid var(--border)" }}>
        <div className="ij-container">
          <Card className="ij-safety-card">
            <CardContent className="flex items-center gap-6 flex-wrap">
              <span className="ij-safety-icon"><ShieldAlert size={26} /></span>
              <div style={{ flex: 1, minWidth: "260px" }}>
                <h4 className="ij-safety-title">{trustTitle}</h4>
                <p className="ij-safety-desc">{trustDesc}</p>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* CLOSING */}
      <section className="ij-section-pad" style={{ background: "var(--bg)", borderTop: "1px solid var(--border)", textAlign: "center" }}>
        <div className="ij-closing">
          <h2 className="ij-h2">{closingHeading}</h2>
          <p className="ij-section-desc" style={{ margin: "0 auto 32px" }}>{closingDesc}</p>
          <Link href="/contact" className="ij-btn-primary">
            {t("scheduleDemo")} <ArrowRight size={15} />
          </Link>
        </div>
      </section>

      <style>{`
        .ij-hero-pad { min-height: 88vh; padding: 150px 36px 60px; display: flex; flex-direction: column; justify-content: space-between; }
        .ij-container { max-width: 1200px; margin: 0 auto; }
        .ij-container-wide { max-width: 1360px; margin: 0 auto; }

        .ij-breadcrumb { display: flex; align-items: center; gap: 8px; font-size: 12px; color: var(--text-muted); margin-bottom: 24px; }
        .ij-breadcrumb a { color: var(--text-muted); text-decoration: none; }
        .ij-breadcrumb .is-current { color: var(--green); }

        .ij-hero-grid { display: grid; grid-template-columns: 1.1fr 0.9fr; gap: 48px; align-items: center; margin-bottom: 40px; }

        .ij-headline {
          font-family: var(--font-sans); font-weight: 800; font-size: clamp(30px, 3.4vw, 48px);
          line-height: 1.18; letter-spacing: -0.02em; color: var(--text-ivory); margin: 0 0 20px; max-width: 560px;
        }
        .ij-desc { color: var(--text-muted); font-size: clamp(15px, 1.3vw, 17px); line-height: 1.65; max-width: 480px; margin: 0 0 28px; }

        .ij-capability-bar { display: flex; align-items: center; gap: 16px; flex-wrap: wrap; margin-bottom: 32px; font-size: 13px; color: var(--text-body); }
        .ij-dot { color: var(--green); }

        .ij-actions { display: flex; gap: 14px; flex-wrap: wrap; }
        .ij-btn-primary {
          position: relative;
          display: inline-flex; align-items: center; gap: 8px;
          padding: 15px 28px; border-radius: 999px;
          background: linear-gradient(135deg, #00E575 0%, #00B853 45%, #9BEA16 100%);
          color: #05180D !important;
          font-size: 14px; font-weight: 800; text-decoration: none;
          letter-spacing: -0.01em;
          box-shadow: 0 0 28px rgba(0, 229, 117, 0.42), 0 10px 24px rgba(0, 0, 0, 0.3);
          transition: all 0.25s cubic-bezier(0.16, 1, 0.3, 1);
          overflow: hidden;
        }
        .ij-btn-primary:hover {
          transform: translateY(-3px) scale(1.02);
          box-shadow: 0 0 38px rgba(0, 229, 117, 0.65), 0 14px 30px rgba(0, 0, 0, 0.4);
        }
        .ij-btn-secondary {
          display: inline-flex; align-items: center; gap: 8px;
          padding: 15px 24px; border-radius: 999px;
          border: 1px solid var(--border2); color: var(--text-ivory);
          font-size: 14px; font-weight: 600; text-decoration: none;
          transition: border-color 0.2s ease, background 0.2s ease;
        }
        .ij-btn-secondary:hover { border-color: var(--border-green); background: var(--green-glow); }

        .ij-hero-line {
          text-align: center; margin-top: 60px; border-top: 1px solid var(--border); padding-top: 32px;
          font-family: var(--font-sans); font-weight: 700; font-size: clamp(19px, 2.4vw, 30px); color: var(--text-ivory);
        }

        .ij-trial-section { padding: 30px 36px 70px; }
        .ij-trial-card {
          position: relative; border-radius: 24px; background: var(--surface2);
          border: 1.5px solid var(--border-green);
          box-shadow: 0 20px 60px -15px var(--shadow-subtle), 0 0 30px -5px var(--green-glow);
          overflow: hidden; transition: background 0.3s ease, border-color 0.3s ease;
        }
        .ij-trial-glow {
          position: absolute; top: -60px; right: -60px; width: 320px; height: 320px;
          background: radial-gradient(circle, var(--green-glow-strong) 0%, transparent 65%);
          pointer-events: none;
        }
        .ij-trial-body {
          position: relative; z-index: 1; display: flex; align-items: center; justify-content: space-between;
          padding: 36px 44px; gap: 36px; flex-wrap: wrap;
        }
        .ij-trial-info { flex: 1; min-width: 320px; }
        .ij-trial-badge-row { display: flex; align-items: center; gap: 10px; flex-wrap: wrap; margin-bottom: 14px; }
        .ij-trial-badge {
          display: inline-flex; align-items: center; gap: 6px; padding: 4px 10px; border-radius: 999px;
          background: var(--green-glow); color: var(--green); border: 1px solid var(--border-green);
          font-size: 10.5px; font-weight: 800; letter-spacing: 0.05em;
        }
        .ij-trial-pill {
          font-family: 'SF Mono', 'Menlo', monospace; font-size: 11px; font-weight: 700; color: var(--green);
          background: var(--green-glow); padding: 3px 9px; border-radius: 999px; border: 1px solid var(--border-green);
        }
        .ij-trial-heading { font-size: clamp(22px, 2.5vw, 32px); font-weight: 800; letter-spacing: -0.02em; color: var(--text-ivory); margin: 0 0 10px; line-height: 1.25; }
        .ij-trial-subtext { font-size: 14.5px; color: var(--text-body); line-height: 1.6; max-width: 660px; margin: 0 0 18px; }
        .ij-trial-perks-row { display: flex; align-items: center; gap: 18px; flex-wrap: wrap; font-size: 12.5px; font-weight: 600; color: var(--text-body); }
        .ij-trial-perk { display: inline-flex; align-items: center; gap: 6px; }
        .ij-trial-perk svg { color: var(--green); }
        .ij-trial-cta-col { display: flex; flex-direction: column; align-items: center; gap: 10px; }
        .ij-trial-cta-btn {
          display: inline-flex; align-items: center; gap: 8px; padding: 15px 34px; border-radius: 999px;
          background: linear-gradient(135deg, #00E575 0%, #00B853 45%, #9BEA16 100%); color: #05180D !important;
          font-size: 14.5px; font-weight: 800; letter-spacing: -0.01em; text-decoration: none; border: none; cursor: pointer;
          font-family: inherit; outline: none; box-shadow: 0 0 32px rgba(0, 229, 117, 0.45), 0 10px 24px rgba(0, 0, 0, 0.3);
          transition: all 0.25s cubic-bezier(0.16, 1, 0.3, 1); position: relative; overflow: hidden; white-space: nowrap;
        }
        .ij-trial-cta-btn:hover { transform: translateY(-3px) scale(1.02); box-shadow: 0 0 44px rgba(0, 229, 117, 0.7), 0 14px 34px rgba(0, 0, 0, 0.4); }
        .ij-trial-btn-shine {
          position: absolute; top: 0; left: -120%; width: 55%; height: 100%;
          background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.5), transparent);
          transform: skewX(-20deg); animation: ijBtnShine 3.2s infinite ease-in-out;
        }
        @keyframes ijBtnShine { 0% { left: -120%; } 35%, 100% { left: 160%; } }
        .ij-trial-pricing-link { display: inline-flex; align-items: center; gap: 5px; font-size: 12.5px; font-weight: 600; color: var(--text-muted); text-decoration: none; transition: color 0.15s ease; }
        .ij-trial-pricing-link:hover { color: var(--green); }

        .ij-section-pad { padding: 90px 36px; }
        .ij-section-head { max-width: 680px; margin: 0 auto 48px; text-align: center; }
        .ij-eyebrow {
          display: inline-flex; align-items: center; gap: 10px;
          font-family: 'SF Mono', 'Menlo', monospace; font-size: 12px; letter-spacing: 0.1em;
          color: var(--text-muted); margin-bottom: 16px;
        }
        .ij-eyebrow-dot { width: 6px; height: 6px; border-radius: 50%; background: var(--green); flex-shrink: 0; }
        .ij-h2 { font-size: clamp(28px, 3.6vw, 44px); color: var(--text-ivory); line-height: 1.2; font-weight: 700; letter-spacing: -0.015em; margin: 0 0 16px; }
        .ij-section-desc { color: var(--text-muted); font-size: 15px; line-height: 1.7; margin: 0; }

        .ij-photo-banner { position: relative; border-radius: 24px; overflow: hidden; height: 420px; }
        .ij-photo-banner img { width: 100%; height: 100%; object-fit: cover; filter: brightness(0.92); display: block; }
        .ij-photo-scrim { position: absolute; inset: 0; background: linear-gradient(to top, rgba(0,0,0,0.75) 0%, transparent 55%); }
        .ij-photo-label { position: absolute; bottom: 24px; left: 28px; color: #fff; font-size: 18px; font-weight: 700; }

        .ij-cards-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 24px; }
        .ij-cap-icon {
          width: 44px; height: 44px; border-radius: 12px; flex-shrink: 0;
          display: flex; align-items: center; justify-content: center;
          background: var(--green-glow); color: var(--green);
        }
        .ij-cap-title { font-size: 19px; font-weight: 700; color: var(--text-ivory); margin: 0; }
        .ij-cap-desc { font-size: 13.5px; color: var(--text-muted); line-height: 1.65; margin: 0; }

        .ij-safety-card { border-color: var(--border-green); }
        .ij-safety-icon {
          width: 52px; height: 52px; border-radius: 16px; flex-shrink: 0;
          display: flex; align-items: center; justify-content: center;
          background: var(--green-glow); color: var(--green);
        }
        .ij-safety-title { font-size: 20px; font-weight: 700; color: var(--text-ivory); margin: 0 0 6px; }
        .ij-safety-desc { color: var(--text-muted); font-size: 14px; line-height: 1.6; margin: 0; }

        .ij-closing { max-width: 680px; margin: 0 auto; }

        @media (max-width: 960px) {
          .ij-hero-grid { grid-template-columns: 1fr; }
          .ij-cards-grid { grid-template-columns: 1fr; }
        }
        @media (max-width: 768px) {
          .ij-hero-pad { padding: 110px 20px 40px; }
          .ij-section-pad { padding: 60px 20px; }
          .ij-actions { flex-direction: column; align-items: stretch; }
          .ij-photo-banner { height: 260px; }
          .ij-trial-section { padding: 24px 16px 50px; }
          .ij-trial-body { padding: 24px 20px; flex-direction: column; align-items: stretch; }
          .ij-trial-info { flex: 1 1 auto; min-width: 0; width: 100%; }
          .ij-trial-heading { font-size: 20px; }
          .ij-trial-perks-row { gap: 10px; }
          .ij-trial-cta-col { width: 100%; }
        }
      `}</style>
    </>
  );
}
