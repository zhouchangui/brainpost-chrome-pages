import assert from "node:assert/strict";
import test from "node:test";

async function render(path = "/") {
  const workerUrl = new URL("../dist/server/index.js", import.meta.url);
  workerUrl.searchParams.set("test", `${process.pid}-${Date.now()}-${path}`);
  const { default: worker } = await import(workerUrl.href);

  return worker.fetch(
    new Request(`https://brainpost-chrome-pages.example${path}`, {
      headers: { accept: "text/html" },
    }),
    { ASSETS: { fetch: async () => new Response("Not found", { status: 404 }) } },
    { waitUntil() {}, passThroughOnException() {} },
  );
}

test("renders the public extension overview", async () => {
  const response = await render();
  assert.equal(response.status, 200);
  const html = await response.text();

  assert.match(html, /<title>BrainPost\.me Capture — Chrome Extension<\/title>/);
  assert.match(html, /From the web/);
  assert.match(html, /Obsidian Vault/);
  assert.match(html, /https?:\/\/[^\"]+\/og\.png/);
  assert.doesNotMatch(html, /codex-preview|SkeletonPreview|react-loading-skeleton/);
});

test("renders the bilingual privacy policy with route-specific metadata", async () => {
  const response = await render("/privacy");
  assert.equal(response.status, 200);
  const html = await response.text();

  assert.match(html, /<title>Privacy Policy — BrainPost\.me Capture<\/title>/);
  assert.match(html, /Data the extension processes/);
  assert.match(html, /BrainPost\.me Capture 隐私政策/);
  assert.doesNotMatch(html, /og\.png/);
});
