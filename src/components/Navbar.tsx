"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { Link, usePathname } from "@/i18n/navigation";
import { useTranslations } from "next-intl";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, X } from "lucide-react";
import ThemeToggle from "./ThemeToggle";
import LanguageSwitcher from "./LanguageSwitcher";
import { openLeadModal } from "@/lib/openLeadModal";

const MENU: { key: string; href: string; children?: { key: string; href: string }[] }[] = [
  {
    key: "product",
    href: "/product",
    children: [
      { key: "platformOverview", href: "/platform" },
      { key: "voiceAI", href: "/product/voice-ai" },
      { key: "whatsappAI", href: "/product/whatsapp-ai" },
      { key: "webConcierge", href: "/product/web-ai" },
    ],
  },
  {
    key: "professions",
    href: "/industries/doctors-and-clinics",
    children: [
      { key: "doctorsClinics", href: "/industries/doctors-and-clinics" },
      { key: "lawyersAdvocates", href: "/industries/professional-services" },
      { key: "distributionField", href: "/industries/distribution" },
      { key: "educationAdmissions", href: "/industries/education" },
    ],
  },
  { key: "enterprise", href: "/enterprise" },
  { key: "pricing", href: "/pricing" },
  { key: "blog", href: "/blog" },
  { key: "trustGovernance", href: "/trust" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();
  const t = useTranslations("Nav");

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  return (
    <>
      <header
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          zIndex: 200,
          padding: "0 0 14px 0",
          transition: "background 0.3s ease, border-color 0.3s ease",
          background: scrolled || menuOpen ? "var(--nav-glass)" : "var(--glass-bg)",
          backdropFilter: "blur(20px)",
          borderBottom: scrolled ? "1px solid var(--border)" : "1px solid transparent",
        }}
      >
        {/* Top Locked Announcement Bar */}
        <div className="nav-top-banner">
          <div className="nav-top-banner-inner">
            <div className="nav-top-banner-left">
              <span className="nav-top-pulse-dot" />
              <span className="nav-top-tag">{t("topBannerTag")}</span>
              <span className="nav-top-divider">·</span>
              <span className="nav-top-msg">
                {t("topBannerLead")} <strong>{t("topBannerTrial")}</strong> {t("topBannerFor")}
              </span>
            </div>
            <button
              type="button"
              onClick={openLeadModal}
              className="nav-top-link"
            >
              <span>{t("claimFreeTrial")}</span>
              <ArrowUpRight size={12} />
            </button>
          </div>
        </div>

        <div
          style={{
            maxWidth: "1360px",
            margin: "0 auto",
            padding: "0 40px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <Link href="/" style={{ textDecoration: "none", display: "flex", alignItems: "center", zIndex: 260 }}>
            <Image
              src="/logo.png"
              alt="Namuste"
              className="brand-logo"
              width={189}
              height={32}
              priority
              style={{ height: "32px", width: "auto", display: "block", objectFit: "contain" }}
            />
          </Link>

          <div style={{ display: "flex", alignItems: "center", gap: "14px", zIndex: 260 }}>
            <LanguageSwitcher />
            <ThemeToggle />
            <Link
              href="/contact"
              className="nav-cta"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "6px",
                padding: "9px 18px",
                borderRadius: "999px",
                background: "var(--text-ivory)",
                color: "var(--bg)",
                fontSize: "13px",
                fontWeight: 700,
                textDecoration: "none",
                transition: "all 0.2s ease",
              }}
            >
              {t("bookDemo")}
            </Link>
            <button
              onClick={() => setMenuOpen(true)}
              aria-label={t("openMenu")}
              style={{
                display: "flex",
                alignItems: "center",
                gap: "8px",
                background: "none",
                border: "none",
                cursor: "pointer",
                color: "var(--text-ivory)",
                fontSize: "13px",
                fontWeight: 700,
                letterSpacing: "0.04em",
                padding: "8px 4px",
              }}
            >
              {t("menu")}
              <span style={{ display: "flex", flexDirection: "column", gap: "3px" }}>
                <span style={{ width: "18px", height: "1.5px", background: "var(--text-ivory)" }} />
                <span style={{ width: "18px", height: "1.5px", background: "var(--text-ivory)" }} />
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* Full-screen editorial menu — replaces both the horizontal dropdown nav and the mobile drawer with one pattern at every breakpoint */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            style={{
              position: "fixed",
              inset: 0,
              zIndex: 250,
              background: "var(--bg)",
              overflowY: "auto",
            }}
          >
            <div style={{ maxWidth: "1360px", margin: "0 auto", padding: "0 40px", position: "relative", zIndex: 1 }}>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "18px 0" }}>
                <Link href="/" onClick={() => setMenuOpen(false)} style={{ textDecoration: "none", display: "flex", alignItems: "center" }}>
                  <Image
                    src="/logo.png"
                    alt="Namuste"
                    className="brand-logo"
                    width={189}
                    height={32}
                    style={{ height: "32px", width: "auto", objectFit: "contain" }}
                  />
                </Link>
                <button
                  onClick={() => setMenuOpen(false)}
                  aria-label={t("closeMenu")}
                  style={{
                    width: "42px",
                    height: "42px",
                    borderRadius: "50%",
                    border: "1px solid var(--border2)",
                    background: "var(--overlay-1)",
                    color: "var(--text-ivory)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    cursor: "pointer",
                  }}
                >
                  <X size={18} />
                </button>
              </div>

              <nav style={{ padding: "40px 0 60px", display: "flex", flexDirection: "column", gap: "6px" }}>
                {MENU.map((item, i) => {
                  const active = pathname === item.href || pathname?.startsWith(item.href + "/");
                  return (
                    <motion.div
                      key={item.key}
                      initial={{ opacity: 0, y: 14 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.35, delay: 0.05 + i * 0.04 }}
                      style={{ borderBottom: "1px solid var(--border)", padding: "22px 0" }}
                    >
                      <div style={{ display: "flex", alignItems: "baseline", gap: "20px", flexWrap: "wrap" }}>
                        <Link
                          href={item.href}
                          onClick={() => setMenuOpen(false)}
                          className="menu-item-link"
                          style={{
                            fontSize: "clamp(30px, 5.2vw, 58px)",
                            fontWeight: 700,
                            letterSpacing: "-0.02em",
                            color: active ? "var(--green)" : "var(--text-ivory)",
                            textDecoration: "none",
                            lineHeight: 1,
                          }}
                        >
                          {t(item.key)}
                        </Link>
                        {item.children && (
                          <div style={{ display: "flex", gap: "18px", flexWrap: "wrap" }}>
                            {item.children.map((c) => (
                              <Link
                                key={c.href}
                                href={c.href}
                                onClick={() => setMenuOpen(false)}
                                style={{ fontSize: "13.5px", color: "var(--text-muted)", textDecoration: "none", fontWeight: 500 }}
                              >
                                {t(c.key)}
                              </Link>
                            ))}
                          </div>
                        )}
                      </div>
                    </motion.div>
                  );
                })}
              </nav>

              <div style={{ marginBottom: "36px" }}>
                <div style={{ marginBottom: "12px", fontSize: "13px", fontWeight: 700, color: "var(--text-ivory)" }}>
                  {t("language")}
                </div>
                <LanguageSwitcher variant="inline" />
              </div>

              <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", gap: "20px", paddingBottom: "48px" }}>
                <div style={{ fontSize: "13px", color: "var(--text-muted)" }}>
                  <div style={{ marginBottom: "4px", fontWeight: 700, color: "var(--text-ivory)" }}>{t("talkToUs")}</div>
                  <div>connect@namuste.com</div>
                </div>
                <Link
                  href="/contact"
                  onClick={() => setMenuOpen(false)}
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "8px",
                    padding: "14px 28px",
                    borderRadius: "999px",
                    background: "var(--green-luminous)",
                    color: "#052015",
                    fontSize: "14px",
                    fontWeight: 700,
                    textDecoration: "none",
                  }}
                >
                  {t("bookDemo")} <ArrowUpRight size={15} />
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <style>{`
        .menu-item-link { transition: color 0.2s ease; }
        .menu-item-link:hover { color: var(--green) !important; }

        .nav-top-banner {
          background: var(--surface2);
          border-bottom: 1px solid var(--border-green);
          padding: 6px 20px;
          margin-bottom: 10px;
          transition: background 0.3s ease, border-color 0.3s ease;
        }
        .nav-top-banner-inner {
          max-width: 1360px;
          margin: 0 auto;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 12px;
        }
        .nav-top-banner-left {
          display: flex;
          align-items: center;
          gap: 8px;
          font-size: 12px;
        }
        .nav-top-pulse-dot {
          width: 7px;
          height: 7px;
          border-radius: 50%;
          background: var(--green);
          box-shadow: 0 0 8px var(--green);
          animation: navDotGlow 1.8s ease-in-out infinite;
          flex-shrink: 0;
        }
        @keyframes navDotGlow {
          0%, 100% { opacity: 0.5; transform: scale(0.9); }
          50% { opacity: 1; transform: scale(1.15); box-shadow: 0 0 12px var(--green); }
        }
        .nav-top-tag {
          font-family: 'SF Mono', 'Menlo', monospace;
          font-size: 10px;
          font-weight: 700;
          letter-spacing: 0.08em;
          color: var(--green);
          background: var(--green-glow);
          padding: 2px 7px;
          border-radius: 4px;
          border: 1px solid var(--border-green);
          white-space: nowrap;
        }
        .nav-top-divider {
          color: var(--text-dim);
        }
        .nav-top-msg {
          color: var(--text-body);
        }
        .nav-top-msg strong {
          color: var(--text-ivory);
          font-weight: 700;
        }
        .nav-top-link {
          position: relative;
          display: inline-flex;
          align-items: center;
          gap: 5px;
          font-size: 11.5px;
          font-weight: 800;
          color: #05180D !important;
          text-decoration: none;
          padding: 4px 12px;
          border-radius: 999px;
          background: linear-gradient(135deg, #00E575 0%, #00B853 45%, #9BEA16 100%);
          border: none;
          cursor: pointer;
          font-family: inherit;
          box-shadow: 0 0 16px rgba(0, 229, 117, 0.45), 0 2px 8px rgba(0, 0, 0, 0.2);
          transition: all 0.25s cubic-bezier(0.16, 1, 0.3, 1);
          white-space: nowrap;
          flex-shrink: 0;
          overflow: hidden;
        }
        .nav-top-link::before {
          content: "";
          position: absolute;
          top: 0;
          left: -120%;
          width: 50%;
          height: 100%;
          background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.5), transparent);
          transform: skewX(-20deg);
          animation: navTopShine 3s infinite ease-in-out;
        }
        .nav-top-link:hover {
          transform: translateY(-1.5px) scale(1.03);
          box-shadow: 0 0 24px rgba(0, 229, 117, 0.65), 0 4px 12px rgba(0, 0, 0, 0.3);
        }
        @keyframes navTopShine {
          0% { left: -120%; }
          35%, 100% { left: 160%; }
        }

        @media (max-width: 768px) {
          .nav-top-banner {
            padding: 6px 12px;
          }
          .nav-top-tag, .nav-top-divider {
            display: none;
          }
          .nav-top-msg {
            font-size: 11px;
          }
        }
        @media (max-width: 720px) {
          .nav-cta { display: none !important; }
        }
      `}</style>
    </>
  );
}
