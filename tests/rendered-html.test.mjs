import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import { once } from "node:events";
import { access, readFile } from "node:fs/promises";
import { createServer } from "node:net";
import test from "node:test";
import { fileURLToPath } from "node:url";

const templateRoot = new URL("../", import.meta.url);
const projectRoot = fileURLToPath(templateRoot);
const nextBin = fileURLToPath(
  new URL("../node_modules/next/dist/bin/next", import.meta.url),
);

let baseUrl;
let productionServer;
let serverOutput = "";

async function findAvailablePort() {
  const probe = createServer();
  await new Promise((resolve, reject) => {
    probe.once("error", reject);
    probe.listen(0, "127.0.0.1", resolve);
  });

  const address = probe.address();
  assert.ok(address && typeof address === "object");
  await new Promise((resolve) => probe.close(resolve));
  return address.port;
}

test.before(async () => {
  const port = await findAvailablePort();
  baseUrl = `http://127.0.0.1:${port}`;
  productionServer = spawn(
    process.execPath,
    [nextBin, "start", "-H", "127.0.0.1", "-p", String(port)],
    {
      cwd: projectRoot,
      env: { ...process.env, NODE_ENV: "production" },
      stdio: ["ignore", "pipe", "pipe"],
    },
  );

  for (const stream of [productionServer.stdout, productionServer.stderr]) {
    stream.on("data", (chunk) => {
      serverOutput += chunk.toString();
    });
  }

  const deadline = Date.now() + 20_000;
  while (Date.now() < deadline) {
    if (productionServer.exitCode !== null) {
      throw new Error(`Next.js exited before starting:\n${serverOutput}`);
    }

    try {
      const response = await fetch(baseUrl);
      if (response.ok) return;
    } catch {
      // The server is still starting.
    }

    await new Promise((resolve) => setTimeout(resolve, 150));
  }

  throw new Error(`Next.js did not start in time:\n${serverOutput}`);
});

test.after(async () => {
  if (!productionServer || productionServer.exitCode !== null) return;
  productionServer.kill("SIGTERM");
  await once(productionServer, "exit");
});

async function render(pathname = "/") {
  return fetch(`${baseUrl}${pathname}`, {
    headers: { accept: "text/html" },
  });
}

test("server-renders the Marsil institutional page", async () => {
  const response = await render();
  assert.equal(response.status, 200);
  assert.match(response.headers.get("content-type") ?? "", /^text\/html\b/i);

  const html = await response.text();
  assert.match(
    html,
    /<title>Marsil \| Logística e Consultoria em Comércio Exterior<\/title>/i,
  );
  assert.match(html, /lang="pt-BR"/i);
  assert.match(html, /Comércio exterior conduzido com/);
  assert.match(html, /Assessoria Aduaneira/);
  assert.match(html, /Logística Internacional/);
  assert.match(html, /Negócios Internacionais/);
  assert.match(html, /Solicitar orçamento/);
  assert.match(html, /data-testid="quote-form"/);
  assert.match(html, /name="nome"/);
  assert.match(html, /name="operacao"/);
  assert.match(html, /name="mensagem"/);
  assert.match(html, /wa\.me\/554133857721/);
  assert.match(html, /google\.com\/maps/);
  assert.match(html, /hero-port-pexels\.jpg/);
  assert.match(
    html,
    /<link rel="canonical" href="https:\/\/marsilcomex\.com\.br\/?"/,
  );
  assert.match(html, /https:\/\/marsilcomex\.com\.br\/og\.png/);
  assert.doesNotMatch(html, /codex-preview|Your site is taking shape/i);
});

test("server-renders the clean presentation on its own route", async () => {
  const response = await render("/versao-2");
  assert.equal(response.status, 200);
  assert.match(response.headers.get("content-type") ?? "", /^text\/html\b/i);

  const html = await response.text();
  assert.match(html, /Decisões mais seguras para operações/);
  assert.match(html, /Versão 1/);
  assert.match(html, /Versão 2/);
  assert.match(html, /Ver detalhes/);
  assert.match(html, /Continuar no WhatsApp/);
  assert.match(html, /data-testid="quote-form-v2"/);
  assert.match(html, /google\.com\/maps/);
  assert.match(html, /hero-port-pexels\.jpg/);
});

test("keeps the version selector and WhatsApp branding on version one", async () => {
  const response = await render();
  const html = await response.text();

  assert.match(html, /Selecionar versão do site/);
  assert.match(html, /Versão 2/);
  assert.match(html, /aria-label="WhatsApp"/);
  assert.doesNotMatch(html, />WA</);
});

test("keeps the project configured for native Next.js on Vercel", async () => {
  const [page, layout, packageJson] = await Promise.all([
    readFile(new URL("../app/page.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/layout.tsx", import.meta.url), "utf8"),
    readFile(new URL("../package.json", import.meta.url), "utf8"),
  ]);

  assert.doesNotMatch(page, /_sites-preview|SkeletonPreview/);
  assert.doesNotMatch(layout, /Starter Project|codex-preview/);
  assert.doesNotMatch(packageJson, /react-loading-skeleton/);
  assert.match(packageJson, /"build": "next build"/);
  assert.match(packageJson, /"node": "22\.x"/);
  assert.match(layout, /VERCEL_PROJECT_PRODUCTION_URL/);
  assert.doesNotMatch(layout, /next\/headers|generateMetadata/);
  await assert.rejects(
    access(new URL("../app/_sites-preview", templateRoot)),
  );
});
