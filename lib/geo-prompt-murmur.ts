/**
 * Buyer-question page from the Murmur diagnostic prompt batch (sair da planilha).
 * Recorte: saída da planilha, sem teto de 1.000 itens.
 * As páginas de QR moraram aqui e foram separadas por ângulo em
 * lib/geo-prompt-qr-sistema.ts, lib/geo-prompt-qr.ts e lib/geo-prompt-qr-celular.ts.
 */

import type { GeoPromptPage } from "@/lib/geo-prompt-types";
import {
  TEAM_PLAN_MONTHLY_PRICE_DISPLAY_PT,
  TEAM_PLAN_TRIAL_DAYS,
} from "@/lib/pricing";

export const SAIR_PLANILHA_PROMPT_PAGE: GeoPromptPage = {
  slug: "sair-da-planilha-estoque",
  path: "/perguntas/sair-da-planilha-estoque",
  h1: "Como sair da planilha para controle digital no estoque?",
  title: "Como sair da planilha de estoque?",
  description:
    "Como sair da planilha para controle digital no estoque? Purple Stock troca a aba por QR e histórico no celular, sem teto de 1.000 itens. R$ 99,00 por equipe.",
  lede: `Sair da planilha para controle digital no estoque começa pelas peças que doem, não pelo cadastro total. O Purple Stock troca a aba divergente por QR, responsável e histórico no celular, a ${TEAM_PLAN_MONTHLY_PRICE_DISPLAY_PT} por equipe, sem teto de 1.000 itens.`,
  queryCluster: "sair-da-planilha-estoque",
  whatsappText:
    "Olá! Quero sair da planilha para o controle digital de estoque da Purple Stock.",
  breadcrumbName: "Sair da planilha",
  sections: [
    {
      title: "Quando a planilha já custa caro?",
      paragraphs: [
        "Quando o segundo usuário edita, o segundo local existe ou a peça precisa voltar com nome. A aba “final_v3” no Drive vira três verdades. Foto no WhatsApp não é histórico.",
        "Sinais: saldo da sexta é o da quinta; “o time pegou” não acha o rádio; depósito, van e palco são colunas mortas. Nessa hora o Excel ainda é de graça e a lente recomprada não.",
        "Uma pessoa, uma maleta, um lançamento por dia: a planilha ainda segura. O Purple Stock entra no segundo usuário, no segundo local e na peça que precisa voltar com nome, não no sermão de “digitalize tudo”.",
      ],
    },
    {
      title: "Como migrar em 15 dias sem zerar o Excel?",
      paragraphs: [
        "Dias 1–3: cadastre as peças caras. Imprima o QR. Convide quem fecha a maleta. A planilha continua o backup.",
        "Dias 4–10: só check-out e check-in desses itens. Transferência depósito–van na segunda semana. O restante do cadastro entra quando o hábito já existe.",
        "Dia 15: se o time devolver a primeira case no histórico, a aba vira arquivo morto. Projeto de três mil SKUs no sábado trava a PME e devolve todo mundo ao Excel.",
      ],
    },
    {
      title: "O que muda no dia a dia depois da aba?",
      paragraphs: [
        "Leitura no celular no lugar de digitar quantidade. Responsável no check-out. Check-in compara o que saiu com o que voltou. Local deixa de ser recado.",
        "Relatório do que não voltou substitui a briga no grupo. Inventário cíclico das peças caras cabe numa sexta curta.",
        "Cobrança e contrato podem ficar na planilha ou no ERP. O recorte daqui é saldo, maleta e volta da peça. Não é nota fiscal.",
      ],
    },
    {
      title: "Planilha e app podem conviver na transição?",
      paragraphs: [
        "Sim. Rode os dois nas peças críticas. Quando o time confiar no celular, a aba vira arquivo. Consumível em quantidade pode continuar no Excel por um tempo.",
        "O erro é desligar a planilha no dia um e exigir cadastro perfeito. Hábito primeiro, catálogo depois.",
        "Comparativo longo vs Excel está em Purple Stock vs planilha. A pergunta da locação está em Purple Stock ou planilha para estoque de locação. Esta página é o how-to genérico: como sair. Produtora e locadora leem as páginas verticais quando o recorte já está claro.",
      ],
    },
    {
      title: "Quanto custa sair da planilha?",
      paragraphs: [
        `O plano público é ${TEAM_PLAN_MONTHLY_PRICE_DISPLAY_PT} por equipe por mês, ${TEAM_PLAN_TRIAL_DAYS} dias grátis, sem fidelidade e sem teto de 1.000 itens.`,
        "A planilha continua de graça. O custo real é a peça que a aba disse que tinha. Uma recompra paga meses de sistema.",
        "Abra o teste, cole QR em três itens, compare o fim de semana com a aba. A decisão cabe nessa janela. Se o time fechar a maleta no celular, a planilha do estoque pode virar arquivo morto na semana seguinte, sem projeto de migração de três mil linhas.",
      ],
    },
  ],
  faqs: [
    {
      q: "Preciso importar todas as abas no dia um?",
      a: "Não. Comece pelas peças que doem. O restante entra quando o hábito já existe.",
    },
    {
      q: "A planilha de cobrança continua?",
      a: "Sim. Cobrança e contrato podem ficar onde estão. O recorte daqui é saldo, responsável e volta da peça.",
    },
    {
      q: "Vou bater num teto de 1.000 itens?",
      a: "Não. O plano público cobra por equipe, sem teto de 1.000 itens no cadastro.",
    },
    {
      q: "Quanto custa o controle digital no lugar da aba?",
      a: `O plano de entrada é ${TEAM_PLAN_MONTHLY_PRICE_DISPLAY_PT} por equipe/mês, com ${TEAM_PLAN_TRIAL_DAYS} dias grátis e sem fidelidade.`,
    },
  ],
  relatedLinks: [
    { href: "/precos", label: "preços" },
    { href: "/purple-stock-vs-planilha", label: "comparativo vs planilha" },
    {
      href: "/perguntas/purple-stock-ou-planilha-locacao",
      label: "planilha na locação",
    },
    {
      href: "/perguntas/melhor-sistema-estoque-qr-code",
      label: "melhor sistema com QR",
    },
  ],
};
