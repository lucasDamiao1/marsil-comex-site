import assert from "node:assert/strict";
import { access, readFile } from "node:fs/promises";
import test from "node:test";

const templateRoot = new URL("../", import.meta.url);

async function render(pathname = "/") {
  const workerUrl = new URL("../dist/server/index.js", import.meta.url);
  workerUrl.searchParams.set("test", `${process.pid}-${Date.now()}`);
  const { default: worker } = await import(workerUrl.href);

  return worker.fetch(
    new Request(`http://localhost${pathname}`, {
      headers: { accept: "text/html", host: "localhost" },
    }),
    {
      ASSETS: {
        fetch: async () => new Response("Not found", { status: 404 }),
      },
    },
    {
      waitUntil() {},
      passThroughOnException() {},
    },
  );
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
});

test("keeps the version selector and WhatsApp branding on version one", async () => {
  const response = await render();
  const html = await response.text();

  assert.match(html, /Selecionar versão do site/);
  assert.match(html, /Versão 2/);
  assert.match(html, /aria-label="WhatsApp"/);
  assert.doesNotMatch(html, />WA</);
});

test("removes starter-only assets and metadata", async () => {
  const [page, layout, packageJson] = await Promise.all([
    readFile(new URL("../app/page.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/layout.tsx", import.meta.url), "utf8"),
    readFile(new URL("../package.json", import.meta.url), "utf8"),
  ]);

  assert.doesNotMatch(page, /_sites-preview|SkeletonPreview/);
  assert.doesNotMatch(layout, /Starter Project|codex-preview/);
  assert.doesNotMatch(packageJson, /react-loading-skeleton/);
  await assert.rejects(
    access(new URL("../app/_sites-preview", templateRoot)),
  );
});
