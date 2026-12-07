import categories from '@/assets/municipal-categories.asset.json';
import navigation from '@/assets/municipal-navigation.asset.json';
import layers from '@/assets/municipal-layers.asset.json';

export const contact = {
  email: 'ondrej.novy01@gmail.com',
  phone: '+420 773 654 801',
  github: 'https://github.com/virtualka-bolatice',
  linkedin: 'https://www.linkedin.com/in/ondrej-novy01/',
};

export const mapGallery = [
  { label: 'Navigation & data', url: navigation.url },
  { label: 'Categories & symbols', url: categories.url },
  { label: 'Layers & events', url: layers.url },
];

export const projects = [
  {
    id: 'municipal', number: '01', category: 'WEB CARTOGRAPHY · MASTER’S THESIS',
    title: 'Interactive Municipal Map of Bolatice',
    description: 'From spatial datasets to a readable, multi-layer municipal map. Built around real places and everyday navigation.',
    tags: ['QGIS', 'Leaflet.js', 'IS DMVS', 'Vector / Raster'],
    period: 'FEB — APR 2026',
    challenge: 'Bring municipal points of interest, technical-map data and base maps together in a useful, readable web GIS.',
    approach: 'Prepare and validate data in QGIS, establish a consistent symbol system and order vector and raster layers for clarity across zoom levels.',
    tools: 'QGIS, Leaflet.js, IS DMVS, HTML, CSS and JavaScript. Category filtering, location tools, navigation and interactive layer controls.',
    status: 'Completed master’s thesis project',
  },
  {
    id: 'terrain', number: '02', category: '3D TERRAIN · ENVIRONMENT DESIGN',
    title: '3D Terrain & Symbolic Realism',
    description: 'Large-scale landscapes shaped through heightmaps, legible landforms, biome transitions and a consistent visual hierarchy.',
    tags: ['WorldPainter', 'Heightmaps', '3D Relief', 'Color Hierarchy'],
    period: '5+ YEARS · FREELANCE',
    challenge: 'Design custom terrains up to 10k × 10k that feel natural while remaining visually clear and useful for the client’s environment.',
    approach: 'Combine procedural and manual heightmap modelling with deliberate elevation hierarchy, readable ridgelines and coherent biome transitions.',
    tools: 'WorldPainter, heightmap workflows, terrain sculpting and iterative client feedback. Clients include Archaic.gg (2025).',
    status: 'Portfolio imagery to be added',
  },
  {
    id: 'vector', number: '03', category: 'VECTOR STYLING · EXPLORATION',
    title: 'Custom Vector Map Styling',
    description: 'Exploring modern vector cartography: thoughtful typography, restrained color palettes and zoom-dependent hierarchy.',
    tags: ['MapLibre / GL JS', 'MapTiler Cloud', 'Typography'],
    period: 'LEARNING / PROTOTYPING',
    challenge: 'Develop practical familiarity with the GL JS style specification and modern vector-tile map design.',
    approach: 'Planned study of type scales, feature generalization, layer ordering and zoom-dependent styling. This is a work-in-progress slot, not a completed project.',
    tools: 'MapLibre / GL JS style specification and MapTiler Cloud. A custom style screenshot and live map link will be added after the prototype is ready.',
    status: 'Prototype in preparation',
  },
] as const;

export type PortfolioProject = (typeof projects)[number];

export const experience = [
  { date: 'AUG 2026 — OCT 2026', role: 'Vocational Subject Teacher', company: 'Secondary Technical School of Civil Engineering · Opava', detail: 'Taught geodesy, GIS, cartography, photogrammetry and CAD. Created visual learning materials that made spatial data and cartographic principles accessible.' },
  { date: '2026', role: 'Independent Geodesy & Drone Mapping', company: 'Geodeťák / GeoDrona · Independent projects', detail: 'Spatial data processing, photogrammetry, laser scanning and digital technical maps (DTM), with a focus on technical precision and CAD deliverables.' },
  { date: '2021 — 2026', role: 'Freelance 3D Terrain & Map Designer', company: 'Self-employed · International clients', detail: '5+ years of large-scale landscape design, heightmap modelling and visual elevation hierarchy. Client-led iterations and communication in English.' },
];

export const skillGroups = [
  { title: 'Cartography & GIS', skills: ['QGIS', 'ArcGIS Pro', 'Leaflet.js', 'Vector & raster tiles', 'Generalization', 'MapLibre / GL JS'], learning: 'MapLibre / GL JS' },
  { title: '3D & CAD', skills: ['WorldPainter', 'Photogrammetry', 'Laser scanning', 'AutoCAD', 'MicroStation', 'Agisoft Metashape'], learning: '' },
  { title: 'Workflow & Dev', skills: ['Git', 'Linux', 'HTML / CSS / JS', 'AI-assisted workflows', 'Technical documentation'], learning: '' },
];