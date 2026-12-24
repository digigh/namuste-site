import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { ArrowLeft, Construction } from "lucide-react";

export default async function ComingSoonPage({ label }: { label: string }) {
  const t = await getTranslations("ComingSoonPage");
  return (
    <>
      <Navbar />
      <main className="cs-main">
        <div className="cs-card">
          <span className="cs-icon">
            <Construction size={22} />
          </span>
          <span className="cs-tag">{t("comingSoon")}</span>
          <h1 className="cs-title">{label}</h1>
          <p className="cs-desc">{t("description")}</p>
          <div className="cs-actions">
            <Link href="/industries/agriculture" className="cs-btn-primary">
              {t("seeAgribusiness")}
            </Link>
            <Link href="/" className="cs-btn-secondary">
              <ArrowLeft size={14} /> {t("backHome")}
            </Link>
          </div>
        </div>
      </main>
      <Footer />

      <style>{`
        .cs-main {
          min-height: 72vh;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 150px 24px 100px;
          background: var(--bg2);
          filter: grayscale(0.4);
        }
        .cs-card {
          max-width: 460px;
          width: 100%;
          text-align: center;
          padding: 48px 36px;
          border-radius: 24px;
          background: var(--surface);
          border: 1px dashed var(--border2);
        }
        .cs-icon {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          width: 52px;
          height: 52px;
          border-radius: 16px;
          background: var(--overlay-2);
          color: var(--text-dim);
          margin-bottom: 20px;
        }
        .cs-tag {
          display: inline-block;
          font-family: 'SF Mono', 'Menlo', monospace;
          font-size: 10.5px;
          font-weight: 700;
          letter-spacing: 0.1em;
          color: var(--text-dim);
          background: var(--overlay-2);
          border: 1px solid var(--border2);
          padding: 5px 12px;
          border-radius: 999px;
          margin-bottom: 16px;
        }
        .cs-title { font-size: clamp(22px, 2.8vw, 30px); font-weight: 800; color: var(--text-body); margin: 0 0 12px; }
        .cs-desc { color: var(--text-dim); font-size: 14px; line-height: 1.65; margin: 0 0 28px; }
        .cs-actions { display: flex; flex-direction: column; gap: 12px; align-items: center; }
        .cs-btn-primary {
          display: inline-flex; align-items: center; justify-content: center; gap: 8px;
          padding: 13px 24px; border-radius: 999px;
          background: var(--text-dim); color: var(--bg);
          font-size: 13.5px; font-weight: 700; text-decoration: none;
          opacity: 0.85;
        }
        .cs-btn-secondary {
          display: inline-flex; align-items: center; gap: 6px;
          color: var(--text-muted); font-size: 13px; text-decoration: none;
        }
      `}</style>
    </>
  );
}
