import { describe, expect, it } from "vitest";
import { runCli } from "./index.js";

describe("@ragam-ui/cli", () => {
  it("lists themes and emits valid CSS for kemenkeu", () => {
    const list = runCli(["theme", "list"]);
    expect(list.exitCode).toBe(0);
    expect(list.output).toContain("indonesia");
    expect(list.output).toContain("prov-jakarta");

    const css = runCli(["theme", "kemenkeu"]);
    expect(css.exitCode).toBe(0);
    expect(css.output).toContain("Kementerian Keuangan");
    expect(css.output).toContain("oklch(");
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

  it("supports dry-run init and add", () => {
    const init = runCli(["init", "--theme", "indonesia", "--dry-run"]);
    expect(init.exitCode).toBe(0);
    const add = runCli(["add", "nik-input", "rupiah-input", "--dry-run"]);
    expect(add.exitCode).toBe(0);
    expect(add.output).toContain("nik-input.tsx");
  });
});
