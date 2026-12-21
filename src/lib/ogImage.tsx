export const ogImageSize = { width: 1200, height: 630 };

export function OgImageContent() {
  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        background: "#0A0A0A",
        padding: "72px 80px",
        color: "#F5F5F0",
        fontFamily: "sans-serif",
      }}
    >
      <div style={{ display: "flex", fontSize: 32, fontWeight: 700, letterSpacing: 4 }}>NAMUSTE</div>
      <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
        <div style={{ display: "flex", fontSize: 64, fontWeight: 700, lineHeight: 1.15, maxWidth: 980 }}>
          Your business never misses a call.
        </div>
        <div style={{ display: "flex", fontSize: 28, color: "#9A9A94", maxWidth: 820 }}>
          AI voice, WhatsApp and web assistants that answer, book, and confirm — around the clock.
        </div>
      </div>
      <div style={{ display: "flex", fontSize: 24, color: "#76C043", fontWeight: 600 }}>namuste.com</div>
    </div>
  );
}
