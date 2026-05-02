"use client";

import Image from "next/image";
import { useIsMobile } from "@/components/use-is-mobile";

export function About() {
  const isMobile = useIsMobile();
  return (
    <div style={{ paddingTop: isMobile ? 80 : 120 }}>
      <section
        style={{
          padding: isMobile ? "40px 20px 80px" : "60px 48px 140px",
          display: "grid",
          gridTemplateColumns: isMobile ? "1fr" : "1.2fr 1fr",
          gap: isMobile ? 40 : 80,
          alignItems: "end",
        }}
      >
        <div>
          <div className="eyebrow-gold">About · The Studio</div>
          <h1 className="display-xl" style={{ marginTop: 24 }}>
            Aastha{" "}
            <span className="italic" style={{ color: "var(--gold-deep)" }}>
              will
            </span>
            <br />
            makeup for it.
          </h1>
          <p className="body-lg" style={{ marginTop: 32, maxWidth: 500 }}>
            The studio began in 2014 at a kitchen table in Lucknow, with a single client and the conviction that a
            bride&apos;s face should look like a story — not a product.
          </p>
        </div>
        <div
          className="ph ph-gold"
          style={{
            position: "relative",
            height: isMobile ? 400 : 560,
            borderRadius: 24,
            overflow: "hidden",
          }}
        >
          <Image
            src="/images/about/aastha.png"
            alt="Aastha — founder of AWM Luxury, Lucknow studio"
            fill
            sizes={isMobile ? "100vw" : "42vw"}
            style={{ objectFit: "cover" }}
          />
          <div className="ph-caption">AASTHA · LKO STUDIO</div>
        </div>
      </section>

      <section
        style={{
          padding: isMobile ? "40px 20px" : "80px 48px",
          background: "var(--ivory-2)",
          borderTop: "1px solid var(--line)",
          borderBottom: "1px solid var(--line)",
        }}
      >
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <div className="eyebrow-gold">The Method</div>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: isMobile ? "1fr" : "repeat(4, 1fr)",
              gap: isMobile ? 32 : 48,
              marginTop: 48,
            }}
          >
            {[
              ["01", "Mood-Board", "A private hour with Aastha. Swatches, jewellery, your story."],
              ["02", "The Trial", "Paid, adjusted on booking. The look is refined on your skin."],
              ["03", "The Day", "Your artist arrives before dawn. We do not rush; we do not run over."],
              ["04", "The Archive", "We photograph for our book, with your blessing only."],
            ].map(([n, t, d]) => (
              <div key={n}>
                <div className="display-lg" style={{ color: "var(--gold-deep)", fontSize: 56 }}>
                  {n}
                </div>
                <div className="display-sm" style={{ marginTop: 12 }}>
                  {t}
                </div>
                <p className="body" style={{ marginTop: 12 }}>
                  {d}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section style={{ padding: isMobile ? "80px 20px" : "140px 48px" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "end",
              marginBottom: 56,
              flexWrap: "wrap",
              gap: 24,
            }}
          >
            <div>
              <div className="eyebrow-gold">The Team</div>
              <h2 className="display-lg" style={{ marginTop: 20 }}>
                Twenty-five <span className="italic">hands.</span>
              </h2>
            </div>
            <p className="body" style={{ maxWidth: 360 }}>
              Each artist trained by the industry&apos;s foremost — Meera Sakhrani, Leena Bhushan, Samaira Sandhu, Parul
              Garg.
            </p>
          </div>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: isMobile ? "repeat(2, 1fr)" : "repeat(4, 1fr)",
              gap: isMobile ? 16 : 24,
            }}
          >
            {[
              ["Aastha", "Founder & Lead"],
              ["Shruti", "Senior Artist"],
              ["Tanu", "Senior Artist"],
              ["Janvi", "Senior Artist"],
              ["Niyati", "Destination"],
              ["Tanvi", "Hair · Drape"],
              ["Rupa", "Styling"],
              ["Zainab", "Junior"],
            ].map(([name, role], i) => (
              <div key={name}>
                <div
                  className={`ph ${i % 3 === 0 ? "ph-dark" : i % 3 === 1 ? "" : "ph-gold"}`}
                  style={{
                    aspectRatio: "3/4",
                    borderRadius: 24,
                  }}
                >
                  <div className="ph-caption">{name.toUpperCase()}</div>
                </div>
                <div style={{ marginTop: 12 }}>
                  <div className="display-sm" style={{ fontSize: 20 }}>
                    {name}
                  </div>
                  <div className="mono" style={{ color: "var(--ink-soft)", marginTop: 4 }}>
                    {role.toUpperCase()}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section
        style={{
          padding: isMobile ? "60px 20px" : "120px 48px",
          background: "var(--ink)",
          color: "var(--ivory)",
        }}
      >
        <div
          style={{
            maxWidth: 1100,
            margin: "0 auto",
            display: "grid",
            gridTemplateColumns: isMobile ? "1fr" : "1fr 1fr",
            gap: 48,
            alignItems: "center",
          }}
        >
          <div>
            <div className="eyebrow" style={{ color: "var(--gold-soft)" }}>
              Press · Recognition
            </div>
            <h2 className="display-lg" style={{ marginTop: 20, color: "var(--ivory)" }}>
              In good company.
            </h2>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24 }}>
            {["WedMeGood Users' Choice", "Vogue Wedding Book", "Brides Today", "Weddingwire.in 4.9★"].map((p) => (
              <div
                key={p}
                style={{
                  padding: "20px 0",
                  borderTop: "1px solid rgba(217,186,127,0.25)",
                  fontFamily: "var(--serif)",
                  fontSize: 20,
                  color: "var(--gold-soft)",
                }}
              >
                {p}
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
