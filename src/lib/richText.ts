import React from "react";

// Shared tag renderers for next-intl's t.rich(), so every translated string can
// mark up its own inline accent/emphasis word(s) wherever makes sense in that
// language, instead of the component splitting a fixed "lead + accent suffix".
export const accentRich = {
  accent: (chunks: React.ReactNode) => React.createElement("span", { style: { color: "var(--green)" } }, chunks),
};

export const strongRich = {
  strong: (chunks: React.ReactNode) =>
    React.createElement("strong", { style: { color: "var(--text-ivory)" } }, chunks),
};

export const accentStrongRich = { ...accentRich, ...strongRich };
