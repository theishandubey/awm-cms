"use client";

import Image from "next/image";
import { useState } from "react";
import { Diamond } from "./ornaments";
import { useIsMobile } from "./use-is-mobile";

const ForbesLogo = ({ h = 28, color = "currentColor" }: { h?: number; color?: string }) => (
  <svg viewBox="0 0 260 70" height={h} style={{ display: "block" }}>
    <text
      x="130"
      y="54"
      textAnchor="middle"
      fontFamily='"Playfair Display", "Didot", "Bodoni 72", "EB Garamond", serif'
      fontSize="62"
      fontWeight="900"
      fontStyle="italic"
      fill={color}
      letterSpacing="-1"
    >
      Forbes
    </text>
  </svg>
);

const HindustanTimesLogo = ({ h = 28, color = "currentColor" }: { h?: number; color?: string }) => (
  <svg viewBox="0 0 360 70" height={h} style={{ display: "block" }}>
    <circle cx="32" cy="35" r="28" fill={color} />
    <text
      x="32"
      y="46"
      textAnchor="middle"
      fontFamily='Georgia, "Times New Roman", serif'
      fontSize="32"
      fontWeight="700"
      fill="var(--ivory)"
      letterSpacing="-1"
    >
      HT
    </text>
    <text
      x="72"
      y="42"
      fontFamily='Georgia, "Times New Roman", serif'
      fontSize="30"
      fontWeight="700"
      fill={color}
      letterSpacing="-0.5"
    >
      Hindustan
    </text>
    <text
      x="72"
      y="64"
      fontFamily='Georgia, "Times New Roman", serif'
      fontSize="20"
      fontWeight="400"
      fontStyle="italic"
      fill={color}
      letterSpacing="4"
    >
      T I M E S
    </text>
  </svg>
);

const TheHinduLogo = ({ h = 28, color = "currentColor" }: { h?: number; color?: string }) => (
  <svg viewBox="0 0 280 70" height={h} style={{ display: "block" }}>
    <text x="10" y="30" fontFamily='"EB Garamond", Georgia, serif' fontSize="22" fontStyle="italic" fontWeight="500" fill={color}>
      The
    </text>
    <text
      x="10"
      y="62"
      fontFamily='Georgia, "Times New Roman", serif'
      fontSize="40"
      fontWeight="900"
      fill={color}
      letterSpacing="2"
    >
      HINDU
    </text>
  </svg>
);

const WedMeGoodLogo = ({ h = 28, color = "currentColor" }: { h?: number; color?: string }) => (
  <svg viewBox="0 0 340 70" height={h} style={{ display: "block" }}>
    <path
      d="M 18,42 C 10,34 10,22 18,18 C 22,16 28,17 30,22 C 32,17 38,16 42,18 C 50,22 50,34 42,42 L 30,54 Z"
      fill="#E5334D"
    />
    <text
      x="58"
      y="48"
      fontFamily='"Poppins", "Nunito", "Montserrat", sans-serif'
      fontSize="36"
      fontWeight="700"
      fill={color}
      letterSpacing="-0.5"
    >
      WedMeGood
    </text>
  </svg>
);

const WeddingWireLogo = ({ h = 28, color = "currentColor" }: { h?: number; color?: string }) => (
  <svg viewBox="0 0 340 70" height={h} style={{ display: "block" }}>
    <circle cx="32" cy="35" r="26" fill="#8B1D4F" />
    <text
      x="32"
      y="45"
      textAnchor="middle"
      fontFamily='"Helvetica Neue", Arial, sans-serif'
      fontSize="26"
      fontWeight="700"
      fill="#fff"
      letterSpacing="-1"
    >
      WW
    </text>
    <text
      x="68"
      y="48"
      fontFamily='"Helvetica Neue", Arial, sans-serif'
      fontSize="32"
      fontWeight="300"
      fill={color}
      letterSpacing="-0.3"
    >
      weddingwire
    </text>
  </svg>
);

type PressEntry = {
  name: string;
  Logo?: ({ h, color }: { h?: number; color?: string }) => React.ReactElement;
  img?: string;
  quote: string;
  year: string;
  h: number;
};

const PRESS: PressEntry[] = [
  { name: "Forbes", Logo: ForbesLogo, quote: "India's quietly influential atelier", year: "2024", h: 36 },
  { name: "Hindustan Times", img: "/images/press/hindustan-times.png", quote: "Lucknow's most requested bridal house", year: "2024", h: 44 },
  { name: "The Hindu", img: "/images/press/the-hindu.png", quote: "Where artistry meets heritage", year: "2023", h: 48 },
  { name: "WedMeGood", img: "/images/press/wed-me-good.svg", quote: "A Top 10 bridal artist of the year", year: "2023", h: 34 },
  { name: "WeddingWire.in", img: "/images/press/weddingwire.svg", quote: "Couple's Choice Award", year: "2022", h: 34 },
];

export function PressStrip() {
  const isMobile = useIsMobile();
  const [hovered, setHovered] = useState<number | null>(null);

  return (
    <section
      style={{
        position: "relative",
        padding: isMobile ? "72px 20px 72px" : "120px 48px 120px",
        background: "linear-gradient(180deg, transparent 0%, var(--ivory-2) 40%, var(--ivory-2) 100%)",
        borderTop: "1px solid var(--line)",
        overflow: "hidden",
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          gap: 12,
          marginBottom: isMobile ? 32 : 44,
        }}
      >
        <div
          style={{
            flex: 1,
            height: 1,
            maxWidth: 120,
            background: "linear-gradient(to right, transparent, var(--gold) 50%, var(--gold))",
          }}
        />
        <Diamond size={6} color="var(--gold-deep)" />
        <div className="mono" style={{ fontSize: 11, letterSpacing: "0.32em", color: "var(--gold-deep)" }}>
          AS SEEN ON
        </div>
        <Diamond size={6} color="var(--gold-deep)" />
        <div
          style={{
            flex: 1,
            height: 1,
            maxWidth: 120,
            background: "linear-gradient(to left, transparent, var(--gold) 50%, var(--gold))",
          }}
        />
      </div>

      <div style={{ textAlign: "center", marginBottom: isMobile ? 48 : 72 }}>
        <div
          style={{
            fontFamily: "var(--serif)",
            fontSize: isMobile ? 26 : 36,
            fontStyle: "italic",
            color: "var(--ink-2)",
            letterSpacing: "-0.01em",
            lineHeight: 1.25,
            maxWidth: 720,
            margin: "0 auto",
          }}
        >
          Told about in the pages that matter.
        </div>
      </div>

      <div
        style={{
          maxWidth: 1280,
          margin: "0 auto",
          display: "grid",
          gridTemplateColumns: isMobile ? "repeat(2, 1fr)" : "repeat(5, 1fr)",
          alignItems: "stretch",
          gap: isMobile ? 32 : 0,
          rowGap: isMobile ? 56 : 0,
        }}
      >
        {PRESS.map((p, i) => {
          const Logo = p.Logo;
          return (
            <div
              key={p.name}
              onMouseEnter={() => setHovered(i)}
              onMouseLeave={() => setHovered(null)}
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "flex-start",
                gap: 20,
                padding: isMobile ? "12px" : "24px 20px",
                borderRight: !isMobile && i < PRESS.length - 1 ? "1px solid var(--line)" : "none",
                transition: "all 0.5s cubic-bezier(.2,.7,.3,1)",
                cursor: "default",
                position: "relative",
              }}
            >
              <div
                style={{
                  height: isMobile ? 52 : 64,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  color: hovered === i ? "var(--ink)" : "var(--ink-soft)",
                  opacity: hovered === i ? 1 : 0.78,
                  filter: hovered === i ? "none" : "grayscale(0.35)",
                  transition: "all 0.5s cubic-bezier(.2,.7,.3,1)",
                  transform: hovered === i ? "translateY(-2px)" : "none",
                }}
              >
                {p.img ? (
                  <Image
                    src={p.img}
                    alt={p.name}
                    width={p.h * 4}
                    height={p.h}
                    style={{ height: p.h, width: "auto", objectFit: "contain" }}
                    unoptimized={p.img.endsWith(".svg")}
                  />
                ) : Logo ? (
                  <Logo h={p.h} />
                ) : null}
              </div>
              <div
                style={{
                  width: hovered === i ? 40 : 16,
                  height: 1,
                  background: hovered === i ? "var(--gold)" : "var(--gold-soft)",
                  opacity: hovered === i ? 1 : 0.5,
                  transition: "all 0.5s cubic-bezier(.2,.7,.3,1)",
                }}
              />
              <div
                style={{
                  fontFamily: "var(--serif)",
                  fontStyle: "italic",
                  fontSize: isMobile ? 13 : 14,
                  color: "var(--ink-soft)",
                  textAlign: "center",
                  maxWidth: 200,
                  lineHeight: 1.45,
                  transition: "color 0.4s",
                }}
              >
                &ldquo;{p.quote}&rdquo;
              </div>
              <div
                className="mono"
                style={{
                  fontSize: 9,
                  letterSpacing: "0.22em",
                  color: "var(--gold-deep)",
                  opacity: hovered === i ? 1 : 0.6,
                  transition: "opacity 0.4s",
                  marginTop: "auto",
                }}
              >
                · {p.year} ·
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
