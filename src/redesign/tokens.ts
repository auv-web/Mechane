// Design tokens for the Mechane redesign.
// Same restrained, flat execution as before (no neon glow, no glassmorphism
// blur, no all-caps-everywhere), but recolored to Mechane's original dark
// cosmic palette and brand blue instead of the light warm palette.

export const colors = {
  page: "#0B1120",
  surface: "#1E293B",
  surfaceMuted: "#141B2E",
  surfaceHover: "#243044",
  border: "rgba(255,255,255,0.08)",
  borderStrong: "rgba(255,255,255,0.16)",
  ink: "#F1F5F9",
  inkMuted: "#94A3B8",
  inkFaint: "#64748B",

  // Primary brand accent (Mechane blue) — used for primary CTAs, progress bars, links.
  coral: "#3B82F6",
  coralDark: "#2563EB",
  coralBg: "rgba(59,130,246,0.14)",

  // Success / correct-answer accent (Mechane green).
  teal: "#22C55E",
  tealDark: "#16A34A",
  tealBg: "rgba(34,197,94,0.14)",

  // Streak / XP accent (Mechane amber).
  gold: "#F59E0B",
  goldDark: "#D97706",
  goldBg: "rgba(245,158,11,0.14)",

  // Secondary track accent (violet).
  plum: "#8B5CF6",
  plumDark: "#7C3AED",
  plumBg: "rgba(139,92,246,0.14)",

  // Secondary track accent (muted blue).
  slateBlue: "#60A5FA",
  slateBlueDark: "#3B82F6",
  slateBlueBg: "rgba(96,165,250,0.14)",

  error: "#EF4444",
  errorBg: "rgba(239,68,68,0.14)",
};

export const fonts = {
  display: '"Fraunces", ui-serif, Georgia, serif',
  body: '"Plus Jakarta Sans", ui-sans-serif, system-ui, sans-serif',
  mono: '"JetBrains Mono", ui-monospace, SFMono-Regular, monospace',
};
