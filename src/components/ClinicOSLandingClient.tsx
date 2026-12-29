"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { useRouter } from "@/i18n/navigation";
import {
  Check,
  ChevronDown,
  Phone,
  PhoneOff,
  Clock,
  AlarmClock,
  Mic,
  CalendarCheck2,
  MessageCircle,
  BellRing,
  Languages,
  Moon,
  ShieldCheck,
  ArrowRight,
} from "lucide-react";
import Image from "next/image";
import LanguageSwitcher from "./LanguageSwitcher";
import ThemeToggle from "./ThemeToggle";
import ClinicLiveAgent from "./ClinicLiveAgent";

const PROBLEM_ICONS = [PhoneOff, Clock, AlarmClock, Moon];
const FEATURE_ICONS = [Mic, CalendarCheck2, MessageCircle, BellRing, Languages, Moon];

function sanitizePhone(input: string): string {
  let digits = input.replace(/\D/g, "");
  if (digits.length === 12 && digits.startsWith("91")) {
    digits = digits.slice(2);
  } else if (digits.length === 11 && digits.startsWith("0")) {
    digits = digits.slice(1);
  }
  return digits;
}

function isValidEmail(val: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val.trim());
}

export default function ClinicOSLandingClient() {
  const t = useTranslations("ClinicOSPage");
  const router = useRouter();

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const validatePhone = (val: string): string | null => {
    const raw = val.trim();
    if (!raw) return t("errPhoneRequired");
    const digits = sanitizePhone(raw);
    if (!["6", "7", "8", "9"].includes(digits[0])) return t("errPhoneStart");
    if (digits.length !== 10) return t("errPhoneLength");
    return null;
  };

  const isFormValid =
    fullName.trim().length > 0 && isValidEmail(email) && validatePhone(phone) === null;

  const handleBlur = (field: "fullName" | "email" | "phone") => {
    const next = { ...errors };
    if (field === "email") {
      if (email.trim() && !isValidEmail(email)) next.email = t("errEmailInvalid");
      else delete next.email;
    }
    if (field === "phone") {
      const err = validatePhone(phone);
      if (phone.trim() && err) next.phone = err;
      else delete next.phone;
    }
    if (field === "fullName") {
      if (!fullName.trim()) next.fullName = t("errNameRequired");
      else delete next.fullName;
    }
    setErrors(next);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const validation: Record<string, string> = {};
    if (!fullName.trim()) validation.fullName = t("errNameRequired");
    if (!email.trim()) validation.email = t("errEmailRequired");
    else if (!isValidEmail(email)) validation.email = t("errEmailInvalid");
    const phoneErr = validatePhone(phone);
    if (phoneErr) validation.phone = phoneErr;

    if (Object.keys(validation).length > 0) {
      setErrors(validation);
      return;
    }

    setErrors({});
    setIsSubmitting(true);

    const cleanPhone = sanitizePhone(phone);
    const payload = {
      fullName: fullName.trim(),
      email: email.trim(),
      phone: cleanPhone || phone.trim(),
      pageUrl: typeof window !== "undefined" ? window.location.href : "",
      timestamp: new Date().toISOString(),
    };

    try {
      await fetch("/api/clinicos-lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
        keepalive: true,
      });
    } catch {
      // Lead is still captured server-side where possible; never block the user on network errors.
    }

    setIsSubmitting(false);
    router.push("/clinicos/thank-you");
  };

  const scrollToForm = () => {
    document.getElementById("clinicos-form")?.scrollIntoView({ behavior: "smooth", block: "center" });
  };

  const problems = [1, 2, 3, 4].map((i) => ({
    title: t(`problem${i}Title`),
    desc: t(`problem${i}Desc`),
    Icon: PROBLEM_ICONS[i - 1],
  }));

  const steps = [1, 2, 3, 4].map((i) => ({
    title: t(`step${i}Title`),
    desc: t(`step${i}Desc`),
  }));

  const features = [1, 2, 3, 4, 5, 6].map((i) => ({
    title: t(`feature${i}Title`),
    desc: t(`feature${i}Desc`),
    Icon: FEATURE_ICONS[i - 1],
  }));

  const audience = [1, 2, 3, 4, 5, 6].map((i) => t(`audience${i}`));

  const faqs = [1, 2, 3, 4, 5, 6, 7].map((i) => ({
    q: t(`faq${i}Q`),
    a: t(`faq${i}A`),
  }));

  return (
    <div className="cos-wrap">
      {/* Minimal conversion-focused header */}
      <div className="cos-topbanner">{t("topBannerText")}</div>
      <header className="cos-header">
        <div className="cos-header-inner">
          <Image
            src="/logo.png"
            alt="Namuste"
            className="brand-logo"
            width={140}
            height={24}
            style={{ height: "24px", width: "auto" }}
          />
          <div className="cos-header-right">
            <LanguageSwitcher />
            <ThemeToggle />
            <button type="button" className="cos-btn cos-btn-sm" onClick={scrollToForm}>
              {t("topBannerCta")}
            </button>
          </div>
        </div>
      </header>

      {/* HERO */}
      <section className="cos-hero">
        <div className="cos-hero-grid">
          <div>
            <span className="cos-eyebrow">{t("heroEyebrow")}</span>
            <h1 className="cos-hero-title">
              {t.rich("heroHeadline", { accent: (c) => <span style={{ color: "var(--green)" }}>{c}</span> })}
            </h1>
            <p className="cos-hero-desc">{t("heroDescription")}</p>
            <ul className="cos-checklist">
              {[1, 2, 3, 4].map((i) => (
                <li key={i}>
                  <Check size={16} />
                  <span>{t(`check${i}`)}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="cos-form-card" id="clinicos-form">
            <h2 className="cos-form-title">{t("formTitle")}</h2>
            <p className="cos-form-sub">{t("formSubtitle")}</p>
            <form onSubmit={handleSubmit} noValidate className="cos-form">
              <label className="cos-field">
                <span>
                  {t("fullNameLabel")} <em className="cos-required">*</em>
                </span>
                <input
                  type="text"
                  required
                  aria-required="true"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  onBlur={() => handleBlur("fullName")}
                  placeholder={t("fullNamePlaceholder")}
                />
                {errors.fullName && <em className="cos-err">{errors.fullName}</em>}
              </label>

              <label className="cos-field">
                <span>
                  {t("mobileLabel")} <em className="cos-required">*</em>
                </span>
                <input
                  type="tel"
                  required
                  aria-required="true"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  onBlur={() => handleBlur("phone")}
                  placeholder={t("mobilePlaceholder")}
                />
                {errors.phone && <em className="cos-err">{errors.phone}</em>}
              </label>

              <label className="cos-field">
                <span>
                  {t("emailLabel")} <em className="cos-required">*</em>
                </span>
                <input
                  type="email"
                  required
                  aria-required="true"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  onBlur={() => handleBlur("email")}
                  placeholder={t("emailPlaceholder")}
                />
                {errors.email && <em className="cos-err">{errors.email}</em>}
              </label>

              <button type="submit" className="cos-btn cos-btn-full" disabled={isSubmitting || !isFormValid}>
                {isSubmitting ? t("submitting") : t("submitCta")}
              </button>
              <p className="cos-form-footnote">{t("formFootnote")}</p>
            </form>
          </div>
        </div>
      </section>

      {/* STATS BAR */}
      <section className="cos-stats">
        {[1, 2, 3].map((i) => (
          <div key={i} className="cos-stat">
            <div className="cos-stat-value">{t(`stat${i}Value`)}</div>
            <div className="cos-stat-label">{t(`stat${i}Label`)}</div>
          </div>
        ))}
      </section>

      {/* PROBLEM */}
      <section className="cos-section">
        <h2 className="cos-h2">{t("problemHeading")}</h2>
        <p className="cos-sub">{t("problemSub")}</p>
        <div className="cos-grid-4">
          {problems.map((p, i) => (
            <div key={i} className="cos-card">
              <div className="cos-card-icon">
                <p.Icon size={18} />
              </div>
              <div className="cos-card-title">{p.title}</div>
              <div className="cos-card-desc">{p.desc}</div>
            </div>
          ))}
        </div>
        <p className="cos-closing-line">{t("problemClosing")}</p>
      </section>

      {/* HOW IT WORKS */}
      <section className="cos-section">
        <h2 className="cos-h2 cos-h2-center">{t("howHeading")}</h2>
        <div className="cos-grid-4">
          {steps.map((s, i) => (
            <div key={i} className="cos-step">
              <div className="cos-step-num">{i + 1}</div>
              <div className="cos-card-title">{s.title}</div>
              <div className="cos-card-desc">{s.desc}</div>
            </div>
          ))}
        </div>
      </section>

      {/* DEMO */}
      <section className="cos-section cos-demo">
        <div className="cos-demo-grid">
          <div>
            <h2 className="cos-h2">{t("demoHeading")}</h2>
            <p className="cos-sub" style={{ marginBottom: "22px" }}>
              {t("demoDescription")}
            </p>
            <button type="button" className="cos-btn" onClick={scrollToForm}>
              {t("demoCta")}
            </button>
          </div>
          <div className="cos-demo-card">
            <div className="cos-demo-label">{t("demoLabel")}</div>
            <div className="cos-demo-bubble cos-demo-bubble-patient">
              <span className="cos-demo-role">{t("demoPatientLabel")}</span>
              {t("demoPatientMsg")}
            </div>
            <div className="cos-demo-bubble cos-demo-bubble-namuste">
              <span className="cos-demo-role">{t("demoNamusteLabel")}</span>
              {t("demoNamusteMsg")}
            </div>
            <div className="cos-demo-status">
              <Check size={14} /> {t("demoStatus")}
            </div>
          </div>
        </div>
      </section>

      {/* LIVE VOICE AI — the real, working assistant, embedded right here */}
      <section className="cos-section cos-voice-demo">
        <div className="cos-voice-demo-head">
          <span className="cos-eyebrow cos-voice-eyebrow">
            <span className="cos-live-dot" />
            {t("voiceDemoEyebrow")}
          </span>
          <h2 className="cos-h2 cos-h2-center">
            {t.rich("voiceDemoHeading", { accent: (c) => <span style={{ color: "var(--green)" }}>{c}</span> })}
          </h2>
          <p className="cos-sub">{t("voiceDemoDesc")}</p>
        </div>
        <ClinicLiveAgent />
      </section>

      {/* FEATURES */}
      <section className="cos-section">
        <h2 className="cos-h2 cos-h2-center">{t("featuresHeading")}</h2>
        <div className="cos-grid-3">
          {features.map((f, i) => (
            <div key={i} className="cos-card">
              <div className="cos-card-icon">
                <f.Icon size={18} />
              </div>
              <div className="cos-card-title">{f.title}</div>
              <div className="cos-card-desc">{f.desc}</div>
            </div>
          ))}
        </div>
      </section>

      {/* AUDIENCE */}
      <section className="cos-section">
        <h2 className="cos-h2 cos-h2-center">{t("audienceHeading")}</h2>
        <div className="cos-chips">
          {audience.map((a, i) => (
            <span key={i} className="cos-chip">
              {a}
            </span>
          ))}
        </div>
      </section>

      {/* TRUST */}
      <section className="cos-section">
        <div className="cos-trust-card">
          <ShieldCheck size={20} />
          <div>
            <div className="cos-card-title">{t("trustTitle")}</div>
            <div className="cos-card-desc">{t("trustDesc")}</div>
          </div>
        </div>
      </section>

      {/* CTA BANNER */}
      <section className="cos-cta-banner">
        <h2>{t("ctaBannerTitle")}</h2>
        <p>{t("ctaBannerDesc")}</p>
        <button type="button" className="cos-btn" onClick={scrollToForm}>
          {t("ctaBannerCta")}
        </button>
        <p className="cos-cta-footnote">{t("ctaBannerFootnote")}</p>
      </section>

      {/* FAQ */}
      <section className="cos-section">
        <h2 className="cos-h2 cos-h2-center">{t("faqHeading")}</h2>
        <div className="cos-faq-list">
          {faqs.map((item, i) => {
            const isOpen = openFaq === i;
            return (
              <div key={i} className={`cos-faq-item${isOpen ? " is-open" : ""}`}>
                <button type="button" className="cos-faq-q" onClick={() => setOpenFaq(isOpen ? null : i)}>
                  <span>{item.q}</span>
                  <ChevronDown size={16} className="cos-faq-chevron" />
                </button>
                {isOpen && <p className="cos-faq-a">{item.a}</p>}
              </div>
            );
          })}
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="cos-section cos-final">
        <h2 className="cos-h2 cos-h2-center">{t("finalHeading")}</h2>
        <p className="cos-sub">{t("finalDescription")}</p>
        <button type="button" className="cos-btn" onClick={scrollToForm}>
          {t("finalCta")} <ArrowRight size={15} />
        </button>
        <p className="cos-closing-line">{t("finalFootnote")}</p>
      </section>

      {/* MINIMAL FOOTER */}
      <footer className="cos-footer">
        <Image
          src="/logo.png"
          alt="Namuste"
          className="brand-logo"
          width={110}
          height={20}
          style={{ height: "20px", width: "auto" }}
        />
        <div className="cos-footer-links">
          <a href="/privacy-policy">{t("footerPrivacy")}</a>
          <a href="/terms-of-use">{t("footerTerms")}</a>
          <a href="/contact">{t("footerContact")}</a>
        </div>
      </footer>

      <style>{`
        .cos-wrap {
          background: var(--bg);
          color: var(--text-body);
          min-height: 100vh;
          overflow-x: hidden;
        }
        .cos-topbanner {
          text-align: center;
          font-size: 12.5px;
          font-weight: 700;
          letter-spacing: 0.02em;
          color: var(--green);
          background: var(--surface2);
          border-bottom: 1px solid var(--border-green);
          padding: 9px 16px;
        }
        .cos-header {
          position: sticky;
          top: 0;
          z-index: 100;
          background: var(--glass-bg, var(--bg));
          backdrop-filter: blur(16px);
          border-bottom: 1px solid var(--border);
        }
        .cos-header-inner {
          max-width: 1180px;
          margin: 0 auto;
          padding: 14px 24px;
          display: flex;
          align-items: center;
          justify-content: space-between;
        }
        .cos-header-right {
          display: flex;
          align-items: center;
          gap: 12px;
        }
        .cos-btn {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          justify-content: center;
          background: linear-gradient(135deg, #00e575 0%, #00b853 45%, #9beb16 100%);
          color: #05180d;
          font-weight: 800;
          font-size: 14px;
          border: none;
          border-radius: 999px;
          padding: 13px 22px;
          cursor: pointer;
          font-family: inherit;
          box-shadow: 0 0 20px rgba(0, 229, 117, 0.4), 0 4px 14px rgba(0, 0, 0, 0.2);
          transition: transform 0.2s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.2s ease, opacity 0.15s ease;
        }
        .cos-btn:hover:not(:disabled) {
          transform: translateY(-1.5px);
          box-shadow: 0 0 28px rgba(0, 229, 117, 0.55), 0 6px 18px rgba(0, 0, 0, 0.25);
        }
        .cos-btn:disabled { opacity: 0.65; cursor: default; transform: none; }
        .cos-btn-sm { padding: 9px 16px; font-size: 13px; }
        .cos-btn-full { width: 100%; }
        .cos-required { color: #ff6b6b; font-style: normal; }

        .cos-hero {
          padding: 56px 24px 40px;
          background: var(--surface2);
        }
        .cos-hero-grid {
          max-width: 1180px;
          margin: 0 auto;
          display: grid;
          grid-template-columns: 1.15fr 0.85fr;
          gap: 48px;
          align-items: start;
        }
        .cos-eyebrow {
          display: inline-block;
          font-size: 11.5px;
          font-weight: 800;
          letter-spacing: 0.06em;
          color: var(--green);
          background: var(--green-glow);
          border: 1px solid var(--border-green);
          border-radius: 999px;
          padding: 5px 12px;
          margin-bottom: 18px;
        }
        .cos-voice-demo-head { text-align: center; margin-bottom: 36px; }
        .cos-voice-eyebrow { display: inline-flex; align-items: center; gap: 7px; }
        .cos-live-dot {
          width: 7px;
          height: 7px;
          border-radius: 50%;
          background: var(--green);
          box-shadow: 0 0 8px var(--green);
          animation: cosLiveDotPulse 1.6s infinite ease-in-out;
        }
        @keyframes cosLiveDotPulse {
          0%, 100% { opacity: 1; transform: scale(1); }
          50% { opacity: 0.55; transform: scale(0.85); }
        }
        .cos-hero-title {
          font-size: clamp(32px, 4.4vw, 50px);
          font-weight: 800;
          letter-spacing: -0.02em;
          line-height: 1.08;
          color: var(--text-ivory);
          margin: 0 0 18px;
        }
        .cos-hero-desc {
          font-size: 16px;
          line-height: 1.6;
          color: var(--text-muted);
          max-width: 520px;
          margin: 0 0 24px;
        }
        .cos-checklist {
          list-style: none;
          margin: 0;
          padding: 0;
          display: flex;
          flex-direction: column;
          gap: 12px;
        }
        .cos-checklist li {
          display: flex;
          align-items: center;
          gap: 10px;
          font-size: 14.5px;
          font-weight: 600;
          color: var(--text-ivory);
        }
        .cos-checklist li svg { color: var(--green); flex-shrink: 0; }

        .cos-form-card {
          background: var(--bg);
          border: 1px solid var(--border2);
          border-radius: 18px;
          padding: 28px;
          box-shadow: 0 16px 48px rgba(0, 0, 0, 0.18);
        }
        .cos-form-title { font-size: 20px; font-weight: 800; color: var(--text-ivory); margin: 0 0 4px; }
        .cos-form-sub { font-size: 13.5px; color: var(--text-muted); margin: 0 0 20px; }
        .cos-form { display: flex; flex-direction: column; gap: 14px; }
        .cos-field { display: flex; flex-direction: column; gap: 6px; font-size: 13px; font-weight: 700; color: var(--text-ivory); }
        .cos-field input {
          font-family: inherit;
          font-size: 14.5px;
          font-weight: 500;
          padding: 11px 13px;
          border-radius: 9px;
          border: 1px solid var(--border2);
          background: var(--overlay-1);
          color: var(--text-ivory);
        }
        .cos-field input:focus { outline: none; border-color: var(--border-green); }
        .cos-err { font-size: 12px; font-weight: 600; color: #ff6b6b; }
        .cos-form-footnote { text-align: center; font-size: 11.5px; color: var(--text-dim); margin: 4px 0 0; }

        .cos-stats {
          max-width: 1180px;
          margin: 0 auto;
          padding: 28px 24px;
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 16px;
          border-bottom: 1px solid var(--border);
        }
        .cos-stat { text-align: center; }
        .cos-stat-value { font-size: 24px; font-weight: 800; color: var(--text-ivory); }
        .cos-stat-label { font-size: 12.5px; color: var(--text-muted); margin-top: 2px; }

        .cos-section {
          max-width: 1180px;
          margin: 0 auto;
          padding: 56px 24px;
        }
        .cos-h2 {
          font-size: clamp(24px, 3vw, 34px);
          font-weight: 800;
          color: var(--text-ivory);
          letter-spacing: -0.01em;
          margin: 0 0 10px;
        }
        .cos-h2-center { text-align: center; }
        .cos-sub { font-size: 15px; color: var(--text-muted); max-width: 640px; margin: 0 0 32px; }
        .cos-h2-center + .cos-sub { margin-left: auto; margin-right: auto; text-align: center; }

        .cos-grid-4 { display: grid; grid-template-columns: repeat(4, 1fr); gap: 18px; }
        .cos-grid-3 { display: grid; grid-template-columns: repeat(3, 1fr); gap: 18px; }

        .cos-card {
          background: var(--surface2);
          border: 1px solid var(--border);
          border-radius: 14px;
          padding: 20px;
        }
        .cos-card-icon {
          width: 36px;
          height: 36px;
          border-radius: 10px;
          background: var(--green-glow);
          color: var(--green);
          display: flex;
          align-items: center;
          justify-content: center;
          margin-bottom: 12px;
        }
        .cos-card-title { font-size: 15px; font-weight: 700; color: var(--text-ivory); margin-bottom: 6px; }
        .cos-card-desc { font-size: 13.5px; color: var(--text-muted); line-height: 1.5; }
        .cos-closing-line { margin-top: 24px; font-size: 14px; color: var(--text-muted); text-align: center; }

        .cos-step { text-align: left; }
        .cos-step-num {
          width: 30px;
          height: 30px;
          border-radius: 50%;
          background: var(--green);
          color: #05180d;
          font-weight: 800;
          font-size: 13px;
          display: flex;
          align-items: center;
          justify-content: center;
          margin-bottom: 14px;
        }

        .cos-demo { background: var(--surface2); }
        .cos-demo-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 40px; align-items: center; }
        .cos-demo-card {
          background: var(--surface);
          border-radius: 16px;
          padding: 20px;
          border: 1px solid var(--border);
          box-shadow: 0 12px 28px -20px rgba(11, 15, 13, 0.3);
        }
        .cos-demo-label { font-size: 11px; font-weight: 700; letter-spacing: 0.05em; color: var(--text-dim); margin-bottom: 14px; }
        .cos-demo-bubble {
          font-size: 13.5px;
          line-height: 1.5;
          border-radius: 12px;
          padding: 10px 14px;
          margin-bottom: 10px;
          max-width: 86%;
          border: 1px solid var(--border);
        }
        .cos-demo-role { display: block; font-size: 10px; font-weight: 800; letter-spacing: 0.04em; opacity: 0.7; margin-bottom: 3px; }
        .cos-demo-bubble-patient { background: var(--overlay-1); color: var(--text-ivory); }
        .cos-demo-bubble-namuste { background: var(--green-glow); border-color: var(--border-green); color: var(--text-ivory); margin-left: auto; }
        .cos-demo-bubble-namuste .cos-demo-role { color: var(--green); opacity: 1; }
        .cos-demo-status { display: flex; align-items: center; gap: 6px; font-size: 12.5px; font-weight: 700; color: var(--green); margin-top: 6px; }

        .cos-chips { display: flex; flex-wrap: wrap; gap: 10px; justify-content: center; }
        .cos-chip {
          font-size: 13.5px;
          font-weight: 600;
          padding: 9px 16px;
          border-radius: 999px;
          border: 1px solid var(--border2);
          background: var(--surface2);
          color: var(--text-body);
        }

        .cos-trust-card {
          display: flex;
          gap: 16px;
          align-items: flex-start;
          background: var(--green-glow);
          border: 1px solid var(--border-green);
          border-radius: 14px;
          padding: 20px 22px;
          color: var(--green);
        }
        .cos-trust-card .cos-card-title { color: var(--text-ivory); }

        .cos-cta-banner {
          background: #0b1510;
          text-align: center;
          padding: 56px 24px;
        }
        .cos-cta-banner h2 { font-size: clamp(24px, 3vw, 32px); font-weight: 800; color: #fff; margin: 0 0 10px; }
        .cos-cta-banner p { font-size: 15px; color: rgba(255,255,255,0.7); margin: 0 0 24px; }
        .cos-cta-footnote { font-size: 12.5px; color: rgba(255,255,255,0.55); margin-top: 14px; }

        .cos-faq-list { display: flex; flex-direction: column; gap: 10px; max-width: 760px; margin: 0 auto; }
        .cos-faq-item { border: 1px solid var(--border); border-radius: 12px; background: var(--surface2); overflow: hidden; }
        .cos-faq-q {
          width: 100%;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 12px;
          background: none;
          border: none;
          text-align: left;
          font-family: inherit;
          font-size: 14.5px;
          font-weight: 700;
          color: var(--text-ivory);
          padding: 16px 18px;
          cursor: pointer;
        }
        .cos-faq-chevron { transition: transform 0.2s ease; flex-shrink: 0; }
        .cos-faq-item.is-open .cos-faq-chevron { transform: rotate(180deg); }
        .cos-faq-a { padding: 0 18px 16px; font-size: 13.5px; color: var(--text-muted); line-height: 1.6; }

        .cos-final { text-align: center; }
        .cos-final .cos-btn { margin: 0 auto; }

        .cos-footer {
          max-width: 1180px;
          margin: 0 auto;
          padding: 28px 24px 40px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          flex-wrap: wrap;
          gap: 12px;
          border-top: 1px solid var(--border);
        }
        .cos-footer-links { display: flex; gap: 20px; flex-wrap: wrap; }
        .cos-footer-links a { font-size: 13px; color: var(--text-muted); text-decoration: none; }
        .cos-footer-links a:hover { color: var(--text-ivory); }

        @media (max-width: 880px) {
          .cos-hero-grid { grid-template-columns: 1fr; }
          .cos-demo-grid { grid-template-columns: 1fr; }
          .cos-grid-4 { grid-template-columns: repeat(2, 1fr); }
          .cos-grid-3 { grid-template-columns: repeat(2, 1fr); }
        }
        @media (max-width: 560px) {
          .cos-grid-4 { grid-template-columns: 1fr; }
          .cos-grid-3 { grid-template-columns: 1fr; }
          .cos-stats { grid-template-columns: 1fr; }
          .cos-header-right { gap: 8px; }
        }
      `}</style>
    </div>
  );
}
