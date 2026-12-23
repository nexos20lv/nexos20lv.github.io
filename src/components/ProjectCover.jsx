import { loc } from "../lib/utils.js";

export default function ProjectCover({ project, lang, t, large = false }) {
  const name = loc(project.name, lang);
  if (project.image) {
    return (
      <figure className={`project-cover${large ? " project-cover-lg" : ""}`}>
        <img src={project.image} alt={`${name} — ${t.projects.capture}`} loading="lazy" />
      </figure>
    );
  }
  return (
    <div
      className={`project-cover project-cover-type${large ? " project-cover-lg" : ""}`}
      aria-hidden="true"
    >
      <span className="cover-index">P—{project.num}</span>
      <span className="cover-slug">/{project.slug}</span>
      <span className="cover-rule" />
      <span className="cover-stack">{project.stack.slice(0, 3).join(" · ")}</span>
    </div>
  );
}
