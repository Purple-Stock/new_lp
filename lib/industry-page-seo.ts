/**
 * Per-industry SERP title/description overrides.
 * Grep here instead of app/industrias/[slug]/page.tsx when tuning GSC CTR.
 *
 * @example
 * getIndustrySerpCopy("audiovisual")?.title
 */

import {
  TEAM_PLAN_MONTHLY_PRICE_DISPLAY_PT,
  TEAM_PLAN_TRIAL_DAYS,
} from "@/lib/pricing";

export type IndustrySerpCopy = {
  title: string;
  description: string;
};

export const INDUSTRY_SERP_COPY_BY_SLUG: Record<string, IndustrySerpCopy> = {
  audiovisual: {
    title: "Controle de locação audiovisual com QR Code",
    description:
      "Controle equipamentos de locadoras e produtoras com QR Code: saída por responsável, prazo, avarias e conferência no retorno. Fale no WhatsApp.",
  },
  events: {
    title: "Locação de eventos: check-in de equipamentos",
    description:
      "Locadoras de som, luz e mobiliário: controle a carga do caminhão e a devolução de equipamentos com QR Code e responsável. Fale no WhatsApp.",
  },
  odontologico: {
    title: "Controle de Estoque Odontológico com QR Code",
    description:
      "Controle de estoque odontológico para clínicas e laboratórios: insumos, instrumentais e equipamentos com QR Code, saldo e histórico. Teste grátis.",
  },
  telecomunicacoes: {
    title: "Controle de Equipamentos de Telecom e Kits de Campo com QR Code",
    description:
      "Check-in/check-out de ONT, roteador, rádio e kits de instalação. Saiba o que cada técnico levou e o que voltou ao depósito. Para ISPs e integradoras. Teste grátis.",
  },
  pharmaceutical: {
    title: "Controle de Estoque e Equipamentos para o Setor de Saúde",
    description:
      "Rastreie medicamentos, insumos e equipamentos médicos com QR Code. Menos perda por validade e mais controle operacional. Teste grátis Purple Stock.",
  },
  automotivo: {
    title:
      "Estoque para Autopeças e Peças de Moto: Controle com Código de Barras",
    description:
      "Sistema de estoque para lojas de peças de carro e moto. SKU, código de barras/QR, reposição e menos ruptura no balcão. Teste grátis Purple Stock.",
  },
  restaurantes: {
    title: "Gestão de Estoque para Restaurantes",
    description:
      "Reduza desperdício e controle ingredientes, validade e fornecedores com um sistema de estoque para restaurantes.",
  },
  electrical: {
    title: "Gestão de Estoque para Setor Elétrico",
    description:
      "Controle equipamentos, componentes e ferramentas do setor elétrico com mais rastreabilidade e eficiência operacional.",
  },
  construction: {
    title: "Almoxarifado de Obra: Controle com QR Code",
    description: `Sistema de almoxarifado de obra: controle materiais, ferramentas e EPI por canteiro com QR Code. Teste ${TEAM_PLAN_TRIAL_DAYS} dias, ${TEAM_PLAN_MONTHLY_PRICE_DISPLAY_PT} por equipe.`,
  },
};

export function getIndustrySerpCopy(
  slug: string
): IndustrySerpCopy | undefined {
  return INDUSTRY_SERP_COPY_BY_SLUG[slug];
}

export function buildDefaultIndustrySerpCopy(industryName: string): {
  title: string;
} {
  return {
    title: `Gestão de Estoque para ${industryName}`,
  };
}
