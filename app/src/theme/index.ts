// Kasi palette + township colour grading.
// Palettes map 1:1 to the backend township rank names.
export const theme = {
  background: "#0f1d12",
  foreground: "#f3efe6",
  card: "#16301f",
  muted: "#9bb0a0",
  accent: "#f4a330", // kasi orange
  green: "#3fa34d",
};

export type Palette =
  | "desaturated"
  | "muted"
  | "warm"
  | "vivid"
  | "radiant";

// Colour grading per township rank — driven by GET /township.
export const grading: Record<Palette, { street: string; sky: string; energy: string }> = {
  desaturated: { street: "#6b6b6b", sky: "#8a8a8a", energy: "#777777" },
  muted: { street: "#4a5d52", sky: "#5c6b63", energy: "#5a7a66" },
  warm: { street: "#b5651d", sky: "#d98b3a", energy: "#e0a94a" },
  vivid: { street: "#f4a330", sky: "#2a9d8f", energy: "#e9c46a" },
  radiant: { street: "#ffd166", sky: "#06d6a0", energy: "#ffea00" },
};
