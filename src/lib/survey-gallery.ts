import building from "@/assets/building-laser-scan.webp.asset.json";
import ceiling from "@/assets/ceiling-point-cloud.webp.asset.json";
import extraction from "@/assets/point-cloud-extraction.webp.asset.json";
import site from "@/assets/site-survey-plan.webp.asset.json";
import floor from "@/assets/building-floor-plan.webp.asset.json";
import stairs from "@/assets/stairwell-section.webp.asset.json";
import layout from "@/assets/building-survey-layout.webp.asset.json";
import positions from "@/assets/scan-position-overview.webp.asset.json";
import surface from "@/assets/cad-surface-detail.webp.asset.json";
import exterior from "@/assets/exterior-survey-detail.webp.asset.json";
import attic from "@/assets/attic-scan-panorama.webp.asset.json";

export const surveyGallery = [
  {
    label: "Building laser-scan review",
    url: building.url,
    alt: "Building point cloud beside a grayscale exterior scan panorama with pink scan-position markers.",
  },
  {
    label: "Ceiling point-cloud measurement",
    url: ceiling.url,
    alt: "Yellow ceiling point cloud showing beams and panels with a distance measurement in Cyclone 3DR.",
  },
  {
    label: "Point-cloud feature extraction",
    url: extraction.url,
    alt: "Blue building-interior point cloud with extracted survey lines, feature labels and a layer panel.",
  },
  {
    label: "Site survey plan",
    url: site.url,
    alt: "CAD site plan with a building footprint, paved paths, steps and surrounding surveyed features.",
  },
  {
    label: "Detailed building floor plan",
    url: floor.url,
    alt: "CAD floor plan with labeled rooms, door swings, windows, fixtures and dimensions.",
  },
  {
    label: "Stairwell section",
    url: stairs.url,
    alt: "CAD section through a multistorey stairwell with colored stair flights, railings and structural outlines.",
  },
  {
    label: "Building survey layout",
    url: layout.url,
    alt: "Top-down building layout with colored directional linework and cyan scan detail.",
  },
  {
    label: "Scan position overview",
    url: positions.url,
    alt: "Green building point cloud with pink scan-position markers and orange numbered clusters.",
  },
  {
    label: "3D surface detail",
    url: surface.url,
    alt: "Oblique CAD view of an elongated yellow surface bordered by colored linework.",
  },
  {
    label: "Exterior survey detail",
    url: exterior.url,
    alt: "CAD site detail with curved boundaries, stair flights, colored reference lines and a layer panel.",
  },
  {
    label: "Attic scan panorama",
    url: attic.url,
    alt: "Grayscale attic scan panorama with timber roof framing, a ladder and a scan-position marker.",
  },
];
