"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { Diamond, Wordmark } from "./ornaments";
import { useIsMobile } from "./use-is-mobile";

const NAV_ITEMS = [
  { id: "/", label: "Home" },
  { id: "/services", label: "Services" },
  { id: "/portfolio", label: "Portfolio" },
  { id: "/process", label: "Process" },
  { id: "/moodboard", label: "Mood Board" },
  { id: "/about", label: "About" },
  { id: "/contact", label: "Contact" },
];

export function Nav() {
  const pathname = usePathname();
  const router = useRouter();
  const isMobile = useIsMobile();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  if (isMobile) {
    return (
      <>
        <nav
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            right: 0,
            zIndex: 50,
            background: scrolled ? "rgba(251,246,238,0.92)" : "transparent",
            backdropFilter: scrolled ? "blur(14px) saturate(1.1)" : "none",
            WebkitBackdropFilter: scrolled ? "blur(14px) saturate(1.1)" : "none",
            borderBottom: scrolled ? "1px solid var(--line)" : "1px solid transparent",
            transition: "all 0.45s cubic-bezier(.2,.7,.3,1)",
            padding: "14px 20px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <Link href="/" style={{ cursor: "pointer", textDecoration: "none", color: "inherit" }}>
            <Wordmark size="sm" />
          </Link>
          <button
            onClick={() => setMenuOpen((s) => !s)}
            style={{
              background: menuOpen ? "var(--ink)" : "transparent",
              color: menuOpen ? "var(--ivory)" : "var(--ink)",
              border: "1px solid var(--ink)",
              borderRadius: 999,
              padding: "9px 18px",
              fontFamily: "var(--sans)",
              fontSize: 11,
              letterSpacing: "0.18em",
              textTransform: "uppercase",
              fontWeight: 500,
              cursor: "pointer",
              display: "inline-flex",
              alignItems: "center",
              gap: 8,
              transition: "all 0.35s cubic-bezier(.2,.7,.3,1)",
            }}
          >
            <span style={{ display: "inline-block", width: 14, height: 10, position: "relative" }}>
              <span
                style={{
                  position: "absolute",
                  left: 0,
                  right: 0,
                  height: 1,
                  background: "currentColor",
                  top: menuOpen ? "50%" : 0,
                  transform: menuOpen ? "translateY(-50%) rotate(45deg)" : "none",
                  transition: "all 0.35s cubic-bezier(.2,.7,.3,1)",
                }}
              />
              <span
                style={{
                  position: "absolute",
                  left: 0,
                  right: 0,
                  height: 1,
                  background: "currentColor",
                  top: "50%",
                  opacity: menuOpen ? 0 : 1,
                  transition: "opacity 0.2s",
                }}
              />
              <span
                style={{
                  position: "absolute",
                  left: 0,
                  right: 0,
                  height: 1,
                  background: "currentColor",
                  bottom: menuOpen ? "auto" : 0,
                  top: menuOpen ? "50%" : "auto",
                  transform: menuOpen ? "translateY(-50%) rotate(-45deg)" : "none",
                  transition: "all 0.35s cubic-bezier(.2,.7,.3,1)",
                }}
              />
            </span>
            {menuOpen ? "Close" : "Menu"}
          </button>
        </nav>
        {menuOpen && (
          <div
            style={{
              position: "fixed",
              inset: 0,
              zIndex: 49,
              background: "linear-gradient(180deg, var(--ivory) 0%, var(--ivory-2) 100%)",
              display: "flex",
              flexDirection: "column",
              padding: "80px 28px 40px",
              overflowY: "auto",
              animation: "fadeIn 0.35s cubic-bezier(.2,.7,.3,1)",
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: 10,
                marginBottom: 40,
              }}
            >
              <div style={{ flex: 1, height: 1, background: "var(--gold-soft)", opacity: 0.5 }} />
              <Diamond size={5} color="var(--gold-deep)" />
              <div className="mono" style={{ fontSize: 10, letterSpacing: "0.25em", color: "var(--ink-soft)" }}>
                NAVIGATE
              </div>
              <Diamond size={5} color="var(--gold-deep)" />
              <div style={{ flex: 1, height: 1, background: "var(--gold-soft)", opacity: 0.5 }} />
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 4, flex: 1 }}>
              {NAV_ITEMS.map((i, idx) => {
                const active = pathname === i.id;
                return (
                  <Link
                    key={i.id}
                    href={i.id}
                    onClick={() => setMenuOpen(false)}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: 14,
                      padding: "18px 22px",
                      borderRadius: 18,
                      background: active ? "var(--ink)" : "transparent",
                      color: active ? "var(--ivory)" : "var(--ink)",
                      cursor: "pointer",
                      transition: "all 0.35s cubic-bezier(.2,.7,.3,1)",
                      position: "relative",
                      textDecoration: "none",
                      animation: `slideIn 0.4s cubic-bezier(.2,.7,.3,1) ${idx * 0.05}s both`,
                    }}
                  >
                    <span
                      className="mono"
                      style={{
                        fontSize: 10,
                        letterSpacing: "0.15em",
                        color: active ? "var(--gold-soft)" : "var(--ink-soft)",
                        minWidth: 22,
                      }}
                    >
                      0{idx + 1}
                    </span>
                    <span
                      style={{
                        fontFamily: "var(--serif)",
                        fontSize: 28,
                        fontStyle: active ? "normal" : "italic",
                        letterSpacing: "-0.01em",
                        flex: 1,
                      }}
                    >
                      {i.label}
                    </span>
                    {active && (
                      <span style={{ fontFamily: "var(--serif)", fontSize: 18, fontStyle: "italic", color: "var(--gold-soft)" }}>
                        ✓
                      </span>
                    )}
                  </Link>
                );
              })}
            </div>
            <div
              style={{
                paddingTop: 32,
                marginTop: 24,
                borderTop: "1px dashed var(--gold-soft)",
                display: "flex",
                flexDirection: "column",
                gap: 14,
              }}
            >
              <div
                style={{
                  fontFamily: "var(--serif)",
                  fontSize: 18,
                  fontStyle: "italic",
                  color: "var(--ink-soft)",
                  textAlign: "center",
                }}
              >
                By appointment only
              </div>
              <button
                className="btn"
                onClick={() => {
                  setMenuOpen(false);
                  router.push("/contact");
                }}
                style={{ width: "100%" }}
              >
                Book Consultation
              </button>
              <div
                className="mono"
                style={{
                  fontSize: 10,
                  letterSpacing: "0.2em",
                  color: "var(--ink-soft)",
                  textAlign: "center",
                  marginTop: 6,
                }}
              >
                +91 9451 819 583
              </div>
            </div>
          </div>
        )}
      </>
    );
  }

  return (
    <nav
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        zIndex: 50,
        background: scrolled ? "rgba(251,246,238,0.9)" : "transparent",
        backdropFilter: scrolled ? "blur(12px)" : "none",
        borderBottom: scrolled ? "1px solid var(--line)" : "1px solid transparent",
        transition: "all 0.4s",
        padding: scrolled ? "14px 48px" : "22px 48px",
        display: "grid",
        gridTemplateColumns: "1fr auto 1fr",
        alignItems: "center",
        gap: 32,
      }}
    >
      <Link href="/" style={{ justifySelf: "start", textDecoration: "none", color: "inherit" }}>
        <Wordmark size={scrolled ? "sm" : "md"} />
      </Link>
      <div style={{ display: "flex", gap: 36 }}>
        {NAV_ITEMS.map((i) => (
          <Link key={i.id} href={i.id} className={`nav-link ${pathname === i.id ? "active" : ""}`}>
            {i.label}
          </Link>
        ))}
      </div>
      <div style={{ justifySelf: "end", display: "flex", alignItems: "center", gap: 20 }}>
        <button className="btn" onClick={() => router.push("/contact")} style={{ padding: "10px 18px", fontSize: 11 }}>
          Book Consultation
        </button>
      </div>
    </nav>
  );
}
