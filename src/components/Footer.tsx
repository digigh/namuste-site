"use client";

import Image from "next/image";
import { Link } from "@/i18n/navigation";
import { useTranslations } from "next-intl";
import { ShieldCheck, Mail, MapPin, ArrowUpRight, Stethoscope } from "lucide-react";
import { openLeadModal } from "@/lib/openLeadModal";

export default function Footer() {
  const t = useTranslations("Footer");
  return (
    <footer style={{ background: "var(--bg)", borderTop: "1px solid var(--border)", position: "relative" }}>
      {/* Launch Offer Callout Strip (Theme-Adaptive & Animated) */}
      <div className="footer-trial-strip">
        <div className="footer-trial-inner">
          <div className="footer-trial-left">
            <span className="footer-trial-badge">
              <Stethoscope size={12} />
              <span>{t("trialBadge")}</span>
            </span>
            <span className="footer-trial-title">
              {t("trialTitle")}
            </span>
            <span className="footer-trial-divider">·</span>
            <span className="footer-trial-desc">
              {t("trialDesc")}
            </span>
          </div>

          <div className="footer-trial-actions">
            <button
              type="button"
              onClick={openLeadModal}
              className="footer-trial-btn"
            >
              <span>{t("claimFreeTrial")}</span>
              <ArrowUpRight size={13} />
            </button>
            <Link href="/pricing" className="footer-trial-link">
              {t("viewPlans")}
            </Link>
          </div>
        </div>
      </div>

      {/* Main Sitemap Grid */}
      <div className="footer-main-container" style={{ maxWidth: "1360px", margin: "0 auto", padding: "48px 40px 40px" }}>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "2fr 1fr 1fr 1fr 1.2fr",
            gap: "40px",
            marginBottom: "56px",
          }}
          className="footer-grid"
        >
          {/* Official Brand Logo */}
          <div className="footer-brand-col">
            <Link
              href="/"
              style={{
                display: "inline-block",
                textDecoration: "none",
                marginBottom: "18px",
              }}
            >
              <Image
                src="/logo.png"
                alt="Namuste"
                className="brand-logo"
                width={237}
                height={40}
                style={{
                  height: "40px",
                  width: "auto",
                  display: "block",
                  objectFit: "contain",
                }}
              />
            </Link>
            <p style={{ color: "var(--text-muted)", fontSize: "13.5px", lineHeight: 1.7, maxWidth: "280px", marginBottom: "20px" }}>
              {t("tagline")}
            </p>
            <div style={{ display: "inline-flex", alignItems: "center", gap: "8px", background: "var(--overlay-1)", border: "1px solid var(--border)", padding: "6px 12px", borderRadius: "8px" }}>
              <ShieldCheck size={14} style={{ color: "var(--green)" }} />
              <span style={{ fontSize: "11.5px", color: "var(--text-body)" }}>{t("responsibleAiTag")}</span>
            </div>
          </div>

          {/* Product & Channels */}
          <div>
            <h4 style={{ fontFamily: "'SF Mono', 'Menlo', monospace", fontSize: "11px", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.1em", color: "var(--text-muted)", marginBottom: "16px" }}>
              {t("platformHeading")}
            </h4>
            <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: "10px", padding: 0, margin: 0 }}>
              <li><Link href="/product" style={{ color: "var(--text-muted)", textDecoration: "none", fontSize: "13px" }}>{t("platformOverview")}</Link></li>
              <li><Link href="/product/voice-ai" style={{ color: "var(--text-muted)", textDecoration: "none", fontSize: "13px" }}>{t("voiceAIEngine")}</Link></li>
              <li><Link href="/product/whatsapp-ai" style={{ color: "var(--text-muted)", textDecoration: "none", fontSize: "13px" }}>{t("whatsappAI")}</Link></li>
              <li><Link href="/product/web-ai" style={{ color: "var(--text-muted)", textDecoration: "none", fontSize: "13px" }}>{t("webConcierge")}</Link></li>
              <li><Link href="/how-it-works" style={{ color: "var(--text-muted)", textDecoration: "none", fontSize: "13px" }}>{t("howItWorks")}</Link></li>
            </ul>
          </div>

          {/* Priority Industries */}
          <div>
            <h4 style={{ fontFamily: "'SF Mono', 'Menlo', monospace", fontSize: "11px", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.1em", color: "var(--text-muted)", marginBottom: "16px" }}>
              {t("industriesHeading")}
            </h4>
            <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: "10px", padding: 0, margin: 0 }}>
              <li>
                <Link href="/industries/doctors-and-clinics" style={{ color: "var(--green)", textDecoration: "none", fontSize: "13px", fontWeight: 600 }}>
                  {t("doctorsClinics")}
                </Link>
              </li>
              <li><Link href="/industries/salons" style={{ color: "var(--text-muted)", textDecoration: "none", fontSize: "13px" }}>{t("salons")}</Link></li>
              <li><Link href="/industries/professional-services" style={{ color: "var(--text-muted)", textDecoration: "none", fontSize: "13px" }}>{t("professionalServices")}</Link></li>
              <li><Link href="/industries/distribution" style={{ color: "var(--text-muted)", textDecoration: "none", fontSize: "13px" }}>{t("distributionField")}</Link></li>
              <li><Link href="/industries/agriculture" style={{ color: "var(--text-muted)", textDecoration: "none", fontSize: "13px" }}>{t("agricultureRural")}</Link></li>
              <li><Link href="/industries/fmcg" style={{ color: "var(--text-muted)", textDecoration: "none", fontSize: "13px" }}>{t("fmcgRetail")}</Link></li>
              <li><Link href="/industries/pharmaceuticals" style={{ color: "var(--text-muted)", textDecoration: "none", fontSize: "13px" }}>{t("pharmaceuticals")}</Link></li>
              <li><Link href="/industries/education" style={{ color: "var(--text-muted)", textDecoration: "none", fontSize: "13px" }}>{t("educationAdmissions")}</Link></li>
              <li><Link href="/industries/research" style={{ color: "var(--text-muted)", textDecoration: "none", fontSize: "13px" }}>{t("researchSurveys")}</Link></li>
            </ul>
          </div>

          {/* Enterprise & Use Cases */}
          <div>
            <h4 style={{ fontFamily: "'SF Mono', 'Menlo', monospace", fontSize: "11px", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.1em", color: "var(--text-muted)", marginBottom: "16px" }}>
              {t("solutionsHeading")}
            </h4>
            <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: "10px", padding: 0, margin: 0 }}>
              <li><Link href="/enterprise" style={{ color: "var(--text-muted)", textDecoration: "none", fontSize: "13px" }}>{t("enterpriseGroups")}</Link></li>
              <li><Link href="/use-cases" style={{ color: "var(--text-muted)", textDecoration: "none", fontSize: "13px" }}>{t("universalUseCases")}</Link></li>
              <li><Link href="/pricing" style={{ color: "var(--text-muted)", textDecoration: "none", fontSize: "13px" }}>{t("transparentPricing")}</Link></li>
              <li><Link href="/blog" style={{ color: "var(--text-muted)", textDecoration: "none", fontSize: "13px" }}>{t("blog")}</Link></li>
              <li><Link href="/responsible-ai" style={{ color: "var(--text-muted)", textDecoration: "none", fontSize: "13px" }}>{t("responsibleAIPolicy")}</Link></li>
            </ul>
          </div>

          {/* Registered Office & Legal */}
          <div className="footer-company-col">
            <h4 style={{ fontFamily: "'SF Mono', 'Menlo', monospace", fontSize: "11px", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.1em", color: "var(--text-muted)", marginBottom: "16px" }}>
              {t("companyLegalHeading")}
            </h4>
            <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: "10px", padding: 0, margin: "0 0 16px 0" }}>
              <li><Link href="/privacy-policy" style={{ color: "var(--text-muted)", textDecoration: "none", fontSize: "13px" }}>{t("privacyPolicy")}</Link></li>
              <li><Link href="/terms-of-use" style={{ color: "var(--text-muted)", textDecoration: "none", fontSize: "13px" }}>{t("termsOfUse")}</Link></li>
              <li><Link href="/pricing" style={{ color: "var(--text-muted)", textDecoration: "none", fontSize: "13px" }}>{t("pricingPlans")}</Link></li>
              <li><Link href="/contact" style={{ color: "var(--text-muted)", textDecoration: "none", fontSize: "13px" }}>{t("contactDesk")}</Link></li>
            </ul>
            <div style={{ display: "flex", flexDirection: "column", gap: "10px", color: "var(--text-muted)", fontSize: "12.5px" }}>
              <div style={{ display: "flex", alignItems: "flex-start", gap: "8px" }}>
                <Mail size={14} style={{ color: "var(--green)", flexShrink: 0, marginTop: "2px" }} />
                <span><strong style={{ color: "var(--text-body)" }}>{t("general")}</strong> connect@namuste.com</span>
              </div>
              <div style={{ display: "flex", alignItems: "flex-start", gap: "8px" }}>
                <Mail size={14} style={{ color: "var(--green)", flexShrink: 0, marginTop: "2px" }} />
                <span><strong style={{ color: "var(--text-body)" }}>{t("payments")}</strong> payments@namuste.com</span>
              </div>
              <div style={{ display: "flex", alignItems: "flex-start", gap: "8px" }}>
                <MapPin size={14} style={{ color: "var(--green)", flexShrink: 0, marginTop: "2px" }} />
                <span>{t("address")}</span>
              </div>
              <div
                style={{
                  borderTop: "1px solid var(--border)",
                  paddingTop: "10px",
                  marginTop: "6px",
                  fontSize: "11.5px",
                  lineHeight: 1.6,
                  color: "var(--text-dim)",
                }}
              >
                <div><span style={{ color: "var(--text-muted)", fontWeight: 600 }}>{t("gstLabel")}</span> 19AALCN3032B1ZR</div>
                <div><span style={{ color: "var(--text-muted)", fontWeight: 600 }}>{t("cinLabel")}</span> U62013WB2026PTC286896</div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Rights Bar — the call-log signature, echoing the hero/menu timestamp motif */}
        <div
          className="footer-bottom-bar"
          style={{
            borderTop: "1px solid var(--border)",
            paddingTop: "24px",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            flexWrap: "wrap",
            gap: "16px",
            fontFamily: "'SF Mono', 'Menlo', monospace",
            fontSize: "11.5px",
            color: "var(--text-dim)",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
            <span style={{ width: "6px", height: "6px", borderRadius: "50%", background: "var(--text-dim)" }} />
            <span>{t("callEnded", { year: new Date().getFullYear() })}</span>
          </div>
          <div style={{ display: "flex", gap: "20px", flexWrap: "wrap" }}>
            <Link href="/privacy-policy" style={{ color: "var(--text-dim)", textDecoration: "none" }}>{t("privacyPolicy")}</Link>
            <Link href="/terms-of-use" style={{ color: "var(--text-dim)", textDecoration: "none" }}>{t("termsOfUse")}</Link>
            <Link href="/responsible-ai" style={{ color: "var(--text-dim)", textDecoration: "none" }}>{t("responsibleAI")}</Link>
            <Link href="/contact" style={{ color: "var(--text-dim)", textDecoration: "none" }}>{t("contact")}</Link>
          </div>
        </div>
      </div>

      <style>{`
        .footer-trial-strip {
          background: var(--surface2);
          border-bottom: 1px solid var(--border-green);
          padding: 12px 40px;
          transition: background 0.3s ease, border-color 0.3s ease;
        }
        .footer-trial-inner {
          max-width: 1360px;
          margin: 0 auto;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 16px;
          flex-wrap: wrap;
        }
        .footer-trial-left {
          display: flex;
          align-items: center;
          gap: 10px;
          flex-wrap: wrap;
        }
        .footer-trial-badge {
          display: inline-flex;
          align-items: center;
          gap: 5px;
          padding: 3px 8px;
          border-radius: 999px;
          background: var(--green-glow);
          color: var(--green);
          border: 1px solid var(--border-green);
          font-size: 10px;
          font-weight: 800;
          letter-spacing: 0.05em;
        }
        .footer-trial-title {
          font-size: 13px;
          font-weight: 700;
          color: var(--text-ivory);
        }
        .footer-trial-divider {
          color: var(--text-dim);
        }
        .footer-trial-desc {
          font-size: 12.5px;
          color: var(--text-muted);
        }
        .footer-trial-actions {
          display: flex;
          align-items: center;
          gap: 12px;
        }
        .footer-trial-btn {
          position: relative;
          display: inline-flex;
          align-items: center;
          gap: 6px;
          padding: 6px 16px;
          border-radius: 999px;
          background: linear-gradient(135deg, #00E575 0%, #00B853 45%, #9BEA16 100%);
          color: #05180D !important;
          font-size: 12px;
          font-weight: 800;
          letter-spacing: -0.01em;
          text-decoration: none;
          border: none;
          cursor: pointer;
          outline: none;
          font-family: inherit;
          box-shadow: 0 0 18px rgba(0, 229, 117, 0.45), 0 2px 8px rgba(0, 0, 0, 0.2);
          transition: all 0.25s cubic-bezier(0.16, 1, 0.3, 1);
          white-space: nowrap;
          overflow: hidden;
        }
        .footer-trial-btn::before {
          content: "";
          position: absolute;
          top: 0;
          left: -120%;
          width: 50%;
          height: 100%;
          background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.5), transparent);
          transform: skewX(-20deg);
          animation: footerBtnShine 3s infinite ease-in-out;
        }
        .footer-trial-btn:hover {
          transform: translateY(-2px) scale(1.03);
          box-shadow: 0 0 28px rgba(0, 229, 117, 0.65), 0 4px 14px rgba(0, 0, 0, 0.3);
        }
        @keyframes footerBtnShine {
          0% { left: -120%; }
          35%, 100% { left: 160%; }
        }
        .footer-trial-link {
          font-size: 12px;
          font-weight: 600;
          color: var(--text-muted);
          text-decoration: none;
          transition: color 0.15s ease;
          white-space: nowrap;
        }
        .footer-trial-link:hover {
          color: var(--green);
        }

        @media (max-width: 1024px) {
          .footer-trial-strip {
            padding: 12px 24px;
          }
          .footer-grid {
            grid-template-columns: 1fr 1fr !important;
            gap: 40px 24px !important;
          }
          .footer-brand-col {
            grid-column: 1 / -1 !important;
          }
        }
        @media (max-width: 768px) {
          .footer-main-container {
            padding: 44px 18px 28px !important;
          }
          .footer-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr)) !important;
            gap: 36px 18px !important;
            margin-bottom: 36px !important;
          }
          .footer-brand-col {
            grid-column: 1 / -1 !important;
            margin-bottom: 6px !important;
          }
          .footer-company-col {
            grid-column: 1 / -1 !important;
            margin-top: 6px !important;
          }
          .footer-bottom-bar {
            flex-direction: column !important;
            align-items: flex-start !important;
          }
        }
      `}</style>
    </footer>
  );
}
