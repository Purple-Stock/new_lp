/**
 * Sortly vs Purple Stock money page.
 * Honest recorte from sortly.com/pricing: unique-item caps, user licenses,
 * check-in/out exists. Do not quote Sortly USD or 14-day trial.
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

const SORTLY_EN_SECTIONS: MoneyPageSection[] = [
  {
    title: "What each tool is for",
    paragraphs: [
      "Sortly started as visual inventory: photo, folder, label, unique item. It fits people who want to see what is on the shelf, in the room, and in the warehouse, with quantity on top of each unique item. AV rental houses, event companies, and jobsite storerooms in Brazil work with another unit: the camera body, the pair of LEDs, the drill. Each piece has a number, a person, and a return date.",
      "Purple Stock sticks a QR on the case and reads it on the phone. Who took it, when they took it, for which job. Who returned it, what was missing, what was damaged. Stock stops being a guess in the group chat.",
      "Sortly also offers item check-in and check-out. What changes is the unique-item cap, the per-user license, and the language of the floor. Brazilian rental wants a team plan and a piece that circulates, not a catalog that blows the plan at item 501.",
    ],
  },
  {
    title: "Unique item versus QR per unit",
    paragraphs: [
      "In Sortly the unique item is the type. Quantities of that type do not count toward the cap, according to their pricing page. Ten identical pars can be one unique item with quantity 10. In rental those ten pars have serials, cases, and different health. QR per unit lets the production house check out body A7-03 and check in the same body.",
      "Print the code in the free generator, stick it on the piece or the case, and scan on the phone. Code 128 and QR fit the same record. What matters is a stable identifier and a location: warehouse, van, stage, jobsite.",
      "Quantity on a unique item still helps for consumables. Tape, cable, screws. Expensive gear and gear that comes back need a serial. Mixing both in the same field is how a lens disappears at wrap.",
    ],
  },
  {
    title: "Catalog cap versus team plan",
    paragraphs: [
      `Purple Stock's public plan is ${TEAM_PLAN_MONTHLY_PRICE_DISPLAY_EN} per team per month, with a ${TEAM_PLAN_TRIAL_DAYS}-day free trial and no lock-in. There is no cap of 1,000 items on the catalog. You pay for the team, not the catalog line.`,
      "Sortly publishes plans with unique-item caps and user licenses. Free, Advanced, Ultra, and Premium raise the cap; Enterprise starts in the tens of thousands. Their dollar table lives on their site. The useful fact here is the scope: capped unique item versus a team with no cap of 1,000 items.",
      "A rental house with a big case inventory hits the unique-item cap before it hits the habit. Compare the scope before you convert a quote. One replaced lens pays months of inventory software.",
    ],
  },
  {
    title: "Check-in, case, and stage",
    paragraphs: [
      "Both products record what leaves and what comes back. In Purple Stock, check-out ties a person and a job. Check-in compares what left with what returned. Damage goes into the history the same day. Stage, van, and warehouse become locations.",
      "The case becomes an address. The tech scans the case QR and sees the expected contents. A radio is missing, the system shows it. That is the daily work of rental and events in Brazil, in Portuguese, on the phone the crew already carries.",
      "The same pattern fits jobsite tools. A drill leaves with the lead, comes back to the storeroom, or does not. A visual catalog with folders and photos helps you find things. Per-unit history is what stops the loss.",
    ],
  },
  {
    title: "Market, language, and what each one does not do",
    paragraphs: [
      "Sortly is an English product, billed in dollars, focused on visual inventory. Purple Stock is QR inventory software for Brazilian SMBs: rental, events, storeroom, production. It does not issue invoices, it is not a shop till, and it does not run a 3PL warehouse.",
      "If you already use Sortly for photos and folders of office supplies, keep it. The kit that goes to the stage goes into Purple Stock. Two scopes, one house. The mistake is forcing a catalog unique item to become a rental serial.",
      "White-label and custom flow sit outside list pricing. Talk on WhatsApp if the operation has a yard, a jobsite, or a fleet with its own rules.",
    ],
  },
  {
    title: "How to decide in one afternoon",
    paragraphs: [
      "If the pain is folders, photos, and unique items of gear that sits still, Sortly stays. If the pain is a unit that circulates in rental, open the 7-day trial. Import the expensive pieces, print the labels, do the first check-out the same afternoon.",
      "Run both in parallel on the critical items. When the crew trusts the phone for the case and the stage, the rental spreadsheet becomes a dead file. The visual catalog can stay for what already organizes the shelf.",
      "Also read the BoxHero comparison (SKU quantity) and vs spreadsheet. The label is the first step; per-unit history is what stops the loss.",
    ],
  },
];

const SORTLY_EN_FAQS: MoneyPageFaq[] = [
  {
    q: "Does Purple Stock replace Sortly?",
    a: "In the rental and storeroom scope, yes for QR per unit and check-in on the phone. For a visual catalog with unique items, Sortly stays. They are different scopes.",
  },
  {
    q: "Does Sortly also do check-in?",
    a: "Yes. The difference is the unique-item cap, the per-user license, and the market. Purple Stock bills per team, with no cap of 1,000 items, in Portuguese.",
  },
  {
    q: "Does Purple Stock cap at 1,000 items?",
    a: "No. The public plan bills per team, with no cap of 1,000 items on the catalog.",
  },
  {
    q: "Does the rental house need a hardware scanner?",
    a: "No. The phone camera reads QR and barcodes. A scanner only comes in if the operation already has one.",
  },
  {
    q: "How much does Purple Stock cost?",
    a: `Entry pricing is ${TEAM_PLAN_MONTHLY_PRICE_DISPLAY_EN} per team/month, with a ${TEAM_PLAN_TRIAL_DAYS}-day free trial and no lock-in.`,
  },
];

const SORTLY_EN_ROWS: CompareRow[] = [
  {
    label: "Scope",
    planilha: "Visual catalog",
    purple: "Rental and storeroom",
  },
  {
    label: "Unit",
    planilha: "Unique item + quantity",
    purple: "QR per piece",
  },
  {
    label: "Cap",
    planilha: "Unique items on the plan",
    purple: "No cap of 1,000 items",
  },
  {
    label: "Return",
    planilha: "Item check-in",
    purple: "Case check-in",
  },
  {
    label: "Owner",
    planilha: "User license",
    purple: "User on check-out",
  },
  {
    label: "Market",
    planilha: "English and USD",
    purple: "Brazilian SMB",
  },
  {
    label: "Team",
    planilha: "Sortly plan",
    purple: `${TEAM_PLAN_MONTHLY_PRICE_DISPLAY_EN} / team`,
  },
  {
    label: "Trial",
    planilha: "Sortly plan",
    purple: `${TEAM_PLAN_TRIAL_DAYS}-day free trial`,
  },
];

const SORTLY_FR_SECTIONS: MoneyPageSection[] = [
  {
    title: "Le périmètre de chaque outil",
    paragraphs: [
      "Sortly est né comme inventaire visuel : photo, dossier, étiquette et unique item. Il sert qui veut voir ce qu'il y a sur l'étagère, dans la salle et dans le dépôt, avec une quantité sur chaque unique item. Les loueurs audiovisuels, les maisons d'événements et le magasin de chantier au Brésil travaillent une autre unité : le boîtier de caméra, la paire de LED, la perceuse. Chaque pièce a un numéro, un responsable et une date de retour.",
      "Purple Stock colle un QR sur la caisse et le lit sur le téléphone. Qui a pris, quand, pour quel job. Qui a rendu, ce qui manquait, ce qui était abîmé. Le stock cesse d'être une rumeur dans le groupe.",
      "Sortly propose aussi le check-in et le check-out d'un article. Ce qui change, c'est le plafond de unique items, la licence par utilisateur et la langue du terrain. La location brésilienne veut un forfait par équipe et une pièce qui circule, pas un catalogue qui explose le forfait à l'article 501.",
    ],
  },
  {
    title: "Unique item versus QR par unité",
    paragraphs: [
      "Chez Sortly, le unique item est le type. Les quantités de ce type ne comptent pas dans le plafond, d'après leur page de forfaits. Dix pars identiques peuvent être un unique item avec quantité 10. En location, ces dix pars ont un numéro de série, une caisse et un état différent. Le QR par unité laisse la prod faire le check-out du boîtier A7-03 et le check-in du même boîtier.",
      "Imprimez le code dans le générateur gratuit, collez-le sur la pièce ou la caisse, et lisez-le sur le téléphone. Code 128 et QR tiennent dans la même fiche. Ce qui compte, c'est un identifiant stable et un lieu : dépôt, van, scène, chantier.",
      "La quantité sur un unique item reste utile pour le consommable. Adhésif, câble, vis. La pièce chère et la pièce qui revient demandent un serial. Mélanger les deux dans le même champ, c'est ainsi qu'une optique disparaît en fin de set.",
    ],
  },
  {
    title: "Plafond de catalogue versus forfait par équipe",
    paragraphs: [
      `Le forfait public de Purple Stock est ${TEAM_PLAN_MONTHLY_PRICE_DISPLAY_PT} par équipe et par mois, avec ${TEAM_PLAN_TRIAL_DAYS} jours d'essai et sans engagement. Il n'y a pas de plafond de 1 000 articles au catalogue. Le prix est l'équipe, pas la ligne du catalogue.`,
      "Sortly publie des forfaits avec plafond de unique items et licence utilisateur. Free, Advanced, Ultra et Premium montent le plafond ; Enterprise commence à des dizaines de milliers. Le tableau en dollar reste sur leur site. Le fait utile ici est le périmètre : unique item plafonné versus équipe sans plafond de 1 000 articles.",
      "Un loueur avec une grosse caisse saute le unique item avant de sauter l'habitude. Comparez le périmètre avant de convertir un devis. Une optique rachetée paie des mois de logiciel de stock.",
    ],
  },
  {
    title: "Check-in, caisse et scène",
    paragraphs: [
      "Les deux produits enregistrent ce qui part et ce qui revient. Chez Purple Stock, le check-out associe une personne et un job. Le check-in compare ce qui est sorti et ce qui est rentré. L'avarie entre dans l'historique le jour même. Scène, van et dépôt deviennent des lieux.",
      "La caisse devient une adresse. Le technicien lit le QR de la case et voit le contenu attendu. Il manque une radio, le système le montre. C'est le quotidien du loueur et de l'événement au Brésil, en portugais, sur le téléphone que l'équipe porte déjà.",
      "Le même schéma sert à l'outil de chantier. La perceuse part avec le chef d'équipe, revient au magasin, ou ne revient pas. Un catalogue visuel avec dossiers et photos aide à trouver. L'historique par unité arrête la perte.",
    ],
  },
  {
    title: "Place, langue et ce que chacun ne fait pas",
    paragraphs: [
      "Sortly est un produit en anglais, facturé en dollar, centré sur l'inventaire visuel. Purple Stock est un système de stock avec QR pour PME brésilienne : location, événement, magasin, prod. Il n'émet pas de note, ce n'est pas une caisse de magasin et il n'opère pas un entrepôt de 3PL.",
      "Qui utilise déjà Sortly pour photo et dossier de matériel de bureau peut continuer. Le kit qui part sur scène entre dans Purple Stock. Deux périmètres, une maison. L'erreur est de forcer le unique item de catalogue à devenir un serial de location.",
      "Le white-label et le flux propre sortent du prix de liste. Parlez sur WhatsApp si l'opération a une cour, un chantier ou une flotte avec sa propre règle.",
    ],
  },
  {
    title: "Comment décider en un après-midi",
    paragraphs: [
      "Si la douleur est dossier, photo et unique item de matériel à l'arrêt, Sortly reste. Si la douleur est une unité qui circule en location, ouvrez l'essai de 7 jours. Importez les pièces chères, imprimez les étiquettes, faites le premier check-out le jour même.",
      "Faites tourner les deux en parallèle sur les articles critiques. Quand l'équipe fait confiance au téléphone pour la caisse et la scène, le papier de la location devient un fichier mort. Le catalogue visuel peut rester pour ce qui organise déjà l'étagère.",
      "Lisez aussi le comparatif BoxHero (quantité de SKU) et le vs tableur. L'étiquette est le premier pas ; l'historique par unité arrête la perte.",
    ],
  },
];

const SORTLY_FR_FAQS: MoneyPageFaq[] = [
  {
    q: "Purple Stock remplace-t-il Sortly ?",
    a: "Dans le périmètre location et magasin, oui pour le QR par unité et le check-in sur le téléphone. Pour le catalogue visuel avec unique item, Sortly reste. Ce sont des périmètres différents.",
  },
  {
    q: "Sortly fait-il aussi le check-in ?",
    a: "Oui. La différence est le plafond de unique items, la licence par utilisateur et la place. Purple Stock facture par équipe, sans plafond de 1 000 articles, en portugais.",
  },
  {
    q: "Purple Stock a-t-il une limite de 1 000 articles ?",
    a: "Non. Le forfait public facture par équipe, sans plafond de 1 000 articles au catalogue.",
  },
  {
    q: "Le loueur a-t-il besoin d'un collecteur ?",
    a: "Non. La caméra du téléphone lit le QR et le code-barres. Le collecteur n'entre que si l'opération en a déjà un.",
  },
  {
    q: "Combien coûte Purple Stock ?",
    a: `Le forfait d'entrée est ${TEAM_PLAN_MONTHLY_PRICE_DISPLAY_PT} par équipe/mois, avec ${TEAM_PLAN_TRIAL_DAYS} jours d'essai et sans engagement.`,
  },
];

const SORTLY_FR_ROWS: CompareRow[] = [
  {
    label: "Périmètre",
    planilha: "Catalogue visuel",
    purple: "Location et magasin",
  },
  {
    label: "Unité",
    planilha: "Unique item + quantité",
    purple: "QR par pièce",
  },
  {
    label: "Plafond",
    planilha: "Unique items du forfait",
    purple: "Sans plafond de 1 000 articles",
  },
  {
    label: "Retour",
    planilha: "Check-in d'article",
    purple: "Check-in de la caisse",
  },
  {
    label: "Responsable",
    planilha: "Licence utilisateur",
    purple: "Utilisateur au check-out",
  },
  {
    label: "Place",
    planilha: "Anglais et dollar",
    purple: "PME brésilienne",
  },
  {
    label: "Équipe",
    planilha: "Forfait Sortly",
    purple: `${TEAM_PLAN_MONTHLY_PRICE_DISPLAY_PT} / équipe`,
  },
  {
    label: "Essai",
    planilha: "Forfait Sortly",
    purple: `${TEAM_PLAN_TRIAL_DAYS} jours d'essai`,
  },
];

function packSortlyCopy(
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
    compareLeftLabel: "Sortly",
    relatedLinks: getCompareRelatedLinks(locale),
    chrome: getComparePageChrome(locale),
  };
}

export function getSortlyCompareCopy(
  locale: ComparePageLocale
): ComparePageCopy {
  if (locale === "en") {
    return packSortlyCopy("en", {
      h1: "Sortly vs Purple Stock: catalog or rental",
      lede: `Sortly organizes a visual catalog with a unique-item cap on the plan. Purple Stock counts the piece that leaves and comes back, with QR and check-in, at ${TEAM_PLAN_MONTHLY_PRICE_DISPLAY_EN} per team, with no cap of 1,000 items.`,
      whatsappText:
        "Hi! I want to compare Sortly and Purple Stock for equipment rental.",
      sections: SORTLY_EN_SECTIONS,
      faqs: SORTLY_EN_FAQS,
      rows: SORTLY_EN_ROWS,
      compareTitle: "Sortly vs Purple Stock",
      breadcrumbName: "vs Sortly",
    });
  }
  if (locale === "fr") {
    return packSortlyCopy("fr", {
      h1: "Sortly vs Purple Stock : catalogue ou location",
      lede: `Sortly organise un catalogue visuel avec un plafond de unique items sur le forfait. Purple Stock compte la pièce qui part et qui revient, avec QR et check-in, à ${TEAM_PLAN_MONTHLY_PRICE_DISPLAY_PT} par équipe, sans plafond de 1 000 articles.`,
      whatsappText:
        "Bonjour ! Je veux comparer Sortly et Purple Stock pour la location.",
      sections: SORTLY_FR_SECTIONS,
      faqs: SORTLY_FR_FAQS,
      rows: SORTLY_FR_ROWS,
      compareTitle: "Sortly vs Purple Stock",
      breadcrumbName: "vs Sortly",
    });
  }
  return packSortlyCopy("pt", {
    h1: SORTLY_COMPARE_H1,
    lede: SORTLY_COMPARE_LEDE,
    whatsappText: "Olá! Quero comparar Sortly e Purple Stock na locação.",
    sections: SORTLY_COMPARE_SECTIONS,
    faqs: SORTLY_COMPARE_FAQS,
    rows: SORTLY_COMPARE_ROWS,
    compareTitle: "Sortly vs Purple Stock",
    breadcrumbName: "vs Sortly",
  });
}
