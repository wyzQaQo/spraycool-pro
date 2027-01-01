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
    name: "MG-PRO 1500 Estación de Bombeo de Alta Presión",
    tagline: "Bomba de nebulización industrial de 150 bar con control de motor VFD",
    category: "pump-station",
    description:
      "La MG-PRO 1500 es nuestra estación de bombeo de alta presión insignia, diseñada para funcionamiento continuo 24/7 en los entornos más exigentes. Cuenta con un motor de frecuencia variable de 5.5 kW, cabezal de bomba de acero inoxidable 316L y un sistema inteligente de regulación de presión que mantiene una salida constante en más de 200 conjuntos de boquillas.",
    features: [
      "Presión máxima de funcionamiento de 150 bar",
      "Motor VFD para control de velocidad variable energéticamente eficiente",
      "Cabezal de bomba, válvulas y conexiones de acero inoxidable 316L",
      "Carcasa resistente a la intemperie IP65 con refrigeración activa",
      "Sistema integrado de filtración de agua de 5 etapas",
      "Modbus RTU / TCP para integración SCADA",
      "Protección automática de apagado por bajo nivel de agua",
      "Carcasa con aislamiento acústico (< 55 dB)",
    ],
    specs: [
      { label: "Presión Máxima", value: "150 bar (2,175 PSI)" },
      { label: "Caudal", value: "8-25 L/min (variable)" },
      { label: "Potencia del Motor", value: "5.5 kW, 380V 3-phase" },
      { label: "Material de la Bomba", value: "316L Stainless Steel" },
      { label: "Capacidad de Boquillas", value: "Up to 200 nozzles" },
      { label: "Dimensiones", value: "800 x 600 x 1200 mm" },
      { label: "Peso", value: "145 kg" },
      { label: "Nivel de Ruido", value: "< 55 dB(A)" },
      { label: "Grado de Protección", value: "IP65" },
      { label: "Filtración", value: "5-stage (50/20/5/1/0.5 micron)" },
      { label: "Comunicación", value: "Modbus RTU, TCP/IP, 4G optional" },
      { label: "Temp. de Funcionamiento", value: "-10°C to 55°C" },
    ],
    images: ["/images/products/mg-pro-1500-detail.webp", "/images/products/mg-pro-1500-pump.webp", "/images/industrial/industrial-motor-pump.webp"],
    mainImage: "/images/products/mg-pro-1500-detail.webp",
    priceRange: "$8,500 - $12,000",
    leadTime: "4-6 weeks",
    warranty: "5 years",
    answer_lead:
      "La MG-PRO 1500 es una estación de bombeo de alta presión de 150 bar diseñada para servicio continuo 24/7. Su motor de frecuencia variable de 5,5 kW y su cabezal de acero inoxidable 316L entregan 8-25 L/min a un máximo de 200 boquillas cerámicas, lo que la convierte en la fuente de presión de instalaciones de refrigeración exterior, supresión de polvo y control de mosquitos de hasta 5.000 m².",
    use_cases: [
      { scenario: "Bordes de piscina y terrazas de resort", detail: "Una sola estación alimenta hasta 200 boquillas en varias zonas y enfría comedores y zonas de descanso al aire libre entre 8 y 15 °C sin mojar el mobiliario." },
      { scenario: "Naves industriales y almacenes", detail: "El servicio continuo mantiene la presión de nebulización 24 horas al día y reduce el estrés térmico en los puestos de trabajo de naves de hasta 5.000 m²." },
      { scenario: "Supresión de polvo en obras y minas", detail: "El caudal variable sostiene el mayor volumen de agua que exigen las gotas gruesas de supresión de polvo sin perder los 150 bar de presión de línea." },
      { scenario: "Invernaderos y naves ganaderas", detail: "La regulación precisa de presión mantiene gotas de 5-15 micras, necesarias para refrigerar por evaporación sin empapar follaje ni cama." },
    ],
    comparison: {
      ours_label: "Estación de bombeo MG-PRO 1500",
      alternative_label: "Estación de pistón de velocidad fija",
      rows: [
        { dimension: "Estabilidad de presión", ours: "Mantiene 150 bar con ±1 bar mediante control VFD", alternative: "La presión oscila 10-20 bar al abrir y cerrar boquillas" },
        { dimension: "Consumo con carga parcial", ours: "La velocidad del motor sigue la demanda; 30-40 % menos energía a media carga", alternative: "Funciona a plena velocidad siempre que está encendida" },
        { dimension: "Material del cabezal", ours: "Acero inoxidable 316L, resistente a agua salina y química", alternative: "Latón o hierro fundido, se corroe con agua dura o salina" },
        { dimension: "Capacidad de boquillas", ours: "Hasta 200 boquillas desde una sola unidad", alternative: "Normalmente 40-80 boquillas antes de perder presión" },
        { dimension: "Ciclo de trabajo", ours: "Continuo 24/7 con parada automática por bajo nivel de agua", alternative: "Servicio intermitente; se sobrecalienta en continuo" },
        { dimension: "Ruido", ours: "Menos de 55 dB(A) con carcasa insonorizada", alternative: "75-85 dB(A) en bastidor abierto" },
        { dimension: "Intervalo de mantenimiento", ours: "Cambio de aceite cada 2.000 horas con filtración de 5 etapas", alternative: "Cambio de sellos y válvulas cada 500-800 horas" },
      ],
    },
  },
  {
    slug: "mg-mist-pro-x200",
    name: "MG-MIST PRO X200 Sistema de Nebulización Completo",
    tagline: "Solución de refrigeración exterior lista para usar con 200 boquillas cerámicas",
    category: "misting-system",
    description:
      "Un paquete completo de sistema de nebulización listo para instalar que incluye la bomba MG-PRO 1500, 200 boquillas cerámicas de precisión, 500 metros de tubería de acero inoxidable de alta presión y todo el hardware de montaje. Ideal para restaurantes, resorts y espacios comerciales medianos de hasta 5,000 m².",
    features: [
      "200 boquillas cerámicas antiobstrucción de 0.15 mm",
      "500 m de tubería HP de acero inoxidable 316L (DE 9.52 mm)",
      "Racores de compresión de conexión rápida, sin necesidad de soldadura",
      "Colector de válvulas de zona premontado (hasta 8 zonas)",
      "Incluye controlador IoT con programación basada en el clima",
      "Listo para inyección de repelente botánico contra mosquitos",
      "Soporte de instalación en sitio disponible",
      "Certificado CE, RoHS, ISO 9001",
    ],
    specs: [
      { label: "Área de Cobertura", value: "Up to 5,000 m²" },
      { label: "Número de Boquillas", value: "200 (expandable to 400)" },
      { label: "Longitud de Tubería", value: "500m included" },
      { label: "Material de Tubería", value: "316L Stainless Steel" },
      { label: "Orificio de Boquilla", value: "0.15mm Ceramic" },
      { label: "Tamaño de Gota", value: "5-15 micron" },
      { label: "Capacidad de Refrigeración", value: "Up to 15°C reduction" },
      { label: "Zonas", value: "8 (expandable to 16)" },
      { label: "Altura de Montaje", value: "2.5 - 6 meters" },
      { label: "Consumo de Agua", value: "8-25 L/min" },
      { label: "Potencia", value: "380V 3-phase, 5.5 kW" },
      { label: "Compatible con Repelente", value: "Yes, integrated dosing pump" },
    ],
    images: ["/images/products/mg-mist-pro-x200-system.webp", "/images/products/mg-mist-pro-x200-kit.webp", "/images/products/mg-nozzle-c150-nozzle.webp"],
    mainImage: "/images/products/mg-mist-pro-x200-system.webp",
    priceRange: "$15,000 - $25,000",
    leadTime: "6-8 weeks",
    warranty: "5 years (pump), 3 years (nozzles)",
    answer_lead:
      "El MG-MIST PRO X200 es un sistema de nebulización de alta presión llave en mano para refrigeración exterior: bomba MG-PRO 1500 de 150 bar, 200 boquillas cerámicas de 0,15 mm, 500 m de tubería de acero inoxidable 316L y un controlador IoT de 8 zonas. Enfría hasta 5.000 m² entre 8 y 15 °C sin mojar superficies y se instala sin soldadura.",
    use_cases: [
      { scenario: "Terrazas de restaurantes", detail: "Las líneas de boquillas se fijan a pérgolas o toldos existentes y crean una envolvente fría sobre las mesas sin mojar a los comensales." },
      { scenario: "Piscinas y beach clubs", detail: "Cubre zonas de descanso y bares al aire libre de hasta 5.000 m² y mantiene a los huéspedes fuera de las habitaciones en verano." },
      { scenario: "Patios de hotel y jardines de eventos", detail: "Ocho zonas independientes permiten refrigerar solo las áreas ocupadas y ahorrar agua en las horas de menor afluencia." },
      { scenario: "Invernaderos y umbráculos", detail: "El control de humedad por zonas mantiene el rango óptimo de cultivo sin sobresaturar el follaje." },
      { scenario: "Terrazas con mosquitos al anochecer", detail: "Preparado para inyección de repelente botánico con el kit MG-REPEL y programación por zonas." },
    ],
    comparison: {
      ours_label: "Sistema MG-MIST PRO X200",
      alternative_label: "Enfriador evaporativo (climatizador de aire)",
      rows: [
        { dimension: "Alcance de refrigeración", ours: "Enfría toda una zona abierta de hasta 5.000 m²", alternative: "Solo enfría el aire canalizado a 5-10 m del equipo" },
        { dimension: "Movimiento de aire", ours: "Sin flujo forzado; la niebla se evapora en el lugar", alternative: "Requiere más de 20.000 m³/h de aire; ruidoso y con corrientes" },
        { dimension: "Mojado de superficies", ours: "Gotas de 5-15 micras que se evaporan a 0,5-1,5 m de la boquilla", alternative: "Los paneles húmedos liberan gotas gruesas que mojan lo cercano" },
        { dimension: "Instalación", ours: "Las líneas se fijan a estructuras existentes; sin conductos", alternative: "Requiere conductos o mangueras de distribución" },
        { dimension: "Zonificación", ours: "8 zonas con programación independiente", alternative: "Un único punto de frío por equipo" },
        { dimension: "Control de mosquitos", ours: "Dosificación integrada de repelente botánico", alternative: "No disponible" },
        { dimension: "Consumo eléctrico", ours: "5,5 kW de bomba para toda la superficie", alternative: "Cada equipo consume 1,1-2,2 kW y cubre unos 150 m²" },
      ],
    },
  },
  {
    slug: "mg-nozzle-c150",
    name: "MG-NOZZLE C150 Juego de Boquillas Cerámicas de Nebulización",
    tagline: "Boquillas cerámicas de precisión de 0.15 mm con válvula antigoteo",
    category: "accessories",
    description:
      "Nuestra boquilla cerámica patentada con válvula antirretorno antigoteo integrada. El orificio de 0.15 mm perforado con láser de precisión produce un patrón de niebla consistente de 5-15 micras. Cada boquilla se prueba individualmente en caudal y viene con una garantía antiobstrucción de 3 años.",
    features: [
      "Orificio cerámico perforado con láser de 0.15 mm",
      "Válvula antigoteo integrada con resorte",
      "Cuerpo y racor de compresión de acero inoxidable 316L",
      "Opciones de ángulo de pulverización de 90° o 180°",
      "Diseño sellado con junta tórica, libre de mantenimiento",
      "Probada individualmente en caudal y serializada",
      "Tamaños de orificio intercambiables disponibles (0.1 mm, 0.2 mm, 0.3 mm)",
      "Compatible con todas las tuberías estándar de 9.52 mm DE",
    ],
    specs: [
      { label: "Tamaño del Orificio", value: "0.15mm (0.1/0.2/0.3mm available)" },
      { label: "Material del Cuerpo", value: "316L Stainless Steel" },
      { label: "Material del Orificio", value: "Zirconia Ceramic" },
      { label: "Ángulo de Pulverización", value: "90° or 180°" },
      { label: "Caudal", value: "0.04-0.06 L/min per nozzle" },
      { label: "Presión de Funcionamiento", value: "70-150 bar" },
      { label: "Tamaño de Gota", value: "5-15 micron at 150 bar" },
      { label: "Conexión", value: "9.52mm OD compression" },
      { label: "Antigoteo", value: "Spring-loaded check valve" },
      { label: "Peso", value: "28g per nozzle" },
    ],
    images: ["/images/products/mg-nozzle-c150-nozzle.webp", "/images/industrial/rotating-nozzle-head.webp"],
    mainImage: "/images/products/mg-nozzle-c150-nozzle.webp",
    priceRange: "$18 - $35 per nozzle",
    leadTime: "2-3 weeks",
    warranty: "3 years",
    answer_lead:
      "La MG-NOZZLE C150 es una boquilla de nebulización de cerámica de zirconia de 0,15 mm con válvula antigoteo de resorte integrada. A 70-150 bar produce gotas de 5-15 micras con un caudal de 0,04-0,06 L/min y encaja en tubería estándar de 9,52 mm. Cada boquilla se verifica y numera individualmente, con 3 años de garantía antiatascos.",
    use_cases: [
      { scenario: "Sustituir boquillas obstruidas", detail: "El paso de rosca coincide con las boquillas estándar de 9,52 mm, así que se puede cambiar una línea completa sin modificar la tubería." },
      { scenario: "Líneas de refrigeración de terrazas", detail: "La válvula antigoteo evita que el agua gotee sobre mesas y clientes cuando se detiene la bomba." },
      { scenario: "Líneas de niebla para supresión de polvo", detail: "La cámara cerámica resiste el agua cargada de partículas de las obras sin desgastarse en pocos meses." },
      { scenario: "Control de humedad en invernaderos", detail: "Un caudal constante por boquilla permite calcular la humedad aportada en cada zona." },
      { scenario: "Barreras antimosquitos", detail: "Compatible con la inyección de repelente del kit MG-REPEL; la cerámica resiste las fórmulas botánicas." },
    ],
    comparison: {
      ours_label: "Boquilla cerámica MG-NOZZLE C150",
      alternative_label: "Boquilla metálica sin válvula antigoteo",
      rows: [
        { dimension: "Desgaste del orificio", ours: "La cerámica de zirconia perforada por láser mantiene 0,15 mm más de 3 años", alternative: "El orificio de latón se agranda en 6-12 meses" },
        { dimension: "Goteo al parar", ours: "La válvula de resorte cierra en la propia boquilla", alternative: "El agua drena de la línea y gotea sobre personas y superficies" },
        { dimension: "Resistencia a atascos", ours: "La cámara cerámica resiste la cal y se limpia en sitio", alternative: "La cal se adhiere al metal y obliga a sustituir la pieza" },
        { dimension: "Consistencia de gota", ours: "5-15 micras a 150 bar, verificada por unidad", alternative: "El tamaño de gota cambia a medida que se desgasta" },
        { dimension: "Garantía", ours: "3 años antiatascos", alternative: "Normalmente 6-12 meses" },
      ],
    },
  },
  {
    slug: "mg-iot-hub",
    name: "MG-IOT HUB Sistema de Control Inteligente",
    tagline: "Control de nebulización conectado a la nube con optimización climática IA",
    category: "control",
    description:
      "El MG-IOT HUB aporta automatización inteligente a su sistema de nebulización. Cuenta con una pantalla táctil industrial de 7 pulgadas, acceso al panel de control en la nube, programación basada en el clima, control a nivel de zona y un modo de optimización opcional con IA que aprende patrones de uso para minimizar el consumo de agua y energía.",
    features: [
      "Pantalla táctil industrial IP65 de 7 pulgadas",
      "Panel de control en la nube accesible desde cualquier dispositivo",
      "Integración API meteorológica para programación automática",
      "Control independiente de 8 zonas con temporizadores",
      "Modo de optimización IA (ahorro de energía/agua)",
      "Monitoreo en tiempo real de temperatura, humedad y presión",
      "Notificaciones push para alertas de mantenimiento",
      "Registro y exportación de datos históricos (CSV/PDF)",
      "Modbus RTU/TCP para integración SCADA/BMS",
      "Conectividad de respaldo 4G (SIM incluida)",
    ],
    specs: [
      { label: "Pantalla", value: '7" IPS touchscreen, 1024x600' },
      { label: "Conectividad", value: "WiFi, Ethernet, 4G LTE" },
      { label: "Protocolos", value: "Modbus RTU/TCP, MQTT, HTTP API" },
      { label: "Control de Zonas", value: "8 zones (expandable to 16)" },
      { label: "Sensores", value: "Temperature, humidity, pressure, flow" },
      { label: "Plataforma en la Nube", value: "MG Cloud (AWS hosted)" },
      { label: "Alertas", value: "Push, SMS, Email" },
      { label: "Exportación de Datos", value: "CSV, PDF reports" },
      { label: "Protección", value: "IP65 front panel" },
      { label: "Potencia", value: "24V DC, PoE option" },
      { label: "Temp. de Funcionamiento", value: "-20°C to 60°C" },
      { label: "Dimensiones", value: "220 x 145 x 45 mm" },
    ],
    images: ["/images/products/mg-iot-hub-controller.webp"],
    mainImage: "/images/products/mg-iot-hub-controller.webp",
    priceRange: "$2,500 - $4,500",
    leadTime: "2-4 weeks",
    warranty: "3 years",
    answer_lead:
      "El MG-IOT HUB es un controlador conectado a la nube para sistemas de nebulización de alta presión. Programa ocho zonas de forma independiente, lee sensores de temperatura, humedad, presión y caudal y ajusta la nebulización con previsiones meteorológicas, con Modbus RTU/TCP y MQTT para SCADA o BMS y conectividad 4G de respaldo.",
    use_cases: [
      { scenario: "Instalaciones hosteleras con varias zonas", detail: "Programa por separado la zona del restaurante, la piscina y el jardín desde un solo panel en lugar de multiplicar temporizadores." },
      { scenario: "Sitios industriales sin personal", detail: "Vigila presión y caudal de forma remota y avisa antes de que un fallo detenga toda la instalación." },
      { scenario: "Presupuesto de agua y energía", detail: "Omite ciclos cuando la humedad sube o la temperatura baja, lo que reduce el consumo de agua y electricidad." },
      { scenario: "Planificación de mantenimiento", detail: "El registro de funcionamiento indica las horas reales y fija el cambio de filtros y aceite." },
      { scenario: "Clima de invernadero", detail: "Ajusta la nebulización con la temperatura y la humedad medidas para mantener el rango óptimo de cultivo." },
    ],
    comparison: {
      ours_label: "Controlador MG-IOT HUB",
      alternative_label: "Control por temporizador y relé",
      rows: [
        { dimension: "Entradas de programación", ours: "API meteorológica, sensores en vivo y horarios de ocupación", alternative: "Solo horarios fijos de encendido y apagado" },
        { dimension: "Zonas", ours: "8 zonas ampliables a 16, con programas independientes", alternative: "1-2 circuitos por temporizador" },
        { dimension: "Detección de fallos", ours: "Alertas de baja presión, bajo caudal y falta de caudal por push, SMS o email", alternative: "Sin monitorización; el fallo se descubre en la visita siguiente" },
        { dimension: "Acceso remoto", ours: "Panel en la nube y MQTT/Modbus hacia SCADA/BMS", alternative: "Solo panel local" },
        { dimension: "Datos", ours: "Histórico exportable en CSV/PDF", alternative: "Ninguno" },
        { dimension: "Desperdicio de agua", ours: "Omite ciclos cuando la humedad supera el punto de consigna", alternative: "Funciona sin mirar el tiempo" },
      ],
    },
  },
  {
    slug: "mg-repellent-kit",
    name: "MG-REPEL Kit de Inyección de Repelente contra Mosquitos",
    tagline: "Dosificación automática de repelente botánico para zonas libres de mosquitos",
    category: "accessories",
    description:
      "Se integra perfectamente con cualquier sistema de nebulización MG para inyectar dosis medidas de repelente botánico o sintético en la línea de niebla. Horarios programables, dosificación específica por zona y un depósito de concentrado de 20L proporcionan semanas de funcionamiento autónomo. Crea un perímetro protector de 6 metros de altura.",
    features: [
      "Bomba dosificadora peristáltica de precisión (0.1-10 mL/min)",
      "Depósito de concentrado HDPE de 20L con sensor de nivel",
      "Programas de dosificación específicos por zona",
      "Compatible con repelentes botánicos y sintéticos",
      "Alertas automáticas de nivel bajo y recordatorios de recarga",
      "Prevención de reflujo y doble contención",
      "Integración de conexión rápida con sistemas MG existentes",
      "Concentrados repelentes registrados EPA disponibles",
    ],
    specs: [
      { label: "Tipo de Bomba", value: "Peristaltic (precision dosing)" },
      { label: "Rango de Dosificación", value: "0.1 - 10 mL/min" },
      { label: "Depósito", value: "20L HDPE with level sensor" },
      { label: "Altura de Cobertura", value: "Up to 6 meters" },
      { label: "Tipos de Repelente", value: "Botanical (pyrethrin) & synthetic" },
      { label: "Potencia", value: "24V DC from MG pump station" },
      { label: "Integración", value: "Plug-and-play with MG-IOT HUB" },
      { label: "Seguridad", value: "Double containment, backflow prevention" },
      { label: "Dimensiones", value: "400 x 300 x 500 mm" },
      { label: "Peso (vacío)", value: "8 kg" },
    ],
    images: ["/images/products/mg-repellent-kit.webp", "/images/problems/mosquito-resort-pool.jpg"],
    mainImage: "/images/products/mg-repellent-kit.webp",
    priceRange: "$1,200 - $2,000",
    leadTime: "2-3 weeks",
    warranty: "2 years",
    answer_lead:
      "El kit MG-REPEL inyecta repelente botánico o sintético dosificado en una línea de nebulización de alta presión existente. Una bomba peristáltica dosifica 0,1-10 mL/min desde un depósito de 20 L con programas por zona y crea una barrera repelente de hasta 6 m de altura con prevención de retorno y doble contención.",
    use_cases: [
      { scenario: "Terrazas nocturnas de resorts y villas", detail: "Cubren las veladas en las horas de actividad de los mosquitos sin fumigación manual diaria." },
      { scenario: "Comedores y bares al aire libre", detail: "Mantienen libres de mosquitos las zonas de comedor exterior durante las horas punta, de 17:00 a 21:00." },
      { scenario: "Zonas de piscina y jardín", detail: "Reparten la dosis en las líneas de niebla existentes para cubrir terrazas y pasillos sin equipos adicionales." },
      { scenario: "Jardines de eventos y bodas", detail: "Permiten programar una dosis única antes del evento y volver después al calendario habitual." },
      { scenario: "Naves ganaderas", detail: "Reducen los insectos voladores alrededor del ganado con doble contención que protege el agua de bebida." },
    ],
    comparison: {
      ours_label: "Kit MG-REPEL",
      alternative_label: "Nebulización manual con mochila",
      rows: [
        { dimension: "Aplicación", ours: "Dosifica automáticamente en cada ciclo de niebla", alternative: "Requiere un operario en el sitio cada vez" },
        { dimension: "Altura de cobertura", ours: "La pluma de niebla mantiene la barrera hasta 6 m", alternative: "Niebla a nivel del suelo que se dispersa en minutos" },
        { dimension: "Mano de obra", ours: "Recarga cada 2-4 semanas; sin trabajo diario", alternative: "Trabajo diario o por evento" },
        { dimension: "Precisión de dosis", ours: "Bomba peristáltica de 0,1-10 mL/min por zona", alternative: "Depende del operario" },
        { dimension: "Seguridad química", ours: "Circuito cerrado con prevención de retorno y doble contención", alternative: "Exposición del operario al mezclar y pulverizar" },
        { dimension: "Coste por tratamiento", ours: "Solo consumibles", alternative: "Consumibles más mano de obra en cada visita" },
      ],
    },
  },
  {
    slug: "mg-industrial-complete",
    name: "MG-INDUSTRIAL Sistema Completo de Refrigeración para Fábricas",
    tagline: "Nebulización de alta resistencia para fábricas, almacenes e instalaciones industriales de hasta 10,000 m²",
    category: "misting-system",
    description:
      "Diseñado para los entornos industriales más exigentes. Dos estaciones de bombeo MG-PRO 1500 redundantes, 400 boquillas de alta resistencia, 1,000 metros de tubería y filtración de grado industrial. Incluye modo de supresión de polvo y funcionamiento a alta temperatura hasta 65°C ambiente.",
    features: [
      "Dos estaciones de bombeo redundantes de 150 bar (configuración N+1)",
      "400 boquillas cerámicas de alta resistencia con carcasa reforzada",
      "1,000 m de tubería 316L de grado industrial",
      "Modo de supresión de polvo con opción de gota más grande",
      "Sistema de tratamiento de agua industrial de 10 etapas",
      "Funcionamiento a alta temperatura nominal hasta 65°C ambiente",
      "Ciclo de trabajo continuo 24/7",
      "Integración SCADA con protocolo OPC UA",
    ],
    specs: [
      { label: "Área de Cobertura", value: "Up to 10,000 m²" },
      { label: "Estaciones de Bombeo", value: "2x MG-PRO 1500 (N+1 redundant)" },
      { label: "Número de Boquillas", value: "400 (expandable to 800)" },
      { label: "Tubería", value: "1,000m 316L SS included" },
      { label: "Capacidad de Refrigeración", value: "Up to 15°C reduction" },
      { label: "Supresión de Polvo", value: "Yes, dedicated mode" },
      { label: "Temp. Ambiente Máx.", value: "65°C" },
      { label: "Tratamiento de Agua", value: "10-stage industrial system" },
      { label: "Potencia", value: "2x 380V 3-phase, 5.5 kW each" },
      { label: "Protocolos", value: "Modbus, OPC UA, MQTT" },
      { label: "Ciclo de Trabajo", value: "24/7 continuous rated" },
      { label: "Instalación", value: "Engineer-supervised, 2-3 weeks" },
    ],
    images: ["/images/products/mg-industrial-factory-mist.webp", "/images/industrial/industrial-motor-pump.webp", "/images/industrial/dust-suppression-site.webp"],
    mainImage: "/images/products/mg-industrial-factory-mist.webp",
    priceRange: "$35,000 - $55,000",
    leadTime: "8-12 weeks",
    warranty: "5 years (pumps), 3 years (nozzles)",
    answer_lead:
      "El sistema MG-INDUSTRIAL es una instalación de nebulización de 150 bar con doble bomba para refrigerar fábricas y almacenes de hasta 10.000 m². Dos estaciones MG-PRO 1500 trabajan en redundancia N+1 sobre 400 boquillas reforzadas y 1.000 m de tubería 316L, con modo de supresión de polvo y funcionamiento a 65 °C ambiente.",
    use_cases: [
      { scenario: "Naves de producción y montaje", detail: "Las líneas de boquillas sobre los puestos de trabajo bajan la temperatura del operario mientras la nave sigue caliente." },
      { scenario: "Almacenes y centros logísticos", detail: "Funcionan bajo techos altos y cubren las filas de estanterías sin conductos que ocupen suelo." },
      { scenario: "Minas y parques de carbón", detail: "El modo de supresión de polvo con gota gruesa fija el polvo en los puntos de manipulación." },
      { scenario: "Zonas de acería y fundición", detail: "La clasificación de 65 °C ambiente permite operar cerca de fuentes de calor intenso." },
      { scenario: "Grandes invernaderos y ganadería", detail: "El enfriamiento evaporativo con filtración industrial de 10 etapas protege las boquillas con agua de pozo dura." },
    ],
    comparison: {
      ours_label: "Sistema MG-INDUSTRIAL",
      alternative_label: "Enfriador evaporativo (climatizador de aire)",
      rows: [
        { dimension: "Cobertura", ours: "10.000 m² mediante una red de boquillas", alternative: "150-250 m² por equipo portátil" },
        { dimension: "Altura de techo", ours: "Funciona con techos de 12 m; boquillas a 2,5-6 m", alternative: "Necesita techos bajos para llegar al suelo" },
        { dimension: "Redundancia", ours: "Dos estaciones N+1 mantienen la niebla durante el servicio", alternative: "Equipo único; sin cobertura si falla" },
        { dimension: "Supresión de polvo", ours: "Modo específico de gota gruesa para polvo en suspensión", alternative: "No diseñado para polvo" },
        { dimension: "Límite ambiental", ours: "Homologado hasta 65 °C ambiente", alternative: "El rendimiento cae por encima de 40 °C con aire húmedo" },
        { dimension: "Espacio ocupado", ours: "Sala de bombas y líneas elevadas", alternative: "Ocupa superficie de suelo con conductos" },
      ],
    },
  },
  {
    slug: "mg-dc-adiabatic-700",
    name: "MG-DC 700 Skid Adiabático de Pre-Enfriamiento para Chillers de Data Center",
    tagline: "Skid de nebulización VFD de 70–100 bar que reduce el consumo pico de chillers en 15–28 %",
    category: "datacenter-precooling",
    description:
      "Diseñado para centros de datos de hiperescala, colocation y empresariales que operan chillers enfriados por aire o dry coolers en climas cálidos. El MG-DC 700 atomiza agua desmineralizada en gotas de 5–10 micras delante de las baterías condensadoras, reduciendo la temperatura de bulbo seco de entrada en 8–14 °C sin mojar las aletas, evitando disparos por alta presión y reduciendo el PUE estival.",
    answer_lead:
      "El MG-DC 700 es un skid de preenfriamiento adiabático de 70–100 bar con variador VFD para chillers enfriados por aire y dry coolers de centros de datos. Sus gotas de 5–10 micras de evaporación instantánea reducen el aire de entrada en 8–14 °C, bajan la potencia pico de compresores en 15–28 % y se integran por BACnet IP y Modbus TCP.",
    features: [
      "Bomba triplex de acero inoxidable 316L de 70–100 bar con control VFD (opción redundante N+1)",
      "Evaporación seca de 5–10 micras que evita arrastre de gotas sobre baterías microcanal",
      "Control psicrométrico dinámico según bulbo seco, bulbo húmedo y humedad relativa exterior",
      "Telemetría nativa BACnet IP, Modbus TCP/RTU y contactos secos para DCIM/BMS",
      "Purga automática de líneas y ciclos de drenaje conforme a prácticas ASHRAE 188",
      "Cabina insonorizada IP65 en acero inoxidable apta para cubiertas de -10 °C a 55 °C",
      "Cero caída de presión estática en invierno cuando el sistema está en reposo",
      "Prueba hidrostática en fábrica al 150 % de presión nominal con trazabilidad seriada",
    ],
    specs: [
      { label: "Presión de Trabajo", value: "70–100 bar (1,015–1,450 PSI)" },
      { label: "Caudal", value: "6–36 L/min (VFD proporcional)" },
      { label: "Tamaño de Gota (Dv90)", value: "5–10 micras" },
      { label: "Capacidad de Planta", value: "500 kW – 6 MW por skid" },
      { label: "Descenso de Aire de Entrada", value: "8–14 °C" },
      { label: "Ahorro Eléctrico Pico", value: "15–28 % en compresores" },
      { label: "Metalurgia Húmeda", value: "Acero inoxidable 316L y émbolos cerámicos" },
      { label: "Calidad de Agua Requerida", value: "Ósmosis RO (< 15 µS/cm)" },
      { label: "Protocolos BMS / DCIM", value: "BACnet IP, Modbus TCP/RTU, SNMP" },
      { label: "Redundancia", value: "Bomba dual N+1 con conmutación automática" },
      { label: "Alimentación", value: "380–480V trifásico, 50/60 Hz, 4.0–7.5 kW" },
      { label: "Protección", value: "IP65 / NEMA 4X exterior" },
    ],
    images: ["/images/products/dc-adiabatic-skid.webp", "/images/products/mg-pro-1500-detail.webp", "/images/products/dc-ro-demin-skid.webp"],
    mainImage: "/images/products/dc-adiabatic-skid.webp",
    priceRange: "$14,500 - $28,000",
    leadTime: "4-6 weeks",
    warranty: "5 años (bomba), 3 años (control)",
    use_cases: [
      { scenario: "Modernización de chillers en centros de datos de IA y colocation", detail: "Evita la pérdida de capacidad y disparos por alta presión en olas de calor de 40–50 °C sin sustituir sus chillers." },
      { scenario: "Ampliación de horas de free-cooling en dry coolers", detail: "Añade entre 1,200 y 2,400 horas anuales de operación económica al reducir la temperatura de aproximación." },
      { scenario: "Centros de datos en España, México y zonas áridas", detail: "Aprovecha el amplio salto psicrométrico consumiendo mucha menos agua que las torres evaporativas abiertas." },
    ],
    comparison: {
      ours_label: "Skid Adiabático MG-DC 700",
      alternative_label: "Paneles Adiabáticos de Celulosa",
      rows: [
        { dimension: "Pérdida de carga de aire en seco", ours: "0 Pa todo el año sin penalizar ventiladores", alternative: "35–80 Pa permanentes incluso en invierno" },
        { dimension: "Mantenimiento y ensuciamiento", ours: "Sin paneles desechables; boquillas 316L de 3–5+ años", alternative: "Sustitución anual de paneles por polvo, algas y cal" },
        { dimension: "Uso de agua", ours: "100 % evaporado en el flujo de aire, sin purga de balsa", alternative: "Requiere recirculación continua y purgas de sales" },
        { dimension: "Higiene y control de Legionella", ours: "Sin depósito abierto; purga automática y alimentación RO + UV", alternative: "Balsa húmeda abierta que exige biocidas continuos" },
      ],
    },
  },
  {
    slug: "mg-dc-coil-manifold-316",
    name: "MG-DC 316L Colector de Nebulización con Boquillas de Rubí para Condensadores",
    tagline: "Colector modular 316L sin pérdida de carga para baterías de chillers y dry coolers",
    category: "datacenter-precooling",
    description:
      "Colectores modulares de acero inoxidable 316L diseñados para condensadores en V y horizontales de centros de datos. Sus boquillas antigoteo con orificio de rubí de 0.10–0.15 mm se instalan a 400–600 mm aguas arriba de las aletas para evaporar el 100 % de la niebla en el aire sin obstruir el flujo ni incrustar sales.",
    answer_lead:
      "El colector MG-DC 316L es un sistema modular de acero inoxidable con boquillas antigoteo de rubí de 0.10–0.15 mm para condensadores de chillers y dry coolers. Ofrece enfriamiento adiabático uniforme de 5–10 micras en 2–4 etapas con pérdida de carga casi nula.",
    features: [
      "Colectores 316L adaptables a bastidores Trane, York, Carrier, Vertiv y Stulz",
      "Boquillas antigoteo de rubí sintético de 0.10 mm o 0.15 mm sin goteo residual",
      "Modulación por etapas de 25 % / 50 % / 75 % / 100 % mediante electroválvulas",
      "Soportes antivibración de montaje rápido sin perforar colectores del chiller",
      "Electroválvula de drenaje y despresurización automática en cada parada",
      "Compatible con condensadores microcanal de aluminio y aletas de cobre",
    ],
    specs: [
      { label: "Material del Colector", value: "ASTM A269 316L Sin Costura (9.52 / 12.7 mm)" },
      { label: "Orificio de Boquilla", value: "0.10 mm / 0.15 mm Rubí Sintético" },
      { label: "Caudal por Boquilla", value: "0.025–0.055 L/min a 80 bar" },
      { label: "Presión de Apertura Antigoteo", value: "22 bar válvula Viton" },
      { label: "Etapas de Capacidad", value: "2 a 4 etapas independientes por chiller" },
      { label: "Distancia de Montaje", value: "400–600 mm delante de la batería" },
      { label: "Presión de Rotura", value: "350 bar (5,075 PSI)" },
      { label: "Pérdida de Carga (Apagado)", value: "< 1 Pa" },
    ],
    images: ["/images/products/dc-condenser-manifold.webp", "/images/products/mg-nozzle-c150-nozzle.webp", "/images/industrial/rotating-nozzle-head.webp"],
    mainImage: "/images/products/dc-condenser-manifold.webp",
    priceRange: "$3,200 - $7,800 per chiller",
    leadTime: "2-4 weeks",
    warranty: "3 años",
    use_cases: [
      { scenario: "Chillers de cubierta con baterías en V", detail: "Doble colector perimetral con modulación progresiva del 25 al 100 %." },
      { scenario: "Dry coolers horizontales para refrigeración líquida de racks IA", detail: "Mantiene el circuito de agua templada dentro del SLA en picos térmicos." },
      { scenario: "Emplazamientos costeros de alta salinidad", detail: "Construcción íntegra en 316L y juntas Viton resistentes a cloruros." },
    ],
    comparison: {
      ours_label: "Colector MG-DC 316L con Boquillas de Rubí",
      alternative_label: "Rociadores de Latón de Baja Presión",
      rows: [
        { dimension: "Riesgo de mojado e incrustación", ours: "Evaporación completa a 80–100 bar con agua RO", alternative: "Gotas > 60 micras mojan aletas y generan incrustación blanca" },
        { dimension: "Durabilidad del orificio", ours: "Inserto de rubí para más de 10,000 horas", alternative: "El orificio de latón se desgasta en 1–2 temporadas" },
        { dimension: "Modulación térmica", ours: "2–4 etapas independientes por chiller", alternative: "Válvula todo/nada que sobresatura el condensador" },
      ],
    },
  },
  {
    slug: "mg-dc-ro-demin-400",
    name: "MG-DC RO-400 Skid de Desmineralización RO y Desinfección UV",
    tagline: "Agua desmineralizada < 15 µS/cm con UV 254 nm para preenfriamiento libre de incrustaciones",
    category: "datacenter-precooling",
    description:
      "La química del agua determina la vida útil de los condensadores de aluminio. El MG-DC RO-400 integra prefiltración de sedimentos y carbón, membranas de ósmosis inversa de alta recuperación, sensor de conductividad con desvío automático y esterilizador UV-C de 254 nm en un skid compacto de acero inoxidable.",
    answer_lead:
      "El MG-DC RO-400 es un skid de ósmosis inversa y desinfección UV de 254 nm para sistemas adiabáticos de centros de datos. Reduce la conductividad por debajo de 15 µS/cm (TDS < 10 ppm) con bloqueo automático fuera de rango para proteger las baterías microcanal contra depósitos minerales.",
    features: [
      "Elimina más del 98 % de sólidos disueltos hasta < 10 ppm (< 15 µS/cm)",
      "Sensor de conductividad en línea con válvula de desvío automático",
      "Reactor UV-C 254 nm en acero 316L (dosis 40 mJ/cm²) para control microbiológico",
      "Depósito tampón cerrado HDPE de 500–2,000 L con ciclo automático de renovación",
      "Señales Modbus TCP y BACnet para presión diferencial y horas de lámpara UV",
      "Conexión directa aguas arriba del skid de bombeo MG-DC 700",
    ],
    specs: [
      { label: "Producción de Permeado", value: "400–1,500 L/hora" },
      { label: "Conductividad de Salida", value: "< 15 µS/cm (TDS < 10 ppm)" },
      { label: "Rechazo de Sales", value: "> 98.5 % membranas TFC" },
      { label: "Esterilización UV-C", value: "254 nm, 40 mJ/cm² en 316L" },
      { label: "Prefiltración", value: "20 µm + carbón + 5 µm + antiincrustante" },
      { label: "Tasa de Recuperación", value: "65–75 %" },
      { label: "Depósito Tampón", value: "500–2,000 L HDPE cerrado" },
      { label: "Alimentación", value: "220–240V / 380V, 1.5–3.0 kW" },
    ],
    images: ["/images/products/dc-ro-demin-skid.webp", "/images/products/dc-adiabatic-skid.webp"],
    mainImage: "/images/products/dc-ro-demin-skid.webp",
    priceRange: "$6,800 - $14,500",
    leadTime: "3-5 weeks",
    warranty: "3 años (skid), 1 año (membranas y lámparas)",
    use_cases: [
      { scenario: "Campus de centros de datos con agua municipal dura", detail: "Elimina por completo el polvo mineral blanco en baterías microcanal de alta densidad." },
      { scenario: "Cumplimiento higiénico Tier III / IV", detail: "El tanque cerrado con UV 254 nm y purga programada respalda los planes ASHRAE 188." },
    ],
    comparison: {
      ours_label: "MG-DC RO-400 Desmineralización + UV",
      alternative_label: "Descalcificador de Sal Convencional",
      rows: [
        { dimension: "Sólidos disueltos totales (TDS)", ours: "Retira > 98 % de todas las sales (< 10 ppm)", alternative: "Sustituye calcio por sodio y sigue dejando residuos blancos" },
        { dimension: "Garantía de condensadores", ours: "Cumple requisitos OEM (< 15 µS/cm)", alternative: "Las sales de sodio pueden acelerar la corrosión del aluminio" },
        { dimension: "Control microbiológico", ours: "Reactor UV-C 254 nm integrado + purga periódica", alternative: "Sin barrera desinfectante" },
      ],
    },
  },
];

export const categories = [
  { key: "all", label: "Todos los Productos" },
  { key: "datacenter-precooling", label: "Pre-Enfriamiento Data Center" },
  { key: "misting-system", label: "Sistemas Completos" },
  { key: "pump-station", label: "Estaciones de Bombeo" },
  { key: "control", label: "Sistemas de Control" },
  { key: "accessories", label: "Accesorios" },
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
