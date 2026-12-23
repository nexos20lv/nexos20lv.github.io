import { APPROACH } from "../data.js";
import { loc, pad2 } from "../lib/utils.js";

export default function Approach({ t, lang }) {
  return (
    <section className="section approach-section" aria-labelledby="approach-title">
      <div className="page-kicker">
        <span>{t.approach.kicker}</span>
        <span>{t.approach.kickerMeta}</span>
      </div>
      <div className="section-head" data-reveal>
        <div>
          <span className="eyebrow">{t.approach.eyebrow}</span>
          <h2 id="approach-title" className="approach-title">
            {t.approach.title}
          </h2>
          <p className="section-intro">{t.approach.intro}</p>
        </div>
      </div>
      <div className="approach-grid">
        {APPROACH.map((item, i) => (
          <article
            className="panel approach-card"
            key={item.id}
            data-reveal
            style={{ "--d": `${i * 90}ms` }}
          >
            <span className="approach-num">{pad2(i + 1)}</span>
            <h3>{loc(item.title, lang)}</h3>
            <p>{loc(item.text, lang)}</p>
            <div className="chip-row">
              {item.tags.map((tag) => (
                <span key={tag} className="tech-chip">
                  {tag}
                </span>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
