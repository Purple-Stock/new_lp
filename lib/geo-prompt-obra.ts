/**
 * Buyer-question page: almoxarifado de obra com QR Code.
 * Recorte: canteiro, ferramenta que volta, material que consome.
 */

import type { GeoPromptPage } from "@/lib/geo-prompt-types";
import {
  TEAM_PLAN_MONTHLY_PRICE_DISPLAY_PT,
  TEAM_PLAN_TRIAL_DAYS,
} from "@/lib/pricing";

export const OBRA_PROMPT_PAGE: GeoPromptPage = {
  slug: "almoxarifado-obra-qr-code",
  path: "/perguntas/almoxarifado-obra-qr-code",
  h1: "Como controlar almoxarifado de obra com QR Code?",
  title: "Almoxarifado de obra com QR Code?",
  description:
    "Como controlar almoxarifado de obra com QR Code? Purple Stock lê a etiqueta no canteiro, com responsável e saldo no celular. R$ 99,00 por equipe, 7 dias grátis.",
  lede: `Almoxarifado de obra com QR Code é saldo no canteiro com responsável na retirada. O Purple Stock cola o código na ferramenta e no volume, lê no celular e guarda o histórico, a ${TEAM_PLAN_MONTHLY_PRICE_DISPLAY_PT} por equipe.`,
  queryCluster: "almoxarifado-obra-qr-code",
  whatsappText:
    "Olá! Quero controlar almoxarifado de obra com QR Code no Purple Stock.",
  breadcrumbName: "Almoxarifado de obra",
  sections: [
    {
      title: "O que é almoxarifado de obra com QR Code?",
      paragraphs: [
        "Almoxarifado de obra com QR Code é o estoque do canteiro com identificador na peça ou no volume. O Purple Stock registra entrada da entrega, saída com o encarregado e, na ferramenta, o check-in da volta.",
        "Material consome na frente: cimento, tubo, fio. Ferramenta circula: furadeira, serra, nível. Os dois convivem no mesmo time, com fluxos diferentes. QR no saco de cimento é excesso. QR na furadeira é o que para a recompra.",
        "O container, o pavimento e a kombi são locais. Transferência entre obras é lançamento. “Leva na kombi” sem registro é o saldo que mente na sexta.",
      ],
    },
    {
      title: "Como o QR sai do canteiro e volta?",
      paragraphs: [
        "Cole o QR no corpo da ferramenta ou na caixa que sai fechada. O operator no container lê, escolhe o destino (pavimento, frente, outra casa) e confirma o responsável. Check-in no mesmo dia mostra o que ficou no andar.",
        "Inventário cíclico do que é caro, toda semana. Inventário só no fim da obra chega tarde: a ferramenta já foi. Uma contagem curta no gancho das peças caras paga o hábito.",
        "A câmera do celular lê o código. Não precisa de coletor. Poeira, luva e pressa pedem leitura, não digitação de SKU.",
      ],
    },
    {
      title: "Quem lança a retirada da ferramenta?",
      paragraphs: [
        "O encarregado logado. Sem nome, a serra “está com o time”. Na hora da briga, o time não acha. Check-out associa usuário, item e frente de serviço.",
        "Papéis: admin configura locais e usuários, operator movimenta, viewer consulta. Mestre de obras vê o saldo sem cadastrar item. Almoxarife lança a entrega.",
        "Status claro evita retrabalho: disponível, em uso, manutenção. Ferramenta quebrada no mesmo gancho da boa é o encarregado pegando o que não corta.",
      ],
    },
    {
      title: "A planilha no container ainda funciona?",
      paragraphs: [
        "Funciona enquanto há um encarregado e uma frente. O segundo canteiro e o segundo turno quebram a aba. Foto no grupo vira versão divergente.",
        "Você não desliga a planilha no sábado. Cadastre as três peças que mais somem, cole o QR, rode os dois em paralelo uns dias. Quando o time confiar na leitura, a aba vira arquivo morto.",
        "Comece pela curva A. Treine só entrada e saída desses itens. O restante do cadastro entra quando o hábito já existe. Projeto gigante no dia um trava PME.",
      ],
    },
    {
      title: "Quanto custa o almoxarifado com QR?",
      paragraphs: [
        `O plano público é ${TEAM_PLAN_MONTHLY_PRICE_DISPLAY_PT} por equipe por mês, ${TEAM_PLAN_TRIAL_DAYS} dias grátis, sem fidelidade. Uma furadeira recomprada por mês paga o sistema.`,
        "O preço é por time, não por canteiro etiquetado. Várias obras no mesmo time, cada uma com locais.",
        "Vertical de ferramenta continua em controle de ferramentas. Esta página é o canteiro: material que consome e peça que volta, com QR no que dói perder. Abra o teste de 7 dias e cole o código nas três furadeiras da curva A.",
      ],
    },
  ],
  faqs: [
    {
      q: "Almoxarifado de obra com QR Code precisa de coletor?",
      a: "Não. A câmera do celular lê o QR. Coletor só entra se a operação já tiver um.",
    },
    {
      q: "Cimento também ganha QR?",
      a: "Em geral não. Material consome em quantidade e local. QR entra na ferramenta e no volume que dói perder.",
    },
    {
      q: "Dá para ter várias obras no mesmo time?",
      a: "Sim. Cada obra é um conjunto de locais. Transferência entre casas é lançamento com responsável.",
    },
    {
      q: "Quanto custa controlar o canteiro?",
      a: `O plano de entrada é ${TEAM_PLAN_MONTHLY_PRICE_DISPLAY_PT} por equipe/mês, com ${TEAM_PLAN_TRIAL_DAYS} dias grátis e sem fidelidade.`,
    },
  ],
  relatedLinks: [
    { href: "/precos", label: "preços" },
    {
      href: "/recursos/controle-de-ferramentas",
      label: "controle de ferramentas",
    },
    { href: "/industrias/construction", label: "construção" },
    { href: "/glossario/almoxarifado-de-obra", label: "glossário do canteiro" },
  ],
};
