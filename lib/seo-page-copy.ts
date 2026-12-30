/**
 * SERP title/description for high-impression pages.
 * Keep titles mobile-first (~55–60 chars before brand suffix when possible).
 *
 * @example
 * buildPageMetadata({ title: HOME_PAGE_TITLE, description: HOME_PAGE_DESCRIPTION, path: "/" })
 */

import { SITE_DESCRIPTION } from "@/lib/site";
import {
  TEAM_PLAN_MONTHLY_PRICE_DISPLAY_PT,
  TEAM_PLAN_TRIAL_DAYS,
} from "@/lib/pricing";

export const HOME_PAGE_TITLE = "Sistema de estoque com QR Code | Purple Stock";

export const HOME_PAGE_DESCRIPTION = SITE_DESCRIPTION;

export const HOME_PAGE_DOCUMENT_TITLE = HOME_PAGE_TITLE;

export const HOME_PAGE_H1_PT =
  "Sistema de estoque com QR Code: pare de errar o saldo";

export const BARCODE_TOOL_PAGE_TITLE =
  "Gerador de código de barras grátis | EAN, QR, A4";

export const BARCODE_TOOL_PAGE_DESCRIPTION =
  "Gerador de código de barras grátis online. Crie EAN-13, Code 128 e QR, baixe PNG e imprima etiquetas A4 ou térmicas em lote pelo navegador.";

export const BARCODE_TOOL_PATH = "/codigo-de-barras-gratis";

export const BARCODE_PRINT_PATH = "/print";

export const INDUSTRIES_PAGE_TITLE =
  "Sistema de Estoque por Setor | Fluxos por Indústria";

export const INDUSTRIES_PAGE_DESCRIPTION =
  "Controle de estoque com QR Code por setor: construção civil, audiovisual, eventos e telecom. Almoxarifado de obra no canteiro, check-in e menos perda.";

export const PRICING_PAGE_TITLE = `Preço: ${TEAM_PLAN_MONTHLY_PRICE_DISPLAY_PT} por equipe · ${TEAM_PLAN_TRIAL_DAYS} dias grátis`;

export const PRICING_PAGE_DESCRIPTION = `Preço do estoque com QR: ${TEAM_PLAN_MONTHLY_PRICE_DISPLAY_PT} por equipe/mês, ${TEAM_PLAN_TRIAL_DAYS} dias grátis. Almoxarifado, check-in e saldo no celular, sem fidelidade.`;

export const GLOSSARIO_PATH = "/glossario";

export const GLOSSARIO_PAGE_TITLE =
  "Glossário de Estoque para PME: almoxarifado e QR";

export const GLOSSARIO_PAGE_DESCRIPTION = `Glossário de estoque e almoxarifado para PME: MOQ, EOQ, ponto de reposição e QR no celular. Teste ${TEAM_PLAN_TRIAL_DAYS} dias, ${TEAM_PLAN_MONTHLY_PRICE_DISPLAY_PT} por equipe.`;

export const APLICATIVO_DE_ESTOQUE_PATH = "/recursos/aplicativo-de-estoque";

export const APLICATIVO_DE_ESTOQUE_PAGE_TITLE =
  "Aplicativo para Controle de Estoque com QR Code";

export const APLICATIVO_DE_ESTOQUE_PAGE_DESCRIPTION = `Acompanhe o estoque no celular com o Purple Stock: QR Code, entrada, saída e saldo por local. Teste ${TEAM_PLAN_TRIAL_DAYS} dias grátis, ${TEAM_PLAN_MONTHLY_PRICE_DISPLAY_PT} por equipe.`;

export const VS_PLANILHA_PATH = "/purple-stock-vs-planilha";

export const VS_PLANILHA_PAGE_TITLE =
  "Purple Stock vs Planilha: quando migrar o estoque";

export const VS_PLANILHA_PAGE_DESCRIPTION = `Planilha vs sistema de estoque: quando o Excel deixa de bater o saldo. Compare multi-usuário, QR no celular e custo. ${TEAM_PLAN_MONTHLY_PRICE_DISPLAY_PT} por equipe.`;

export const BLING_COMPARE_PATH = "/compare/bling-vs-purple-stock";

export const BLING_COMPARE_PAGE_TITLE =
  "Bling vs Purple Stock para locação e estoque";

export const BLING_COMPARE_PAGE_DESCRIPTION = `Bling cobre loja e nota. Purple Stock cobre QR por unidade em locação e almoxarifado. Compare o recorte e teste 7 dias, ${TEAM_PLAN_MONTHLY_PRICE_DISPLAY_PT} por equipe.`;

export const TINY_COMPARE_PATH = "/compare/tiny-vs-purple-stock";
export const TINY_COMPARE_PAGE_TITLE =
  "Tiny vs Purple Stock para locação e estoque";
export const TINY_COMPARE_PAGE_DESCRIPTION = `Tiny (Olist ERP) cobre loja, nota e marketplace. Purple Stock cobre QR por unidade em locação e almoxarifado. Compare o recorte e teste 7 dias, ${TEAM_PLAN_MONTHLY_PRICE_DISPLAY_PT} por equipe.`;

export const CONTAESTOQUE_COMPARE_PATH =
  "/compare/contaestoque-vs-purple-stock";

export const CONTAESTOQUE_COMPARE_PAGE_TITLE =
  "ContaEstoque vs Purple Stock na locação";

export const CONTAESTOQUE_COMPARE_PAGE_DESCRIPTION = `ContaEstoque é app de estoque para loja. Purple Stock é QR, check-in e maleta na locação. Compare o recorte e teste 7 dias, ${TEAM_PLAN_MONTHLY_PRICE_DISPLAY_PT} por equipe.`;

export const BOXHERO_COMPARE_PATH = "/compare/boxhero-vs-purple-stock";

export const BOXHERO_COMPARE_PAGE_TITLE = "BoxHero vs Purple Stock na locação";

export const BOXHERO_COMPARE_PAGE_DESCRIPTION = `BoxHero conta quantidade do SKU na loja. Purple Stock conta a peça que volta no check-in. Compare o recorte e teste 7 dias, ${TEAM_PLAN_MONTHLY_PRICE_DISPLAY_PT} por equipe.`;

export const SORTLY_COMPARE_PATH = "/compare/sortly-vs-purple-stock";

export const SORTLY_COMPARE_PAGE_TITLE = "Sortly vs Purple Stock na locação";

export const SORTLY_COMPARE_PAGE_DESCRIPTION = `Sortly limita unique items no plano. Purple Stock cobra por equipe, sem teto de 1.000 itens, com QR e check-in. Teste 7 dias, ${TEAM_PLAN_MONTHLY_PRICE_DISPLAY_PT} por equipe.`;

export const ALMOXARIFADO_RECURSO_PAGE_TITLE =
  "Controle de Almoxarifado com QR no celular";

export const ALMOXARIFADO_RECURSO_PAGE_DESCRIPTION =
  "Controle de almoxarifado com QR Code: entrada, saída, inventário cíclico e rastreio por responsável. Para PME e canteiro. Teste 7 dias grátis.";

export const CONTROLE_CODIGO_BARRAS_PATH =
  "/recursos/controle-de-estoque-com-codigo-de-barras";

export const CONTROLE_CODIGO_BARRAS_PAGE_TITLE =
  "Controle de Estoque com Código de Barras";

export const CONTROLE_CODIGO_BARRAS_PAGE_DESCRIPTION = `Controle de estoque com código de barras e QR no celular. Registre entradas, saídas e saldo por local. Teste ${TEAM_PLAN_TRIAL_DAYS} dias grátis, ${TEAM_PLAN_MONTHLY_PRICE_DISPLAY_PT} por equipe.`;

export const CONTROLE_FERRAMENTAS_PATH = "/recursos/controle-de-ferramentas";

export const CONTROLE_FERRAMENTAS_PAGE_TITLE =
  "Controle de Ferramentas com Check-in e QR";

export const CONTROLE_FERRAMENTAS_PAGE_DESCRIPTION = `Controle ferramental com check-in, QR e responsável: furadeira, serra e empréstimo na oficina ou canteiro. ${TEAM_PLAN_TRIAL_DAYS} dias grátis, ${TEAM_PLAN_MONTHLY_PRICE_DISPLAY_PT} por equipe.`;

export const SISTEMA_CONTROLE_ESTOQUE_PATH =
  "/recursos/sistema-de-controle-de-estoque";

export const SISTEMA_CONTROLE_ESTOQUE_PAGE_TITLE =
  "Sistema de Controle de Estoque Online";

export const SISTEMA_CONTROLE_ESTOQUE_PAGE_DESCRIPTION = `Sistema de controle de estoque online com QR no celular: saldo ao vivo, entrada e saída na equipe. ${TEAM_PLAN_TRIAL_DAYS} dias grátis, ${TEAM_PLAN_MONTHLY_PRICE_DISPLAY_PT} por equipe.`;

export const SISTEMA_ESTOQUE_LOJA_PATH =
  "/recursos/sistema-de-estoque-para-loja";

export const SISTEMA_ESTOQUE_LOJA_PAGE_TITLE =
  "Sistema de Estoque para Loja com QR";

export const SISTEMA_ESTOQUE_LOJA_PAGE_DESCRIPTION = `Sistema de estoque para loja com QR: saldo de trás, SKU e conferência no celular. Sem caixa. ${TEAM_PLAN_TRIAL_DAYS} dias grátis, ${TEAM_PLAN_MONTHLY_PRICE_DISPLAY_PT} por equipe.`;
