export type LocationId = "lucknow" | "delhi" | "hyderabad" | "jaipur";

export type LocationData = {
  id: LocationId;
  short: string;
  name: string;
  tagline: string;
  tradition: string;
  accent: string;
  tint: string;
  palette: {
    ivory: string;
    ivory2: string;
    ivory3: string;
    ink: string;
    gold: string;
    goldDeep: string;
    goldSoft: string;
    maroon: string;
    maroonDeep: string;
  };
};

export const LOCATIONS: LocationData[] = [
  {
    id: "lucknow",
    short: "LKO",
    name: "Lucknow",
    tagline: "The home atelier",
    tradition: "Chikankari shadow-work",
    accent: "#B8864A",
    tint: "rgba(184,134,74,0.05)",
    palette: {
      ivory: "#FBF6EE",
      ivory2: "#F3EADB",
      ivory3: "#E8DCC6",
      ink: "#1A1410",
      gold: "#B8864A",
      goldDeep: "#8A5F2E",
      goldSoft: "#D9BA7F",
      maroon: "#6B1F2E",
      maroonDeep: "#4A1520",
    },
  },
  {
    id: "delhi",
    short: "DEL",
    name: "Delhi",
    tagline: "Qila studio",
    tradition: "Pietra dura inlay",
    accent: "#A64632",
    tint: "rgba(166,70,50,0.05)",
    palette: {
      ivory: "#F6EBDF",
      ivory2: "#EEDFCD",
      ivory3: "#E1C9B0",
      ink: "#2A1712",
      gold: "#B5753F",
      goldDeep: "#8A4E25",
      goldSoft: "#D6A477",
      maroon: "#A64632",
      maroonDeep: "#6E2A1E",
    },
  },
  {
    id: "hyderabad",
    short: "HYD",
    name: "Hyderabad",
    tagline: "Nizami calls",
    tradition: "Bidri silver inlay",
    accent: "#4A4E5A",
    tint: "rgba(74,78,90,0.06)",
    palette: {
      ivory: "#F2EFEA",
      ivory2: "#E6E2DB",
      ivory3: "#D4CEC3",
      ink: "#14161A",
      gold: "#8A8F9C",
      goldDeep: "#5A5E6A",
      goldSoft: "#B7BAC3",
      maroon: "#3E2530",
      maroonDeep: "#241621",
    },
  },
  {
    id: "jaipur",
    short: "JAI",
    name: "Jaipur",
    tagline: "Pink-city guest house",
    tradition: "Bagru block-print",
    accent: "#C56A6A",
    tint: "rgba(197,106,106,0.06)",
    palette: {
      ivory: "#FBEEE6",
      ivory2: "#F4DFD0",
      ivory3: "#E8C7B3",
      ink: "#3A1A1A",
      gold: "#C56A6A",
      goldDeep: "#8E3A3A",
      goldSoft: "#E39A8C",
      maroon: "#7A1E2A",
      maroonDeep: "#4E121B",
    },
  },
];

export function applyLocationPalette(locationId: LocationId) {
  if (typeof document === "undefined") return;
  const loc = LOCATIONS.find((l) => l.id === locationId) || LOCATIONS[0];
  const p = loc.palette;
  const r = document.documentElement;
  r.style.setProperty("--ivory", p.ivory);
  r.style.setProperty("--ivory-2", p.ivory2);
  r.style.setProperty("--ivory-3", p.ivory3);
  r.style.setProperty("--ink", p.ink);
  r.style.setProperty("--gold", p.gold);
  r.style.setProperty("--gold-deep", p.goldDeep);
  r.style.setProperty("--gold-soft", p.goldSoft);
  r.style.setProperty("--maroon", p.maroon);
  r.style.setProperty("--maroon-deep", p.maroonDeep);
}
