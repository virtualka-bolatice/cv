import { liveMapUrl } from "@/lib/portfolio";
import { useState } from "react";
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Layers3,
  Mountain,
  SlidersHorizontal,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { projects, type PortfolioProject } from "@/lib/portfolio";

function ProjectPreview({ project }: { project: PortfolioProject }) {
  const cover = project.gallery[0];
  if (cover)
    return (
      <img
        src={cover.url}
        alt={"alt" in cover && typeof cover.alt === "string" ? cover.alt : cover.label}
        loading="lazy"
      />
    );
  if (project.id === "terrain")
    return (
      <div className="terrain-placeholder">
        <Mountain aria-hidden="true" />
        <span>HEIGHTMAP / TERRAIN STUDIES</span>
      </div>
    );
  return (
    <div className="vector-placeholder">
      <div>
        <Layers3 size={30} aria-hidden="true" />
        <span>STYLE EXPLORATION</span>
      </div>
    </div>
  );
}

export function ProjectShowcase() {
  const [selected, setSelected] = useState<PortfolioProject | null>(null);
  const [galleryIndex, setGalleryIndex] = useState(0);
  const gallery = selected?.gallery ?? [];
  const galleryImage = gallery[galleryIndex];

  function openProject(project: PortfolioProject) {
    setGalleryIndex(0);
    setSelected(project);
  }

  return (
    <>
      <section id="projects" className="section page-width">
        <div className="section-head">
          <div>
            <div className="section-kicker">01 / SELECTED WORK</div>
            <h2>Mapping ideas into reality.</h2>
            <p className="section-subtitle">
              Web cartography, terrain design and precise spatial data.
            </p>
          </div>
          <span className="eyebrow">
            <SlidersHorizontal size={13} /> 3 PROJECTS
          </span>
        </div>
        <div className="project-grid">
          {projects.map((project) => (
            <article className="project-card" key={project.id}>
              <div className="project-preview">
                <ProjectPreview project={project} />
                <span className="project-number">{project.number}</span>
                <span className="preview-label">
                  {project.id === "municipal"
                    ? "MASTER’S THESIS"
                    : project.id === "terrain"
                      ? "WORLDPAINTER / HEIGHTMAPS"
                      : "LASER SCANNING / CAD"}
                </span>
              </div>
              <div className="project-body">
                <div className="project-category">{project.category}</div>
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <div className="tags">
                  {project.tags.map((tag) => (
                    <span className="tag" key={tag}>
                      {tag}
                    </span>
                  ))}
                </div>
                <div className="project-bottom">
                  <span>{project.period}</span>
                  {project.id === "municipal" && (
                    <Button asChild variant="outline" size="sm">
                      <a href={liveMapUrl} target="_blank" rel="noopener">
                        Live map <ArrowUpRight />
                      </a>
                    </Button>
                  )}
                  <Button
                    variant="portfolio"
                    size="sm"
                    aria-label={`View ${project.title}`}
                    onClick={() => openProject(project)}
                  >
                    View project <ArrowUpRight />
                  </Button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
      <Dialog
        open={selected !== null}
        onOpenChange={(open) => {
          if (!open) setSelected(null);
        }}
      >
        {selected && (
          <DialogContent className="portfolio-modal">
            <div className="section-kicker">
              PROJECT {selected.number} / {selected.category}
            </div>
            <DialogTitle>{selected.title}</DialogTitle>
            <DialogDescription>{selected.description}</DialogDescription>
            {galleryImage ? (
              <div className="project-gallery">
                <img
                  className="modal-image"
                  src={galleryImage.url}
                  alt={
                    "alt" in galleryImage && typeof galleryImage.alt === "string"
                      ? galleryImage.alt
                      : galleryImage.label
                  }
                />
                <div className="gallery-caption">
                  <div aria-live="polite">
                    <span className="gallery-count">
                      {galleryIndex + 1} / {gallery.length}
                    </span>
                    <span>{galleryImage.label}</span>
                  </div>
                  <div className="gallery-arrows">
                    <Button
                      variant="outline"
                      size="icon"
                      aria-label="Previous image"
                      title="Previous image"
                      onClick={() =>
                        setGalleryIndex((galleryIndex - 1 + gallery.length) % gallery.length)
                      }
                    >
                      <ChevronLeft />
                    </Button>
                    <Button
                      variant="outline"
                      size="icon"
                      aria-label="Next image"
                      title="Next image"
                      onClick={() => setGalleryIndex((galleryIndex + 1) % gallery.length)}
                    >
                      <ChevronRight />
                    </Button>
                  </div>
                </div>
                <div className="gallery-thumbnails">
                  {gallery.map((image, index) => (
                    <Button
                      variant="outline"
                      className="gallery-thumbnail"
                      key={image.label}
                      title={image.label}
                      aria-label={`Show ${image.label}`}
                      aria-pressed={galleryIndex === index}
                      onClick={() => setGalleryIndex(index)}
                    >
                      <img src={image.url} alt="" loading="lazy" />
                    </Button>
                  ))}
                </div>
              </div>
            ) : (
              <div className="project-preview">
                <ProjectPreview project={selected} />
                <span className="preview-label">{selected.status}</span>
              </div>
            )}
            <div className="modal-breakdown">
              <div>
                <h4>Challenge</h4>
                <p>{selected.challenge}</p>
              </div>
              <div>
                <h4>Cartographic approach</h4>
                <p>{selected.approach}</p>
              </div>
              <div>
                <h4>Tools & workflow</h4>
                <p>{selected.tools}</p>
              </div>
            </div>
            {selected.id === "municipal" && (
              <Button asChild size="sm">
                <a href={liveMapUrl} target="_blank" rel="noopener">
                  Open live map of Bolatice (orthophoto & local names) <ArrowUpRight />
                </a>
              </Button>
            )}
            <div className="tags">
              {selected.tags.map((tag) => (
                <span className="tag" key={tag}>
                  {tag}
                </span>
              ))}
            </div>
          </DialogContent>
        )}
      </Dialog>
    </>
  );
}
