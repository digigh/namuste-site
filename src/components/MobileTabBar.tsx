"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, Building2, Tag, Newspaper, Zap } from "lucide-react";
import { openLeadModal } from "@/lib/openLeadModal";

const TABS = [
  { label: "Home", href: "/", icon: Home, match: (p: string) => p === "/" },
  { label: "Industries", href: "/industries/doctors-and-clinics", icon: Building2, match: (p: string) => p.startsWith("/industries") },
  { label: "Pricing", href: "/pricing", icon: Tag, match: (p: string) => p.startsWith("/pricing") },
  { label: "Blog", href: "/blog", icon: Newspaper, match: (p: string) => p.startsWith("/blog") },
];

const HIDDEN_PREFIXES = ["/agent-live", "/experience"];

export default function MobileTabBar() {
  const pathname = usePathname();

  if (HIDDEN_PREFIXES.some((prefix) => pathname.startsWith(prefix))) {
    return null;
  }

  return (
    <>
      <div className="mtab-spacer" aria-hidden />
      <nav className="mtab-bar" aria-label="Primary">
        {TABS.map((tab) => {
          const active = tab.match(pathname);
          return (
            <Link key={tab.href} href={tab.href} className={`mtab-item${active ? " is-active" : ""}`}>
              <tab.icon size={20} strokeWidth={active ? 2.4 : 1.8} />
              <span>{tab.label}</span>
            </Link>
          );
        })}
        <button type="button" className="mtab-item mtab-cta" onClick={openLeadModal}>
          <span className="mtab-cta-dot">
            <Zap size={12} fill="currentColor" />
          </span>
          <span>Trial</span>
        </button>

        <style>{`
        .mtab-bar, .mtab-spacer {
          display: none;
        }
        @media (max-width: 720px) {
          .mtab-spacer {
            display: block;
            height: calc(58px + env(safe-area-inset-bottom, 0px));
          }
          .mtab-bar {
            display: flex;
            align-items: stretch;
            position: fixed;
            bottom: 0;
            left: 0;
            right: 0;
            z-index: 300;
            background: var(--glass-bg, var(--bg));
            backdrop-filter: blur(20px);
            border-top: 1px solid var(--border);
            padding-bottom: env(safe-area-inset-bottom, 0);
          }
          .mtab-item {
            flex: 1;
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: center;
            gap: 3px;
            padding: 8px 4px 7px;
            color: var(--text-dim);
            text-decoration: none;
            font-size: 10px;
            font-weight: 600;
            letter-spacing: 0.01em;
            background: none;
            border: none;
            font-family: inherit;
            cursor: pointer;
          }
          .mtab-item.is-active {
            color: var(--green);
          }
          .mtab-cta {
            color: var(--green);
            font-weight: 700;
          }
          .mtab-cta-dot {
            width: 20px;
            height: 20px;
            border-radius: 50%;
            background: var(--green);
            color: var(--bg);
            display: flex;
            align-items: center;
            justify-content: center;
          }
        }
        `}</style>
      </nav>
    </>
  );
}
