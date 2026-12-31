/**
 * Buyer-question page: "sistema de controle de estoque por menos de R$ 100 por mês?"
 * Prices checked on official pricing pages on 2026-12-30. Do not invent caps or fiscal features.
 */

import type { GeoPromptPage } from "@/lib/geo-prompt-types";
import {
  TEAM_PLAN_MONTHLY_PRICE_DISPLAY_PT,
  TEAM_PLAN_TRIAL_DAYS,
} from "@/lib/pricing";

export const ESTOQUE_ATE_100_PROMPT_PAGE: GeoPromptPage = {
  slug: "sistema-estoque-menos-de-100-reais-por-mes",
  path: "/perguntas/sistema-estoque-menos-de-100-reais-por-mes",
  h1: "Sistema de controle de estoque por menos de R$ 100 por mês?",
  title: "Sistema de estoque por menos de R$ 100/mês?",
  description:
    "Preços de sistemas de estoque por menos de R$ 100/mês verificados em 30/12/2026: Stoqui, Kyte, Quobo, Bling, MarketUP e Purple Stock (R$ 99,00 por equipe).",
  lede: `Existem sistemas de controle de estoque por menos de R$ 100 por mês no Brasil, e o Purple Stock entra nessa faixa a ${TEAM_PLAN_MONTHLY_PRICE_DISPLAY_PT} por equipe, com ${TEAM_PLAN_TRIAL_DAYS} dias grátis. A diferença está no recorte: uns são ERP com nota fiscal, outros são app de loja e o Purple Stock é QR por unidade com check-in. Os preços abaixo foram consultados nos sites oficiais em 30/12/2026.`,
  queryCluster: "sistema-estoque-menos-de-100-reais-por-mes",
  whatsappText:
    "Olá! Quero comparar sistemas de estoque por menos de R$ 100 por mês com o Purple Stock.",
  breadcrumbName: "Estoque de até R$ 100",
  utmSource: "geo",
  utmMedium: "organic",
  utmCampaign: "sistema-estoque-menos-de-100-reais",
  sections: [
    {
      title: "Quais sistemas de estoque custam menos de R$ 100 por mês?",
      paragraphs: [
        "Na consulta aos sites oficiais em 30/12/2026, os planos públicos abaixo de R$ 100 por mês incluíam Stoqui (Grátis, Lite R$ 49 e Pro R$ 59), Kyte (PRO R$ 49,90, GROW R$ 69,90 e PRIME R$ 99,90), Quobo (Gratuito e Starter R$ 49), MarketUP (versão base grátis, com MarketUP+ a partir de R$ 169,99) e Bling (Cobalto R$ 60/mês, ou R$ 50/mês no anual). O Purple Stock fecha a lista a R$ 99,00 por equipe/mês.",
        "A tabela abaixo repete o que cada fornecedor publica, sem converter dólar nem estimar desconto que não está na página. Promoções existem: o Quobo anuncia R$ 39,20 nos três primeiros meses do Starter, e o Bling tem preço anual menor. O recorte aqui é estoque, não locação.",
        "Preço de vitrine muda. Antes de assinar, confira o valor no site oficial e veja se o plano ainda tem os limites que você anotou.",
      ],
    },
    {
      title: "O que muda entre plano por usuário, por produtos e por equipe?",
      paragraphs: [
        "O primeiro número quase nunca é o custo final. Plano gratuito costuma limitar produtos, movimentações ou usuários. O Stoqui Grátis aceita 50 produtos; o Quobo Gratuito aceita 30 produtos, 300 movimentações e 1 usuário; o Kyte Grátis não inclui controle de estoque. O Bling Cobalto inclui 5 usuários e 200 pedidos importados de marketplace ou API por mês.",
        "O plano pago também muda de régua. Stoqui Lite (R$ 49) sobe para 250 produtos e o Pro (R$ 59) libera produtos ilimitados. Kyte PRO (R$ 49,90) inclui estoque e 3 perfis; GROW (R$ 69,90) vai a 10 usuários; PRIME (R$ 99,90) fica ilimitado. Quobo Starter (R$ 49) cobre até 500 produtos e 2 usuários.",
        `O Purple Stock cobra por equipe, não por assento: admin configura, operator movimenta no celular e viewer consulta. O plano público é ${TEAM_PLAN_MONTHLY_PRICE_DISPLAY_PT} por equipe/mês, com ${TEAM_PLAN_TRIAL_DAYS} dias grátis e sem teto de 1.000 itens no cadastro.`,
      ],
    },
    {
      title: "Onde o Purple Stock entra e onde não entra nessa conta?",
      paragraphs: [
        "O Purple Stock entra quando a dor é o estoque físico: entrada, saída, transferência, contagem, QR por unidade, responsável na saída e check-in de equipamento. Serve para almoxarifado de obra, locadora, produtora, casa de eventos, telecom, clínica odontológica e autopeças que precisam saber onde cada peça está.",
        "O Purple Stock não entra quando a dor é fiscal ou comercial. Ele não é ERP fiscal: não emite nota fiscal, não faz caixa de frente de loja, não controla financeiro, pedido de marketplace nem boleto. Quem precisa emitir nota todos os dias encontra esse recorte no Bling, no MarketUP ou no plano Black do Stoqui, e pode manter o Purple Stock ao lado para o chão de estoque.",
        "Também não é sistema de locação completo. Contrato, cobrança e faturamento continuam no sistema da locadora. O Purple Stock cuida da peça que sai e volta, com QR e conferência.",
      ],
    },
    {
      title: "Vale mais um app de loja ou um sistema com QR por unidade?",
      paragraphs: [
        "App de loja resolve catálogo, venda no balcão, pedido online e, em alguns planos, nota fiscal. Stoqui, Kyte e Quobo foram feitos para esse cotidiano de varejo: produto com foto, preço, variação e cliente. Se a operação vende o que sai e não volta, esse é o recorte natural.",
        "Sistema com QR por unidade resolve a peça que volta. Uma câmera ou um par de LED não é quantidade 10 no catálogo: são dez unidades com série, case e histórico. O QR colado na peça ou na maleta é lido no celular e o check-in mostra o que faltou.",
        "Dá para usar os dois. O estoque de loja fica no app de varejo e o equipamento que circula fica no Purple Stock. O erro é tentar tratar a câmera que volta como linha de catálogo e descobrir a falta só no fim do job.",
      ],
    },
    {
      title: "Como comparar orçamento antes de assinar?",
      paragraphs: [
        "Anote cinco números de cada fornecedor: preço mensal e anual, quantidade de usuários inclusos, limite de produtos ou movimentações, o que acontece ao bater o limite e se emite nota fiscal. Some o custo do usuário extra e do produto extra antes de chamar qualquer plano de barato.",
        "Pergunte pelo teste: quantos dias, pede cartão e o que acontece se você não assinar. O Purple Stock dá 7 dias grátis sem cartão. Kyte anuncia 7 dias no GROW; Stoqui e Quobo têm plano gratuito sem prazo; cada concorrente publica a própria condição no site oficial.",
        "Por fim, compare o preço com uma perda real. Um equipamento comprado duas vezes ou uma lente que some no set paga meses de qualquer um desses planos. Se o orçamento é apertado, comece pelo que dói: estoque ou nota fiscal.",
      ],
    },
    {
      title: "Como testar o Purple Stock por R$ 99 por equipe?",
      paragraphs: [
        "Abra o teste de 7 dias em app.purplestock.com.br. Cadastre as peças que doem perder, imprima o QR no gerador grátis e faça um check-out com responsável. No mesmo dia o time entende o fluxo.",
        "Na primeira semana use só entrada, saída e check-in. Transferência entre depósito, van e palco entra depois. Não cadastre três mil SKUs no sábado: o hábito nasce das peças caras.",
        `Se a operação precisar de fluxo próprio ou white-label, fale no WhatsApp. O plano público continua ${TEAM_PLAN_MONTHLY_PRICE_DISPLAY_PT} por equipe/mês, com ${TEAM_PLAN_TRIAL_DAYS} dias grátis e sem fidelidade.`,
      ],
    },
  ],
  faqs: [
    {
      q: "Qual é o sistema de estoque mais barato por menos de R$ 100 por mês?",
      a: "Depende do recorte. Stoqui, Quobo, MarketUP e Kyte têm versões gratuitas com limites. Stoqui Lite custa R$ 49/mês, Kyte PRO R$ 49,90/mês, Quobo Starter R$ 49/mês e Bling Cobalto R$ 60/mês. O Purple Stock custa R$ 99,00 por equipe/mês e foca QR por unidade e check-in.",
    },
    {
      q: "O Purple Stock emite nota fiscal?",
      a: "Não. O Purple Stock não é ERP fiscal e não emite nota fiscal nem faz caixa de loja. Para emissão fiscal, mantenha o ERP atual ou escolha um plano que emita nota, como Bling, MarketUP ou Stoqui Black.",
    },
    {
      q: "Stoqui, Kyte, Quobo, Bling ou MarketUP: qual é ERP fiscal?",
      a: "Bling e MarketUP são ERPs com nota fiscal. No Stoqui, a emissão de nota fiscal aparece no plano Black (R$ 109/mês). O Kyte informa que não emite nota em nenhum plano. O Quobo é focado em estoque e importa a nota do fornecedor.",
    },
    {
      q: "O Kyte de R$ 49,90 inclui controle de estoque?",
      a: "Sim. O controle de estoque entra no Kyte PRO, a R$ 49,90/mês, com 3 perfis de usuário. O plano gratuito do Kyte não inclui controle de estoque.",
    },
    {
      q: "O plano de R$ 99 do Purple Stock tem limite de itens ou usuários?",
      a: `Não há teto de 1.000 itens no cadastro. O plano público é ${TEAM_PLAN_MONTHLY_PRICE_DISPLAY_PT} por equipe/mês, com ${TEAM_PLAN_TRIAL_DAYS} dias grátis e sem fidelidade; admin, operator e viewer entram no mesmo time.`,
    },
    {
      q: "Os preços da tabela ainda valem?",
      a: "Os valores foram consultados nos sites oficiais em 30/12/2026 e podem mudar. Promoções como o Starter do Quobo a R$ 39,20 nos três primeiros meses e o Bling Cobalto a R$ 50/mês no anual são temporárias; confira o site do fornecedor antes de assinar.",
    },
  ],
  tables: [
    {
      title: "Preços verificados em 30/12/2026 (plano de entrada)",
      columnLabels: [
        "Sistema",
        "Plano de entrada",
        "Preço por mês",
        "O que o plano cobre",
      ],
      rows: [
        [
          "MarketUP",
          "Versão base",
          "Grátis",
          "Gestão e estoque para MEI e Simples; MarketUP+ a partir de R$ 169,99/mês",
        ],
        [
          "Stoqui",
          "Grátis / Lite / Pro",
          "R$ 0 / R$ 49 / R$ 59",
          "Estoque, vendas e catálogo; Grátis até 50 produtos; Pro com produtos ilimitados; Black R$ 109 inclui emissão de nota fiscal",
        ],
        [
          "Kyte",
          "Free / PRO / GROW / PRIME",
          "R$ 0 / R$ 49,90 / R$ 69,90 / R$ 99,90",
          "Free não tem estoque; PRO tem estoque e 3 usuários; GROW vai a 10 usuários; PRIME fica ilimitado",
        ],
        [
          "Quobo",
          "Gratuito / Starter / Pro",
          "R$ 0 / R$ 49 / R$ 119",
          "Grátis até 30 produtos e 1 usuário; Starter até 500 produtos e 2 usuários (R$ 39,20 nos 3 primeiros meses em promoção); Pro acima de R$ 100",
        ],
        [
          "Bling",
          "Cobalto",
          "R$ 60 (R$ 50 no anual)",
          "ERP com estoque, vendas e nota fiscal ilimitada; 5 usuários; Titânio a partir de R$ 120/mês",
        ],
        [
          "Purple Stock",
          "Equipe",
          "R$ 99,00",
          "QR por unidade, check-in, check-out e permissões admin, operator e viewer; não emite nota fiscal; 7 dias grátis",
        ],
      ],
      note: "Valores mensais publicados nas páginas oficiais de cada fornecedor em 30/12/2026. Promoções e limites mudam sem aviso; confira o site oficial antes de assinar.",
    },
  ],
  relatedLinks: [
    { href: "/precos", label: "preços do Purple Stock" },
    {
      href: "/compare/bling-vs-purple-stock",
      label: "Bling vs Purple Stock",
    },
    {
      href: "/compare/sortly-vs-purple-stock",
      label: "Sortly vs Purple Stock",
    },
    { href: "/recursos/aplicativo-de-estoque", label: "aplicativo de estoque" },
    { href: "/purple-stock-vs-planilha", label: "vs planilha" },
  ],
};
