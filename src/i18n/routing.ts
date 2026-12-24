import { defineRouting } from "next-intl/routing";

// English stays unprefixed at "/" (it's the existing, already-indexed site).
// Every other language gets its own prefixed path, e.g. "/hi/pricing".
export const locales = ["en", "hi", "bn", "ta", "te", "mr", "kn", "gu", "ml", "or", "pa"] as const;

export type Locale = (typeof locales)[number];

export const localeNames: Record<Locale, string> = {
  en: "English",
  hi: "हिन्दी",
  bn: "বাংলা",
  ta: "தமிழ்",
  te: "తెలుగు",
  mr: "मराठी",
  kn: "ಕನ್ನಡ",
  gu: "ગુજરાતી",
  ml: "മലയാളം",
  or: "ଓଡ଼ିଆ",
  pa: "ਪੰਜਾਬੀ",
};

export const routing = defineRouting({
  locales,
  defaultLocale: "en",
  localePrefix: "as-needed",
});
