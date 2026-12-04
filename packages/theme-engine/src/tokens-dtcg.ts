import type { CompiledTheme, TokenMap } from "./generator.js";
import { DEFAULT_GOV_DEGREE, GOV_DEGREES_BY_ID, type GovDegree } from "./gov-degree.js";

export interface DtcgToken {
  $type: "color" | "dimension" | "fontFamily";
  $value: string;
  $description?: string;
  $extensions?: Record<string, unknown>;
}

export interface W3cDesignTokensDocument {
  $schema: string;
  $description: string;
  $extensions: {
    "dev.ragam-ui": {
      id: string;
      name: string;
      acronym: string;
      category: string;
      govDegree: GovDegree;
      wcagAA: boolean;
      logoSource?: {
        file: string;
        url: string;
      };
    };
  };
  color: {
    light: Record<string, DtcgToken>;
    dark: Record<string, DtcgToken>;
  };
  brand: {
    logoPalette: Record<string, DtcgToken>;
  };
  gov: {
    radius: DtcgToken;
    borderWidth: DtcgToken;
    focusRingWidth: DtcgToken;
    cardTopBar: DtcgToken;
    fontHeading: DtcgToken;
  };
}

function buildColorGroup(
  hexMap: TokenMap,
  oklchMap: TokenMap
): Record<string, DtcgToken> {
  const group: Record<string, DtcgToken> = {};
  const oklchEntries = oklchMap as unknown as Record<string, string>;
  for (const [key, value] of Object.entries(hexMap as unknown as Record<string, string>)) {
    if (!value.startsWith("#")) continue;
    group[key] = {
      $type: "color",
      $value: value,
      ...(oklchEntries[key]
        ? {
            $extensions: {
              "dev.ragam-ui.oklch": oklchEntries[key],
            },
          }
        : {}),
    };
  }
  return group;
}

/**
 * Emits a W3C Design Tokens Community Group (DTCG) JSON document
 * ready for 1-click import into Figma Variables, Tokens Studio, or Style Dictionary.
 */
export function emitW3cDesignTokens(
  theme: CompiledTheme,
  gov: GovDegree = DEFAULT_GOV_DEGREE
): W3cDesignTokensDocument {
  const degree = GOV_DEGREES_BY_ID[gov];
  const paletteEntries = theme.seed.logoPalette?.length
    ? theme.seed.logoPalette
    : [
        { hex: theme.seed.primary, pct: 65 },
        { hex: theme.seed.accent, pct: 35 },
      ];

  const logoPalette: Record<string, DtcgToken> = {};
  paletteEntries.forEach((swatch, idx) => {
    logoPalette[`swatch-${idx + 1}`] = {
      $type: "color",
      $value: swatch.hex,
      $description: `Logo swatch ${idx + 1} (${Math.round(swatch.pct)}% area share)`,
    };
  });

  return {
    $schema: "https://tr.designtokens.org/format/",
    $description: `ragam/ui W3C Design Tokens for ${theme.seed.name} (${theme.seed.acronym}) at ${degree.percent}% ${degree.label}.`,
    $extensions: {
      "dev.ragam-ui": {
        id: theme.seed.id,
        name: theme.seed.name,
        acronym: theme.seed.acronym,
        category: theme.seed.category,
        govDegree: gov,
        wcagAA: theme.audit.light.passesAA && theme.audit.dark.passesAA,
        ...(theme.seed.logoSource
          ? {
              logoSource: {
                file: theme.seed.logoSource.file,
                url: theme.seed.logoSource.url,
              },
            }
          : {}),
      },
    },
    color: {
      light: buildColorGroup(theme.hex.light, theme.oklch.light),
      dark: buildColorGroup(theme.hex.dark, theme.oklch.dark),
    },
    brand: {
      logoPalette,
    },
    gov: {
      radius: {
        $type: "dimension",
        $value: degree.radius,
        $description: `${degree.label} corner radius`,
      },
      borderWidth: {
        $type: "dimension",
        $value: degree.borderWidth,
      },
      focusRingWidth: {
        $type: "dimension",
        $value: degree.focusRingWidth,
      },
      cardTopBar: {
        $type: "dimension",
        $value: degree.cardTopBar,
      },
      fontHeading: {
        $type: "fontFamily",
        $value: degree.fontHeading,
      },
    },
  };
}
