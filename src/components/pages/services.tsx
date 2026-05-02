"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Diamond } from "@/components/ornaments";
import { useIsMobile } from "@/components/use-is-mobile";

const SERVICES = [
  {
    n: "01",
    title: "The Bride",
    sub: "Wedding day",
    price: "₹85,000 — ₹1,50,000",
    duration: "5–6 hrs",
    includes: [
      "Mood-boarding session with Aastha",
      "Senior celebrity artist",
      "HD airbrush + traditional",
      "Drape + styling",
      "Hair extensions if required",
      "Touch-up kit for 12 hrs",
    ],
  },
  {
    n: "02",
    title: "Engagement",
    sub: "The sagan & ring",
    price: "₹45,000 — ₹75,000",
    duration: "3 hrs",
    includes: ["Mood-board consultation", "Senior artist", "Airbrush finish", "Soft hair styling", "Jewellery coordination"],
  },
  {
    n: "03",
    title: "Reception",
    sub: "Evening glamour",
    price: "₹55,000 — ₹95,000",
    duration: "4 hrs",
    includes: ["Second-look design", "HD makeup", "Evening hair", "Outfit drape", "Touch-up hr 6"],
  },
  {
    n: "04",
    title: "Haldi",
    sub: "Morning ritual",
    price: "₹22,000 — ₹40,000",
    duration: "2 hrs",
    includes: ["Luminous skin prep", "Soft dewy finish", "Floral hair", "Coordination with decor"],
  },
  {
    n: "05",
    title: "Mehendi",
    sub: "Festive hand",
    price: "₹28,000 — ₹50,000",
    duration: "2.5 hrs",
    includes: ["Mood-board aligned look", "Bright festive colour", "Flower / gota hair", "Jewellery styling"],
  },
  {
    n: "06",
    title: "Sangeet",
    sub: "The night",
    price: "₹38,000 — ₹68,000",
    duration: "3 hrs",
    includes: ["Performance-ready set", "Shimmer + stay-put finish", "Statement hair", "Styling + jewellery"],
  },
  {
    n: "07",
    title: "Destination",
    sub: "Travel with us",
    price: "On request",
    duration: "Multi-day",
    includes: [
      "Team travel for 2–5 days",
      "All looks covered",
      "Pre-travel mood-board",
      "Accommodation arranged by client",
    ],
  },
];

export function Services() {
  const isMobile = useIsMobile();
  const router = useRouter();
  const [selected, setSelected] = useState(0);
  const s = SERVICES[selected];

  return (
    <div style={{ paddingTop: isMobile ? 80 : 120 }}>
      <section
        style={{
          padding: isMobile ? "40px 20px 60px" : "60px 48px 100px",
          borderBottom: "1px solid var(--line)",
        }}
      >
        <div className="eyebrow-gold">Services · The Atelier</div>
        <h1 className="display-xl" style={{ marginTop: 24 }}>
          Looks,
          <br />
          <span className="italic" style={{ color: "var(--gold-deep)" }}>
            occasion by occasion.
          </span>
        </h1>
        <p className="body-lg" style={{ maxWidth: 560, marginTop: 32 }}>
          Seven signature services, each beginning with the mood-board. Pricing reflects senior artist attendance and
          on-location work within Lucknow; destination travel is quoted individually.
        </p>
      </section>

      <section
        style={{
          padding: isMobile ? "40px 20px" : "80px 48px",
          display: "grid",
          gridTemplateColumns: isMobile ? "1fr" : "320px 1fr",
          gap: isMobile ? 32 : 80,
          maxWidth: 1400,
          margin: "0 auto",
        }}
      >
        <div>
          {SERVICES.map((x, i) => (
            <div
              key={x.n}
              onClick={() => setSelected(i)}
              style={{
                padding: "20px 0",
                borderBottom: "1px solid var(--line)",
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
                gap: 16,
                color: i === selected ? "var(--ink)" : "var(--ink-soft)",
              }}
            >
              <div className="mono" style={{ opacity: 0.6 }}>
                {x.n}
              </div>
              <div style={{ flex: 1 }}>
                <div className="display-sm" style={{ fontSize: 22, color: "inherit" }}>
                  {x.title}
                  {i === selected && (
                    <span className="italic" style={{ color: "var(--gold-deep)", marginLeft: 8, fontSize: 16 }}>
                      — selected
                    </span>
                  )}
                </div>
                <div className="mono" style={{ fontSize: 10, marginTop: 2 }}>
                  {x.sub.toUpperCase()}
                </div>
              </div>
              <div style={{ color: i === selected ? "var(--gold-deep)" : "transparent" }}>◆</div>
            </div>
          ))}
        </div>

        <div>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: isMobile ? "1fr" : "1fr 1fr",
              gap: 32,
              alignItems: "start",
            }}
          >
            <div>
              <div
                className="ph ph-dark"
                style={{
                  position: "relative",
                  aspectRatio: "3/4",
                  width: "100%",
                  borderRadius: 24,
                  overflow: "hidden",
                }}
              >
                <Image
                  src={`/images/portfolio/bento-${parseInt(s.n, 10)}.jpg`}
                  alt={`${s.title} — signature look`}
                  fill
                  sizes={isMobile ? "100vw" : "30vw"}
                  style={{ objectFit: "cover" }}
                />
                <div className="ph-caption">{s.title.toUpperCase()} · LOOK {s.n}</div>
              </div>
            </div>
            <div>
              <div className="mono" style={{ color: "var(--gold-deep)" }}>
                {s.sub.toUpperCase()}
              </div>
              <h2 className="display-md" style={{ marginTop: 12 }}>
                {s.title}
              </h2>
              <div
                style={{
                  display: "flex",
                  gap: 24,
                  marginTop: 24,
                  paddingBottom: 24,
                  borderBottom: "1px solid var(--line)",
                }}
              >
                <div>
                  <div className="mono" style={{ color: "var(--ink-soft)" }}>
                    INVESTMENT
                  </div>
                  <div className="display-sm" style={{ fontSize: 20, marginTop: 4 }}>
                    {s.price}
                  </div>
                </div>
                <div>
                  <div className="mono" style={{ color: "var(--ink-soft)" }}>
                    DURATION
                  </div>
                  <div className="display-sm" style={{ fontSize: 20, marginTop: 4 }}>
                    {s.duration}
                  </div>
                </div>
              </div>
              <div className="mono" style={{ color: "var(--ink-soft)", marginTop: 24 }}>
                INCLUSIONS
              </div>
              <ul style={{ listStyle: "none", marginTop: 12, padding: 0 }}>
                {s.includes.map((inc) => (
                  <li
                    key={inc}
                    style={{
                      display: "flex",
                      gap: 12,
                      padding: "10px 0",
                      borderBottom: "1px dashed var(--line)",
                      fontSize: 15,
                      color: "var(--ink-2)",
                      alignItems: "center",
                    }}
                  >
                    <Diamond size={6} color="var(--gold)" /> {inc}
                  </li>
                ))}
              </ul>
              <button className="btn" style={{ marginTop: 32 }} onClick={() => router.push("/contact")}>
                Inquire — {s.title}
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
