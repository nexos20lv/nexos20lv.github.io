import { EXPERIENCE } from "../data.js";
import { loc, pad2 } from "../lib/utils.js";

export default function Experience({ t, lang }) {
  return (
    <section id="experience" className="section" aria-labelledby="exp-title">
      <div className="page-kicker">
        <span>{t.experience.kicker}</span>
        <span>{t.experience.kickerMeta}</span>
      </div>
      <div className="section-head" data-reveal>
        <div>
          <span className="eyebrow">{t.experience.eyebrow}</span>
          <h2 id="exp-title" className="section-title">
            {t.experience.title}
          </h2>
          <p className="section-intro">{t.experience.intro}</p>
        </div>
      </div>
      <div className="exp-list">
        {EXPERIENCE.map((exp, i) => (
          <article
            className="panel exp-card"
            key={i}
            data-reveal
            style={{ "--d": `${i * 110}ms` }}
          >
            <header className="exp-head">
              <div>
                <span className="eyebrow">EXP—{pad2(i + 1)}</span>
                <h3>{loc(exp.role, lang)}</h3>
                <p className="exp-org">
                  {loc(exp.org, lang)} <span>· {loc(exp.location, lang)}</span>
                </p>
              </div>
              <span className="status-tag status-active">
                <span className="sq" aria-hidden="true" />
                {loc(exp.period, lang)}
              </span>
            </header>
            <div className="panel-pad">
              <p className="exp-summary">{loc(exp.summary, lang)}</p>
              <ul className="exp-bullets">
                {exp.bullets.map((b, j) => (
                  <li key={j}>{loc(b, lang)}</li>
                ))}
              </ul>
              <span className="eyebrow">{t.experience.stack}</span>
              <div className="chip-row">
                {exp.stack.map((s) => (
                  <span key={s} className="tech-chip">
                    {s}
                  </span>
                ))}
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
