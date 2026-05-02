"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState, type CSSProperties } from "react";
import { CornerFlourish, Diamond, Medallion } from "@/components/ornaments";
import { ReelsSection } from "@/components/reels-section";
import { useIsMobile } from "@/components/use-is-mobile";

const HERO_SLIDES = [
  {
    src: "/images/hero/banner-1-phone.png",
    srcMobile: "/images/hero/banner-1-ipad.png",
    alt: "AWM bride — signature look",
    caption: "BRIDE · NISHA · JAIPUR 2025",
  },
  {
    src: "/images/hero/banner-2-phone.png",
    srcMobile: "/images/hero/banner-2-ipad.png",
    alt: "AWM bride — second signature",
    caption: "BRIDE · 002",
  },
  {
    src: "/images/hero/banner-3-phone.png",
    srcMobile: "/images/hero/banner-3-ipad.png",
    alt: "AWM bride — third signature",
    caption: "BRIDE · 003",
  },
];

const HeroBridePortrait = ({ isMobile }: { isMobile: boolean }) => {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const id = setInterval(() => setActive((i) => (i + 1) % HERO_SLIDES.length), 8000);
    return () => clearInterval(id);
  }, [paused]);

  return (
    <div style={{ position: "relative", width: "100%", height: "100%" }}>
      <div
        className="ph"
        style={{
          width: "100%",
          height: "100%",
          borderRadius: 24,
          overflow: "hidden",
          position: "relative",
        }}
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
      >
        {HERO_SLIDES.map((slide, i) => (
          <div
            key={slide.src}
            style={{
              position: "absolute",
              inset: 0,
              opacity: i === active ? 1 : 0,
              transition: "opacity 800ms ease-in-out",
            }}
          >
            <Image
              src={isMobile ? slide.srcMobile : slide.src}
              alt={slide.alt}
              fill
              sizes={isMobile ? "100vw" : "55vw"}
              priority={i === 0}
              style={{ objectFit: "cover" }}
            />
          </div>
        ))}

        <div
          style={{
            position: "absolute",
            inset: 0,
            background: "radial-gradient(ellipse at 50% 40%, rgba(251,246,238,0.25), transparent 60%)",
          }}
        />

        <div className="ph-caption" style={{ top: 20, right: 20, bottom: "auto", left: "auto" }}>
          {HERO_SLIDES[active].caption}
        </div>

        <div
          style={{
            position: "absolute",
            bottom: 20,
            right: 20,
            display: "flex",
            gap: 8,
            zIndex: 1,
          }}
        >
          {HERO_SLIDES.map((_, i) => (
            <button
              key={i}
              onClick={() => setActive(i)}
              aria-label={`Show slide ${i + 1}`}
              style={{
                width: 8,
                height: 8,
                borderRadius: "50%",
                border: "none",
                padding: 0,
                cursor: "pointer",
                background: i === active ? "var(--ivory)" : "rgba(251,246,238,0.4)",
                transform: i === active ? "scale(1.3)" : "scale(1)",
                transition: "all 200ms ease",
              }}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

const BrandLogo = ({ name, font, style }: { name: string; font: string; style?: CSSProperties }) => (
  <span
    style={{
      fontFamily: font,
      fontSize: 22,
      letterSpacing: style?.letterSpacing ?? "0.12em",
      fontWeight: style?.fontWeight ?? 400,
      fontStyle: style?.fontStyle ?? "normal",
      textTransform: style?.textTransform ?? "uppercase",
      color: "var(--ink)",
      ...style,
    }}
  >
    {name}
  </span>
);

type BrandEntry = { name: string; img?: string; font?: string; style?: CSSProperties };

const brandLogos: BrandEntry[] = [
  { name: "NARS", img: "/images/brands/nars-cosmetics-logo.png" },
  { name: "Huda Beauty", img: "/images/brands/huda-beauty-logo.png" },
  { name: "Dior", img: "/images/brands/dior-logo.png" },
  { name: "M·A·C", img: "/images/brands/mac-cosmetics-logo.png" },
  { name: "Charlotte Tilbury", img: "/images/brands/charlotte-tilbury-logo.png" },
  { name: "Maybelline", img: "/images/brands/maybelline-logo.png" },
  { name: "L'Oréal", img: "/images/brands/loreal-logo.png" },
  { name: "Sugar", img: "/images/brands/sugar-logo.png" },
  { name: "CHANEL", font: "Helvetica, Arial, sans-serif", style: { fontWeight: 500, letterSpacing: "0.35em", fontSize: 18 } },
  { name: "Kryolan", font: "Georgia, serif", style: { textTransform: "none", fontSize: 22, letterSpacing: "0.08em" } },
  { name: "Bobbi Brown", font: '"EB Garamond", serif', style: { textTransform: "none", fontSize: 24, letterSpacing: "0.02em" } },
  { name: "Forever 52", font: "Helvetica, Arial, sans-serif", style: { fontWeight: 600, letterSpacing: "0.08em" } },
];

const SERVICE_CARDS = [
  { n: "01", title: "The Bride", sub: "Wedding day", price: "from ₹85,000", tag: "SIGNATURE" },
  { n: "02", title: "Engagement", sub: "Sagan & ring", price: "from ₹45,000" },
  { n: "03", title: "Reception", sub: "Evening glamour", price: "from ₹55,000" },
  { n: "04", title: "Haldi", sub: "Morning ritual", price: "from ₹22,000" },
  { n: "05", title: "Mehendi", sub: "The festive hand", price: "from ₹28,000" },
  { n: "06", title: "Sangeet", sub: "The night", price: "from ₹38,000" },
  { n: "07", title: "Party & Guest", sub: "Day-of circle", price: "from ₹12,000" },
  { n: "08", title: "Destination", sub: "Travel with us", price: "on request", tag: "TRAVEL" },
  { n: "09", title: "Bridal Party", sub: "Mother + sisters", price: "bespoke" },
];

function ServiceCard({ s }: { s: (typeof SERVICE_CARDS)[number] }) {
  const router = useRouter();
  return (
    <div
      style={{
        background: "var(--ivory)",
        padding: 32,
        position: "relative",
        minHeight: 220,
        cursor: "pointer",
        transition: "all 0.5s cubic-bezier(.2,.7,.3,1)",
        borderRadius: 32,
        border: "1px solid var(--line)",
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.background = "var(--ink)";
        e.currentTarget.style.transform = "translateY(-4px)";
        e.currentTarget.style.boxShadow = "0 16px 48px rgba(26,20,16,0.18)";
        e.currentTarget.querySelectorAll<HTMLElement>("[data-flip]").forEach((el) => (el.style.color = "var(--ivory)"));
        e.currentTarget
          .querySelectorAll<HTMLElement>("[data-flip-soft]")
          .forEach((el) => (el.style.color = "var(--gold-soft)"));
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.background = "var(--ivory)";
        e.currentTarget.style.transform = "translateY(0)";
        e.currentTarget.style.boxShadow = "none";
        e.currentTarget.querySelectorAll<HTMLElement>("[data-flip]").forEach((el) => (el.style.color = "var(--ink)"));
        e.currentTarget
          .querySelectorAll<HTMLElement>("[data-flip-soft]")
          .forEach((el) => (el.style.color = "var(--ink-soft)"));
      }}
      onClick={() => router.push("/services")}
    >
      {s.tag && (
        <div className="mono" style={{ position: "absolute", top: 20, right: 20, color: "var(--gold-deep)", fontSize: 9 }}>
          ◆ {s.tag}
        </div>
      )}
      <div className="mono" data-flip-soft style={{ transition: "color 0.3s", color: "var(--ink-soft)" }}>
        {s.n}
      </div>
      <div style={{ marginTop: 24 }}>
        <div className="display-sm" data-flip style={{ transition: "color 0.3s" }}>
          {s.title}
        </div>
        <div
          className="italic"
          data-flip-soft
          style={{ fontFamily: "var(--serif)", fontSize: 18, transition: "color 0.3s", color: "var(--ink-soft)", marginTop: 4 }}
        >
          {s.sub}
        </div>
      </div>
      <div className="mono" data-flip-soft style={{ position: "absolute", bottom: 28, left: 32, transition: "color 0.3s", color: "var(--ink-soft)" }}>
        {s.price}
      </div>
      <div
        style={{
          position: "absolute",
          bottom: 28,
          right: 32,
          width: 28,
          height: 28,
          border: "1px solid currentColor",
          borderRadius: "50%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
        data-flip
      >
        →
      </div>
    </div>
  );
}

export function Home() {
  const isMobile = useIsMobile();
  const isTablet = useIsMobile(1280) && !isMobile;
  const singleCol = isMobile || isTablet;
  const router = useRouter();

  return (
    <div>
      {/* HERO */}
      <section
        style={{
          minHeight: "100vh",
          position: "relative",
          padding: isMobile ? "100px 20px 40px" : isTablet ? "132px 32px 48px" : "132px 48px 48px",
          display: "grid",
          gridTemplateColumns: singleCol ? "1fr" : "1fr 1.1fr",
          gap: singleCol ? 40 : 48,
          alignItems: "center",
        }}
      >
        <div style={{ order: singleCol ? 2 : 1 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 28 }}>
            <Diamond size={6} color="var(--gold)" />
            <span className="eyebrow-gold">Luxury Bridal Atelier · Est. 2014</span>
          </div>

          <h1 className="display-xl" style={{ color: "var(--ink)" }}>
            The bride
            <br />
            <span className="italic" style={{ color: "var(--gold-deep)" }}>
              of a
            </span>{" "}
            lifetime.
          </h1>

          <div style={{ maxWidth: 460, marginTop: 32 }}>
            <p className="body-lg">
              An atelier devoted to the singular woman on her singular day — personalised mood-boarding, a team of
              twenty-five artists, and the uncompromising hand of Aastha.
            </p>
          </div>

          <div style={{ display: "flex", gap: 16, marginTop: 40, flexWrap: "wrap" }}>
            <button className="btn" onClick={() => router.push("/contact")}>
              Reserve a Date
            </button>
            <button className="btn btn-ghost" onClick={() => router.push("/moodboard")}>
              Begin Mood Board →
            </button>
          </div>

          <div
            style={{
              display: "flex",
              gap: isMobile ? 24 : 48,
              marginTop: 72,
              paddingTop: 32,
              borderTop: "1px solid var(--line)",
            }}
          >
            {[
              ["500+", "Brides dressed"],
              ["25", "Celebrity artists"],
              ["11 yrs", "In practice"],
              ["4.9★", "137 reviews"],
            ].map(([n, l]) => (
              <div key={l}>
                <div className="display-sm" style={{ color: "var(--ink)" }}>
                  {n}
                </div>
                <div className="mono" style={{ color: "var(--ink-soft)", marginTop: 6 }}>
                  {l.toUpperCase()}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div
          style={{
            order: singleCol ? 1 : 2,
            width: "100%",
            aspectRatio: isMobile ? "4167 / 8534" : "3000 / 2500",
          }}
        >
          <HeroBridePortrait key={isMobile ? "mobile" : "desktop"} isMobile={isMobile} />
        </div>
      </section>

      {/* MARQUEE */}
      <div
        style={{
          padding: "36px 0",
          borderTop: "1px solid var(--line)",
          borderBottom: "1px solid var(--line)",
          background: "var(--ivory-2)",
          overflow: "hidden",
        }}
      >
        <div
          className="mono"
          style={{
            textAlign: "center",
            color: "var(--gold-deep)",
            marginBottom: 20,
            fontSize: 10,
            letterSpacing: "0.3em",
          }}
        >
          ◆ THE PRODUCTS WE USE ◆
        </div>
        <div className="marquee">
          <div className="marquee-track" style={{ gap: 72, alignItems: "center" }}>
            {[...brandLogos, ...brandLogos, ...brandLogos].map((b, i) => (
              <span key={i} style={{ display: "inline-flex", alignItems: "center", gap: 72 }}>
                {b.img ? (
                  <Image
                    src={b.img}
                    alt={b.name}
                    width={140}
                    height={40}
                    style={{ height: 32, width: "auto", objectFit: "contain" }}
                  />
                ) : (
                  <BrandLogo name={b.name} font={b.font ?? "serif"} style={b.style} />
                )}
                <span style={{ color: "var(--gold)", opacity: 0.6 }}>◆</span>
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* PHILOSOPHY */}
      <section style={{ padding: isMobile ? "80px 20px" : "160px 48px", position: "relative" }}>
        <div
          style={{
            maxWidth: 1200,
            margin: "0 auto",
            display: "grid",
            gridTemplateColumns: isMobile ? "1fr" : "1fr 1.5fr",
            gap: isMobile ? 40 : 120,
            alignItems: "start",
          }}
        >
          <div style={{ position: isMobile ? "relative" : "sticky", top: 120 }}>
            <div className="eyebrow-gold" style={{ marginBottom: 24 }}>
              The House
            </div>
            <CornerFlourish size={48} color="var(--gold-deep)" />
          </div>
          <div>
            <h2 className="display-lg" style={{ color: "var(--ink)" }}>
              We do not do makeup.
              <br />
              <span className="italic" style={{ color: "var(--gold-deep)" }}>
                We make heirlooms
              </span>{" "}
              of moments.
            </h2>
            <p className="body-lg" style={{ marginTop: 40, maxWidth: 640 }}>
              Every bride begins with a mood-board — a private session with Aastha where fabric swatches, heirloom
              jewellery, and the quiet specifics of your story are translated into a visual language. From that
              language, your looks are drawn.
            </p>
            <p className="body-lg" style={{ marginTop: 20, maxWidth: 640 }}>
              Only then do our artists lift a brush. Twenty-five of them, each trained by the industry&apos;s foremost —
              Meera Sakhrani, Leena Bhushan, Samaira Sandhu, Parul Garg — deployed in cities across India and wherever
              your celebration calls.
            </p>
            <div style={{ marginTop: 48 }}>
              <Link href="/about" className="btn-text">
                Read our philosophy
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* SIGNATURES */}
      <section style={{ padding: isMobile ? "60px 20px" : "120px 48px", background: "var(--ivory-2)" }}>
        <div style={{ maxWidth: 1400, margin: "0 auto" }}>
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
              <div className="eyebrow-gold">Signatures</div>
              <h2 className="display-lg" style={{ marginTop: 20 }}>
                Seven occasions,
                <br />
                <span className="italic">one studio.</span>
              </h2>
            </div>
            <div className="mono" style={{ color: "var(--ink-soft)", maxWidth: 280 }}>
              Each service includes Aastha&apos;s mood-board session, a paid trial (adjusted on booking), and
              on-location attendance.
            </div>
          </div>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: isMobile ? "1fr" : "repeat(3, 1fr)",
              gap: 16,
            }}
          >
            {SERVICE_CARDS.map((s) => (
              <ServiceCard key={s.n} s={s} />
            ))}
          </div>
        </div>
      </section>

      {/* PORTFOLIO STRIP */}
      <section style={{ padding: isMobile ? "80px 0 40px" : "160px 0 80px" }}>
        <div style={{ padding: isMobile ? "0 20px" : "0 48px", marginBottom: 56 }}>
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
              <div className="eyebrow-gold">The Archive</div>
              <h2 className="display-lg" style={{ marginTop: 20 }}>
                Brides,
                <br />
                <span className="italic">remembered.</span>
              </h2>
            </div>
            <Link href="/portfolio" className="btn-text">
              View full archive →
            </Link>
          </div>
        </div>

        <div
          style={{ display: "flex", gap: 16, overflowX: "auto", padding: isMobile ? "0 20px" : "0 48px" }}
          className="hidden-scroll"
        >
          {[
            { name: "Meera", sub: "Royal Red · Jaipur", cls: "ph-dark", img: "/images/portfolio/bento-1.jpg" },
            { name: "Ananya", sub: "Ivory Whisper · Goa", cls: "", img: "/images/portfolio/bento-2.jpg" },
            { name: "Riya", sub: "Emerald Heirloom · LKO", cls: "ph-gold", img: "/images/portfolio/bento-3.jpg" },
            { name: "Priya", sub: "Sindoori · Delhi", cls: "", img: "/images/portfolio/bento-4.jpg" },
            { name: "Nisha", sub: "Champagne · Udaipur", cls: "ph-dark", img: "/images/portfolio/bento-5.jpg" },
            { name: "Tanvi", sub: "Rose Oud · Hyderabad", cls: "", img: "/images/portfolio/bento-6.jpg" },
          ].map(({ name, sub, cls, img }, i) => (
            <div key={name} style={{ flex: "0 0 auto", width: isMobile ? 240 : 340 }}>
              <div
                className={`ph ${cls}`}
                style={{
                  width: "100%",
                  height: isMobile ? 320 : 460,
                  borderRadius: 24,
                  position: "relative",
                }}
              >
                <Image
                  src={img}
                  alt={`${name} — ${sub}`}
                  fill
                  sizes={isMobile ? "240px" : "340px"}
                  style={{ objectFit: "cover" }}
                />
                <div className="ph-caption">N° {String(i + 1).padStart(3, "0")}</div>
              </div>
              <div style={{ marginTop: 16, display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
                <div>
                  <div className="display-sm" style={{ fontSize: 24 }}>
                    {name}
                  </div>
                  <div className="mono" style={{ color: "var(--ink-soft)", marginTop: 4 }}>
                    {sub.toUpperCase()}
                  </div>
                </div>
                <div style={{ color: "var(--gold-deep)" }}>◆</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <ReelsSection variant="compact" />

      {/* TESTIMONIAL */}
      <section
        style={{
          padding: isMobile ? "80px 20px" : "160px 48px",
          background: "var(--ink)",
          color: "var(--ivory)",
          position: "relative",
          overflow: "hidden",
        }}
      >
        <div style={{ maxWidth: 1100, margin: "0 auto", position: "relative" }}>
          <div className="eyebrow" style={{ color: "var(--gold-soft)" }}>
            Voices
          </div>
          <div
            style={{
              marginTop: 40,
              display: "grid",
              gridTemplateColumns: isMobile ? "1fr" : "1fr auto",
              gap: 48,
              alignItems: "end",
            }}
          >
            <div>
              <div
                style={{
                  fontFamily: "var(--serif)",
                  fontSize: isMobile ? 32 : 48,
                  lineHeight: 1.2,
                  fontStyle: "italic",
                  color: "var(--ivory)",
                }}
              >
                &ldquo;I booked Aastha and team AWM from the United States for my bridal, reception and sangeet. Hands
                down the best in Lucknow — a team that treats your day as their own.&rdquo;
              </div>
              <div style={{ marginTop: 40, display: "flex", gap: 16, alignItems: "center" }}>
                <div className="ph ph-gold" style={{ width: 56, height: 56, borderRadius: "50%" }} />
                <div>
                  <div style={{ fontFamily: "var(--serif)", fontSize: 22 }}>Niyati S.</div>
                  <div className="mono" style={{ color: "var(--gold-soft)" }}>
                    DESTINATION BRIDE · 2024
                  </div>
                </div>
              </div>
            </div>
            <div style={{ display: "flex", gap: 12, alignSelf: isMobile ? "start" : "end" }}>
              <div
                style={{
                  width: 44,
                  height: 44,
                  border: "1px solid rgba(217,186,127,0.4)",
                  borderRadius: "50%",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  color: "var(--gold-soft)",
                  cursor: "pointer",
                }}
              >
                ←
              </div>
              <div
                style={{
                  width: 44,
                  height: 44,
                  border: "1px solid var(--gold)",
                  background: "var(--gold)",
                  color: "var(--ink)",
                  borderRadius: "50%",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  cursor: "pointer",
                }}
              >
                →
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CLOSING CTA */}
      <section style={{ padding: isMobile ? "80px 20px" : "140px 48px", textAlign: "center" }}>
        <div style={{ maxWidth: 760, margin: "0 auto" }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 20, marginBottom: 40, color: "var(--gold-deep)" }}>
            <div style={{ flex: 1, height: 1, background: "linear-gradient(to right, transparent, var(--gold) 30%, var(--gold) 70%, transparent)", maxWidth: 120 }} />
            <Medallion size={32} color="var(--gold-deep)" />
            <div style={{ flex: 1, height: 1, background: "linear-gradient(to right, transparent, var(--gold) 30%, var(--gold) 70%, transparent)", maxWidth: 120 }} />
          </div>
          <h2 className="display-lg">
            Your date
            <br />
            <span className="italic" style={{ color: "var(--gold-deep)" }}>
              is waiting.
            </span>
          </h2>
          <p className="body-lg" style={{ maxWidth: 520, margin: "32px auto 0" }}>
            Dates close quickly in wedding season. A short inquiry tells us where to begin.
          </p>
          <div style={{ marginTop: 48, display: "flex", gap: 16, justifyContent: "center", flexWrap: "wrap" }}>
            <button className="btn" onClick={() => router.push("/contact")}>
              Begin Booking
            </button>
            <button className="btn btn-ghost" onClick={() => router.push("/moodboard")}>
              Try the Mood Board
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
