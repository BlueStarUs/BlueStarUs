#!/usr/bin/env node
/**
 * Pre-launch check against a running build (local `next start` or a Vercel preview URL).
 *
 *   node scripts/prelaunch-check.mjs http://localhost:3000
 *   node scripts/prelaunch-check.mjs https://<preview>.vercel.app
 *
 * 1. Redirects: every rule in redirects/redirect-map.json is requested exactly as the old
 *    WordPress URL looked (with and without the trailing slash). Each must land on its
 *    destination, permanently, in at most two hops, and the destination must load.
 * 2. Links: crawls every page in /sitemap.xml and checks every internal link and image
 *    on it (internal links may redirect, but must end on a 200).
 * 3. Never links the 75-minute Strategy Consultation booking page.
 *
 * Exit code 1 if anything fails. Needs Node 18+ (global fetch).
 */

import { readFileSync } from "node:fs";

const BASE = (process.argv[2] || "http://localhost:3000").replace(/\/$/, "");
const SITE_HOSTS = new Set(["bluestars.us", "www.bluestars.us"]);
const CONCURRENCY = 8;
const STRATEGY_RE = /hubspot\.com\/bluestars\/discovery-session/i;

const failures = [];
const fail = (msg) => failures.push(msg);

async function pool(items, fn) {
  let i = 0;
  await Promise.all(
    Array.from({ length: CONCURRENCY }, async () => {
      while (i < items.length) await fn(items[i++]);
    }),
  );
}

/** Follows redirects by hand so hops and status codes can be checked. */
async function follow(path, maxHops = 5) {
  const hops = [];
  let url = new URL(path, BASE).toString();
  for (let n = 0; n <= maxHops; n++) {
    const res = await fetch(url, { redirect: "manual", headers: { "user-agent": "bluestars-prelaunch-check" } });
    if (res.status >= 300 && res.status < 400) {
      const loc = res.headers.get("location");
      hops.push({ status: res.status, to: loc });
      const next = new URL(loc, url);
      if (next.origin !== new URL(BASE).origin) return { hops, final: next.toString(), status: null, external: true };
      url = next.toString();
      continue;
    }
    return { hops, final: url, status: res.status, body: res.headers.get("content-type")?.includes("html") ? await res.text() : null };
  }
  return { hops, final: url, status: "too-many-redirects" };
}

const stripOrigin = (u) => {
  const x = new URL(u, BASE);
  return x.pathname + x.search + x.hash;
};
/** Compares paths with decoded, sorted query strings ("a+b", "a%20b" and "a b" are the same). */
const normalise = (p) => {
  const u = new URL(p, "http://x");
  const path = u.pathname.length > 1 ? u.pathname.replace(/\/+$/, "") : u.pathname;
  const q = [...u.searchParams.entries()].sort().map(([k, v]) => `${k}=${v}`).join("&");
  return path + (q ? `?${q}` : "") + u.hash;
};

// ---------------------------------------------------------------- 1. Redirects
async function checkRedirects() {
  const rules = JSON.parse(readFileSync(new URL("../redirects/redirect-map.json", import.meta.url), "utf8"));
  const cases = [];
  for (const r of rules) {
    const sample = r.source.replace(/\/:path\*$/, "/some-old-subpage").replace(/:(\w+)(\([^)]*\))?\*?/g, "sample");
    // A destination that reuses a captured segment (e.g. /blog/:slug*) gets the same sample.
    const destination = r.destination.replace(/:(\w+)(\([^)]*\))?\*?/g, "sample");
    cases.push({ rule: { ...r, destination }, path: sample }, { rule: { ...r, destination }, path: `${sample}/` });
  }
  let ok = 0;
  await pool(cases, async ({ rule, path }) => {
    const res = await follow(path);
    const want = rule.destination;
    if (res.status === "too-many-redirects") return fail(`redirect ${path}: redirect loop`);
    if (!res.hops.length) return fail(`redirect ${path}: no redirect (status ${res.status})`);
    if (res.hops.some((h) => h.status !== 301 && h.status !== 308)) {
      return fail(`redirect ${path}: non-permanent hop ${res.hops.map((h) => h.status).join(" -> ")}`);
    }
    if (res.hops.length > 2) return fail(`redirect ${path}: ${res.hops.length} hops`);
    if (/^https?:/.test(want)) {
      if (STRATEGY_RE.test(res.final)) return fail(`redirect ${path}: goes to the Strategy Consultation booking page`);
      if (res.final.split("?")[0] !== want.split("?")[0]) return fail(`redirect ${path}: ended at ${res.final}, expected ${want}`);
      return ok++;
    }
    const got = normalise(stripOrigin(res.final));
    if (got !== normalise(want)) return fail(`redirect ${path}: ended at ${got}, expected ${want}`);
    // /blog/sample is a made-up slug, so only real destinations must load.
    if (res.status !== 200 && !/sample/.test(want)) return fail(`redirect ${path}: destination ${want} returned ${res.status}`);
    ok++;
  });
  console.log(`Redirects: ${ok}/${cases.length} old URLs land correctly (${rules.length} rules, with and without trailing slash)`);
}

// ---------------------------------------------------------------- 2. Crawl
async function checkLinks() {
  const sm = await (await fetch(`${BASE}/sitemap.xml`)).text();
  const pages = [...sm.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => stripOrigin(m[1]));
  const targets = new Map(); // internal url -> Set(pages that use it)
  let strategyLinks = 0;

  await pool(pages, async (page) => {
    const res = await follow(page);
    if (res.status !== 200) return fail(`sitemap page ${page}: status ${res.status}${res.hops.length ? " after redirect" : ""}`);
    if (res.hops.length) fail(`sitemap page ${page}: redirects to ${stripOrigin(res.final)} (sitemap should list the final URL)`);
    const html = res.body || "";
    if (STRATEGY_RE.test(html)) {
      strategyLinks++;
      fail(`page ${page}: links the Strategy Consultation booking page`);
    }
    const refs = [
      ...[...html.matchAll(/<a\b[^>]*\shref="([^"#][^"]*)"/gi)].map((m) => m[1]),
      ...[...html.matchAll(/<img\b[^>]*\ssrc="([^"]+)"/gi)].map((m) => m[1]),
    ];
    for (let raw of refs) {
      raw = raw.replace(/&amp;/g, "&");
      if (/^(mailto:|tel:|javascript:|data:|sms:)/i.test(raw)) continue;
      let u;
      try {
        u = new URL(raw, BASE + page);
      } catch {
        fail(`page ${page}: malformed URL ${raw}`);
        continue;
      }
      const internal = u.origin === new URL(BASE).origin || SITE_HOSTS.has(u.hostname);
      if (!internal) continue;
      // Absolute links to bluestars.us are checked as the same path on this build.
      const key = u.pathname + u.search;
      if (!targets.has(key)) targets.set(key, new Set());
      targets.get(key).add(page);
    }
  });

  let broken = 0;
  await pool([...targets.keys()], async (path) => {
    const res = await follow(path);
    if (res.external) return;
    if (res.status !== 200) {
      broken++;
      const from = [...targets.get(path)];
      fail(`broken link ${path} (status ${res.status}) on ${from.length} page(s), e.g. ${from.slice(0, 3).join(", ")}`);
    }
  });
  console.log(`Links: crawled ${pages.length} pages, checked ${targets.size} internal URLs; ${broken} broken; ${strategyLinks} pages with Strategy Consultation links`);
}

await checkRedirects();
await checkLinks();

if (failures.length) {
  console.log(`\n✗ ${failures.length} problem(s):`);
  for (const f of failures.slice(0, 200)) console.log(`  - ${f}`);
  if (failures.length > 200) console.log(`  ... and ${failures.length - 200} more`);
  process.exit(1);
}
console.log("\n✓ Pre-launch link and redirect checks passed.");
