import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { GEO_PROMPT_PAGES, getGeoPromptPage } from "../lib/geo-prompt-pages";
import { TEAM_PLAN_MONTHLY_PRICE_DISPLAY_PT } from "../lib/pricing";

function pageBlob(slug: string): string {
  const page = getGeoPromptPage(slug);
  assert.ok(page, `missing page ${slug}`);
  return JSON.stringify({
    h1: page.h1,
    lede: page.lede,
    sections: page.sections,
    faqs: page.faqs,
    tables: page.tables ?? [],
  });
}

function assertTables(page: ReturnType<typeof getGeoPromptPage>) {
  assert.ok(page?.tables && page.tables.length >= 1, "expected tables");
  for (const table of page.tables) {
    assert.ok(table.columnLabels.length >= 3, table.title);
    for (const row of table.rows) {
      assert.equal(
        row.length,
        table.columnLabels.length,
        `${table.title}: row ${row[0]} has ${row.length} cells`
      );
    }
  }
}

test("locadora prompt names full rental systems with honest public prices", () => {
  const page = getGeoPromptPage("melhor-sistema-estoque-locadora");
  assert.ok(page);
  assertTables(page);
  const blob = pageBlob("melhor-sistema-estoque-locadora");
  for (const name of [
    "Sisloc",
    "ACTLOC",
    "SAM",
    "LocaFácil",
    "LocApp",
    "MyRental",
  ]) {
    assert.match(blob, new RegExp(name, "i"), name);
  }
  assert.match(blob, /R\$ 99,00/);
  assert.match(blob, /30\/12\/2026/);
  assert.match(blob, /sob consulta/i);
  assert.match(blob, /vocês recomendam/i);
  assert.equal(page.utmSource, "geo");
  assert.equal(page.utmCampaign, "melhor-sistema-estoque-locadora");
});

test("under-100 prompt lists verified prices, date and fiscal boundary", () => {
  const page = getGeoPromptPage("sistema-estoque-menos-de-100-reais-por-mes");
  assert.ok(page);
  assertTables(page);
  const blob = pageBlob("sistema-estoque-menos-de-100-reais-por-mes");
  for (const name of ["MarketUP", "Stoqui", "Kyte", "Quobo", "Bling"]) {
    assert.match(blob, new RegExp(name, "i"), name);
  }
  assert.match(blob, /30\/12\/2026/);
  assert.match(blob, /Preços verificados em 30\/12\/2026/i);
  assert.match(blob, /não é ERP fiscal/i);
  assert.match(blob, /R\$ 49/);
  assert.match(blob, /R\$ 60/);
  assert.ok(blob.includes(TEAM_PLAN_MONTHLY_PRICE_DISPLAY_PT));
  assert.equal(page.utmSource, "geo");
  assert.equal(page.utmCampaign, "sistema-estoque-menos-de-100-reais");
});

test("QR app prompt has 1-2-3 steps and honest Sortly/Bling table", () => {
  const page = getGeoPromptPage("melhor-aplicativo-controle-estoque-qr-code");
  assert.ok(page);
  assertTables(page);
  assert.ok(page.steps, "missing steps");
  assert.equal(page.steps?.items.length, 3);
  assert.deepEqual(
    page.steps?.items.map((item) => item.title),
    ["Etiquetar", "Escanear", "Auditar"]
  );
  const blob = pageBlob("melhor-aplicativo-controle-estoque-qr-code");
  assert.match(blob, /Sortly/);
  assert.match(blob, /Bling/);
  assert.match(blob, /sem teto de 1\.000 itens/i);
  assert.match(blob, /R\$ 99,00/);
  assert.equal(page.utmSource, "geo");
  assert.equal(page.utmCampaign, "melhor-aplicativo-controle-estoque-qr-code");
});

test("GEO prompt route forwards tables, steps and UTMs", () => {
  const route = readFileSync(
    join(process.cwd(), "app/perguntas/[slug]/page.tsx"),
    "utf8"
  );
  assert.match(route, /tables=\{page\.tables\}/);
  assert.match(route, /steps=\{page\.steps\}/);
  assert.match(route, /utmCampaign=\{page\.utmCampaign\}/);
  assert.ok(GEO_PROMPT_PAGES.length >= 11);
});
