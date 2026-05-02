"use client";

import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import { useIsMobile } from "./use-is-mobile";

export function PageShell({ children }: { children: ReactNode }) {
  const isMobile = useIsMobile();
  const pathname = usePathname();
  return (
    <main
      key={pathname}
      className="page-enter"
      style={{ transition: "opacity 0.5s", paddingTop: isMobile ? 56 : 48 }}
    >
      {children}
    </main>
  );
}
