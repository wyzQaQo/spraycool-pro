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
  answer_lead?: string;
  use_cases?: { scenario: string; detail: string }[];
  comparison?: {
    ours_label: string;
    alternative_label: string;
    rows: { dimension: string; ours: string; alternative: string }[];
  };
  features: string[];
  specs: ProductSpec[];
  images: string[];
  mainImage: string;
  priceRange: string;
  leadTime: string;
  warranty: string;
}

export const products: Product[] = [
  {
    slug: "mg-pro-1500",
    name: "MG-PRO 1500 High-Pressure Pump Station",
    tagline: "150 bar industrial-grade misting pump with VFD motor control",
    category: "pump-station",
    description:
      "The MG-PRO 1500 is our flagship high-pressure pump station engineered for continuous 24/7 operation in the most demanding environments. Features a 5.5 kW variable frequency drive motor, 316L stainless steel pump head, and intelligent pressure regulation system that maintains consistent output across 200+ nozzle arrays.",
    features: [
      "150 bar max operating pressure",
      "VFD motor for energy-efficient variable speed control",
      "316L stainless steel pump head, valves, and fittings",
      "IP65 weatherproof enclosure with active cooling",
      "Integrated 5-stage water filtration system",
      "Modbus RTU / TCP for SCADA integration",
      "Automatic low-water shutdown protection",
      "Sound-dampened enclosure (< 55 dB)",
    ],
    specs: [
      { label: "Max Pressure", value: "150 bar (2,175 PSI)" },
      { label: "Flow Rate", value: "8-25 L/min (variable)" },
      { label: "Motor Power", value: "5.5 kW, 380V 3-phase" },
      { label: "Pump Material", value: "316L Stainless Steel" },
      { label: "Nozzle Capacity", value: "Up to 200 nozzles" },
      { label: "Dimensions", value: "800 x 600 x 1200 mm" },
      { label: "Weight", value: "145 kg" },
      { label: "Noise Level", value: "< 55 dB(A)" },
      { label: "Protection Rating", value: "IP65" },
      { label: "Filtration", value: "5-stage (50/20/5/1/0.5 micron)" },
      { label: "Communication", value: "Modbus RTU, TCP/IP, 4G optional" },
      { label: "Operating Temp", value: "-10°C to 55°C" },
    ],
    images: ["/images/products/mg-pro-1500-detail.webp", "/images/products/mg-pro-1500-pump.webp", "/images/industrial/industrial-motor-pump.webp"],
    mainImage: "/images/products/mg-pro-1500-detail.webp",
    priceRange: "$8,500 - $12,000",
    leadTime: "4-6 weeks",
    warranty: "5 years",
  },
  {
    slug: "mg-mist-pro-x200",
    name: "MG-MIST PRO X200 Complete Misting System",
    tagline: "Turn-key outdoor cooling solution with 200 ceramic nozzles",
    category: "misting-system",
    description:
      "A complete, ready-to-install misting system package including the MG-PRO 1500 pump, 200 precision ceramic nozzles, 500 meters of high-pressure stainless steel tubing, and all mounting hardware. Ideal for restaurants, resorts, and medium-sized commercial spaces up to 5,000 m².",
    features: [
      "200 x 0.15mm ceramic anti-clog nozzles",
      "500m 316L stainless steel HP tubing (OD 9.52mm)",
      "Quick-connect compression fittings, no welding required",
      "Pre-assembled zone valve manifold (up to 8 zones)",
      "Includes IoT controller with weather-based scheduling",
      "Botanical mosquito repellent injection ready",
      "On-site installation support available",
      "CE, RoHS, ISO 9001 certified",
    ],
    specs: [
      { label: "Coverage Area", value: "Up to 5,000 m²" },
      { label: "Nozzle Count", value: "200 (expandable to 400)" },
      { label: "Tubing Length", value: "500m included" },
      { label: "Tubing Material", value: "316L Stainless Steel" },
      { label: "Nozzle Orifice", value: "0.15mm Ceramic" },
      { label: "Droplet Size", value: "5-15 micron" },
      { label: "Cooling Capacity", value: "Up to 15°C reduction" },
      { label: "Zones", value: "8 (expandable to 16)" },
      { label: "Mounting Height", value: "2.5 - 6 meters" },
      { label: "Water Consumption", value: "8-25 L/min" },
      { label: "Power", value: "380V 3-phase, 5.5 kW" },
      { label: "Repellent Compatible", value: "Yes, integrated dosing pump" },
    ],
    images: ["/images/products/mg-mist-pro-x200-system.webp", "/images/products/mg-mist-pro-x200-kit.webp", "/images/products/mg-nozzle-c150-nozzle.webp"],
    mainImage: "/images/products/mg-mist-pro-x200-system.webp",
    priceRange: "$15,000 - $25,000",
    leadTime: "6-8 weeks",
    warranty: "5 years (pump), 3 years (nozzles)",
  },
  {
    slug: "mg-nozzle-c150",
    name: "MG-NOZZLE C150 Ceramic Misting Nozzle Set",
    tagline: "Precision 0.15mm ceramic orifice nozzles with anti-drip valve",
    category: "accessories",
    description:
      "Our proprietary ceramic nozzle with integrated anti-drip check valve. The 0.15mm precision laser-drilled orifice produces a consistent 5-15 micron mist pattern. Each nozzle is individually flow-tested and comes with a 3-year anti-clog warranty.",
    features: [
      "0.15mm laser-drilled ceramic orifice",
      "Integrated spring-loaded anti-drip valve",
      "316L stainless steel body and compression fitting",
      "90° or 180° spray angle options",
      "O-ring sealed, maintenance-free design",
      "Individually flow-tested and serialized",
      "Interchangeable orifice sizes available (0.1mm, 0.2mm, 0.3mm)",
      "Compatible with all standard 9.52mm OD tubing",
    ],
    specs: [
      { label: "Orifice Size", value: "0.15mm (0.1/0.2/0.3mm available)" },
      { label: "Body Material", value: "316L Stainless Steel" },
      { label: "Orifice Material", value: "Zirconia Ceramic" },
      { label: "Spray Angle", value: "90° or 180°" },
      { label: "Flow Rate", value: "0.04-0.06 L/min per nozzle" },
      { label: "Operating Pressure", value: "70-150 bar" },
      { label: "Droplet Size", value: "5-15 micron at 150 bar" },
      { label: "Connection", value: "9.52mm OD compression" },
      { label: "Anti-Drip", value: "Spring-loaded check valve" },
      { label: "Weight", value: "28g per nozzle" },
    ],
    images: ["/images/products/mg-nozzle-c150-nozzle.webp", "/images/industrial/rotating-nozzle-head.webp"],
    mainImage: "/images/products/mg-nozzle-c150-nozzle.webp",
    priceRange: "$18 - $35 per nozzle",
    leadTime: "2-3 weeks",
    warranty: "3 years",
  },
  {
    slug: "mg-iot-hub",
    name: "MG-IOT HUB Smart Control System",
    tagline: "Cloud-connected misting control with AI weather optimization",
    category: "control",
    description:
      "The MG-IOT HUB brings intelligent automation to your misting system. Features a 7-inch industrial touchscreen, cloud dashboard access, weather-based scheduling, zone-level control, and optional AI-powered optimization that learns usage patterns to minimize water and energy consumption.",
    features: [
      "7-inch IP65 industrial touchscreen display",
      "Cloud dashboard accessible from any device",
      "Weather API integration for automatic scheduling",
      "8-zone independent control with timers",
      "AI optimization mode (energy/water savings)",
      "Real-time temperature, humidity, and pressure monitoring",
      "Push notifications for maintenance alerts",
      "Historical data logging and export (CSV/PDF)",
      "Modbus RTU/TCP for SCADA/BMS integration",
      "4G backup connectivity (SIM included)",
    ],
    specs: [
      { label: "Display", value: "7\" IPS touchscreen, 1024x600" },
      { label: "Connectivity", value: "WiFi, Ethernet, 4G LTE" },
      { label: "Protocols", value: "Modbus RTU/TCP, MQTT, HTTP API" },
      { label: "Zone Control", value: "8 zones (expandable to 16)" },
      { label: "Sensors", value: "Temperature, humidity, pressure, flow" },
      { label: "Cloud Platform", value: "MG Cloud (AWS hosted)" },
      { label: "Alerts", value: "Push, SMS, Email" },
      { label: "Data Export", value: "CSV, PDF reports" },
      { label: "Protection", value: "IP65 front panel" },
      { label: "Power", value: "24V DC, PoE option" },
      { label: "Operating Temp", value: "-20°C to 60°C" },
      { label: "Dimensions", value: "220 x 145 x 45 mm" },
    ],
    images: ["/images/products/mg-iot-hub-controller.webp"],
    mainImage: "/images/products/mg-iot-hub-controller.webp",
    priceRange: "$2,500 - $4,500",
    leadTime: "2-4 weeks",
    warranty: "3 years",
  },
  {
    slug: "mg-repellent-kit",
    name: "MG-REPEL Mosquito Repellent Injection Kit",
    tagline: "Automated botanical repellent dosing for mosquito-free zones",
    category: "accessories",
    description:
      "Integrates seamlessly with any MG misting system to inject measured doses of botanical or synthetic repellent into the mist line. Programmable schedules, zone-specific dosing, and a 20L concentrate reservoir provide weeks of autonomous operation. Creates a 6-meter high protective perimeter.",
    features: [
      "Precision peristaltic dosing pump (0.1-10 mL/min)",
      "20L HDPE concentrate reservoir with level sensor",
      "Zone-specific dosing programs",
      "Compatible with botanical and synthetic repellents",
      "Automatic low-level alerts and refill reminders",
      "Backflow prevention and double containment",
      "Quick-connect integration with existing MG systems",
      "EPA-registered repellent concentrates available",
    ],
    specs: [
      { label: "Pump Type", value: "Peristaltic (precision dosing)" },
      { label: "Dosing Range", value: "0.1 - 10 mL/min" },
      { label: "Reservoir", value: "20L HDPE with level sensor" },
      { label: "Coverage Height", value: "Up to 6 meters" },
      { label: "Repellent Types", value: "Botanical (pyrethrin) & synthetic" },
      { label: "Power", value: "24V DC from MG pump station" },
      { label: "Integration", value: "Plug-and-play with MG-IOT HUB" },
      { label: "Safety", value: "Double containment, backflow prevention" },
      { label: "Dimensions", value: "400 x 300 x 500 mm" },
      { label: "Weight (empty)", value: "8 kg" },
    ],
    images: ["/images/products/mg-repellent-kit.webp", "/images/problems/mosquito-resort-pool.jpg"],
    mainImage: "/images/products/mg-repellent-kit.webp",
    priceRange: "$1,200 - $2,000",
    leadTime: "2-3 weeks",
    warranty: "2 years",
  },
  {
    slug: "mg-industrial-complete",
    name: "MG-INDUSTRIAL Complete Factory Cooling System",
    tagline: "Heavy-duty misting for factories, warehouses, and industrial facilities up to 10,000 m²",
    category: "misting-system",
    description:
      "Designed for the most demanding industrial environments. Dual redundant MG-PRO 1500 pump stations, 400 heavy-duty nozzles, 1,000 meters of tubing, and industrial-grade filtration. Includes dust suppression mode and high-temperature operation up to 65°C ambient.",
    features: [
      "Dual redundant 150 bar pump stations (N+1 configuration)",
      "400 heavy-duty ceramic nozzles with reinforced housing",
      "1,000m industrial-grade 316L tubing",
      "Dust suppression mode with larger droplet option",
      "Industrial 10-stage water treatment system",
      "High-temp operation rated to 65°C ambient",
      "24/7 continuous duty cycle rated",
      "SCADA integration with OPC UA protocol",
    ],
    specs: [
      { label: "Coverage Area", value: "Up to 10,000 m²" },
      { label: "Pump Stations", value: "2x MG-PRO 1500 (N+1 redundant)" },
      { label: "Nozzle Count", value: "400 (expandable to 800)" },
      { label: "Tubing", value: "1,000m 316L SS included" },
      { label: "Cooling Capacity", value: "Up to 15°C reduction" },
      { label: "Dust Suppression", value: "Yes, dedicated mode" },
      { label: "Max Ambient Temp", value: "65°C" },
      { label: "Water Treatment", value: "10-stage industrial system" },
      { label: "Power", value: "2x 380V 3-phase, 5.5 kW each" },
      { label: "Protocols", value: "Modbus, OPC UA, MQTT" },
      { label: "Duty Cycle", value: "24/7 continuous rated" },
      { label: "Installation", value: "Engineer-supervised, 2-3 weeks" },
    ],
    images: ["/images/products/mg-industrial-factory-mist.webp", "/images/industrial/industrial-motor-pump.webp", "/images/industrial/dust-suppression-site.webp"],
    mainImage: "/images/products/mg-industrial-factory-mist.webp",
    priceRange: "$35,000 - $55,000",
    leadTime: "8-12 weeks",
    warranty: "5 years (pumps), 3 years (nozzles)",
  },
  {
    slug: "mg-dc-adiabatic-700",
    name: "MG-DC 700 Data Center Chiller Adiabatic Pre-Cooling Skid",
    tagline: "70–100 bar VFD fogging skid cutting air-cooled chiller peak power by 15–28%",
    category: "datacenter-precooling",
    description:
      "Engineered for hyperscale, colocation, and enterprise data centers running air-cooled chillers or dry coolers in hot ambient climates. The MG-DC 700 atomizes demineralized water into 5–10 micron droplets ahead of condenser coils, dropping entering air dry-bulb temperature by 8–14°C before evaporation completes—preventing coil wetting, eliminating head-pressure trips above 42°C, and lowering summer peak PUE.",
    answer_lead:
      "The MG-DC 700 is a 70–100 bar variable-frequency adiabatic pre-cooling skid for data center air-cooled chillers and dry coolers. Producing 5–10 micron flash-evaporating fog ahead of condenser coils, it reduces intake air temperature by 8–14°C, cuts peak chiller compressor power by 15–28%, and integrates natively with DCIM/BMS via BACnet IP and Modbus TCP.",
    features: [
      "70–100 bar VFD-controlled 316L stainless steel triplex plunger pump (optional N+1 standby)",
      "5–10 micron dry-evaporation misting prevents carryover water droplets on micro-channel coils",
      "Dynamic psychrometric staging based on outdoor dry-bulb, wet-bulb, and relative humidity",
      "Native BACnet IP, Modbus TCP/RTU, and dry-contact alarm telemetry for DCIM/BMS integration",
      "Automatic line purge and UV/drain cycle prevents stagnant water per ASHRAE 188 practices",
      "IP65 sound-attenuated 304/316L enclosure rated for -10°C to 55°C rooftop plant operation",
      "Zero mechanical airflow restriction when inactive—zero static pressure penalty in winter",
      "Factory hydrostatically tested at 1.5x rated pressure with serialized QA test sheets",
    ],
    specs: [
      { label: "Operating Pressure", value: "70–100 bar (1,015–1,450 PSI)" },
      { label: "Flow Capacity", value: "6–36 L/min (VFD proportional)" },
      { label: "Droplet Diameter (Dv90)", value: "5–10 micron (flash evaporation)" },
      { label: "Cooling Load Supported", value: "500 kW – 6 MW chiller plant per skid" },
      { label: "Intake Temp Reduction", value: "8–14°C dry-bulb depression" },
      { label: "Peak Power Savings", value: "15–28% chiller compressor reduction" },
      { label: "Wetted Metallurgy", value: "316L Stainless Steel & ceramic plungers" },
      { label: "Water Quality Required", value: "RO demineralized (< 15 µS/cm)" },
      { label: "BMS / DCIM Protocols", value: "BACnet IP, Modbus TCP/RTU, SNMP" },
      { label: "Redundancy Option", value: "N+1 dual pump with auto failover" },
      { label: "Power Supply", value: "380–480V 3-phase, 50/60 Hz, 4.0–7.5 kW" },
      { label: "Enclosure Rating", value: "IP65 / NEMA 4X outdoor rooftop" },
    ],
    images: ["/images/products/dc-adiabatic-skid.webp", "/images/products/mg-pro-1500-detail.webp", "/images/products/dc-ro-demin-skid.webp"],
    mainImage: "/images/products/dc-adiabatic-skid.webp",
    priceRange: "$14,500 - $28,000",
    leadTime: "4-6 weeks",
    warranty: "5 years (pump skid), 3 years (controls)",
    use_cases: [
      { scenario: "Air-cooled chiller retrofit for AI & colocation data centers", detail: "Eliminates high-head-pressure derating during 40–50°C summer heatwaves without replacing existing rooftop chillers." },
      { scenario: "Dry-cooler free-cooling extension", detail: "Extends annual economizer hours by 1,200–2,400 hours per year by depressing condenser approach temperature." },
      { scenario: "Middle East, Southwest US & Mediterranean mission-critical sites", detail: "Delivers maximum wet-bulb depression in arid and semi-arid climates while consuming far less water than open cooling towers." },
    ],
    comparison: {
      ours_label: "MG-DC 700 High-Pressure Adiabatic Fogging",
      alternative_label: "Wetted Cellulose Adiabatic Pads",
      rows: [
        { dimension: "Static air-pressure drop (dry mode)", ours: "0 Pa (open nozzles, zero fan power penalty year-round)", alternative: "35–80 Pa continuous fan penalty even in winter" },
        { dimension: "Media replacement & fouling", ours: "No pads to replace; 316L nozzles last 3–5+ years with RO water", alternative: "Annual pad replacement due to dust, algae, and mineral buildup" },
        { dimension: "Water efficiency", ours: "100% evaporated in air stream; zero sump bleed-off", alternative: "Requires continuous recirculation & blowdown waste" },
        { dimension: "Hygiene & Legionella control", ours: "No open basin; automatic purge & UV-treated RO feed", alternative: "Open wet media sump requires chemical biocide dosing" },
      ],
    },
  },
  {
    slug: "mg-dc-coil-manifold-316",
    name: "MG-DC 316L Condenser Coil Mist Manifold & Ruby Nozzle Array",
    tagline: "Zero-pressure-drop stainless steel fogging manifold for chiller & dry-cooler coils",
    category: "datacenter-precooling",
    description:
      "Modular 316L stainless steel high-pressure nozzle manifolds engineered specifically for V-bank, flat-bed, and rooftop air-cooled chiller condensers. Precision 0.10–0.15 mm ruby-orifice anti-drip nozzles mount 400–600 mm upwind of condenser fins so every droplet evaporates in the airstream without mineral carry-over or airflow obstruction.",
    answer_lead:
      "The MG-DC 316L Condenser Coil Mist Manifold is a modular stainless steel spray header with 0.10–0.15 mm ruby anti-drip nozzles built for data center chillers and dry coolers. Mounted upwind of condenser coils, it delivers uniform 5–10 micron adiabatic cooling with zero winter static pressure drop and multi-stage zone modulation.",
    features: [
      "Pre-engineered 316L orbital-welded or compression-fit manifolds for Trane, York, Carrier, Vertiv & Stulz frames",
      "0.10 mm and 0.15 mm ruby-orifice anti-drip check valves prevent coil dripping on shutoff",
      "Multi-stage solenoid bank (25% / 50% / 75% / 100% capacity steps) tracks real-time wet-bulb load",
      "Quick-clamp vibration-isolated brackets install without drilling condenser headers",
      "Integrated high-pressure drain solenoid automatically depressurizes and purges lines",
      "Compatible with epoxy-coated, copper-fin, and aluminum micro-channel heat exchangers",
    ],
    specs: [
      { label: "Manifold Material", value: "ASTM A269 316L Seamless SS (9.52 / 12.7 mm)" },
      { label: "Nozzle Orifice", value: "0.10 mm / 0.15 mm Synthetic Ruby" },
      { label: "Flow per Nozzle", value: "0.025–0.055 L/min at 80 bar" },
      { label: "Anti-Drip Cracking Pressure", value: "22 bar spring-loaded Viton check valve" },
      { label: "Capacity Staging", value: "2 to 4 independent solenoid stages per chiller" },
      { label: "Recommended Standoff", value: "400–600 mm upwind of condenser intake" },
      { label: "Burst Pressure Rating", value: "350 bar (5,075 PSI)" },
      { label: "Airflow Penalty (Off)", value: "< 1 Pa (negligible)" },
    ],
    images: ["/images/products/dc-condenser-manifold.webp", "/images/products/mg-nozzle-c150-nozzle.webp", "/images/industrial/rotating-nozzle-head.webp"],
    mainImage: "/images/products/dc-condenser-manifold.webp",
    priceRange: "$3,200 - $7,800 per chiller",
    leadTime: "2-4 weeks",
    warranty: "3 years",
    use_cases: [
      { scenario: "V-coil rooftop air-cooled chillers", detail: "Dual-side manifold headers match each V-bank face with staged 25–100% modulation." },
      { scenario: "Horizontal dry coolers for liquid-cooled AI racks", detail: "Pre-cools intake air beneath high-capacity adiabatic dry coolers to keep warm-water loop temperatures within SLA." },
      { scenario: "Coastal high-salt data center environments", detail: "Full 316L stainless metallurgy and Viton seals resist coastal chloride corrosion." },
    ],
    comparison: {
      ours_label: "MG-DC 316L Ruby Nozzle Manifold",
      alternative_label: "Brass Low-Pressure Coil Sprayers",
      rows: [
        { dimension: "Coil scaling & wetting risk", ours: "Zero coil wetting at 80–100 bar with RO feed", alternative: "Large 60+ micron droplets flood fins and cause white scale" },
        { dimension: "Orifice wear life", ours: "Synthetic ruby insert rated > 10,000 hours", alternative: "Brass orifice erodes within 1–2 seasons" },
        { dimension: "Load modulation", ours: "2–4 independent solenoid stages per chiller", alternative: "Single on/off valve causes over-humidification" },
      ],
    },
  },
  {
    slug: "mg-dc-ro-demin-400",
    name: "MG-DC RO-400 Adiabatic Pre-Cooling Demineralization & UV Skid",
    tagline: "Scale-free < 15 µS/cm RO water treatment with 254 nm UV disinfection for chiller fogging",
    category: "datacenter-precooling",
    description:
      "Water chemistry is the #1 reliability factor in data center adiabatic pre-cooling. The MG-DC RO-400 combines multi-stage sediment and activated carbon pre-filtration, high-recovery reverse osmosis membranes, inline conductivity monitoring, and 254 nm UV-C disinfection on a single stainless steel skid to keep condenser fins completely free of calcium scale and biofilm.",
    answer_lead:
      "The MG-DC RO-400 is a skid-mounted reverse osmosis and 254 nm UV disinfection package engineered for data center adiabatic pre-cooling. By lowering feedwater conductivity below 15 µS/cm (TDS < 10 ppm) with continuous conductivity interlock and automated flush cycles, it protects aluminum micro-channel condenser coils from white mineral scale.",
    features: [
      "Reduces municipal feedwater TDS by > 98% to < 10 ppm (< 15 µS/cm conductivity)",
      "Inline conductivity sensor with automatic divert valve protects chillers from off-spec water",
      "316L stainless steel 254 nm UV-C sterilizer (40 mJ/cm² dose) for microbial control",
      "Integrated 500–2,000 L closed HDPE permeate buffer tank with automated dump/flush cycle",
      "Pre-wired Modbus TCP / BACnet alarm outputs for membrane differential pressure and UV lamp hours",
      "Compact plug-and-play stainless frame connects directly upstream of MG-DC 700 pump skids",
    ],
    specs: [
      { label: "Permeate Output", value: "400–1,500 L/hour (scalable)" },
      { label: "Output Conductivity", value: "< 15 µS/cm (TDS < 10 ppm)" },
      { label: "Salt Rejection", value: "> 98.5% polyamide TFC membranes" },
      { label: "UV-C Sterilization", value: "254 nm, 40 mJ/cm² 316L reactor" },
      { label: "Pre-Filtration", value: "20 µm sediment + carbon + 5 µm + antiscalant" },
      { label: "Recovery Rate", value: "65–75% high-recovery array" },
      { label: "Buffer Tank", value: "500–2,000 L closed UV-shielded HDPE" },
      { label: "Power Supply", value: "220–240V / 380V, 1.5–3.0 kW" },
    ],
    images: ["/images/products/dc-ro-demin-skid.webp", "/images/products/dc-adiabatic-skid.webp"],
    mainImage: "/images/products/dc-ro-demin-skid.webp",
    priceRange: "$6,800 - $14,500",
    leadTime: "3-5 weeks",
    warranty: "3 years (skid), 1 year (consumable membranes/lamps)",
    use_cases: [
      { scenario: "Hard-water urban & desert data center campuses", detail: "Eliminates calcium carbonate dust deposition on high-density micro-channel chiller coils." },
      { scenario: "Mission-critical Tier III / IV hygiene compliance", detail: "Closed permeate storage plus 254 nm UV disinfection and scheduled tank auto-drain support ASHRAE 188 water management plans." },
    ],
    comparison: {
      ours_label: "MG-DC RO-400 Demineralization + UV",
      alternative_label: "Basic Water Softener Only",
      rows: [
        { dimension: "Total Dissolved Solids (TDS)", ours: "Removes > 98% of all dissolved salts (< 10 ppm)", alternative: "Replaces calcium with sodium—still leaves white salt residue on coils" },
        { dimension: "Condenser warranty protection", ours: "Meets OEM coil water-quality guidelines (< 15 µS/cm)", alternative: "Sodium chloride mist can accelerate aluminum fin pitting" },
        { dimension: "Microbial control", ours: "Built-in 254 nm UV-C reactor + auto tank purge", alternative: "No microbial barrier" },
      ],
    },
  },
];

export const categories = [
  { key: "all", label: "All Products" },
  { key: "datacenter-precooling", label: "Data Center Pre-Cooling" },
  { key: "misting-system", label: "Complete Systems" },
  { key: "pump-station", label: "Pump Stations" },
  { key: "control", label: "Control Systems" },
  { key: "accessories", label: "Accessories" },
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
