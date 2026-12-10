/**
 * BoxHero vs Purple Stock money page.
 * Recorte: store SKU quantity vs rental unit with check-in.
 * Do not quote BoxHero USD or a 30-day trial.
 */

import {
  TEAM_PLAN_MONTHLY_PRICE_DISPLAY_EN,
  TEAM_PLAN_MONTHLY_PRICE_DISPLAY_PT,
  TEAM_PLAN_TRIAL_DAYS,
} from "@/lib/pricing";
import type {
  CompareRow,
  MoneyPageFaq,
  MoneyPageSection,
} from "@/lib/product-money-pages";
import {
  getComparePageChrome,
  getCompareRelatedLinks,
  type ComparePageCopy,
  type ComparePageLocale,
} from "@/lib/compare-page-i18n";

export const BOXHERO_COMPARE_H1 = "BoxHero vs Purple Stock: loja ou locação";

export const BOXHERO_COMPARE_LEDE = `BoxHero conta quantidade do SKU na loja e no depósito. Purple Stock conta a peça que sai e volta, com QR por unidade e check-in, a ${TEAM_PLAN_MONTHLY_PRICE_DISPLAY_PT} por equipe, com ${TEAM_PLAN_TRIAL_DAYS} dias de teste.`;

export const BOXHERO_COMPARE_SECTIONS: MoneyPageSection[] = [
  {
    title: "O recorte de cada ferramenta",
    paragraphs: [
      "BoxHero nasceu para loja e depósito: cadastro de produto, código de barras, quantidade do SKU e local como prateleira. Serve quem vende ou consome item que sai e não precisa voltar com nome. Locadora de audiovisual, casa de eventos e almoxarifado de obra trabalham outra unidade: o corpo da câmera, o par de LED, a furadeira. Cada peça tem número, responsável e data de volta.",
      "Esse fluxo cabe no Purple Stock com QR colado na maleta e leitura no celular. Quem retirou, quando retirou, para qual job. Quem devolveu, o que faltou, o que avariou. O saldo deixa de ser palpite no grupo.",
      "Quando a operação também tem prateleira de consumível, o BoxHero pode continuar na quantidade. O kit que sai para o palco entra no Purple Stock. Dois recortes, uma casa. O erro é tratar a lente que volta como caixa de parafuso.",
    ],
  },
  {
    title: "Quantidade do SKU versus QR por unidade",
    paragraphs: [
      "No BoxHero o SKU é o produto. Dez pars de LED iguais são quantidade 10. Na locação esses dez pars têm série, case e saúde diferente. QR por unidade deixa a produtora fazer check-out do corpo A7-03 e check-in do mesmo corpo. A perda aparece no mesmo dia, com nome.",
      "Imprima o código no gerador grátis, cole na peça ou na maleta e leia no celular. Code 128 e QR cabem no mesmo cadastro. O que importa é o identificador estável e o local: depósito, van, palco, canteiro.",
      "Quantidade de SKU continua útil para consumível. Fita, cabo genérico, parafuso. Peça cara e peça que volta pedem unidade. Misturar os dois no mesmo campo de quantidade é o que some lente no fim do set.",
    ],
  },
  {
    title: "Check-in, maleta e palco",
    paragraphs: [
      "Check-out associa pessoa e job. Check-in compara o que saiu com o que voltou. Avaria entra no histórico no mesmo dia. Palco, van e depósito viram local. Transferência é lançamento, não recado.",
      "A maleta vira endereço. O técnico lê o QR da case e vê o conteúdo esperado. Faltou um rádio, o sistema mostra. Isso é o dia a dia de locadora e de evento, não o giro da prateleira da loja.",
      "O mesmo padrão serve para ferramenta de obra. Furadeira sai com o encarregado, volta no almoxarifado, ou não volta. App de loja registra quantidade; a locação precisa de responsável.",
    ],
  },
  {
    title: "Almoxarifado e locação no mesmo hábito",
    paragraphs: [
      "Canteiro e locadora de AV compartilham o hábito: o item sai com nome e precisa voltar. Quantidade de loja não captura “o João levou o kit para o job X”. Purple Stock registra local, responsável e horário.",
      "Comece pelos itens que doem perder. Cadastre, imprima a etiqueta, convide operator. Na primeira semana só entrada e saída desses itens. Na segunda, transferência e contagem. O restante do cadastro entra quando o hábito já existe.",
      "Quem ainda está na planilha lê o comparativo vs Excel. Quem já conta SKU na loja e sofre na maleta abre o teste de 7 dias em app.purplestock.com.br.",
    ],
  },
  {
    title: "Preço e o que cada um cobra",
    paragraphs: [
      `O plano público do Purple Stock é ${TEAM_PLAN_MONTHLY_PRICE_DISPLAY_PT} por equipe por mês, com ${TEAM_PLAN_TRIAL_DAYS} dias grátis e sem fidelidade. O preço é por time, não por assento.`,
      "BoxHero tem a tabela dele para loja e depósito. Compare recorte antes de comparar mensalidade. Uma lente sumida ou um par de LED comprado duas vezes paga meses de sistema de estoque.",
      "White-label e fluxo próprio saem do preço de tabela. O site fala o plano genérico. Fale no WhatsApp se a operação tiver pátio, obra ou frota com regra própria.",
    ],
  },
  {
    title: "Como decidir em uma tarde",
    paragraphs: [
      "Se a dor é quantidade na prateleira e alerta de estoque baixo, o BoxHero continua. Se a dor é unidade que circula, abra o teste de 7 dias. Importe SKU, imprima as etiquetas, faça o primeiro check-out na mesma tarde.",
      "Rode os dois em paralelo nos itens críticos. Quando o time confiar no celular para maleta e palco, o papel da locação vira arquivo morto. A loja pode seguir no app que já conta a caixa.",
      "Leia também o comparativo com planilha e o gerador de código de barras. A etiqueta é o primeiro passo; o histórico por unidade é o que para a perda.",
    ],
  },
];

export const BOXHERO_COMPARE_FAQS: MoneyPageFaq[] = [
  {
    q: "Purple Stock substitui o BoxHero?",
    a: "No recorte de locação e almoxarifado, sim para saldo por unidade, QR e check-in. Na loja e na quantidade do SKU, o BoxHero continua. São recortes diferentes.",
  },
  {
    q: "Dá para usar os dois ao mesmo tempo?",
    a: "Sim. Consumível e prateleira no BoxHero; maleta, palco e ferramenta no Purple Stock. O que não funciona é forçar quantidade de SKU a virar serial.",
  },
  {
    q: "A locadora precisa de coletor?",
    a: "Não. A câmera do celular lê QR e código de barras. Coletor só entra se a operação já tiver um.",
  },
  {
    q: "Quanto custa o Purple Stock?",
    a: `O plano de entrada é ${TEAM_PLAN_MONTHLY_PRICE_DISPLAY_PT} por equipe/mês, com ${TEAM_PLAN_TRIAL_DAYS} dias grátis e sem fidelidade.`,
  },
  {
    q: "Consigo imprimir as etiquetas antes de assinar?",
    a: "Sim. O gerador grátis imprime lote em A4 ou térmica. O teste de 7 dias entra quando você quer histórico de quem levou a peça.",
  },
];

export const BOXHERO_COMPARE_ROWS: CompareRow[] = [
  {
    label: "Recorte",
    planilha: "Loja e depósito",
    purple: "Locação e almoxarifado",
  },
  {
    label: "Unidade",
    planilha: "Quantidade do SKU",
    purple: "QR por peça",
  },
  {
    label: "Retorno",
    planilha: "Saída sem volta",
    purple: "Check-in da maleta",
  },
  {
    label: "Responsável",
    planilha: "Operador da loja",
    purple: "Usuário no check-out",
  },
  {
    label: "Local",
    planilha: "Prateleira e depósito",
    purple: "Palco, van, canteiro",
  },
  {
    label: "Etiqueta",
    planilha: "Código do produto",
    purple: "Folha A4 e QR",
  },
  {
    label: "Time",
    planilha: "Plano da loja",
    purple: `${TEAM_PLAN_MONTHLY_PRICE_DISPLAY_PT} / equipe`,
  },
  {
    label: "Teste",
    planilha: "Plano BoxHero",
    purple: `${TEAM_PLAN_TRIAL_DAYS} dias grátis`,
  },
];

const BOXHERO_EN_SECTIONS: MoneyPageSection[] = [
  {
    title: "What each tool is for",
    paragraphs: [
      "BoxHero started for store and warehouse: product record, barcode, SKU quantity, and a shelf as location. It fits people who sell or consume an item that leaves and does not need to come back with a name. AV rental houses, event companies, and jobsite storerooms work with another unit: the camera body, the pair of LEDs, the drill. Each piece has a number, a person, and a return date.",
      "That flow fits Purple Stock with a QR on the case and a scan on the phone. Who took it, when they took it, for which job. Who returned it, what was missing, what was damaged. Stock stops being a guess in the group chat.",
      "When the operation also has a shelf of consumables, BoxHero can stay on quantity. The kit that goes to the stage goes into Purple Stock. Two scopes, one house. The mistake is treating the lens that comes back as a box of screws.",
    ],
  },
  {
    title: "SKU quantity versus QR per unit",
    paragraphs: [
      "In BoxHero the SKU is the product. Ten identical LED pars are quantity 10. In rental those ten pars have serials, cases, and different health. QR per unit lets the production house check out body A7-03 and check in the same body. The loss shows up the same day, with a name.",
      "Print the code in the free generator, stick it on the piece or the case, and scan on the phone. Code 128 and QR fit the same record. What matters is a stable identifier and a location: warehouse, van, stage, jobsite.",
      "SKU quantity still helps for consumables. Tape, generic cable, screws. Expensive gear and gear that comes back need a unit. Mixing both in the same quantity field is how a lens disappears at wrap.",
    ],
  },
  {
    title: "Check-in, case, and stage",
    paragraphs: [
      "Check-out ties a person and a job. Check-in compares what left with what returned. Damage goes into the history the same day. Stage, van, and warehouse become locations. A transfer is a movement, not a chat message.",
      "The case becomes an address. The tech scans the case QR and sees the expected contents. A radio is missing, the system shows it. That is the daily work of rental and events, not the turn of a store shelf.",
      "The same pattern fits jobsite tools. A drill leaves with the lead, comes back to the storeroom, or does not. A store app records quantity; rental needs a person responsible.",
    ],
  },
  {
    title: "Storeroom and rental in the same habit",
    paragraphs: [
      "Jobsite and AV rental share the habit: the item leaves with a name and has to come back. Store quantity does not capture “João took the kit to job X”. Purple Stock records location, person, and time.",
      "Start with the items that hurt to lose. Register them, print the label, invite an operator. In week one, inbound and outbound on those items only. In week two, transfer and count. The rest of the catalog comes in when the habit already exists.",
      "If you are still on a spreadsheet, read the vs Excel comparison. If you already count SKU in the store and suffer on the case, open the 7-day trial at app.purplestock.com.br.",
    ],
  },
  {
    title: "Price and what each one bills",
    paragraphs: [
      `Purple Stock's public plan is ${TEAM_PLAN_MONTHLY_PRICE_DISPLAY_EN} per team per month, with a ${TEAM_PLAN_TRIAL_DAYS}-day free trial and no lock-in. You pay for the team, not the seat.`,
      "BoxHero has its own table for store and warehouse. Compare the scope before you compare the monthly fee. A missing lens or a pair of LEDs bought twice pays months of inventory software.",
      "White-label and custom flow sit outside list pricing. The site talks about the generic plan. Talk on WhatsApp if the operation has a yard, a jobsite, or a fleet with its own rules.",
    ],
  },
  {
    title: "How to decide in one afternoon",
    paragraphs: [
      "If the pain is quantity on the shelf and a low-stock alert, BoxHero stays. If the pain is a unit that circulates, open the 7-day trial. Import SKU, print the labels, do the first check-out the same afternoon.",
      "Run both in parallel on the critical items. When the crew trusts the phone for the case and the stage, the rental spreadsheet becomes a dead file. The store can stay on the app that already counts the box.",
      "Also read the spreadsheet comparison and the barcode generator. The label is the first step; per-unit history is what stops the loss.",
    ],
  },
];

const BOXHERO_EN_FAQS: MoneyPageFaq[] = [
  {
    q: "Does Purple Stock replace BoxHero?",
    a: "In the rental and storeroom scope, yes for per-unit stock, QR, and check-in. In the store and SKU quantity, BoxHero stays. They are different scopes.",
  },
  {
    q: "Can we use both at the same time?",
    a: "Yes. Consumables and the shelf in BoxHero; case, stage, and tools in Purple Stock. What fails is forcing SKU quantity to become a serial.",
  },
  {
    q: "Does the rental house need a hardware scanner?",
    a: "No. The phone camera reads QR and barcodes. A scanner only comes in if the operation already has one.",
  },
  {
    q: "How much does Purple Stock cost?",
    a: `Entry pricing is ${TEAM_PLAN_MONTHLY_PRICE_DISPLAY_EN} per team/month, with a ${TEAM_PLAN_TRIAL_DAYS}-day free trial and no lock-in.`,
  },
  {
    q: "Can I print labels before I subscribe?",
    a: "Yes. The free generator prints a batch on A4 or thermal. The 7-day trial starts when you want history of who took the piece.",
  },
];

const BOXHERO_EN_ROWS: CompareRow[] = [
  {
    label: "Scope",
    planilha: "Store and warehouse",
    purple: "Rental and storeroom",
  },
  {
    label: "Unit",
    planilha: "SKU quantity",
    purple: "QR per piece",
  },
  {
    label: "Return",
    planilha: "Outbound with no return",
    purple: "Case check-in",
  },
  {
    label: "Owner",
    planilha: "Store operator",
    purple: "User on check-out",
  },
  {
    label: "Location",
    planilha: "Shelf and warehouse",
    purple: "Stage, van, jobsite",
  },
  {
    label: "Label",
    planilha: "Product code",
    purple: "A4 sheet and QR",
  },
  {
    label: "Team",
    planilha: "Store plan",
    purple: `${TEAM_PLAN_MONTHLY_PRICE_DISPLAY_EN} / team`,
  },
  {
    label: "Trial",
    planilha: "BoxHero plan",
    purple: `${TEAM_PLAN_TRIAL_DAYS}-day free trial`,
  },
];

const BOXHERO_FR_SECTIONS: MoneyPageSection[] = [
  {
    title: "Le périmètre de chaque outil",
    paragraphs: [
      "BoxHero est né pour le magasin et le dépôt : fiche produit, code-barres, quantité du SKU et lieu comme étagère. Il sert qui vend ou consomme un article qui part et n'a pas besoin de revenir avec un nom. Les loueurs audiovisuels, les maisons d'événements et le magasin de chantier travaillent une autre unité : le boîtier de caméra, la paire de LED, la perceuse. Chaque pièce a un numéro, un responsable et une date de retour.",
      "Ce flux tient dans Purple Stock avec un QR collé sur la caisse et la lecture sur le téléphone. Qui a pris, quand, pour quel job. Qui a rendu, ce qui manquait, ce qui était abîmé. Le stock cesse d'être une rumeur dans le groupe.",
      "Quand l'opération a aussi une étagère de consommable, BoxHero peut rester sur la quantité. Le kit qui part sur scène entre dans Purple Stock. Deux périmètres, une maison. L'erreur est de traiter l'optique qui revient comme une boîte de vis.",
    ],
  },
  {
    title: "Quantité du SKU versus QR par unité",
    paragraphs: [
      "Chez BoxHero, le SKU est le produit. Dix pars de LED identiques sont quantité 10. En location, ces dix pars ont un numéro de série, une caisse et un état différent. Le QR par unité laisse la prod faire le check-out du boîtier A7-03 et le check-in du même boîtier. La perte apparaît le jour même, avec un nom.",
      "Imprimez le code dans le générateur gratuit, collez-le sur la pièce ou la caisse, et lisez-le sur le téléphone. Code 128 et QR tiennent dans la même fiche. Ce qui compte, c'est un identifiant stable et un lieu : dépôt, van, scène, chantier.",
      "La quantité de SKU reste utile pour le consommable. Adhésif, câble générique, vis. La pièce chère et la pièce qui revient demandent une unité. Mélanger les deux dans le même champ de quantité, c'est ainsi qu'une optique disparaît en fin de set.",
    ],
  },
  {
    title: "Check-in, caisse et scène",
    paragraphs: [
      "Le check-out associe une personne et un job. Le check-in compare ce qui est sorti et ce qui est rentré. L'avarie entre dans l'historique le jour même. Scène, van et dépôt deviennent des lieux. Le transfert est un mouvement, pas un message.",
      "La caisse devient une adresse. Le technicien lit le QR de la case et voit le contenu attendu. Il manque une radio, le système le montre. C'est le quotidien du loueur et de l'événement, pas le giro de l'étagère du magasin.",
      "Le même schéma sert à l'outil de chantier. La perceuse part avec le chef d'équipe, revient au magasin, ou ne revient pas. L'appli de magasin enregistre une quantité ; la location a besoin d'un responsable.",
    ],
  },
  {
    title: "Magasin et location dans la même habitude",
    paragraphs: [
      "Le chantier et le loueur AV partagent l'habitude : l'article part avec un nom et doit revenir. La quantité du magasin ne capture pas « João a emmené le kit sur le job X ». Purple Stock enregistre le lieu, le responsable et l'heure.",
      "Commencez par les articles dont la perte fait mal. Enregistrez, imprimez l'étiquette, invitez un operator. La première semaine, entrée et sortie de ces articles seulement. La deuxième, transfert et comptage. Le reste du catalogue entre quand l'habitude existe déjà.",
      "Qui est encore sur tableur lit le comparatif vs Excel. Qui compte déjà le SKU en magasin et souffre sur la caisse ouvre l'essai de 7 jours sur app.purplestock.com.br.",
    ],
  },
  {
    title: "Prix et ce que chacun facture",
    paragraphs: [
      `Le forfait public de Purple Stock est ${TEAM_PLAN_MONTHLY_PRICE_DISPLAY_PT} par équipe et par mois, avec ${TEAM_PLAN_TRIAL_DAYS} jours d'essai et sans engagement. Le prix est l'équipe, pas le siège.`,
      "BoxHero a sa propre grille pour magasin et dépôt. Comparez le périmètre avant de comparer la mensualité. Une optique disparue ou une paire de LED achetée deux fois paie des mois de logiciel de stock.",
      "Le white-label et le flux propre sortent du prix de liste. Le site parle du forfait générique. Parlez sur WhatsApp si l'opération a une cour, un chantier ou une flotte avec sa propre règle.",
    ],
  },
  {
    title: "Comment décider en un après-midi",
    paragraphs: [
      "Si la douleur est la quantité sur l'étagère et l'alerte de stock bas, BoxHero reste. Si la douleur est une unité qui circule, ouvrez l'essai de 7 jours. Importez le SKU, imprimez les étiquettes, faites le premier check-out le jour même.",
      "Faites tourner les deux en parallèle sur les articles critiques. Quand l'équipe fait confiance au téléphone pour la caisse et la scène, le papier de la location devient un fichier mort. Le magasin peut rester sur l'appli qui compte déjà la boîte.",
      "Lisez aussi le comparatif tableur et le générateur de codes-barres. L'étiquette est le premier pas ; l'historique par unité arrête la perte.",
    ],
  },
];

const BOXHERO_FR_FAQS: MoneyPageFaq[] = [
  {
    q: "Purple Stock remplace-t-il BoxHero ?",
    a: "Dans le périmètre location et magasin, oui pour le solde par unité, le QR et le check-in. En magasin et en quantité de SKU, BoxHero reste. Ce sont des périmètres différents.",
  },
  {
    q: "Peut-on utiliser les deux en même temps ?",
    a: "Oui. Consommable et étagère dans BoxHero ; caisse, scène et outil dans Purple Stock. Ce qui ne marche pas, c'est de forcer la quantité de SKU à devenir un serial.",
  },
  {
    q: "Le loueur a-t-il besoin d'un collecteur ?",
    a: "Non. La caméra du téléphone lit le QR et le code-barres. Le collecteur n'entre que si l'opération en a déjà un.",
  },
  {
    q: "Combien coûte Purple Stock ?",
    a: `Le forfait d'entrée est ${TEAM_PLAN_MONTHLY_PRICE_DISPLAY_PT} par équipe/mois, avec ${TEAM_PLAN_TRIAL_DAYS} jours d'essai et sans engagement.`,
  },
  {
    q: "Puis-je imprimer les étiquettes avant de m'abonner ?",
    a: "Oui. Le générateur gratuit imprime un lot en A4 ou thermique. L'essai de 7 jours commence quand vous voulez l'historique de qui a emmené la pièce.",
  },
];

const BOXHERO_FR_ROWS: CompareRow[] = [
  {
    label: "Périmètre",
    planilha: "Magasin et dépôt",
    purple: "Location et magasin",
  },
  {
    label: "Unité",
    planilha: "Quantité du SKU",
    purple: "QR par pièce",
  },
  {
    label: "Retour",
    planilha: "Sortie sans retour",
    purple: "Check-in de la caisse",
  },
  {
    label: "Responsable",
    planilha: "Opérateur du magasin",
    purple: "Utilisateur au check-out",
  },
  {
    label: "Lieu",
    planilha: "Étagère et dépôt",
    purple: "Scène, van, chantier",
  },
  {
    label: "Étiquette",
    planilha: "Code du produit",
    purple: "Feuille A4 et QR",
  },
  {
    label: "Équipe",
    planilha: "Forfait magasin",
    purple: `${TEAM_PLAN_MONTHLY_PRICE_DISPLAY_PT} / équipe`,
  },
  {
    label: "Essai",
    planilha: "Forfait BoxHero",
    purple: `${TEAM_PLAN_TRIAL_DAYS} jours d'essai`,
  },
];

function packBoxheroCopy(
  locale: ComparePageLocale,
  body: {
    h1: string;
    lede: string;
    whatsappText: string;
    sections: MoneyPageSection[];
    faqs: MoneyPageFaq[];
    rows: CompareRow[];
    compareTitle: string;
    breadcrumbName: string;
  }
): ComparePageCopy {
  return {
    ...body,
    compareLeftLabel: "BoxHero",
    relatedLinks: getCompareRelatedLinks(locale),
    chrome: getComparePageChrome(locale),
  };
}

export function getBoxheroCompareCopy(
  locale: ComparePageLocale
): ComparePageCopy {
  if (locale === "en") {
    return packBoxheroCopy("en", {
      h1: "BoxHero vs Purple Stock: store or rental",
      lede: `BoxHero counts SKU quantity in the store and warehouse. Purple Stock counts the piece that leaves and comes back, with QR per unit and check-in, at ${TEAM_PLAN_MONTHLY_PRICE_DISPLAY_EN} per team, with a ${TEAM_PLAN_TRIAL_DAYS}-day trial.`,
      whatsappText:
        "Hi! I want to compare BoxHero and Purple Stock for equipment rental.",
      sections: BOXHERO_EN_SECTIONS,
      faqs: BOXHERO_EN_FAQS,
      rows: BOXHERO_EN_ROWS,
      compareTitle: "BoxHero vs Purple Stock",
      breadcrumbName: "vs BoxHero",
    });
  }
  if (locale === "fr") {
    return packBoxheroCopy("fr", {
      h1: "BoxHero vs Purple Stock : magasin ou location",
      lede: `BoxHero compte la quantité du SKU en magasin et au dépôt. Purple Stock compte la pièce qui part et qui revient, avec QR par unité et check-in, à ${TEAM_PLAN_MONTHLY_PRICE_DISPLAY_PT} par équipe, avec ${TEAM_PLAN_TRIAL_DAYS} jours d'essai.`,
      whatsappText:
        "Bonjour ! Je veux comparer BoxHero et Purple Stock pour la location.",
      sections: BOXHERO_FR_SECTIONS,
      faqs: BOXHERO_FR_FAQS,
      rows: BOXHERO_FR_ROWS,
      compareTitle: "BoxHero vs Purple Stock",
      breadcrumbName: "vs BoxHero",
    });
  }
  return packBoxheroCopy("pt", {
    h1: BOXHERO_COMPARE_H1,
    lede: BOXHERO_COMPARE_LEDE,
    whatsappText: "Olá! Quero comparar BoxHero e Purple Stock na locação.",
    sections: BOXHERO_COMPARE_SECTIONS,
    faqs: BOXHERO_COMPARE_FAQS,
    rows: BOXHERO_COMPARE_ROWS,
    compareTitle: "BoxHero vs Purple Stock",
    breadcrumbName: "vs BoxHero",
  });
}
