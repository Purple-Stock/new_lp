export type IndustryRecord = {
  name: string;
  slug: string;
  image: string;
  description: string;
  /** Optional SERP/page H1 when name is too short for long-tail queries. */
  seoHeadline?: string;
  /** Descriptive alt for the hero image; falls back to name. */
  imageAlt?: string;
  benefits: string[];
  features: string[];
};

export const industryStats: Record<string, { value: string; label: string }> = {
  varejo: { value: "40%", label: "Redução de perdas" },
  manufatura: { value: "35%", label: "Aumento de eficiência" },
  logistica: { value: "50%", label: "Redução de custos" },
  food: { value: "60%", label: "Redução de perdas" },
  pharmaceutical: { value: "45%", label: "Melhoria na precisão" },
  automotivo: { value: "35%", label: "Menos ruptura de peça" },
  construction: { value: "Obra", label: "Saldo por canteiro" },
  technology: { value: "40%", label: "Aumento de produtividade" },
  audiovisual: { value: "QR", label: "Check-in no set" },
  events: { value: "Carga", label: "Conferência na descarga" },
  odontologico: { value: "40%", label: "Menos extravio de ativos" },
  telecomunicacoes: { value: "45%", label: "Menos kit incompleto em campo" },
  restaurantes: { value: "55%", label: "Redução de desperdícios" },
  electrical: { value: "45%", label: "Aumento de produtividade" },
};

export const industriesData: IndustryRecord[] = [
  {
    name: "Atacado",
    slug: "atacado",
    image: "/images/pexels-photo-4483610.webp",
    description:
      "Otimize a gestão de estoque para operações de atacado com o Purple Stock. Nossa solução é ideal para empresas que lidam com grandes volumes de produtos e precisam de controle preciso do inventário.",
    benefits: [
      "Controle de estoque em múltiplos locais",
      "Gestão eficiente de grandes volumes de produtos",
      "Rastreamento de lotes e datas de validade",
      "Integração com sistemas de compra e venda",
      "Relatórios detalhados para tomada de decisões",
    ],
    features: [
      "Escaneamento de código de barras para entrada e saída rápida",
      "Alertas de estoque baixo e reposição automática",
      "Controle de acesso por função e departamento",
      "Histórico completo de movimentações",
      "Dashboards personalizados para análise de desempenho",
    ],
  },
  {
    name: "Varejo",
    slug: "varejo",
    image: "/images/pexels-photo-264507.jpeg",
    description:
      "Transforme sua operação de varejo com o Purple Stock. Nossa plataforma oferece as ferramentas necessárias para gerenciar seu estoque com precisão e atender seus clientes com eficiência.",
    benefits: [
      "Controle de estoque em tempo real",
      "Saldo no celular para o time da loja",
      "Gestão de promoções e descontos",
      "Análise de tendências de vendas",
      "Experiência de compra aprimorada para clientes",
    ],
    features: [
      "Interface intuitiva para operações diárias",
      "Escaneamento rápido de produtos",
      "Gestão de devoluções e trocas",
      "Relatórios de vendas e estoque",
      "Controle de múltiplas lojas",
    ],
  },
  {
    name: "Manufatura",
    slug: "manufatura",
    image: "/images/pexels-photo-1145434.jpeg",
    description:
      "Otimize sua produção e controle de materiais com o Purple Stock. Nossa solução é projetada para atender às necessidades específicas da indústria de manufatura.",
    benefits: [
      "Controle preciso de matérias-primas",
      "Rastreamento de produtos em processo",
      "Gestão de produtos acabados",
      "Redução de desperdícios",
      "Planejamento eficiente da produção",
    ],
    features: [
      "Lista de materiais (BOM) detalhada",
      "Rastreamento de lotes e números de série",
      "Integração com sistemas MRP/ERP",
      "Controle de qualidade e conformidade",
      "Gestão de fornecedores",
    ],
  },
  {
    name: "Logística",
    slug: "logistica",
    image: "/images/pexels-photo-1267338.jpeg",
    description:
      "Simplifique suas operações logísticas com o Purple Stock. Nossa plataforma oferece visibilidade completa e controle sobre toda a cadeia de suprimentos.",
    benefits: [
      "Rastreamento em tempo real de mercadorias",
      "Otimização de rotas e entregas",
      "Redução de custos operacionais",
      "Melhoria na satisfação do cliente",
      "Gestão eficiente de armazéns",
    ],
    features: [
      "Controle de recebimento e expedição",
      "Gestão de transportadoras",
      "Rastreamento de entregas",
      "Organização de armazéns por zonas",
      "Relatórios de desempenho logístico",
    ],
  },
  {
    name: "Autopeças e Motos",
    slug: "automotivo",
    image: "/images/pexels-photo-4483610.webp",
    description:
      "Controle de estoque para quem vende peças de carro e de moto: SKU, código de barras/QR, reposição e menos ruptura no balcão. Feito para autopeças, lojas de peças de moto, distribuidores e multi-loja.",
    benefits: [
      "Saldo confiável no balcão e no estoque",
      "Código de barras/QR na entrada e na venda",
      "Menos ruptura de peça popular (carro e moto)",
      "Cadastro por categoria, marca e aplicação",
      "Alertas de reposição e estoque baixo",
      "Histórico de movimentações por SKU",
      "Operação multi-usuário (balcão + depósito)",
      "Inventário mais rápido sem planilha paralela",
    ],
    features: [
      "Cadastro de peças de auto e moto com SKU estável",
      "Leitura de código de barras/QR no celular",
      "Entrada, saída e transferência entre locais",
      "Alertas de estoque mínimo por item",
      "Categorias (freios, motor, elétrica, suspensão, etc.)",
      "Histórico completo de movimentações",
      "Controle de multi-loja ou depósito + loja",
      "Inventário cíclico nos itens de maior giro",
      "Relatórios de giro e ruptura",
      "App mobile para o dia a dia da loja",
    ],
  },
  {
    name: "Moda",
    slug: "fashion",
    image: "/images/pexels-photo-994523.webp",
    description:
      "Gerencie coleções, tamanhos, cores e estilos com facilidade usando o Purple Stock. Nossa solução é ideal para o setor de moda e vestuário.",
    benefits: [
      "Controle de estoque por atributos (tamanho, cor, estilo)",
      "Gestão de coleções sazonais",
      "Rastreamento de tendências de vendas",
      "Redução de sobras de estoque",
      "Controle de variação (tamanho e cor) no estoque",
    ],
    features: [
      "Matriz de tamanhos e cores",
      "Gestão de etiquetas e códigos de barras",
      "Controle de estoque em lojas físicas e online",
      "Alertas para reposição de itens populares",
      "Relatórios de desempenho por coleção",
    ],
  },
  {
    name: "Alimentos & Bebidas",
    slug: "food",
    image: "/images/pexels-photo-1640777.jpeg",
    description:
      "Controle seu estoque de alimentos e bebidas com eficiência usando o Purple Stock. Nossa plataforma ajuda a gerenciar datas de validade, lotes e rastreabilidade.",
    benefits: [
      "Controle rigoroso de datas de validade",
      "Rastreabilidade de lotes e fornecedores",
      "Gestão FIFO (primeiro a entrar, primeiro a sair)",
      "Redução de perdas por vencimento",
      "Conformidade com normas sanitárias",
    ],
    features: [
      "Alertas automáticos para produtos próximos ao vencimento",
      "Controle de temperatura e condições de armazenamento",
      "Gestão de receitas e ingredientes",
      "Rastreamento de alérgenos",
      "Relatórios de perdas e desperdícios",
    ],
  },
  {
    name: "Restaurantes",
    slug: "restaurantes",
    image: "/images/pexels-photo-1640777.jpeg",
    description:
      "Transforme a gestão do seu restaurante com o Purple Stock. Nossa plataforma oferece controle completo de ingredientes, estoque de alimentos e gestão de fornecedores para otimizar suas operações culinárias.",
    benefits: [
      "Controle preciso de ingredientes e estoque de alimentos",
      "Gestão eficiente de fornecedores e entregas",
      "Controle rigoroso de datas de validade e frescor",
      "Rastreabilidade FIFO para ingredientes perecíveis",
      "Redução significativa de desperdícios alimentares",
      "Otimização do planejamento de cardápios",
      "Controle de custos por prato e ingrediente",
      "Integração com sistemas de pedidos e delivery",
    ],
    features: [
      "Gestão de receitas com lista de ingredientes detalhada",
      "Controle de estoque por tipo de ingrediente (frescos, congelados, secos)",
      "Alertas automáticos para produtos próximos ao vencimento",
      "Sistema de check-in/check-out para ingredientes",
      "Controle de temperatura e condições de armazenamento",
      "Gestão de fornecedores e horários de entrega",
      "Relatórios de consumo por prato e período",
      "Controle de alérgenos e restrições alimentares",
      "Dashboard específico para chefes e gerentes",
      "Integração com sistemas de faturamento e contabilidade",
      "Controle de múltiplas unidades e franquias",
      "Sistema de backup para dados críticos de receitas",
    ],
  },
  {
    name: "Elétrico",
    slug: "electrical",
    image: "/images/pexels-photo-4481259.webp",
    description:
      "Otimize a gestão do seu negócio elétrico com o Purple Stock. Nossa plataforma oferece controle completo de equipamentos elétricos, componentes, ferramentas e materiais para maximizar a eficiência operacional.",
    benefits: [
      "Controle preciso de equipamentos elétricos e componentes",
      "Gestão eficiente de ferramentas e instrumentos de medição",
      "Rastreamento de componentes por especificação técnica",
      "Controle de manutenção preventiva e corretiva",
      "Redução de tempo de inatividade em equipamentos",
      "Otimização do uso de recursos elétricos",
      "Controle de garantias e certificações de equipamentos",
      "Integração com sistemas de gestão técnica",
    ],
    features: [
      "Gestão de equipamentos por categoria (transformadores, painéis, cabos)",
      "Sistema de check-in/check-out para ferramentas e equipamentos",
      "Rastreamento de componentes com códigos QR personalizados",
      "Controle de especificações técnicas e certificações",
      "Alertas para manutenção preventiva de equipamentos",
      "Relatórios de utilização por equipamento e projeto",
      "Gestão de fornecedores e serviços técnicos",
      "Controle de versões e atualizações de equipamentos",
      "Dashboard específico para técnicos e engenheiros",
      "Integração com sistemas de orçamento e faturamento",
      "Controle de múltiplas instalações e projetos",
      "Sistema de backup para dados críticos de equipamentos",
    ],
  },
  {
    name: "Construção",
    slug: "construction",
    image: "/images/building-800x600.webp",
    imageAlt: "Canteiro de obras com materiais de construção no almoxarifado",
    seoHeadline: "Sistema de controle de almoxarifado de obra com QR Code",
    description:
      "Controle materiais, ferramentas e EPI de cada canteiro no celular. Com o sistema de almoxarifado de obra do Purple Stock, construtoras e empreiteiras registram o recebimento, a retirada com responsável e a transferência entre obras com QR Code e saldo atualizado por local.",
    benefits: [
      "Saldo de materiais por obra e canteiro",
      "Ferramentas e equipamentos com responsável",
      "Menos desperdício, sobra e compra emergencial",
      "Transferência entre obras sem sumiço",
      "Conferência da entrega do fornecedor",
      "EPI e itens críticos com histórico",
      "Operação no celular no canteiro",
      "Trilha de quem retirou o quê",
    ],
    features: [
      "Cadastro por categoria (cimento, aço, hidráulica, ferramenta, EPI)",
      "Locais separados: central e cada canteiro",
      "Entrada com leitura de QR Code ou código de barras",
      "Retirada de material com responsável",
      "Check-in de ferramenta no retorno ao almoxarifado",
      "Transferência de saldo entre obras",
      "Alertas de estoque baixo no canteiro",
      "Histórico completo de movimentações",
      "Multi-usuário para almoxarife, engenheiro e encarregado",
      "App mobile para o dia a dia da obra",
    ],
  },
  {
    name: "Médico",
    slug: "pharmaceutical",
    image: "/images/medical-appointment-doctor-healthcare-40568.webp",
    description:
      "Controle medicamentos, equipamentos e suprimentos médicos com precisão usando o Purple Stock. Nossa plataforma atende às necessidades específicas do setor de saúde.",
    benefits: [
      "Controle rigoroso de medicamentos e insumos",
      "Rastreabilidade de lotes e validades",
      "Gestão de equipamentos médicos",
      "Conformidade com normas regulatórias",
      "Redução de perdas por vencimento",
    ],
    features: [
      "Alertas de estoque baixo para itens críticos",
      "Controle de produtos controlados",
      "Rastreamento de equipamentos e manutenções",
      "Gestão de temperatura para medicamentos",
      "Relatórios para auditoria e conformidade",
    ],
  },
  {
    name: "Odontológico",
    slug: "odontologico",
    image: "/images/odontologico-equipamentos.webp",
    seoHeadline: "Controle de estoque odontológico e equipamentos com QR Code",
    description:
      "Controle o estoque de insumos, equipamentos odontológicos, instrumentais e kits por consultório ou laboratório. Registre entrada, saída, check-in e check-out com QR Code e histórico por responsável.",
    benefits: [
      "Check-in/check-out de equipamentos e kits",
      "QR Code em ativos e caixas de instrumental",
      "Menos extravio entre consultórios e técnicos",
      "Histórico de quem retirou e quando",
      "Separação do que está em manutenção vs disponível",
      "Controle de consumíveis e reposição",
      "Operação no celular (clínica, lab ou campo)",
      "Trilha para auditoria e responsabilidade",
    ],
    features: [
      "Cadastro por categoria (cadeira, raio-X portátil, motores, kits)",
      "Check-out com responsável e local/cliente",
      "Check-in com conferência no retorno",
      "Etiquetas QR Code para leitura rápida",
      "Status: disponível, em uso, manutenção",
      "Histórico completo de movimentações",
      "Controle de kits e itens avulsos",
      "Multi-usuário com permissões",
      "App mobile para o dia a dia da operação",
      "Base para manutenção preventiva de ativos",
    ],
  },
  {
    name: "Telecomunicações",
    slug: "telecomunicacoes",
    image: "/images/technology-warehouse.png",
    description:
      "Controle ONTs, roteadores, rádios, ferramentas e kits de instalação com check-in/check-out. Feito para ISPs, integradoras e empresas de telecom que mandam técnico a campo e precisam saber o que saiu do depósito — e o que voltou.",
    benefits: [
      "Check-in/check-out de kits e equipamentos de campo",
      "QR Code em ONTs, rádios, ferramentas e caixas",
      "Menos extravio entre depósito e técnico",
      "Histórico por OS, cliente ou técnico",
      "Separação disponível vs em uso vs manutenção",
      "Controle de sobressalentes e reposição",
      "Operação no celular (van, POP ou depósito)",
      "Trilha de responsabilidade por retirada",
    ],
    features: [
      "Cadastro por categoria (ONT, roteador, rádio, cabo, ferramenta)",
      "Check-out com técnico e ordem de serviço",
      "Check-in com conferência no retorno ao depósito",
      "Etiquetas QR Code para leitura rápida",
      "Status: disponível, em campo, manutenção, instalado",
      "Histórico completo de movimentações",
      "Kits de instalação e itens avulsos",
      "Multi-usuário com permissões",
      "App mobile para o time de campo",
      "Base para inventário de POP e sobressalentes",
    ],
  },
  {
    name: "Beleza",
    slug: "beauty",
    image: "/images/pexels-photo-3985298.webp",
    description:
      "Gerencie produtos de beleza, cosméticos e equipamentos com o Purple Stock. Nossa solução é ideal para salões, spas e lojas de cosméticos.",
    benefits: [
      "Controle de produtos por linha e marca",
      "Gestão de datas de validade",
      "Rastreamento de uso de produtos em serviços",
      "Análise de produtos mais vendidos",
      "Integração com sistemas de agendamento",
    ],
    features: [
      "Controle de estoque por categoria",
      "Gestão de produtos para revenda",
      "Controle de produtos usados em serviços",
      "Alertas para reposição automática",
      "Relatórios de desempenho por linha",
    ],
  },
  {
    name: "Comércio",
    slug: "commerce",
    image: "/images/commerce-800x600.webp",
    description:
      "Otimize suas operações comerciais com o Purple Stock. Nossa plataforma oferece as ferramentas necessárias para gerenciar seu estoque com eficiência.",
    benefits: [
      "Controle de estoque em tempo real",
      "Gestão de múltiplos fornecedores",
      "Análise de giro de estoque",
      "Redução de custos operacionais",
      "Melhoria na experiência do cliente",
    ],
    features: [
      "Interface intuitiva para operações diárias",
      "Escaneamento rápido de produtos",
      "Gestão de preços e promoções",
      "Relatórios de vendas e estoque",
      "Leitura de código no recebimento e na saída",
    ],
  },
  {
    name: "Educação",
    slug: "education",
    image: "/images/pexels-photo-256541.webp",
    description:
      "Gerencie materiais didáticos, equipamentos e suprimentos escolares com o Purple Stock. Nossa solução é ideal para escolas, universidades e instituições de ensino.",
    benefits: [
      "Controle de materiais didáticos",
      "Gestão de equipamentos e laboratórios",
      "Rastreamento de empréstimos de livros e materiais",
      "Redução de perdas e desperdícios",
      "Planejamento eficiente de compras",
    ],
    features: [
      "Controle de estoque por departamento",
      "Gestão de empréstimos de equipamentos",
      "Rastreamento de livros e materiais",
      "Alertas para reposição de materiais",
      "Relatórios de consumo por período letivo",
    ],
  },
  {
    name: "Tecnologia",
    slug: "technology",
    image: "/images/pexels-photo-256541.webp",
    description:
      "Transforme sua gestão de equipamentos tecnológicos com o Purple Stock. Nossa solução é projetada especificamente para empresas de tecnologia, startups, e departamentos de TI que precisam de controle total sobre equipamentos, componentes e ativos tecnológicos.",
    benefits: [
      "Controle completo de equipamentos de TI e componentes",
      "Gestão eficiente de licenças de software",
      "Rastreamento de ativos tecnológicos",
      "Redução de perdas e danos em equipamentos",
      "Otimização do uso de recursos tecnológicos",
      "Controle de manutenção preventiva e corretiva",
      "Gestão de garantias e seguros de equipamentos",
      "Integração com sistemas de gestão de ativos",
    ],
    features: [
      "Controle de equipamentos por categoria (servidores, desktops, laptops, periféricos)",
      "Sistema de check-in/check-out para equipamentos",
      "Rastreamento de componentes com códigos QR personalizados",
      "Gestão de licenças de software e assinaturas",
      "Controle de condições de armazenamento",
      "Alertas para manutenção preventiva de equipamentos",
      "Relatórios de utilização por equipamento e usuário",
      "Gestão de fornecedores e serviços técnicos",
      "Controle de versões e atualizações de firmware",
      "Integração com sistemas de orçamento e faturamento",
      "Dashboard específico para equipamentos críticos",
      "Sistema de backup para dados de equipamentos",
    ],
  },
  {
    name: "Produção Audiovisual",
    slug: "audiovisual",
    image: "/images/audio-visual-1.jpg",
    seoHeadline: "Controle de equipamentos audiovisuais e locação com QR Code",
    description:
      "Gerencie câmeras, lentes, iluminação e áudio em produtoras e locadoras. O Purple Stock registra a saída com responsável, projeto e prazo, e a conferência dos equipamentos no retorno com QR Code no celular.",
    benefits: [
      "Check-in/check-out por projeto, set ou diária de cinema",
      "QR Code em cada equipamento e acessório crítico",
      "Menos perda e extravio de itens caros (corpo, lente, áudio)",
      "Histórico de quem retirou e quando — freela incluso",
      "Visibilidade do que está em uso vs disponível",
      "Base para manutenção, avaria e status de ativo",
      "Operação no celular (estúdio, van, set ou caminhão)",
      "Mesmo fluxo usado por empresas de eventos e rental AV",
    ],
    features: [
      "Cadastro por categoria (câmeras, lentes, luz, áudio, grip)",
      "Check-out com responsável e projeto",
      "Check-in com conferência no retorno",
      "Etiquetas QR Code para leitura rápida",
      "Histórico completo de movimentações",
      "Alertas e status (disponível, em uso, manutenção)",
      "Controle de kits e itens avulsos",
      "Relatórios de utilização por equipamento",
      "Multi-usuário com permissões",
      "App mobile para o dia a dia da produção",
    ],
  },
  {
    name: "Eventos",
    slug: "events",
    image: "/images/events-2.jpg",
    seoHeadline: "Controle de equipamentos para locação de eventos com QR Code",
    description:
      "Controle som, iluminação, painéis e mobiliário do depósito ao evento. Registre a carga e a descarga com QR Code, identifique o responsável pela retirada e confira avarias e devoluções após a desmontagem.",
    benefits: [
      "Equipamentos e materiais vinculados ao evento",
      "Check-in/check-out rápido na carga e descarga",
      "Menos item sumido entre montagem e desmontagem",
      "QR Code para leitura no depósito ou no local",
      "Histórico por festa, corporativo ou festival",
      "Separação do que está disponível para o próximo job",
      "Equipe freela com rastreio de retirada",
      "Fluxo irmão do vertical audiovisual",
    ],
    features: [
      "Cadastro por categoria (som, luz, mobiliário, décor)",
      "Check-out por evento e responsável",
      "Check-in com conferência pós-evento",
      "Etiquetas QR Code nos ativos e caixas",
      "Histórico de movimentações",
      "Status: disponível, em evento, manutenção",
      "Controle de consumíveis vs equipamentos",
      "Relatórios de uso por evento",
      "Multi-usuário para depósito e técnicos",
      "App mobile para operação em campo",
    ],
  },
];

export function getIndustryBySlug(slug: string): IndustryRecord | undefined {
  return industriesData.find((industry) => industry.slug === slug);
}

/** Verticals with unique workflows — keep these in the sitemap and indexable. */
export const INDEXABLE_INDUSTRY_SLUGS = [
  "audiovisual",
  "events",
  "telecomunicacoes",
  "odontologico",
  "automotivo",
  "construction",
] as const;

export function isIndexableIndustry(slug: string): boolean {
  return (INDEXABLE_INDUSTRY_SLUGS as readonly string[]).includes(slug);
}

/** Preferred related verticals — AV and events convert together. */
const RELATED_INDUSTRY_PREFS: Record<string, string[]> = {
  audiovisual: ["events", "telecomunicacoes", "odontologico"],
  events: ["audiovisual", "telecomunicacoes", "construction"],
  odontologico: ["telecomunicacoes", "pharmaceutical", "technology"],
  telecomunicacoes: ["technology", "electrical", "odontologico"],
  pharmaceutical: ["odontologico", "telecomunicacoes", "technology"],
  technology: ["telecomunicacoes", "audiovisual", "electrical"],
  electrical: ["telecomunicacoes", "construction", "technology"],
  construction: ["electrical", "manufatura", "events"],
  automotivo: ["varejo", "commerce", "electrical"],
  varejo: ["automotivo", "commerce", "food"],
  commerce: ["automotivo", "varejo", "technology"],
};

export function getRelatedIndustries(
  slug: string,
  limit = 3
): IndustryRecord[] {
  const preferredSlugs = RELATED_INDUSTRY_PREFS[slug] ?? [];
  const preferred = preferredSlugs
    .map((preferredSlug) => getIndustryBySlug(preferredSlug))
    .filter((industry): industry is IndustryRecord => Boolean(industry));

  if (preferred.length >= limit) {
    return preferred.slice(0, limit);
  }

  const index = industriesData.findIndex((industry) => industry.slug === slug);
  if (index === -1) {
    return industriesData.slice(0, limit);
  }

  const related = [...preferred];
  const used = new Set([slug, ...related.map((item) => item.slug)]);

  for (
    let offset = 1;
    related.length < limit && offset < industriesData.length;
    offset += 1
  ) {
    const candidate = industriesData[(index + offset) % industriesData.length];
    if (!used.has(candidate.slug)) {
      related.push(candidate);
      used.add(candidate.slug);
    }
  }

  return related;
}
