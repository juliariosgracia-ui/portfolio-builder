"use client";

import { KiteMark, AerolabWordmark } from "./Logo";

const MARQUEE_ITEMS = [
  "UI / UX Design", "Branding & Identity", "Motion Design",
  "Software & Dev", "Illustration", "Product Strategy",
];

export default function LandingScreen({ onStart }: { onStart: () => void }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", minHeight: "100vh" }}>
      {/* Nav */}
      <nav style={{
        display: "flex", alignItems: "center", justifyContent: "space-between",
        padding: "28px 48px", borderBottom: "1px solid var(--border)",
        position: "sticky", top: 0, background: "var(--bg)", zIndex: 100,
        animation: "fadeDown 0.6s ease both",
      }}>
        <div style={{ display: "flex", alignItems: "baseline", gap: 10 }}>
          <KiteMark size={18} />
          <span style={{ fontFamily: "var(--font-display)", fontSize: 22, fontWeight: 500, letterSpacing: "-0.5px" }}>Folio</span>
          <span style={{ fontSize: 11, color: "var(--text3)", fontWeight: 500, letterSpacing: "0.08em", textTransform: "uppercase" }}>by Aerolab</span>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 32 }}>
          <button onClick={onStart} style={navLinkStyle}>Start building</button>
          <button onClick={onStart} style={btnPrimaryStyle}>Get started — it&apos;s free</button>
        </div>
      </nav>

      {/* Hero */}
      <section style={{
        flex: 1, display: "flex", flexDirection: "column", justifyContent: "center",
        padding: "80px 48px 60px", maxWidth: 1100, margin: "0 auto", width: "100%",
        animation: "fadeUp 0.8s ease 0.1s both",
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 36 }}>
          <div style={{ width: 32, height: 1, background: "var(--accent)" }} />
          <span style={{ fontSize: 11, fontWeight: 600, letterSpacing: "0.12em", textTransform: "uppercase", color: "var(--accent)" }}>
            Portfolio builder
          </span>
        </div>
        <h1 style={{
          fontFamily: "var(--font-display)", fontSize: "clamp(52px, 7vw, 96px)",
          fontWeight: 400, lineHeight: 1.02, letterSpacing: "-2px",
          color: "var(--text)", maxWidth: 820, marginBottom: 32,
        }}>
          Your work deserves<br />
          <em style={{ fontStyle: "italic", color: "var(--text2)" }}>a better stage.</em>
        </h1>
        <p style={{ fontSize: 18, color: "var(--text2)", maxWidth: 480, lineHeight: 1.65, marginBottom: 52 }}>
          Add your case studies. Our AI structures, writes, and publishes your portfolio — with the design sensibility of a world-class agency behind every layout decision.
        </p>
        <div style={{ display: "flex", alignItems: "center", gap: 16, flexWrap: "wrap" }}>
          <button onClick={onStart} style={{ ...btnPrimaryStyle, padding: "14px 32px", fontSize: 15 }}>
            Build my portfolio
          </button>
          <span style={{ fontSize: 12, color: "var(--text3)" }}>
            No account needed to start &nbsp;·&nbsp; Takes about 10 minutes
          </span>
        </div>
      </section>

      {/* Marquee */}
      <div style={{
        borderTop: "1px solid var(--border)", borderBottom: "1px solid var(--border)",
        overflow: "hidden", padding: "14px 0", animation: "fadeUp 0.8s ease 0.3s both",
      }}>
        <div style={{ display: "flex", animation: "marquee 24s linear infinite", whiteSpace: "nowrap" }}>
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, i) => (
            <span key={i} style={{ display: "inline-flex", alignItems: "center", gap: 20, padding: "0 32px", fontSize: 12, fontWeight: 500, letterSpacing: "0.08em", textTransform: "uppercase", color: "var(--text3)" }}>
              <span style={{ width: 4, height: 4, borderRadius: "50%", background: "var(--accent)", flexShrink: 0, display: "inline-block" }} />
              {item}
            </span>
          ))}
        </div>
      </div>

      {/* How it works */}
      <section style={{ padding: "100px 48px", maxWidth: 1100, margin: "0 auto", width: "100%", animation: "fadeUp 0.8s ease 0.4s both" }}>
        <p style={{ fontSize: 11, fontWeight: 600, letterSpacing: "0.12em", textTransform: "uppercase", color: "var(--text3)", marginBottom: 56 }}>
          How it works
        </p>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 1, background: "var(--border)", border: "1px solid var(--border)", borderRadius: 8, overflow: "hidden" }}>
          {[
            { num: "01", title: "Add your work", desc: "Upload images and PDFs, paste a Behance or Dribbble link, or connect your LinkedIn. Any format works.", icon: "↑" },
            { num: "02", title: "The AI asks the right questions", desc: "Our agent draws out the problem, your process, and the outcome — the parts that make work actually memorable.", icon: "◎" },
            { num: "03", title: "Publish & share", desc: "Get a clean, hosted portfolio at your own link. Structured, written, and laid out to show your thinking, not just your output.", icon: "→" },
          ].map((step) => (
            <div key={step.num} style={{ background: "var(--surface)", padding: "40px 36px", position: "relative" }}>
              <span style={{ fontFamily: "var(--font-mono)", fontSize: 11, color: "var(--text3)", marginBottom: 24, display: "block" }}>{step.num}</span>
              <h3 style={{ fontFamily: "var(--font-display)", fontSize: 24, fontWeight: 400, color: "var(--text)", marginBottom: 14, lineHeight: 1.2 }}>{step.title}</h3>
              <p style={{ fontSize: 14, color: "var(--text2)", lineHeight: 1.7 }}>{step.desc}</p>
              <div style={{ position: "absolute", bottom: 36, right: 36, width: 32, height: 32, border: "1px solid var(--border2)", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", color: "var(--accent)", fontSize: 14 }}>
                {step.icon}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer style={{ padding: "32px 48px", borderTop: "1px solid var(--border)", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <span style={{ fontSize: 12, color: "var(--text3)" }}>Built by</span>
          <AerolabWordmark height={13} />
          <span style={{ fontSize: 12, color: "var(--text3)" }}>&nbsp;·&nbsp; Digital product agency in Buenos Aires & New York</span>
        </div>
        <span style={{ fontSize: 12, color: "var(--text3)" }}>Free to use &nbsp;·&nbsp; No sign-up required</span>
      </footer>
    </div>
  );
}

const navLinkStyle: React.CSSProperties = {
  fontSize: 13, color: "var(--text2)", background: "none",
  border: "none", cursor: "pointer", letterSpacing: "0.02em", fontFamily: "var(--font-ui)",
};

const btnPrimaryStyle: React.CSSProperties = {
  background: "var(--accent)", color: "#fff", border: "none",
  padding: "10px 22px", borderRadius: 4, fontFamily: "var(--font-ui)",
  fontSize: 13, fontWeight: 600, letterSpacing: "0.03em", cursor: "pointer",
};
