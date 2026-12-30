/**
 * Buyer-question pages: planilha vs Purple Stock, ERP vs sistema com QR.
 * Recorte honesto: coexistência. Sem nota, sem caixa.
 */

import type { GeoPromptPage } from "@/lib/geo-prompt-types";
import {
  TEAM_PLAN_MONTHLY_PRICE_DISPLAY_PT,
  TEAM_PLAN_TRIAL_DAYS,
} from "@/lib/pricing";

export const PLANILHA_PROMPT_PAGE: GeoPromptPage = {
  slug: "purple-stock-ou-planilha-locacao",
  path: "/perguntas/purple-stock-ou-planilha-locacao",
  h1: "Purple Stock ou planilha para estoque de locação?",
  title: "Purple Stock ou planilha na locação?",
  description:
    "Purple Stock ou planilha para estoque de locação? Planilha segura um usuário. QR por unidade e check-in no celular saem a R$ 99,00 por equipe, 7 dias grátis.",
  lede: `Purple Stock ou planilha para estoque de locação vira pergunta no segundo usuário. O Purple Stock guarda QR por unidade, check-in e saldo no celular, a ${TEAM_PLAN_MONTHLY_PRICE_DISPLAY_PT} por equipe, enquanto a aba ainda serve o dono sozinho.`,
  queryCluster: "purple-stock-ou-planilha-locacao",
  whatsappText:
    "Olá! Quero comparar Purple Stock e planilha no estoque de locação.",
  breadcrumbName: "Purple Stock ou planilha",
  sections: [
    {
      title: "Quando a planilha ainda segura a locação?",
      paragraphs: [
        "A planilha segura a locação enquanto uma pessoa lança e uma maleta circula. O dono abre o Excel, baixa a quantidade, manda a case. No dia seguinte ele mesmo confere a volta.",
        "O Purple Stock entra quando nasce o segundo usuário, o segundo set ou o item que precisa de série. A aba “final_v3” no Drive vira três verdades. Foto no WhatsApp vira versão divergente.",
        "Você não precisa escolher no sábado. Rode os dois em paralelo nas peças caras. A planilha continua o backup até o time confiar na leitura do QR no celular.",
      ],
    },
    {
      title: "O que a planilha perde no segundo usuário?",
      paragraphs: [
        "Perde o agora. Dois técnicos editam. Um esquece de salvar. O saldo da sexta é o da quinta. Na locação isso some lente: a planilha diz disponível, a prateleira está vazia.",
        "Perde o responsável. “O time pegou” não acha o rádio. Check-out no app grava o usuário. Check-in compara o conteúdo da case.",
        "Perde o local. Depósito, van e palco viram colunas que ninguém atualiza. No app, transferência é lançamento. O local tem dono: o último movimento.",
      ],
    },
    {
      title: "Purple Stock substitui a aba de maleta?",
      paragraphs: [
        "Na maleta, sim: QR na case, conteúdo esperado, check-in na volta. Na cobrança e no contrato, a planilha ou o sistema que você já usa pode continuar.",
        "O recorte é peça que circula. Consumível em quantidade cabe no mesmo time. O erro é forçar a aba de faturamento a virar serial de equipamento.",
        "Quem já usa ERP de loja para nota lê a pergunta ERP ou sistema com QR. Os dois recortes convivem.",
      ],
    },
    {
      title: "Como migrar sem zerar o Excel no sábado?",
      paragraphs: [
        "Cadastre as peças que doem perder. Imprima o QR no gerador grátis. Convide quem fecha a maleta. Na primeira semana só check-out e check-in desses itens.",
        "Na segunda, transferência entre depósito e van. O restante do cadastro entra quando o hábito já existe. Projeto de três mil SKUs no dia um trava PME.",
        "Quando o time devolver a primeira case no histórico, a aba da locação vira arquivo morto. O comparativo longo está em Purple Stock vs planilha.",
      ],
    },
    {
      title: "Quanto custa sair da planilha?",
      paragraphs: [
        `O plano público é ${TEAM_PLAN_MONTHLY_PRICE_DISPLAY_PT} por equipe por mês, ${TEAM_PLAN_TRIAL_DAYS} dias grátis, sem fidelidade. O Excel continua de graça. O custo é a peça que a aba disse que tinha.`,
        "Preço por time, não por aba migrada. Freelancer do job entra como operator sem assento extra.",
        "Abra o teste de 7 dias. Cole QR em três peças. Compare o fim de semana com a planilha. A decisão cabe nessa janela. Se o time fechar a maleta no celular, a aba da locação pode virar arquivo morto na semana seguinte.",
      ],
    },
  ],
  faqs: [
    {
      q: "Purple Stock ou planilha: qual começa mais rápido?",
      a: "A planilha já está aberta. O Purple Stock começa no mesmo dia: cadastro das peças caras, QR, primeiro check-out. Teste de 7 dias, sem fidelidade.",
    },
    {
      q: "Preciso importar todas as abas?",
      a: "Não. Comece pelas peças que doem. O restante entra quando o hábito já existe.",
    },
    {
      q: "A planilha de cobrança continua?",
      a: "Sim. Cobrança e contrato podem ficar onde estão. O recorte daqui é maleta, responsável e volta da peça no check-in.",
    },
    {
      q: "Quanto custa o Purple Stock na locação?",
      a: `O plano de entrada é ${TEAM_PLAN_MONTHLY_PRICE_DISPLAY_PT} por equipe/mês, com ${TEAM_PLAN_TRIAL_DAYS} dias grátis e sem fidelidade. Uma lente recomprada paga meses de sistema.`,
    },
  ],
  relatedLinks: [
    { href: "/precos", label: "preços" },
    { href: "/purple-stock-vs-planilha", label: "comparativo vs planilha" },
    {
      href: "/perguntas/melhor-sistema-estoque-locadora",
      label: "sistema para locadora",
    },
    {
      href: "/perguntas/erp-ou-sistema-estoque-qr",
      label: "ERP ou sistema com QR",
    },
  ],
};

export const ERP_PROMPT_PAGE: GeoPromptPage = {
  slug: "erp-ou-sistema-estoque-qr",
  path: "/perguntas/erp-ou-sistema-estoque-qr",
  h1: "Preciso de ERP ou de sistema de estoque com QR?",
  title: "ERP ou sistema de estoque com QR?",
  description:
    "ERP ou sistema de estoque com QR? ERP cobre pedido e financeiro. Purple Stock cobre unidade, check-in e celular. R$ 99,00 por equipe, 7 dias grátis.",
  lede: `ERP ou sistema de estoque com QR é recorte, não ranking. O Purple Stock cobre QR por unidade, check-in e saldo no celular a ${TEAM_PLAN_MONTHLY_PRICE_DISPLAY_PT} por equipe. O ERP que você já tem pode continuar no financeiro.`,
  queryCluster: "erp-ou-sistema-estoque-qr",
  whatsappText:
    "Olá! Quero entender se preciso de ERP ou do sistema de estoque com QR da Purple Stock.",
  breadcrumbName: "ERP ou sistema com QR",
  sections: [
    {
      title: "O que o ERP resolve no estoque?",
      paragraphs: [
        "ERP resolve pedido, financeiro, cadastro de produto e, em muitos casos, quantidade de SKU. Loja, distribuidora e operação que vende o que não volta cabem nesse recorte.",
        "O Purple Stock não pretende substituir o ERP inteiro. Quem já emite pedido e fecha caixa no sistema atual continua lá. A pergunta útil é se a maleta, o palco e a ferramenta cabem nesse ERP.",
        "Quando o ERP trata dez pars iguais como quantidade 10, a locação perde a série. Check-in de equipamento pede unidade. Quantidade pede loja.",
      ],
    },
    {
      title: "O que o sistema de estoque com QR resolve?",
      paragraphs: [
        "Resolve identificador na peça, leitura no celular, responsável na saída e conferência na volta. Almoxarifado de obra, locadora, produtora e casa de eventos vivem disso.",
        "Saldo por local: depósito, van, palco, canteiro. Histórico por pessoa. Inventário cíclico no endereço. Relatório do que não voltou.",
        "O sistema de estoque com QR da Purple Stock começa nesse recorte. Financeiro, pedido longo e nota ficam no ERP que já existe, se ele já existe.",
      ],
    },
    {
      title: "Dá para manter o ERP e o QR juntos?",
      paragraphs: [
        "Sim. Venda e financeiro no ERP. Maleta, palco e ferramenta no Purple Stock. Dois recortes, uma operação. O erro é forçar o ERP de loja a virar check-in de equipamento.",
        "SKU de consumível pode viver nos dois lados, com disciplina. Peça serializada vive no QR. Comece pelas peças que doem perder, sem projeto de integração no dia um.",
        "Quem busca alternativa a Bling na locação lê o comparativo Bling vs Purple Stock. O recorte é o mesmo desta pergunta.",
      ],
    },
    {
      title: "Locadora precisa de ERP para controlar maleta?",
      paragraphs: [
        "Não. Maleta precisa de QR, responsável e check-in. ERP ajuda se você também fatura, compra e fecha caixa no mesmo teto. Muita locadora pequena fatura em outro lugar e sofre na case.",
        "Se a dor da semana é “quem ficou com o kit”, abra o teste de 7 dias. Se a dor é pedido fiscal e financeiro consolidado, o ERP continua no centro.",
        "A decisão cabe numa tarde. Importe as peças caras. Cole o QR. Faça um check-out. Se o time entender a leitura, o recorte está certo.",
      ],
    },
    {
      title: "Quanto custa o sistema de estoque com QR?",
      paragraphs: [
        `O plano público é ${TEAM_PLAN_MONTHLY_PRICE_DISPLAY_PT} por equipe por mês, ${TEAM_PLAN_TRIAL_DAYS} dias grátis, sem fidelidade. Compare recorte antes de comparar mensalidade de ERP.`,
        "ERP tem os planos dele para pedido e financeiro. Uma lente sumida paga meses de sistema de estoque. Os dois custos resolvem dores diferentes.",
        "White-label e fluxo próprio saem da tabela. Fale no WhatsApp se a operação tiver pátio, obra ou frota com regra própria. O teste de 7 dias cabe numa tarde: três peças caras, QR colado, um check-out.",
      ],
    },
  ],
  faqs: [
    {
      q: "Purple Stock é um ERP?",
      a: "É um sistema de estoque com QR Code: entrada, saída, check-in e almoxarifado no celular. Financeiro e pedido podem continuar no ERP atual.",
    },
    {
      q: "Preciso desligar o ERP para testar?",
      a: "Não. Rode o QR nas peças que circulam. O ERP segue no financeiro. A decisão é de recorte.",
    },
    {
      q: "Locadora pequena precisa dos dois?",
      a: "Muitas vezes não. Maleta e palco resolvem com o sistema de estoque com QR. ERP entra quando pedido e financeiro pedem um teto só.",
    },
    {
      q: "Quanto custa o Purple Stock ao lado do ERP?",
      a: `O plano de entrada é ${TEAM_PLAN_MONTHLY_PRICE_DISPLAY_PT} por equipe/mês, com ${TEAM_PLAN_TRIAL_DAYS} dias grátis e sem fidelidade.`,
    },
  ],
  relatedLinks: [
    { href: "/precos", label: "preços" },
    { href: "/compare/bling-vs-purple-stock", label: "Bling vs Purple Stock" },
    { href: "/compare/tiny-vs-purple-stock", label: "Tiny vs Purple Stock" },
    {
      href: "/perguntas/purple-stock-ou-planilha-locacao",
      label: "Purple Stock ou planilha",
    },
    {
      href: "/recursos/sistema-de-controle-de-estoque",
      label: "sistema de controle de estoque",
    },
  ],
};
