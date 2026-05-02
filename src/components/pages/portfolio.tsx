"use client";

import Image from "next/image";
import { useState } from "react";
import { ReelsSection } from "@/components/reels-section";
import { useIsMobile } from "@/components/use-is-mobile";

type Item = {
  n: string;
  name: string;
  city: string;
  cat: string;
  mood: string;
  span?: "tall" | "wide";
  cls?: string;
  img: string;
};

const ITEMS: Item[] = [
  { n: "001", name: "Meera", city: "Jaipur", cat: "Bridal", mood: "Royal Red", span: "tall", cls: "ph-dark", img: "/images/portfolio/bento-1.jpg" },
  { n: "002", name: "Ananya", city: "Goa", cat: "Destination", mood: "Ivory Whisper", cls: "", img: "/images/portfolio/bento-2.jpg" },
  { n: "003", name: "Riya", city: "Lucknow", cat: "Bridal", mood: "Emerald Heirloom", cls: "ph-gold", span: "wide", img: "/images/portfolio/bento-3.jpg" },
  { n: "004", name: "Priya", city: "Delhi", cat: "Reception", mood: "Sindoori Rose", cls: "", img: "/images/portfolio/bento-4.jpg" },
  { n: "005", name: "Nisha", city: "Udaipur", cat: "Bridal", mood: "Champagne", cls: "ph-dark", span: "tall", img: "/images/portfolio/bento-5.jpg" },
  { n: "006", name: "Tanvi", city: "Hyderabad", cat: "Engagement", mood: "Rose Oud", cls: "", img: "/images/portfolio/bento-6.jpg" },
  { n: "007", name: "Palak", city: "Lucknow", cat: "Bridal", mood: "Crimson Gold", cls: "ph-gold", img: "/images/portfolio/bento-7.jpg" },
  { n: "008", name: "Sneha", city: "Pushkar", cat: "Haldi", mood: "Marigold Morning", cls: "", img: "/images/portfolio/bento-8.jpg" },
  { n: "009", name: "Vanesha", city: "Mumbai", cat: "Reception", mood: "Midnight Pearl", cls: "ph-dark", span: "wide", img: "/images/portfolio/bento-9.jpg" },
  { n: "010", name: "Mansi", city: "Lucknow", cat: "Bridal", mood: "Heirloom Ruby", cls: "", img: "/images/portfolio/bento-10.jpg" },
  { n: "011", name: "Divya", city: "Bangalore", cat: "Engagement", mood: "Peach Silk", cls: "", img: "/images/portfolio/look-01.jpg" },
  { n: "012", name: "Aarti", city: "Rajasthan", cat: "Destination", mood: "Dunes", cls: "ph-gold", span: "tall", img: "/images/portfolio/look-02.jpg" },
];

const FILTERS = ["All", "Bridal", "Reception", "Engagement", "Haldi", "Destination"];

export function Portfolio() {
  const isMobile = useIsMobile();
  const [filter, setFilter] = useState("All");
  const [focused, setFocused] = useState<Item | null>(null);
  const filtered = filter === "All" ? ITEMS : ITEMS.filter((i) => i.cat === filter);

  return (
    <div style={{ paddingTop: isMobile ? 80 : 120 }}>
      <section style={{ padding: isMobile ? "40px 20px 40px" : "60px 48px 60px" }}>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "end",
            flexWrap: "wrap",
            gap: 24,
          }}
        >
          <div>
            <div className="eyebrow-gold">The Archive · 500+ Brides</div>
            <h1 className="display-xl" style={{ marginTop: 24 }}>
              Every bride,
              <br />
              <span className="italic" style={{ color: "var(--gold-deep)" }}>
                a chapter.
              </span>
            </h1>
          </div>
          <div className="mono" style={{ color: "var(--ink-soft)" }}>
            {filtered.length.toString().padStart(3, "0")} / {ITEMS.length.toString().padStart(3, "0")} LOOKS
          </div>
        </div>

        <div style={{ display: "flex", gap: 12, marginTop: 48, flexWrap: "wrap" }}>
          {FILTERS.map((f) => (
            <div
              key={f}
              onClick={() => setFilter(f)}
              style={{
                padding: "10px 22px",
                border: "1px solid " + (filter === f ? "var(--ink)" : "var(--line)"),
                background: filter === f ? "var(--ink)" : "transparent",
                color: filter === f ? "var(--ivory)" : "var(--ink)",
                fontFamily: "var(--sans)",
                fontSize: 12,
                letterSpacing: "0.12em",
                textTransform: "uppercase",
                cursor: "pointer",
                transition: "all 0.4s cubic-bezier(.2,.7,.3,1)",
                borderRadius: 999,
              }}
            >
              {f}
            </div>
          ))}
        </div>
      </section>

      <section style={{ padding: isMobile ? "0 20px 80px" : "0 48px 120px" }}>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: isMobile ? "1fr 1fr" : "repeat(4, 1fr)",
            gridAutoRows: isMobile ? "240px" : "320px",
            gap: 12,
          }}
        >
          {filtered.map((item) => {
            const span: React.CSSProperties =
              item.span === "tall"
                ? { gridRow: "span 2" }
                : item.span === "wide" && !isMobile
                ? { gridColumn: "span 2" }
                : {};
            return (
              <div
                key={item.n}
                onClick={() => setFocused(item)}
                style={{ ...span, position: "relative", cursor: "pointer", overflow: "hidden" }}
                onMouseEnter={(e) => {
                  const ph = e.currentTarget.querySelector<HTMLElement>("[data-ph]");
                  if (ph) ph.style.transform = "scale(1.05)";
                }}
                onMouseLeave={(e) => {
                  const ph = e.currentTarget.querySelector<HTMLElement>("[data-ph]");
                  if (ph) ph.style.transform = "scale(1)";
                }}
              >
                <div
                  data-ph
                  className={`ph ${item.cls ?? ""}`}
                  style={{ width: "100%", height: "100%", transition: "transform 0.6s cubic-bezier(.2,.7,.3,1)", position: "relative" }}
                >
                  <Image
                    src={item.img}
                    alt={`${item.name} — ${item.mood}`}
                    fill
                    sizes={isMobile ? "50vw" : "25vw"}
                    style={{ objectFit: "cover" }}
                  />
                  <div className="ph-caption">N° {item.n}</div>
                  <div
                    style={{
                      position: "absolute",
                      top: 14,
                      right: 14,
                      padding: "4px 12px",
                      background: "var(--ivory)",
                      border: "1px solid var(--line)",
                      fontFamily: "var(--mono)",
                      fontSize: 9,
                      letterSpacing: "0.12em",
                      textTransform: "uppercase",
                      borderRadius: 999,
                    }}
                  >
                    {item.cat}
                  </div>
                  <div
                    style={{
                      position: "absolute",
                      bottom: 14,
                      right: 14,
                      color: "var(--ivory)",
                      mixBlendMode: "difference",
                      textAlign: "right",
                    }}
                  >
                    <div style={{ fontFamily: "var(--serif)", fontSize: 22 }}>{item.name}</div>
                    <div className="italic" style={{ fontFamily: "var(--serif)", fontSize: 14, opacity: 0.9 }}>
                      {item.mood}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <ReelsSection />

      {focused && (
        <div className="modal-backdrop" onClick={() => setFocused(null)}>
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              background: "var(--ivory)",
              maxWidth: 1100,
              width: "92%",
              maxHeight: "90vh",
              display: "grid",
              gridTemplateColumns: isMobile ? "1fr" : "1fr 1fr",
              animation: "slideUp 0.4s",
              borderRadius: 24,
              overflow: "hidden",
            }}
          >
            <div className={`ph ${focused.cls ?? ""}`} style={{ minHeight: isMobile ? 300 : 600, position: "relative" }}>
              <Image
                src={focused.img}
                alt={`${focused.name} — ${focused.mood}`}
                fill
                sizes="(min-width: 768px) 50vw, 92vw"
                style={{ objectFit: "cover" }}
              />
              <div className="ph-caption">N° {focused.n}</div>
            </div>
            <div style={{ padding: isMobile ? 28 : 48, display: "flex", flexDirection: "column" }}>
              <div style={{ display: "flex", justifyContent: "space-between" }}>
                <div className="eyebrow-gold">
                  {focused.cat.toUpperCase()} · {focused.city.toUpperCase()}
                </div>
                <div onClick={() => setFocused(null)} style={{ cursor: "pointer", fontSize: 18 }}>
                  ✕
                </div>
              </div>
              <h3 className="display-lg" style={{ marginTop: 20, fontSize: isMobile ? 40 : 64 }}>
                {focused.name}
              </h3>
              <div className="italic" style={{ fontFamily: "var(--serif)", fontSize: 24, color: "var(--gold-deep)" }}>
                {focused.mood}
              </div>
              <div style={{ marginTop: 32, paddingTop: 32, borderTop: "1px solid var(--line)" }}>
                <div className="mono" style={{ color: "var(--ink-soft)", marginBottom: 16 }}>
                  THE BOARD
                </div>
                <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 8 }}>
                  {["#6B1F2E", "#8A5F2E", "#D9BA7F", "#FBF6EE"].map((c) => (
                    <div
                      key={c}
                      style={{ aspectRatio: "1", background: c, border: "1px solid var(--line)", borderRadius: 8 }}
                    />
                  ))}
                </div>
              </div>
              <div style={{ marginTop: "auto", paddingTop: 32, display: "flex", gap: 16 }}>
                <button className="btn-text">← Prev</button>
                <button className="btn-text" style={{ marginLeft: "auto" }}>
                  Next →
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
