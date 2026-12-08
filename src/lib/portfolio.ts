import categories from "@/assets/municipal-categories.asset.json";
import navigation from "@/assets/municipal-navigation.asset.json";
import layers from "@/assets/municipal-layers.asset.json";
import { surveyGallery } from "@/lib/survey-gallery";
import { terrainGallery } from "@/lib/terrain-gallery";

export const contact = {
  email: "ondrej.novy01@gmail.com",
  phone: "+420 773 654 801",
  github: "https://github.com/virtualka-bolatice",
  linkedin: "https://www.linkedin.com/in/ondrej-novy01/",
};

export const liveMapUrl = "https://mapa.geodetak.cz";
export const appsHubUrl = "https://mapa.geodetak.cz";

export const mapGallery = [
  { label: "Navigation & data", url: navigation.url },
  { label: "Categories & symbols", url: categories.url },
  { label: "Layers & events", url: layers.url },
];

export const projects = [
  {
    id: "municipal",
    number: "01",
    category: "WEB CARTOGRAPHY · MASTER’S THESIS",
    title: "Interactive Municipal Map of Bolatice",
    description:
      "From spatial datasets to a readable, multi-layer municipal map. Built around real places and everyday navigation.",
    tags: ["QGIS", "Leaflet.js", "IS DMVS", "Vector / Raster"],
    period: "FEB — APR 2026",
    challenge:
      "Bring municipal points of interest, technical-map data and base maps together in a useful, readable web GIS.",
    approach:
      "Prepare and validate data in QGIS, establish a consistent symbol system and order vector and raster layers for clarity across zoom levels.",
    tools:
      "QGIS, Leaflet.js, IS DMVS, HTML, CSS and JavaScript. Category filtering, location tools, navigation and interactive layer controls.",
    status: "Completed master’s thesis project",
    gallery: mapGallery,
  },
  {
    id: "terrain",
    number: "02",
    category: "3D TERRAIN · ENVIRONMENT DESIGN",
    title: "3D Terrain & Symbolic Realism",
    description:
      "Large-scale landscapes shaped through heightmaps, legible landforms, biome transitions and a consistent visual hierarchy.",
    tags: ["WorldPainter", "Heightmaps", "3D Relief", "Color Hierarchy"],
    period: "5+ YEARS · FREELANCE",
    challenge:
      "Design custom terrains up to 10k × 10k that feel natural while remaining visually clear and useful for the client’s environment.",
    approach:
      "Combine procedural and manual heightmap modelling with deliberate elevation hierarchy, readable ridgelines and coherent biome transitions.",
    tools:
      "WorldPainter, heightmap workflows, terrain sculpting and iterative client feedback. Clients include Archaic.gg (2025).",
    status: "Delivered terrains · live on Archaic.gg (2025)",
    gallery: terrainGallery,
  },
  {
    id: "surveying",
    number: "03",
    category: "SURVEYING · SPATIAL DATA",
    title: "Surveying & Spatial Data Processing",
    description:
      "Point clouds, photogrammetry and digital technical maps turned into accurate, practical deliverables.",
    tags: ["Laser Scanning", "Photogrammetry", "DTM", "CAD"],
    period: "2018 — 2026",
    challenge:
      "Turn raw measurements and 3D data into accurate technical deliverables, held to strict standards of precision.",
    approach:
      "Process laser scanning point clouds and photogrammetric data into digital technical maps, prepare passports and geometric plans, and digitize cadastral archives.",
    tools:
      "MicroStation, AutoCAD, Agisoft Metashape, PhotoModeler, Kokeš, Groma and GEUS. Advanced Excel templates automating GPS tracker data evaluation (2018).",
    status: "Studies and internships · VŠB–TU Ostrava, Cadastral Office Opava",
    gallery: surveyGallery,
  },
] as const;

export type PortfolioProject = (typeof projects)[number];

export const experience = [
  {
    date: "AUG 2026 — OCT 2026",
    role: "Vocational Subject Teacher",
    company: "Secondary Technical School of Civil Engineering · Opava",
    detail:
      "Taught cartography, GIS, photogrammetry, CAD and surveying practice. Created teaching materials and methodology for spatial data visualization and work in GIS software.",
  },
  {
    date: "2026",
    role: "Startup Concept · Geodesy & Drone Mapping",
    company: "Geodeťák / GeoDrona · Not launched",
    detail:
      "Early-stage idea for a platform connecting clients with geodetic and drone mapping services. Never launched — only the domains are registered.",
  },
  {
    date: "2020 — PRESENT",
    role: "Freelance 3D Terrain & Map Designer",
    company: "Self-employed · International clients",
    detail:
      "Large-scale landscape design, heightmap modelling and visual elevation hierarchy. Client-led iterations and communication in English; clients include Archaic.gg (2025).",
  },
];

export const skillGroups = [
  {
    title: "Cartography & GIS",
    skills: [
      "QGIS",
      "Leaflet.js",
      "Web mapping",
      "Vector / raster data",
      "Topology validation",
      "Generalization",
    ],
    learning: "",
  },
  {
    title: "3D & CAD",
    skills: [
      "WorldPainter",
      "Agisoft Metashape",
      "PhotoModeler",
      "Laser scanning",
      "AutoCAD",
      "MicroStation",
    ],
    learning: "",
  },
  {
    title: "Workflow & Dev",
    skills: [
      "Git",
      "Linux",
      "HTML / CSS / JS",
      "Automation",
      "AI-assisted workflow",
      "MySQL / MongoDB",
    ],
    learning: "",
  },
];
