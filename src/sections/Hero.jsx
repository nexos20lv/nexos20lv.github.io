import { ArrowDownRight, Github, MessageCircle } from "lucide-react";
import { PROFILE, STATS } from "../data.js";
import { loc } from "../lib/utils.js";

export default function Hero({ t, lang }) {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="page-kicker">
        <span>{t.hero.kicker}</span>
        <span>{t.hero.kickerMeta}</span>
      </div>
      <div className="hero-grid">
        <div className="hero-copy">
          <span className="eyebrow hero-anim" style={{ "--d": "0ms" }}>
            {t.hero.eyebrow}
          </span>
          <h1 id="hero-title">
            <span className="hero-line">
              <span style={{ "--d": "80ms" }}>{t.hero.titleA}</span>
            </span>
            <span className="hero-line">
              <span style={{ "--d": "160ms" }}>
                {t.hero.titleB.replace(".", "")}
                <span className="accent">.</span>
              </span>
            </span>
          </h1>
          <p className="hero-intro hero-anim" style={{ "--d": "260ms" }}>
            {t.hero.intro}
          </p>
          <div className="hero-actions hero-anim" style={{ "--d": "340ms" }}>
            <a
              href={PROFILE.discord}
              className="btn btn-primary btn-lg"
              target="_blank"
              rel="noopener noreferrer"
            >
              <MessageCircle size={15} aria-hidden="true" />
              {t.hero.contact}
            </a>
            <a href="#projets" className="btn btn-ghost btn-lg">
              {t.hero.projects}
              <ArrowDownRight size={15} aria-hidden="true" />
            </a>
            <a
              href={PROFILE.github}
              className="icon-btn icon-btn-lg"
              target="_blank"
              rel="noopener noreferrer"
              aria-label={t.hero.github}
              title={t.hero.github}
            >
              <Github size={17} aria-hidden="true" />
            </a>
          </div>
          <p className="hero-status hero-anim" style={{ "--d": "400ms" }}>
            <span className="dot" aria-hidden="true" />
            {t.hero.available}
          </p>
          <p className="hero-keys hero-anim" style={{ "--d": "460ms" }}>
            <kbd>↑</kbd>
            <kbd>↓</kbd>
            <span>{t.hero.keysHint}</span>
          </p>
        </div>

        <aside
          className="hero-panel panel hero-anim"
          style={{ "--d": "220ms" }}
          aria-label={t.hero.factsTitle}
        >
          <div className="panel-head">
            <div>
              <span className="eyebrow">IDENTITÉ</span>
              <h2>NeXoS_20</h2>
            </div>
            <span className="status-tag status-active">
              <span className="sq" aria-hidden="true" />
              ONLINE
            </span>
          </div>
          <div className="panel-pad facts">
            {t.hero.facts.map(([k, v]) => (
              <div className="fact" key={k}>
                <span className="fact-k">{k}</span>
                <span className="fact-v">{v}</span>
              </div>
            ))}
          </div>
          <div className="stats-grid">
            {STATS.map((s) => (
              <div className="stat" key={s.value}>
                <span className="stat-v">{s.value}</span>
                <span className="stat-l">{loc(s.label, lang)}</span>
              </div>
            ))}
          </div>
        </aside>
      </div>
    </section>
  );
}
