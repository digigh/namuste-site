import type { Metadata } from "next";
import Image from "next/image";
import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { Check } from "lucide-react";

export const metadata: Metadata = {
  title: "Thank You | Namuste ClinicOS",
  robots: { index: false, follow: false },
};

export default async function ClinicOSThankYouPage() {
  const t = await getTranslations("ClinicOSThankYouPage");

  return (
    <div className="cos-ty-wrap">
      <header className="cos-ty-header">
        <Image
          src="/logo.png"
          alt="Namuste"
          className="brand-logo"
          width={130}
          height={22}
          style={{ height: "22px", width: "auto" }}
        />
      </header>

      <main className="cos-ty-main">
        <div className="cos-ty-card">
          <div className="cos-ty-check">
            <Check size={28} />
          </div>
          <h1 className="cos-ty-title">{t("heading")}</h1>
          <p className="cos-ty-subtext">{t("subtext")}</p>
          <p className="cos-ty-desc">{t("description")}</p>
          <a href="https://dos.namuste.com/" className="cos-ty-cta">
            {t("continueCta")}
          </a>
          <p className="cos-ty-help">{t("needHelp", { email: "connect@namuste.com" })}</p>
        </div>
      </main>

      <footer className="cos-ty-footer">
        <Image
          src="/logo.png"
          alt="Namuste"
          className="brand-logo"
          width={110}
          height={20}
          style={{ height: "20px", width: "auto" }}
        />
        <div>
          <Link href="/privacy-policy">{t("footerPrivacy")}</Link>
          <Link href="/contact">{t("footerContact")}</Link>
        </div>
      </footer>

      <style>{`
        .cos-ty-wrap { min-height: 100vh; display: flex; flex-direction: column; background: var(--bg); }
        .cos-ty-header { padding: 20px 24px; border-bottom: 1px solid var(--border); }
        .cos-ty-brand { font-weight: 800; font-size: 18px; color: var(--text-ivory); }
        .cos-ty-main { flex: 1; display: flex; align-items: center; justify-content: center; padding: 60px 24px; background: var(--surface2); }
        .cos-ty-card {
          max-width: 460px;
          width: 100%;
          text-align: center;
          background: var(--bg);
          border: 1px solid var(--border2);
          border-radius: 20px;
          padding: 40px 32px;
          box-shadow: 0 16px 48px rgba(0,0,0,0.18);
        }
        .cos-ty-check {
          width: 56px;
          height: 56px;
          border-radius: 50%;
          background: var(--green-glow);
          color: var(--green);
          display: flex;
          align-items: center;
          justify-content: center;
          margin: 0 auto 20px;
        }
        .cos-ty-title { font-size: 22px; font-weight: 800; color: var(--text-ivory); margin: 0 0 10px; line-height: 1.3; }
        .cos-ty-subtext { font-size: 14px; color: var(--text-muted); margin: 0 0 16px; }
        .cos-ty-desc { font-size: 13.5px; color: var(--text-muted); line-height: 1.6; margin: 0 0 24px; }
        .cos-ty-cta {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          background: linear-gradient(135deg, #00e575 0%, #00b853 45%, #9beb16 100%);
          color: #05180d;
          box-shadow: 0 0 20px rgba(0, 229, 117, 0.4), 0 4px 14px rgba(0, 0, 0, 0.2);
          font-weight: 800;
          font-size: 14px;
          border-radius: 10px;
          padding: 13px 26px;
          text-decoration: none;
          width: 100%;
        }
        .cos-ty-help { font-size: 12.5px; color: var(--text-dim); margin: 16px 0 0; }
        .cos-ty-footer {
          padding: 20px 24px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          font-size: 13px;
          color: var(--text-muted);
        }
        .cos-ty-footer div { display: flex; gap: 18px; }
        .cos-ty-footer a { color: var(--text-muted); text-decoration: none; }
        .cos-ty-footer a:hover { color: var(--text-ivory); }
      `}</style>
    </div>
  );
}
