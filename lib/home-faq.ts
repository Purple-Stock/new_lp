import { GEO_PROMPT_PAGES } from "@/lib/geo-prompt-pages";
import {
  formatTeamPlanPriceFaqPt,
  TEAM_PLAN_MONTHLY_PRICE_DISPLAY_PT,
  TEAM_PLAN_TRIAL_DAYS,
} from "@/lib/pricing";

export type HomeFaqItem = { q: string; a: string };

const GEO_HOME_FAQ_ANSWERS: Record<string, string> = {
  "melhor-sistema-estoque-locadora":
    "O recorte certo trata cada peça como unidade que volta: QR na maleta, responsável na saída e check-in na volta. Purple Stock cobre isso no celular.",
  "check-in-checkout-equipamentos-evento":
    "Check-out associa pessoa e job; check-in confere a maleta no palco, na van e no depósito. O QR no celular fecha o ciclo no mesmo dia.",
  "almoxarifado-obra-qr-code":
    "Cole o QR na ferramenta e no volume. A retirada no canteiro leva nome. Material consome; ferramenta volta. O saldo deixa de ser palpite no grupo.",
  "purple-stock-ou-planilha-locacao":
    "Planilha segura um usuário. No segundo local ou no item que circula, o Excel vira versão divergente. QR por unidade e check-in no celular passam a valer.",
  "erp-ou-sistema-estoque-qr":
    "ERP cobre pedido e financeiro. Sistema de estoque com QR cobre a peça que sai e volta. Os dois convivem; o erro é forçar quantidade de SKU a virar serial.",
  "app-estoque-produtora-audiovisual":
    "Câmera, lente e rádio saem com responsável e voltam com conferência. O app lê o QR no set e fecha o check-in na casa.",
  "melhor-sistema-estoque-qr-code":
    "O melhor sistema com QR lê a etiqueta no celular, guarda responsável e local, e não trata a peça que volta como quantidade. Purple Stock cobre isso, sem teto de 1.000 itens.",
  "controlar-estoque-qr-code-celular":
    "Cole o QR, abra a câmera e lance entrada, saída e check-in no chão. O saldo atualiza no aparelho. Não espera o PC do escritório.",
  "sair-da-planilha-estoque":
    "Comece pelas peças que doem. QR e check-in no celular, planilha de backup na primeira semana. O plano é por equipe, sem teto de 1.000 itens.",
  "sistema-estoque-menos-de-100-reais-por-mes":
    "Existem planos gratuitos e pagos abaixo de R$ 100 por mês, cada um com um recorte. O Purple Stock custa R$ 99,00 por equipe e cobre QR por unidade e check-in, sem emitir nota fiscal.",
  "melhor-aplicativo-controle-estoque-qr-code":
    "O aplicativo com QR que serve à peça que volta lê a etiqueta no celular, guarda responsável e fecha o check-in. Purple Stock cobre isso a R$ 99,00 por equipe, sem teto de 1.000 itens.",
};

const GEO_HOME_FAQS: HomeFaqItem[] = GEO_PROMPT_PAGES.map((page) => {
  const answer = GEO_HOME_FAQ_ANSWERS[page.slug];
  if (!answer) {
    throw new Error(`missing home FAQ answer for slug ${page.slug}`);
  }
  return { q: page.h1, a: answer };
});

export const HOME_FAQ_PT: HomeFaqItem[] = [
  {
    q: "O que é Purple Stock?",
    a: `Purple Stock é um sistema de estoque com QR Code para PME: entrada, saída, check-in e almoxarifado no celular. ${TEAM_PLAN_MONTHLY_PRICE_DISPLAY_PT} por equipe, ${TEAM_PLAN_TRIAL_DAYS} dias grátis, sem fidelidade.`,
  },
  {
    q: "Dá para começar sem migração complexa?",
    a: "Sim. Você pode iniciar com o cadastro essencial e evoluir por etapas, sem parar a operação.",
  },
  {
    q: "Meus dados ficam seguros e separados por equipe?",
    a: "Sim. O sistema opera por times com contexto ativo e permissões por usuário, mantendo cada operação isolada.",
  },
  {
    q: "Funciona no celular no dia a dia da operação?",
    a: "Sim. Os fluxos de entrada, saída, transferência e contagem são diretos e podem ser feitos no celular.",
  },
  {
    q: "Posso testar sem ficar preso?",
    a: "Sim. O teste de 7 dias começa sem cartão. Você pode cancelar quando quiser dentro do período de avaliação.",
  },
  {
    q: "Quanto custa para começar?",
    a: formatTeamPlanPriceFaqPt(),
  },
  {
    q: "Purple Stock tem limite de 1.000 itens?",
    a: "Não. O plano público cobra por equipe, sem teto de 1.000 itens no cadastro. Nota fiscal, se você já emite, fica no sistema que já emite.",
  },
  ...GEO_HOME_FAQS,
];
