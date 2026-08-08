import { Terminal, Puzzle, Hexagon, Cpu, Server, Database } from "lucide-react";

const ORDER = [
  "spike-python",
  "spike-scratch",
  "ev3-python",
  "ev3-scratch",
  "robot-inventor",
  "raspberry-pi",
  "nxt-platform",
  "python",
];

const ICONS: Record<string, any> = {
  "spike-python": Terminal,
  "spike-scratch": Puzzle,
  "ev3-python": Terminal,
  "ev3-scratch": Hexagon,
  "robot-inventor": Cpu,
  "raspberry-pi": Server,
  "nxt-platform": Database,
  python: Terminal,
};

const LABELS: Record<string, string> = {
  "spike-python": "SPIKE (Python)",
  "spike-scratch": "SPIKE (Blocks)",
  "ev3-python": "EV3 (Python)",
  "ev3-scratch": "EV3 (Blocks)",
  "robot-inventor": "Robot Inventor",
  "raspberry-pi": "Raspberry Pi",
  "nxt-platform": "NXT",
  python: "Pure Python",
};

const KIND: Record<string, string> = {
  "spike-python": "Code",
  "spike-scratch": "Blocks",
  "ev3-python": "Code",
  "ev3-scratch": "Blocks",
  "robot-inventor": "Blocks",
  "raspberry-pi": "Blocks",
  "nxt-platform": "Blocks",
  python: "Code",
};

// Matches each track's original hue from the current Mechane app's
// TRACK_META (violet, fuchsia, amber, orange, teal, red, yellow, blue),
// just applied as flat solid color instead of a glowing gradient.
const ACCENTS: Record<string, { fg: string; fgDark: string; bg: string }> = {
  "spike-python": { fg: "#8B5CF6", fgDark: "#7C3AED", bg: "rgba(139,92,246,0.14)" }, // violet
  "spike-scratch": { fg: "#D946EF", fgDark: "#C026D3", bg: "rgba(217,70,239,0.14)" }, // fuchsia
  "ev3-python": { fg: "#F59E0B", fgDark: "#D97706", bg: "rgba(245,158,11,0.14)" }, // amber
  "ev3-scratch": { fg: "#F97316", fgDark: "#EA580C", bg: "rgba(249,115,22,0.14)" }, // orange
  "robot-inventor": { fg: "#2DD4BF", fgDark: "#14B8A6", bg: "rgba(45,212,191,0.14)" }, // teal
  "raspberry-pi": { fg: "#EF4444", fgDark: "#DC2626", bg: "rgba(239,68,68,0.14)" }, // red
  "nxt-platform": { fg: "#FACC15", fgDark: "#EAB308", bg: "rgba(250,204,21,0.14)" }, // yellow
  python: { fg: "#60A5FA", fgDark: "#3B82F6", bg: "rgba(96,165,250,0.14)" }, // blue
};

export function getTrackMeta(id: string) {
  return {
    icon: ICONS[id] || Terminal,
    label: LABELS[id] || id,
    kind: KIND[id] || "Code",
    accent: ACCENTS[id] || ACCENTS["spike-python"],
  };
}

export { ORDER as TRACK_ORDER };
