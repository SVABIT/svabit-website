export type BrandThemeId = "carbon" | "espresso" | "ocean" | "indigo";
export type AppearanceMode = "dark" | "light";

export interface BrandThemeConfig {
  id: BrandThemeId;
  name: string;
  shortName: string;
  personality: string;
  lightName: string;
  lightShortName: string;
  lightPersonality: string;
  swatches: {
    dark: [string, string, string];
    light: [string, string, string];
  };
}

export const DEFAULT_THEME: BrandThemeId = "carbon";
export const DEFAULT_MODE: AppearanceMode = "dark";

export const THEME_STORAGE_KEY = "svabit-brand-theme";
export const MODE_STORAGE_KEY = "svabit-appearance-mode";

/**
 * To permanently remove a brand theme after brand evaluation:
 * 1. Delete its entry from BRAND_THEMES below.
 * 2. Delete its stylesheet under src/styles/themes/<id>.css and remove its import in src/styles/globals.css.
 * 3. Update DEFAULT_THEME if the removed theme was the default.
 * 4. Update BrandThemeId union type above.
 */
export const BRAND_THEMES: BrandThemeConfig[] = [
  {
    id: "carbon",
    name: "Carbon & Acid Lime",
    shortName: "Carbon",
    personality: "AI-native, bold, high-contrast engineering",
    lightName: "Forest Slate (Light)",
    lightShortName: "Forest",
    lightPersonality: "Deep evergreen accent on crisp warm paper",
    swatches: {
      dark: ["#121412", "#252A23", "#D2FA52"],
      light: ["#F7F8F5", "#ECEFE9", "#1F4D2E"],
    },
  },
  {
    id: "espresso",
    name: "Espresso & Champagne Gold",
    shortName: "Espresso",
    personality: "Warm, mature, composed enterprise software",
    lightName: "Umber Bronze (Light)",
    lightShortName: "Umber",
    lightPersonality: "Rich espresso brown on warm ivory canvas",
    swatches: {
      dark: ["#1A1715", "#28231F", "#DFC49B"],
      light: ["#FAF6EF", "#EFE8DD", "#5C3D1E"],
    },
  },
  {
    id: "ocean",
    name: "Deep Ocean & Arctic Blue",
    shortName: "Ocean",
    personality: "Calm, analytical, trustworthy precision",
    lightName: "Midnight Navy (Light)",
    lightShortName: "Navy",
    lightPersonality: "Deep ocean navy on clean cool-white canvas",
    swatches: {
      dark: ["#101D27", "#1A2C3B", "#91CFEF"],
      light: ["#F0F7FA", "#DFEDF3", "#123E5E"],
    },
  },
  {
    id: "indigo",
    name: "Slate & Royal Indigo",
    shortName: "Indigo",
    personality: "Modern, authoritative B2B SaaS precision",
    lightName: "Royal Indigo (Light)",
    lightShortName: "Indigo",
    lightPersonality: "Deep royal indigo on crisp alabaster white",
    swatches: {
      dark: ["#10121C", "#1D2132", "#A5B4FC"],
      light: ["#F8F9FC", "#EFF1F7", "#3730A3"],
    },
  },
];

export const VALID_THEME_IDS: BrandThemeId[] = BRAND_THEMES.map((t) => t.id);
export const VALID_MODES: AppearanceMode[] = ["dark", "light"];

export function isValidThemeId(value: string | null | undefined): value is BrandThemeId {
  return Boolean(value && VALID_THEME_IDS.includes(value as BrandThemeId));
}

export function isValidAppearanceMode(value: string | null | undefined): value is AppearanceMode {
  return Boolean(value && VALID_MODES.includes(value as AppearanceMode));
}
