"use client";

import Link from "next/link";
import { useState } from "react";
import { Diamond, OrnateDivider, Wordmark } from "./ornaments";
import { useIsMobile } from "./use-is-mobile";

type LinkItem = { label: string; href: string };

const SERVICES: LinkItem[] = [
  { label: "The Bride", href: "/services" },
  { label: "Engagement", href: "/services" },
  { label: "Reception", href: "/services" },
  { label: "Haldi & Mehendi", href: "/services" },
  { label: "Sangeet", href: "/services" },
  { label: "Destination", href: "/services" },
];

const ATELIER: LinkItem[] = [
  { label: "Portfolio", href: "/portfolio" },
  { label: "Our Process", href: "/process" },
  { label: "Mood Board", href: "/moodboard" },
  { label: "About Aastha", href: "/about" },
  { label: "The Team", href: "/about" },
  { label: "Press", href: "/about" },
  { label: "Contact", href: "/contact" },
];

const SOCIALS = [
  { label: "Instagram", short: "IG" },
  { label: "YouTube", short: "YT" },
  { label: "Facebook", short: "FB" },
  { label: "Pinterest", short: "PN" },
];

function SocialDot({ label, short }: { label: string; short: string }) {
  const [hover, setHover] = useState(false);
  return (
    <div
      title={label}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      style={{
        width: 40,
        height: 40,
        border: hover ? "1px solid var(--gold)" : "1px solid rgba(217,186,127,0.3)",
        borderRadius: "50%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        color: hover ? "var(--ink)" : "var(--gold-soft)",
        background: hover ? "var(--gold)" : "transparent",
        cursor: "pointer",
        fontFamily: "var(--mono)",
        fontSize: 10,
        letterSpacing: "0.05em",
        transform: hover ? "translateY(-3px)" : "translateY(0)",
        transition: "all 0.4s cubic-bezier(.2,.7,.3,1)",
      }}
    >
      {short}
    </div>
  );
}

function FooterLink({ label, href }: LinkItem) {
  const [hover, setHover] = useState(false);
  return (
    <Link
      href={href}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      style={{
        fontFamily: "var(--serif)",
        fontSize: 17,
        color: hover ? "var(--gold-soft)" : "rgba(251,246,238,0.78)",
        cursor: "pointer",
        transition: "all 0.35s",
        display: "inline-flex",
        alignItems: "center",
        gap: 8,
        width: "fit-content",
        textDecoration: "none",
        paddingLeft: hover ? 6 : 0,
      }}
    >
      {label}
    </Link>
  );
}

export function Footer() {
  const isMobile = useIsMobile();
  return (
    <footer
      style={{
        background: "linear-gradient(180deg, var(--ink-2) 0%, var(--ink) 100%)",
        color: "var(--ivory)",
        padding: isMobile ? "72px 24px 32px" : "120px 64px 48px",
        position: "relative",
        overflow: "hidden",
      }}
    >
      <div
        style={{
          position: "absolute",
          top: -200,
          right: -200,
          width: 500,
          height: 500,
          background: "radial-gradient(circle, rgba(217,186,127,0.08), transparent 60%)",
          pointerEvents: "none",
        }}
        className="floating-blob"
      />
      <div
        style={{
          position: "absolute",
          bottom: -150,
          left: -150,
          width: 400,
          height: 400,
          background: "radial-gradient(circle, rgba(107,31,46,0.12), transparent 60%)",
          pointerEvents: "none",
        }}
        className="floating-blob"
      />

      <svg
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%", opacity: 0.04, pointerEvents: "none" }}
      >
        <defs>
          <pattern id="footer-fili" x="0" y="0" width="120" height="120" patternUnits="userSpaceOnUse">
            <path
              d="M 60 20 Q 90 30 85 60 Q 80 90 60 85 Q 40 80 45 60 Q 50 45 60 50"
              fill="none"
              stroke="var(--gold-soft)"
              strokeWidth="0.6"
            />
            <circle cx="60" cy="60" r="2" fill="var(--gold-soft)" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#footer-fili)" />
      </svg>

      <div style={{ position: "relative", maxWidth: 1400, margin: "0 auto" }}>
        <div style={{ textAlign: "center", marginBottom: isMobile ? 64 : 96 }}>
          <OrnateDivider color="var(--gold-soft)" />
          <div
            style={{
              fontFamily: "var(--serif)",
              fontSize: isMobile ? 40 : 72,
              fontStyle: "italic",
              lineHeight: 1.1,
              color: "var(--ivory)",
              margin: "32px auto 0",
              maxWidth: 900,
              letterSpacing: "-0.01em",
            }}
          >
            The brush is always <span style={{ color: "var(--gold-soft)" }}>listening.</span>
          </div>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: isMobile ? "1fr" : "1.4fr 1fr 1fr 1.1fr",
            gap: isMobile ? 48 : 72,
            paddingTop: 64,
            paddingBottom: 56,
            borderTop: "1px solid rgba(217,186,127,0.15)",
            borderBottom: "1px solid rgba(217,186,127,0.15)",
          }}
        >
          <div>
            <Wordmark color="var(--gold-soft)" size="lg" />
            <p
              style={{
                fontFamily: "var(--serif)",
                fontSize: 18,
                fontStyle: "italic",
                color: "rgba(251,246,238,0.7)",
                marginTop: 28,
                maxWidth: 340,
                lineHeight: 1.55,
              }}
            >
              An atelier devoted to the singular woman on her singular day.
            </p>
            <div style={{ marginTop: 32, display: "flex", gap: 10 }}>
              {SOCIALS.map((s) => (
                <SocialDot key={s.short} label={s.label} short={s.short} />
              ))}
            </div>
          </div>

          <div>
            <div
              style={{
                fontFamily: "var(--serif)",
                fontSize: 13,
                fontStyle: "italic",
                color: "var(--gold-soft)",
                marginBottom: 24,
                letterSpacing: "0.1em",
              }}
            >
              Services
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
              {SERVICES.map((s) => (
                <FooterLink key={s.label} label={s.label} href={s.href} />
              ))}
            </div>
          </div>

          <div>
            <div
              style={{
                fontFamily: "var(--serif)",
                fontSize: 13,
                fontStyle: "italic",
                color: "var(--gold-soft)",
                marginBottom: 24,
                letterSpacing: "0.1em",
              }}
            >
              The Atelier
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
              {ATELIER.map((a) => (
                <FooterLink key={a.label} label={a.label} href={a.href} />
              ))}
            </div>
          </div>

          <div>
            <div
              style={{
                fontFamily: "var(--serif)",
                fontSize: 13,
                fontStyle: "italic",
                color: "var(--gold-soft)",
                marginBottom: 24,
                letterSpacing: "0.1em",
              }}
            >
              Visit the Atelier
            </div>
            <div style={{ fontFamily: "var(--serif)", fontSize: 18, color: "rgba(251,246,238,0.85)", lineHeight: 1.65 }}>
              Hazratganj Studio
              <br />
              <span style={{ color: "rgba(251,246,238,0.6)" }}>Lucknow · 226001</span>
            </div>
            <div style={{ marginTop: 24, paddingTop: 20, borderTop: "1px dashed rgba(217,186,127,0.2)" }}>
              <div
                style={{
                  fontFamily: "var(--mono)",
                  fontSize: 10,
                  color: "rgba(251,246,238,0.5)",
                  letterSpacing: "0.15em",
                  marginBottom: 6,
                }}
              >
                BY APPOINTMENT
              </div>
              <div style={{ fontFamily: "var(--serif)", fontSize: 20, color: "var(--gold-soft)" }}>+91 9451 819 583</div>
              <div
                style={{
                  fontFamily: "var(--serif)",
                  fontSize: 16,
                  fontStyle: "italic",
                  color: "rgba(251,246,238,0.7)",
                  marginTop: 4,
                }}
              >
                hello@awmluxury.in
              </div>
            </div>
            <div style={{ marginTop: 24, display: "flex", gap: 8, flexWrap: "wrap" }}>
              {["LKO", "DEL", "JAI", "HYD"].map((c) => (
                <div
                  key={c}
                  style={{
                    fontFamily: "var(--mono)",
                    fontSize: 10,
                    color: "var(--gold-soft)",
                    border: "1px solid rgba(217,186,127,0.25)",
                    borderRadius: 999,
                    padding: "4px 12px",
                    letterSpacing: "0.15em",
                  }}
                >
                  {c}
                </div>
              ))}
            </div>
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            paddingTop: 36,
            flexDirection: isMobile ? "column" : "row",
            gap: 20,
            textAlign: "center",
          }}
        >
          <div
            style={{
              fontFamily: "var(--mono)",
              fontSize: 10,
              color: "rgba(251,246,238,0.4)",
              letterSpacing: "0.2em",
            }}
          >
            © MMXXVI · AWM MAKEOVERS · LUCKNOW
          </div>
          <div style={{ display: "flex", gap: 12, alignItems: "center", color: "var(--gold-soft)" }}>
            <div style={{ width: 20, height: 1, background: "rgba(217,186,127,0.4)" }} />
            <Diamond size={6} color="var(--gold-soft)" />
            <div
              style={{
                fontFamily: "var(--serif)",
                fontSize: 14,
                fontStyle: "italic",
                color: "rgba(251,246,238,0.55)",
              }}
            >
              Crafted for brides, by hand.
            </div>
            <Diamond size={6} color="var(--gold-soft)" />
            <div style={{ width: 20, height: 1, background: "rgba(217,186,127,0.4)" }} />
          </div>
          <div
            style={{
              fontFamily: "var(--mono)",
              fontSize: 10,
              color: "rgba(251,246,238,0.4)",
              letterSpacing: "0.2em",
            }}
          >
            A STUDIO OF AASTHA AGARWAL
          </div>
        </div>
      </div>
    </footer>
  );
}
