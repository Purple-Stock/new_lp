import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { countCopyWords } from "../lib/product-money-pages";
import {
  TEAM_PLAN_MONTHLY_PRICE_DISPLAY_EN,
  TEAM_PLAN_MONTHLY_PRICE_DISPLAY_PT,
} from "../lib/pricing";
import { getComparePageChrome } from "../lib/compare-page-i18n";
import {
  getSortlyCompareCopy,
  SORTLY_COMPARE_FAQS,
  SORTLY_COMPARE_H1,
  SORTLY_COMPARE_LEDE,
  SORTLY_COMPARE_ROWS,
  SORTLY_COMPARE_SECTIONS,
} from "../lib/sortly-compare-page";
import {
  BOXHERO_COMPARE_FAQS,
  BOXHERO_COMPARE_H1,
  BOXHERO_COMPARE_LEDE,
  BOXHERO_COMPARE_ROWS,
  BOXHERO_COMPARE_SECTIONS,
  getBoxheroCompareCopy,
} from "../lib/boxhero-compare-page";

function blobOf(
  sections: { title: string; paragraphs: string[] }[],
  faqs: { q: string; a: string }[]
): string {
  return [
    ...sections.flatMap((section) => [section.title, ...section.paragraphs]),
    ...faqs.flatMap((faq) => [faq.q, faq.a]),
  ].join(" ");
}

function assertHonestCompareBlob(blob: string) {
  assert.doesNotMatch(blob.toLowerCase(), /nfc-e/);
  assert.doesNotMatch(blob.toLowerCase(), /\bpdv\b/);
  assert.doesNotMatch(blob.toLowerCase(), /cyrela|rodz|plaza premium/);
  assert.doesNotMatch(blob, /US\$|\$49|\$24|\$149|\$299/);
  assert.doesNotMatch(blob, /14 dias|14-day|14 jours/i);
}

test("getSortlyCompareCopy pt keeps the live Portuguese recorte", () => {
  const copy = getSortlyCompareCopy("pt");
  assert.equal(copy.h1, SORTLY_COMPARE_H1);
  assert.equal(copy.lede, SORTLY_COMPARE_LEDE);
  assert.deepEqual(copy.sections, SORTLY_COMPARE_SECTIONS);
  assert.deepEqual(copy.faqs, SORTLY_COMPARE_FAQS);
  assert.deepEqual(copy.rows, SORTLY_COMPARE_ROWS);
  assert.match(copy.whatsappText, /Olá/);
  assert.equal(copy.chrome.faqTitle, "Perguntas frequentes");
});

test("getSortlyCompareCopy en is rental vs unique-item catalog", () => {
  const copy = getSortlyCompareCopy("en");
  const blob = blobOf(copy.sections, copy.faqs);
  assert.ok(
    countCopyWords(blob) >= 600,
    `sortly en words=${countCopyWords(blob)}`
  );
  assert.match(copy.h1, /Sortly vs Purple Stock/i);
  assert.match(copy.h1, /catalog|rental/i);
  assert.doesNotMatch(copy.h1, /locação|catálogo/);
  assert.equal(copy.rows.length, 8);
  assert.match(blob, /unique item/i);
  assert.match(blob, /check-in/i);
  assert.match(blob, /rental/i);
  assert.match(blob, /1,000 items/);
  assert.ok(blob.includes(TEAM_PLAN_MONTHLY_PRICE_DISPLAY_EN));
  assert.match(copy.whatsappText, /Sortly/);
  assert.doesNotMatch(copy.whatsappText, /Olá|locação/);
  assert.equal(copy.chrome.primaryLabel, "Start free trial");
  assertHonestCompareBlob(blob);
});

test("getSortlyCompareCopy fr is location vs catalogue unique item", () => {
  const copy = getSortlyCompareCopy("fr");
  const blob = blobOf(copy.sections, copy.faqs);
  assert.ok(
    countCopyWords(blob) >= 600,
    `sortly fr words=${countCopyWords(blob)}`
  );
  assert.match(copy.h1, /Sortly vs Purple Stock/i);
  assert.match(copy.h1, /catalogue|location/i);
  assert.doesNotMatch(copy.h1, /locação|catálogo/);
  assert.equal(copy.rows.length, 8);
  assert.match(blob, /unique item/i);
  assert.match(blob, /check-in/i);
  assert.match(blob, /location/i);
  assert.match(blob, /1 000 articles|1.000 articles|1 000 items/i);
  assert.ok(blob.includes(TEAM_PLAN_MONTHLY_PRICE_DISPLAY_PT));
  assert.match(copy.whatsappText, /Sortly/);
  assert.doesNotMatch(copy.whatsappText, /Olá|locação/);
  assert.equal(copy.chrome.faqTitle, "Questions fréquentes");
  assertHonestCompareBlob(blob);
});

test("getBoxheroCompareCopy pt keeps the live Portuguese recorte", () => {
  const copy = getBoxheroCompareCopy("pt");
  assert.equal(copy.h1, BOXHERO_COMPARE_H1);
  assert.equal(copy.lede, BOXHERO_COMPARE_LEDE);
  assert.deepEqual(copy.sections, BOXHERO_COMPARE_SECTIONS);
  assert.deepEqual(copy.faqs, BOXHERO_COMPARE_FAQS);
  assert.deepEqual(copy.rows, BOXHERO_COMPARE_ROWS);
  assert.match(copy.whatsappText, /Olá/);
});

test("getBoxheroCompareCopy en is store SKU vs rental check-in", () => {
  const copy = getBoxheroCompareCopy("en");
  const blob = blobOf(copy.sections, copy.faqs);
  assert.ok(
    countCopyWords(blob) >= 600,
    `boxhero en words=${countCopyWords(blob)}`
  );
  assert.match(copy.h1, /BoxHero vs Purple Stock/i);
  assert.match(copy.h1, /store|rental|shop/i);
  assert.doesNotMatch(copy.h1, /locação|loja/);
  assert.equal(copy.rows.length, 8);
  assert.match(blob, /SKU/i);
  assert.match(blob, /check-in/i);
  assert.match(blob, /rental/i);
  assert.ok(blob.includes(TEAM_PLAN_MONTHLY_PRICE_DISPLAY_EN));
  assert.match(copy.whatsappText, /BoxHero/);
  assert.doesNotMatch(copy.whatsappText, /Olá|locação/);
  assertHonestCompareBlob(blob);
});

test("getBoxheroCompareCopy fr is magasin SKU vs location check-in", () => {
  const copy = getBoxheroCompareCopy("fr");
  const blob = blobOf(copy.sections, copy.faqs);
  assert.ok(
    countCopyWords(blob) >= 600,
    `boxhero fr words=${countCopyWords(blob)}`
  );
  assert.match(copy.h1, /BoxHero vs Purple Stock/i);
  assert.match(copy.h1, /magasin|location/i);
  assert.doesNotMatch(copy.h1, /locação|loja/);
  assert.equal(copy.rows.length, 8);
  assert.match(blob, /SKU/i);
  assert.match(blob, /check-in/i);
  assert.match(blob, /location/i);
  assert.ok(blob.includes(TEAM_PLAN_MONTHLY_PRICE_DISPLAY_PT));
  assert.match(copy.whatsappText, /BoxHero/);
  assert.doesNotMatch(copy.whatsappText, /Olá|locação/);
  assertHonestCompareBlob(blob);
});

test("compare page chrome localizes table, FAQ and footer labels", () => {
  const pt = getComparePageChrome("pt");
  const en = getComparePageChrome("en");
  const fr = getComparePageChrome("fr");
  assert.equal(pt.criterionLabel, "Critério");
  assert.equal(pt.faqTitle, "Perguntas frequentes");
  assert.equal(en.criterionLabel, "Criterion");
  assert.equal(en.faqTitle, "Frequently asked questions");
  assert.equal(en.primaryLabel, "Start free trial");
  assert.equal(fr.criterionLabel, "Critère");
  assert.equal(fr.faqTitle, "Questions fréquentes");
  assert.match(en.footerBody, /R\$ 99\.00/);
  assert.match(fr.footerBody, /R\$ 99,00/);
});

test("sortly and boxhero routes follow the site language switcher", () => {
  const sortly = readFileSync(
    join(process.cwd(), "app/compare/sortly-vs-purple-stock/page.tsx"),
    "utf8"
  );
  const boxhero = readFileSync(
    join(process.cwd(), "app/compare/boxhero-vs-purple-stock/page.tsx"),
    "utf8"
  );
  const moneyPage = readFileSync(
    join(process.cwd(), "components/product-money-page.tsx"),
    "utf8"
  );
  assert.match(sortly, /getSortlyCompareCopy|LocalizedComparePage/);
  assert.match(sortly, /useLanguage|competitor="sortly"/);
  assert.match(boxhero, /getBoxheroCompareCopy|LocalizedComparePage/);
  assert.match(boxhero, /useLanguage|competitor="boxhero"/);
  assert.match(moneyPage, /criterionLabel/);
  assert.match(moneyPage, /faqTitle/);
});
