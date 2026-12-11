function hexToRgb(hex) {
  const clean = hex.replace("#", "");
  const full =
    clean.length === 3
      ? clean
          .split("")
          .map((c) => c + c)
          .join("")
      : clean;
  const num = parseInt(full, 16);
  return {
    r: (num >> 16) & 255,
    g: (num >> 8) & 255,
    b: num & 255,
  };
}

function rgbToHex(r, g, b) {
  const clamp = (n) => Math.max(0, Math.min(255, Math.round(n)));
  return (
    "#" +
    [clamp(r), clamp(g), clamp(b)]
      .map((v) => v.toString(16).padStart(2, "0"))
      .join("")
  );
}

function mixHex(hexA, hexB, weightB) {
  const a = hexToRgb(hexA);
  const b = hexToRgb(hexB);
  const w = Math.max(0, Math.min(1, weightB));
  return rgbToHex(
    a.r * (1 - w) + b.r * w,
    a.g * (1 - w) + b.g * w,
    a.b * (1 - w) + b.b * w
  );
}

function rgba(hex, alpha) {
  const { r, g, b } = hexToRgb(hex);
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

function buildModeVars({
  scheme,
  bg,
  surface,
  elevated,
  footer,
  border,
  borderStrong,
  text,
  textSecondary,
  textMuted,
  primary,
  primaryHover,
  primaryFg,
  secondary,
}) {
  const isDark = scheme === "dark";
  return {
    scheme,
    bg,
    primary,
    secondary,
    particleOpacity: isDark ? 0.23 : 0.19,
    vars: {
      "--bg-canvas": bg,
      "--bg-surface": surface,
      "--bg-elevated": elevated,
      "--bg-glass": rgba(bg, 0.88),
      "--bg-footer": footer,
      "--border-subtle": border,
      "--border-strong": borderStrong,
      "--text-primary": text,
      "--text-secondary": textSecondary,
      "--text-muted": textMuted,
      "--accent-primary": primary,
      "--accent-primary-hover": primaryHover,
      "--accent-primary-soft": rgba(primary, isDark ? 0.14 : 0.09),
      "--accent-primary-border": rgba(primary, isDark ? 0.34 : 0.28),
      "--accent-primary-fg": primaryFg,
      "--accent-secondary": secondary,
      "--accent-secondary-soft": rgba(secondary, isDark ? 0.13 : 0.09),
      "--accent-secondary-border": rgba(secondary, isDark ? 0.32 : 0.28),
      "--grid-line": rgba(text, isDark ? 0.032 : 0.04),
      "--glow-top": rgba(primary, isDark ? 0.09 : 0.07),
      "--spotlight": rgba(primary, isDark ? 0.075 : 0.06),
      "--shadow-card": isDark
        ? "0 4px 20px rgba(0, 0, 0, 0.24)"
        : "0 1px 3px rgba(24, 24, 27, 0.05), 0 8px 24px rgba(24, 24, 27, 0.04)",
      "--shadow-dock": isDark
        ? "0 14px 36px rgba(0, 0, 0, 0.48)"
        : "0 12px 36px rgba(24, 24, 27, 0.12), 0 2px 6px rgba(24, 24, 27, 0.06)",
    },
  };
}

function defineDualPalette({
  id,
  group,
  label,
  note,
  darkBg,
  darkText = "#dce2eb",
  darkPrimary,
  darkSecondary,
  lightBg,
  lightText = "#1d2126",
  lightPrimary,
  lightSecondary,
}) {
  const dark = buildModeVars({
    scheme: "dark",
    bg: darkBg,
    surface: mixHex(darkBg, "#ffffff", 0.045),
    elevated: mixHex(darkBg, "#ffffff", 0.09),
    footer: mixHex(darkBg, "#000000", 0.18),
    border: mixHex(darkBg, darkText, 0.14),
    borderStrong: mixHex(darkBg, darkText, 0.24),
    text: darkText,
    textSecondary: mixHex(darkText, darkBg, 0.22),
    textMuted: mixHex(darkText, darkBg, 0.42),
    primary: darkPrimary,
    primaryHover: mixHex(darkPrimary, "#ffffff", 0.16),
    primaryFg: mixHex(darkBg, "#000000", 0.35),
    secondary: darkSecondary,
  });

  const light = buildModeVars({
    scheme: "light",
    bg: lightBg,
    surface: mixHex(lightBg, "#ffffff", 0.68),
    elevated: mixHex(lightBg, lightText, 0.055),
    footer: mixHex(lightBg, lightText, 0.065),
    border: mixHex(lightBg, lightText, 0.12),
    borderStrong: mixHex(lightBg, lightText, 0.24),
    text: lightText,
    textSecondary: mixHex(lightText, lightBg, 0.24),
    textMuted: mixHex(lightText, lightBg, 0.43),
    primary: lightPrimary,
    primaryHover: mixHex(lightPrimary, "#000000", 0.16),
    primaryFg: "#ffffff",
    secondary: lightSecondary,
  });

  return { id, group, label, note, dark, light };
}

export const PALETTE_GROUPS = [
  { id: "slate", label: "Slate, Frost & Cool Neutrals" },
  { id: "warm", label: "Warm, Earthy & Forest Tones" },
  { id: "editorial", label: "Editorial & Classic Reading" },
];

export const PALETTES = [
  // Slate, Frost & Cool Neutrals (8)
  defineDualPalette({
    id: "graphite",
    group: "slate",
    label: "Calm Graphite",
    note: "Balanced slate & muted sage",
    darkBg: "#1b1f26",
    darkText: "#d9dfe8",
    darkPrimary: "#6cb49f",
    darkSecondary: "#d4a973",
    lightBg: "#f5f7f6",
    lightText: "#1c2221",
    lightPrimary: "#11695e",
    lightSecondary: "#a65d1b",
  }),
  defineDualPalette({
    id: "nord-frost",
    group: "slate",
    label: "Nordic Frost",
    note: "Polar slate & arctic frost",
    darkBg: "#242933",
    darkText: "#e2e7f0",
    darkPrimary: "#88c0d0",
    darkSecondary: "#a3be8c",
    lightBg: "#f3f6fa",
    lightText: "#1c2330",
    lightPrimary: "#23648a",
    lightSecondary: "#3d6e47",
  }),
  defineDualPalette({
    id: "tokyo-storm",
    group: "slate",
    label: "Tokyo Storm",
    note: "Twilight blue & crisp mint",
    darkBg: "#1f2335",
    darkText: "#d5ddf2",
    darkPrimary: "#7aa2f7",
    darkSecondary: "#73daca",
    lightBg: "#f3f5fb",
    lightText: "#1b2033",
    lightPrimary: "#2c54b8",
    lightSecondary: "#0e756b",
  }),
  defineDualPalette({
    id: "catppuccin-frappe",
    group: "slate",
    label: "Frappé Lavender",
    note: "Velvet slate & soft lavender",
    darkBg: "#232634",
    darkText: "#dce0f2",
    darkPrimary: "#babbf1",
    darkSecondary: "#ef9f76",
    lightBg: "#f4f4fa",
    lightText: "#232536",
    lightPrimary: "#5851a8",
    lightSecondary: "#b05127",
  }),
  defineDualPalette({
    id: "one-dark",
    group: "slate",
    label: "Studio Charcoal",
    note: "Clean studio ink & sky",
    darkBg: "#21252b",
    darkText: "#d7dce5",
    darkPrimary: "#6eb4ee",
    darkSecondary: "#98c379",
    lightBg: "#f5f7fa",
    lightText: "#1d2229",
    lightPrimary: "#1b64a8",
    lightSecondary: "#3d6e2e",
  }),
  defineDualPalette({
    id: "oceanic-slate",
    group: "slate",
    label: "Oceanic Mist",
    note: "Deep sea teal & seafoam",
    darkBg: "#1b2830",
    darkText: "#d8e3e8",
    darkPrimary: "#66b2b2",
    darkSecondary: "#7ba7d4",
    lightBg: "#f2f7f8",
    lightText: "#18262d",
    lightPrimary: "#0e6b70",
    lightSecondary: "#29588a",
  }),
  defineDualPalette({
    id: "palenight",
    group: "slate",
    label: "Palenight Dusk",
    note: "Indigo dusk & muted lilac",
    darkBg: "#232637",
    darkText: "#d8dcf0",
    darkPrimary: "#b896e0",
    darkSecondary: "#7cc2ba",
    lightBg: "#f6f4fb",
    lightText: "#232036",
    lightPrimary: "#6941a0",
    lightSecondary: "#156e67",
  }),
  defineDualPalette({
    id: "indigo",
    group: "slate",
    label: "Midnight Indigo",
    note: "Slate-blue & calm periwinkle",
    darkBg: "#171b24",
    darkText: "#d8e0ec",
    darkPrimary: "#7da4e0",
    darkSecondary: "#68b8b0",
    lightBg: "#f4f7fc",
    lightText: "#161d2b",
    lightPrimary: "#2452a3",
    lightSecondary: "#136e66",
  }),

  // Warm, Earthy & Forest Tones (8)
  defineDualPalette({
    id: "warm-dusk",
    group: "warm",
    label: "Warm Dusk",
    note: "Umber earth & muted sand",
    darkBg: "#1d1a18",
    darkText: "#dfd8cf",
    darkPrimary: "#d49b6a",
    darkSecondary: "#7fb08a",
    lightBg: "#faf6f1",
    lightText: "#27211c",
    lightPrimary: "#9a501d",
    lightSecondary: "#2f6b40",
  }),
  defineDualPalette({
    id: "everforest",
    group: "warm",
    label: "Everforest Moss",
    note: "Woodland moss & warm clay",
    darkBg: "#232a27",
    darkText: "#d9dfd3",
    darkPrimary: "#a7c080",
    darkSecondary: "#e09c7b",
    lightBg: "#f5f4ec",
    lightText: "#242b24",
    lightPrimary: "#466e26",
    lightSecondary: "#9e4f2b",
  }),
  defineDualPalette({
    id: "rose-pine",
    group: "warm",
    label: "Rosé Pine",
    note: "Muted plum & dusty rose",
    darkBg: "#232136",
    darkText: "#e0def4",
    darkPrimary: "#ea9a97",
    darkSecondary: "#9ccfd8",
    lightBg: "#faf4ed",
    lightText: "#2d283e",
    lightPrimary: "#9c4050",
    lightSecondary: "#226b78",
  }),
  defineDualPalette({
    id: "gruvbox-soft",
    group: "warm",
    label: "Gruvbox Soft",
    note: "Warm stone & harvest ochre",
    darkBg: "#282624",
    darkText: "#e3d9c6",
    darkPrimary: "#d8a657",
    darkSecondary: "#8ec07c",
    lightBg: "#f8f3e6",
    lightText: "#2b2622",
    lightPrimary: "#945a0c",
    lightSecondary: "#376b33",
  }),
  defineDualPalette({
    id: "espresso-crema",
    group: "warm",
    label: "Espresso Crema",
    note: "Roast cocoa & warm crema",
    darkBg: "#1f1916",
    darkText: "#e3d9d2",
    darkPrimary: "#d8a47f",
    darkSecondary: "#8ab17d",
    lightBg: "#faf5f0",
    lightText: "#29201b",
    lightPrimary: "#8f4e25",
    lightSecondary: "#396935",
  }),
  defineDualPalette({
    id: "terracotta-night",
    group: "warm",
    label: "Terracotta Clay",
    note: "Baked clay & sage leaf",
    darkBg: "#211a19",
    darkText: "#e4dad6",
    darkPrimary: "#df846a",
    darkSecondary: "#81b29a",
    lightBg: "#faf4f1",
    lightText: "#2b1f1d",
    lightPrimary: "#a8442a",
    lightSecondary: "#296b52",
  }),
  defineDualPalette({
    id: "zenburn-olive",
    group: "warm",
    label: "Zenburn Olive",
    note: "Muted olive & soft wheat",
    darkBg: "#262825",
    darkText: "#dcdccc",
    darkPrimary: "#cbb88f",
    darkSecondary: "#8ab08a",
    lightBg: "#f5f5ee",
    lightText: "#262923",
    lightPrimary: "#6b5a28",
    lightSecondary: "#366939",
  }),
  defineDualPalette({
    id: "ayu-mirage",
    group: "warm",
    label: "Ayu Amber",
    note: "Twilight slate & marigold",
    darkBg: "#1f2430",
    darkText: "#d8dde6",
    darkPrimary: "#e6b86a",
    darkSecondary: "#6ec4d9",
    lightBg: "#faf7f2",
    lightText: "#21242c",
    lightPrimary: "#9c5f0b",
    lightSecondary: "#146e82",
  }),

  // Editorial & Classic Reading (6)
  defineDualPalette({
    id: "paper",
    group: "editorial",
    label: "Warm Paper",
    note: "Alabaster ink & sage teal",
    darkBg: "#1c1b19",
    darkText: "#e4dfd7",
    darkPrimary: "#64b5ad",
    darkSecondary: "#d49a5a",
    lightBg: "#faf8f5",
    lightText: "#1c1e1d",
    lightPrimary: "#0f766e",
    lightSecondary: "#b45309",
  }),
  defineDualPalette({
    id: "sepia",
    group: "editorial",
    label: "Sepia Linen",
    note: "Archival cream & olive ink",
    darkBg: "#211c16",
    darkText: "#e3dacd",
    darkPrimary: "#9ec267",
    darkSecondary: "#d68c60",
    lightBg: "#f4efe6",
    lightText: "#2a2118",
    lightPrimary: "#3f6212",
    lightSecondary: "#9a3412",
  }),
  defineDualPalette({
    id: "nordic-day",
    group: "editorial",
    label: "Editorial Cobalt",
    note: "Crisp paper & classic cobalt",
    darkBg: "#181d26",
    darkText: "#dce2ec",
    darkPrimary: "#76a4f0",
    darkSecondary: "#5cc2b5",
    lightBg: "#f6f8fb",
    lightText: "#151c28",
    lightPrimary: "#1d4ed8",
    lightSecondary: "#0f766e",
  }),
  defineDualPalette({
    id: "sakura-stone",
    group: "editorial",
    label: "Soft Parchment",
    note: "Stone parchment & plum",
    darkBg: "#221d20",
    darkText: "#e4dce0",
    darkPrimary: "#d490b5",
    darkSecondary: "#7ec2a6",
    lightBg: "#f7f3f0",
    lightText: "#261f22",
    lightPrimary: "#7e3b64",
    lightSecondary: "#3d6b58",
  }),
  defineDualPalette({
    id: "kanagawa-wave",
    group: "editorial",
    label: "Kanagawa Ink",
    note: "Sumi ink & woodblock gold",
    darkBg: "#1f1f28",
    darkText: "#dcd7ba",
    darkPrimary: "#7e9cd8",
    darkSecondary: "#dca561",
    lightBg: "#f6f3ea",
    lightText: "#23232c",
    lightPrimary: "#345496",
    lightSecondary: "#995c16",
  }),
  defineDualPalette({
    id: "solarized-slate",
    group: "editorial",
    label: "Solarized",
    note: "Classic precision teal & gold",
    darkBg: "#12262e",
    darkText: "#d6e0e0",
    darkPrimary: "#4db6ac",
    darkSecondary: "#d1a34b",
    lightBg: "#f7f2e4",
    lightText: "#182c33",
    lightPrimary: "#0e756d",
    lightSecondary: "#9c680e",
  }),
];

export const DEFAULT_PALETTE_ID = "graphite";
export const DEFAULT_THEME_MODE = "dark";

export function resolvePalette(id, mode = DEFAULT_THEME_MODE) {
  const base = PALETTES.find((p) => p.id === id) || PALETTES[0];
  const variant = mode === "light" ? base.light : base.dark;
  return {
    id: base.id,
    label: base.label,
    note: base.note,
    group: base.group,
    mode: variant.scheme,
    ...variant,
  };
}
