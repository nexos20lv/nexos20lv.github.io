import { useMemo, useState } from "react";
import { X } from "lucide-react";
import { PROJECTS } from "../data.js";
import ProjectCard from "../components/ProjectCard.jsx";
import ProjectModal from "../components/ProjectModal.jsx";

export default function Projects({ t, lang }) {
  const [filter, setFilter] = useState("all");
  const [tech, setTech] = useState(null);
  const [activeProject, setActiveProject] = useState(null);

  const filtered = useMemo(() => {
    const list = PROJECTS.filter(
      (p) =>
        (filter === "all" || p.categories.includes(filter)) &&
        (!tech || p.stack.includes(tech))
    );
    // Projets à la une en tête quand aucun filtre n'est actif.
    if (filter === "all" && !tech) {
      return [...list].sort((a, b) => Number(!!b.featured) - Number(!!a.featured));
    }
    return list;
  }, [filter, tech]);

  function toggleTech(name) {
    setTech((prev) => (prev === name ? null : name));
    setFilter("all");
  }

  return (
    <>
      <section id="projets" className="section" aria-labelledby="projects-title">
        <div className="page-kicker">
          <span>{t.projects.kicker}</span>
          <span>{t.projects.kickerMeta}</span>
        </div>
        <div className="section-head" data-reveal>
          <div>
            <span className="eyebrow">{t.projects.eyebrow}</span>
            <h2 id="projects-title" className="section-title">
              {t.projects.title}
            </h2>
            <p className="section-intro">{t.projects.intro}</p>
          </div>
          <div className="section-toolbar-actions">
            <div className="segmented" role="tablist" aria-label={t.projects.title}>
              {t.projects.filters.map(([id, label]) => (
                <button
                  key={id}
                  type="button"
                  role="tab"
                  aria-selected={filter === id}
                  className={filter === id ? "is-active" : ""}
                  onClick={() => setFilter(id)}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>
        </div>
        <div className="section-toolbar">
          <div className="section-toolbar-title">
            <span className="eyebrow">{t.projects.kickerMeta}</span>
            <span className="toolbar-meta">{t.projects.count(filtered.length)}</span>
            {tech ? (
              <span className="active-filter">
                <span className="active-filter-k">{t.projects.techFilter}</span>
                <span className="active-filter-v">{tech}</span>
                <button
                  type="button"
                  className="active-filter-clear"
                  onClick={() => setTech(null)}
                  aria-label={`${t.projects.techClear} — ${tech}`}
                >
                  <X size={11} aria-hidden="true" />
                  {t.projects.techClear}
                </button>
              </span>
            ) : null}
          </div>
        </div>

        {filtered.length ? (
          <div className="projects-grid" key={`${filter}-${tech}-${lang}`}>
            {filtered.map((p, i) => (
              <ProjectCard
                key={p.num}
                delay={i * 60}
                onTech={toggleTech}
                activeTech={tech}
                project={p}
                lang={lang}
                t={t}
                onOpen={setActiveProject}
              />
            ))}
          </div>
        ) : (
          <div className="empty-block">
            <span className="empty-code">00</span>
            <p>{t.projects.empty}</p>
          </div>
        )}
      </section>

      {activeProject ? (
        <ProjectModal
          project={activeProject}
          lang={lang}
          t={t}
          onClose={() => setActiveProject(null)}
        />
      ) : null}
    </>
  );
}
