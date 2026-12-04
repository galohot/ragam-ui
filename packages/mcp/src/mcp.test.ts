import { describe, expect, it } from "vitest";
import { handleMcpRequest } from "./index.js";

describe("@ragam-ui/mcp", () => {
  it("responds to initialize and tools/list", () => {
    const init = handleMcpRequest({ jsonrpc: "2.0", id: 1, method: "initialize" });
    expect((init?.result as { serverInfo: { name: string } }).serverInfo.name).toBe(
      "ragam-ui-mcp"
    );

    const list = handleMcpRequest({ jsonrpc: "2.0", id: 2, method: "tools/list" });
    const tools = (list?.result as { tools: { name: string }[] }).tools;
    expect(tools.map((t) => t.name)).toContain("get_theme");
    expect(tools.map((t) => t.name)).toContain("generate_theme_from_colors");
  });

  it("returns theme tokens and component source over tools/call", () => {
    const themeRes = handleMcpRequest({
      jsonrpc: "2.0",
      id: 3,
      method: "tools/call",
      params: { name: "get_theme", arguments: { id: "prov-jakarta", gov: "birokrasi" } },
    });
    const text = (themeRes?.result as { content: { text: string }[] }).content[0]!.text;
    const payload = JSON.parse(text);
    expect(payload.audit.light.passesAA).toBe(true);
    expect(payload.css).toContain("DKI Jakarta");
    expect(payload.css).toContain('[data-ragam-gov="birokrasi"]');
    expect(payload.govDegree).toBe("birokrasi");
    expect(payload.w3cTokens.$extensions["dev.ragam-ui"].govDegree).toBe("birokrasi");

    const compRes = handleMcpRequest({
      jsonrpc: "2.0",
      id: 4,
      method: "tools/call",
      params: { name: "get_component", arguments: { name: "nik-input" } },
    });
    const compText = (compRes?.result as { content: { text: string }[] }).content[0]!.text;
    expect(compText).toContain("parseNik");

    for (const lib of ["utils", "id-utils"]) {
      const libRes = handleMcpRequest({
        jsonrpc: "2.0",
        id: 5,
        method: "tools/call",
        params: { name: "get_component", arguments: { name: lib } },
      });
      expect(libRes?.error).toBeUndefined();
      const libText = (libRes?.result as { content: { text: string }[] }).content[0]!.text;
      expect(JSON.parse(libText).files.length).toBeGreaterThan(0);
    }
  });
});
