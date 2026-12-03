#!/usr/bin/env node
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import {
  compileTheme,
  emitShadcnThemeJson,
  emitThemeCss,
  extractPaletteFromSvg,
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

function parseFlags(args: string[]): Record<string, string | boolean> {
  const flags: Record<string, string | boolean> = {};
  for (let i = 0; i < args.length; i++) {
    const arg = args[i]!;
    if (arg.startsWith("--")) {
      const key = arg.slice(2);
      const next = args[i + 1];
      if (!next || next.startsWith("--")) {
        flags[key] = true;
      } else {
        flags[key] = next;
        i++;
      }
    }
  }
  return flags;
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
        "  ragam init [--theme indonesia] [--out components.json]  Initialize ragam/ui config + CSS theme",
        "  ragam add <component...> [--dir src]                    Copy owned components into your project",
        "  ragam theme <id|list> [--css|--json]                    Inspect or emit a K/L/P/D theme",
        "  ragam extract --name <n> [--svg file.svg|--primary #..] Extract WCAG AA theme from logo/colors",
        "  ragam search <query>                                    Search all 96 themes and components",
      ].join("\n"),
    };
  }

  if (command === "init") {
    const themeId = typeof flags.theme === "string" ? flags.theme : DEFAULT_THEME_ID;
    const theme = getThemeById(themeId);
    if (!theme) {
      return { exitCode: 1, output: `Theme "${themeId}" not found. Run: ragam theme list` };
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
            tailwindCss: "src/ragam-theme.css",
            componentsDir: "src/components/ragam",
          },
          null,
          2
        ) + "\n",
        "utf8"
      );
      writeFileSync(cssPath, emitThemeCss(theme, { includeThemeBlock: true }) + "\n", "utf8");
    }
    return {
      exitCode: 0,
      output: `Initialized ragam/ui with theme "${theme.seed.name}" (${theme.seed.acronym}).\n- Config: ${configPath}\n- Theme CSS: ${cssPath}`,
    };
  }

  if (command === "add") {
    if (positionals.length === 0) {
      return {
        exitCode: 1,
        output: `Specify component name(s). Available: ${REGISTRY_COMPONENTS.map((c) => c.name).join(", ")}`,
      };
    }
    const baseDir = resolve(cwd, typeof flags.dir === "string" ? flags.dir : "src");
    const written: string[] = [];
    for (const name of positionals) {
      const comp = COMPONENTS_BY_NAME[name];
      if (!comp) {
        return { exitCode: 1, output: `Component "${name}" not found in registry.` };
      }
      for (const file of comp.files) {
        const dest = resolve(baseDir, file.path);
        if (!flags["dry-run"]) {
          mkdirSync(dirname(dest), { recursive: true });
          writeFileSync(dest, file.content + "\n", "utf8");
        }
        written.push(dest);
      }
    }
    return {
      exitCode: 0,
      output: `Added ${positionals.length} component(s):\n${written.map((p) => `- ${p}`).join("\n")}`,
    };
  }

  if (command === "theme") {
    const id = positionals[0];
    if (!id || id === "list") {
      const lines = ALL_THEMES.map(
        (t) => `${t.seed.id.padEnd(18)} [${t.seed.category.padEnd(11)}] ${t.seed.name} (${t.seed.acronym})`
      );
      return { exitCode: 0, output: lines.join("\n") };
    }
    const theme = getThemeById(id);
    if (!theme) {
      return { exitCode: 1, output: `Theme "${id}" not found.` };
    }
    if (flags.json) {
      return { exitCode: 0, output: JSON.stringify(emitShadcnThemeJson(theme), null, 2) };
    }
    return { exitCode: 0, output: emitThemeCss(theme, { includeThemeBlock: true }) };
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
      : emitThemeCss(compiled, { includeThemeBlock: true });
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
