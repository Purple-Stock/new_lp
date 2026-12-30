import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import test from "node:test";
import {
  TINY_COMPARE_FAQS,
  TINY_COMPARE_LEDE,
  TINY_COMPARE_ROWS,
  TINY_COMPARE_SECTIONS,
} from "../lib/tiny-compare-page";
import { TINY_COMPARE_PATH } from "../lib/seo-page-copy";

test("tiny compare page is registered like the other compare pages", () => {
  assert.equal(TINY_COMPARE_PATH, "/compare/tiny-vs-purple-stock");
  const root = process.cwd();
  for (const file of [
    "lib/sitemap-pages.ts",
    "lib/llms-txt.ts",
    "components/footer.tsx",
  ]) {
    const body = readFileSync(join(root, file), "utf8");
    assert.match(body, /tiny-vs-purple-stock/, file);
  }
});

test("tiny compare copy is honest about both recortes", () => {
  assert.match(TINY_COMPARE_LEDE, /Resposta direta/);
  assert.match(TINY_COMPARE_LEDE, /Olist/);
  assert.ok(TINY_COMPARE_SECTIONS.length >= 5);
  assert.ok(TINY_COMPARE_FAQS.length >= 4);
  assert.ok(TINY_COMPARE_ROWS.length >= 8);
  const all = JSON.stringify([
    TINY_COMPARE_LEDE,
    TINY_COMPARE_SECTIONS,
    TINY_COMPARE_FAQS,
    TINY_COMPARE_ROWS,
  ]);
  assert.match(all, /R\$ 66/);
  assert.match(all, /R\$ 99,00/);
  assert.doesNotMatch(all, /Tiny não (faz|tem|controla)/);
});

test("tiny compare CTA carries compare UTMs", () => {
  const page = readFileSync(
    join(process.cwd(), "app/compare/tiny-vs-purple-stock/page.tsx"),
    "utf8"
  );
  assert.match(page, /utmSource="compare"/);
  assert.match(page, /utmCampaign="tiny-vs-purple-stock"/);
});
