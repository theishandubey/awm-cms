import type { Metadata } from "next";
import { Cormorant_Garamond, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { LocationProvider } from "@/components/location-provider";
import { LocationBackdrop } from "@/components/location-backdrop";
import { LocationStrip } from "@/components/location-strip";
import { Nav } from "@/components/nav";
import { Footer } from "@/components/footer";
import { PressStrip } from "@/components/press-strip";
import { PageShell } from "@/components/page-shell";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-inter",
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-jetbrains",
});

export const metadata: Metadata = {
  title: "AWM Luxury — Bridal Atelier",
  description:
    "An atelier devoted to the singular woman on her singular day — personalised mood-boarding, twenty-five artists, and the uncompromising hand of Aastha.",
  icons: {
    icon: "/favicon.ico",
    apple: "/apple-touch-icon.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${cormorant.variable} ${inter.variable} ${jetbrains.variable}`}>
      <body
        style={
          {
            ["--serif" as string]:
              `var(--font-cormorant), "EB Garamond", Georgia, serif`,
            ["--sans" as string]:
              `var(--font-inter), -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif`,
            ["--mono" as string]: `var(--font-jetbrains), ui-monospace, monospace`,
            fontFamily: `var(--font-inter), sans-serif`,
          } as React.CSSProperties
        }
      >
        <LocationProvider>
          <div style={{ position: "relative" }}>
            <LocationBackdrop />
            <div style={{ position: "relative", zIndex: 1 }}>
              <Nav />
              <LocationStrip />
              <PageShell>{children}</PageShell>
              <PressStrip />
              <Footer />
            </div>
          </div>
        </LocationProvider>
      </body>
    </html>
  );
}
