/**
 * Shared chrome + locale helpers for named /compare money pages.
 * Body copy stays in each competitor file so agents can edit one recorte.
 */

import {
  TEAM_PLAN_MONTHLY_PRICE_DISPLAY_EN,
  TEAM_PLAN_MONTHLY_PRICE_DISPLAY_PT,
  TEAM_PLAN_TRIAL_DAYS,
} from "@/lib/pricing";
import {
  APLICATIVO_DE_ESTOQUE_PATH,
  BARCODE_TOOL_PATH,
  VS_PLANILHA_PATH,
} from "@/lib/seo-page-copy";
import type {
  CompareRow,
  MoneyPageFaq,
  MoneyPageSection,
} from "@/lib/product-money-pages";

export type ComparePageLocale = "pt" | "en" | "fr";

export type ComparePageRelatedLink = {
  href: string;
  label: string;
};

export type ComparePageChrome = {
  criterionLabel: string;
  faqTitle: string;
  footerTitle: string;
  footerBody: string;
  primaryLabel: string;
  secondaryLabel: string;
};

export type ComparePageCopy = {
  h1: string;
  lede: string;
  whatsappText: string;
  sections: MoneyPageSection[];
  faqs: MoneyPageFaq[];
  rows: CompareRow[];
  compareTitle: string;
  compareLeftLabel: string;
  relatedLinks: ComparePageRelatedLink[];
  breadcrumbName: string;
  chrome: ComparePageChrome;
};

const PT_CHROME: ComparePageChrome = {
  criterionLabel: "Critério",
  faqTitle: "Perguntas frequentes",
  footerTitle: "Teste 7 dias na sua operação",
  footerBody: `${TEAM_PLAN_MONTHLY_PRICE_DISPLAY_PT} por equipe, sem fidelidade. Comece pelo que some ou pelo que precisa voltar com responsável.`,
  primaryLabel: "Começar teste grátis",
  secondaryLabel: "Falar no WhatsApp",
};

const EN_CHROME: ComparePageChrome = {
  criterionLabel: "Criterion",
  faqTitle: "Frequently asked questions",
  footerTitle: `Try ${TEAM_PLAN_TRIAL_DAYS} days on your floor`,
  footerBody: `${TEAM_PLAN_MONTHLY_PRICE_DISPLAY_EN} per team, no lock-in. Start with what goes missing or what has to come back with a name.`,
  primaryLabel: "Start free trial",
  secondaryLabel: "Chat on WhatsApp",
};

const FR_CHROME: ComparePageChrome = {
  criterionLabel: "Critère",
  faqTitle: "Questions fréquentes",
  footerTitle: `Essayez ${TEAM_PLAN_TRIAL_DAYS} jours sur le terrain`,
  footerBody: `${TEAM_PLAN_MONTHLY_PRICE_DISPLAY_PT} par équipe, sans engagement. Commencez par ce qui disparaît ou par ce qui doit revenir avec un responsable.`,
  primaryLabel: "Commencer l'essai gratuit",
  secondaryLabel: "Parler sur WhatsApp",
};

export function resolveComparePageLocale(language: string): ComparePageLocale {
  if (language === "pt" || language === "en" || language === "fr") {
    return language;
  }
  return "pt";
}

export function getComparePageChrome(
  locale: ComparePageLocale
): ComparePageChrome {
  if (locale === "en") return EN_CHROME;
  if (locale === "fr") return FR_CHROME;
  return PT_CHROME;
}

const RELATED_LINKS: Record<ComparePageLocale, ComparePageRelatedLink[]> = {
  pt: [
    { href: BARCODE_TOOL_PATH, label: "gerador de código de barras" },
    { href: VS_PLANILHA_PATH, label: "vs planilha" },
    { href: APLICATIVO_DE_ESTOQUE_PATH, label: "aplicativo de estoque" },
    { href: "/precos", label: "preços" },
  ],
  en: [
    { href: BARCODE_TOOL_PATH, label: "barcode generator" },
    { href: VS_PLANILHA_PATH, label: "vs spreadsheet" },
    { href: APLICATIVO_DE_ESTOQUE_PATH, label: "inventory app" },
    { href: "/precos", label: "pricing" },
  ],
  fr: [
    { href: BARCODE_TOOL_PATH, label: "générateur de codes-barres" },
    { href: VS_PLANILHA_PATH, label: "vs tableur" },
    { href: APLICATIVO_DE_ESTOQUE_PATH, label: "appli de stock" },
    { href: "/precos", label: "tarifs" },
  ],
};

export function getCompareRelatedLinks(
  locale: ComparePageLocale
): ComparePageRelatedLink[] {
  return RELATED_LINKS[locale];
}
