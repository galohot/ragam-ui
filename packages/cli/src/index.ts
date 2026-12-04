#!/usr/bin/env node
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import {
  compileTheme,
  emitShadcnThemeJson,
  emitThemeCss,
  emitW3cDesignTokens,
  extractPaletteFromSvg,
  isGovDegree,
  swapPrimaryAccent,
  type GovDegree,
  type ThemeCategory,
} from "@ragam-ui/theme-engine";
import {
  ALL_THEMES,
  COMPONENTS_BY_NAME,
  DEFAULT_THEME_ID,
  REGISTRY_COMPONENTS,
  getThemeById,
  searchThemes,
} from "@ragam-ui/registry";
import { getRegistryLibs } from "@ragam-ui/registry/node";

// Flags that never take a value, so `ragam add --overwrite button` keeps "button" as a positional.
const BOOLEAN_FLAGS = new Set(["dry-run", "overwrite", "swap", "json"]);

function parseFlags(args: string[]): Record<string, string | boolean> {
  const flags: Record<string, string | boolean> = {};
  for (let i = 0; i < args.length; i++) {
    const arg = args[i]!;
    if (arg.startsWith("--")) {
      const key = arg.slice(2);
      const next = args[i + 1];
      if (BOOLEAN_FLAGS.has(key) || !next || next.startsWith("--")) {
        flags[key] = true;
      } else {
        flags[key] = next;
        i++;
      }
    }
  }
  return flags;
}

function resolveTransitiveItems(names: string[]): {
  files: { path: string; content: string }[];
  resolvedNames: string[];
  dependencies: string[];
  missing?: string;
} {
  const libsByName = Object.fromEntries(getRegistryLibs().map((l) => [l.name, l]));
  const visited = new Set<string>();
  const resolvedNames: string[] = [];
  const files: { path: string; content: string }[] = [];
  const dependencies = new Set<string>();

  const visit = (name: string): string | undefined => {
    if (visited.has(name)) return undefined;

    const lib = libsByName[name];
    if (lib) {
      visited.add(name);
      resolvedNames.push(name);
      files.push(...lib.files);
      lib.dependencies.forEach((d) => dependencies.add(d));
      return undefined;
    }

    const comp = COMPONENTS_BY_NAME[name];
    if (!comp) return name;

    visited.add(name);
    for (const dep of comp.registryDependencies) {
      const missing = visit(dep);
      if (missing) return missing;
    }
    resolvedNames.push(name);
    files.push(...comp.files);
    comp.dependencies.forEach((d) => dependencies.add(d));
    return undefined;
  };

  for (const name of names) {
    const missing = visit(name);
    if (missing) return { files: [], resolvedNames: [], dependencies: [], missing };
  }

  return { files, resolvedNames, dependencies: [...dependencies].sort() };
}

export function runCli(argv: string[], cwd = process.cwd()): { exitCode: number; output: string } {
  const [command, ...rest] = argv;
  const flags = parseFlags(rest);
  const positionals = rest.filter((arg, idx) => {
    if (arg.startsWith("--")) return false;
    const prev = rest[idx - 1];
    if (prev && prev.startsWith("--") && flags[prev.slice(2)] === arg) return false;
    return true;
  });

  if (!command || command === "help" || command === "--help" || command === "-h") {
    return {
      exitCode: 0,
      output: [
        "ragam-ui — AI-first Indonesian UI component registry & K/L/P/D theme CLI",
        "",
        "Commands:",
        "  ragam init [--theme indonesia] [--format oklch|hsl|hex] [--gov modern|civic|birokrasi|protokoler] [--swap]  Initialize config + CSS theme",
        "  ragam add <component...> [--dir src] [--overwrite]                Copy components + libs (keeps existing files)",
        "  ragam theme <id|list> [--format oklch|hsl|hex|tokens] [--gov ...] [--swap] [--json]  Inspect or emit a K/L/P/D theme",
        "  ragam extract --name <n> [--svg file.svg|--primary #..]           Extract WCAG AA theme from logo",
        "  ragam search <query>                                              Search 96 themes & 71 components",
      ].join("\n"),
    };
  }

  const formatRaw = flags.format === undefined ? "oklch" : flags.format;
  const allowTokensFormat = command === "theme";
  if (
    formatRaw !== "oklch" &&
    formatRaw !== "hsl" &&
    formatRaw !== "hex" &&
    !(allowTokensFormat && formatRaw === "tokens")
  ) {
    // A typo must not silently emit OKLCH into a Tailwind v3 project that reads hsl(var(--x)).
    return {
      exitCode: 1,
      output: `Unknown --format "${String(formatRaw)}". Use one of: ${allowTokensFormat ? "oklch, hsl, hex, tokens" : "oklch, hsl, hex"}.`,
    };
  }
  const format = formatRaw as "oklch" | "hsl" | "hex" | "tokens";

  let govFlag: GovDegree | undefined;
  if (flags.gov !== undefined) {
    if (typeof flags.gov !== "string" || !isGovDegree(flags.gov)) {
      return {
        exitCode: 1,
        output: `Unknown --gov "${String(flags.gov)}". Use one of: modern, civic, birokrasi, protokoler.`,
      };
    }
    govFlag = flags.gov;
  }

  if (command === "init") {
    const themeId = typeof flags.theme === "string" ? flags.theme : DEFAULT_THEME_ID;
    let theme = getThemeById(themeId);
    if (!theme) {
      return { exitCode: 1, output: `Theme "${themeId}" not found. Run: ragam theme list` };
    }
    if (flags.swap) {
      theme = swapPrimaryAccent(theme);
    }
    const configPath = resolve(cwd, typeof flags.out === "string" ? flags.out : "ragam.json");
    const cssPath = resolve(cwd, typeof flags.css === "string" ? flags.css : "src/ragam-theme.css");
    if (!flags["dry-run"]) {
      mkdirSync(dirname(configPath), { recursive: true });
      mkdirSync(dirname(cssPath), { recursive: true });
      writeFileSync(
        configPath,
        JSON.stringify(
          {
            $schema: "https://staging.ragam-ui.pages.dev/r/index.json",
            theme: theme.seed.id,
            format,
            gov: govFlag ?? "civic",
            swapped: Boolean(flags.swap),
            tailwindCss: "src/ragam-theme.css",
            componentsDir: "src/components",
          },
          null,
          2
        ) + "\n",
        "utf8"
      );
      writeFileSync(
        cssPath,
        emitThemeCss(theme, {
          format: format === "tokens" ? "oklch" : format,
          includeThemeBlock: format === "oklch",
          gov: govFlag,
        }) + "\n",
        "utf8"
      );
    }
    return {
      exitCode: 0,
      output: `Initialized ragam/ui with theme "${theme.seed.name}" (${theme.seed.acronym}, ${format}).\n- Config: ${configPath}\n- Theme CSS: ${cssPath}`,
    };
  }

  if (command === "add") {
    if (positionals.length === 0) {
      return {
        exitCode: 1,
        output: `Specify component name(s). Available (${REGISTRY_COMPONENTS.length}): ${REGISTRY_COMPONENTS.slice(0, 12).map((c) => c.name).join(", ")}...`,
      };
    }
    const baseDir = resolve(cwd, typeof flags.dir === "string" ? flags.dir : "src");
    const resolved = resolveTransitiveItems(positionals);
    if (resolved.missing) {
      return { exitCode: 1, output: `Component "${resolved.missing}" not found in registry.` };
    }

    // Never replace a file the user already has (their own lib/utils.ts or a customised
    // components/ui/*) unless they pass --overwrite.
    const written: string[] = [];
    const skipped: string[] = [];
    const seen = new Set<string>();
    for (const file of resolved.files) {
      const dest = resolve(baseDir, file.path);
      if (seen.has(dest)) continue;
      seen.add(dest);
      if (!flags.overwrite && existsSync(dest)) {
        skipped.push(dest);
        continue;
      }
      if (!flags["dry-run"]) {
        mkdirSync(dirname(dest), { recursive: true });
        writeFileSync(dest, file.content + "\n", "utf8");
      }
      written.push(dest);
    }

    const lines = [
      `Resolved ${resolved.resolvedNames.length} item(s) [${resolved.resolvedNames.join(", ")}].`,
      `Wrote ${written.length} file(s)${written.length > 0 ? ":" : "."}`,
      ...written.map((p) => `- ${p}`),
    ];
    if (skipped.length > 0) {
      lines.push(
        `Skipped ${skipped.length} existing file(s) (re-run with --overwrite to replace):`,
        ...skipped.map((p) => `- ${p}`)
      );
    }
    // A kept lib/utils.ts without cn() leaves every added component unable to compile.
    const utilsPath = resolve(baseDir, "lib/utils.ts");
    if (skipped.includes(utilsPath) && !/\bcn\b/.test(readFileSync(utilsPath, "utf8"))) {
      lines.push(
        `Warning: ${utilsPath} has no cn() export, which the added components import. Add:`,
        `  import { clsx, type ClassValue } from "clsx";`,
        `  import { twMerge } from "tailwind-merge";`,
        `  export function cn(...inputs: ClassValue[]) { return twMerge(clsx(inputs)); }`
      );
    }
    if (resolved.dependencies.length > 0) {
      lines.push(`Install dependencies: npm install ${resolved.dependencies.join(" ")}`);
    }
    return { exitCode: 0, output: lines.join("\n") };
  }

  if (command === "theme") {
    const id = positionals[0];
    if (!id || id === "list") {
      const lines = ALL_THEMES.map(
        (t) => `${t.seed.id.padEnd(18)} [${t.seed.category.padEnd(11)}] ${t.seed.name} (${t.seed.acronym})`
      );
      return { exitCode: 0, output: lines.join("\n") };
    }
    let theme = getThemeById(id);
    if (!theme) {
      return { exitCode: 1, output: `Theme "${id}" not found.` };
    }
    if (flags.swap) {
      theme = swapPrimaryAccent(theme);
    }
    if (flags.json) {
      return { exitCode: 0, output: JSON.stringify(emitShadcnThemeJson(theme), null, 2) };
    }
    if (format === "tokens") {
      return {
        exitCode: 0,
        output: JSON.stringify(emitW3cDesignTokens(theme, govFlag), null, 2),
      };
    }
    return {
      exitCode: 0,
      output: emitThemeCss(theme, { format, includeThemeBlock: format === "oklch", gov: govFlag }),
    };
  }

  if (command === "extract") {
    const name = typeof flags.name === "string" ? flags.name : "Custom Instansi";
    const acronym =
      typeof flags.acronym === "string"
        ? flags.acronym
        : name.slice(0, 6).toUpperCase().replace(/\s+/g, "");
    let primary = typeof flags.primary === "string" ? flags.primary : "#005BAC";
    let accent = typeof flags.accent === "string" ? flags.accent : "#D97706";

    if (typeof flags.svg === "string") {
      const svgContent = readFileSync(resolve(cwd, flags.svg), "utf8");
      const extracted = extractPaletteFromSvg(svgContent);
      primary = extracted.primary;
      accent = extracted.accent;
    }

    const category = (
      typeof flags.category === "string" ? flags.category : "custom"
    ) as ThemeCategory;
    const id = name
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "");

    const compiled = compileTheme({
      id,
      name,
      shortName: name,
      acronym,
      category,
      primary,
      accent,
      tagline: `Extracted WCAG AA theme for ${name}.`,
      motif: "shield",
    });

    const output = flags.json
      ? JSON.stringify(emitShadcnThemeJson(compiled), null, 2)
      : emitThemeCss(compiled, {
          format: format === "tokens" ? "oklch" : format,
          includeThemeBlock: format === "oklch",
        });
    return { exitCode: 0, output };
  }

  if (command === "search") {
    const query = positionals.join(" ");
    const themes = searchThemes(query).slice(0, 12);
    const comps = REGISTRY_COMPONENTS.filter((c) =>
      `${c.name} ${c.title} ${c.description}`.toLowerCase().includes(query.toLowerCase())
    );
    const out = [
      `Themes (${themes.length}):`,
      ...themes.map((t) => `  - ${t.seed.id}: ${t.seed.name} (${t.seed.acronym})`),
      `Components (${comps.length}):`,
      ...comps.map((c) => `  - ${c.name}: ${c.title}`),
    ];
    return { exitCode: 0, output: out.join("\n") };
  }

  return { exitCode: 1, output: `Unknown command "${command}". Run: ragam help` };
}

const isDirectRun =
  process.argv[1] &&
  (process.argv[1].endsWith("/cli/src/index.ts") ||
    process.argv[1].endsWith("/cli/dist/index.js") ||
    process.argv[1].endsWith("/ragam") ||
    process.argv[1].endsWith("/ragam-ui"));

if (isDirectRun) {
  const result = runCli(process.argv.slice(2));
  if (result.exitCode === 0) {
    console.log(result.output);
  } else {
    console.error(result.output);
  }
  process.exit(result.exitCode);
}
