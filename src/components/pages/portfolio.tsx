"use client";

import Image from "next/image";
import { useEffect, useMemo, useState } from "react";
import { ReelsSection } from "@/components/reels-section";
import { useIsMobile } from "@/components/use-is-mobile";

type Item = {
  n: string;
  name: string;
  city: string;
  cat: string;
  mood: string;
  img: string;
  width: number;
  height: number;
};

const ITEMS: Item[] = [
  { n: "001", name: "Meera",   city: "Jaipur",    cat: "Bridal",      mood: "Royal Red",        img: "/images/portfolio/bento-1.jpg",  width: 1667, height: 1500 },
  { n: "002", name: "Ananya",  city: "Goa",       cat: "Destination", mood: "Ivory Whisper",    img: "/images/portfolio/bento-2.jpg",  width: 1667, height: 3013 },
  { n: "003", name: "Riya",    city: "Lucknow",   cat: "Bridal",      mood: "Emerald Heirloom", img: "/images/portfolio/bento-3.jpg",  width: 1667, height: 1500 },
  { n: "004", name: "Priya",   city: "Delhi",     cat: "Reception",   mood: "Sindoori Rose",    img: "/images/portfolio/bento-4.jpg",  width: 1667, height: 1500 },
  { n: "005", name: "Nisha",   city: "Udaipur",   cat: "Bridal",      mood: "Champagne",        img: "/images/portfolio/bento-5.jpg",  width: 1667, height: 1500 },
  { n: "006", name: "Tanvi",   city: "Hyderabad", cat: "Engagement",  mood: "Rose Oud",         img: "/images/portfolio/bento-6.jpg",  width: 1667, height: 1500 },
  { n: "007", name: "Palak",   city: "Lucknow",   cat: "Bridal",      mood: "Crimson Gold",     img: "/images/portfolio/bento-7.jpg",  width: 1667, height: 3013 },
  { n: "008", name: "Sneha",   city: "Pushkar",   cat: "Haldi",       mood: "Marigold Morning", img: "/images/portfolio/bento-8.jpg",  width: 1667, height: 1500 },
  { n: "009", name: "Vanesha", city: "Mumbai",    cat: "Reception",   mood: "Midnight Pearl",   img: "/images/portfolio/bento-9.jpg",  width: 1667, height: 1500 },
  { n: "010", name: "Mansi",   city: "Lucknow",   cat: "Bridal",      mood: "Heirloom Ruby",    img: "/images/portfolio/bento-10.jpg", width: 1667, height: 1500 },
  { n: "011", name: "Divya",    city: "Bangalore",   cat: "Engagement",  mood: "Peach Silk",       img: "/images/portfolio/look-01.jpg",  width: 3950, height: 2960 },
  { n: "012", name: "Aarti",    city: "Rajasthan",   cat: "Destination", mood: "Dunes",            img: "/images/portfolio/look-02.jpg",  width: 3950, height: 2960 },
  { n: "013", name: "Kavya",    city: "Jodhpur",     cat: "Bridal",      mood: "Saffron Veil",     img: "/images/portfolio/look-03.jpg",  width: 3950, height: 2960 },
  { n: "014", name: "Ishita",   city: "Mumbai",      cat: "Reception",   mood: "Onyx Bloom",       img: "/images/portfolio/look-04.jpg",  width: 3950, height: 2960 },
  { n: "015", name: "Saanvi",   city: "Varanasi",    cat: "Bridal",      mood: "Vermilion Vow",    img: "/images/portfolio/look-05.jpg",  width: 3950, height: 6160 },
  { n: "016", name: "Tara",     city: "Bangalore",   cat: "Engagement",  mood: "Almond Glow",      img: "/images/portfolio/look-10.jpg",  width: 3950, height: 2960 },
  { n: "017", name: "Anaisha",  city: "Kochi",       cat: "Bridal",      mood: "Velvet Dawn",      img: "/images/portfolio/look-11.jpg",  width: 3950, height: 6160 },
  { n: "018", name: "Ira",      city: "Pondicherry", cat: "Destination", mood: "Sea Mist",         img: "/images/portfolio/look-12.jpg",  width: 3950, height: 2960 },
  { n: "019", name: "Pia",      city: "Calcutta",    cat: "Haldi",       mood: "Saffron Sun",      img: "/images/portfolio/look-13.jpg",  width: 3950, height: 2960 },
  { n: "020", name: "Reva",     city: "Shimla",      cat: "Reception",   mood: "Pearl Frost",      img: "/images/portfolio/look-14.jpg",  width: 3950, height: 2960 },
];

const FILTERS = ["All", "Bridal", "Reception", "Engagement", "Haldi", "Destination"];

const COLUMN_RATIO = "minmax(0,1fr) minmax(0,1.1fr) minmax(0,1fr)";

export function Portfolio() {
  const isMobile = useIsMobile();
  const isPhone = useIsMobile(768);
  const [filter, setFilter] = useState("All");
  const [focused, setFocused] = useState<Item | null>(null);
  const [carouselIdx, setCarouselIdx] = useState(0);

  const filtered = useMemo(
    () => (filter === "All" ? ITEMS : ITEMS.filter((i) => i.cat === filter)),
    [filter]
  );

  useEffect(() => {
    if (!isPhone || filtered.length <= 1) return;
    const id = setInterval(() => {
      setCarouselIdx((prev) => (prev + 1) % filtered.length);
    }, 4000);
    return () => clearInterval(id);
  }, [isPhone, filtered.length]);

  const safeIdx = filtered.length === 0 ? 0 : carouselIdx % filtered.length;
  const carouselItem = filtered[safeIdx];

  const columns: Item[][] = useMemo(() => {
    const cols: Item[][] = [[], [], []];
    filtered.forEach((item, i) => cols[i % 3].push(item));
    return cols;
  }, [filtered]);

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
              onClick={() => {
                setFilter(f);
                setCarouselIdx(0);
              }}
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

      <section style={{ padding: isPhone ? "0 20px 80px" : "0 48px 120px" }}>
        {isPhone ? (
          <div style={{ width: "100%", maxWidth: 384, margin: "0 auto" }}>
            {carouselItem && (
              <div
                onClick={() => setFocused(carouselItem)}
                style={{ cursor: "pointer", borderRadius: 24, overflow: "hidden" }}
              >
                <Image
                  src={carouselItem.img}
                  alt={`${carouselItem.name} — ${carouselItem.mood}`}
                  width={carouselItem.width}
                  height={carouselItem.height}
                  sizes="100vw"
                  priority
                  style={{
                    width: "100%",
                    height: "auto",
                    display: "block",
                    borderRadius: 24,
                    boxShadow: "0 18px 45px rgba(0,0,0,0.18)",
                  }}
                />
              </div>
            )}
            {filtered.length > 1 && (
              <div
                style={{
                  display: "flex",
                  justifyContent: "center",
                  gap: 12,
                  marginTop: 24,
                }}
              >
                {filtered.map((item, idx) => (
                  <button
                    key={item.n}
                    onClick={() => setCarouselIdx(idx)}
                    aria-label={`Show look ${item.n}`}
                    style={{
                      height: 10,
                      width: idx === safeIdx ? 32 : 10,
                      borderRadius: 999,
                      background:
                        idx === safeIdx ? "var(--gold-deep)" : "var(--line)",
                      border: "none",
                      padding: 0,
                      cursor: "pointer",
                      transition: "all 0.25s cubic-bezier(.2,.7,.3,1)",
                    }}
                  />
                ))}
              </div>
            )}
          </div>
        ) : (
          <div
            style={{
              display: "grid",
              gridTemplateColumns: COLUMN_RATIO,
              gap: 32,
              alignItems: "start",
            }}
          >
            {columns.map((col, ci) => (
              <div
                key={ci}
                style={{ display: "flex", flexDirection: "column", gap: 24 }}
              >
                {col.map((item) => (
                  <BentoTile
                    key={item.n}
                    item={item}
                    onClick={() => setFocused(item)}
                  />
                ))}
              </div>
            ))}
          </div>
        )}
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
            <div
              style={{
                position: "relative",
                background: "var(--ivory-2)",
                minHeight: isMobile ? 300 : 600,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                padding: 24,
              }}
            >
              <Image
                src={focused.img}
                alt={`${focused.name} — ${focused.mood}`}
                width={focused.width}
                height={focused.height}
                sizes="(min-width: 768px) 50vw, 92vw"
                style={{
                  maxWidth: "100%",
                  maxHeight: isMobile ? "60vh" : "82vh",
                  width: "auto",
                  height: "auto",
                  objectFit: "contain",
                  borderRadius: 12,
                  boxShadow: "0 12px 30px rgba(0,0,0,0.18)",
                }}
              />
              <div
                className="ph-caption"
                style={{
                  position: "absolute",
                  bottom: 18,
                  left: 18,
                }}
              >
                N° {focused.n}
              </div>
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

function BentoTile({ item, onClick }: { item: Item; onClick: () => void }) {
  const [hovered, setHovered] = useState(false);
  return (
    <div
      onClick={onClick}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        position: "relative",
        cursor: "pointer",
        borderRadius: 24,
        overflow: "hidden",
        transform: hovered ? "scale(1.02)" : "scale(1)",
        boxShadow: hovered
          ? "0 28px 60px rgba(0,0,0,0.22)"
          : "0 18px 45px rgba(0,0,0,0.18)",
        transition:
          "transform 0.6s cubic-bezier(.2,.7,.3,1), box-shadow 0.6s cubic-bezier(.2,.7,.3,1)",
      }}
    >
      <Image
        src={item.img}
        alt={`${item.name} — ${item.mood}`}
        width={item.width}
        height={item.height}
        sizes="(min-width: 1000px) 33vw, (min-width: 768px) 33vw, 100vw"
        style={{ width: "100%", height: "auto", display: "block" }}
      />
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "linear-gradient(to top, rgba(26,20,16,0.65) 0%, rgba(26,20,16,0.18) 35%, transparent 60%)",
          opacity: hovered ? 1 : 0,
          transition: "opacity 0.4s cubic-bezier(.2,.7,.3,1)",
          pointerEvents: "none",
        }}
      />
      <div
        style={{
          position: "absolute",
          top: 18,
          right: 18,
          padding: "4px 12px",
          background: "var(--ivory)",
          border: "1px solid var(--line)",
          fontFamily: "var(--mono)",
          fontSize: 9,
          letterSpacing: "0.12em",
          textTransform: "uppercase",
          borderRadius: 999,
          opacity: hovered ? 1 : 0,
          transform: hovered ? "translateY(0)" : "translateY(-6px)",
          transition: "all 0.4s cubic-bezier(.2,.7,.3,1)",
          pointerEvents: "none",
        }}
      >
        {item.cat}
      </div>
      <div
        style={{
          position: "absolute",
          left: 22,
          right: 22,
          bottom: 22,
          color: "var(--ivory)",
          opacity: hovered ? 1 : 0,
          transform: hovered ? "translateY(0)" : "translateY(8px)",
          transition: "all 0.4s cubic-bezier(.2,.7,.3,1)",
          pointerEvents: "none",
          display: "flex",
          alignItems: "end",
          justifyContent: "space-between",
          gap: 16,
        }}
      >
        <div>
          <div style={{ fontFamily: "var(--serif)", fontSize: 28, lineHeight: 1.05 }}>
            {item.name}
          </div>
          <div
            className="italic"
            style={{
              fontFamily: "var(--serif)",
              fontSize: 16,
              opacity: 0.92,
              marginTop: 2,
            }}
          >
            {item.mood}
          </div>
        </div>
        <div
          style={{
            fontFamily: "var(--mono)",
            fontSize: 10,
            letterSpacing: "0.16em",
            opacity: 0.85,
            whiteSpace: "nowrap",
            paddingBottom: 6,
          }}
        >
          N° {item.n}
        </div>
      </div>
    </div>
  );
}
