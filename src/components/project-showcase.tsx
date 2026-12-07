import { useState } from 'react';
import { ArrowUpRight, Layers3, Mountain, SlidersHorizontal } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogDescription, DialogTitle } from '@/components/ui/dialog';
import { mapGallery, projects, type PortfolioProject } from '@/lib/portfolio';

function ProjectPreview({ project }: { project: PortfolioProject }) {
  if (project.id === 'municipal') return <img src={mapGallery[0]?.url} alt="Bolatice municipal web map with routing and QGIS spatial data" loading="lazy" />;
  if (project.id === 'terrain') return <div className="terrain-placeholder"><Mountain aria-hidden="true" /><span>HEIGHTMAP / TERRAIN STUDIES</span></div>;
  return <div className="vector-placeholder"><div><Layers3 size={30} aria-hidden="true" /><span>STYLE EXPLORATION</span></div></div>;
}

export function ProjectShowcase() {
  const [selected, setSelected] = useState<PortfolioProject | null>(null);
  const [galleryIndex, setGalleryIndex] = useState(0);
  const galleryImage = mapGallery[galleryIndex];

  function openProject(project: PortfolioProject) {
    setGalleryIndex(0);
    setSelected(project);
  }

  return <>
    <section id="projects" className="section page-width">
      <div className="section-head"><div><div className="section-kicker">01 / SELECTED WORK</div><h2>Mapping ideas into reality.</h2><p className="section-subtitle">A selection of web cartography, terrain design and new explorations.</p></div><span className="eyebrow"><SlidersHorizontal size={13} /> 3 PROJECTS</span></div>
      <div className="project-grid">{projects.map(project => <article className="project-card" key={project.id}>
        <div className="project-preview"><ProjectPreview project={project} /><span className="project-number">{project.number}</span><span className="preview-label">{project.id === 'municipal' ? 'MASTER’S THESIS' : project.id === 'terrain' ? 'IMAGE PENDING' : 'IN PROGRESS'}</span></div>
        <div className="project-body"><div className="project-category">{project.category}</div><h3>{project.title}</h3><p>{project.description}</p><div className="tags">{project.tags.map(tag => <span className="tag" key={tag}>{tag}</span>)}</div><div className="project-bottom"><span>{project.period}</span><Button variant="portfolio" size="sm" aria-label={`View ${project.title}`} onClick={() => openProject(project)}>View project <ArrowUpRight /></Button></div></div>
      </article>)}</div>
    </section>
    <Dialog open={selected !== null} onOpenChange={open => { if (!open) setSelected(null); }}>
      {selected && <DialogContent className="portfolio-modal">
        <div className="section-kicker">PROJECT {selected.number} / {selected.category}</div>
        <DialogTitle>{selected.title}</DialogTitle><DialogDescription>{selected.description}</DialogDescription>
        {selected.id === 'municipal' && galleryImage ? <><img className="modal-image" src={galleryImage.url} alt={galleryImage.label} /><div className="gallery-tabs">{mapGallery.map((image, index) => <Button variant={galleryIndex === index ? 'default' : 'outline'} size="sm" key={image.label} onClick={() => setGalleryIndex(index)} aria-pressed={galleryIndex === index}>{image.label}</Button>)}</div></> : <div className="project-preview"><ProjectPreview project={selected} /><span className="preview-label">{selected.status}</span></div>}
        <div className="modal-breakdown"><div><h4>Challenge</h4><p>{selected.challenge}</p></div><div><h4>Cartographic approach</h4><p>{selected.approach}</p></div><div><h4>Tools & workflow</h4><p>{selected.tools}</p></div></div>
        <div className="tags">{selected.tags.map(tag => <span className="tag" key={tag}>{tag}</span>)}</div>
      </DialogContent>}
    </Dialog>
  </>;
}