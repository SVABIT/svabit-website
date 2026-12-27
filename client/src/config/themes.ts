export type BrandThemeId = "carbon";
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
];

export const VALID_THEME_IDS: BrandThemeId[] = BRAND_THEMES.map((t) => t.id);
export const VALID_MODES: AppearanceMode[] = ["dark", "light"];

export function isValidThemeId(value: string | null): value is BrandThemeId {
  return value !== null && (VALID_THEME_IDS as string[]).includes(value);
}

export function isValidAppearanceMode(value: string | null): value is AppearanceMode {
  return value !== null && (VALID_MODES as string[]).includes(value);
}
