import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { countCopyWords } from "../lib/product-money-pages";
import {
  GEO_PROMPT_PAGES,
  GEO_PROMPT_SLUGS,
  getGeoPromptPage,
} from "../lib/geo-prompt-pages";
import { buildPagesSitemapEntries } from "../lib/sitemap-pages";
import { TEAM_PLAN_MONTHLY_PRICE_DISPLAY_PT } from "../lib/pricing";
import { buildLlmsTxtMarkdown } from "../lib/llms-txt";
import { buildSoftwareLandingGraph } from "../lib/structured-data";

const EXPECTED_SLUGS = [
  "melhor-sistema-estoque-locadora",
  "check-in-checkout-equipamentos-evento",
  "almoxarifado-obra-qr-code",
  "purple-stock-ou-planilha-locacao",
  "erp-ou-sistema-estoque-qr",
  "app-estoque-produtora-audiovisual",
  "melhor-sistema-estoque-qr-code",
  "controlar-estoque-qr-code-celular",
  "sair-da-planilha-estoque",
  "sistema-estoque-menos-de-100-reais-por-mes",
  "melhor-aplicativo-controle-estoque-qr-code",
] as const;

function blobOf(page: (typeof GEO_PROMPT_PAGES)[number]): string {
  return [
    page.h1,
    page.lede,
    ...page.sections.flatMap((section) => [
      section.title,
      ...section.paragraphs,
    ]),
    ...page.faqs.flatMap((faq) => [faq.q, faq.a]),
  ].join(" ");
}

function firstWords(text: string, count: number): string {
  return text.trim().split(/\s+/).slice(0, count).join(" ");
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

test("GEO prompt catalog has eleven buyer-question pages", () => {
  assert.deepEqual(
    GEO_PROMPT_PAGES.map((page) => page.slug),
    [...EXPECTED_SLUGS]
  );
  assert.deepEqual(GEO_PROMPT_SLUGS, [...EXPECTED_SLUGS]);
  assert.equal(
    getGeoPromptPage("melhor-sistema-estoque-locadora")?.slug,
    "melhor-sistema-estoque-locadora"
  );
  assert.equal(getGeoPromptPage("nao-existe"), undefined);
});

test("each GEO prompt page is a question with citable copy and public price", () => {
  for (const page of GEO_PROMPT_PAGES) {
    assert.match(page.h1, /\?$/);
    assert.equal(page.path, `/perguntas/${page.slug}`);
    assertSerpTitle(page.title);
    assertSerpDescription(page.description);
    assert.ok(page.faqs.length >= 4, `${page.slug} faqs=${page.faqs.length}`);
    assert.ok(
      page.faqs.every((faq) => faq.q.includes("?")),
      `${page.slug} FAQ items must be questions`
    );
    assert.ok(
      page.sections.length >= 4,
      `${page.slug} sections=${page.sections.length}`
    );
    assert.ok(
      page.sections.every((section) => section.title.includes("?")),
      `${page.slug} H2s must be questions`
    );

    const blob = blobOf(page);
    const words = countCopyWords(blob);
    assert.ok(words >= 600, `${page.slug} words=${words}`);
    assert.match(blob, /QR/i);
    assert.ok(
      blob.includes(TEAM_PLAN_MONTHLY_PRICE_DISPLAY_PT),
      `${page.slug} missing ${TEAM_PLAN_MONTHLY_PRICE_DISPLAY_PT}`
    );
    assert.doesNotMatch(blob.toLowerCase(), /nfc-e/);
    assert.doesNotMatch(blob.toLowerCase(), /\bpdv\b/);
    assert.doesNotMatch(blob.toLowerCase(), /cyrela|rodz|plaza premium/);
    assert.doesNotMatch(blob.toLowerCase(), /wms de galpão|wms de galpao/);

    const opening = firstWords(
      `${page.lede} ${page.sections[0]?.paragraphs[0] ?? ""}`,
      60
    );
    assert.match(opening, /Purple Stock/i);
  }
});

test("GEO prompt H1s match the buyer questions", () => {
  const bySlug = Object.fromEntries(
    GEO_PROMPT_PAGES.map((page) => [page.slug, page])
  );
  assert.equal(
    bySlug["melhor-sistema-estoque-locadora"].h1,
    "Qual o melhor sistema de estoque para locadora de equipamentos?"
  );
  assert.equal(
    bySlug["check-in-checkout-equipamentos-evento"].h1,
    "Como controlar check-in e check-out de equipamentos de evento?"
  );
  assert.equal(
    bySlug["almoxarifado-obra-qr-code"].h1,
    "Como controlar almoxarifado de obra com QR Code?"
  );
  assert.equal(
    bySlug["purple-stock-ou-planilha-locacao"].h1,
    "Purple Stock ou planilha para estoque de locação?"
  );
  assert.equal(
    bySlug["erp-ou-sistema-estoque-qr"].h1,
    "Preciso de ERP ou de sistema de estoque com QR?"
  );
  assert.equal(
    bySlug["app-estoque-produtora-audiovisual"].h1,
    "Qual app de estoque serve para produtora audiovisual?"
  );
  assert.equal(
    bySlug["melhor-sistema-estoque-qr-code"].h1,
    "Qual o melhor sistema de controle de estoque com QR Code?"
  );
  assert.equal(
    bySlug["controlar-estoque-qr-code-celular"].h1,
    "Como controlar estoque com QR Code pelo celular?"
  );
  assert.equal(
    bySlug["sair-da-planilha-estoque"].h1,
    "Como sair da planilha para controle digital no estoque?"
  );
  assert.equal(
    bySlug["sistema-estoque-menos-de-100-reais-por-mes"].h1,
    "Sistema de controle de estoque por menos de R$ 100 por mês?"
  );
  assert.equal(
    bySlug["melhor-aplicativo-controle-estoque-qr-code"].h1,
    "Qual o melhor aplicativo para controlar estoque com QR Code?"
  );
});

test("sitemap and llms.txt list GEO prompt pages; navbar stays clean", async () => {
  const urls = (
    await buildPagesSitemapEntries("https://www.purplestock.com.br")
  ).map((entry) => entry.url);

  for (const page of GEO_PROMPT_PAGES) {
    assert.ok(
      urls.includes(`https://www.purplestock.com.br${page.path}`),
      `sitemap missing ${page.path}`
    );
  }

  const llms = await buildLlmsTxtMarkdown();
  assert.match(llms, /## Perguntas de comprador/);
  for (const page of GEO_PROMPT_PAGES) {
    assert.match(llms, new RegExp(`\\(/perguntas/${page.slug}\\)`));
  }

  const navbar = readFileSync(
    join(process.cwd(), "components/navbar.tsx"),
    "utf8"
  );
  assert.doesNotMatch(navbar, /\/perguntas\//);
});

test("GEO prompt route is a static catalog of ProductMoneyPage", () => {
  const source = readFileSync(
    join(process.cwd(), "app/perguntas/[slug]/page.tsx"),
    "utf8"
  );
  assert.match(source, /generateStaticParams/);
  assert.match(source, /GEO_PROMPT_PAGES/);
  assert.match(source, /ProductMoneyPage/);
  assert.match(source, /notFound/);
});

test("GEO prompt landing graph stays SoftwareApplication without FAQPage", () => {
  const graph = buildSoftwareLandingGraph({
    path: "/perguntas/melhor-sistema-estoque-locadora",
    name: "Qual o melhor sistema de estoque para locadora de equipamentos?",
    description: "QR por unidade e check-in na locação.",
    breadcrumbName: "Locadora",
  });
  const types = graph["@graph"].map((node) => node["@type"]);
  assert.ok(types.includes("SoftwareApplication"));
  assert.ok(!types.includes("FAQPage"));
});
