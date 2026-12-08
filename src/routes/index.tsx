import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import {
  ArrowDown,
  ArrowUpRight,
  Download,
  MapPin,
  Mail,
  Map,
  Mountain,
  GraduationCap,
  Globe2,
  Layers3,
  Code2,
  Crosshair,
  Github,
  Linkedin,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { ProjectShowcase } from "@/components/project-showcase";
import { contact, experience, skillGroups } from "@/lib/portfolio";
import aerial from "@/assets/bolatice-aerial.asset.json";
import cv from "@/assets/cv.asset.json";
import portrait from "@/assets/portrait.asset.json";

export const Route = createFileRoute("/")({
  component: Index,
  head: () => ({
    meta: [
      { title: "Ing. Ondřej Nový — Cartographer & 3D Terrain Designer" },
      {
        name: "description",
        content:
          "Explore Ondřej Nový’s cartography portfolio: the interactive municipal map of Bolatice, 3D terrain design, GIS experience and education.",
      },
      { property: "og:title", content: "Ondřej Nový — Cartography Portfolio" },
      {
        property: "og:description",
        content:
          "Spatial data precision meets thoughtful map design. Web cartography, 3D terrain and the curriculum vitae of Ing. Ondřej Nový.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/" }],
  }),
});

function Index() {
  const [active, setActive] = useState("projects");
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) if (entry.isIntersecting) setActive(entry.target.id);
      },
      { rootMargin: "-15% 0px -55% 0px" },
    );
    for (const id of ["projects", "experience", "skills", "contact"]) {
      const section = document.getElementById(id);
      if (section) observer.observe(section);
    }
    return () => observer.disconnect();
  }, []);
  return (
    <>
      <header className="site-header">
        <div className="page-width">
          <a href="#top" className="brand">
            <span className="brand-symbol">
              <Crosshair size={21} />
            </span>
            ONDŘEJ NOVÝ
            <span className="hidden md:inline font-mono text-[9px] text-muted-foreground font-normal">
              / PORTFOLIO
            </span>
          </a>
          <nav className="nav-links" aria-label="Main navigation">
            {[
              ["projects", "Selected work"],
              ["experience", "Experience"],
              ["skills", "Skills"],
            ].map(([id, label]) => (
              <a className={active === id ? "active" : ""} key={id} href={`#${id}`}>
                {label}
              </a>
            ))}
            <Button asChild variant="outline" size="sm">
              <a href="#contact">
                Let’s connect <ArrowUpRight />
              </a>
            </Button>
          </nav>
        </div>
      </header>
      <main id="top">
        <section className="hero">
          <img
            className="hero-map"
            src={aerial.url}
            alt="Aerial map of Bolatice from Ondřej’s municipal mapping project"
          />
          <div className="hero-wash" />
          <div className="page-width hero-content">
            <div className="eyebrow">
              <span className="status-dot" /> OPEN TO CARTOGRAPHY & GIS OPPORTUNITIES
            </div>
            <h1>
              <span className="degree">Ing.</span> Ondřej Nový
              <span className="text-primary">.</span>
            </h1>
            <p className="hero-role">Cartographer & 3D Terrain Designer</p>
            <p className="hero-pitch">
              Spatial data precision. Thoughtful map design.
              <br />
              MSc in Geodesy & Cartography, combining hands-on web mapping with 5+ years of 3D
              terrain design. A trained eye for visual hierarchy, terrain legibility and maps that
              are clear to read.
            </p>
            <div className="hero-actions">
              <Button asChild size="lg">
                <a href="#projects">
                  View selected work <ArrowDown />
                </a>
              </Button>
              <Button asChild variant="outline" size="lg">
                <a href={cv.url} download="Ondrej_Novy_CV.pdf" target="_blank" rel="noreferrer">
                  Download PDF CV <Download />
                </a>
              </Button>
            </div>
            <div className="hero-meta">
              <span>
                <MapPin size={13} /> Bolatice, Czech Republic
              </span>
              <span>
                <Globe2 size={13} /> Czech · English (B2)
              </span>
              <a
                href={`mailto:${contact.email}`}
                aria-label="Email Ondřej Nový"
                title={contact.email}
              >
                <Mail size={15} />
              </a>
              {contact.github && (
                <a
                  href={contact.github}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="GitHub"
                  title="GitHub"
                >
                  <Github size={15} />
                </a>
              )}
              {contact.linkedin && (
                <a
                  href={contact.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="LinkedIn"
                  title="LinkedIn"
                >
                  <Linkedin size={15} />
                </a>
              )}
            </div>
            <div className="map-coordinate">
              49.951° N / 18.083° E<br />
              <span>BOLATICE, CZECHIA</span>
            </div>
          </div>
        </section>
        <div className="stats-band">
          <div className="page-width stats-grid">
            {[
              { Icon: GraduationCap, value: "Ing. / MSc", label: "Geodesy & Cartography" },
              { Icon: Mountain, value: "5+ years", label: "3D terrain design" },
              { Icon: Map, value: "10k × 10k", label: "Custom terrain scale" },
              { Icon: Globe2, value: "Data → design", label: "GIS · Web maps · 3D" },
            ].map(({ Icon, value, label }) => (
              <div className="stat" key={value}>
                <Icon />
                <div>
                  <strong>{value}</strong>
                  <small>{label}</small>
                </div>
              </div>
            ))}
          </div>
        </div>
        <ProjectShowcase />
        <section id="experience" className="experience-band">
          <div className="section page-width experience-layout">
            <div>
              <div className="section-kicker">02 / EXPERIENCE</div>
              <h2>
                A spatial perspective.
                <br />
                Across disciplines.
              </h2>
              <p className="section-subtitle">From teaching cartography to shaping landscapes.</p>
            </div>
            <div className="timeline">
              {experience.map((item) => (
                <article className="timeline-item" key={item.role}>
                  <div className="timeline-date">{item.date}</div>
                  <h3>{item.role}</h3>
                  <div className="timeline-company">{item.company}</div>
                  <p>{item.detail}</p>
                </article>
              ))}
            </div>
          </div>
        </section>
        <section id="skills" className="section page-width education-layout">
          <div>
            <div className="section-kicker">03 / EDUCATION & TOOLKIT</div>
            <h2>Built on solid ground.</h2>
            <div className="education-detail">
              <div className="eyebrow">GRADUATED 2026</div>
              <h3>
                Ing. (MSc)
                <br />
                Geodesy and Cartography
              </h3>
              <p>
                VŠB — Technical University of Ostrava
                <br />
                Faculty of Mining and Geology
              </p>
              <p>Master’s thesis: Creating a Digital Interactive Map of Bolatice.</p>
            </div>
          </div>
          <div className="skill-grid">
            {skillGroups.map((group, i) => {
              const Icon = [Map, Layers3, Code2][i] ?? Map;
              return (
                <div className="skill-group" key={group.title}>
                  <h3>
                    <Icon />
                    {group.title}
                  </h3>
                  <div className="skill-list">
                    {group.skills.map((skill) => (
                      <div key={skill}>
                        {skill}
                        {group.learning === skill && (
                          <span className="learning-label">LEARNING / PROTOTYPING</span>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </section>
        <section id="contact" className="contact-band">
          <div className="page-width contact-inner">
            <div className="contact-title">
              <img src={portrait.url} alt="Ondřej Nový" className="portrait" loading="lazy" />
              <div>
                <h2>Let’s make maps that make sense.</h2>
                <p>Open to cartography and GIS opportunities.</p>
              </div>
            </div>
            <Button asChild>
              <a href={`mailto:${contact.email}`}>
                <Mail />
                {contact.email}
                <ArrowUpRight />
              </a>
            </Button>
          </div>
        </section>
      </main>
      <footer className="page-width footer">
        <span>© 2026 Ondřej Nový · Cartography & 3D Terrain</span>
        <span>MADE WITH PRECISION. DESIGNED WITH PURPOSE.</span>
        <a href="#top" className="text-primary flex items-center gap-2">
          Back to top <ArrowUpRight size={12} />
        </a>
      </footer>
    </>
  );
}
