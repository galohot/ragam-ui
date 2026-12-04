import { existsSync, readFileSync, statSync } from "node:fs";
import { createServer } from "node:http";
import { createRequire } from "node:module";
import { extname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { chromium } from "playwright-core";

const require = createRequire(import.meta.url);
const axeSource = readFileSync(require.resolve("axe-core/axe.min.js"), "utf8");
const repoRoot = resolve(fileURLToPath(new URL("..", import.meta.url)));
const distDir = resolve(repoRoot, "apps/web/dist");

const MIME = {
  ".html": "text/html; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".txt": "text/plain; charset=utf-8",
  ".md": "text/markdown; charset=utf-8",
};

function findChromeExecutable() {
  const candidates = [
    process.env.CHROMIUM_PATH,
    "/usr/bin/chromium",
    "/usr/bin/chromium-browser",
    "/usr/bin/google-chrome-stable",
    "/usr/bin/google-chrome",
  ].filter(Boolean);
  for (const p of candidates) {
    if (existsSync(p)) return p;
  }
  return undefined;
}

function startStaticServer(rootDir) {
  return new Promise((resolveServer) => {
    const server = createServer((req, res) => {
      const reqUrl = new URL(req.url ?? "/", "http://127.0.0.1");
      let filePath = join(rootDir, decodeURIComponent(reqUrl.pathname));
      if (!existsSync(filePath) || statSync(filePath).isDirectory()) {
        filePath = join(rootDir, "index.html");
      }
      const ext = extname(filePath);
      res.writeHead(200, { "Content-Type": MIME[ext] ?? "application/octet-stream" });
      res.end(readFileSync(filePath));
    });
    server.listen(0, "127.0.0.1", () => {
      const addr = server.address();
      resolveServer({ server, port: addr.port });
    });
  });
}

const TARGETS = [
  "/?theme=kemenlu&gov=modern",
  "/?theme=kemenlu&gov=civic",
  "/?theme=kemenlu&gov=birokrasi",
  "/?theme=kemenlu&gov=protokoler",
  "/?theme=kemenlu&gov=protokoler&mode=dark",
  "/themes?theme=kemenlu&gov=civic",
  "/components?theme=kemenlu&gov=birokrasi",
  "/blocks?theme=kemenlu&gov=civic",
  "/studio?theme=indonesia&gov=civic",
  "/ai?theme=indonesia&gov=civic",
  "/docs?theme=indonesia&gov=civic",
];

async function main() {
  if (!existsSync(join(distDir, "index.html"))) {
    console.error(`Missing built web dist at ${distDir}. Run "pnpm build" first.`);
    process.exit(1);
  }

  const { server, port } = await startStaticServer(distDir);
  const executablePath = findChromeExecutable();
  // Ensure short socket paths when TMPDIR is deeply nested
  if ((process.env.TMPDIR ?? "").length > 40) {
    process.env.TMPDIR = "/tmp";
  }
  const browser = await chromium.launch({
    headless: true,
    ...(executablePath ? { executablePath } : {}),
  });

  const failures = [];
  try {
    const page = await browser.newPage({ viewport: { width: 1280, height: 860 } });
    // Avoid failing on external Google Fonts in offline/restricted environments
    await page.route("https://fonts.googleapis.com/**", (r) => r.abort());
    await page.route("https://fonts.gstatic.com/**", (r) => r.abort());

    for (const target of TARGETS) {
      const url = `http://127.0.0.1:${port}${target}`;
      await page.goto(url, { waitUntil: "networkidle" });
      await page.waitForSelector("main h1, main h2", { timeout: 10_000 });
      await page.addScriptTag({ content: axeSource });

      const result = await page.evaluate(async () => {
        // @ts-ignore
        return await window.axe.run(document, {
          runOnly: {
            type: "tag",
            values: ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"],
          },
        });
      });

      const blocking = result.violations.filter(
        (v) => v.impact === "critical" || v.impact === "serious"
      );
      console.log(
        `${blocking.length === 0 ? "PASS" : "FAIL"} ${target} (${result.passes.length} passes, ${blocking.length} serious/critical, ${result.violations.length} total)`
      );
      for (const v of blocking) {
        failures.push({
          target,
          id: v.id,
          impact: v.impact,
          help: v.help,
          nodes: v.nodes.slice(0, 3).map((n) => n.target.join(" ")),
        });
      }
    }
  } finally {
    await browser.close();
    server.close();
  }

  if (failures.length > 0) {
    console.error("\nWCAG 2.1 AA axe-core blocking violations found:");
    for (const f of failures) {
      console.error(`- [${f.impact}] ${f.target} -> ${f.id}: ${f.help}`);
      for (const sel of f.nodes) {
        console.error(`    node: ${sel}`);
      }
    }
    process.exit(1);
  }
  console.log(`\nAll ${TARGETS.length} route/Gov-Degree combinations passed WCAG 2.1 AA axe-core gate.`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
