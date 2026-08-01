import assert from "node:assert/strict";
import { access, readFile } from "node:fs/promises";
import test from "node:test";

const templateRoot = new URL("../", import.meta.url);

async function render(path = "/") {
  const workerUrl = new URL("../dist/server/index.js", import.meta.url);
  workerUrl.searchParams.set("test", `${process.pid}-${Date.now()}`);
  const { default: worker } = await import(workerUrl.href);

  return worker.fetch(
    new Request(`http://localhost${path}`, { headers: { accept: "text/html" } }),
    { ASSETS: { fetch: async () => new Response("Not found", { status: 404 }) } },
    { waitUntil() {}, passThroughOnException() {} },
  );
}

test("server-renders the finished Rovan homepage", async () => {
  const response = await render();
  assert.equal(response.status, 200);
  assert.match(response.headers.get("content-type") ?? "", /^text\/html\b/i);

  const html = await response.text();
  assert.match(html, /Luxury Car Rental Dubai \| Rovan Car Rental/);
  assert.match(html, /Luxury,/);
  assert.match(html, /delivered/);
  assert.match(html, /Find your perfect car/);
  assert.match(html, /971559215217/);
  assert.match(html, /application\/ld\+json/);
  assert.doesNotMatch(html, /codex-preview|Your site is taking shape|react-loading-skeleton/i);
});

test("server-renders crawlable location and editorial landing pages", async () => {
  const [locationResponse, articleResponse] = await Promise.all([
    render("/locations/palm-jumeirah"),
    render("/blog/driving-in-dubai-guide"),
  ]);
  assert.equal(locationResponse.status, 200);
  assert.equal(articleResponse.status, 200);
  const [locationHtml, articleHtml] = await Promise.all([locationResponse.text(), articleResponse.text()]);
  assert.match(locationHtml, /Luxury Car Rental Palm Jumeirah/);
  assert.match(locationHtml, /BreadcrumbList/);
  assert.match(articleHtml, /Driving in Dubai/);
  assert.match(articleHtml, /Article/);
});

test("server-renders the complete vehicle page and consolidates the legacy URL", async () => {
  const [response, legacyResponse] = await Promise.all([
    render("/fleet/range-rover-vogue-2025"),
    render("/fleet/range-rover-autobiography"),
  ]);
  assert.equal(response.status, 200);
  assert.equal(legacyResponse.status, 308);
  assert.equal(legacyResponse.headers.get("location"), "http://localhost/fleet/range-rover-vogue-2025");

  const html = await response.text();
  assert.match(html, /Range Rover Vogue/);
  assert.match(html, /AED 1,400/);
  assert.match(html, /Request on WhatsApp/);
  assert.match(html, /application\/ld\+json/);
});

test("starter preview infrastructure is removed", async () => {
  const [page, layout, packageJson] = await Promise.all([
    readFile(new URL("../app/page.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/layout.tsx", import.meta.url), "utf8"),
    readFile(new URL("../package.json", import.meta.url), "utf8"),
  ]);

  assert.match(page, /Rovan Car Rental/);
  assert.match(layout, /Rovan Car Rental/);
  assert.doesNotMatch(packageJson, /react-loading-skeleton/);
  await assert.rejects(access(new URL("../app/_sites-preview", templateRoot)));
});
