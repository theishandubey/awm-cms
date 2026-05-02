"use client";

import { useRouter } from "next/navigation";
import { useState, type ComponentType } from "react";
import { Diamond } from "@/components/ornaments";
import { useIsMobile } from "@/components/use-is-mobile";

type Stage = {
  n: string;
  roman: string;
  chapter: string;
  chapterMeaning: string;
  title: string;
  body: string;
  meta: string;
  duration: string;
  outcome: string;
  details: string[];
  Icon: ComponentType;
};

const Icon01 = () => (
  <svg viewBox="0 0 120 100" width="100%" height="100%">
    <g stroke="currentColor" strokeWidth="1.2" fill="none">
      <ellipse cx="60" cy="20" rx="28" ry="9" />
      <path d="M 32 20 L 60 4 L 88 20" />
      <ellipse cx="28" cy="26" rx="13" ry="5" />
      <ellipse cx="92" cy="26" rx="13" ry="5" />
      <rect x="20" y="30" width="80" height="52" rx="3" />
      <rect x="26" y="36" width="68" height="42" rx="2" />
      <path d="M 32 52 Q 32 42, 42 42 Q 52 42, 52 52" />
      <path d="M 68 52 Q 68 42, 78 42 Q 88 42, 88 52" />
      <path d="M 42 62 Q 50 68, 58 62" />
      <path d="M 62 62 Q 70 68, 78 62" />
    </g>
  </svg>
);

const Icon02 = () => (
  <svg viewBox="0 0 120 100" width="100%" height="100%">
    <g stroke="currentColor" strokeWidth="1.2" fill="none">
      <ellipse cx="44" cy="42" rx="30" ry="24" />
      <ellipse cx="44" cy="42" rx="24" ry="18" />
      <ellipse cx="44" cy="42" rx="18" ry="13" />
      <rect x="42" y="64" width="4" height="16" />
      <rect x="36" y="80" width="16" height="3" />
    </g>
    <g stroke="currentColor" strokeWidth="1.2" fill="none">
      <rect x="78" y="34" width="30" height="42" rx="3" />
      <circle cx="86" cy="44" r="3" />
      <circle cx="100" cy="44" r="3" />
      <circle cx="86" cy="58" r="3" />
      <circle cx="100" cy="58" r="3" />
      <circle cx="86" cy="70" r="3" />
      <circle cx="100" cy="70" r="3" />
    </g>
  </svg>
);

const Icon03 = () => (
  <svg viewBox="0 0 120 100" width="100%" height="100%">
    <g stroke="currentColor" strokeWidth="1.2" fill="none">
      <rect x="14" y="20" width="58" height="64" rx="2" />
      <rect x="20" y="26" width="20" height="26" />
      <rect x="44" y="26" width="22" height="16" />
      <rect x="44" y="46" width="22" height="16" />
      <rect x="20" y="56" width="46" height="22" />
      <circle cx="30" cy="72" r="2" />
    </g>
    <g stroke="currentColor" strokeWidth="1.2" fill="none">
      <path d="M 82 20 Q 96 10, 108 20 L 108 82 L 82 82 Z" />
      <line x1="88" y1="40" x2="102" y2="40" />
      <line x1="88" y1="50" x2="102" y2="50" />
      <line x1="88" y1="60" x2="100" y2="60" />
      <circle cx="95" cy="28" r="3" fill="currentColor" opacity="0.2" />
    </g>
  </svg>
);

const Icon04 = () => (
  <svg viewBox="0 0 120 100" width="100%" height="100%">
    <g stroke="currentColor" strokeWidth="1.2" fill="none">
      <ellipse cx="50" cy="46" rx="26" ry="34" />
      <path d="M 30 38 Q 50 30, 70 38" />
      <path d="M 34 50 Q 38 46, 44 50" />
      <path d="M 56 50 Q 60 46, 66 50" />
      <circle cx="40" cy="52" r="1.5" fill="currentColor" />
      <circle cx="60" cy="52" r="1.5" fill="currentColor" />
      <path d="M 42 66 Q 50 72, 58 66" />
      <path d="M 50 54 L 48 60 L 52 60 Z" />
    </g>
    <g stroke="currentColor" strokeWidth="1.2" fill="none">
      <rect x="84" y="40" width="24" height="3" rx="1" />
      <line x1="87" y1="40" x2="87" y2="32" />
      <line x1="91" y1="40" x2="91" y2="34" />
      <line x1="95" y1="40" x2="95" y2="30" />
      <line x1="99" y1="40" x2="99" y2="34" />
      <line x1="103" y1="40" x2="103" y2="32" />
      <rect x="86" y="60" width="20" height="20" rx="2" />
      <circle cx="96" cy="70" r="5" fill="currentColor" opacity="0.15" />
    </g>
  </svg>
);

const Icon05 = () => (
  <svg viewBox="0 0 120 100" width="100%" height="100%">
    <g stroke="currentColor" strokeWidth="1.2" fill="none">
      <rect x="22" y="40" width="14" height="44" rx="2" />
      <rect x="24" y="42" width="10" height="38" fill="currentColor" opacity="0.15" />
      <ellipse cx="29" cy="40" rx="7" ry="2.5" fill="currentColor" opacity="0.4" />
      <path d="M 22 46 L 18 48 L 18 60 L 22 62" />
    </g>
    <g stroke="currentColor" strokeWidth="1.2" fill="none">
      <circle cx="64" cy="58" r="18" />
      <path d="M 50 58 Q 64 50, 78 58" />
      <circle cx="58" cy="58" r="1.5" fill="currentColor" />
      <circle cx="70" cy="58" r="1.5" fill="currentColor" />
      <path d="M 56 66 Q 64 70, 72 66" />
      <path d="M 46 52 Q 46 42, 56 40 Q 64 36, 72 40 Q 82 42, 82 52" />
    </g>
    <g stroke="currentColor" strokeWidth="1.2" fill="none" opacity="0.7">
      <circle cx="100" cy="58" r="8" />
      <path d="M 96 58 L 99 61 L 104 55" />
    </g>
  </svg>
);

const Icon06 = () => (
  <svg viewBox="0 0 120 100" width="100%" height="100%">
    <g stroke="currentColor" strokeWidth="1.2" fill="none">
      <circle cx="36" cy="50" r="20" />
      <path d="M 36 30 L 36 70 M 16 50 L 56 50" opacity="0.3" />
      <path d="M 36 34 L 38 48 L 50 48" strokeLinecap="round" strokeLinejoin="round" />
    </g>
    <g stroke="currentColor" strokeWidth="1.2" fill="none">
      <path
        d="M 70 40 Q 78 28, 90 32 Q 102 28, 110 40 Q 108 52, 90 64 Q 72 52, 70 40 Z"
        fill="currentColor"
        fillOpacity="0.08"
      />
      <path d="M 78 42 L 86 50 L 78 58" />
      <path d="M 102 42 L 94 50 L 102 58" />
      <circle cx="90" cy="50" r="2" fill="currentColor" />
    </g>
  </svg>
);

const STAGES: Stage[] = [
  {
    n: "01",
    roman: "I",
    chapter: "Aarambh",
    chapterMeaning: "the beginning",
    title: "Enquiry & Personal Consultation",
    body:
      "Your bridal journey begins with an initial enquiry. We create a customized bridal makeup and hair package tailored to your city, wedding events, and unique vision. Every consultation is designed to understand your personality and ensure a stress-free, luxury bridal experience from start to finish.",
    meta: "Movement one",
    duration: "30 minutes · complimentary",
    outcome: "A package shaped around your calendar",
    details: [
      "A private call, unhurried and without obligation",
      "Your city, your dates, your family",
      "The first quiet read of your aesthetic",
    ],
    Icon: Icon01,
  },
  {
    n: "02",
    roman: "II",
    chapter: "Samvaad",
    chapterMeaning: "the conversation",
    title: "Booking & Bridal Questionnaire",
    body:
      "Once your booking is confirmed, a detailed bridal beauty questionnaire helps us learn about your skin type, hair texture, and makeup preferences. This step allows our experts to curate a bridal skincare and haircare plan that prepares you perfectly for your big day.",
    meta: "Movement two",
    duration: "One week of quiet preparation",
    outcome: "A skincare & haircare map for your skin",
    details: [
      "Skin type, allergies, rituals you already keep",
      "Hair texture and heritage products that suit it",
      "A prep calendar for 60 days before",
    ],
    Icon: Icon02,
  },
  {
    n: "03",
    roman: "III",
    chapter: "Darshan",
    chapterMeaning: "the vision",
    title: "Consultation With Expert Stylist & Moodboarding",
    body:
      "Our bridal makeup artist collaborates with you to design a personalized bridal moodboard, aligning your desired look with your outfit, tone, and occasion. From South Indian bridal makeup to modern fusion looks, every detail reflects your individuality and enhances your natural glow.",
    meta: "Movement three",
    duration: "Two hours at the atelier",
    outcome: "A bespoke moodboard — palette, fabric, memory",
    details: [
      "A folio of imagery curated to your outfits",
      "Palette swatches held against your skin",
      "Notes on jewellery, drape and ornament",
    ],
    Icon: Icon03,
  },
  {
    n: "04",
    roman: "IV",
    chapter: "Roop",
    chapterMeaning: "the form",
    title: "Final Look Design",
    body:
      "Your final bridal look design is crafted with precision and balance — combining elegance, comfort, and timeless charm. Using professional makeup techniques, our experts ensure every element complements your features while achieving long-lasting perfection.",
    meta: "Movement four",
    duration: "A full trial · three hours",
    outcome: "Your final look, rehearsed and photographed",
    details: [
      "Full bridal look tested in atelier light",
      "Wear-time trial across 8 hours",
      "A photograph to keep; adjustments noted",
    ],
    Icon: Icon04,
  },
  {
    n: "05",
    roman: "V",
    chapter: "Kalakar",
    chapterMeaning: "the artist",
    title: "Artist Assignment",
    body:
      "A celebrity bridal makeup artist with over a decade of experience is exclusively assigned to you. Trained under India's top professionals, our artists use luxury bridal beauty products to deliver flawless, radiant results that last through every event and emotion.",
    meta: "Movement five",
    duration: "A named artist, yours alone",
    outcome: "Ten-plus years at the top — assigned to you alone",
    details: [
      "Senior artist, hand-matched to your aesthetic",
      "One bride a day — no parallel sittings",
      "Chanel, NARS, Kryolan — pro-grade only",
    ],
    Icon: Icon05,
  },
  {
    n: "06",
    roman: "VI",
    chapter: "Subh Din",
    chapterMeaning: "the day of light",
    title: "The Bridal Day Experience",
    body:
      "On your wedding day, our artist brings your moodboard to life with seamless execution. From pre-wedding prep to your final touch-up, your bridal makeup and hair styling experience is managed with artistry, precision, and calm. Walk into your celebration glowing with confidence and elegance.",
    meta: "The day itself",
    duration: "Sunrise to sunrise",
    outcome: "You, glowing — and a team that disappears",
    details: [
      "On-location set at your suite, silently prepared",
      "Touch-up kit stays with you through the night",
      "A team that vanishes the moment the music begins",
    ],
    Icon: Icon06,
  },
];

function ProcessStage({ stage, index, isMobile }: { stage: Stage; index: number; isMobile: boolean }) {
  const right = index % 2 === 1;
  const [hovered, setHovered] = useState(false);
  const StageIcon = stage.Icon;

  const card = (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        background: "var(--ivory)",
        border: "1px solid " + (hovered ? "var(--gold)" : "var(--line)"),
        borderRadius: 28,
        padding: isMobile ? 24 : 36,
        width: isMobile ? "100%" : 440,
        transition: "all 0.55s cubic-bezier(.2,.7,.3,1)",
        boxShadow: hovered ? "0 28px 70px -30px rgba(107,31,46,0.25)" : "0 4px 12px -8px rgba(26,20,16,0.06)",
        transform: hovered ? "translateY(-4px)" : "translateY(0)",
        position: "relative",
        overflow: "hidden",
      }}
    >
      <div
        style={{
          position: "absolute",
          top: 0,
          right: 0,
          opacity: hovered ? 0.9 : 0.4,
          transition: "opacity 0.5s",
        }}
      >
        <svg width="56" height="56" viewBox="0 0 56 56" fill="none">
          <path d="M 56 0 L 56 56 L 0 56 Q 40 52 52 40 Q 56 28 56 0 Z" fill="var(--gold)" fillOpacity="0.06" />
          <path d="M 56 14 Q 48 22 40 28 Q 32 36 28 44" stroke="var(--gold)" strokeWidth="0.7" fill="none" />
          <circle cx="42" cy="14" r="1.5" fill="var(--gold)" />
        </svg>
      </div>

      <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 18 }}>
        <div className="mono" style={{ color: "var(--gold-deep)", fontSize: 10, letterSpacing: "0.2em" }}>
          {stage.meta.toUpperCase()}
        </div>
        <div style={{ flex: 1, height: 1, background: "var(--line)" }} />
        <div style={{ fontFamily: "var(--serif)", fontStyle: "italic", fontSize: 14, color: "var(--ink-3)" }}>
          {stage.duration}
        </div>
      </div>

      <h3
        style={{
          fontFamily: "var(--serif)",
          fontSize: isMobile ? 22 : 26,
          lineHeight: 1.15,
          color: "var(--maroon-deep)",
          marginBottom: 18,
          letterSpacing: "-0.01em",
        }}
      >
        {stage.title}
      </h3>

      <p
        style={{
          fontFamily: "var(--serif)",
          fontSize: isMobile ? 15 : 16,
          lineHeight: 1.65,
          color: "var(--ink-2)",
          marginBottom: 24,
        }}
      >
        {stage.body}
      </p>

      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 10,
          paddingTop: 20,
          borderTop: "1px dashed var(--gold-soft)",
        }}
      >
        <Diamond size={5} color="var(--gold)" />
        <div
          style={{
            fontFamily: "var(--serif)",
            fontStyle: "italic",
            fontSize: 14,
            color: "var(--gold-deep)",
            flex: 1,
          }}
        >
          {stage.outcome}
        </div>
      </div>
    </div>
  );

  const icon = (
    <div
      style={{
        width: isMobile ? 120 : 160,
        height: isMobile ? 100 : 130,
        color: "var(--ink-2)",
        transition: "all 0.55s cubic-bezier(.2,.7,.3,1)",
        transform: hovered ? "scale(1.05) rotate(-2deg)" : "scale(1)",
        flexShrink: 0,
      }}
    >
      <StageIcon />
    </div>
  );

  const medallion = (
    <div
      style={{
        width: isMobile ? 56 : 72,
        height: isMobile ? 56 : 72,
        borderRadius: "50%",
        background: "linear-gradient(135deg, var(--maroon-deep) 0%, #3D1A20 100%)",
        color: "var(--gold-soft)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        boxShadow: "0 8px 28px -6px rgba(107,31,46,0.5), inset 0 1px 0 rgba(217,186,127,0.3)",
        border: "3px solid var(--ivory)",
        position: "relative",
        fontFamily: "var(--serif)",
        fontStyle: "italic",
        fontSize: isMobile ? 18 : 22,
        letterSpacing: "0.02em",
        flexShrink: 0,
      }}
    >
      <div
        style={{
          position: "absolute",
          inset: 4,
          borderRadius: "50%",
          border: "1px solid rgba(217,186,127,0.35)",
        }}
      />
      <span style={{ position: "relative", zIndex: 1 }}>{stage.n}</span>
    </div>
  );

  if (isMobile) {
    return (
      <div style={{ display: "flex", flexDirection: "column", gap: 16, position: "relative" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          {medallion}
          <div style={{ flex: 1, height: 1, background: "var(--gold-soft)" }} />
          {icon}
        </div>
        {card}
      </div>
    );
  }

  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "1fr auto 1fr",
        gap: 32,
        alignItems: "center",
        position: "relative",
      }}
    >
      <div style={{ display: "flex", justifyContent: right ? "flex-end" : "flex-start" }}>
        {right ? icon : card}
      </div>
      <div style={{ position: "relative", zIndex: 2 }}>{medallion}</div>
      <div style={{ display: "flex", justifyContent: right ? "flex-start" : "flex-end" }}>
        {right ? card : icon}
      </div>
    </div>
  );
}

const PROMISES = [
  {
    t: "One bride a day",
    b: "Your artist takes only you. No parallel sittings, no rushed goodbyes.",
    glyph: "※",
  },
  {
    t: "Your skin, read correctly",
    b: "Products chosen for your undertone — from Kryolan and NARS to indie Korean and Japanese houses.",
    glyph: "◈",
  },
  {
    t: "The moodboard is sacred",
    b: "What we agree in the studio is what arrives on your day. No surprises, no improvisations.",
    glyph: "◊",
  },
  {
    t: "A team that disappears",
    b: "We set up, deliver, and step quietly away. The day belongs to you, not to us.",
    glyph: "✧",
  },
];

function Promise({ p, i }: { p: (typeof PROMISES)[number]; i: number }) {
  const [hover, setHover] = useState(false);
  return (
    <div
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      style={{
        padding: "36px 28px 32px",
        background: "linear-gradient(180deg, var(--ivory) 0%, #FAF4EA 100%)",
        borderRadius: 20,
        border: hover ? "1px solid var(--gold-soft)" : "1px solid var(--line)",
        position: "relative",
        transition: "all 0.55s cubic-bezier(.2,.7,.3,1)",
        overflow: "hidden",
        transform: hover ? "translateY(-6px)" : "translateY(0)",
        boxShadow: hover
          ? "0 30px 70px -30px rgba(107,31,46,0.22)"
          : "0 4px 12px -8px rgba(26,20,16,0.04)",
      }}
    >
      <svg
        style={{ position: "absolute", top: 12, right: 12, opacity: 0.28 }}
        width="36"
        height="36"
        viewBox="0 0 36 36"
        fill="none"
      >
        <path
          d="M 36 0 Q 28 4 24 12 Q 20 20 12 24 Q 4 28 0 36"
          stroke="var(--gold-deep)"
          strokeWidth="0.5"
          fill="none"
        />
        <circle cx="30" cy="6" r="1.2" fill="var(--gold-deep)" />
        <circle cx="6" cy="30" r="1.2" fill="var(--gold-deep)" />
      </svg>
      <div style={{ display: "flex", alignItems: "baseline", gap: 10, marginBottom: 6 }}>
        <span style={{ fontFamily: "var(--serif)", fontSize: 32, color: "var(--gold-deep)", lineHeight: 1 }}>
          {p.glyph}
        </span>
        <span className="mono" style={{ fontSize: 10, color: "var(--ink-3)", letterSpacing: "0.2em" }}>
          PROMISE · 0{i + 1}
        </span>
      </div>
      <div style={{ display: "flex", alignItems: "center", gap: 6, margin: "14px 0 18px" }}>
        <div style={{ width: 16, height: 1, background: "var(--gold)" }} />
        <Diamond size={3} color="var(--gold-deep)" />
        <div style={{ flex: 1, height: 1, background: "var(--gold-soft)", opacity: 0.4 }} />
      </div>
      <div
        style={{
          fontFamily: "var(--serif)",
          fontSize: 22,
          lineHeight: 1.2,
          color: "var(--maroon-deep)",
          marginBottom: 14,
          letterSpacing: "-0.005em",
        }}
      >
        {p.t}
      </div>
      <div style={{ fontFamily: "var(--serif)", fontSize: 15, lineHeight: 1.65, color: "var(--ink-3)" }}>
        {p.b}
      </div>
    </div>
  );
}

export function Process() {
  const isMobile = useIsMobile();
  const router = useRouter();

  return (
    <div
      style={{
        paddingTop: isMobile ? 80 : 120,
        background: "transparent",
        position: "relative",
        overflow: "hidden",
      }}
    >
      <div
        style={{
          position: "absolute",
          inset: 0,
          pointerEvents: "none",
          opacity: 0.5,
          zIndex: 0,
          backgroundImage: `radial-gradient(rgba(138, 95, 46, 0.045) 1px, transparent 1px)`,
          backgroundSize: "22px 22px",
        }}
      />

      {/* HERO */}
      <section
        style={{
          padding: isMobile ? "40px 20px 80px" : "80px 48px 140px",
          position: "relative",
          textAlign: "center",
          zIndex: 1,
        }}
      >
        <div style={{ display: "flex", justifyContent: "center", marginBottom: 28 }}>
          <svg width={isMobile ? 140 : 200} height={isMobile ? 40 : 56} viewBox="0 0 200 56" fill="none">
            <g stroke="var(--gold-deep)" strokeWidth="0.8" fill="none">
              <path d="M 100 4 L 100 50" />
              <path d="M 100 28 Q 80 14, 60 28 Q 50 38, 60 48" />
              <path d="M 100 28 Q 120 14, 140 28 Q 150 38, 140 48" />
              <path d="M 100 28 Q 86 22, 80 12" />
              <path d="M 100 28 Q 114 22, 120 12" />
              <circle cx="100" cy="8" r="2.5" fill="var(--gold)" />
              <circle cx="60" cy="48" r="1.5" fill="var(--gold)" />
              <circle cx="140" cy="48" r="1.5" fill="var(--gold)" />
              <circle cx="80" cy="12" r="1.2" fill="var(--gold)" opacity="0.7" />
              <circle cx="120" cy="12" r="1.2" fill="var(--gold)" opacity="0.7" />
            </g>
          </svg>
        </div>

        <div
          style={{
            fontFamily: "var(--serif)",
            fontStyle: "italic",
            fontSize: isMobile ? 14 : 16,
            color: "var(--gold-deep)",
            letterSpacing: "0.32em",
            textTransform: "uppercase",
            marginBottom: 8,
          }}
        >
          &mdash;&nbsp;&nbsp;Chapter &nbsp;one &nbsp;of &nbsp;six&nbsp;&nbsp;&mdash;
        </div>
        <div className="eyebrow-gold" style={{ marginTop: 20 }}>
          A six-movement score
        </div>

        <h1
          style={{
            fontFamily: "var(--serif)",
            fontSize: isMobile ? 48 : 96,
            fontWeight: 400,
            lineHeight: 1.02,
            letterSpacing: "-0.02em",
            color: "var(--ink)",
            margin: "28px auto 0",
            maxWidth: 1100,
          }}
        >
          Our{" "}
          <span style={{ fontStyle: "italic", color: "var(--maroon-deep)", fontWeight: 300 }}>process</span>,<br />
          from first note
          <br />
          <span style={{ fontStyle: "italic", color: "var(--gold-deep)", fontWeight: 300 }}>to final flourish.</span>
        </h1>

        <p
          style={{
            fontFamily: "var(--serif)",
            fontSize: isMobile ? 18 : 22,
            fontStyle: "italic",
            lineHeight: 1.55,
            color: "var(--ink-2)",
            maxWidth: 640,
            margin: "48px auto 0",
          }}
        >
          The only bridal beauty brand in India delivering a seamless, luxurious, and personalized bridal experience.
          Six unhurried movements, each with a hand on your shoulder.
        </p>

        {!isMobile && (
          <div style={{ maxWidth: 540, margin: "56px auto 0", padding: "28px 40px", position: "relative" }}>
            <div
              style={{
                position: "absolute",
                left: 0,
                top: 0,
                fontFamily: "var(--serif)",
                fontSize: 72,
                lineHeight: 1,
                color: "var(--gold-soft)",
                opacity: 0.7,
              }}
            >
              &ldquo;
            </div>
            <div
              style={{
                position: "absolute",
                right: 0,
                bottom: -18,
                fontFamily: "var(--serif)",
                fontSize: 72,
                lineHeight: 1,
                color: "var(--gold-soft)",
                opacity: 0.7,
              }}
            >
              &rdquo;
            </div>
            <p
              style={{
                fontFamily: "var(--serif)",
                fontSize: 16,
                fontStyle: "italic",
                lineHeight: 1.7,
                color: "var(--ink-3)",
                margin: 0,
              }}
            >
              No bride should feel rushed on her own morning. We work backwards from the moment the music starts — so
              every step before it can breathe.
            </p>
            <div
              style={{
                fontFamily: "var(--serif)",
                fontStyle: "italic",
                fontSize: 14,
                color: "var(--gold-deep)",
                marginTop: 18,
                letterSpacing: "0.05em",
              }}
            >
              &mdash; Aastha, founder
            </div>
          </div>
        )}

        <div
          style={{
            marginTop: isMobile ? 48 : 88,
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            gap: isMobile ? 10 : 32,
            flexWrap: "wrap",
          }}
        >
          {["I", "II", "III", "IV", "V", "VI"].map((r, i) => (
            <span key={r} style={{ display: "inline-flex", alignItems: "center", gap: isMobile ? 10 : 32 }}>
              <span
                style={{
                  fontFamily: "var(--serif)",
                  fontSize: isMobile ? 22 : 32,
                  fontStyle: "italic",
                  color: "var(--gold-deep)",
                  letterSpacing: "0.06em",
                  fontWeight: 400,
                }}
              >
                {r}
              </span>
              {i < 5 && (
                <span style={{ display: "inline-flex", alignItems: "center", gap: 4 }}>
                  <span style={{ width: isMobile ? 10 : 28, height: 1, background: "var(--gold-soft)" }} />
                  <span style={{ width: 3, height: 3, borderRadius: "50%", background: "var(--gold)" }} />
                  <span style={{ width: isMobile ? 10 : 28, height: 1, background: "var(--gold-soft)" }} />
                </span>
              )}
            </span>
          ))}
        </div>
      </section>

      {/* JOURNEY */}
      <section style={{ position: "relative", padding: isMobile ? "0 20px 80px" : "0 48px 160px" }}>
        <div style={{ maxWidth: 1180, margin: "0 auto", position: "relative" }}>
          {!isMobile && (
            <svg
              style={{
                position: "absolute",
                left: "50%",
                top: 0,
                transform: "translateX(-50%)",
                height: "100%",
                width: 420,
                pointerEvents: "none",
                zIndex: 0,
              }}
              viewBox="0 0 400 2400"
              preserveAspectRatio="none"
              fill="none"
            >
              <defs>
                <linearGradient id="journey-gold" x1="0" x2="0" y1="0" y2="1">
                  <stop offset="0%" stopColor="var(--gold-soft)" stopOpacity="0.25" />
                  <stop offset="50%" stopColor="var(--gold)" stopOpacity="0.95" />
                  <stop offset="100%" stopColor="var(--maroon-deep)" stopOpacity="0.7" />
                </linearGradient>
                <filter id="journey-glow">
                  <feGaussianBlur stdDeviation="3" />
                </filter>
              </defs>
              <path
                d="M 200 0 C 60 240, 340 480, 200 720 C 60 960, 340 1200, 200 1440 C 60 1680, 340 1920, 200 2160 C 100 2280, 300 2340, 200 2400"
                stroke="var(--gold)"
                strokeWidth="1"
                strokeLinecap="round"
                fill="none"
                opacity="0.12"
              />
              <path
                d="M 200 0 C 60 240, 340 480, 200 720 C 60 960, 340 1200, 200 1440 C 60 1680, 340 1920, 200 2160 C 100 2280, 300 2340, 200 2400"
                stroke="var(--gold)"
                strokeWidth="8"
                strokeLinecap="round"
                fill="none"
                opacity="0.08"
                filter="url(#journey-glow)"
              />
              <path
                d="M 200 0 C 60 240, 340 480, 200 720 C 60 960, 340 1200, 200 1440 C 60 1680, 340 1920, 200 2160 C 100 2280, 300 2340, 200 2400"
                stroke="url(#journey-gold)"
                strokeWidth="1.2"
                strokeLinecap="round"
                fill="none"
                strokeDasharray="2 14"
              />
              {[0, 400, 800, 1200, 1600, 2000].map((y) => (
                <g key={y} transform={`translate(200, ${y + 200})`}>
                  <circle r="22" fill="none" stroke="var(--gold)" strokeWidth="0.4" opacity="0.25" />
                  <circle r="14" fill="var(--ivory)" stroke="var(--gold)" strokeWidth="0.8" opacity="0.7" />
                  <circle r="7" fill="none" stroke="var(--gold-deep)" strokeWidth="0.5" opacity="0.4" />
                  <g transform="rotate(45)">
                    <rect x="-2.5" y="-2.5" width="5" height="5" fill="var(--gold-deep)" opacity="0.5" />
                  </g>
                </g>
              ))}
            </svg>
          )}

          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: isMobile ? 48 : 120,
              position: "relative",
              zIndex: 1,
            }}
          >
            {STAGES.map((stage, i) => (
              <ProcessStage key={stage.n} stage={stage} index={i} isMobile={isMobile} />
            ))}
          </div>
        </div>
      </section>

      {/* PRINCIPLES */}
      <section
        style={{
          padding: isMobile ? "80px 20px" : "140px 48px",
          background: "var(--ivory-2)",
          borderTop: "1px solid var(--line)",
          borderBottom: "1px solid var(--line)",
          position: "relative",
        }}
      >
        <div style={{ maxWidth: 1180, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: isMobile ? 48 : 80 }}>
            <div className="eyebrow-gold">What runs beneath all six</div>
            <h2 className="display-lg" style={{ marginTop: 20 }}>
              Four{" "}
              <span className="italic" style={{ color: "var(--gold-deep)" }}>
                quiet promises
              </span>
            </h2>
          </div>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: isMobile ? "1fr" : "repeat(4, 1fr)",
              gap: isMobile ? 24 : 20,
            }}
          >
            {PROMISES.map((p, i) => (
              <Promise key={p.t} p={p} i={i} />
            ))}
          </div>
        </div>
      </section>

      {/* CLOSING CTA */}
      <section style={{ padding: isMobile ? "80px 20px" : "140px 48px", textAlign: "center", position: "relative" }}>
        <div style={{ maxWidth: 760, margin: "0 auto" }}>
          <div style={{ display: "flex", justifyContent: "center", marginBottom: 32 }}>
            <Diamond size={14} color="var(--gold-deep)" />
          </div>
          <h2 className="display-lg" style={{ lineHeight: 1.05 }}>
            Shall we begin
            <br />
            <span className="italic" style={{ color: "var(--gold-deep)" }}>
              stage one?
            </span>
          </h2>
          <p className="body-lg" style={{ maxWidth: 520, margin: "32px auto 0" }}>
            The enquiry is unhurried and complimentary. Tell us the date, the city, and the feeling you&apos;re after.
          </p>
          <div style={{ marginTop: 48, display: "flex", gap: 16, justifyContent: "center", flexWrap: "wrap" }}>
            <button className="btn" onClick={() => router.push("/contact")}>
              Begin Enquiry
            </button>
            <button className="btn btn-ghost" onClick={() => router.push("/moodboard")}>
              See the Mood Board
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
