import test from "node:test";
import assert from "node:assert/strict";
import {
  APLICATIVO_ESTOQUE_SECTIONS,
  VS_PLANILHA_SECTIONS,
} from "../lib/product-money-pages";
import { CODIGO_BARRAS_SECTIONS } from "../lib/money-pages/codigo-de-barras";
import { FERRAMENTAS_SECTIONS } from "../lib/money-pages/ferramentas";
import { SISTEMA_SECTIONS } from "../lib/money-pages/sistema";
import { LOJA_SECTIONS } from "../lib/money-pages/loja";
import { HOME_FAQ_PT } from "../lib/home-faq";
import { GEO_PROMPT_PAGES } from "../lib/geo-prompt-pages";
import { TEAM_PLAN_MONTHLY_PRICE_DISPLAY_PT } from "../lib/pricing";

const MONEY_SECTION_GROUPS = [
  ["aplicativo", APLICATIVO_ESTOQUE_SECTIONS],
  ["vs-planilha", VS_PLANILHA_SECTIONS],
  ["codigo-barras", CODIGO_BARRAS_SECTIONS],
  ["ferramentas", FERRAMENTAS_SECTIONS],
  ["sistema", SISTEMA_SECTIONS],
  ["loja", LOJA_SECTIONS],
] as const;

function assertQuestionH2s(label: string, sections: { title: string }[]) {
  assert.ok(sections.length >= 4, `${label} sections=${sections.length}`);
  for (const section of sections) {
    assert.ok(
      section.title.includes("?"),
      `${label} H2 is not a question: ${section.title}`
    );
  }
}

test("money page H2s are buyer questions and keep niche keywords", () => {
  for (const [label, sections] of MONEY_SECTION_GROUPS) {
    assertQuestionH2s(label, sections);
  }

  assert.ok(
    FERRAMENTAS_SECTIONS.some((section) =>
      /empréstimo de ferramentas/i.test(section.title)
    ),
    "expected an H2 for empréstimo de ferramentas"
  );
  assert.ok(
    SISTEMA_SECTIONS.some((section) =>
      /entrada e saída de mercadoria/i.test(section.title)
    ),
    "expected an H2 for entrada e saída de mercadoria"
  );
  assert.ok(
    APLICATIVO_ESTOQUE_SECTIONS.some((section) =>
      /gestão de estoque/i.test(section.title)
    ),
    "expected an H2 for aplicativo para gestão de estoque"
  );
  assert.ok(
    APLICATIVO_ESTOQUE_SECTIONS.some((section) =>
      /entrada e saída de mercadoria/i.test(section.title)
    ),
    "expected an H2 for entrada e saída de mercadoria"
  );
});

test("home FAQ keeps the what-is lead and adds the six GEO prompts", () => {
  assert.equal(HOME_FAQ_PT[0].q, "O que é Purple Stock?");
  assert.ok(HOME_FAQ_PT.length >= 12, `home faqs=${HOME_FAQ_PT.length}`);
  assert.ok(HOME_FAQ_PT.every((item) => item.q.includes("?")));

  const questions = HOME_FAQ_PT.map((item) => item.q);
  for (const page of GEO_PROMPT_PAGES) {
    assert.ok(
      questions.includes(page.h1),
      `home FAQ missing prompt ${page.h1}`
    );
  }

  const blob = HOME_FAQ_PT.map((item) => `${item.q} ${item.a}`).join(" ");
  assert.ok(blob.includes(TEAM_PLAN_MONTHLY_PRICE_DISPLAY_PT));
  assert.doesNotMatch(blob.toLowerCase(), /nfc-e/);
  assert.doesNotMatch(blob.toLowerCase(), /\bpdv\b/);
  assert.doesNotMatch(blob.toLowerCase(), /cyrela|rodz|plaza premium/);

  const trialFaq = HOME_FAQ_PT.find((item) => /testar/i.test(item.q));
  assert.ok(trialFaq);
  assert.match(trialFaq!.a, /sem cartão/i);
});
