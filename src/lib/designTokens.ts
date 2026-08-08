import { Terminal, Puzzle, Hexagon, Cpu, Server, Database } from "lucide-react";

// Shared design tokens for the redesigned UI (flat, no glow/glassmorphism,
// Mechane's original brand colors). Used by any real page migrated to the
// new look — currently LandingPage and the main Dashboard.

export const fonts = {
  display: '"Fraunces", ui-serif, Georgia, serif',
  body: '"Plus Jakarta Sans", ui-sans-serif, system-ui, sans-serif',
  mono: '"JetBrains Mono", ui-monospace, SFMono-Regular, monospace',
};

export const BRAND = "#3B82F6";
export const BRAND_DARK = "#2563EB";

// activeTheme "light" gets a genuine (muted, not stark-white) light palette;
// "night" matches Mechane Classic's pure-black theme; glass/cosmic share one
// flat dark-navy palette.
export function getThemeColors(activeTheme: string) {
  const isLight = activeTheme === "light";
  const isNight = activeTheme === "night";
  return {
    isLight,
    isNight,
    page: isLight ? "#EAEFF5" : isNight ? "#000000" : "#0B1120",
    surface: isLight ? "#FFFFFF" : isNight ? "#000000" : "#1E293B",
    surfaceMuted: isLight ? "#F1F5F9" : isNight ? "#0A0A0A" : "#141B2E",
    surfaceHover: isLight ? "#F8FAFC" : isNight ? "#151515" : "#243044",
    border: isLight ? "rgba(15,23,42,0.1)" : isNight ? "rgba(255,255,255,0.2)" : "rgba(255,255,255,0.08)",
    borderStrong: isLight ? "rgba(15,23,42,0.18)" : isNight ? "rgba(255,255,255,0.28)" : "rgba(255,255,255,0.18)",
    ink: isLight ? "#0F172A" : "#F1F5F9",
    inkMuted: isLight ? "#475569" : "#94A3B8",
    inkFaint: "#64748B",
    brand: BRAND,
    brandDark: BRAND_DARK,
    success: "#22C55E",
    successBg: isLight ? "rgba(34,197,94,0.1)" : "rgba(34,197,94,0.14)",
    error: "#EF4444",
    errorBg: isLight ? "rgba(239,68,68,0.1)" : "rgba(239,68,68,0.14)",
    gold: "#F59E0B",
    goldBg: isLight ? "rgba(245,158,11,0.1)" : "rgba(245,158,11,0.14)",
  };
}

export const TRACK_ACCENTS: Record<string, { fg: string; bg: string; icon: any; kind: string; label: string }> = {
  "spike-python": { fg: "#8B5CF6", bg: "rgba(139,92,246,0.14)", icon: Terminal, kind: "Code", label: "SPIKE (Python)" },
  "spike-scratch": { fg: "#D946EF", bg: "rgba(217,70,239,0.14)", icon: Puzzle, kind: "Blocks", label: "SPIKE (Blocks)" },
  "ev3-python": { fg: "#F59E0B", bg: "rgba(245,158,11,0.14)", icon: Terminal, kind: "Code", label: "EV3 (Python)" },
  "ev3-scratch": { fg: "#F97316", bg: "rgba(249,115,22,0.14)", icon: Hexagon, kind: "Blocks", label: "EV3 (Blocks)" },
  "robot-inventor": { fg: "#2DD4BF", bg: "rgba(45,212,191,0.14)", icon: Cpu, kind: "Blocks", label: "Robot Inventor" },
  "raspberry-pi": { fg: "#EF4444", bg: "rgba(239,68,68,0.14)", icon: Server, kind: "Blocks", label: "Raspberry Pi" },
  "nxt-platform": { fg: "#FACC15", bg: "rgba(250,204,21,0.14)", icon: Database, kind: "Blocks", label: "NXT" },
  python: { fg: "#60A5FA", bg: "rgba(96,165,250,0.14)", icon: Terminal, kind: "Code", label: "Pure Python" },
};

export function getTrackAccent(id: string) {
  return TRACK_ACCENTS[id] || TRACK_ACCENTS["spike-python"];
}
