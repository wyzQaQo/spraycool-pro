export interface ProductSpec {
  label: string;
  value: string;
}

export interface Product {
  slug: string;
  name: string;
  tagline: string;
  category: "pump-station" | "misting-system" | "accessories" | "control" | "datacenter-precooling";
  description: string;
  features: string[];
  specs: ProductSpec[];
  images: string[];
  mainImage: string;
  priceRange: string;
  leadTime: string;
  warranty: string;
  /** GEO: self-contained answer-first sentence (40-60 words). */
  answer_lead: string;
  /** GEO: scenarios rendered as <ul>/<li>. */
  use_cases: { scenario: string; detail: string }[];
  /** GEO: head-to-head table against the incumbent alternative. */
  comparison: {
    ours_label: string;
    alternative_label: string;
    rows: { dimension: string; ours: string; alternative: string }[];
  };
}

export const products: Product[] = [
  {
    slug: "mg-pro-1500",
    name: "MG-PRO 1500 Estação de Bombeamento de Alta Pressão",
    tagline: "Bomba de nebulização industrial de 150 bar com motor controlado por inversor de frequência",
    category: "pump-station",
    description:
      "A MG-PRO 1500 é a nossa estação de bombeamento de alta pressão de referência, projetada para operação contínua 24/7 nos ambientes mais exigentes. Conta com motor de 5,5 kW com inversor de frequência, cabeçote de bomba em aço inoxidável 316L e sistema inteligente de regulação de pressão que mantém a saída constante em mais de 200 conjuntos de bicos.",
    features: [
      "Pressão máxima de operação de 150 bar",
      "Motor com inversor de frequência para controle de velocidade variável com economia de energia",
      "Cabeçote da bomba, válvulas e conexões em aço inoxidável 316L",
      "Gabinete à prova de intempéries IP65 com refrigeração ativa",
      "Sistema integrado de filtragem de água em 5 estágios",
      "Modbus RTU / TCP para integração com SCADA",
      "Proteção automática de desligamento por baixo nível de água",
      "Gabinete com isolamento acústico (< 55 dB)",
    ],
    specs: [
      { label: "Pressão Máxima", value: "150 bar (2.175 PSI)" },
      { label: "Vazão", value: "8-25 L/min (variável)" },
      { label: "Potência do Motor", value: "5,5 kW, 380V trifásico" },
      { label: "Material da Bomba", value: "Aço Inoxidável 316L" },
      { label: "Capacidade de Bicos", value: "Até 200 bicos" },
      { label: "Dimensões", value: "800 x 600 x 1200 mm" },
      { label: "Peso", value: "145 kg" },
      { label: "Nível de Ruído", value: "< 55 dB(A)" },
      { label: "Grau de Proteção", value: "IP65" },
      { label: "Filtragem", value: "5 estágios (50/20/5/1/0,5 mícron)" },
      { label: "Comunicação", value: "Modbus RTU, TCP/IP, 4G opcional" },
      { label: "Temperatura de Operação", value: "-10°C a 55°C" },
    ],
    images: ["/images/products/mg-pro-1500-detail.webp", "/images/products/mg-pro-1500-pump.webp", "/images/industrial/industrial-motor-pump.webp"],
    mainImage: "/images/products/mg-pro-1500-detail.webp",
    priceRange: "US$ 8.500 – US$ 12.000",
    leadTime: "4 a 6 semanas",
    warranty: "5 anos",
    answer_lead:
      "A MG-PRO 1500 é uma estação de bombeamento de alta pressão de 150 bar, dimensionada para operação contínua 24/7. O motor com inversor de frequência de 5,5 kW e o cabeçote em aço inoxidável 316L entregam de 8 a 25 L/min para até 200 bicos de cerâmica, tornando-a a fonte de pressão de instalações de resfriamento de áreas externas, supressão de poeira e controle de mosquitos de até 5.000 m².",
    use_cases: [
      { scenario: "Áreas de piscina de resorts e terraços à beira-mar", detail: "Uma única estação alimenta até 200 bicos em várias zonas, resfriando áreas ao ar livre de restaurantes e de lazer em 8 a 15 °C sem molhar os móveis." },
      { scenario: "Chão de fábrica e armazéns", detail: "A operação contínua mantém a pressão de nebulização 24 horas por dia, reduzindo o estresse térmico nos postos de trabalho em ambientes de até 5.000 m²." },
      { scenario: "Supressão de poeira em obras e mineração", detail: "A bomba de vazão variável sustenta o maior volume de água exigido pelas gotículas grossas de supressão de poeira, mantendo a pressão da linha em 150 bar." },
      { scenario: "Estufas e galpões de criação de animais", detail: "A regulação precisa de pressão mantém as gotículas na faixa de 5 a 15 mícrons necessária para o resfriamento evaporativo, sem encharcar a vegetação ou o piso." },
    ],
    comparison: {
      ours_label: "Estação de bombeamento MG-PRO 1500",
      alternative_label: "Estação de bombeamento com pistão de velocidade fixa",
      rows: [
        { dimension: "Estabilidade de pressão", ours: "Mantém 150 bar em ±1 bar graças ao controle por retorno do inversor de frequência", alternative: "Varia de 10 a 20 bar conforme os bicos abrem e fecham" },
        { dimension: "Consumo em carga parcial", ours: "A velocidade do motor acompanha a demanda; em média 30 a 40% menos consumo na metade da carga", alternative: "Opera a plena velocidade sempre que está ligada" },
        { dimension: "Material do cabeçote", ours: "Aço inoxidável 316L, tolerante a água salina e química", alternative: "Latão ou ferro fundido, que corrói com água dura ou salina" },
        { dimension: "Capacidade de bicos", ours: "Até 200 bicos a partir de uma única unidade", alternative: "Normalmente 40 a 80 bicos antes que a pressão caia" },
        { dimension: "Ciclo de trabalho", ours: "Classificada para uso contínuo 24/7 com desligamento automático por baixo nível de água", alternative: "Serviço intermitente; superaquece em uso contínuo" },
        { dimension: "Ruído", ours: "Abaixo de 55 dB(A) em gabinete com isolamento acústico", alternative: "75 a 85 dB(A) em estrutura aberta" },
        { dimension: "Intervalo de manutenção", ours: "Troca de óleo a cada 2.000 horas de operação com filtragem de 5 estágios", alternative: "Troca de vedações e válvulas a cada 500-800 horas" },
      ],
    },
  },
  {
    slug: "mg-mist-pro-x200",
    name: "MG-MIST PRO X200 Sistema Completo de Nebulização",
    tagline: "Solução de resfriamento externo pronta para instalar com 200 bicos de cerâmica",
    category: "misting-system",
    description:
      "Um pacote completo de sistema de nebulização pronto para instalar, que inclui a bomba MG-PRO 1500, 200 bicos de cerâmica de precisão, 500 metros de tubulação de aço inoxidável de alta pressão e todo o material de fixação. Ideal para restaurantes, resorts e espaços comerciais de médio porte de até 5.000 m².",
    features: [
      "200 bicos de cerâmica anti-entupimento de 0,15 mm",
      "500 m de tubulação HP de aço inoxidável 316L (DE 9,52 mm)",
      "Conexões de compressão de encaixe rápido, sem necessidade de solda",
      "Coletor de válvulas de zona pré-montado (até 8 zonas)",
      "Inclui controlador IoT com programação baseada no clima",
      "Pronto para injeção de repelente botânico contra mosquitos",
      "Suporte de instalação no local disponível",
      "Certificado CE, RoHS, ISO 9001",
    ],
    specs: [
      { label: "Área de Cobertura", value: "Até 5.000 m²" },
      { label: "Número de Bicos", value: "200 (expansível para 400)" },
      { label: "Comprimento da Tubulação", value: "500 m incluídos" },
      { label: "Material da Tubulação", value: "Aço Inoxidável 316L" },
      { label: "Orifício do Bico", value: "0,15 mm de cerâmica" },
      { label: "Tamanho da Gotícula", value: "5-15 mícrons" },
      { label: "Capacidade de Resfriamento", value: "Redução de até 15 °C" },
      { label: "Zonas", value: "8 (expansível para 16)" },
      { label: "Altura de Montagem", value: "2,5 a 6 metros" },
      { label: "Consumo de Água", value: "8-25 L/min" },
      { label: "Potência", value: "380V trifásico, 5,5 kW" },
      { label: "Compatível com Repelente", value: "Sim, com bomba dosadora integrada" },
    ],
    images: ["/images/products/mg-mist-pro-x200-system.webp", "/images/products/mg-mist-pro-x200-kit.webp", "/images/products/mg-nozzle-c150-nozzle.webp"],
    mainImage: "/images/products/mg-mist-pro-x200-system.webp",
    priceRange: "US$ 15.000 – US$ 25.000",
    leadTime: "6 a 8 semanas",
    warranty: "5 anos (bomba), 3 anos (bicos)",
    answer_lead:
      "O MG-MIST PRO X200 é um sistema de nebulização de alta pressão pronto para uso em resfriamento de áreas externas: uma bomba MG-PRO 1500 de 150 bar, 200 bicos de cerâmica de 0,15 mm, 500 m de tubulação de aço inoxidável 316L e um controlador IoT de 8 zonas. Ele resfria até 5.000 m² em 8 a 15 °C sem molhar superfícies e se instala sem solda.",
    use_cases: [
      { scenario: "Terraços e varandas de restaurantes", detail: "As linhas de bicos são fixadas em pérgulas ou toldos existentes e criam uma barreira de resfriamento sobre as mesas sem molhar os clientes." },
      { scenario: "Áreas de piscina e beach clubs de resorts", detail: "Cobre áreas de lazer e bares ao ar livre de até 5.000 m² e mantém os hóspedes fora dos quartos durante o pico do verão." },
      { scenario: "Pátios de hotéis e jardins de eventos", detail: "Oito zonas independentes permitem resfriar apenas as áreas ocupadas e economizar água nos horários de baixa movimentação." },
      { scenario: "Estufas e casas de sombra", detail: "O controle de umidade por zona mantém a faixa ideal de cultivo sem saturar a vegetação." },
      { scenario: "Terraços noturnos com incidência de mosquitos", detail: "Pronto para injeção de repelente com o kit MG-REPEL e programação por zona." },
    ],
    comparison: {
      ours_label: "Sistema MG-MIST PRO X200",
      alternative_label: "Resfriador evaporativo (climatizador)",
      rows: [
        { dimension: "Alcance do resfriamento", ours: "Resfria toda uma área aberta de até 5.000 m²", alternative: "Resfria apenas o ar movimentado num raio de 5 a 10 m do equipamento" },
        { dimension: "Movimentação de ar", ours: "Sem fluxo de ar forçado; a névoa evapora no próprio local", alternative: "Exige mais de 20.000 m³/h de fluxo do ventilador, gerando ruído e correntes de ar" },
        { dimension: "Molhar as superfícies", ours: "Gotículas de 5 a 15 mícrons se evaporam a 0,5-1,5 m do bico", alternative: "Os painéis evaporativos liberam gotículas grossas que molham as superfícies próximas" },
        { dimension: "Instalação", ours: "As linhas são fixadas às estruturas existentes; sem dutos", alternative: "Exige dutos ou tubulações flexíveis" },
        { dimension: "Zoneamento", ours: "8 zonas com programação independente", alternative: "Um único ponto de resfriamento por equipamento" },
        { dimension: "Controle de mosquitos", ours: "Dosagem integrada de repelente botânico", alternative: "Não disponível" },
        { dimension: "Custo operacional", ours: "Uma bomba de 5,5 kW atende toda a área", alternative: "Cada equipamento consome 1,1-2,2 kW para cerca de 150 m²" },
      ],
    },
  },
  {
    slug: "mg-nozzle-c150",
    name: "MG-NOZZLE C150 Conjunto de Bicos de Nebulização de Cerâmica",
    tagline: "Bicos de cerâmica de precisão de 0,15 mm com válvula antigotejamento",
    category: "accessories",
    description:
      "O nosso bico de cerâmica exclusivo com válvula de retenção antigotejamento integrada. O orifício de 0,15 mm perfurado a laser com precisão produz um padrão de névoa consistente de 5 a 15 mícrons. Cada bico é testado individualmente quanto à vazão e acompanha garantia anti-entupimento de 3 anos.",
    features: [
      "Orifício de cerâmica de 0,15 mm perfurado a laser",
      "Válvula antigotejamento integrada com mola",
      "Corpo e conexão de compressão em aço inoxidável 316L",
      "Opções de ângulo de pulverização de 90° ou 180°",
      "Design vedado com anéis O-ring, livre de manutenção",
      "Testado individualmente quanto à vazão e numerado",
      "Tamanhos de orifício intercambiáveis disponíveis (0,1 mm, 0,2 mm, 0,3 mm)",
      "Compatível com todas as tubulações padrão de 9,52 mm DE",
    ],
    specs: [
      { label: "Tamanho do Orifício", value: "0,15 mm (0,1/0,2/0,3 mm disponíveis)" },
      { label: "Material do Corpo", value: "Aço Inoxidável 316L" },
      { label: "Material do Orifício", value: "Cerâmica de Zircônia" },
      { label: "Ângulo de Pulverização", value: "90° ou 180°" },
      { label: "Vazão", value: "0,04-0,06 L/min por bico" },
      { label: "Pressão de Operação", value: "70-150 bar" },
      { label: "Tamanho da Gotícula", value: "5-15 mícrons a 150 bar" },
      { label: "Conexão", value: "Compressão 9,52 mm DE" },
      { label: "Antigotejamento", value: "Válvula de retenção com mola" },
      { label: "Peso", value: "28 g por bico" },
    ],
    images: ["/images/products/mg-nozzle-c150-nozzle.webp", "/images/industrial/rotating-nozzle-head.webp"],
    mainImage: "/images/products/mg-nozzle-c150-nozzle.webp",
    priceRange: "US$ 18 – US$ 35 por bico",
    leadTime: "2 a 3 semanas",
    warranty: "3 anos",
    answer_lead:
      "O MG-NOZZLE C150 é um bico de nebulização em cerâmica de zircônia de 0,15 mm com válvula antigotejamento de mola integrada. Entre 70 e 150 bar, ele produz gotículas de 5 a 15 mícrons a uma vazão de 0,04-0,06 L/min e encaixa em tubulação de compressão padrão de 9,52 mm DE. Cada bico é testado e numerado individualmente, com 3 anos de garantia anti-entupimento.",
    use_cases: [
      { scenario: "Substituição de conjuntos de bicos entupidos", detail: "O passo da rosca é compatível com os bicos padrão de 9,52 mm, então uma linha inteira pode ser trocada sem mexer na tubulação." },
      { scenario: "Linhas de resfriamento de terraços e varandas", detail: "A válvula antigotejamento evita que a água escorra sobre as mesas e os clientes quando a bomba desliga." },
      { scenario: "Linhas de névoa para supressão de poeira", detail: "A câmara de cerâmica resiste à água com alta carga de partículas usada em canteiros de obras sem se desgastar em poucos meses." },
      { scenario: "Controle de umidade em estufas", detail: "A vazão constante por bico permite que os produtores calculem a umidade adicionada em cada zona." },
      { scenario: "Linhas de barreira contra mosquitos", detail: "Compatível com a injeção de repelente do kit MG-REPEL; a cerâmica resiste às formulações botânicas." },
    ],
    comparison: {
      ours_label: "Bico de cerâmica MG-NOZZLE C150",
      alternative_label: "Bico metálico sem válvula antigotejamento",
      rows: [
        { dimension: "Desgaste do orifício", ours: "A zircônia perfurada a laser mantém 0,15 mm por mais de 3 anos", alternative: "O orifício de latão se desgasta e alarga em 6 a 12 meses" },
        { dimension: "Gotejamento ao desligar", ours: "A válvula de retenção com mola fecha no próprio bico", alternative: "A linha escoa e goteja sobre pessoas e superfícies" },
        { dimension: "Resistência a entupimentos", ours: "A câmara de cerâmica resiste à incrustação e pode ser limpa no local", alternative: "A incrustação adere ao metal e obriga à troca da peça" },
        { dimension: "Consistência da gotícula", ours: "5-15 mícrons a 150 bar, com teste de vazão por unidade", alternative: "O tamanho da gotícula varia conforme o orifício se desgasta" },
        { dimension: "Garantia", ours: "3 anos de garantia anti-entupimento", alternative: "Normalmente 6 a 12 meses" },
      ],
    },
  },
  {
    slug: "mg-iot-hub",
    name: "MG-IOT HUB Sistema de Controle Inteligente",
    tagline: "Controle de nebulização conectado à nuvem com otimização climática por IA",
    category: "control",
    description:
      "O MG-IOT HUB traz automação inteligente para o seu sistema de nebulização. Conta com tela de toque industrial de 7 polegadas, acesso a painel na nuvem, programação baseada no clima, controle por zona e otimização opcional com IA, que aprende os padrões de uso para minimizar o consumo de água e energia.",
    features: [
      "Tela de toque industrial IP65 de 7 polegadas",
      "Painel na nuvem acessível de qualquer dispositivo",
      "Integração com API de clima para programação automática",
      "Controle independente de 8 zonas com temporizadores",
      "Modo de otimização por IA (economia de energia e água)",
      "Monitoramento em tempo real de temperatura, umidade e pressão",
      "Notificações push para alertas de manutenção",
      "Registro histórico de dados e exportação (CSV/PDF)",
      "Modbus RTU/TCP para integração com SCADA/BMS",
      "Conectividade 4G de reserva (SIM incluído)",
    ],
    specs: [
      { label: "Tela", value: "7\" tela de toque IPS, 1024x600" },
      { label: "Conectividade", value: "WiFi, Ethernet, 4G LTE" },
      { label: "Protocolos", value: "Modbus RTU/TCP, MQTT, HTTP API" },
      { label: "Controle de Zonas", value: "8 zonas (expansível para 16)" },
      { label: "Sensores", value: "Temperatura, umidade, pressão e vazão" },
      { label: "Plataforma na Nuvem", value: "MG Cloud (hospedada na AWS)" },
      { label: "Alertas", value: "Push, SMS, E-mail" },
      { label: "Exportação de Dados", value: "Relatórios em CSV, PDF" },
      { label: "Proteção", value: "Painel frontal IP65" },
      { label: "Alimentação", value: "24V DC, com opção PoE" },
      { label: "Temperatura de Operação", value: "-20°C a 60°C" },
      { label: "Dimensões", value: "220 x 145 x 45 mm" },
    ],
    images: ["/images/products/mg-iot-hub-controller.webp"],
    mainImage: "/images/products/mg-iot-hub-controller.webp",
    priceRange: "US$ 2.500 – US$ 4.500",
    leadTime: "2 a 4 semanas",
    warranty: "3 anos",
    answer_lead:
      "O MG-IOT HUB é um controlador conectado à nuvem para sistemas de nebulização de alta pressão. Ele programa oito zonas de forma independente, lê sensores de temperatura, umidade, pressão e vazão e ajusta a nebulização com base nas previsões de uma API de clima, com Modbus RTU/TCP e MQTT para integração com SCADA ou BMS e conectividade 4G de reserva.",
    use_cases: [
      { scenario: "Estabelecimentos de hospitalidade com várias zonas", detail: "Opera as zonas de restaurante, piscina e jardim em programações separadas a partir de um único painel, sem empilhar relés de temporizador." },
      { scenario: "Instalações industriais sem supervisão", detail: "Monitora pressão e vazão remotamente e dispara um alerta antes que uma falha derrube toda a instalação." },
      { scenario: "Gestão de consumo de água e energia", detail: "Interrompe os ciclos quando a umidade aumenta ou a temperatura cai, reduzindo o uso de água e de eletricidade." },
      { scenario: "Planejamento de manutenção", detail: "O registro de operação mostra as horas reais de funcionamento e define as datas de troca de filtro e óleo." },
      { scenario: "Controle climático de estufas", detail: "Ajusta a nebulização conforme a temperatura e a umidade medidas para manter a faixa ideal de cultivo." },
    ],
    comparison: {
      ours_label: "Controlador MG-IOT HUB",
      alternative_label: "Controle por temporizador e relé",
      rows: [
        { dimension: "Entradas de programação", ours: "API de clima, sensores em tempo real e horários de ocupação", alternative: "Apenas horários fixos de ligar e desligar" },
        { dimension: "Zonas", ours: "8 zonas, expansíveis para 16, cada uma com programa próprio", alternative: "1 a 2 circuitos por temporizador" },
        { dimension: "Detecção de falhas", ours: "Alertas de pressão baixa, vazão baixa e ausência de fluxo por push, SMS ou e-mail", alternative: "Sem monitoramento; as falhas só aparecem na próxima visita técnica" },
        { dimension: "Acesso remoto", ours: "Painel na nuvem e MQTT/Modbus para SCADA ou BMS", alternative: "Somente painel local" },
        { dimension: "Dados", ours: "Histórico registrado e exportado em CSV/PDF", alternative: "Nenhum" },
        { dimension: "Desperdício de água", ours: "Interrompe os ciclos quando a umidade está acima do ponto de ajuste", alternative: "Funciona independentemente do clima" },
      ],
    },
  },
  {
    slug: "mg-repellent-kit",
    name: "MG-REPEL Kit de Injeção de Repelente contra Mosquitos",
    tagline: "Dosagem automática de repelente botânico para áreas livres de mosquitos",
    category: "accessories",
    description:
      "Integra-se perfeitamente a qualquer sistema de nebulização MG para injetar doses medidas de repelente botânico ou sintético na linha de névoa. Programações configuráveis, dosagem por zona e um reservatório de 20 L de concentrado garantem semanas de operação autônoma. Cria um perímetro de proteção de 6 metros de altura.",
    features: [
      "Bomba dosadora peristáltica de precisão (0,1-10 mL/min)",
      "Reservatório de concentrado em HDPE de 20 L com sensor de nível",
      "Programas de dosagem específicos por zona",
      "Compatível com repelentes botânicos e sintéticos",
      "Alertas automáticos de nível baixo e lembretes de reabastecimento",
      "Prevenção de refluxo e contenção dupla",
      "Integração por conexão rápida com sistemas MG existentes",
      "Concentrados de repelente registrados na EPA disponíveis",
    ],
    specs: [
      { label: "Tipo de Bomba", value: "Peristáltica (dosagem de precisão)" },
      { label: "Faixa de Dosagem", value: "0,1 a 10 mL/min" },
      { label: "Reservatório", value: "20 L em HDPE com sensor de nível" },
      { label: "Altura de Cobertura", value: "Até 6 metros" },
      { label: "Tipos de Repelente", value: "Botânico (piretrina) e sintético" },
      { label: "Alimentação", value: "24V DC a partir da estação de bombeamento MG" },
      { label: "Integração", value: "Plug-and-play com o MG-IOT HUB" },
      { label: "Segurança", value: "Contenção dupla, prevenção de refluxo" },
      { label: "Dimensões", value: "400 x 300 x 500 mm" },
      { label: "Peso (vazio)", value: "8 kg" },
    ],
    images: ["/images/products/mg-repellent-kit.webp", "/images/problems/mosquito-resort-pool.jpg"],
    mainImage: "/images/products/mg-repellent-kit.webp",
    priceRange: "US$ 1.200 – US$ 2.000",
    leadTime: "2 a 3 semanas",
    warranty: "2 anos",
    answer_lead:
      "O kit MG-REPEL injeta repelente botânico ou sintético em doses medidas em uma linha de nebulização de alta pressão existente. Uma bomba peristáltica dosa de 0,1 a 10 mL/min a partir de um reservatório de 20 L, em programações específicas por zona, criando uma barreira de repelente de até 6 m de altura com prevenção de refluxo e contenção dupla.",
    use_cases: [
      { scenario: "Terraços noturnos de resorts e vilas", detail: "Protege as áreas de estar nos horários de pico dos mosquitos, sem necessidade de borrifação manual diária." },
      { scenario: "Áreas de alimentação e bares ao ar livre", detail: "Mantém as mesas ao ar livre livres de mosquitos durante o horário de pico, das 17h às 21h." },
      { scenario: "Áreas de piscina e lounges de jardim", detail: "Dosa pelas linhas de nebulização existentes para cobrir terraços e passagens sem equipamentos adicionais." },
      { scenario: "Jardins de eventos e cerimônias de casamento", detail: "Os operadores podem programar uma dose única antes do evento e voltar ao calendário normal depois." },
      { scenario: "Galpões de criação de animais", detail: "Reduz os insetos voadores ao redor dos animais alojados, com contenção dupla que protege o suprimento de água potável." },
    ],
    comparison: {
      ours_label: "Kit de injeção MG-REPEL",
      alternative_label: "Pulverização manual com mochila costal",
      rows: [
        { dimension: "Aplicação", ours: "Dosa automaticamente a cada ciclo de nebulização", alternative: "Exige um técnico no local a cada aplicação" },
        { dimension: "Altura de cobertura", ours: "A pluma de névoa mantém a barreira em até 6 m de altura", alternative: "A névoa ao nível do chão se dispersa em minutos" },
        { dimension: "Mão de obra", ours: "Reabastecimento a cada 2 a 4 semanas; sem trabalho diário", alternative: "Trabalho diário ou a cada evento" },
        { dimension: "Precisão da dose", ours: "Bomba peristáltica de 0,1 a 10 mL/min, específica por zona", alternative: "Depende do operador" },
        { dimension: "Segurança química", ours: "Circuito fechado com prevenção de refluxo e contenção dupla", alternative: "Exposição do operador durante a mistura e a aplicação" },
        { dimension: "Custo por tratamento", ours: "Somente insumos", alternative: "Insumos mais mão de obra a cada visita" },
      ],
    },
  },
  {
    slug: "mg-industrial-complete",
    name: "MG-INDUSTRIAL Sistema Completo de Resfriamento para Fábricas",
    tagline: "Nebulização de alta resistência para fábricas, armazéns e instalações industriais de até 10.000 m²",
    category: "misting-system",
    description:
      "Projetado para os ambientes industriais mais exigentes. Duas estações de bombeamento MG-PRO 1500 redundantes, 400 bicos de alta resistência, 1.000 metros de tubulação e filtragem de nível industrial. Inclui modo de supressão de poeira e operação em alta temperatura de até 65 °C ambiente.",
    features: [
      "Duas estações de bombeamento redundantes de 150 bar (configuração N+1)",
      "400 bicos de cerâmica de alta resistência com carcaça reforçada",
      "1.000 m de tubulação 316L de nível industrial",
      "Modo de supressão de poeira com opção de gotícula maior",
      "Sistema industrial de tratamento de água em 10 estágios",
      "Operação em alta temperatura, classificada para até 65 °C ambiente",
      "Ciclo de trabalho contínuo 24/7",
      "Integração com SCADA via protocolo OPC UA",
    ],
    specs: [
      { label: "Área de Cobertura", value: "Até 10.000 m²" },
      { label: "Estações de Bombeamento", value: "2x MG-PRO 1500 (N+1 redundante)" },
      { label: "Número de Bicos", value: "400 (expansível para 800)" },
      { label: "Tubulação", value: "1.000 m de aço inoxidável 316L incluídos" },
      { label: "Capacidade de Resfriamento", value: "Redução de até 15 °C" },
      { label: "Supressão de Poeira", value: "Sim, modo dedicado" },
      { label: "Temp. Ambiente Máxima", value: "65°C" },
      { label: "Tratamento de Água", value: "Sistema industrial de 10 estágios" },
      { label: "Potência", value: "2x 380V trifásico, 5,5 kW cada" },
      { label: "Protocolos", value: "Modbus, OPC UA, MQTT" },
      { label: "Ciclo de Trabalho", value: "Classificado para contínuo 24/7" },
      { label: "Instalação", value: "Supervisionada por engenheiro, 2 a 3 semanas" },
    ],
    images: ["/images/products/mg-industrial-factory-mist.webp", "/images/industrial/industrial-motor-pump.webp", "/images/industrial/dust-suppression-site.webp"],
    mainImage: "/images/products/mg-industrial-factory-mist.webp",
    priceRange: "US$ 35.000 – US$ 55.000",
    leadTime: "8 a 12 semanas",
    warranty: "5 anos (bombas), 3 anos (bicos)",
    answer_lead:
      "O sistema MG-INDUSTRIAL é uma instalação de nebulização de 150 bar com duas bombas para resfriar fábricas e armazéns de até 10.000 m². Duas estações MG-PRO 1500 operam em redundância N+1 alimentando 400 bicos de alta resistência e 1.000 m de tubulação 316L, com modo de supressão de poeira e classificação para 65 °C ambiente.",
    use_cases: [
      { scenario: "Chão de fábrica e galpões de montagem", detail: "As linhas de bicos acima dos postos de trabalho reduzem a temperatura do funcionário enquanto o galpão permanece quente." },
      { scenario: "Armazéns e centros logísticos", detail: "Funciona sob tetos altos e cobre os corredores de armazenagem sem dutos que ocupem espaço no piso." },
      { scenario: "Mineração e pátios de carvão", detail: "O modo de supressão de poeira com gotículas grossas fixa a poeira em suspensão nos pontos de movimentação de material." },
      { scenario: "Aciarias e fundições", detail: "A classificação de 65 °C ambiente permite operar próximo a fontes intensas de calor radiante." },
      { scenario: "Grandes estufas e fazendas de criação de animais", detail: "O resfriamento evaporativo com filtragem industrial de 10 estágios protege os bicos em água de poço dura." },
    ],
    comparison: {
      ours_label: "Sistema MG-INDUSTRIAL",
      alternative_label: "Resfriador evaporativo (climatizador)",
      rows: [
        { dimension: "Cobertura", ours: "10.000 m² a partir de uma rede hidráulica de bicos", alternative: "150 a 250 m² por equipamento portátil" },
        { dimension: "Altura do teto", ours: "Funciona sob tetos de até 12 m; bicos montados a 2,5-6 m", alternative: "Exige tetos baixos para atingir o piso" },
        { dimension: "Redundância", ours: "Duas estações em N+1 mantêm a névoa durante a manutenção", alternative: "Unidade única; sem cobertura quando falha" },
        { dimension: "Supressão de poeira", ours: "Modo dedicado de gotícula grossa para poeira em suspensão", alternative: "Não projetado para poeira" },
        { dimension: "Limite de temperatura ambiente", ours: "Classificado para até 65 °C ambiente", alternative: "O desempenho cai acima de 40 °C em ar úmido" },
        { dimension: "Espaço ocupado", ours: "Sala de bombas e linhas elevadas", alternative: "Ocupa área do piso com dutos" },
      ],
    },
  },
  {
    slug: "mg-dc-adiabatic-700",
    name: "MG-DC 700 Skid Adiabático de Pré-Resfriamento para Chillers de Data Center",
    tagline: "Skid de nebulização VFD 70–100 bar que reduz o consumo pico de chillers em 15–28%",
    category: "datacenter-precooling",
    description:
      "Projetado para data centers hyperscale, colocation e corporativos que operam chillers condensados a ar ou dry coolers em climas quentes. O MG-DC 700 atomiza água desmineralizada em gotículas de 5–10 mícrons antes das serpentinas condensadoras, reduzindo a temperatura do ar de entrada em 8–14 °C sem molhar as aletas, evitando desarmes por alta pressão e melhorando o PUE de verão.",
    answer_lead:
      "O MG-DC 700 é um skid de pré-resfriamento adiabático de 70–100 bar com inversor VFD para chillers a ar e dry coolers de data centers. Produz névoa seca de 5–10 mícrons que reduz a temperatura do ar de entrada em 8–14 °C, corta o consumo de pico dos compressores em 15–28% e integra nativamente com BACnet IP e Modbus TCP.",
    features: [
      "Bomba triplex em aço inox 316L de 70–100 bar com inversor VFD (opção redundante N+1)",
      "Evaporação instantânea de 5–10 mícrons sem arraste de gotículas para serpentinas microcanal",
      "Controle psicrométrico dinâmico com sensores de bulbo seco, bulbo úmido e umidade relativa",
      "Integração nativa BACnet IP, Modbus TCP/RTU e contatos secos para DCIM/BMS",
      "Ciclo automático de purga e drenagem alinhado às boas práticas ASHRAE 188",
      "Gabinete insonorizado IP65 em aço inoxidável para coberturas de -10 °C a 55 °C",
      "Zero perda de carga aerodinâmica quando desligado — sem penalidade nos ventiladores no inverno",
      "Teste hidrostático de fábrica a 1,5× a pressão nominal com relatório serializado",
    ],
    specs: [
      { label: "Pressão de Operação", value: "70–100 bar (1.015–1.450 PSI)" },
      { label: "Vazão", value: "6–36 L/min (proporcional VFD)" },
      { label: "Diâmetro de Gotícula (Dv90)", value: "5–10 mícrons" },
      { label: "Capacidade Atendida", value: "500 kW – 6 MW por skid" },
      { label: "Redução do Ar de Entrada", value: "8–14 °C" },
      { label: "Economia de Pico Elétrico", value: "15–28% nos compressores" },
      { label: "Partes Molhadas", value: "Aço inoxidável 316L e pistões cerâmicos" },
      { label: "Qualidade da Água", value: "Osmose RO (< 15 µS/cm)" },
      { label: "Protocolos BMS / DCIM", value: "BACnet IP, Modbus TCP/RTU, SNMP" },
      { label: "Redundância", value: "Bomba dupla N+1 com comutação automática" },
      { label: "Alimentação", value: "380–480V trifásico, 50/60 Hz, 4,0–7,5 kW" },
      { label: "Grau de Proteção", value: "IP65 / NEMA 4X externo" },
    ],
    images: ["/images/products/dc-adiabatic-skid.webp", "/images/products/mg-pro-1500-detail.webp", "/images/products/dc-ro-demin-skid.webp"],
    mainImage: "/images/products/dc-adiabatic-skid.webp",
    priceRange: "US$ 14.500 – US$ 28.000",
    leadTime: "4 a 6 semanas",
    warranty: "5 anos (skid bomba), 3 anos (controle)",
    use_cases: [
      { scenario: "Retrofit de chillers em data centers de IA e colocation", detail: "Elimina perda de capacidade e desarmes por alta pressão em ondas de calor de 40–50 °C sem trocar os chillers." },
      { scenario: "Expansão das horas de free-cooling em dry coolers", detail: "Amplia a operação em economizador em 1.200 a 2.400 horas por ano ao baixar a temperatura de aproximação." },
      { scenario: "Data centers no Brasil e regiões tropicais/áridas", detail: "Entrega alto ganho térmico com consumo de água muito inferior ao de torres de resfriamento abertas." },
    ],
    comparison: {
      ours_label: "Skid Adiabático MG-DC 700",
      alternative_label: "Painéis Evaporativos de Celulose",
      rows: [
        { dimension: "Perda de carga a seco (inverno)", ours: "0 Pa o ano inteiro sem penalizar os ventiladores", alternative: "35–80 Pa contínuos mesmo fora do verão" },
        { dimension: "Troca de mídia e incrustação", ours: "Sem painéis descartáveis; bicos 316L duram 3–5+ anos", alternative: "Troca anual de painéis por poeira, algas e calcário" },
        { dimension: "Eficiência hídrica", ours: "100% evaporado no fluxo de ar, sem purga de bacia", alternative: "Exige recirculação constante e descarte de purga" },
        { dimension: "Higiene e controle de Legionella", ours: "Sem reservatório aberto; purga automática e água RO + UV", alternative: "Bacia úmida aberta que requer dosagem contínua de biocidas" },
      ],
    },
  },
  {
    slug: "mg-dc-coil-manifold-316",
    name: "MG-DC 316L Coletor de Nebulização Inox com Bicos de Rubi para Condensadores",
    tagline: "Coletor modular 316L sem perda de carga para serpentinas de chillers e dry coolers",
    category: "datacenter-precooling",
    description:
      "Coletores modulares em aço inoxidável 316L projetados para condensadores em V e horizontais de data centers. Equipados com bicos antigotejamento com orifício de rubi de 0,10–0,15 mm montados a 400–600 mm a montante das aletas, garantem evaporação integral no fluxo de ar sem incrustação ou obstrução.",
    answer_lead:
      "O coletor MG-DC 316L é um barramento modular em aço inoxidável com bicos antigotejamento de rubi de 0,10–0,15 mm para condensadores de chillers e dry coolers. Oferece pré-resfriamento adiabático uniforme de 5–10 mícrons em 2 a 4 estágios com perda de carga quase nula.",
    features: [
      "Coletores 316L compatíveis com estruturas Trane, York, Carrier, Vertiv e Stulz",
      "Bicos antigotejamento de rubi sintético 0,10 mm ou 0,15 mm sem gotejamento residual",
      "Estagiamento por solenoides (25% / 50% / 75% / 100%) conforme carga térmica",
      "Suportes antivibração de engate rápido sem perfurar coletores do chiller",
      "Válvula de drenagem automática despressuriza e purga a linha em cada parada",
      "Compatível com serpentinas microcanal de alumínio e aletas de cobre",
    ],
    specs: [
      { label: "Material do Coletor", value: "ASTM A269 Inox 316L sem costura (9,52 / 12,7 mm)" },
      { label: "Orifício do Bico", value: "0,10 mm / 0,15 mm Rubi Sintético" },
      { label: "Vazão por Bico", value: "0,025–0,055 L/min a 80 bar" },
      { label: "Pressão Antigotejamento", value: "22 bar válvula Viton" },
      { label: "Estágios de Capacidade", value: "2 a 4 estágios independentes por chiller" },
      { label: "Distância de Montagem", value: "400–600 mm antes da serpentina" },
      { label: "Pressão de Ruptura", value: "350 bar (5.075 PSI)" },
      { label: "Perda de Carga (Desligado)", value: "< 1 Pa" },
    ],
    images: ["/images/products/dc-condenser-manifold.webp", "/images/products/mg-nozzle-c150-nozzle.webp", "/images/industrial/rotating-nozzle-head.webp"],
    mainImage: "/images/products/dc-condenser-manifold.webp",
    priceRange: "US$ 3.200 – US$ 7.800 por chiller",
    leadTime: "2 a 4 semanas",
    warranty: "3 anos",
    use_cases: [
      { scenario: "Chillers de cobertura com serpentinas em V", detail: "Coletores bilaterais acompanham cada face com modulação de 25 a 100%." },
      { scenario: "Dry coolers horizontais para racks de IA com refrigeração líquida", detail: "Mantém a temperatura do laço de água morna dentro do SLA em dias extremos." },
      { scenario: "Instalações litorâneas de alta salinidade", detail: "Construção integral 316L e vedações Viton resistentes a cloretos." },
    ],
    comparison: {
      ours_label: "Coletor MG-DC 316L com Bicos de Rubi",
      alternative_label: "Aspersores de Latão de Baixa Pressão",
      rows: [
        { dimension: "Risco de molhamento e incrustação", ours: "Evaporação completa a 80–100 bar com água RO", alternative: "Gotículas > 60 mícrons encharcam aletas e deixam pó branco" },
        { dimension: "Vida útil do orifício", ours: "Inserto de rubi para mais de 10.000 horas", alternative: "Orifício de latão sofre desgaste em 1–2 temporadas" },
        { dimension: "Modulação de carga", ours: "2–4 estágios independentes por chiller", alternative: "Válvula liga/desliga única gera excesso de umidade" },
      ],
    },
  },
  {
    slug: "mg-dc-ro-demin-400",
    name: "MG-DC RO-400 Skid de Desmineralização RO e Desinfecção UV",
    tagline: "Água desmineralizada < 15 µS/cm com UV 254 nm para pré-resfriamento sem incrustação",
    category: "datacenter-precooling",
    description:
      "A qualidade da água é o principal fator de confiabilidade no pré-resfriamento adiabático de data centers. O MG-DC RO-400 reúne pré-filtração de sedimentos e carvão, membranas de osmose reversa de alta recuperação, sensor de condutividade com desvio automático e desinfecção UV-C 254 nm em um único skid de aço inoxidável.",
    answer_lead:
      "O MG-DC RO-400 é um skid de osmose reversa e desinfecção UV 254 nm dedicado ao pré-resfriamento adiabático de data centers. Reduz a condutividade para abaixo de 15 µS/cm (TDS < 10 ppm) com válvula de desvio automático, protegendo serpentinas microcanal de alumínio contra incrustação mineral.",
    features: [
      "Remove > 98% dos sólidos dissolvidos atingindo < 10 ppm (< 15 µS/cm)",
      "Sensor de condutividade em linha com válvula de desvio automático de proteção",
      "Reator UV-C 254 nm em aço 316L (dose 40 mJ/cm²) para controle microbiológico",
      "Tanque pulmão fechado PEAD de 500–2.000 L com renovação e drenagem automática",
      "Sinais Modbus TCP e BACnet para pressão diferencial e vida útil da lâmpada UV",
      "Conexão direta a montante dos skids de bombeamento MG-DC 700",
    ],
    specs: [
      { label: "Produção de Permeado", value: "400–1.500 L/hora" },
      { label: "Condutividade de Saída", value: "< 15 µS/cm (TDS < 10 ppm)" },
      { label: "Rejeição de Sais", value: "> 98,5% membranas TFC" },
      { label: "Esterilização UV-C", value: "254 nm, 40 mJ/cm² em 316L" },
      { label: "Pré-Filtração", value: "20 µm + carvão + 5 µm + anti-incrustante" },
      { label: "Taxa de Recuperação", value: "65–75%" },
      { label: "Tanque Pulmão", value: "500–2.000 L PEAD fechado" },
      { label: "Alimentação", value: "220–240V / 380V, 1,5–3,0 kW" },
    ],
    images: ["/images/products/dc-ro-demin-skid.webp", "/images/products/dc-adiabatic-skid.webp"],
    mainImage: "/images/products/dc-ro-demin-skid.webp",
    priceRange: "US$ 6.800 – US$ 14.500",
    leadTime: "3 a 5 semanas",
    warranty: "3 anos (skid), 1 ano (membranas e lâmpadas)",
    use_cases: [
      { scenario: "Data centers abastecidos com água dura", detail: "Elimina depósitos brancos de carbonato de cálcio nas aletas microcanal." },
      { scenario: "Conformidade sanitária Tier III / IV", detail: "Armazenamento fechado com UV 254 nm e purga automática suporta planos ASHRAE 188." },
    ],
    comparison: {
      ours_label: "MG-DC RO-400 Desmineralização + UV",
      alternative_label: "Abrandador Convencional de Sal",
      rows: [
        { dimension: "Sólidos dissolvidos totais (TDS)", ours: "Remove > 98% de todos os sais (< 10 ppm)", alternative: "Troca cálcio por sódio e mantém resíduo branco nas aletas" },
        { dimension: "Proteção de garantia da serpentina", ours: "Atende padrões OEM (< 15 µS/cm)", alternative: "Névoa de sais de sódio acelera corrosão em alumínio" },
        { dimension: "Controle microbiológico", ours: "Reator UV-C 254 nm integrado + purga periódica", alternative: "Sem barreira desinfectante" },
      ],
    },
  },
];

export const categories = [
  { key: "all", label: "Todos os Produtos" },
  { key: "datacenter-precooling", label: "Pré-Resfriamento Data Center" },
  { key: "misting-system", label: "Sistemas Completos" },
  { key: "pump-station", label: "Estações de Bombeamento" },
  { key: "control", label: "Sistemas de Controle" },
  { key: "accessories", label: "Acessórios" },
] as const;

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}

export function getProductsByCategory(
  category: Product["category"] | "all"
): Product[] {
  if (category === "all") return products;
  return products.filter((p) => p.category === category);
}