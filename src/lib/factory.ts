export interface FactoryData {
  name: string;
  location: string;
  founded: number;
  totalArea: number;
  employees: number;
  productionLines: number;
  certifications: string[];
  manufacturingCapabilities: string[];
  qualityControlSteps: string[];
  galleryImages: string[];
}

export const factory: FactoryData = {
  name: "100Cooling Manufacturing Center",
  location: "Shenzhen, Guangdong, China",
  founded: 2008,
  totalArea: 8000,
  employees: 120,
  productionLines: 6,
  certifications: [
    "ISO 9001:2015 Quality Management System",
    "ISO 14001:2015 Environmental Management",
    "CE Marking (EU Compliance)",
    "RoHS Directive 2011/65/EU",
    "IP65 Ingress Protection (Pump Enclosures)",
  ],
  manufacturingCapabilities: [
    "CNC precision machining — multi-axis machining cells for 316L stainless steel pump housings, manifold blocks, and custom fittings",
    "High-pressure pump assembly — dedicated positive-displacement triplex plunger pump lines rated 70–150 bar with torque verification and leak testing",
    "Nozzle manufacturing — laser-drilled 0.10–0.30 mm ceramic and ruby orifice production with in-line flow calibration",
    "Stainless-steel manifold fabrication — 316L tube cutting, orbital welding, and compression fitting assemblies rated up to 350 bar burst",
    "Control cabinet assembly — IP65 VFD, PLC, and BACnet/Modbus telemetry panels for industrial and data center adiabatic cooling",
    "Water treatment skids — reverse osmosis demineralization and 254 nm UV-C disinfection frames assembled and wet-tested before shipment",
  ],
  qualityControlSteps: [
    "Incoming Material Inspection — All 316L stainless steel, ceramic, and Viton seal batches verified against mill test reports before machining.",
    "First-Article Inspection (FAI) — Dimensional and functional inspection on the first unit of every batch under ISO 9001 quality procedures.",
    "Hydrostatic Pressure Testing — 100% of pump manifolds and high-pressure assemblies pressure-tested at 1.5x rated working pressure with serialized logs.",
    "Nozzle Flow Calibration — Individual orifice flow verification and spray-pattern inspection across rated operating pressure.",
    "Electrical Safety & BMS Simulation — Insulation resistance, ground-bond, and BACnet/Modbus telemetry checks on every control panel.",
    "Continuous Run-In Test — Assembled pump skids undergo continuous load run-in with thermal and vibration checks prior to export crating.",
  ],
  galleryImages: [
    "/images/factory/factory-exterior.webp",
    "/images/factory/cnc-machining-cell.webp",
    "/images/factory/pump-assembly-line.webp",
    "/images/factory/hydrostatic-test-bay.webp",
    "/images/factory/environmental-chamber.webp",
    "/images/factory/warehouse-shipping.webp",
  ],
};
