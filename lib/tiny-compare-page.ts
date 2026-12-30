/**
 * Tiny (Olist ERP) vs Purple Stock compare copy.
 * Recorte honesto: ERP completo de loja versus QR por unidade na locação.
 * Preços do Tiny conferidos na página oficial da Olist em dez/2026.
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

export const TINY_COMPARE_H1 =
  "Tiny vs Purple Stock: ERP de loja ou QR por unidade?";

export const TINY_COMPARE_LEDE = `Resposta direta: o Tiny, hoje Sistema ERP da Olist, é um ERP completo para quem vende — pedidos, nota fiscal, financeiro e marketplaces. O Purple Stock é controle de estoque com QR Code por unidade, check-in e responsável, para quem loca ou movimenta equipamento. Se a dor é vender e emitir nota, o Tiny resolve; se a dor é saber onde está cada peça e quem levou, o Purple Stock resolve a ${TEAM_PLAN_MONTHLY_PRICE_DISPLAY_PT} por equipe, com ${TEAM_PLAN_TRIAL_DAYS} dias de teste.`;

export const TINY_COMPARE_SECTIONS: MoneyPageSection[] = [
  {
    title: "O recorte de cada ferramenta",
    paragraphs: [
      "O Tiny nasceu como ERP para e-commerce e hoje é o Sistema ERP da Olist: pedidos de marketplace, emissão de NF-e, NFC-e e NFS-e, financeiro, PDV e gestão de estoque em quantidade. É a ferramenta de quem vende item que sai e não volta.",
      "Locadora de audiovisual, casa de eventos, almoxarifado de obra e equipe de campo trabalham outra unidade: o corpo da câmera, o par de LED, a furadeira. Cada peça tem QR próprio, responsável e data de volta. Esse ciclo é o recorte do Purple Stock, com permissões por papel (admin, operator, viewer) e histórico auditável de cada movimentação.",
      "Quando a operação vende e loca ao mesmo tempo, os dois convivem: venda e nota no Tiny, maleta e palco no Purple Stock. O erro é forçar o ERP de loja a virar check-in de equipamento — ou esperar nota fiscal de um sistema de estoque.",
    ],
  },
  {
    title: "Quando o Tiny faz mais sentido",
    paragraphs: [
      "Sua operação vive de marketplace e loja virtual: pedidos entrando de vários canais, anúncio sincronizado, nota emitida a cada venda e financeiro conciliado. Esse é o centro do Tiny, com integração nativa a dezenas de marketplaces.",
      "Você precisa de DRE, conciliação bancária, multiempresa ou SPED fiscal no mesmo sistema. Os planos mais altos do Tiny cobrem regime normal e essas rotinas; o Purple Stock não tenta ser ERP e não emite nota.",
      "Seu estoque é quantidade de SKU que gira: entrou da nota, saiu na venda, saldo confere. Para esse fluxo, o controle de estoque do ERP já está no lugar certo, junto do pedido.",
    ],
  },
  {
    title: "Quando o Purple Stock faz mais sentido",
    paragraphs: [
      "Sua dor é a peça que circula: equipamento locado, ferramenta emprestada, kit que sai para o job e precisa voltar completo. QR por unidade, check-out com responsável e check-in com conferência mostram a falta no mesmo dia, com nome.",
      "Você precisa de permissão por papel e trilha de auditoria: quem movimentou, quando, de qual local para qual local. Admin configura, operator movimenta no celular, viewer só consulta o saldo.",
      "A equipe é o limite, não o assento: o plano é por equipe, então freelancer do set e encarregado do canteiro entram sem virar custo por usuário. Etiqueta sai no gerador grátis, em folha A4 ou térmica, e a câmera do celular lê o QR — sem coletor.",
    ],
  },
  {
    title: "Preço e o que cada um cobra",
    paragraphs: [
      `Na página oficial da Olist (conferido em dezembro de 2026), o Tiny parte de R$ 66/mês no plano Avance, com planos de R$ 177, R$ 389 e R$ 949/mês conforme anúncios, regime tributário e recursos; no anual os valores por mês caem. Confira a tabela atual antes de contratar, porque plano e preço mudam.`,
      `O Purple Stock custa ${TEAM_PLAN_MONTHLY_PRICE_DISPLAY_PT} por equipe/mês, com ${TEAM_PLAN_TRIAL_DAYS} dias grátis e sem fidelidade. Não é mais barato nem mais caro que o Tiny em abstrato: é outro recorte. Uma lente sumida ou um equipamento comprado duas vezes paga meses dos dois.`,
      "Compare pelo gargalo: se falta nota e pedido, o dinheiro rende no ERP; se falta saber onde a peça está, rende no QR por unidade. Pagar os dois só faz sentido quando os dois gargalos existem.",
    ],
  },
  {
    title: "Como decidir em uma tarde",
    paragraphs: [
      "Liste as últimas cinco perdas ou retrabalhos do estoque. Se foram nota, pedido ou financeiro, o Tiny é o caminho. Se foram peça que não voltou, maleta incompleta ou saldo que ninguém confia, abra o teste de 7 dias do Purple Stock.",
      "No teste, cadastre só os itens que doem perder, imprima as etiquetas e faça o primeiro check-out no mesmo dia. Em uma semana o hábito aparece — ou não aparece, e você cancela sem fidelidade.",
      "Quem ainda está na planilha lê o comparativo vs Excel. Quem já usa Tiny na loja e sofre na locação mantém o ERP e adiciona o QR por unidade onde a peça circula.",
    ],
  },
];

export const TINY_COMPARE_FAQS: MoneyPageFaq[] = [
  {
    q: "O Tiny virou Olist?",
    a: "Sim. O Tiny ERP passou a ser o Sistema ERP da Olist, mantendo o foco em e-commerce: pedidos, nota fiscal, financeiro e marketplaces. Quem procura alternativa ao Tiny para locação geralmente quer outro recorte, não outro ERP.",
  },
  {
    q: "Purple Stock substitui o Tiny?",
    a: "No recorte de locação e almoxarifado, sim para QR por unidade, check-in, responsável e saldo por local. Em venda, nota fiscal e financeiro, não: isso continua no Tiny ou em outro ERP.",
  },
  {
    q: "Dá para usar Tiny e Purple Stock ao mesmo tempo?",
    a: "Sim. Venda e nota no Tiny; equipamento que sai e volta no Purple Stock. É o arranjo comum de locadora que também tem balcão de venda.",
  },
  {
    q: "Quanto custa cada um?",
    a: `O Tiny parte de R$ 66/mês no plano Avance (página oficial da Olist, dez/2026; confira o valor atual). O Purple Stock é ${TEAM_PLAN_MONTHLY_PRICE_DISPLAY_PT} por equipe/mês, com ${TEAM_PLAN_TRIAL_DAYS} dias grátis e sem fidelidade.`,
  },
  {
    q: "Preciso de coletor para usar o Purple Stock?",
    a: "Não. A câmera do celular lê QR e código de barras no cadastro, no check-out e no check-in. As etiquetas saem no gerador grátis, em A4 ou térmica.",
  },
];

export const TINY_COMPARE_ROWS: CompareRow[] = [
  {
    label: "Recorte",
    planilha: "ERP de loja e e-commerce",
    purple: "Locação e almoxarifado",
  },
  {
    label: "Unidade",
    planilha: "Quantidade do SKU",
    purple: "QR por peça",
  },
  {
    label: "Nota fiscal",
    planilha: "NF-e, NFC-e e NFS-e",
    purple: "Não emite nota",
  },
  {
    label: "Marketplaces",
    planilha: "Integração nativa",
    purple: "Fora do recorte",
  },
  {
    label: "Retorno",
    planilha: "Venda sem volta",
    purple: "Check-in da maleta",
  },
  {
    label: "Responsável",
    planilha: "Pedido da loja",
    purple: "Usuário no check-out",
  },
  {
    label: "Permissões",
    planilha: "Usuários do ERP",
    purple: "Admin, operator, viewer",
  },
  {
    label: "Preço de entrada",
    planilha: "R$ 66/mês (Avance)",
    purple: `${TEAM_PLAN_MONTHLY_PRICE_DISPLAY_PT} / equipe`,
  },
  {
    label: "Teste",
    planilha: "Condições da Olist",
    purple: `${TEAM_PLAN_TRIAL_DAYS} dias grátis`,
  },
];
