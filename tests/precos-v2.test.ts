import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import {
  PRECOS_GUARANTEE_DAYS,
  PRECOS_V2_COPY,
  type PrecosLocale,
} from "../lib/precos-page-copy";
import {
  TEAM_PLAN_MONTHLY_PRICE_DISPLAY_PT,
  TEAM_PLAN_TRIAL_DAYS,
} from "../lib/pricing";

const LOCALES: PrecosLocale[] = ["pt", "en", "fr"];

function readProjectFile(relativePath: string): string {
  return readFileSync(join(process.cwd(), relativePath), "utf8");
}

test("v2 hero keeps the pricing SEO keyword and the centralized price", () => {
  const { hero } = PRECOS_V2_COPY.pt;
  assert.match(hero.title, /Preço Purple Stock/);
  assert.ok(hero.title.includes(TEAM_PLAN_MONTHLY_PRICE_DISPLAY_PT));
  assert.match(hero.subtitle, /7 dias grátis/);
  assert.doesNotMatch(hero.subtitle, /R\$\s*59/);
});

test("v2 offer stack has the same shape across pt, en and fr", () => {
  for (const locale of LOCALES) {
    const copy = PRECOS_V2_COPY[locale];
    assert.equal(copy.offer.stack.length, 6, `${locale} stack length`);
    assert.equal(copy.faqs.length, 11, `${locale} faq length`);
    assert.equal(copy.outcomes.cards.length, 3, `${locale} outcomes length`);
    assert.ok(copy.offer.guaranteeDetail.trim().length > 0);
    for (const item of copy.offer.stack) {
      assert.ok(item.tag && item.name && item.detail, `${locale} stack item`);
    }
  }
});

test("v2 FAQ answers the conversion gaps found on the current pricing page", () => {
  const faqText = PRECOS_V2_COPY.pt.faqs
    .map((faq) => `${faq.q} ${faq.a}`)
    .join(" ")
    .toLowerCase();

  assert.match(faqText, /formas de pagamento/);
  assert.match(faqText, /cartão de crédito/);
  assert.match(faqText, /importo meu estoque/);
  assert.match(faqText, /modelo csv/);
  assert.match(faqText, /imprimir etiquetas/);
  assert.match(faqText, /offline/);
  assert.match(faqText, /dados ficam presos/);
  assert.match(faqText, /exportada em csv/);
  assert.match(faqText, /integração com outros sistemas/);
  assert.match(faqText, /fidelidade/);
  assert.match(faqText, /erp/);
});

test("v2 never promises a card-free trial; it matches the current terms", () => {
  const ptCopy = JSON.stringify(PRECOS_V2_COPY.pt).toLowerCase();
  assert.match(ptCopy, new RegExp(`pode pedir cartão de crédito`));
  assert.match(ptCopy, new RegExp(`${TEAM_PLAN_TRIAL_DAYS} dias grátis`));
  assert.doesNotMatch(ptCopy, /sem cartão/);
});

test("v2 displays the 30-day implementation guarantee in every locale", () => {
  assert.equal(PRECOS_GUARANTEE_DAYS, 30);
  assert.match(PRECOS_V2_COPY.pt.offer.guaranteeDetail, /30 dias/);
  assert.match(PRECOS_V2_COPY.en.offer.guaranteeDetail, /30 days/);
  assert.match(PRECOS_V2_COPY.fr.offer.guaranteeDetail, /30 jours/);

  const panelSource = readProjectFile("components/precos-offer-panel.tsx");
  assert.match(panelSource, /offer\.riskChips/);
  assert.match(panelSource, /offer\.guaranteeDetail/);
  assert.match(panelSource, /offer\.stack/);
  assert.match(panelSource, /offer\.finePrint/);
});

test("v2 preview route is noindex and wired to the copy module", () => {
  const layoutSource = readProjectFile("app/precos-v2/layout.tsx");
  const pageSource = readProjectFile("app/precos-v2/page.tsx");

  assert.match(layoutSource, /index:\s*false/);
  assert.match(layoutSource, /follow:\s*false/);
  assert.match(layoutSource, /path:\s*"\/precos-v2"/);
  assert.match(pageSource, /PRECOS_V2_COPY\[language\]/);
  assert.match(pageSource, /<PrecosOfferPanel/);
  assert.match(pageSource, /<PrecosFaqList/);
  assert.doesNotMatch(pageSource, /R\$\s*59/);
});
