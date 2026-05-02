"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { Diamond } from "./ornaments";
import { useIsMobile } from "./use-is-mobile";

export const REELS = [
  {
    id: "01",
    handle: "@awm_makeovers",
    url: "https://instagram.com/awm_makeovers",
    title: "Priya, before the baraat",
    caption: "A quiet moment before a very loud day.",
    cls: "ph-rose",
    cover: "/images/portfolio/bento-7.jpg",
    video: "/videos/reels/reel-01.mp4",
    duration: "0:47",
    views: "284K",
    cat: "BRIDAL",
  },
  {
    id: "02",
    handle: "@awm_makeovers",
    url: "https://instagram.com/awm_makeovers",
    title: "The first stroke",
    caption: "Foundation, on unblended skin. Watch.",
    cls: "ph-maroon",
    cover: "/images/portfolio/bento-8.jpg",
    video: "/videos/reels/reel-02.mp4",
    duration: "0:23",
    views: "1.2M",
    cat: "TECHNIQUE",
  },
  {
    id: "03",
    handle: "@awm_makeovers",
    url: "https://instagram.com/awm_makeovers",
    title: "Jaipur, at dawn",
    caption: "Destination brief: City Palace courtyard.",
    cls: "ph-dune",
    cover: "/images/portfolio/look-10.jpg",
    video: "/videos/reels/reel-03.mp4",
    duration: "1:12",
    views: "412K",
    cat: "DESTINATION",
  },
  {
    id: "04",
    handle: "@awm_makeovers",
    url: "https://instagram.com/awm_makeovers",
    title: "The reveal",
    caption: "When the bride sees herself, we stop talking.",
    cls: "ph-gold",
    cover: "/images/portfolio/look-11.jpg",
    video: "/videos/reels/reel-04.mp4",
    duration: "0:38",
    views: "896K",
    cat: "MOMENTS",
  },
  {
    id: "05",
    handle: "@awm_makeovers",
    url: "https://instagram.com/awm_makeovers",
    title: "Sangeet setup",
    caption: "Five looks. One morning. Backstage.",
    cls: "ph-ink",
    cover: "/images/portfolio/look-12.jpg",
    video: "/videos/reels/reel-05.mp4",
    duration: "1:05",
    views: "521K",
    cat: "BACKSTAGE",
  },
  {
    id: "06",
    handle: "@awm_makeovers",
    url: "https://instagram.com/awm_makeovers",
    title: "Polki, up close",
    caption: "Heirloom, set for Ananya.",
    cls: "ph-rose",
    cover: "/images/portfolio/look-13.jpg",
    video: "/videos/reels/reel-06.mp4",
    duration: "0:19",
    views: "733K",
    cat: "DETAIL",
  },
];

const PlayGlyph = ({ size = 18, color = "currentColor" }: { size?: number; color?: string }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill={color} style={{ display: "block" }}>
    <path d="M 6 4 L 20 12 L 6 20 Z" />
  </svg>
);

function ReelTile({
  r,
  mobile = false,
  onEnded,
}: {
  r: (typeof REELS)[number];
  mobile?: boolean;
  onEnded?: () => void;
}) {
  const [hovered, setHovered] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const el = videoRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.play().catch(() => {});
        } else {
          el.pause();
        }
      },
      { threshold: mobile ? 0.6 : 0.25 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [mobile]);

  return (
    <a
      href={r.url}
      target="_blank"
      rel="noopener noreferrer"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        display: "block",
        textDecoration: "none",
        color: "inherit",
        position: "relative",
        aspectRatio: "9 / 16",
        overflow: "hidden",
        borderRadius: 14,
        background: "var(--ink-2)",
        border: "1px solid rgba(217,186,127,0.18)",
        transition: "all 0.5s cubic-bezier(.2,.7,.3,1)",
        transform: hovered ? "translateY(-6px)" : "translateY(0)",
        boxShadow: hovered
          ? "0 24px 48px -20px rgba(0,0,0,0.55), 0 0 0 1px rgba(217,186,127,0.35) inset"
          : "0 12px 32px -18px rgba(0,0,0,0.35)",
      }}
    >
      <div
        className={`ph ${r.cls}`}
        style={{
          position: "absolute",
          inset: 0,
          transform: hovered ? "scale(1.06)" : "scale(1)",
          transition: "transform 0.8s cubic-bezier(.2,.7,.3,1)",
        }}
      >
        <video
          ref={videoRef}
          src={r.video}
          poster={r.cover}
          muted
          loop={!mobile}
          onEnded={onEnded}
          playsInline
          preload="metadata"
          aria-label={r.title}
          style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover" }}
        />
        <div className="ph-caption">N° {r.id}</div>
      </div>

      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          height: 110,
          background: "linear-gradient(180deg, rgba(10,8,6,0.65), transparent)",
          pointerEvents: "none",
        }}
      />
      <div style={{ position: "absolute", top: 12, left: 12, display: "flex", gap: 8, alignItems: "center" }}>
        <div
          style={{
            padding: "4px 10px",
            background: "rgba(251,246,238,0.94)",
            fontFamily: "var(--mono)",
            fontSize: 9,
            letterSpacing: "0.14em",
            color: "var(--ink)",
            borderRadius: 999,
          }}
        >
          {r.cat}
        </div>
      </div>
      <div
        style={{
          position: "absolute",
          top: 12,
          right: 12,
          padding: "4px 10px",
          background: "rgba(10,8,6,0.6)",
          backdropFilter: "blur(6px)",
          WebkitBackdropFilter: "blur(6px)",
          fontFamily: "var(--mono)",
          fontSize: 9,
          letterSpacing: "0.12em",
          color: "var(--ivory)",
          borderRadius: 999,
          display: "flex",
          alignItems: "center",
          gap: 6,
        }}
      >
        <div style={{ width: 5, height: 5, borderRadius: "50%", background: "#E5334D" }} />
        REEL · {r.duration}
      </div>

      <div
        style={{
          position: "absolute",
          inset: 0,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          pointerEvents: "none",
        }}
      >
        <div
          style={{
            width: hovered ? 72 : 64,
            height: hovered ? 72 : 64,
            borderRadius: "50%",
            background: hovered ? "var(--gold)" : "rgba(251,246,238,0.92)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            boxShadow: "0 8px 24px rgba(0,0,0,0.35)",
            transition: "all 0.5s cubic-bezier(.2,.7,.3,1)",
            paddingLeft: 4,
          }}
        >
          <PlayGlyph size={22} color="var(--ink)" />
        </div>
      </div>

      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          bottom: 0,
          padding: "72px 16px 16px",
          background: "linear-gradient(0deg, rgba(10,8,6,0.92) 20%, rgba(10,8,6,0.6) 60%, transparent)",
          color: "var(--ivory)",
        }}
      >
        <div style={{ fontFamily: "var(--serif)", fontSize: 19, lineHeight: 1.2, marginBottom: 6, fontWeight: 500 }}>
          {r.title}
        </div>
        <div
          style={{
            fontFamily: "var(--serif)",
            fontStyle: "italic",
            fontSize: 13,
            color: "rgba(251,246,238,0.72)",
            lineHeight: 1.35,
            marginBottom: 14,
          }}
        >
          &ldquo;{r.caption}&rdquo;
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div className="mono" style={{ fontSize: 9, letterSpacing: "0.14em", color: "var(--gold-soft)" }}>
            {r.handle}
          </div>
          <div className="mono" style={{ fontSize: 9, letterSpacing: "0.14em", color: "rgba(251,246,238,0.55)" }}>
            {r.views} VIEWS
          </div>
        </div>
      </div>
    </a>
  );
}

export function ReelsSection({ variant = "full" }: { variant?: "full" | "compact" }) {
  const isMobile = useIsMobile();
  const compact = variant === "compact";
  const reelsToShow = compact ? REELS.slice(0, 3) : REELS;
  const [ctaHover, setCtaHover] = useState(false);
  const tileRefs = useRef<Array<HTMLDivElement | null>>([]);

  const advanceFrom = (idx: number) => {
    const next = tileRefs.current[(idx + 1) % reelsToShow.length];
    if (next) {
      next.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
    }
  };

  return (
    <section
      style={{
        position: "relative",
        padding: compact
          ? isMobile
            ? "60px 20px 72px"
            : "100px 48px 110px"
          : isMobile
          ? "72px 20px 96px"
          : "120px 48px 140px",
        background: "linear-gradient(180deg, var(--ink-2) 0%, var(--ink) 100%)",
        color: "var(--ivory)",
        overflow: "hidden",
      }}
    >
      <div
        style={{
          position: "absolute",
          top: -180,
          right: -180,
          width: 480,
          height: 480,
          background: "radial-gradient(circle, rgba(217,186,127,0.08), transparent 60%)",
          pointerEvents: "none",
        }}
      />
      <div
        style={{
          position: "absolute",
          bottom: -160,
          left: -160,
          width: 420,
          height: 420,
          background: "radial-gradient(circle, rgba(107,31,46,0.14), transparent 60%)",
          pointerEvents: "none",
        }}
      />

      <div style={{ position: "relative", maxWidth: 1400, margin: "0 auto" }}>
        <div
          style={{
            display: "flex",
            alignItems: "end",
            justifyContent: "space-between",
            flexWrap: "wrap",
            gap: 24,
            marginBottom: isMobile ? 40 : 64,
          }}
        >
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 20 }}>
              <div style={{ width: 28, height: 1, background: "var(--gold-soft)" }} />
              <Diamond size={5} color="var(--gold-soft)" />
              <div className="mono" style={{ fontSize: 11, letterSpacing: "0.3em", color: "var(--gold-soft)" }}>
                {compact ? "FROM THE FEED" : "THE ARCHIVE · IN MOTION"}
              </div>
            </div>
            <h2
              style={{
                fontFamily: "var(--serif)",
                fontSize: isMobile ? 44 : compact ? 72 : 88,
                lineHeight: 0.95,
                letterSpacing: "-0.02em",
                margin: 0,
              }}
            >
              {compact ? (
                <>
                  Watch the
                  <br />
                  <span style={{ fontStyle: "italic", color: "var(--gold-soft)" }}>studio.</span>
                </>
              ) : (
                <>
                  Moments,
                  <br />
                  <span style={{ fontStyle: "italic", color: "var(--gold-soft)" }}>moving.</span>
                </>
              )}
            </h2>
            <p
              style={{
                fontFamily: "var(--serif)",
                fontStyle: "italic",
                fontSize: isMobile ? 17 : 20,
                color: "rgba(251,246,238,0.72)",
                marginTop: 20,
                maxWidth: 520,
                lineHeight: 1.5,
              }}
            >
              {compact
                ? "Three favourites from this week. Tap any to watch on Instagram — or see the full reel."
                : "Short films from the studio — reveals, technique, backstage. Tap any to watch on Instagram."}
            </p>
          </div>
          {compact ? (
            <Link
              href="/portfolio"
              onMouseEnter={() => setCtaHover(true)}
              onMouseLeave={() => setCtaHover(false)}
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 10,
                padding: "14px 28px",
                borderRadius: 999,
                border: ctaHover ? "1px solid var(--gold)" : "1px solid rgba(217,186,127,0.4)",
                background: ctaHover ? "var(--gold)" : "transparent",
                color: ctaHover ? "var(--ink)" : "var(--gold-soft)",
                fontFamily: "var(--sans)",
                fontSize: 11,
                letterSpacing: "0.2em",
                textTransform: "uppercase",
                cursor: "pointer",
                textDecoration: "none",
                transition: "all 0.45s cubic-bezier(.2,.7,.3,1)",
              }}
            >
              See all reels →
            </Link>
          ) : (
            <a
              href="https://instagram.com/awm_makeovers"
              target="_blank"
              rel="noopener noreferrer"
              onMouseEnter={() => setCtaHover(true)}
              onMouseLeave={() => setCtaHover(false)}
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 10,
                padding: "14px 28px",
                borderRadius: 999,
                border: ctaHover ? "1px solid var(--gold)" : "1px solid rgba(217,186,127,0.4)",
                background: ctaHover ? "var(--gold)" : "transparent",
                color: ctaHover ? "var(--ink)" : "var(--gold-soft)",
                fontFamily: "var(--sans)",
                fontSize: 11,
                letterSpacing: "0.2em",
                textTransform: "uppercase",
                textDecoration: "none",
                transition: "all 0.45s cubic-bezier(.2,.7,.3,1)",
                cursor: "pointer",
              }}
            >
              Follow on Instagram →
            </a>
          )}
        </div>

        {isMobile ? (
          <div
            className="hidden-scroll"
            style={{
              display: "flex",
              gap: 16,
              overflowX: "auto",
              scrollSnapType: "x mandatory",
              scrollBehavior: "smooth",
              WebkitOverflowScrolling: "touch",
              paddingBottom: 16,
            }}
          >
            {reelsToShow.map((r, i) => (
              <div
                key={r.id}
                ref={(el) => {
                  tileRefs.current[i] = el;
                }}
                style={{ flex: "0 0 100%", scrollSnapAlign: "center" }}
              >
                <ReelTile r={r} mobile onEnded={() => advanceFrom(i)} />
              </div>
            ))}
          </div>
        ) : (
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(3, 1fr)",
              gap: 20,
            }}
          >
            {reelsToShow.map((r) => (
              <ReelTile key={r.id} r={r} />
            ))}
          </div>
        )}

        <div
          style={{
            marginTop: isMobile ? 40 : 64,
            paddingTop: 28,
            borderTop: "1px dashed rgba(217,186,127,0.22)",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            flexWrap: "wrap",
            gap: 16,
          }}
        >
          <div className="mono" style={{ fontSize: 10, letterSpacing: "0.22em", color: "rgba(251,246,238,0.5)" }}>
            {compact
              ? `03 OF ${REELS.length.toString().padStart(3, "0")}+ REELS · A SAMPLE`
              : `${REELS.length.toString().padStart(3, "0")} OF 240+ REELS · UPDATED WEEKLY`}
          </div>
          <div style={{ fontFamily: "var(--serif)", fontStyle: "italic", fontSize: 15, color: "var(--gold-soft)" }}>
            @awm_makeovers · 84.2K followers
          </div>
        </div>
      </div>
    </section>
  );
}
