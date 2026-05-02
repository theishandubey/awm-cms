"use client";

import { useLocation } from "./location-provider";
import { LOCATIONS, type LocationData } from "@/lib/locations";

const ChikankariPattern = ({ c }: { c: string }) => (
  <pattern id="bg-lucknow" x="0" y="0" width="240" height="240" patternUnits="userSpaceOnUse">
    <g stroke={c} strokeWidth="0.35" fill="none" opacity="0.55">
      <g transform="translate(120,120)">
        {[0, 60, 120, 180, 240, 300].map((a) => (
          <ellipse key={a} cx="0" cy="-28" rx="10" ry="22" transform={`rotate(${a})`} />
        ))}
        <circle r="5" />
        <circle r="14" strokeDasharray="1 3" />
      </g>
      <path d="M 20 40 Q 60 20 80 60 Q 100 100 60 120" />
      <path d="M 180 40 Q 220 60 200 100" />
      <path d="M 40 200 Q 80 180 100 220" />
      <path d="M 160 190 Q 190 220 220 200" />
      <path d="M 68 70 Q 72 62 80 66 Q 82 72 76 78 Q 70 76 68 70 Z" />
      <path d="M 202 62 Q 210 56 216 64 Q 214 72 206 70 Q 200 68 202 62 Z" />
      <path d="M 72 212 Q 80 206 86 214 Q 84 222 76 220 Q 70 218 72 212 Z" />
    </g>
    <g fill={c} opacity="0.3">
      <circle cx="20" cy="120" r="0.8" />
      <circle cx="60" cy="160" r="0.8" />
      <circle cx="220" cy="140" r="0.8" />
      <circle cx="180" cy="220" r="0.8" />
      <circle cx="40" cy="40" r="0.8" />
      <circle cx="200" cy="20" r="0.8" />
    </g>
  </pattern>
);

const PietraDuraPattern = ({ c }: { c: string }) => (
  <pattern id="bg-delhi" x="0" y="0" width="280" height="320" patternUnits="userSpaceOnUse">
    <g stroke={c} strokeWidth="0.5" fill="none" opacity="0.45">
      <path d="M 60 300 L 60 180 Q 60 60 140 60 Q 220 60 220 180 L 220 300" />
      <path d="M 75 300 L 75 185 Q 75 75 140 75 Q 205 75 205 185 L 205 300" />
      <g transform="translate(140, 140)">
        {[0, 45, 90, 135].map((a) => (
          <ellipse key={a} cx="0" cy="0" rx="4" ry="18" transform={`rotate(${a})`} />
        ))}
        <circle r="3" />
      </g>
      <path d="M 30 300 L 30 220 Q 22 215 25 200 Q 28 185 30 170" />
      <path d="M 250 300 L 250 220 Q 258 215 255 200 Q 252 185 250 170" />
      <g transform="translate(140,90)">
        <path d="M 0 -6 L 6 0 L 0 6 L -6 0 Z" />
      </g>
    </g>
    <g fill={c} opacity="0.35">
      <circle cx="140" cy="140" r="1.2" />
      <circle cx="140" cy="220" r="0.8" />
    </g>
  </pattern>
);

const BlockPrintPattern = ({ c }: { c: string }) => (
  <pattern id="bg-jaipur" x="0" y="0" width="160" height="160" patternUnits="userSpaceOnUse">
    <g stroke={c} strokeWidth="0.5" fill="none" opacity="0.5">
      <g transform="translate(80,80)">
        <path d="M 0 -30 Q 18 -26 22 -6 Q 24 14 14 22 Q 0 28 -10 20 Q -18 10 -14 -6 Q -8 -26 0 -30 Z" />
        <path d="M 0 -22 Q 12 -18 14 -6 Q 16 6 8 12 Q 0 16 -6 10 Q -10 4 -8 -6 Q -4 -18 0 -22 Z" />
        <circle r="3" cy="-4" />
      </g>
      <g transform="translate(0,0)" fill={c} opacity="0.9">
        <path d="M 0 -4 L 4 0 L 0 4 L -4 0 Z" />
      </g>
      <g transform="translate(160,0)" fill={c} opacity="0.9">
        <path d="M 0 -4 L 4 0 L 0 4 L -4 0 Z" />
      </g>
      <g transform="translate(0,160)" fill={c} opacity="0.9">
        <path d="M 0 -4 L 4 0 L 0 4 L -4 0 Z" />
      </g>
      <g transform="translate(160,160)" fill={c} opacity="0.9">
        <path d="M 0 -4 L 4 0 L 0 4 L -4 0 Z" />
      </g>
      <path d="M 0 80 Q 40 60 80 80 Q 120 100 160 80" />
      <path d="M 80 0 Q 60 40 80 80 Q 100 120 80 160" />
    </g>
  </pattern>
);

const BidriPattern = ({ c }: { c: string }) => (
  <pattern id="bg-hyderabad" x="0" y="0" width="180" height="180" patternUnits="userSpaceOnUse">
    <g opacity="0.55">
      <g transform="translate(90,90)" stroke={c} strokeWidth="0.5" fill="none">
        <path d="M 0 -24 L 4 -4 L 24 0 L 4 4 L 0 24 L -4 4 L -24 0 L -4 -4 Z" />
        <circle r="14" strokeDasharray="1 2" />
        <circle r="3" />
      </g>
      <g fill={c}>
        <circle cx="20" cy="25" r="1.2" />
        <circle cx="155" cy="30" r="1.2" />
        <circle cx="30" cy="150" r="1.2" />
        <circle cx="150" cy="155" r="1.2" />
        <circle cx="90" cy="20" r="0.8" />
        <circle cx="90" cy="160" r="0.8" />
        <circle cx="20" cy="90" r="0.8" />
        <circle cx="160" cy="90" r="0.8" />
        <circle cx="50" cy="60" r="0.6" opacity="0.7" />
        <circle cx="130" cy="60" r="0.6" opacity="0.7" />
        <circle cx="50" cy="120" r="0.6" opacity="0.7" />
        <circle cx="130" cy="120" r="0.6" opacity="0.7" />
      </g>
    </g>
  </pattern>
);

function patternFor(loc: LocationData) {
  switch (loc.id) {
    case "lucknow":
      return <ChikankariPattern c={loc.accent} />;
    case "delhi":
      return <PietraDuraPattern c={loc.accent} />;
    case "hyderabad":
      return <BidriPattern c={loc.accent} />;
    case "jaipur":
      return <BlockPrintPattern c={loc.accent} />;
    default:
      return <ChikankariPattern c={loc.accent} />;
  }
}

export function LocationBackdrop() {
  const { location } = useLocation();
  const loc = LOCATIONS.find((l) => l.id === location) || LOCATIONS[0];

  return (
    <div
      aria-hidden
      key={location}
      className="backdrop-fade"
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 0,
        pointerEvents: "none",
        transition: "opacity 1.2s ease",
      }}
    >
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: `radial-gradient(ellipse at 20% 0%, ${loc.tint}, transparent 55%), radial-gradient(ellipse at 90% 80%, ${loc.tint}, transparent 60%)`,
        }}
      />
      <svg
        width="100%"
        height="100%"
        xmlns="http://www.w3.org/2000/svg"
        style={{ position: "absolute", inset: 0, opacity: 0.9 }}
      >
        <defs>{patternFor(loc)}</defs>
        <rect width="100%" height="100%" fill={`url(#bg-${loc.id})`} />
      </svg>
    </div>
  );
}
