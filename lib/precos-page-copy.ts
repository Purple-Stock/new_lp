import {
  TEAM_PLAN_MONTHLY_PRICE_DISPLAY_EN,
  TEAM_PLAN_MONTHLY_PRICE_DISPLAY_PT,
  TEAM_PLAN_TRIAL_DAYS,
} from "./pricing";

export type PrecosLocale = "pt" | "en" | "fr";

export type PrecosOfferStackItem = {
  tag: string;
  name: string;
  detail: string;
};

export type PrecosFaqItem = {
  q: string;
  a: string;
};

export type PrecosOfferCopy = {
  eyebrow: string;
  title: string;
  description: string;
  priceLabel: string;
  stackTitle: string;
  stack: PrecosOfferStackItem[];
  riskTitle: string;
  riskChips: string[];
  guaranteeDetail: string;
  finePrint: string;
  ctaPrimary: string;
  ctaSecondary: string;
};

export type PrecosOutcomeCard = {
  title: string;
  description: string;
};

export type PrecosPageCopy = {
  hero: {
    badge: string;
    title: string;
    subtitle: string;
    priceLabel: string;
    ctaPrimary: string;
    ctaSecondary: string;
  };
  offer: PrecosOfferCopy;
  outcomes: {
    title: string;
    subtitle: string;
    cards: PrecosOutcomeCard[];
  };
  faqTitle: string;
  faqs: PrecosFaqItem[];
  final: {
    title: string;
    subtitle: string;
    primary: string;
    secondary: string;
  };
};

export const PRECOS_GUARANTEE_DAYS = 30;

// DRAFT v2 (estratégia 2 — oferta Hormozi): a garantia de implantação é um
// compromisso comercial proposto no estudo. Confirmar com o fundador e com os
// termos antes de publicar em /precos; o texto vive só aqui para facilitar o corte.
export const PRECOS_V2_COPY: Record<PrecosLocale, PrecosPageCopy> = {
  pt: {
    hero: {
      badge: "Plano único por equipe",
      title: `Preço Purple Stock: ${TEAM_PLAN_MONTHLY_PRICE_DISPLAY_PT} por equipe`,
      subtitle: `Saia da planilha com estoque, localização e histórico sob controle: ${TEAM_PLAN_MONTHLY_PRICE_DISPLAY_PT} por equipe (sem cobrança por assento), ${TEAM_PLAN_TRIAL_DAYS} dias grátis, importação da sua lista em CSV e etiquetas QR na própria plataforma.`,
      priceLabel: "por equipe / mês",
      ctaPrimary: `Começar teste grátis de ${TEAM_PLAN_TRIAL_DAYS} dias`,
      ctaSecondary: "Tirar dúvidas sobre preço",
    },
    offer: {
      eyebrow: "Oferta Purple Stock",
      title: "Estoque sob controle em 7 dias",
      description:
        "Tudo o que a operação precisa para sair da planilha sem parar o trabalho — por um preço único por equipe.",
      priceLabel: "por equipe / mês",
      stackTitle: "O que entra junto com o sistema",
      stack: [
        {
          tag: "Incluso",
          name: "Sistema completo para a equipe inteira",
          detail:
            "Entrada, saída, transferência, inventário e histórico por item, sem cobrança por assento.",
        },
        {
          tag: "Implantação",
          name: "Importação da sua lista em CSV",
          detail:
            "Baixe o modelo, envie a planilha e revise linha a linha antes de importar — sem cadastrar item por item.",
        },
        {
          tag: "Etiquetas",
          name: "Etiquetas QR e código de barras prontas para imprimir",
          detail:
            "Geradas em PDF na própria plataforma, em folha A4 ou nos tamanhos de etiqueta (inclusive Zebra).",
        },
        {
          tag: "Equipe",
          name: "Tutorial guiado dentro do app",
          detail:
            "A equipe aprende entrada, saída e contagem direto na tela onde vai operar.",
        },
        {
          tag: "Suporte",
          name: "Atendimento em português no WhatsApp",
          detail:
            "Fale com a equipe para destravar a implantação e tirar dúvidas do dia a dia.",
        },
        {
          tag: "Dados",
          name: "Exportação dos itens em CSV",
          detail:
            "A lista completa fica com você: baixe quando quiser, inclusive antes de cancelar.",
        },
      ],
      riskTitle: "Sem risco para começar",
      riskChips: [
        `${TEAM_PLAN_TRIAL_DAYS} dias grátis`,
        "Sem fidelidade",
        "Cancele quando quiser",
        "Exportação em CSV",
      ],
      guaranteeDetail: `Garantia de implantação de ${PRECOS_GUARANTEE_DAYS} dias: se em ${PRECOS_GUARANTEE_DAYS} dias a sua equipe não tiver feito o primeiro inventário completo com o saldo batendo, devolvemos o primeiro mês pago.`,
      finePrint: `O teste de ${TEAM_PLAN_TRIAL_DAYS} dias pode pedir cartão de crédito. Sem fidelidade: cancele quando quiser.`,
      ctaPrimary: `Começar teste grátis de ${TEAM_PLAN_TRIAL_DAYS} dias`,
      ctaSecondary: "Tirar dúvidas sobre a oferta",
    },
    outcomes: {
      title: "O que muda na sua operação",
      subtitle:
        "A oferta é simples porque o objetivo é simples: saber onde está cada item sem depender de planilha.",
      cards: [
        {
          title: "Você sabe onde está cada item",
          description:
            "Saldo, localização e histórico de quem mexeu, quando e onde — sem depender de memória ou caderno.",
        },
        {
          title: "A equipe inteira no mesmo fluxo",
          description: `${TEAM_PLAN_MONTHLY_PRICE_DISPLAY_PT} por mês para todos os usuários da operação, sem cobrança por assento.`,
        },
        {
          title: "Menos trabalho para começar",
          description:
            "Importação por CSV com pré-visualização e etiquetas geradas na plataforma: o inventário começa na primeira semana.",
        },
      ],
    },
    faqTitle: "Perguntas frequentes",
    faqs: [
      {
        q: "Esse valor é por usuário?",
        a: `Não. O valor é por equipe: ${TEAM_PLAN_MONTHLY_PRICE_DISPLAY_PT} por mês para todos os usuários da operação, sem cobrança por assento. Não inclui NFC-e, PDV nem WMS de galpão.`,
      },
      {
        q: `Como funciona o teste de ${TEAM_PLAN_TRIAL_DAYS} dias?`,
        a: `${TEAM_PLAN_TRIAL_DAYS} dias para usar o Purple Stock na sua operação. O teste pode pedir cartão de crédito e você pode cancelar quando quiser dentro do período de avaliação.`,
      },
      {
        q: "Quais são as formas de pagamento?",
        a: "A assinatura é mensal, cobrada no cartão de crédito. Não há fidelidade nem multa para cancelar.",
      },
      {
        q: "Tem fidelidade?",
        a: "Não. Você pode cancelar quando quiser, sem multa.",
      },
      {
        q: "Preciso trocar meu ERP?",
        a: "Não. Você pode começar no estoque e manter seu ERP atual.",
      },
      {
        q: "Como importo meu estoque atual?",
        a: "Pela tela de itens: baixe o modelo CSV, envie sua lista e veja a pré-visualização linha a linha. A importação só é liberada depois de corrigir as linhas inválidas.",
      },
      {
        q: "Consigo imprimir etiquetas?",
        a: "Sim. O Purple Stock gera etiquetas QR e de código de barras em PDF, em folha A4 ou em tamanhos como Zebra 100×150 mm, 60×40 mm e 10×5 cm.",
      },
      {
        q: "Funciona offline?",
        a: "O Purple Stock é um app web instalável no celular, com cache básico dos arquivos. O registro de entradas, saídas e contagens precisa de conexão — o app não opera 100% offline.",
      },
      {
        q: "Meus dados ficam presos no Purple Stock?",
        a: "Não. A lista de itens pode ser exportada em CSV a qualquer momento pela própria tela de itens.",
      },
      {
        q: "Tem integração com outros sistemas?",
        a: "Hoje a troca de dados com outros sistemas é por CSV: importação da sua lista e exportação dos itens. O Purple Stock não é ERP fiscal nem WMS de galpão.",
      },
      {
        q: "Vou parar a operação para implantar?",
        a: "Não. A implantação começa com um fluxo mínimo e evolução por etapas, para o time continuar trabalhando enquanto migra.",
      },
    ],
    final: {
      title: "Coloque o estoque sob controle em 7 dias",
      subtitle:
        "Teste grátis, preço único por equipe e o caminho mais curto para sair da planilha: importação em CSV, etiquetas na plataforma e suporte em português.",
      primary: "Começar teste grátis",
      secondary: "Falar sobre implantação",
    },
  },
  en: {
    hero: {
      badge: "Single team plan",
      title:
        "Inventory control software with simple pricing for your whole team",
      subtitle: `Leave spreadsheets behind with stock, location, and history under control: ${TEAM_PLAN_MONTHLY_PRICE_DISPLAY_EN} per team (no per-seat fee), ${TEAM_PLAN_TRIAL_DAYS}-day free trial, CSV import for your list, and QR labels generated in the platform.`,
      priceLabel: "per team / month",
      ctaPrimary: `Start ${TEAM_PLAN_TRIAL_DAYS}-day free trial`,
      ctaSecondary: "Ask about pricing",
    },
    offer: {
      eyebrow: "Purple Stock offer",
      title: "Stock under control in 7 days",
      description:
        "Everything your operation needs to leave spreadsheets without stopping work — for one flat price per team.",
      priceLabel: "per team / month",
      stackTitle: "What comes with the system",
      stack: [
        {
          tag: "Included",
          name: "The full system for the whole team",
          detail:
            "Inbound, outbound, transfers, inventory counts, and item-level history — with no per-seat fee.",
        },
        {
          tag: "Setup",
          name: "Import your list via CSV",
          detail:
            "Download the template, upload your spreadsheet, and review it row by row before importing — no manual item entry.",
        },
        {
          tag: "Labels",
          name: "QR and barcode labels ready to print",
          detail:
            "Generated as PDF right in the platform, on A4 sheets or label sizes (including Zebra).",
        },
        {
          tag: "Team",
          name: "Guided tutorial inside the app",
          detail:
            "Your team learns inbound, outbound, and counting right on the screen where they work.",
        },
        {
          tag: "Support",
          name: "Support in Portuguese on WhatsApp",
          detail:
            "Talk to the team to unblock setup and answer day-to-day questions.",
        },
        {
          tag: "Data",
          name: "Export items as CSV",
          detail:
            "Your list stays with you: download it anytime, including before canceling.",
        },
      ],
      riskTitle: "Low-risk start",
      riskChips: [
        `${TEAM_PLAN_TRIAL_DAYS}-day free trial`,
        "No lock-in",
        "Cancel anytime",
        "CSV export",
      ],
      guaranteeDetail: `Implementation guarantee: if your team has not completed its first full inventory with matching balances within ${PRECOS_GUARANTEE_DAYS} days, we refund your first paid month.`,
      finePrint: `The ${TEAM_PLAN_TRIAL_DAYS}-day trial may ask for a credit card. No lock-in: cancel anytime.`,
      ctaPrimary: `Start ${TEAM_PLAN_TRIAL_DAYS}-day free trial`,
      ctaSecondary: "Ask about the offer",
    },
    outcomes: {
      title: "What changes in your operation",
      subtitle:
        "The offer is simple because the goal is simple: know where every item is without relying on a spreadsheet.",
      cards: [
        {
          title: "You know where every item is",
          description:
            "Balance, location, and history of who moved it, when, and where — no memory or paper notebook required.",
        },
        {
          title: "The whole team on the same workflow",
          description: `${TEAM_PLAN_MONTHLY_PRICE_DISPLAY_EN} per month for every user in your operation, with no per-seat fee.`,
        },
        {
          title: "Less work to get started",
          description:
            "CSV import with preview and labels generated in the platform: your inventory starts in the first week.",
        },
      ],
    },
    faqTitle: "Frequently asked questions",
    faqs: [
      {
        q: "Is this price per user?",
        a: `No. The price is per team: ${TEAM_PLAN_MONTHLY_PRICE_DISPLAY_EN} per month for all users in your operation, with no per-seat fee. It does not include fiscal invoices (NFC-e), POS, or warehouse WMS.`,
      },
      {
        q: `How does the ${TEAM_PLAN_TRIAL_DAYS}-day trial work?`,
        a: `${TEAM_PLAN_TRIAL_DAYS} days to use Purple Stock in your operation. The trial may ask for a credit card, and you can cancel anytime during the trial period.`,
      },
      {
        q: "What payment methods do you accept?",
        a: "The subscription is monthly and charged to a credit card. There is no lock-in and no cancellation fee.",
      },
      {
        q: "Is there a lock-in period?",
        a: "No. You can cancel anytime with no penalty.",
      },
      {
        q: "Do I need to replace my ERP?",
        a: "No. You can start with inventory and keep your current ERP.",
      },
      {
        q: "How do I import my current stock?",
        a: "Go to the items screen: download the CSV template, upload your list, and check the row-by-row preview. Import is enabled only after invalid rows are fixed.",
      },
      {
        q: "Can I print labels?",
        a: "Yes. Purple Stock generates QR and barcode labels as PDF, on A4 sheets or in sizes such as Zebra 100×150 mm, 60×40 mm, and 10×5 cm.",
      },
      {
        q: "Does it work offline?",
        a: "Purple Stock is a web app you can install on your phone, with basic file caching. Recording inbound, outbound, and counts requires a connection — the app is not fully offline.",
      },
      {
        q: "Is my data locked into Purple Stock?",
        a: "No. Your item list can be exported as CSV anytime from the items screen.",
      },
      {
        q: "Does it integrate with other systems?",
        a: "Today data exchange with other systems is via CSV: import your list and export your items. Purple Stock is not a fiscal ERP or a warehouse WMS.",
      },
      {
        q: "Will implementation stop my operation?",
        a: "No. Setup starts with a minimum workflow and evolves in stages, so your team keeps working while migrating.",
      },
    ],
    final: {
      title: "Get your stock under control in 7 days",
      subtitle:
        "Free trial, one flat price per team, and the shortest path off spreadsheets: CSV import, labels in the platform, and support in Portuguese.",
      primary: "Start free trial",
      secondary: "Talk about setup",
    },
  },
  fr: {
    hero: {
      badge: "Plan unique par équipe",
      title:
        "Logiciel de gestion de stock avec un tarif simple pour toute votre équipe",
      subtitle: `Sortez des tableurs avec stock, emplacement et historique sous contrôle : ${TEAM_PLAN_MONTHLY_PRICE_DISPLAY_PT} par équipe (sans frais par siège), essai gratuit de ${TEAM_PLAN_TRIAL_DAYS} jours, import de votre liste en CSV et étiquettes QR générées dans la plateforme.`,
      priceLabel: "par équipe / mois",
      ctaPrimary: "Commencer l'essai gratuit",
      ctaSecondary: "Poser une question sur le prix",
    },
    offer: {
      eyebrow: "L'offre Purple Stock",
      title: "Stock sous contrôle en 7 jours",
      description:
        "Tout ce dont votre opération a besoin pour quitter les tableurs sans interrompre le travail — pour un prix unique par équipe.",
      priceLabel: "par équipe / mois",
      stackTitle: "Ce qui est inclus avec le système",
      stack: [
        {
          tag: "Inclus",
          name: "Le système complet pour toute l'équipe",
          detail:
            "Entrées, sorties, transferts, inventaires et historique par article, sans frais par siège.",
        },
        {
          tag: "Mise en place",
          name: "Import de votre liste en CSV",
          detail:
            "Téléchargez le modèle, envoyez votre tableur et vérifiez ligne par ligne avant d'importer — sans saisie article par article.",
        },
        {
          tag: "Étiquettes",
          name: "Étiquettes QR et codes-barres prêtes à imprimer",
          detail:
            "Générées en PDF dans la plateforme, sur feuille A4 ou aux formats d'étiquette (y compris Zebra).",
        },
        {
          tag: "Équipe",
          name: "Tutoriel guidé dans l'application",
          detail:
            "L'équipe apprend les entrées, sorties et comptages directement sur l'écran de travail.",
        },
        {
          tag: "Support",
          name: "Support en portugais sur WhatsApp",
          detail:
            "Parlez à l'équipe pour débloquer la mise en place et répondre aux questions du quotidien.",
        },
        {
          tag: "Données",
          name: "Export des articles en CSV",
          detail:
            "Votre liste reste à vous : téléchargez-la quand vous voulez, même avant de résilier.",
        },
      ],
      riskTitle: "Démarrage sans risque",
      riskChips: [
        `Essai gratuit ${TEAM_PLAN_TRIAL_DAYS} jours`,
        "Sans engagement",
        "Annulation à tout moment",
        "Export CSV",
      ],
      guaranteeDetail: `Garantie de mise en place de ${PRECOS_GUARANTEE_DAYS} jours : si votre équipe n'a pas réalisé son premier inventaire complet avec des soldes justes sous ${PRECOS_GUARANTEE_DAYS} jours, nous remboursons le premier mois payé.`,
      finePrint: `L'essai de ${TEAM_PLAN_TRIAL_DAYS} jours peut demander une carte bancaire. Sans engagement : annulez à tout moment.`,
      ctaPrimary: "Commencer l'essai gratuit",
      ctaSecondary: "Poser une question sur l'offre",
    },
    outcomes: {
      title: "Ce qui change dans votre opération",
      subtitle:
        "L'offre est simple parce que l'objectif est simple : savoir où se trouve chaque article sans dépendre d'un tableur.",
      cards: [
        {
          title: "Vous savez où se trouve chaque article",
          description:
            "Solde, emplacement et historique de qui a modifié, quand et où — sans mémoire ni cahier.",
        },
        {
          title: "Toute l'équipe sur le même flux",
          description: `${TEAM_PLAN_MONTHLY_PRICE_DISPLAY_PT} par mois pour tous les utilisateurs de l'opération, sans frais par siège.`,
        },
        {
          title: "Moins de travail pour démarrer",
          description:
            "Import CSV avec prévisualisation et étiquettes générées dans la plateforme : l'inventaire démarre dès la première semaine.",
        },
      ],
    },
    faqTitle: "Questions fréquentes",
    faqs: [
      {
        q: "Ce prix est-il par utilisateur ?",
        a: `Non. Le prix est par équipe : ${TEAM_PLAN_MONTHLY_PRICE_DISPLAY_PT} par mois pour tous les utilisateurs de l'opération, sans frais par siège. Ne comprend pas NFC-e, point de vente ni WMS d'entrepôt.`,
      },
      {
        q: `Comment fonctionne l'essai de ${TEAM_PLAN_TRIAL_DAYS} jours ?`,
        a: `${TEAM_PLAN_TRIAL_DAYS} jours pour utiliser Purple Stock dans votre opération. L'essai peut demander une carte bancaire et vous pouvez annuler à tout moment pendant la période d'essai.`,
      },
      {
        q: "Quels moyens de paiement acceptez-vous ?",
        a: "L'abonnement est mensuel et prélevé sur carte bancaire. Sans engagement et sans frais d'annulation.",
      },
      {
        q: "Y a-t-il un engagement ?",
        a: "Non. Vous pouvez annuler à tout moment, sans pénalité.",
      },
      {
        q: "Dois-je remplacer mon ERP ?",
        a: "Non. Vous pouvez commencer par le stock et garder votre ERP actuel.",
      },
      {
        q: "Comment importer mon stock actuel ?",
        a: "Dans l'écran des articles : téléchargez le modèle CSV, envoyez votre liste et consultez l'aperçu ligne par ligne. L'import n'est activé qu'après correction des lignes invalides.",
      },
      {
        q: "Puis-je imprimer des étiquettes ?",
        a: "Oui. Purple Stock génère des étiquettes QR et codes-barres en PDF, sur feuille A4 ou aux formats Zebra 100×150 mm, 60×40 mm et 10×5 cm.",
      },
      {
        q: "Fonctionne-t-il hors ligne ?",
        a: "Purple Stock est une application web installable sur mobile, avec un cache de base des fichiers. L'enregistrement des entrées, sorties et comptages nécessite une connexion — l'application ne fonctionne pas entièrement hors ligne.",
      },
      {
        q: "Mes données sont-elles bloquées dans Purple Stock ?",
        a: "Non. La liste des articles peut être exportée en CSV à tout moment depuis l'écran des articles.",
      },
      {
        q: "S'intègre-t-il à d'autres systèmes ?",
        a: "Aujourd'hui, l'échange de données avec d'autres systèmes se fait par CSV : import de votre liste et export des articles. Purple Stock n'est ni un ERP fiscal ni un WMS d'entrepôt.",
      },
      {
        q: "La mise en place va-t-elle arrêter mon opération ?",
        a: "Non. Elle commence par un flux minimal et évolue par étapes, pour que l'équipe continue de travailler pendant la migration.",
      },
    ],
    final: {
      title: "Mettez votre stock sous contrôle en 7 jours",
      subtitle:
        "Essai gratuit, prix unique par équipe et le chemin le plus court pour quitter les tableurs : import CSV, étiquettes dans la plateforme et support en portugais.",
      primary: "Commencer l'essai gratuit",
      secondary: "Parler de la mise en place",
    },
  },
};
