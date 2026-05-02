"use client";

import { useRouter } from "next/navigation";
import { useRef, useState } from "react";
import { Diamond, Medallion } from "@/components/ornaments";
import { useIsMobile } from "@/components/use-is-mobile";

const ARCHETYPES = [
  {
    id: "regal",
    name: "Regal",
    sub: "Mughal heritage",
    colors: ["#6B1F2E", "#8A5F2E", "#D9BA7F", "#1A1410"],
    fabric: "Brocade silk, zardozi",
    era: "17th-century courts",
  },
  {
    id: "ethereal",
    name: "Ethereal",
    sub: "Soft & luminous",
    colors: ["#F3EADB", "#E8C4B8", "#D9BA7F", "#8A5F2E"],
    fabric: "Organza, tulle",
    era: "Twilight garden",
  },
  {
    id: "contemporary",
    name: "Contemporary",
    sub: "Modern minimal",
    colors: ["#1A1410", "#FBF6EE", "#B8864A", "#4A3C31"],
    fabric: "Raw silk, satin",
    era: "Now, always",
  },
  {
    id: "traditional",
    name: "Traditional",
    sub: "Heirloom red",
    colors: ["#8B1538", "#D4A52E", "#6B1F2E", "#FBF6EE"],
    fabric: "Banarasi, kanjeevaram",
    era: "Your grandmother's day",
  },
  {
    id: "hollywood",
    name: "Old Hollywood",
    sub: "Velvet & crystal",
    colors: ["#2B211A", "#8A5F2E", "#D9BA7F", "#6B1F2E"],
    fabric: "Velvet, sequin",
    era: "1940s golden age",
  },
  {
    id: "floral",
    name: "Floral Romantic",
    sub: "Rose garden",
    colors: ["#D4A5A5", "#B8864A", "#6B1F2E", "#F3EADB"],
    fabric: "Chiffon, lace",
    era: "Summer, forever",
  },
];

const JEWELLERY = ["Polki", "Kundan", "Temple Gold", "Diamond", "Emerald", "Pearl"];
const FLORALS = ["Marigold", "Rose", "Jasmine", "Baby's Breath", "Orchid", "None"];
const HAIR = ["Classic Bun", "Loose Curls", "Braided Crown", "Sleek Low", "Open Waves"];

export function MoodBoard() {
  const isMobile = useIsMobile();
  const router = useRouter();
  const [archetype, setArchetype] = useState(ARCHETYPES[0]);
  const [selJewel, setSelJewel] = useState("Polki");
  const [selFloral, setSelFloral] = useState("Marigold");
  const [selHair, setSelHair] = useState("Classic Bun");
  const [intensity, setIntensity] = useState(70);
  const [saved, setSaved] = useState(false);
  const boardRef = useRef<HTMLDivElement>(null);

  return (
    <div style={{ paddingTop: isMobile ? 80 : 120 }}>
      <section
        style={{
          padding: isMobile ? "40px 20px 40px" : "60px 48px 60px",
          display: "grid",
          gridTemplateColumns: isMobile ? "1fr" : "1fr auto",
          gap: 24,
          alignItems: "end",
          borderBottom: "1px solid var(--line)",
        }}
      >
        <div>
          <div className="eyebrow-gold">Signature · The Mood Board</div>
          <h1 className="display-xl" style={{ marginTop: 24 }}>
            Design the
            <br />
            <span className="italic" style={{ color: "var(--gold-deep)" }}>
              bride
            </span>{" "}
            in your mind.
          </h1>
          <p className="body-lg" style={{ maxWidth: 520, marginTop: 24 }}>
            A short exercise — the one Aastha begins every consultation with. Choose. Feel. When you&apos;re done,
            we&apos;ll save it to your inquiry.
          </p>
        </div>
        <div className="mono" style={{ color: "var(--ink-soft)" }}>
          BOARD · {archetype.name.toUpperCase()}
        </div>
      </section>

      <section
        style={{
          padding: isMobile ? "32px 20px 80px" : "48px 48px 120px",
          display: "grid",
          gridTemplateColumns: isMobile ? "1fr" : "360px 1fr",
          gap: isMobile ? 32 : 48,
          maxWidth: 1600,
          margin: "0 auto",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", gap: 32 }}>
          <div>
            <div className="mono" style={{ color: "var(--gold-deep)", marginBottom: 12 }}>
              THE ARCHETYPE
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
              {ARCHETYPES.map((a) => (
                <div
                  key={a.id}
                  onClick={() => setArchetype(a)}
                  style={{
                    padding: 14,
                    border: "1px solid " + (archetype.id === a.id ? "var(--ink)" : "var(--line)"),
                    background: archetype.id === a.id ? "var(--ink)" : "var(--ivory)",
                    color: archetype.id === a.id ? "var(--ivory)" : "var(--ink)",
                    cursor: "pointer",
                    transition: "all 0.25s",
                    borderRadius: 14,
                  }}
                >
                  <div style={{ fontFamily: "var(--serif)", fontSize: 20 }}>{a.name}</div>
                  <div
                    className="italic"
                    style={{
                      fontFamily: "var(--serif)",
                      fontSize: 12,
                      color: archetype.id === a.id ? "var(--gold-soft)" : "var(--ink-soft)",
                      marginTop: 2,
                    }}
                  >
                    {a.sub}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {[
            { label: "JEWELLERY", items: JEWELLERY, value: selJewel, set: setSelJewel },
            { label: "FLORALS", items: FLORALS, value: selFloral, set: setSelFloral },
            { label: "HAIR", items: HAIR, value: selHair, set: setSelHair },
          ].map(({ label, items, value, set }) => (
            <div key={label}>
              <div className="mono" style={{ color: "var(--gold-deep)", marginBottom: 12 }}>
                {label}
              </div>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                {items.map((j) => (
                  <div
                    key={j}
                    onClick={() => set(j)}
                    style={{
                      padding: "8px 14px",
                      border: "1px solid " + (value === j ? "var(--gold)" : "var(--line)"),
                      background: value === j ? "rgba(184,134,74,0.1)" : "var(--ivory)",
                      fontFamily: "var(--serif)",
                      fontSize: 15,
                      cursor: "pointer",
                      transition: "all 0.2s",
                      fontStyle: "italic",
                      borderRadius: 999,
                    }}
                  >
                    {j}
                  </div>
                ))}
              </div>
            </div>
          ))}

          <div>
            <div className="mono" style={{ color: "var(--gold-deep)", marginBottom: 12 }}>
              MAKEUP INTENSITY
            </div>
            <input
              type="range"
              min={0}
              max={100}
              value={intensity}
              onChange={(e) => setIntensity(+e.target.value)}
              style={{ width: "100%", accentColor: "var(--gold-deep)" }}
            />
            <div style={{ display: "flex", justifyContent: "space-between" }} className="mono">
              <span style={{ color: intensity < 40 ? "var(--ink)" : "var(--ink-soft)" }}>SOFT</span>
              <span style={{ color: intensity >= 40 && intensity < 70 ? "var(--ink)" : "var(--ink-soft)" }}>BALANCED</span>
              <span style={{ color: intensity >= 70 ? "var(--ink)" : "var(--ink-soft)" }}>BOLD</span>
            </div>
          </div>

          <button
            className="btn"
            onClick={() => {
              setSaved(true);
              setTimeout(() => router.push("/contact"), 1200);
            }}
            style={{ marginTop: 12 }}
          >
            {saved ? "✓ Board Saved — Continuing" : "Save & Continue to Booking →"}
          </button>
        </div>

        <div
          ref={boardRef}
          style={{
            background: "var(--ivory-2)",
            border: "1px solid var(--line)",
            borderRadius: 24,
            padding: isMobile ? 16 : 32,
            minHeight: isMobile ? 600 : 800,
            display: "grid",
            gap: 12,
            gridTemplateColumns: isMobile ? "repeat(4, 1fr)" : "repeat(6, 1fr)",
            gridAutoRows: isMobile ? 80 : 120,
            position: "relative",
          }}
        >
          <div
            style={{
              gridColumn: isMobile ? "span 4" : "span 3",
              gridRow: "span 2",
              padding: 24,
              background: "var(--ivory)",
              border: "1px solid var(--line)",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              borderRadius: 16,
            }}
          >
            <div className="mono" style={{ color: "var(--gold-deep)" }}>
              N° 001 · YOUR BOARD
            </div>
            <div>
              <div className="display-md" style={{ fontSize: isMobile ? 36 : 56, lineHeight: 0.95 }}>
                <span className="italic" style={{ color: "var(--gold-deep)" }}>
                  {archetype.name}
                </span>
              </div>
              <div className="mono" style={{ marginTop: 8, color: "var(--ink-soft)" }}>
                {archetype.era.toUpperCase()}
              </div>
            </div>
          </div>

          <div
            style={{
              gridColumn: "span 2",
              gridRow: "span 3",
              background: archetype.colors[3],
              position: "relative",
              overflow: "hidden",
              borderRadius: 16,
            }}
          >
            <svg
              style={{ position: "absolute", inset: 0, width: "100%", height: "100%", opacity: 0.15 }}
              viewBox="0 0 200 300"
              preserveAspectRatio="xMidYMid slice"
            >
              <defs>
                <pattern id={`fili-${archetype.id}`} x="0" y="0" width="40" height="40" patternUnits="userSpaceOnUse">
                  <path
                    d="M 20 5 Q 32 12 30 20 Q 28 28 20 26 Q 12 24 15 20 Q 18 16 22 18"
                    fill="none"
                    stroke={archetype.colors[2]}
                    strokeWidth="0.6"
                  />
                  <circle cx="20" cy="20" r="1.2" fill={archetype.colors[2]} />
                </pattern>
              </defs>
              <rect width="200" height="300" fill={`url(#fili-${archetype.id})`} />
            </svg>
            <div
              style={{
                position: "absolute",
                inset: 0,
                background: `radial-gradient(ellipse at 50% 30%, ${archetype.colors[1]}55, transparent 60%)`,
              }}
            />
            <div
              className="ph-caption"
              style={{
                background: archetype.colors[3],
                color: archetype.colors[2],
                border: `1px solid ${archetype.colors[2]}55`,
              }}
            >
              BRIDE · {intensity}% BOLD
            </div>
          </div>

          {archetype.colors.map((c, i) => (
            <div key={`${c}-${i}`} style={{ background: c, gridColumn: "span 1", position: "relative", borderRadius: 12 }}>
              <div
                className="mono"
                style={{
                  position: "absolute",
                  bottom: 6,
                  left: 6,
                  fontSize: 8,
                  color: i < 2 ? "var(--ivory)" : "var(--ink)",
                  opacity: 0.7,
                }}
              >
                {c}
              </div>
            </div>
          ))}

          <div
            style={{
              gridColumn: "span 2",
              background: "var(--ivory)",
              border: "1px solid var(--line)",
              padding: 16,
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              borderRadius: 14,
            }}
          >
            <div className="mono" style={{ color: "var(--ink-soft)" }}>
              JEWEL · 02
            </div>
            <div>
              <div style={{ fontFamily: "var(--serif)", fontSize: 24, fontStyle: "italic", color: "var(--gold-deep)" }}>
                {selJewel}
              </div>
              <Diamond size={10} color="var(--gold)" />
            </div>
          </div>

          <div
            style={{
              gridColumn: "span 2",
              background: archetype.colors[2],
              padding: 16,
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              color: archetype.colors[3],
              borderRadius: 14,
            }}
          >
            <div className="mono" style={{ opacity: 0.7 }}>
              FLORAL · 03
            </div>
            <div style={{ fontFamily: "var(--serif)", fontSize: 24, fontStyle: "italic" }}>{selFloral}</div>
          </div>

          <div
            style={{
              gridColumn: "span 2",
              background: "var(--ivory)",
              border: "1px solid var(--line)",
              padding: 16,
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              borderRadius: 14,
            }}
          >
            <div className="mono" style={{ color: "var(--ink-soft)" }}>
              HAIR · 04
            </div>
            <div style={{ fontFamily: "var(--serif)", fontSize: 20 }}>{selHair}</div>
          </div>

          <div
            style={{
              gridColumn: isMobile ? "span 4" : "span 3",
              background: "var(--ivory)",
              border: "1px solid var(--line)",
              padding: 20,
              borderRadius: 14,
            }}
          >
            <div className="mono" style={{ color: "var(--ink-soft)" }}>
              FABRIC · 05
            </div>
            <div style={{ fontFamily: "var(--serif)", fontSize: 22, fontStyle: "italic", marginTop: 8 }}>
              {archetype.fabric}
            </div>
          </div>

          <div
            style={{
              gridColumn: "span 3",
              background: "var(--ink)",
              padding: 20,
              color: "var(--ivory)",
              borderRadius: 14,
            }}
          >
            <div className="mono" style={{ color: "var(--gold-soft)" }}>
              MAKEUP · 06
            </div>
            <div style={{ marginTop: 8, display: "flex", alignItems: "baseline", gap: 8 }}>
              <div style={{ fontFamily: "var(--serif)", fontSize: 36 }}>{intensity}</div>
              <div className="italic" style={{ fontFamily: "var(--serif)", fontSize: 16, color: "var(--gold-soft)" }}>
                intensity
              </div>
            </div>
            <div style={{ marginTop: 12, height: 3, background: "rgba(217,186,127,0.2)", position: "relative" }}>
              <div
                style={{
                  position: "absolute",
                  left: 0,
                  top: 0,
                  height: "100%",
                  width: `${intensity}%`,
                  background: "var(--gold)",
                  transition: "width 0.3s",
                }}
              />
            </div>
          </div>

          <div
            style={{
              gridColumn: isMobile ? "span 4" : "span 6",
              background: "var(--ivory)",
              border: "1px solid var(--gold)",
              padding: 20,
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              flexWrap: "wrap",
              gap: 12,
              borderRadius: 14,
            }}
          >
            <div
              style={{
                fontFamily: "var(--serif)",
                fontSize: isMobile ? 18 : 22,
                fontStyle: "italic",
                color: "var(--ink-2)",
              }}
            >
              A{" "}
              <strong style={{ fontStyle: "normal", color: "var(--gold-deep)" }}>{archetype.name}</strong> bride, in{" "}
              <strong style={{ fontStyle: "normal" }}>{archetype.fabric.split(",")[0].toLowerCase()}</strong>, with{" "}
              {selJewel.toLowerCase()} jewels and {selFloral.toLowerCase()}s.
            </div>
            <Medallion size={28} color="var(--gold-deep)" />
          </div>
        </div>
      </section>
    </div>
  );
}
