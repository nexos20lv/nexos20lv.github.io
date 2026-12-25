import { ArrowRight, ArrowUpRight, Star } from "lucide-react";
import ProjectCover from "./ProjectCover.jsx";
import { loc } from "../lib/utils.js";

export default function ProjectCard({
  project,
  lang,
  t,
  onOpen,
  onTech,
  activeTech,
  delay = 0,
}) {
  const name = loc(project.name, lang);
  return (
    <article
      className={`project-card${project.featured ? " project-card--featured" : ""}`}
      data-reveal
      style={{ "--d": `${delay}ms` }}
    >
      <ProjectCover project={project} lang={lang} t={t} />
      <header className="project-card-head">
        <span className="mono-index">P—{project.num}</span>
        {project.featured ? (
          <span className="project-featured">★ {t.projects.featured}</span>
        ) : null}
        <span className="project-badge">{loc(project.badge, lang)}</span>
      </header>
      <div className="project-card-main">
        <h3>{name}</h3>
        <span className="project-slug">{project.slug}</span>
        <p>{loc(project.desc, lang)}</p>
      </div>
      <div className="chip-row">
        {project.stack.slice(0, 5).map((s) => {
          const active = activeTech === s;
          return (
            <button
              key={s}
              type="button"
              className={`tech-chip tech-chip-btn${active ? " is-active" : ""}`}
              aria-pressed={active}
              title={t.projects.chipHint}
              onClick={() => onTech(s)}
            >
              {s}
            </button>
          );
        })}
        {project.stack.length > 5 ? (
          <span className="tech-chip">+{project.stack.length - 5}</span>
        ) : null}
      </div>
      <footer className="project-card-foot">
        <button type="button" className="text-btn" onClick={() => onOpen(project)}>
          {t.projects.details}
          <ArrowRight size={12} aria-hidden="true" />
        </button>
        <div className="project-card-links">
          {project.stars ? (
            <span className="project-stars">
              <Star size={11} aria-hidden="true" />
              {project.stars} {t.projects.stars}
            </span>
          ) : null}
          {project.url ? (
            <a
              className="project-open"
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${t.projects.open} — ${name}`}
            >
              {t.projects.open} <ArrowUpRight size={12} aria-hidden="true" />
            </a>
          ) : project.github ? (
            <a
              className="project-open"
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${t.projects.source} — ${name}`}
            >
              CODE <ArrowUpRight size={12} aria-hidden="true" />
            </a>
          ) : null}
        </div>
      </footer>
    </article>
  );
}
