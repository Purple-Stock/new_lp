import test from "node:test";
import assert from "node:assert/strict";
import { getGeoPromptPage } from "../lib/geo-prompt-pages";

const SISTEMA = "melhor-sistema-estoque-qr-code";
const APLICATIVO = "melhor-aplicativo-controle-estoque-qr-code";
const CELULAR = "controlar-estoque-qr-code-celular";

function requirePage(slug: string) {
  const page = getGeoPromptPage(slug);
  assert.ok(page, `missing page ${slug}`);
  return page;
}

function contentWords(text: string): Set<string> {
  const normalized = text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9\s]/g, " ");
  return new Set(normalized.split(/\s+/).filter((word) => word.length > 3));
}

function jaccard(a: Set<string>, b: Set<string>): number {
  let shared = 0;
  for (const word of a) {
    if (b.has(word)) shared += 1;
  }
  return shared / (a.size + b.size - shared);
}

function assertCrossLink(
  fromSlug: string,
  toSlug: string,
  labelPattern: RegExp
) {
  const page = requirePage(fromSlug);
  const link = page.relatedLinks.find(
    (item) => item.href === `/perguntas/${toSlug}`
  );
  assert.ok(link, `${fromSlug} must link to ${toSlug}`);
  assert.match(link!.label, labelPattern);
}

test("the three QR pages keep one angle per prompt", () => {
  const sistema = requirePage(SISTEMA);
  const aplicativo = requirePage(APLICATIVO);
  const celular = requirePage(CELULAR);

  assert.match(sistema.lede, /critérios de escolha do sistema/i);
  assert.match(sistema.sections[0].title, /sistema de estoque com QR/i);
  assert.match(
    aplicativo.lede,
    /compara aplicativos: Sortly, Bling e Purple Stock/i
  );
  assert.match(aplicativo.sections[0].title, /aplicativo de estoque com QR/i);
  assert.match(celular.lede, /passo a passo/i);
  assert.match(celular.sections[0].title, /passo a passo.*celular/i);

  assert.notEqual(sistema.h1, aplicativo.h1);
  assert.notEqual(sistema.sections[0].title, celular.sections[0].title);
});

test("each QR page has its own table and column structure", () => {
  const pages = [SISTEMA, APLICATIVO, CELULAR].map(requirePage);
  const titles = new Set<string>();
  const headers = new Set<string>();

  for (const page of pages) {
    assert.ok(page.tables?.length === 1, `${page.slug} tables`);
    const table = page.tables![0];
    titles.add(table.title);
    headers.add(table.columnLabels.join("|"));
    for (const row of table.rows) {
      assert.equal(
        row.length,
        table.columnLabels.length,
        `${page.slug}: ${table.title} row ${row[0]}`
      );
    }
  }

  assert.equal(titles.size, 3);
  assert.equal(headers.size, 3);
  assert.deepEqual(
    pages.map((page) => page.tables![0].columnLabels.length),
    [3, 4, 3]
  );
});

test("the QR pages link to each other saying which answers what", () => {
  assertCrossLink(SISTEMA, APLICATIVO, /aplicativo/i);
  assertCrossLink(SISTEMA, CELULAR, /passo a passo|celular/i);
  assertCrossLink(APLICATIVO, SISTEMA, /sistema/i);
  assertCrossLink(APLICATIVO, CELULAR, /passo a passo|celular/i);
  assertCrossLink(CELULAR, SISTEMA, /sistema/i);
  assertCrossLink(CELULAR, APLICATIVO, /Sortly|aplicativo/i);
});

test("the QR bodies do not converge into the same text", () => {
  const pages = [SISTEMA, APLICATIVO, CELULAR].map(requirePage);
  const blobs = pages.map((page) =>
    contentWords(JSON.stringify(page.sections))
  );
  for (let i = 0; i < blobs.length; i += 1) {
    for (let j = i + 1; j < blobs.length; j += 1) {
      const similarity = jaccard(blobs[i], blobs[j]);
      assert.ok(
        similarity < 0.4,
        `${pages[i].slug} x ${pages[j].slug} similarity=${similarity.toFixed(2)}`
      );
    }
  }
});
