import { SKILL_GROUPS } from "../data.js";
import { loc, pad2 } from "../lib/utils.js";

export default function Skills({ t, lang }) {
  return (
    <section id="competences" className="section" aria-labelledby="skills-title">
      <div className="page-kicker">
        <span>{t.skills.kicker}</span>
        <span>{t.skills.kickerMeta}</span>
      </div>
      <div className="section-head" data-reveal>
        <div>
          <span className="eyebrow">{t.skills.eyebrow}</span>
          <h2 id="skills-title" className="section-title">
            {t.skills.title}
          </h2>
          <p className="section-intro">{t.skills.intro}</p>
        </div>
      </div>
      <div className="skills-grid">
        {SKILL_GROUPS.map((group, i) => (
          <article
            className="panel skill-panel"
            key={group.id}
            data-reveal
            style={{ "--d": `${i * 70}ms` }}
          >
            <header className="skill-head">
              <span className="mono-index">{pad2(i + 1)}</span>
              <h3>{loc(group.label, lang)}</h3>
            </header>
            <div className="chip-row">
              {group.items.map((item) => (
                <span key={item} className="tech-chip">
                  {item}
                </span>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
