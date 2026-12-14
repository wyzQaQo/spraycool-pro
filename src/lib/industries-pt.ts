export interface Industry {
  slug: string;
  name: string;
  icon: string;
  hero: string;
  challenge: string;
  solution: string;
  applications: string[];
  caseStudy: string;
}

export const industries: Industry[] = [
  {
    slug: "resorts-hotels",
    name: "Resorts e Hotéis",
    icon: "Buildings",
    hero: "Transforme a experiência dos hóspedes com controle climático externo invisível. Estenda a temporada de piscina e refeições ao ar livre durante todo o ano.",
    challenge: "As áreas externas representam mais de 40% do espaço dos resorts, mas geram a maioria das reclamações nas estações quentes. O resfriamento tradicional falha em ambientes abertos, e os mosquitos levam os hóspedes para dentro após o pôr do sol — reduzindo a receita de alimentação e bebidas.",
    solution: "A 100Cooling cria zonas de microclima em decks de piscina, restaurantes na praia, jardins de spa e passarelas de hóspedes. A névoa de nível mícron evapora instantaneamente, resfriando sem molhar as superfícies. A injeção integrada de repelente botânico mantém os ambientes noturnos livres de mosquitos.",
    applications: [
      "Zonas de resfriamento em decks de piscina e espreguiçadeiras",
      "Perímetros de nebulização em restaurantes e bares ao ar livre",
      "Controle climático em jardins de spa e áreas de relaxamento",
      "Cortinas de resfriamento em passarelas e entradas de lobby",
    ],
    caseStudy: "Amari Resorts, Phuket — redução de 12°C em 6 zonas externas. O restaurante na praia passou de menos reservado a mais reservado.",
  },
  {
    slug: "restaurants-bars",
    name: "Restaurantes e Bares",
    icon: "Storefront",
    hero: "Transforme seu pátio no setor mais lucrativo. Mantenha os clientes confortáveis e sem mosquitos nos horários de pico noturno.",
    challenge: "O jantar ao ar livre gera margens premium, mas o calor do verão e os mosquitos tornam os pátios inutilizáveis nos horários de pico de receita (17h-22h). Ventiladores sopram ar quente. O ar-condicionado portátil é ineficaz. Pulverizações tradicionais molham mesas e alimentos.",
    solution: "Os bicos da 100Cooling, montados no teto ou integrados à pérgola, criam uma envoltória de resfriamento invisível. Os hóspedes sentem 5-10°C a menos, sem umidade na pele, roupas ou alimentos. A proteção noturna contra mosquitos mantém as mesas cheias durante todo o serviço.",
    applications: [
      "Linhas de nebulização no perímetro de pátios e terraços",
      "Zonas de resfriamento em balcão de bar e banquetas",
      "Nebulização de conforto na fila de entrada",
      "Controle climático em terraços e rooftops",
    ],
    caseStudy: "Diversas redes de restaurantes no Sudeste Asiático relatam aumento de 30-60% na receita de áreas externas após a instalação da 100Cooling.",
  },
  {
    slug: "factories",
    name: "Fábricas e Manufatura",
    icon: "Factory",
    hero: "Reduza o estresse térmico, aumente a produtividade e proteja os equipamentos. Resfriamento de grau industrial que se paga em meses.",
    challenge: "Os pisos de fábrica excedem regularmente 38°C em climas tropicais. O estresse térmico reduz a produtividade em 20-40%, aumenta as taxas de acidentes e danifica equipamentos sensíveis à temperatura. O ar-condicionado é inviável para grandes galpões abertos.",
    solution: "Os sistemas industriais da 100Cooling resfriam até 10.000 m² por instalação. Centrais de bombas duplas redundantes garantem operação 24/7. O modo de supressão de poeira adiciona controle de partículas no ar. ROI típico: 8-12 meses apenas com ganhos de produtividade.",
    applications: [
      "Zonas de resfriamento de linhas de produção (estações de trabalho direcionadas)",
      "Controle climático em armazéns e docas de carga",
      "Supressão de poeira para operações de madeira, têxtil e mineração",
      "Resfriamento de equipamentos sensíveis ao calor",
    ],
    caseStudy: "TechTronics Manufacturing, Shenzhen — instalação de 15.000 m². Temperatura do piso caiu de 38°C para 26°C. Produtividade aumentou 22%. O sistema se pagou em 8 meses.",
  },
  {
    slug: "warehouses",
    name: "Armazéns e Logística",
    icon: "Warehouse",
    hero: "Mantenha seu estoque, equipamentos e equipe frescos em espaços de pé-direito alto onde o HVAC tradicional não alcança.",
    challenge: "Espaços de armazém de grande volume retêm calor. Pés-direitos altos tornam o resfriamento tradicional impraticável. Trabalhadores em zonas de separação e embalagem sofrem fadiga térmica, reduzindo o rendimento e aumentando a taxa de erros.",
    solution: "A configuração de bicos de longo alcance da 100Cooling entrega resfriamento a zonas de trabalho específicas sem condicionar todo o volume. Economia significativa de energia em comparação ao HVAC — nossos sistemas usam 90% menos eletricidade para o mesmo resfriamento.",
    applications: [
      "Resfriamento localizado em estações de separação e embalagem",
      "Gestão de temperatura em docas de carga",
      "Controle climático de zona tampão na cadeia fria",
      "Resfriamento em centros de cross-dock e triagem",
    ],
    caseStudy: "Diversos centros logísticos no Sudeste Asiático usam a 100Cooling para resfriamento zonado, relatando 15-20% de melhoria na produtividade da separação.",
  },
  {
    slug: "sports-venues",
    name: "Arenas Esportivas e Estádios",
    icon: "SoccerBall",
    hero: "Mantenha atletas em desempenho e espectadores confortáveis. Resfriamento de precisão para campos de treino, arquibancadas e quadras externas.",
    challenge: "Esportes ao ar livre em climas tropicais enfrentam cancelamentos por calor e falta de espectadores. O desempenho dos atletas degrada significativamente acima de 30°C. O resfriamento tradicional não escala para dimensões de estádio.",
    solution: "A 100Cooling implanta matrizes de resfriamento zonado em setores de arquibancada, bancos de jogadores, campos de treino e áreas de aquecimento. Nossos sistemas são usados em estádios profissionais no Sudeste Asiático e no Oriente Médio.",
    applications: [
      "Zonas de resfriamento em áreas de arquibancada",
      "Nebulização em bancos de jogadores e laterais",
      "Resfriamento do perímetro de campos de treino",
      "Sistemas de contorno em quadras de tênis e basquete",
    ],
    caseStudy: "KL Sports Hub, Malásia — cobertura de 12.000 m². As reservas noturnas triplicaram após a instalação. Zero cancelamentos por calor desde a implantação.",
  },
  {
    slug: "shopping-retail",
    name: "Shopping Centers e Varejo",
    icon: "ShoppingCart",
    hero: "Estenda a experiência de compras para áreas externas. Resfrie passeios ao ar livre, praças de alimentação e espaços de eventos para aumentar o tempo de permanência e o consumo.",
    challenge: "Empreendimentos de varejo a céu aberto perdem tráfego nas tardes quentes. Os consumidores correm de loja em loja com ar-condicionado, ignorando áreas comuns externas, terraços de alimentação e espaços de eventos.",
    solution: "A 100Cooling transforma espaços de varejo externos em áreas de convivência confortáveis. Passeios frescos, terraços de alimentação e praças de eventos mantêm os clientes por mais tempo — aumentando diretamente o gasto por visita.",
    applications: [
      "Resfriamento de passeios de shopping a céu aberto",
      "Controle climático em praças de alimentação e terraços",
      "Conforto em praças de eventos e espaços de apresentação",
      "Cortinas de nebulização em entradas e filas de táxi",
    ],
    caseStudy: "Diversos centros de lifestyle em Bangkok e Dubai relatam aumento de 25-40% no tempo de permanência em áreas externas após a instalação da 100Cooling.",
  },
  {
    slug: "greenhouse-agriculture",
    name: "Estufas e Agricultura",
    icon: "Plant",
    hero: "Controle preciso de umidade e temperatura para condições ideais de cultivo. Proteja culturas de alto valor do estresse térmico sem excesso de umidade.",
    challenge: "Estufas superaquecem rapidamente em climas tropicais e subtropicais. Sistemas de nebulização tradicionais produzem gotículas grandes que molham a folhagem, promovendo doenças fúngicas. A umidade inconsistente estressa as culturas e reduz o rendimento.",
    solution: "A névoa de nível mícron (5-15 µm) da 100Cooling mantém umidade precisa sem molhar as folhas. Controladores inteligentes integram-se a sistemas climáticos existentes para automação perfeita. Usado por produtores comerciais em todo o Sudeste Asiático.",
    applications: [
      "Controle climático de culturas de alto valor (orquídeas, cannabis, microverdes)",
      "Gestão de umidade em casas de mudas e propagação",
      "Controle ambiental no cultivo de cogumelos",
      "Sistemas de resfriamento para pecuária e avicultura",
    ],
    caseStudy: "Produtores comerciais de orquídeas na Tailândia relatam redução de 30% na perda de safra durante a estação quente com os sistemas de estufa da 100Cooling.",
  },
  {
    slug: "municipal-public",
    name: "Espaços Municipais e Públicos",
    icon: "City",
    hero: "Resfrie praças públicas, pontos de transporte e áreas de espera externas. Combine resfriamento com controle de mosquitos para resultados de saúde pública.",
    challenge: "Ilhas de calor urbanas tornam os espaços públicos inabitáveis durante o verão. Pontos de ônibus, praças e feiras ao ar livre tornam-se riscos à saúde. Os municípios enfrentam pressão crescente para fornecer infraestrutura de resfriamento e prevenção de doenças transmitidas por mosquitos.",
    solution: "Os sistemas municipais da 100Cooling fornecem resfriamento público em escala. A injeção integrada de repelente de mosquitos protege a saúde pública. Nossos sistemas estão implantados em espaços públicos em Singapura, Bangkok e Dubai.",
    applications: [
      "Instalações de resfriamento em praças públicas e praças centrais",
      "Nebulização em pontos de ônibus e áreas de espera de transporte",
      "Controle climático em feiras e bazares ao ar livre",
      "Zonas de resfriamento em parques públicos e playgrounds",
    ],
    caseStudy: "A Agência Nacional do Meio Ambiente de Singapura usa nebulização de alta pressão em vários espaços públicos para resfriamento e controle combinado de mosquitos.",
  },
  {
    slug: "events-entertainment",
    name: "Eventos e Entretenimento",
    icon: "Calendar",
    hero: "Resfriamento portátil e escalável para eventos ao ar livre. Mantenha os participantes confortáveis e engajados independentemente do clima.",
    challenge: "Eventos ao ar livre — shows, festivais, casamentos, funções corporativas — estão à mercê do clima. O calor afasta os participantes, reduz as vendas de bebidas e cria riscos de responsabilidade. O ar-condicionado portátil é caro, barulhento e inadequado.",
    solution: "A 100Cooling oferece instalações permanentes e unidades portáteis de aluguel para locais de eventos. Implantação rápida, operação silenciosa e desempenho comprovado de resfriamento tornam eventos externos viáveis mesmo no pico do verão.",
    applications: [
      "Resfriamento de multidões em shows e festivais",
      "Conforto em casamentos e eventos corporativos",
      "Climatização de exposições e feiras ao ar livre",
      "Resfriamento de filas em parques temáticos",
    ],
    caseStudy: "Diversos organizadores de eventos em Dubai e no Sudeste Asiático contam com os sistemas da 100Cooling para eventos externos com mais de 5.000 participantes.",
  },
  {
    slug: "pest-control",
    name: "Empresas de Controle de Pragas",
    icon: "Bug",
    hero: "Ofereça aos seus clientes uma solução premium e automatizada de controle de mosquitos. Adicione receita recorrente com parcerias de revenda 100Cooling.",
    challenge: "Métodos tradicionais de controle de pragas — nebulização, pulverização, iscas — exigem visitas frequentes e intensivas em mão de obra. A cobertura é temporária. Os clientes exigem soluções mais eficazes e automatizadas para grandes áreas externas.",
    solution: "Torne-se um revendedor certificado 100Cooling. Nossos sistemas fornecem controle automatizado e programado de mosquitos com opções de repelente botânico ou sintético. A altura de pulverização de 6 metros cria perímetros de proteção. O monitoramento remoto reduz as visitas de manutenção.",
    applications: [
      "Barreiras perimetrais contra mosquitos em residências e condomínios",
      "Sistemas integrados em campos de golfe e clubes",
      "Contratos de gestão de mosquitos em hotéis e resorts",
      "Programas municipais de prevenção de doenças transmitidas por mosquitos",
    ],
    caseStudy: "MistAway e CoastalMister construíram negócios de US$ 10 milhões em nebulização automatizada de mosquitos. A 100Cooling oferece hardware competitivo com melhores margens para revendedores.",
  },
];

export function getIndustryBySlug(slug: string): Industry | undefined {
  return industries.find((ind) => ind.slug === slug);
}