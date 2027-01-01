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
    name: "MG-PRO 1500 Station de Pompage Haute Pression",
    tagline: "Pompe de brumisation industrielle 150 bar avec contrôle moteur VFD",
    category: "pump-station",
    description:
      "La MG-PRO 1500 est notre station de pompage haute pression phare, conçue pour un fonctionnement continu 24/7 dans les environnements les plus exigeants. Dotée d'un moteur à fréquence variable de 5,5 kW, d'une tête de pompe en acier inoxydable 316L et d'un système intelligent de régulation de pression qui maintient un débit constant sur plus de 200 réseaux de buses.",
    features: [
      "Pression de fonctionnement maximale de 150 bar",
      "Moteur VFD pour un contrôle de vitesse variable économe en énergie",
      "Tête de pompe, vannes et raccords en acier inoxydable 316L",
      "Boîtier étanche IP65 avec refroidissement actif",
      "Système intégré de filtration d'eau à 5 étages",
      "Modbus RTU / TCP pour intégration SCADA",
      "Protection automatique d'arrêt en cas de niveau d'eau bas",
      "Boîtier insonorisé (< 55 dB)",
    ],
    specs: [
      { label: "Pression Max", value: "150 bar (2,175 PSI)" },
      { label: "Débit", value: "8-25 L/min (variable)" },
      { label: "Puissance Moteur", value: "5.5 kW, 380V 3-phase" },
      { label: "Matériau de la Pompe", value: "316L Stainless Steel" },
      { label: "Capacité de Buses", value: "Up to 200 nozzles" },
      { label: "Dimensions", value: "800 x 600 x 1200 mm" },
      { label: "Poids", value: "145 kg" },
      { label: "Niveau Sonore", value: "< 55 dB(A)" },
      { label: "Indice de Protection", value: "IP65" },
      { label: "Filtration", value: "5-stage (50/20/5/1/0.5 micron)" },
      { label: "Communication", value: "Modbus RTU, TCP/IP, 4G optional" },
      { label: "Temp. de Fonctionnement", value: "-10°C to 55°C" },
    ],
    images: ["/images/products/mg-pro-1500-detail.webp", "/images/products/mg-pro-1500-pump.webp", "/images/industrial/industrial-motor-pump.webp"],
    mainImage: "/images/products/mg-pro-1500-detail.webp",
    priceRange: "$8,500 - $12,000",
    leadTime: "4-6 weeks",
    warranty: "5 years",
    answer_lead:
      "La MG-PRO 1500 est une station de pompage haute pression de 150 bar conçue pour un service continu 24/7. Son moteur à fréquence variable de 5,5 kW et sa tête de pompe en inox 316L délivrent 8 à 25 L/min à 200 buses céramiques maximum, ce qui en fait la source de pression des installations de refroidissement extérieur, d'abattage de poussière et de lutte anti-moustiques jusqu'à 5 000 m².",
    use_cases: [
      { scenario: "Plages de piscine et terrasses de resort", detail: "Une seule station alimente jusqu'à 200 buses sur plusieurs zones et rafraîchit les espaces de restauration et de détente en plein air de 8 à 15 °C sans mouiller le mobilier." },
      { scenario: "Ateliers et entrepôts", detail: "Le service continu maintient la pression de brumisation 24 h/24 et réduit le stress thermique aux postes de travail dans des bâtiments jusqu'à 5 000 m²." },
      { scenario: "Abattage de poussière sur chantiers et mines", detail: "Le débit variable fournit le volume d'eau plus élevé exigé par les gouttes grosses sans perdre les 150 bar de pression de ligne." },
      { scenario: "Serres et bâtiments d'élevage", detail: "La régulation précise de pression maintient des gouttes de 5 à 15 microns, nécessaires au refroidissement par évaporation sans détremper le feuillage ni la litière." },
    ],
    comparison: {
      ours_label: "Station MG-PRO 1500",
      alternative_label: "Station à piston à vitesse fixe",
      rows: [
        { dimension: "Stabilité de pression", ours: "Maintient 150 bar à ±1 bar grâce au variateur", alternative: "La pression oscille de 10 à 20 bar à l'ouverture des buses" },
        { dimension: "Consommation à charge partielle", ours: "La vitesse du moteur suit la demande ; 30 à 40 % d'énergie en moins à mi-charge", alternative: "Tourne à pleine vitesse dès la mise sous tension" },
        { dimension: "Matériau de la tête", ours: "Inox 316L, résistant à l'eau salée et aux produits chimiques", alternative: "Laiton ou fonte, corrosion avec eau dure ou saline" },
        { dimension: "Capacité en buses", ours: "Jusqu'à 200 buses sur une seule unité", alternative: "Généralement 40 à 80 buses avant chute de pression" },
        { dimension: "Cycle de service", ours: "Continu 24/7 avec arrêt automatique en manque d'eau", alternative: "Service intermittent ; surchauffe en continu" },
        { dimension: "Bruit", ours: "Moins de 55 dB(A) en coffret insonorisé", alternative: "75 à 85 dB(A) en châssis ouvert" },
        { dimension: "Entretien", ours: "Vidange toutes les 2 000 heures avec filtration 5 étages", alternative: "Remplacement joints et clapets toutes les 500 à 800 heures" },
      ],
    },
  },
  {
    slug: "mg-mist-pro-x200",
    name: "MG-MIST PRO X200 Système de Brumisation Complet",
    tagline: "Solution de refroidissement extérieur clé en main avec 200 buses céramiques",
    category: "misting-system",
    description:
      "Un package complet de système de brumisation prêt à installer comprenant la pompe MG-PRO 1500, 200 buses céramiques de précision, 500 mètres de tuyauterie en acier inoxydable haute pression et toute la quincaillerie de montage. Idéal pour les restaurants, centres de villégiature et espaces commerciaux de taille moyenne jusqu'à 5 000 m².",
    features: [
      "200 buses céramiques anti-colmatage de 0,15 mm",
      "500 m de tuyauterie HP en acier inoxydable 316L (DE 9,52 mm)",
      "Raccords à compression à connexion rapide, sans soudure requise",
      "Collecteur de vannes de zone pré-assemblé (jusqu'à 8 zones)",
      "Contrôleur IoT inclus avec programmation basée sur la météo",
      "Prêt pour l'injection de répulsif botanique contre les moustiques",
      "Assistance à l'installation sur site disponible",
      "Certifié CE, RoHS, ISO 9001",
    ],
    specs: [
      { label: "Zone de Couverture", value: "Up to 5,000 m²" },
      { label: "Nombre de Buses", value: "200 (expandable to 400)" },
      { label: "Longueur de Tuyauterie", value: "500m included" },
      { label: "Matériau de Tuyauterie", value: "316L Stainless Steel" },
      { label: "Orifice de Buse", value: "0.15mm Ceramic" },
      { label: "Taille des Gouttelettes", value: "5-15 micron" },
      { label: "Capacité de Refroidissement", value: "Up to 15°C reduction" },
      { label: "Zones", value: "8 (expandable to 16)" },
      { label: "Hauteur de Montage", value: "2.5 - 6 meters" },
      { label: "Consommation d'Eau", value: "8-25 L/min" },
      { label: "Puissance", value: "380V 3-phase, 5.5 kW" },
      { label: "Compatible Répulsif", value: "Yes, integrated dosing pump" },
    ],
    images: ["/images/products/mg-mist-pro-x200-system.webp", "/images/products/mg-mist-pro-x200-kit.webp", "/images/products/mg-nozzle-c150-nozzle.webp"],
    mainImage: "/images/products/mg-mist-pro-x200-system.webp",
    priceRange: "$15,000 - $25,000",
    leadTime: "6-8 weeks",
    warranty: "5 years (pump), 3 years (nozzles)",
    answer_lead:
      "Le MG-MIST PRO X200 est un système de brumisation haute pression clé en main pour le refroidissement extérieur : pompe MG-PRO 1500 de 150 bar, 200 buses céramiques de 0,15 mm, 500 m de tube inox 316L et un contrôleur IoT 8 zones. Il rafraîchit jusqu'à 5 000 m² de 8 à 15 °C sans mouiller les surfaces et s'installe sans soudure.",
    use_cases: [
      { scenario: "Terrasses de restaurant", detail: "Les lignes de buses se fixent sur les pergolas ou stores existants et créent une enveloppe fraîche au-dessus des tables sans mouiller les clients." },
      { scenario: "Piscines et beach clubs", detail: "Couvre les espaces de détente et les bars en plein air jusqu'à 5 000 m² et garde les clients dehors en été." },
      { scenario: "Patios d'hôtel et jardins d'événements", detail: "Huit zones indépendantes permettent de ne rafraîchir que les espaces occupés et d'économiser l'eau aux heures creuses." },
      { scenario: "Serres et ombrières", detail: "Le pilotage de l'humidité par zone maintient la plage optimale sans saturer le feuillage." },
      { scenario: "Terrasses envahies de moustiques le soir", detail: "Prêt pour l'injection de répulsif botanique avec le kit MG-REPEL et une programmation par zone." },
    ],
    comparison: {
      ours_label: "Système MG-MIST PRO X200",
      alternative_label: "Rafraîchisseur évaporatif (climatiseur d'air)",
      rows: [
        { dimension: "Portée du refroidissement", ours: "Rafraîchit toute une zone ouverte jusqu'à 5 000 m²", alternative: "Ne rafraîchit que l'air gainé à 5-10 m de l'appareil" },
        { dimension: "Mouvement d'air", ours: "Aucun flux forcé ; la brume s'évapore sur place", alternative: "Exige plus de 20 000 m³/h d'air ; bruyant et source de courants d'air" },
        { dimension: "Mouillage des surfaces", ours: "Gouttes de 5 à 15 microns évaporées à 0,5-1,5 m de la buse", alternative: "Les panneaux humides libèrent de grosses gouttes qui mouillent l'entourage" },
        { dimension: "Installation", ours: "Les lignes se fixent aux structures existantes ; pas de gaines", alternative: "Gaines ou manches de distribution nécessaires" },
        { dimension: "Zonage", ours: "8 zones programmables indépendamment", alternative: "Un seul point froid par appareil" },
        { dimension: "Lutte anti-moustiques", ours: "Dosage intégré de répulsif botanique", alternative: "Non disponible" },
        { dimension: "Consommation électrique", ours: "5,5 kW de pompe pour toute la surface", alternative: "Chaque appareil consomme 1,1 à 2,2 kW pour environ 150 m²" },
      ],
    },
  },
  {
    slug: "mg-nozzle-c150",
    name: "MG-NOZZLE C150 Jeu de Buses de Brumisation Céramiques",
    tagline: "Buses céramiques de précision 0,15 mm avec valve anti-goutte",
    category: "accessories",
    description:
      "Notre buse céramique brevetée avec clapet anti-retour anti-goutte intégré. L'orifice de 0,15 mm percé au laser de précision produit un brouillard constant de 5 à 15 microns. Chaque buse est testée individuellement en débit et livrée avec une garantie anti-colmatage de 3 ans.",
    features: [
      "Orifice céramique percé au laser de 0,15 mm",
      "Clapet anti-goutte intégré à ressort",
      "Corps et raccord à compression en acier inoxydable 316L",
      "Options d'angle de pulvérisation 90° ou 180°",
      "Conception étanche avec joint torique, sans entretien",
      "Testée individuellement en débit et numérotée",
      "Tailles d'orifice interchangeables disponibles (0,1 mm, 0,2 mm, 0,3 mm)",
      "Compatible avec toutes les tuyauteries standard DE 9,52 mm",
    ],
    specs: [
      { label: "Taille d'Orifice", value: "0.15mm (0.1/0.2/0.3mm available)" },
      { label: "Matériau du Corps", value: "316L Stainless Steel" },
      { label: "Matériau de l'Orifice", value: "Zirconia Ceramic" },
      { label: "Angle de Pulvérisation", value: "90° or 180°" },
      { label: "Débit", value: "0.04-0.06 L/min per nozzle" },
      { label: "Pression de Fonctionnement", value: "70-150 bar" },
      { label: "Taille des Gouttelettes", value: "5-15 micron at 150 bar" },
      { label: "Raccordement", value: "9.52mm OD compression" },
      { label: "Anti-Goutte", value: "Spring-loaded check valve" },
      { label: "Poids", value: "28g per nozzle" },
    ],
    images: ["/images/products/mg-nozzle-c150-nozzle.webp", "/images/industrial/rotating-nozzle-head.webp"],
    mainImage: "/images/products/mg-nozzle-c150-nozzle.webp",
    priceRange: "$18 - $35 per nozzle",
    leadTime: "2-3 weeks",
    warranty: "3 years",
    answer_lead:
      "La MG-NOZZLE C150 est une buse de brumisation en céramique de zircone de 0,15 mm avec clapet anti-goutte à ressort intégré. Entre 70 et 150 bar, elle produit des gouttes de 5 à 15 microns à 0,04-0,06 L/min et se monte sur tube standard de 9,52 mm. Chaque buse est testée et numérotée, avec 3 ans de garantie anti-bouchage.",
    use_cases: [
      { scenario: "Remplacement de buses bouchées", detail: "Le pas de filetage correspond aux buses standard de 9,52 mm : une rampe entière se remplace sans toucher à la tuyauterie." },
      { scenario: "Lignes de refroidissement de terrasse", detail: "Le clapet anti-goutte évite les coulures sur les tables et les clients à l'arrêt de la pompe." },
      { scenario: "Lignes de brume pour l'abattage de poussière", detail: "La chambre céramique résiste à l'eau chargée des chantiers sans s'user en quelques mois." },
      { scenario: "Régulation de l'humidité en serre", detail: "Un débit constant par buse permet de calculer l'humidité apportée par zone." },
      { scenario: "Barrières anti-moustiques", detail: "Compatible avec l'injection de répulsif du kit MG-REPEL ; la céramique résiste aux formules botaniques." },
    ],
    comparison: {
      ours_label: "Buse céramique MG-NOZZLE C150",
      alternative_label: "Buse métallique sans clapet anti-goutte",
      rows: [
        { dimension: "Usure de l'orifice", ours: "La zircone percée au laser conserve 0,15 mm plus de 3 ans", alternative: "L'orifice laiton s'agrandit en 6 à 12 mois" },
        { dimension: "Goutte à l'arrêt", ours: "Le clapet à ressort ferme au niveau de la buse", alternative: "L'eau s'écoule de la ligne et goutte sur les personnes et les surfaces" },
        { dimension: "Résistance au bouchage", ours: "La chambre céramique résiste au calcaire et se nettoie sur place", alternative: "Le calcaire adhère au métal et impose le remplacement" },
        { dimension: "Constance des gouttes", ours: "5 à 15 microns à 150 bar, testé buse par buse", alternative: "La taille des gouttes dérive avec l'usure" },
        { dimension: "Garantie", ours: "3 ans anti-bouchage", alternative: "Généralement 6 à 12 mois" },
      ],
    },
  },
  {
    slug: "mg-iot-hub",
    name: "MG-IOT HUB Système de Contrôle Intelligent",
    tagline: "Contrôle de brumisation connecté au cloud avec optimisation météo IA",
    category: "control",
    description:
      "Le MG-IOT HUB apporte l'automatisation intelligente à votre système de brumisation. Doté d'un écran tactile industriel de 7 pouces, d'un accès au tableau de bord cloud, d'une programmation basée sur la météo, d'un contrôle au niveau des zones et d'un mode d'optimisation IA optionnel qui apprend les habitudes d'utilisation pour minimiser la consommation d'eau et d'énergie.",
    features: [
      "Écran tactile industriel IP65 de 7 pouces",
      "Tableau de bord cloud accessible depuis n'importe quel appareil",
      "Intégration API météo pour programmation automatique",
      "Contrôle indépendant de 8 zones avec minuteries",
      "Mode d'optimisation IA (économie d'énergie/eau)",
      "Surveillance en temps réel de la température, l'humidité et la pression",
      "Notifications push pour les alertes de maintenance",
      "Enregistrement et export des données historiques (CSV/PDF)",
      "Modbus RTU/TCP pour intégration SCADA/BMS",
      "Connectivité de secours 4G (carte SIM incluse)",
    ],
    specs: [
      { label: "Écran", value: '7" IPS touchscreen, 1024x600' },
      { label: "Connectivité", value: "WiFi, Ethernet, 4G LTE" },
      { label: "Protocoles", value: "Modbus RTU/TCP, MQTT, HTTP API" },
      { label: "Contrôle de Zones", value: "8 zones (expandable to 16)" },
      { label: "Capteurs", value: "Temperature, humidity, pressure, flow" },
      { label: "Plateforme Cloud", value: "MG Cloud (AWS hosted)" },
      { label: "Alertes", value: "Push, SMS, Email" },
      { label: "Export de Données", value: "CSV, PDF reports" },
      { label: "Protection", value: "IP65 front panel" },
      { label: "Puissance", value: "24V DC, PoE option" },
      { label: "Temp. de Fonctionnement", value: "-20°C to 60°C" },
      { label: "Dimensions", value: "220 x 145 x 45 mm" },
    ],
    images: ["/images/products/mg-iot-hub-controller.webp"],
    mainImage: "/images/products/mg-iot-hub-controller.webp",
    priceRange: "$2,500 - $4,500",
    leadTime: "2-4 weeks",
    warranty: "3 years",
    answer_lead:
      "Le MG-IOT HUB est un contrôleur connecté au cloud pour systèmes de brumisation haute pression. Il pilote huit zones indépendamment, lit les sondes de température, d'humidité, de pression et de débit et ajuste la brumisation selon les prévisions météo, avec Modbus RTU/TCP et MQTT vers SCADA ou GTB et une connexion 4G de secours.",
    use_cases: [
      { scenario: "Sites hôteliers multi-zones", detail: "Programme séparément la zone restaurant, la piscine et le jardin depuis un seul pupitre au lieu de multiplier les temporisateurs." },
      { scenario: "Sites industriels sans personnel", detail: "Surveille pression et débit à distance et alerte avant qu'une panne n'arrête toute l'installation." },
      { scenario: "Budget eau et énergie", detail: "Saute des cycles quand l'humidité monte ou que la température baisse, ce qui réduit la consommation d'eau et d'électricité." },
      { scenario: "Planification de la maintenance", detail: "L'historique d'exploitation donne les heures réelles et fixe le remplacement des filtres et de l'huile." },
      { scenario: "Climat de serre", detail: "Ajuste la brumisation selon la température et l'humidité mesurées pour tenir la plage optimale de culture." },
    ],
    comparison: {
      ours_label: "Contrôleur MG-IOT HUB",
      alternative_label: "Commande par temporisateur et relais",
      rows: [
        { dimension: "Entrées de programmation", ours: "API météo, sondes en direct et horaires d'occupation", alternative: "Horaires fixes marche/arrêt uniquement" },
        { dimension: "Zones", ours: "8 zones extensibles à 16, programmées indépendamment", alternative: "1 à 2 circuits par temporisateur" },
        { dimension: "Détection de panne", ours: "Alertes basse pression, bas débit et absence de débit par push, SMS ou e-mail", alternative: "Aucune surveillance ; la panne se découvre à la visite suivante" },
        { dimension: "Accès distant", ours: "Tableau de bord cloud et MQTT/Modbus vers SCADA/GTB", alternative: "Pupitre local seulement" },
        { dimension: "Données", ours: "Historique exportable en CSV/PDF", alternative: "Aucune" },
        { dimension: "Gaspillage d'eau", ours: "Saute les cycles quand l'humidité dépasse la consigne", alternative: "Fonctionne sans tenir compte de la météo" },
      ],
    },
  },
  {
    slug: "mg-repellent-kit",
    name: "MG-REPEL Kit d'Injection de Répulsif Anti-Moustiques",
    tagline: "Dosage automatique de répulsif botanique pour des zones sans moustiques",
    category: "accessories",
    description:
      "S'intègre parfaitement avec tout système de brumisation MG pour injecter des doses mesurées de répulsif botanique ou synthétique dans la ligne de brouillard. Des horaires programmables, un dosage spécifique par zone et un réservoir de concentré de 20L offrent des semaines de fonctionnement autonome. Crée un périmètre protecteur de 6 mètres de hauteur.",
    features: [
      "Pompe doseuse péristaltique de précision (0,1-10 mL/min)",
      "Réservoir de concentré HDPE de 20L avec capteur de niveau",
      "Programmes de dosage spécifiques par zone",
      "Compatible avec les répulsifs botaniques et synthétiques",
      "Alertes automatiques de niveau bas et rappels de recharge",
      "Dispositif anti-refoulement et double confinement",
      "Intégration à connexion rapide avec les systèmes MG existants",
      "Concentrés répulsifs homologués EPA disponibles",
    ],
    specs: [
      { label: "Type de Pompe", value: "Peristaltic (precision dosing)" },
      { label: "Plage de Dosage", value: "0.1 - 10 mL/min" },
      { label: "Réservoir", value: "20L HDPE with level sensor" },
      { label: "Hauteur de Couverture", value: "Up to 6 meters" },
      { label: "Types de Répulsif", value: "Botanical (pyrethrin) & synthetic" },
      { label: "Puissance", value: "24V DC from MG pump station" },
      { label: "Intégration", value: "Plug-and-play with MG-IOT HUB" },
      { label: "Sécurité", value: "Double containment, backflow prevention" },
      { label: "Dimensions", value: "400 x 300 x 500 mm" },
      { label: "Poids (vide)", value: "8 kg" },
    ],
    images: ["/images/products/mg-repellent-kit.webp", "/images/problems/mosquito-resort-pool.jpg"],
    mainImage: "/images/products/mg-repellent-kit.webp",
    priceRange: "$1,200 - $2,000",
    leadTime: "2-3 weeks",
    warranty: "2 years",
    answer_lead:
      "Le kit MG-REPEL injecte un répulsif botanique ou synthétique dosé dans une ligne de brumisation haute pression existante. Une pompe péristaltique dose 0,1 à 10 mL/min depuis un réservoir de 20 L selon des programmes par zone et crée une barrière répulsive jusqu'à 6 m de haut avec anti-retour et double confinement.",
    use_cases: [
      { scenario: "Terrasses du soir de resorts et villas", detail: "Couvrent les soirées aux heures d'activité des moustiques sans pulvérisation manuelle quotidienne." },
      { scenario: "Restaurants et bars en plein air", detail: "Gardent les zones de restauration extérieure sans moustiques aux heures de pointe, de 17 h à 21 h." },
      { scenario: "Espaces piscine et jardin", detail: "Diffusent la dose dans les lignes de brumisation existantes pour couvrir terrasses et allées sans appareil supplémentaire." },
      { scenario: "Jardins d'événements et mariages", detail: "Permettent de programmer une dose unique avant l'événement puis de revenir au calendrier habituel." },
      { scenario: "Bâtiments d'élevage", detail: "Réduisent les insectes volants autour du bétail avec un double confinement qui protège l'eau de boisson." },
    ],
    comparison: {
      ours_label: "Kit MG-REPEL",
      alternative_label: "Nébulisation manuelle au pulvérisateur dorsal",
      rows: [
        { dimension: "Application", ours: "Dose automatiquement à chaque cycle de brume", alternative: "Nécessite un opérateur sur site à chaque fois" },
        { dimension: "Hauteur couverte", ours: "Le panache de brume maintient la barrière jusqu'à 6 m", alternative: "Brouillard au sol dispersé en quelques minutes" },
        { dimension: "Main-d'œuvre", ours: "Recharge toutes les 2 à 4 semaines ; aucun travail quotidien", alternative: "Travail quotidien ou par événement" },
        { dimension: "Précision de dose", ours: "Pompe péristaltique 0,1-10 mL/min par zone", alternative: "Dépend de l'opérateur" },
        { dimension: "Sécurité chimique", ours: "Circuit fermé avec anti-retour et double confinement", alternative: "Exposition de l'opérateur au mélange et à la pulvérisation" },
        { dimension: "Coût par traitement", ours: "Consommables uniquement", alternative: "Consommables plus main-d'œuvre à chaque passage" },
      ],
    },
  },
  {
    slug: "mg-industrial-complete",
    name: "MG-INDUSTRIAL Système Complet de Refroidissement pour Usines",
    tagline: "Brumisation robuste pour usines, entrepôts et installations industrielles jusqu'à 10 000 m²",
    category: "misting-system",
    description:
      "Conçu pour les environnements industriels les plus exigeants. Deux stations de pompage MG-PRO 1500 redondantes, 400 buses robustes, 1 000 mètres de tuyauterie et filtration de qualité industrielle. Inclut un mode suppression de poussière et un fonctionnement à haute température jusqu'à 65°C ambiante.",
    features: [
      "Deux stations de pompage redondantes de 150 bar (configuration N+1)",
      "400 buses céramiques robustes avec boîtier renforcé",
      "1 000 m de tuyauterie 316L de qualité industrielle",
      "Mode suppression de poussière avec option de gouttelettes plus grandes",
      "Système de traitement d'eau industriel à 10 étages",
      "Fonctionnement haute température nominal jusqu'à 65°C ambiante",
      "Cycle de service continu 24/7",
      "Intégration SCADA avec protocole OPC UA",
    ],
    specs: [
      { label: "Zone de Couverture", value: "Up to 10,000 m²" },
      { label: "Stations de Pompage", value: "2x MG-PRO 1500 (N+1 redundant)" },
      { label: "Nombre de Buses", value: "400 (expandable to 800)" },
      { label: "Tuyauterie", value: "1,000m 316L SS included" },
      { label: "Capacité de Refroidissement", value: "Up to 15°C reduction" },
      { label: "Suppression de Poussière", value: "Yes, dedicated mode" },
      { label: "Temp. Ambiante Max", value: "65°C" },
      { label: "Traitement de l'Eau", value: "10-stage industrial system" },
      { label: "Puissance", value: "2x 380V 3-phase, 5.5 kW each" },
      { label: "Protocoles", value: "Modbus, OPC UA, MQTT" },
      { label: "Cycle de Service", value: "24/7 continuous rated" },
      { label: "Installation", value: "Engineer-supervised, 2-3 weeks" },
    ],
    images: ["/images/products/mg-industrial-factory-mist.webp", "/images/industrial/industrial-motor-pump.webp", "/images/industrial/dust-suppression-site.webp"],
    mainImage: "/images/products/mg-industrial-factory-mist.webp",
    priceRange: "$35,000 - $55,000",
    leadTime: "8-12 weeks",
    warranty: "5 years (pumps), 3 years (nozzles)",
    answer_lead:
      "Le système MG-INDUSTRIAL est une installation de brumisation 150 bar à double pompe pour le refroidissement d'usines et d'entrepôts jusqu'à 10 000 m². Deux stations MG-PRO 1500 fonctionnent en redondance N+1 sur 400 buses renforcées et 1 000 m de tube 316L, avec mode abattage de poussière et tenue à 65 °C ambiants.",
    use_cases: [
      { scenario: "Ateliers de production et halls d'assemblage", detail: "Les lignes de buses au-dessus des postes abaissent la température ressentie par les opérateurs alors que le hall reste chaud." },
      { scenario: "Entrepôts et hubs logistiques", detail: "Fonctionnent sous de grandes hauteurs et couvrent les allées de stockage sans gaines au sol." },
      { scenario: "Mines et parcs à charbon", detail: "Le mode abattage à grosses gouttes fixe les poussières aux points de manutention." },
      { scenario: "Aciéries et fonderies", detail: "La tenue à 65 °C ambiants permet d'opérer près des sources de chaleur intense." },
      { scenario: "Grandes serres et élevages", detail: "Le refroidissement évaporatif avec filtration industrielle 10 étages protège les buses avec de l'eau de forage dure." },
    ],
    comparison: {
      ours_label: "Système MG-INDUSTRIAL",
      alternative_label: "Rafraîchisseur évaporatif (climatiseur d'air)",
      rows: [
        { dimension: "Couverture", ours: "10 000 m² via un réseau de buses", alternative: "150 à 250 m² par appareil mobile" },
        { dimension: "Hauteur sous plafond", ours: "Fonctionne sous 12 m ; buses à 2,5-6 m", alternative: "Exige des plafonds bas pour atteindre le sol" },
        { dimension: "Redondance", ours: "Deux stations N+1 maintiennent la brume pendant l'entretien", alternative: "Appareil unique ; plus de couverture en cas de panne" },
        { dimension: "Abattage de poussière", ours: "Mode goutte grosse dédié aux poussières en suspension", alternative: "Non conçu pour la poussière" },
        { dimension: "Limite ambiante", ours: "Homologué jusqu'à 65 °C ambiants", alternative: "Rendement effondré au-delà de 40 °C en air humide" },
        { dimension: "Encombrement", ours: "Local pompes et lignes en hauteur", alternative: "Occupe de la surface au sol avec des gaines" },
      ],
    },
  },
  {
    slug: "mg-dc-adiabatic-700",
    name: "MG-DC 700 Skid Adiabatique de Pré-Refroidissement pour Chillers Data Center",
    tagline: "Skid haute pression 70–100 bar à variateur VFD réduisant la puissance chiller de 15–28 %",
    category: "datacenter-precooling",
    description:
      "Conçu pour les data centers hyperscale, de colocation et d’entreprise équipés de groupes froids à condensation par air ou d’aéroréfrigérants secs. Le MG-DC 700 pulvérise une eau déminéralisée en gouttelettes de 5–10 microns en amont des condenseurs, abaissant la température d’air entrant de 8–14 °C sans mouiller les ailettes et en réduisant le PUE lors des pics estivaux.",
    answer_lead:
      "Le MG-DC 700 est un skid de pré-refroidissement adiabatique 70–100 bar à variateur VFD destiné aux chillers à air et dry coolers de data centers. Il génère un brouillard sec de 5–10 microns abaissant l’air d’entrée de 8–14 °C, réduisant la puissance des compresseurs de 15–28 % avec intégration BACnet IP et Modbus TCP.",
    features: [
      "Pompe triplex inox 316L 70–100 bar pilotée par variateur VFD (redondance N+1 en option)",
      "Évaporation flash de 5–10 microns empêchant tout mouillage des batteries micro-canaux",
      "Régulation psychrométrique dynamique selon bulbe sec, bulbe humide et hygrométrie",
      "Protocoles natifs BACnet IP, Modbus TCP/RTU et contacts secs pour GTB / DCIM",
      "Purge automatique des rampes et vidange programmée conformes aux bonnes pratiques ASHRAE 188",
      "Armoire insonorisée IP65 en inox conçue pour toitures techniques de -10 °C à 55 °C",
      "Aucune perte de charge aéraulique à l’arrêt : zéro surconsommation ventilateur en hiver",
      "Essai hydrostatique en usine à 1,5× la pression nominale avec rapport de contrôle sérialisé",
    ],
    specs: [
      { label: "Pression de Service", value: "70–100 bar (1 015–1 450 PSI)" },
      { label: "Débit", value: "6–36 L/min (proportionnel VFD)" },
      { label: "Taille des Gouttelettes (Dv90)", value: "5–10 microns" },
      { label: "Puissance Frigorifique Couverte", value: "500 kW – 6 MW par skid" },
      { label: "Abaissement Air Entrant", value: "8–14 °C" },
      { label: "Gain de Puissance Pointe", value: "15–28 % sur compresseurs" },
      { label: "Matériaux Mouillés", value: "Acier inoxydable 316L et pistons céramique" },
      { label: "Qualité d’Eau Requise", value: "Eau osmosée RO (< 15 µS/cm)" },
      { label: "Protocoles GTB / DCIM", value: "BACnet IP, Modbus TCP/RTU, SNMP" },
      { label: "Redondance", value: "Double pompe N+1 à bascule automatique" },
      { label: "Alimentation", value: "380–480V triphasé, 50/60 Hz, 4,0–7,5 kW" },
      { label: "Indice de Protection", value: "IP65 / NEMA 4X toiture" },
    ],
    images: ["/images/products/dc-adiabatic-skid.webp", "/images/products/mg-pro-1500-detail.webp", "/images/products/dc-ro-demin-skid.webp"],
    mainImage: "/images/products/dc-adiabatic-skid.webp",
    priceRange: "$14,500 - $28,000",
    leadTime: "4-6 weeks",
    warranty: "5 ans (skid pompe), 3 ans (contrôle)",
    use_cases: [
      { scenario: "Rétrofit de groupes froids de data centers IA et colocation", detail: "Supprime les déclenchements haute pression lors des canicules à 40–48 °C sans remplacer vos chillers existants." },
      { scenario: "Extension du free-cooling sur aéroréfrigérants secs", detail: "Ajoute 1 200 à 2 400 heures annuelles de fonctionnement en économiseur en abaissant l’approche thermique." },
      { scenario: "Sites critiques en Europe du Sud, Afrique du Nord et Moyen-Orient", detail: "Maximise le refroidissement évaporatif tout en consommant nettement moins d’eau que les tours aéroréfrigérantes ouvertes." },
    ],
    comparison: {
      ours_label: "Brumisation Adiabatique MG-DC 700",
      alternative_label: "Médias Adiabatiques en Cellulose",
      rows: [
        { dimension: "Perte de charge à sec (hiver)", ours: "0 Pa toute l’année, aucune surconsommation des ventilateurs", alternative: "35–80 Pa permanents même hors saison chaude" },
        { dimension: "Entretien et colmatage", ours: "Aucun média consommable ; buses inox 316L durables 3–5+ ans", alternative: "Remplacement annuel des médias encrassés par poussières et tartre" },
        { dimension: "Efficacité hydrique", ours: "100 % évaporé dans le flux d’air, zéro purge de bac", alternative: "Recirculation continue avec déconcentration d’eau perdue" },
        { dimension: "Hygiène et risque Légionelle", ours: "Aucun bac ouvert ; purge automatique et eau RO traitée UV", alternative: "Bac humide exposé nécessitant un traitement biocide continu" },
      ],
    },
  },
  {
    slug: "mg-dc-coil-manifold-316",
    name: "MG-DC 316L Rampe de Brumisation Inox et Buses Rubis pour Condenseurs",
    tagline: "Collecteur modulaire 316L sans perte de charge pour batteries de chillers et dry coolers",
    category: "datacenter-precooling",
    description:
      "Rampes modulaires haute pression en acier inoxydable 316L conçues pour les condenseurs en V et horizontaux des data centers. Les buses anti-goutte à orifice rubis de 0,10–0,15 mm s’installent à 400–600 mm en amont des ailettes afin d’évaporer intégralement le brouillard dans la veine d’air sans entartrage ni restriction aéraulique.",
    answer_lead:
      "La rampe MG-DC 316L est un collecteur inox modulaire équipé de buses anti-goutte rubis 0,10–0,15 mm pour condenseurs de chillers et dry coolers. Elle assure un pré-refroidissement adiabatique homogène de 5–10 microns sur 2 à 4 étages sans perte de charge hivernale.",
    features: [
      "Collecteurs inox 316L pré-dimensionnés pour châssis Trane, York, Carrier, Vertiv et Stulz",
      "Buses anti-goutte à orifice rubis synthétique 0,10 mm ou 0,15 mm",
      "Étagement par électrovannes (25 % / 50 % / 75 % / 100 %) selon la charge thermique",
      "Fixations rapides anti-vibratiles posées sans percer les collecteurs frigorifiques",
      "Électrovanne de décharge automatique vidangeant les lignes à chaque arrêt",
      "Compatible avec condenseurs micro-canaux aluminium et batteries cuivre/aluminium",
    ],
    specs: [
      { label: "Matériau de la Rampe", value: "ASTM A269 Inox 316L sans soudure (9,52 / 12,7 mm)" },
      { label: "Orifice de Buse", value: "0,10 mm / 0,15 mm Rubis Synthétique" },
      { label: "Débit par Buse", value: "0,025–0,055 L/min à 80 bar" },
      { label: "Tarage Anti-Goutte", value: "22 bar clapet Viton" },
      { label: "Étages de Modulation", value: "2 à 4 étages indépendants par chiller" },
      { label: "Distance d’Implantation", value: "400–600 mm en amont du condenseur" },
      { label: "Pression d’Éclatement", value: "350 bar (5 075 PSI)" },
      { label: "Perte de Charge (Arrêt)", value: "< 1 Pa" },
    ],
    images: ["/images/products/dc-condenser-manifold.webp", "/images/products/mg-nozzle-c150-nozzle.webp", "/images/industrial/rotating-nozzle-head.webp"],
    mainImage: "/images/products/dc-condenser-manifold.webp",
    priceRange: "$3,200 - $7,800 per chiller",
    leadTime: "2-4 weeks",
    warranty: "3 ans",
    use_cases: [
      { scenario: "Chillers en toiture à batteries en V", detail: "Rampes bilatérales adaptées à chaque face avec modulation de 25 à 100 %." },
      { scenario: "Dry coolers horizontaux pour baies IA refroidies par liquide", detail: "Maintient la boucle d’eau tiède dans les tolérances SLA lors des pics de chaleur." },
      { scenario: "Sites côtiers exposés aux embruns salins", detail: "Construction intégrale inox 316L et joints Viton haute résistance aux chlorures." },
    ],
    comparison: {
      ours_label: "Rampe MG-DC 316L Buses Rubis",
      alternative_label: "Pulvérisateurs Laiton Basse Pression",
      rows: [
        { dimension: "Risque de mouillage et d’entartrage", ours: "Évaporation totale à 80–100 bar avec eau RO", alternative: "Gouttes > 60 microns mouillant les ailettes avec dépôts blancs" },
        { dimension: "Durée de vie de l’orifice", ours: "Insert rubis certifié > 10 000 heures", alternative: "Érosion du laiton en 1 à 2 saisons" },
        { dimension: "Régulation de charge", ours: "2 à 4 étages indépendants par chiller", alternative: "Vanne tout-ou-rien provoquant une sur-humidification" },
      ],
    },
  },
  {
    slug: "mg-dc-ro-demin-400",
    name: "MG-DC RO-400 Skid de Déminéralisation RO et Désinfection UV",
    tagline: "Eau osmosée < 15 µS/cm avec réacteur UV 254 nm pour brumisation sans entartrage",
    category: "datacenter-precooling",
    description:
      "La qualité de l’eau conditionne directement la longévité des batteries de condenseurs en aluminium. Le skid MG-DC RO-400 réunit préfiltration sédiments/charbon, membranes d’osmose inverse à haut rendement, contrôle continu de conductivité avec vanne de dérivation et stérilisation UV-C 254 nm sur un châssis inox compact.",
    answer_lead:
      "Le MG-DC RO-400 est un skid d’osmose inverse et de désinfection UV 254 nm dédié au pré-refroidissement adiabatique de data centers. En abaissant la conductivité sous 15 µS/cm (TDS < 10 ppm) avec sécurité de dérivation, il protège durablement les condenseurs micro-canaux contre le tartre minéral.",
    features: [
      "Élimine > 98 % des sels dissous pour atteindre < 10 ppm (< 15 µS/cm)",
      "Sonde de conductivité en ligne avec vanne de dérivation automatique de sécurité",
      "Réacteur UV-C 254 nm en inox 316L (dose 40 mJ/cm²) contre la prolifération microbienne",
      "Cuve tampon fermée PEHD de 500–2 000 L avec cycle automatique de renouvellement",
      "Sorties d’alarme Modbus TCP et BACnet (pression différentielle, durée lampe UV)",
      "Raccordement direct en amont des skids haute pression MG-DC 700",
    ],
    specs: [
      { label: "Débit de Perméat", value: "400–1 500 L/heure" },
      { label: "Conductivité en Sortie", value: "< 15 µS/cm (TDS < 10 ppm)" },
      { label: "Rejet Salin", value: "> 98,5 % membranes TFC" },
      { label: "Stérilisation UV-C", value: "254 nm, 40 mJ/cm² inox 316L" },
      { label: "Préfiltration", value: "20 µm + charbon + 5 µm + séquestrant" },
      { label: "Taux de Conversion", value: "65–75 %" },
      { label: "Cuve Tampon", value: "500–2 000 L PEHD fermée" },
      { label: "Alimentation", value: "220–240V / 380V, 1,5–3,0 kW" },
    ],
    images: ["/images/products/dc-ro-demin-skid.webp", "/images/products/dc-adiabatic-skid.webp"],
    mainImage: "/images/products/dc-ro-demin-skid.webp",
    priceRange: "$6,800 - $14,500",
    leadTime: "3-5 weeks",
    warranty: "3 ans (skid), 1 an (membranes et lampes)",
    use_cases: [
      { scenario: "Campus data centers alimentés en eau calcaire", detail: "Supprime tout dépôt minéral blanc sur les ailettes micro-canaux haute densité." },
      { scenario: "Conformité hygiène Tier III / IV", detail: "Le stockage fermé associé à l’UV 254 nm et aux purges programmées s’intègre aux plans ASHRAE 188." },
    ],
    comparison: {
      ours_label: "MG-DC RO-400 Déminéralisation + UV",
      alternative_label: "Adoucisseur au Sel Seul",
      rows: [
        { dimension: "Sels dissous totaux (TDS)", ours: "Élimine > 98 % de tous les sels (< 10 ppm)", alternative: "Remplace le calcium par du sodium et laisse des dépôts salins" },
        { dimension: "Protection garantie condenseur", ours: "Conforme aux exigences constructeurs (< 15 µS/cm)", alternative: "Les sels de sodium favorisent la corrosion par piqûres de l’aluminium" },
        { dimension: "Maîtrise microbiologique", ours: "Réacteur UV-C 254 nm intégré + renouvellement automatique", alternative: "Aucune barrière désinfectante" },
      ],
    },
  },
];

export const categories = [
  { key: "all", label: "Tous les Produits" },
  { key: "datacenter-precooling", label: "Pré-Refroidissement Data Center" },
  { key: "misting-system", label: "Systèmes Complets" },
  { key: "pump-station", label: "Stations de Pompage" },
  { key: "control", label: "Systèmes de Contrôle" },
  { key: "accessories", label: "Accessoires" },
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
