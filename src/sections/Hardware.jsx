import { HARDWARE } from "../data.js";
import { loc, pad2 } from "../lib/utils.js";

export default function Hardware({ t, lang }) {
  return (
    <section id="materiel" className="section" aria-labelledby="hardware-title">
      <div className="page-kicker">
        <span>{t.hardware.kicker}</span>
        <span>{t.hardware.kickerMeta}</span>
      </div>
      <div className="section-head" data-reveal>
        <div>
          <span className="eyebrow">{t.hardware.eyebrow}</span>
          <h2 id="hardware-title" className="section-title">
            {t.hardware.title}
          </h2>
          <p className="section-intro">{t.hardware.intro}</p>
        </div>
      </div>
      <div className="hardware-grid">
        {HARDWARE.map((item, i) => (
          <article
            className="panel hardware-card"
            key={item.id}
            data-reveal
            style={{ "--d": `${i * 70}ms` }}
          >
            <header className="hardware-head">
              <span className="mono-index">{pad2(i + 1)}</span>
              <span className="hardware-label">{loc(item.label, lang)}</span>
            </header>
            <h3>{loc(item.title, lang)}</h3>
            <ul className="hardware-lines">
              {loc(item.lines, lang).map((line) => (
                <li key={line}>{line}</li>
              ))}
            </ul>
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
