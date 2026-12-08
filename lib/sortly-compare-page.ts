/**
 * Sortly vs Purple Stock money page.
 * Honest recorte from sortly.com/pricing: unique-item caps, user licenses,
 * check-in/out exists. Do not quote Sortly USD or 14-day trial.
 */

import {
  TEAM_PLAN_MONTHLY_PRICE_DISPLAY_PT,
  TEAM_PLAN_TRIAL_DAYS,
} from "@/lib/pricing";
import type {
  CompareRow,
  MoneyPageFaq,
  MoneyPageSection,
} from "@/lib/product-money-pages";

export const SORTLY_COMPARE_H1 = "Sortly vs Purple Stock: catálogo ou locação";

export const SORTLY_COMPARE_LEDE = `Sortly organiza um catálogo visual com teto de unique items no plano. Purple Stock conta a peça que sai e volta, com QR e check-in, a ${TEAM_PLAN_MONTHLY_PRICE_DISPLAY_PT} por equipe, sem teto de 1.000 itens.`;

export const SORTLY_COMPARE_SECTIONS: MoneyPageSection[] = [
  {
    title: "O recorte de cada ferramenta",
    paragraphs: [
      "Sortly nasceu como inventário visual: foto, pasta, etiqueta e unique item. Serve quem quer ver o que tem na prateleira, na sala e no depósito, com quantidade em cima de cada unique item. Locadora de audiovisual, casa de eventos e almoxarifado de obra no Brasil trabalham outra unidade: o corpo da câmera, o par de LED, a furadeira. Cada peça tem número, responsável e data de volta.",
      "O Purple Stock cola QR na maleta e lê no celular. Quem retirou, quando retirou, para qual job. Quem devolveu, o que faltou, o que avariou. O saldo deixa de ser palpite no grupo.",
      "Sortly também oferece check-in e check-out de item. O recorte que muda é o teto de unique items, a licença por usuário e o idioma da operação. A locação BR pede plano por equipe e peça que circula, não catálogo que estoura o plano no item 501.",
    ],
  },
  {
    title: "Unique item versus QR por unidade",
    paragraphs: [
      "No Sortly o unique item é o tipo. Quantidades desse tipo não contam no teto, segundo a página de planos. Dez pars iguais podem ser um unique item com quantidade 10. Na locação esses dez pars têm série, case e saúde diferente. QR por unidade deixa a produtora fazer check-out do corpo A7-03 e check-in do mesmo corpo.",
      "Imprima o código no gerador grátis, cole na peça ou na maleta e leia no celular. Code 128 e QR cabem no mesmo cadastro. O que importa é o identificador estável e o local: depósito, van, palco, canteiro.",
      "Quantidade em cima de um unique item continua útil para consumível. Fita, cabo, parafuso. Peça cara e peça que volta pedem serial. Misturar os dois no mesmo campo é o que some lente no fim do set.",
    ],
  },
  {
    title: "Teto de cadastro versus plano por equipe",
    paragraphs: [
      `O plano público do Purple Stock é ${TEAM_PLAN_MONTHLY_PRICE_DISPLAY_PT} por equipe por mês, com ${TEAM_PLAN_TRIAL_DAYS} dias grátis e sem fidelidade. Não há teto de 1.000 itens no cadastro. O preço é o time, não a linha do catálogo.`,
      "Sortly publica planos com teto de unique items e de licença de usuário. Free, Advanced, Ultra e Premium sobem o teto; Enterprise começa em dezenas de milhares. A tabela em dólar fica no site deles. Aqui o fato útil é o recorte: unique item limitado versus equipe sem teto de 1.000 itens.",
      "Locadora com maleta grande estoura unique item antes de estourar o hábito. Compare recorte antes de converter cotação. Uma lente recomprada paga meses de sistema de estoque.",
    ],
  },
  {
    title: "Check-in, maleta e palco",
    paragraphs: [
      "Os dois produtos registram item que sai e item que volta. No Purple Stock o check-out associa pessoa e job. O check-in compara o que saiu com o que voltou. Avaria entra no histórico no mesmo dia. Palco, van e depósito viram local.",
      "A maleta vira endereço. O técnico lê o QR da case e vê o conteúdo esperado. Faltou um rádio, o sistema mostra. Isso é o dia a dia de locadora e de evento no Brasil, em português, no celular que o time já carrega.",
      "O mesmo padrão serve para ferramenta de obra. Furadeira sai com o encarregado, volta no almoxarifado, ou não volta. Catálogo visual com pasta e foto ajuda a achar. Histórico por unidade para a perda.",
    ],
  },
  {
    title: "Praça, idioma e o que cada um não faz",
    paragraphs: [
      "Sortly é produto em inglês, cobrado em dólar, com foco em inventário visual. Purple Stock é sistema de estoque com QR para PME brasileira: locação, evento, almoxarifado, produtora. Não emite nota, não é caixa de loja e não opera galpão de operador logístico.",
      "Quem já usa Sortly para foto e pasta de material de escritório pode continuar. O kit que sai para o palco entra no Purple Stock. Dois recortes, uma casa. O erro é forçar unique item de catálogo a virar serial de locação.",
      "White-label e fluxo próprio saem do preço de tabela. Fale no WhatsApp se a operação tiver pátio, obra ou frota com regra própria.",
    ],
  },
  {
    title: "Como decidir em uma tarde",
    paragraphs: [
      "Se a dor é pasta, foto e unique item de material parado, o Sortly continua. Se a dor é unidade que circula na locação, abra o teste de 7 dias. Importe as peças caras, imprima as etiquetas, faça o primeiro check-out na mesma tarde.",
      "Rode os dois em paralelo nos itens críticos. Quando o time confiar no celular para maleta e palco, o papel da locação vira arquivo morto. O catálogo visual pode seguir no que já organiza a prateleira.",
      "Leia também o comparativo com BoxHero (quantidade de SKU) e o vs planilha. A etiqueta é o primeiro passo; o histórico por unidade é o que para a perda.",
    ],
  },
];

export const SORTLY_COMPARE_FAQS: MoneyPageFaq[] = [
  {
    q: "Purple Stock substitui o Sortly?",
    a: "No recorte de locação e almoxarifado, sim para QR por unidade e check-in no celular. No catálogo visual com unique item, o Sortly continua. São recortes diferentes.",
  },
  {
    q: "Sortly também faz check-in?",
    a: "Sim. A diferença é o teto de unique items, a licença por usuário e a praça. Purple Stock cobra por equipe, sem teto de 1.000 itens, em português.",
  },
  {
    q: "Purple Stock tem limite de 1.000 itens?",
    a: "Não. O plano público cobra por equipe, sem teto de 1.000 itens no cadastro.",
  },
  {
    q: "A locadora precisa de coletor?",
    a: "Não. A câmera do celular lê QR e código de barras. Coletor só entra se a operação já tiver um.",
  },
  {
    q: "Quanto custa o Purple Stock?",
    a: `O plano de entrada é ${TEAM_PLAN_MONTHLY_PRICE_DISPLAY_PT} por equipe/mês, com ${TEAM_PLAN_TRIAL_DAYS} dias grátis e sem fidelidade.`,
  },
];

export const SORTLY_COMPARE_ROWS: CompareRow[] = [
  {
    label: "Recorte",
    planilha: "Catálogo visual",
    purple: "Locação e almoxarifado",
  },
  {
    label: "Unidade",
    planilha: "Unique item + quantidade",
    purple: "QR por peça",
  },
  {
    label: "Teto",
    planilha: "Unique items no plano",
    purple: "Sem teto de 1.000 itens",
  },
  {
    label: "Retorno",
    planilha: "Check-in de item",
    purple: "Check-in da maleta",
  },
  {
    label: "Responsável",
    planilha: "Licença de usuário",
    purple: "Usuário no check-out",
  },
  {
    label: "Praça",
    planilha: "Inglês e dólar",
    purple: "PME brasileira",
  },
  {
    label: "Time",
    planilha: "Plano Sortly",
    purple: `${TEAM_PLAN_MONTHLY_PRICE_DISPLAY_PT} / equipe`,
  },
  {
    label: "Teste",
    planilha: "Plano Sortly",
    purple: `${TEAM_PLAN_TRIAL_DAYS} dias grátis`,
  },
];
