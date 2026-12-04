#!/usr/bin/env node
import * as readline from "node:readline";
import {
  compileTheme,
  emitShadcnThemeJson,
  emitThemeCss,
  emitW3cDesignTokens,
  isGovDegree,
  type GovDegree,
  type ThemeCategory,
} from "@ragam-ui/theme-engine";
import {
  ALL_THEMES,
  COMPONENTS_BY_NAME,
  REGISTRY_COMPONENTS,
  getThemeById,
  searchThemes,
} from "@ragam-ui/registry";
import { getRegistryLibs } from "@ragam-ui/registry/node";

export interface JsonRpcRequest {
  jsonrpc: "2.0";
  id?: string | number | null;
  method: string;
  params?: Record<string, unknown>;
}

export interface JsonRpcResponse {
  jsonrpc: "2.0";
  id: string | number | null;
  result?: unknown;
  error?: { code: number; message: string };
}

export const MCP_TOOLS = [
  {
    name: "list_themes",
    description:
      "Search or list Indonesian & K/L/P/D UI themes (Indonesia National, 30 Kementerian, 14 Lembaga, 38 Provinsi, Ecosystem).",
    inputSchema: {
      type: "object",
      properties: {
        query: { type: "string", description: "Optional search keyword, acronym, or province." },
        category: {
          type: "string",
          enum: ["all", "national", "kementerian", "lembaga", "provinsi", "ecosystem"],
        },
      },
    },
  },
  {
    name: "get_theme",
    description:
      "Get full WCAG-verified OKLCH CSS variables and shadcn registry JSON for an Indonesian theme by ID.",
    inputSchema: {
      type: "object",
      required: ["id"],
      properties: {
        id: { type: "string", description: "Theme ID, e.g. indonesia, kemenlu, kemenkeu, prov-jakarta." },
        gov: {
          type: "string",
          enum: ["modern", "civic", "birokrasi", "protokoler"],
          description: "Optional Gov Formality Degree (0% modern -> 35% civic -> 70% birokrasi -> 100% protokoler).",
        },
      },
    },
  },
  {
    name: "list_components",
    description: "List all Indonesian domain and core UI components in the ragam/ui registry.",
    inputSchema: { type: "object", properties: {} },
  },
  {
    name: "get_component",
    description:
      "Retrieve copy-owned component source code, props specification, and AI usage rules.",
    inputSchema: {
      type: "object",
      required: ["name"],
      properties: {
        name: {
          type: "string",
          description:
            "Component or lib name, e.g. nik-input, rupiah-input, kop-surat, utils, id-utils.",
        },
      },
    },
  },
  {
    name: "generate_theme_from_colors",
    description:
      "Generate a WCAG AA compliant OKLCH theme (light & dark CSS + shadcn JSON) from any institution logo's primary and accent hex colors.",
    inputSchema: {
      type: "object",
      required: ["name", "primary", "accent"],
      properties: {
        name: { type: "string" },
        acronym: { type: "string" },
        primary: { type: "string", description: "Hex color like #005BAC" },
        accent: { type: "string", description: "Hex color like #D97706" },
      },
    },
  },
];

export function handleMcpRequest(req: JsonRpcRequest): JsonRpcResponse | null {
  const id = req.id ?? null;

  if (req.method === "notifications/initialized") {
    return null;
  }

  if (req.method === "initialize") {
    return {
      jsonrpc: "2.0",
      id,
      result: {
        protocolVersion: "2024-11-05",
        capabilities: { tools: {} },
        serverInfo: { name: "ragam-ui-mcp", version: "0.1.0" },
      },
    };
  }

  if (req.method === "tools/list") {
    return { jsonrpc: "2.0", id, result: { tools: MCP_TOOLS } };
  }

  if (req.method === "tools/call") {
    const toolName = String(req.params?.name ?? "");
    const args = (req.params?.arguments ?? {}) as Record<string, unknown>;

    if (toolName === "list_themes") {
      const q = typeof args.query === "string" ? args.query : "";
      const category = (typeof args.category === "string" ? args.category : "all") as
        | ThemeCategory
        | "all";
      const matches = searchThemes(q, category).map((t) => ({
        id: t.seed.id,
        name: t.seed.name,
        acronym: t.seed.acronym,
        category: t.seed.category,
        region: t.seed.region,
        primaryHex: t.hex.light.primary,
        wcagAA: t.audit.light.passesAA && t.audit.dark.passesAA,
      }));
      return {
        jsonrpc: "2.0",
        id,
        result: {
          content: [{ type: "text", text: JSON.stringify({ total: ALL_THEMES.length, matches }, null, 2) }],
        },
      };
    }

    if (toolName === "get_theme") {
      const theme = getThemeById(String(args.id ?? ""));
      if (!theme) {
        return {
          jsonrpc: "2.0",
          id,
          error: { code: -32602, message: `Theme "${String(args.id)}" not found.` },
        };
      }
      const gov = typeof args.gov === "string" && isGovDegree(args.gov) ? (args.gov as GovDegree) : undefined;
      return {
        jsonrpc: "2.0",
        id,
        result: {
          content: [
            {
              type: "text",
              text: JSON.stringify(
                {
                  registryJson: emitShadcnThemeJson(theme),
                  w3cTokens: emitW3cDesignTokens(theme, gov),
                  govDegree: gov ?? null,
                  css: emitThemeCss(theme, { includeThemeBlock: true, gov }),
                  audit: theme.audit,
                },
                null,
                2
              ),
            },
          ],
        },
      };
    }

    if (toolName === "list_components") {
      return {
        jsonrpc: "2.0",
        id,
        result: {
          content: [
            {
              type: "text",
              text: JSON.stringify(
                [
                  ...REGISTRY_COMPONENTS.map((c) => ({
                    name: c.name,
                    title: c.title,
                    category: c.category,
                    description: c.description,
                  })),
                  ...getRegistryLibs().map((l) => ({
                    name: l.name,
                    title: l.title,
                    category: "lib",
                    description: l.description,
                  })),
                ],
                null,
                2
              ),
            },
          ],
        },
      };
    }

    if (toolName === "get_component") {
      const name = String(args.name ?? "");
      // Components import @/lib/utils and @/lib/ragam-id, so their registryDependencies
      // name the "utils" and "id-utils" libs; serve those too.
      const comp = COMPONENTS_BY_NAME[name] ?? getRegistryLibs().find((l) => l.name === name);
      if (!comp) {
        return {
          jsonrpc: "2.0",
          id,
          error: { code: -32602, message: `Component "${String(args.name)}" not found.` },
        };
      }
      return {
        jsonrpc: "2.0",
        id,
        result: {
          content: [{ type: "text", text: JSON.stringify(comp, null, 2) }],
        },
      };
    }

    if (toolName === "generate_theme_from_colors") {
      const name = String(args.name ?? "Custom Instansi");
      const acronym = String(args.acronym ?? name.slice(0, 6).toUpperCase());
      const primary = String(args.primary ?? "#C8102E");
      const accent = String(args.accent ?? "#B45309");
      const compiled = compileTheme({
        id: name.toLowerCase().replace(/[^a-z0-9]+/g, "-"),
        name,
        shortName: name,
        acronym,
        category: "custom",
        primary,
        accent,
        tagline: `Generated WCAG AA theme for ${name}.`,
        motif: "shield",
      });
      return {
        jsonrpc: "2.0",
        id,
        result: {
          content: [
            {
              type: "text",
              text: JSON.stringify(
                {
                  registryJson: emitShadcnThemeJson(compiled),
                  css: emitThemeCss(compiled, { includeThemeBlock: true }),
                  audit: compiled.audit,
                },
                null,
                2
              ),
            },
          ],
        },
      };
    }

    return {
      jsonrpc: "2.0",
      id,
      error: { code: -32601, message: `Unknown tool: ${toolName}` },
    };
  }

  return {
    jsonrpc: "2.0",
    id,
    error: { code: -32601, message: `Unknown method: ${req.method}` },
  };
}

const isDirectRun =
  process.argv[1] &&
  (process.argv[1].endsWith("/mcp/src/index.ts") ||
    process.argv[1].endsWith("/mcp/dist/index.js") ||
    process.argv[1].endsWith("/ragam-mcp"));

if (isDirectRun) {
  const rl = readline.createInterface({ input: process.stdin, crlfDelay: Infinity });
  rl.on("line", (line) => {
    const trimmed = line.trim();
    if (!trimmed) return;
    try {
      const req = JSON.parse(trimmed) as JsonRpcRequest;
      const res = handleMcpRequest(req);
      if (res) {
        process.stdout.write(JSON.stringify(res) + "\n");
      }
    } catch (err) {
      process.stdout.write(
        JSON.stringify({
          jsonrpc: "2.0",
          id: null,
          error: { code: -32700, message: err instanceof Error ? err.message : "Parse error" },
        }) + "\n"
      );
    }
  });
}
