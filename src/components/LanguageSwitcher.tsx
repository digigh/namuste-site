"use client";

import { useState, useRef, useEffect } from "react";
import { useLocale } from "next-intl";
import { useSearchParams } from "next/navigation";
import { usePathname, useRouter } from "@/i18n/navigation";
import { locales, localeNames, type Locale } from "@/i18n/routing";
import { Globe, Check } from "lucide-react";

export default function LanguageSwitcher({ variant = "button" }: { variant?: "button" | "inline" }) {
  const [open, setOpen] = useState(false);
  const locale = useLocale() as Locale;
  const pathname = usePathname();
  const router = useRouter();
  const searchParams = useSearchParams();
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (rootRef.current && !rootRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }
    if (open) document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [open]);

  function switchTo(next: Locale) {
    setOpen(false);
    if (next === locale) return;
    const qs = searchParams.toString();
    router.replace(qs ? `${pathname}?${qs}` : pathname, { locale: next });
  }

  if (variant === "inline") {
    return (
      <div className="lang-inline">
        {locales.map((l) => (
          <button
            key={l}
            type="button"
            onClick={() => switchTo(l)}
            className={`lang-inline-item${l === locale ? " is-active" : ""}`}
          >
            {localeNames[l]}
          </button>
        ))}
        <style>{`
          .lang-inline {
            display: flex;
            flex-wrap: wrap;
            gap: 8px;
          }
          .lang-inline-item {
            font-family: inherit;
            font-size: 13px;
            font-weight: 600;
            padding: 7px 14px;
            border-radius: 999px;
            border: 1px solid var(--border2);
            background: var(--overlay-1);
            color: var(--text-body);
            cursor: pointer;
            transition: all 0.2s ease;
          }
          .lang-inline-item:hover {
            border-color: var(--border-green);
            color: var(--text-ivory);
          }
          .lang-inline-item.is-active {
            background: var(--green);
            border-color: var(--green);
            color: #05180D;
          }
        `}</style>
      </div>
    );
  }

  return (
    <div ref={rootRef} style={{ position: "relative" }}>
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-label="Change language"
        aria-expanded={open}
        className="lang-trigger"
      >
        <Globe size={15} />
        <span className="lang-trigger-label">{localeNames[locale]}</span>
      </button>

      {open && (
        <div className="lang-dropdown" role="listbox">
          {locales.map((l) => (
            <button
              key={l}
              type="button"
              role="option"
              aria-selected={l === locale}
              onClick={() => switchTo(l)}
              className={`lang-dropdown-item${l === locale ? " is-active" : ""}`}
            >
              <span>{localeNames[l]}</span>
              {l === locale && <Check size={14} />}
            </button>
          ))}
        </div>
      )}

      <style>{`
        .lang-trigger {
          display: flex;
          align-items: center;
          gap: 6px;
          font-family: inherit;
          font-size: 13px;
          font-weight: 600;
          color: var(--text-ivory);
          background: var(--overlay-1);
          border: 1px solid var(--border2);
          border-radius: 999px;
          padding: 7px 12px;
          cursor: pointer;
          transition: border-color 0.2s ease;
          white-space: nowrap;
        }
        .lang-trigger:hover {
          border-color: var(--border-green);
        }
        .lang-dropdown {
          position: absolute;
          top: calc(100% + 8px);
          right: 0;
          z-index: 280;
          background: var(--surface2);
          border: 1px solid var(--border2);
          border-radius: 14px;
          padding: 6px;
          display: flex;
          flex-direction: column;
          gap: 2px;
          min-width: 160px;
          max-height: 320px;
          overflow-y: auto;
          box-shadow: 0 12px 32px rgba(0, 0, 0, 0.35);
        }
        .lang-dropdown-item {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 10px;
          font-family: inherit;
          font-size: 13.5px;
          font-weight: 600;
          color: var(--text-body);
          background: none;
          border: none;
          border-radius: 8px;
          padding: 9px 10px;
          cursor: pointer;
          text-align: left;
          transition: background 0.15s ease, color 0.15s ease;
        }
        .lang-dropdown-item:hover {
          background: var(--overlay-1);
          color: var(--text-ivory);
        }
        .lang-dropdown-item.is-active {
          color: var(--green);
        }
        @media (max-width: 720px) {
          .lang-trigger-label {
            display: none;
          }
          .lang-trigger {
            padding: 7px 9px;
          }
        }
      `}</style>
    </div>
  );
}
