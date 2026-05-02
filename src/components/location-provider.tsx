"use client";

import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from "react";
import { applyLocationPalette, LOCATIONS, type LocationId } from "@/lib/locations";

type LocationContextValue = {
  location: LocationId;
  setLocation: (id: LocationId) => void;
};

const LocationContext = createContext<LocationContextValue | null>(null);

export function LocationProvider({ children }: { children: ReactNode }) {
  const [location, setLocationState] = useState<LocationId>("lucknow");

  useEffect(() => {
    const stored = (typeof window !== "undefined" && (localStorage.getItem("awm-location") as LocationId | null)) || "lucknow";
    if (LOCATIONS.some((l) => l.id === stored)) {
      setLocationState(stored);
    }
  }, []);

  useEffect(() => {
    applyLocationPalette(location);
    if (typeof window !== "undefined") {
      localStorage.setItem("awm-location", location);
    }
  }, [location]);

  const setLocation = useCallback((id: LocationId) => setLocationState(id), []);

  return <LocationContext.Provider value={{ location, setLocation }}>{children}</LocationContext.Provider>;
}

export function useLocation() {
  const ctx = useContext(LocationContext);
  if (!ctx) throw new Error("useLocation must be used within LocationProvider");
  return ctx;
}
