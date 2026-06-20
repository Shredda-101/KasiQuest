// KasiQuest theme — Figma "Pink Lemonade" palette.
// Source: https://www.figma.com/color-palettes/pink-lemonade/
//
// The palette is 4 colours. We expose them as `palette` (the raw brand
// swatches) and build a small `theme` object on top for UI roles.
// All screens should import from here so colours stay consistent.

export const palette = {
  rose: "#DCA1A1", // Figma Pink Lemonade
  blush: "#FFD6D6", // Figma Pink Lemonade
  mauve: "#825656", // Figma Pink Lemonade
  cocoa: "#3D1D1D", // Figma Pink Lemonade
};

export const theme = {
  background: palette.blush, // app canvas
  surface: "#FFEEEE", // blush-tinted card fill
  card: palette.rose, // prominent panels
  foreground: palette.cocoa, // primary text
  muted: palette.mauve, // secondary text + borders
  accent: palette.mauve, // primary actions (white/blush text on top)
  accentSoft: palette.rose, // secondary accent
  onAccent: palette.blush, // text on a mauve accent
};

// Township colour grading, driven by GET /township `palette` field.
// Progression: decayed browns (low XP) -> radiant pinks (high XP),
// staying inside the Pink Lemonade family.
export type Palette =
  | "desaturated"
  | "muted"
  | "warm"
  | "vivid"
  | "radiant";

export const grading: Record<
  Palette,
  { street: string; sky: string; energy: string }
> = {
  desaturated: { street: "#6B5454", sky: "#825656", energy: "#5A4444" }, // decayed cocoa/mauve
  muted: { street: "#9C7A7A", sky: "#B98C8C", energy: "#825656" }, // recovering mauve
  warm: { street: "#DCA1A1", sky: "#FFD6D6", energy: "#C68A8A" }, // rose warming up
  vivid: { street: "#F0AAB0", sky: "#FFD6D6", energy: "#FFB8C0" }, // bright pink
  radiant: { street: "#FFB8C8", sky: "#FFE0E6", energy: "#FFA8B8" }, // radiant pink
};
