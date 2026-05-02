"use client";

import { useEffect, useState } from "react";
import { LOCATIONS } from "@/lib/locations";
import { useLocation } from "./location-provider";
import { useIsMobile } from "./use-is-mobile";

export function LocationStrip() {
  const { location, setLocation } = useLocation();
  const isMobile = useIsMobile();
  const active = LOCATIONS.find((l) => l.id === location) || LOCATIONS[0];
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    let lastY = window.scrollY;
    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        const y = window.scrollY;
        const delta = y - lastY;
        if (y < 80) {
          setVisible(true);
        } else if (Math.abs(delta) > 6) {
          setVisible(delta < 0);
        }
        lastY = y;
        ticking = false;
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div
      style={{
        position: "fixed",
        top: isMobile ? 96 : 110,
        left: 0,
        right: 0,
        zIndex: 45,
        display: "flex",
        justifyContent: "center",
        pointerEvents: "none",
        transform: visible ? "translateY(0)" : "translateY(-160%)",
        opacity: visible ? 1 : 0,
        transition: "transform 0.55s cubic-bezier(.2,.7,.3,1), opacity 0.4s ease",
      }}
    >
      <div
        style={{
          pointerEvents: "auto",
          background: "rgba(251,246,238,0.85)",
          backdropFilter: "blur(18px) saturate(1.1)",
          WebkitBackdropFilter: "blur(18px) saturate(1.1)",
          border: "1px solid var(--line)",
          borderRadius: 999,
          padding: isMobile ? "6px 10px" : "8px 14px",
          display: "flex",
          alignItems: "center",
          gap: isMobile ? 6 : 10,
          boxShadow: "0 4px 16px -6px rgba(26,20,16,0.08)",
          transition: "all 0.4s cubic-bezier(.2,.7,.3,1)",
          maxWidth: "calc(100vw - 24px)",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 8,
            paddingRight: 10,
            borderRight: "1px solid var(--line)",
          }}
        >
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none" style={{ flexShrink: 0 }}>
            <path
              d="M 7 1 C 4 1 2 3 2 6 C 2 9.5 7 13 7 13 C 7 13 12 9.5 12 6 C 12 3 10 1 7 1 Z"
              stroke={active.accent}
              strokeWidth="1"
              fill="none"
            />
            <circle cx="7" cy="6" r="1.8" fill={active.accent} />
          </svg>
          <div
            className="mono"
            style={{
              fontSize: 9,
              letterSpacing: "0.22em",
              color: "var(--ink-3)",
              whiteSpace: "nowrap",
            }}
          >
            ATELIER IN
          </div>
        </div>
        <div
          style={{
            display: "flex",
            gap: isMobile ? 2 : 4,
            alignItems: "center",
            overflowX: isMobile ? "auto" : "visible",
            scrollbarWidth: "none",
          }}
        >
          {LOCATIONS.map((loc) => {
            const isActive = loc.id === location;
            return (
              <button
                key={loc.id}
                onClick={() => setLocation(loc.id)}
                style={{
                  border: "none",
                  background: isActive ? loc.accent : "transparent",
                  color: isActive ? "#FBF6EE" : "var(--ink-2)",
                  padding: isMobile ? "6px 10px" : "7px 14px",
                  borderRadius: 999,
                  fontFamily: "var(--serif)",
                  fontSize: isMobile ? 12 : 14,
                  fontStyle: isActive ? "normal" : "italic",
                  letterSpacing: isActive ? "0.02em" : "0.01em",
                  cursor: "pointer",
                  transition: "all 0.4s cubic-bezier(.2,.7,.3,1)",
                  whiteSpace: "nowrap",
                  position: "relative",
                }}
                onMouseEnter={(e) => {
                  if (!isActive) {
                    e.currentTarget.style.background = "rgba(184,134,74,0.08)";
                    e.currentTarget.style.color = "var(--ink)";
                  }
                }}
                onMouseLeave={(e) => {
                  if (!isActive) {
                    e.currentTarget.style.background = "transparent";
                    e.currentTarget.style.color = "var(--ink-2)";
                  }
                }}
              >
                {isMobile ? loc.short : loc.name}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
