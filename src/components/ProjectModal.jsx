import { useEffect, useRef } from "react";
import { ArrowUpRight, Github, X } from "lucide-react";
import ProjectCover from "./ProjectCover.jsx";
import { loc } from "../lib/utils.js";

export default function ProjectModal({ project, lang, t, onClose }) {
  const dialogRef = useRef(null);
  const closeRef = useRef(null);

  useEffect(() => {
    if (!project) return;
    const previous = document.activeElement;
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
      if (e.key === "Tab" && dialogRef.current) {
        const nodes = dialogRef.current.querySelectorAll(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
        );
        if (!nodes.length) return;
        const first = nodes[0];
        const last = nodes[nodes.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    document.addEventListener("keydown", onKey);
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = overflow;
      if (previous && previous.focus) previous.focus();
    };
  }, [onClose, project]);

  if (!project) return null;
  const title = `${project.name}`;
  const displayName = loc(project.name, lang);

  return (
    <div
      className="modal-backdrop"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        className="modal"
        role="dialog"
        aria-modal="true"
        aria-label={`${t.projects.details} — ${typeof title === "string" ? title : displayName}`}
        ref={dialogRef}
      >
        <header className="modal-head">
          <div>
            <span className="eyebrow">
              P—{project.num} · {loc(project.badge, lang)}
            </span>
            <h2>{displayName}</h2>
          </div>
          <button
            type="button"
            className="icon-btn"
            aria-label={t.projects.close}
            onClick={onClose}
            ref={closeRef}
          >
            <X size={16} aria-hidden="true" />
          </button>
        </header>
        <ProjectCover project={project} lang={lang} t={t} large />
        <div className="modal-body">
          <span className="eyebrow">{t.projects.about}</span>
          <p className="modal-text">{loc(project.details, lang)}</p>
          <span className="eyebrow">{t.projects.stack}</span>
          <div className="chip-row">
            {project.stack.map((s) => (
              <span key={s} className="tech-chip">
                {s}
              </span>
            ))}
          </div>
          <span className="eyebrow">{t.projects.links}</span>
          <div className="modal-links">
            {project.url ? (
              <a
                className="btn btn-primary"
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
              >
                {t.projects.open}
                <ArrowUpRight size={14} aria-hidden="true" />
              </a>
            ) : null}
            {project.github ? (
              <a
                className="btn btn-ghost"
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Github size={14} aria-hidden="true" />
                {t.projects.source}
              </a>
            ) : null}
          </div>
        </div>
      </div>
    </div>
  );
}
