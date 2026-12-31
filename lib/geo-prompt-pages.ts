/**
 * Catalog of buyer-question GEO pages under /perguntas/{slug}.
 * Off-nav: sitemap + llms.txt list them; navbar stays clean.
 */

import {
  ERP_PROMPT_PAGE,
  PLANILHA_PROMPT_PAGE,
} from "@/lib/geo-prompt-escolha";
import {
  EVENTO_PROMPT_PAGE,
  LOCADORA_PROMPT_PAGE,
  PRODUTORA_PROMPT_PAGE,
} from "@/lib/geo-prompt-locadora";
import { SAIR_PLANILHA_PROMPT_PAGE } from "@/lib/geo-prompt-murmur";
import { OBRA_PROMPT_PAGE } from "@/lib/geo-prompt-obra";
import { ESTOQUE_ATE_100_PROMPT_PAGE } from "@/lib/geo-prompt-preco";
import { APP_QR_PROMPT_PAGE } from "@/lib/geo-prompt-qr";
import { QR_CELULAR_PROMPT_PAGE } from "@/lib/geo-prompt-qr-celular";
import { QR_MELHOR_PROMPT_PAGE } from "@/lib/geo-prompt-qr-sistema";
import type { GeoPromptPage } from "@/lib/geo-prompt-types";

export type {
  GeoPromptPage,
  GeoPromptRelatedLink,
} from "@/lib/geo-prompt-types";

export const GEO_PROMPT_PAGES: GeoPromptPage[] = [
  LOCADORA_PROMPT_PAGE,
  EVENTO_PROMPT_PAGE,
  OBRA_PROMPT_PAGE,
  PLANILHA_PROMPT_PAGE,
  ERP_PROMPT_PAGE,
  PRODUTORA_PROMPT_PAGE,
  QR_MELHOR_PROMPT_PAGE,
  QR_CELULAR_PROMPT_PAGE,
  SAIR_PLANILHA_PROMPT_PAGE,
  ESTOQUE_ATE_100_PROMPT_PAGE,
  APP_QR_PROMPT_PAGE,
];

export const GEO_PROMPT_SLUGS = GEO_PROMPT_PAGES.map((page) => page.slug);

export function getGeoPromptPage(slug: string): GeoPromptPage | undefined {
  return GEO_PROMPT_PAGES.find((page) => page.slug === slug);
}
