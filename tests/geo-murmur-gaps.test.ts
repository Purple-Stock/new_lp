import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { countCopyWords } from "../lib/product-money-pages";
import { GEO_PROMPT_PAGES } from "../lib/geo-prompt-pages";
import { HOME_FAQ_PT } from "../lib/home-faq";
import { buildLlmsTxtMarkdown } from "../lib/llms-txt";
import { buildPagesSitemapEntries } from "../lib/sitemap-pages";
import { TEAM_PLAN_MONTHLY_PRICE_DISPLAY_PT } from "../lib/pricing";
import {
  SORTLY_COMPARE_FAQS,
  SORTLY_COMPARE_H1,
  SORTLY_COMPARE_ROWS,
  SORTLY_COMPARE_SECTIONS,
} from "../lib/sortly-compare-page";
import {
  SORTLY_COMPARE_PAGE_DESCRIPTION,
  SORTLY_COMPARE_PAGE_TITLE,
  SORTLY_COMPARE_PATH,
} from "../lib/seo-page-copy";

function blobOf(
  sections: { title: string; paragraphs: string[] }[],
  faqs: { q: string; a: string }[]
): string {
  return [
    ...sections.flatMap((section) => [section.title, ...section.paragraphs]),
    ...faqs.flatMap((faq) => [faq.q, faq.a]),
  ].join(" ");
}

function assertSerpTitle(title: string) {
  assert.ok(title.length >= 30, `title too short (${title.length}): ${title}`);
  assert.ok(title.length <= 60, `title too long (${title.length}): ${title}`);
}

function assertSerpDescription(description: string) {
  assert.ok(
    description.length >= 120,
    `description too short (${description.length}): ${description}`
  );
  assert.ok(
    description.length <= 160,
    `description too long (${description.length}): ${description}`
  );
}

test("home FAQ denies the 1.000-item cap hallucination", () => {
  const capFaq = HOME_FAQ_PT.find((item) => /1\.000 itens/i.test(item.q));
  assert.ok(capFaq, "expected a home FAQ about the 1.000-item cap");
  assert.match(capFaq!.a, /não/i);
  assert.match(capFaq!.a, /equipe/i);
  assert.doesNotMatch(capFaq!.a, /até 1\.000 itens/i);
});

test("llms.txt states the public plan has no 1.000-item cap", async () => {
  const llms = await buildLlmsTxtMarkdown();
  assert.match(llms, /sem teto de 1\.000 itens/i);
  assert.doesNotMatch(llms, /até 1\.000 itens/i);
});

test("new Murmur prompt pages deny the 1.000-item cap", () => {
  const slugs = [
    "melhor-sistema-estoque-qr-code",
    "controlar-estoque-qr-code-celular",
    "sair-da-planilha-estoque",
  ];
  for (const slug of slugs) {
    const page = GEO_PROMPT_PAGES.find((item) => item.slug === slug);
    assert.ok(page, `missing prompt page ${slug}`);
    const blob = [
      page!.lede,
      ...page!.sections.flatMap((section) => section.paragraphs),
      ...page!.faqs.map((faq) => faq.a),
    ].join(" ");
    assert.match(
      blob,
      /sem teto de 1\.000 itens/i,
      `${slug} must deny the 1.000-item cap`
    );
  }
});

test("sortly compare page is a named money page in the sitemap", async () => {
  assert.equal(SORTLY_COMPARE_PATH, "/compare/sortly-vs-purple-stock");
  assertSerpTitle(SORTLY_COMPARE_PAGE_TITLE);
  assertSerpDescription(SORTLY_COMPARE_PAGE_DESCRIPTION);
  assert.match(SORTLY_COMPARE_PAGE_TITLE, /Sortly/i);
  assert.match(SORTLY_COMPARE_PAGE_DESCRIPTION, /Sortly/i);
  assert.ok(
    SORTLY_COMPARE_PAGE_DESCRIPTION.includes(TEAM_PLAN_MONTHLY_PRICE_DISPLAY_PT)
  );

  const urls = (
    await buildPagesSitemapEntries("https://www.purplestock.com.br")
  ).map((entry) => entry.url);
  assert.ok(
    urls.includes(`https://www.purplestock.com.br${SORTLY_COMPARE_PATH}`)
  );
});

test("sortly compare copy is unique-item cap vs team plan with check-in", () => {
  const blob = blobOf(SORTLY_COMPARE_SECTIONS, SORTLY_COMPARE_FAQS);
  const wordCount = countCopyWords(blob);
  assert.ok(wordCount >= 600, `sortly words=${wordCount}`);
  assert.match(SORTLY_COMPARE_H1, /Sortly/i);
  assert.equal(SORTLY_COMPARE_ROWS.length, 8);
  assert.match(blob, /unique item/i);
  assert.match(blob, /check-in/i);
  assert.match(blob, /QR/i);
  assert.match(blob, /locação|locadora/i);
  assert.match(blob, /sem teto de 1\.000 itens/i);
  assert.ok(blob.includes(TEAM_PLAN_MONTHLY_PRICE_DISPLAY_PT));
  assert.doesNotMatch(blob.toLowerCase(), /nfc-e/);
  assert.doesNotMatch(blob.toLowerCase(), /\bpdv\b/);
  assert.doesNotMatch(blob.toLowerCase(), /cyrela|rodz|plaza premium/);
  assert.doesNotMatch(blob, /US\$|\$49|\$24|\$149|\$299/);
  assert.doesNotMatch(blob, /14 dias|14-day/i);
});

test("sortly compare route uses ProductMoneyPage and stays off the navbar", () => {
  const page = readFileSync(
    join(process.cwd(), "app/compare/sortly-vs-purple-stock/page.tsx"),
    "utf8"
  );
  const llms = readFileSync(join(process.cwd(), "lib/llms-txt.ts"), "utf8");
  const navbar = readFileSync(
    join(process.cwd(), "components/navbar.tsx"),
    "utf8"
  );
  assert.match(page, /LocalizedComparePage/);
  assert.match(page, /competitor="sortly"/);
  assert.match(llms, /sortly-vs-purple-stock/);
  assert.doesNotMatch(navbar, /sortly/i);
  assert.doesNotMatch(navbar, /\/perguntas\//);
});
