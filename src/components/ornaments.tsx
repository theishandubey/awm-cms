import type { CSSProperties, ReactNode } from "react";

export const Medallion = ({ size = 24, color = "currentColor" }: { size?: number; color?: string }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="0.8">
    <circle cx="12" cy="12" r="2" fill={color} stroke="none" />
    <circle cx="12" cy="12" r="5" />
    <circle cx="12" cy="12" r="9" />
    <path d="M12 0 V4 M12 20 V24 M0 12 H4 M20 12 H24" />
    <path d="M3.5 3.5 L6.3 6.3 M17.7 17.7 L20.5 20.5 M3.5 20.5 L6.3 17.7 M17.7 6.3 L20.5 3.5" />
  </svg>
);

export const Diamond = ({ size = 10, color = "currentColor" }: { size?: number; color?: string }) => (
  <svg width={size} height={size} viewBox="0 0 10 10" fill={color}>
    <path d="M5 0 L10 5 L5 10 L0 5 Z" />
  </svg>
);

export const OrnateDivider = ({ color = "var(--gold)", width = "100%" }: { color?: string; width?: string | number }) => (
  <div style={{ display: "flex", alignItems: "center", gap: 12, width, color }}>
    <div style={{ flex: 1, height: 1, background: `linear-gradient(to right, transparent, ${color})` }} />
    <Diamond size={5} color={color} />
    <div style={{ width: 1, height: 14, background: color }} />
    <Diamond size={8} color={color} />
    <div style={{ width: 1, height: 14, background: color }} />
    <Diamond size={5} color={color} />
    <div style={{ flex: 1, height: 1, background: `linear-gradient(to left, transparent, ${color})` }} />
  </div>
);

export const CornerFlourish = ({
  size = 56,
  color = "currentColor",
  rotate = 0,
  style = {},
}: {
  size?: number;
  color?: string;
  rotate?: number;
  style?: CSSProperties;
}) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 56 56"
    fill="none"
    stroke={color}
    strokeWidth="0.8"
    style={{ transform: `rotate(${rotate}deg)`, ...style }}
  >
    <path d="M0 0 L56 0 M0 0 L0 56" />
    <path d="M6 6 L20 6 M6 6 L6 20" />
    <path d="M12 12 Q 18 12 18 18 L 18 24" />
    <path d="M12 12 Q 12 18 18 18" />
    <circle cx="12" cy="12" r="1.2" fill={color} stroke="none" />
    <circle cx="24" cy="6" r="0.9" fill={color} stroke="none" />
    <circle cx="6" cy="24" r="0.9" fill={color} stroke="none" />
  </svg>
);

export const Wordmark = ({
  color = "currentColor",
  size = "md",
}: {
  color?: string;
  size?: "sm" | "md" | "lg";
}) => {
  const h = size === "sm" ? 18 : size === "lg" ? 40 : 24;
  return (
    <div style={{ display: "inline-flex", alignItems: "center", gap: 8, color }}>
      <svg height={h} viewBox="0 0 80 40" fill="none">
        <path
          d="M20 32 L12 8 L28 8 L20 32 Z M20 32 L40 8 L50 32 L40 20 L35 32 Z M55 32 L65 8 L75 32"
          stroke={color}
          strokeWidth="1.2"
          strokeLinejoin="miter"
        />
        <circle cx="40" cy="4" r="1.5" fill={color} />
      </svg>
      <div style={{ display: "flex", flexDirection: "column", lineHeight: 1 }}>
        <span style={{ fontFamily: "var(--serif)", fontSize: h * 0.7, letterSpacing: "0.12em", fontWeight: 500 }}>
          AWM
        </span>
        <span
          className="mono"
          style={{ fontSize: h * 0.22, letterSpacing: "0.15em", opacity: 0.7, marginTop: 2 }}
        >
          BY AASTHA
        </span>
      </div>
    </div>
  );
};

export const ReadOnly: { node: ReactNode } = { node: null };
