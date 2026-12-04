import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { runCli } from "./index.js";

describe("@ragam-ui/cli", () => {
  it("lists themes and emits OKLCH, Tailwind v3 HSL, and swapped primary/accent CSS", () => {
    const list = runCli(["theme", "list"]);
    expect(list.exitCode).toBe(0);
    expect(list.output).toContain("indonesia");
    expect(list.output).toContain("kemenlu");

    const css = runCli(["theme", "kemenlu"]);
    expect(css.exitCode).toBe(0);
    expect(css.output).toContain("Kementerian Luar Negeri");
    expect(css.output).toContain("oklch(");

    const hslSwapped = runCli(["theme", "kemenlu", "--format", "hsl", "--swap"]);
    expect(hslSwapped.exitCode).toBe(0);
    expect(hslSwapped.output).toContain("Tailwind CSS v3 HSL");

    const govProto = runCli(["theme", "kemenlu", "--gov", "protokoler"]);
    expect(govProto.exitCode).toBe(0);
    expect(govProto.output).toContain('[data-ragam-gov="protokoler"]');
    expect(govProto.output).toContain("Newsreader");

    const badGov = runCli(["theme", "kemenlu", "--gov", "invalid"]);
    expect(badGov.exitCode).toBe(1);
    expect(badGov.output).toContain('Unknown --gov "invalid"');

    const dtcg = runCli(["theme", "kemenlu", "--format", "tokens", "--gov", "protokoler"]);
    expect(dtcg.exitCode).toBe(0);
    const parsedTokens = JSON.parse(dtcg.output);
    expect(parsedTokens.$extensions["dev.ragam-ui"].govDegree).toBe("protokoler");
    expect(parsedTokens.color.light.primary.$type).toBe("color");

    const swappedFirst = runCli(["theme", "--swap", "kemenlu", "--format", "hsl"]);
    expect(swappedFirst.exitCode).toBe(0);
    expect(swappedFirst.output).toBe(hslSwapped.output);

    const typo = runCli(["theme", "kemenlu", "--format", "hls"]);
    expect(typo.exitCode).toBe(1);
    expect(typo.output).toContain('Unknown --format "hls"');
  });

  it("extracts a custom K/L/P/D theme via CLI", () => {
    const res = runCli([
      "extract",
      "--name",
      "Pemkot Bandung",
      "--acronym",
      "BDG",
      "--primary",
      "#0066B3",
      "--accent",
      "#F5B800",
      "--json",
    ]);
    expect(res.exitCode).toBe(0);
    const parsed = JSON.parse(res.output);
    expect(parsed.meta.wcagAA).toBe(true);
    expect(parsed.name).toBe("ragam-theme-pemkot-bandung");
  });

  it("recursively resolves registryDependencies and writes standalone files to disk", () => {
    const workDir = mkdtempSync(join(tmpdir(), "ragam-cli-test-"));
    try {
      const init = runCli(["init", "--theme", "kemenlu", "--format", "oklch"], workDir);
      expect(init.exitCode).toBe(0);
      expect(existsSync(join(workDir, "ragam.json"))).toBe(true);
      expect(existsSync(join(workDir, "src/ragam-theme.css"))).toBe(true);

      const add = runCli(["add", "nik-input", "card", "button"], workDir);
      expect(add.exitCode).toBe(0);

      // Verify transitive lib dependencies were installed cleanly
      const utilsPath = join(workDir, "src/lib/utils.ts");
      const idUtilsPath = join(workDir, "src/lib/ragam-id.ts");
      const nikPath = join(workDir, "src/components/ragam/nik-input.tsx");
      const cardPath = join(workDir, "src/components/ui/card.tsx");
      const buttonPath = join(workDir, "src/components/ui/button.tsx");

      for (const p of [utilsPath, idUtilsPath, nikPath, cardPath, buttonPath]) {
        expect(existsSync(p)).toBe(true);
        const content = readFileSync(p, "utf8");
        expect(content).not.toContain("@ragam-ui/");
      }

      expect(readFileSync(nikPath, "utf8")).toContain('@/lib/ragam-id');
      expect(readFileSync(buttonPath, "utf8")).toContain('data-slot="button"');
      expect(readFileSync(cardPath, "utf8")).toContain("CardHeader");
    } finally {
      rmSync(workDir, { recursive: true, force: true });
    }
  });

  it("keeps existing user files unless --overwrite is passed", () => {
    const workDir = mkdtempSync(join(tmpdir(), "ragam-cli-test-"));
    try {
      const utilsPath = join(workDir, "src/lib/utils.ts");
      const cardPath = join(workDir, "src/components/ui/card.tsx");
      mkdirSync(join(workDir, "src/lib"), { recursive: true });
      mkdirSync(join(workDir, "src/components/ui"), { recursive: true });
      writeFileSync(utilsPath, "export function slugify(s: string) { return s; }\n", "utf8");
      writeFileSync(cardPath, "// user customization\n", "utf8");

      const add = runCli(["add", "qris-card"], workDir);
      expect(add.exitCode).toBe(0);
      expect(add.output).toContain("Skipped 2 existing file(s)");
      expect(add.output).toContain("has no cn() export");
      expect(add.output).toContain("Install dependencies: npm install");
      expect(readFileSync(utilsPath, "utf8")).toContain("slugify");
      expect(readFileSync(cardPath, "utf8")).toContain("user customization");
      expect(existsSync(join(workDir, "src/components/ragam/qris-card.tsx"))).toBe(true);
      expect(existsSync(join(workDir, "src/lib/ragam-id.ts"))).toBe(true);

      const forced = runCli(["add", "--overwrite", "qris-card"], workDir);
      expect(forced.exitCode).toBe(0);
      expect(readFileSync(utilsPath, "utf8")).toContain("twMerge");
      expect(readFileSync(cardPath, "utf8")).toContain("CardHeader");
    } finally {
      rmSync(workDir, { recursive: true, force: true });
    }
  });
});
