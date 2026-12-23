import { ArrowUpRight } from "lucide-react";
import { PROFILE } from "../data.js";
import CopyButton from "../components/CopyButton.jsx";

export default function Contact({ t }) {
  return (
    <section id="contact" className="section section-contact" aria-labelledby="contact-title">
      <div className="page-kicker">
        <span>{t.contact.kicker}</span>
        <span>{t.contact.kickerMeta}</span>
      </div>
      <div className="contact-grid">
        <div className="contact-copy" data-reveal>
          <span className="eyebrow">{t.contact.eyebrow}</span>
          <h2 id="contact-title" className="contact-title">
            <span>{t.contact.titleA}</span>
            <span>
              {t.contact.titleB.replace(".", "")}
              <span className="accent">.</span>
            </span>
          </h2>
          <p className="section-intro">{t.contact.intro}</p>
          <div className="hero-actions">
            <CopyButton
              value={PROFILE.email}
              label={t.contact.copy}
              copiedLabel={t.contact.copied}
              className="btn btn-primary btn-lg"
            />
            <a href={`mailto:${PROFILE.email}`} className="btn btn-ghost btn-lg">
              {t.contact.mail}
              <ArrowUpRight size={15} aria-hidden="true" />
            </a>
          </div>
        </div>
        <div className="contact-side" data-reveal style={{ "--d": "140ms" }}>
          <div className="panel contact-panel">
            <div className="panel-pad contact-row">
              <span className="eyebrow">{t.contact.emailLabel}</span>
              <a href={`mailto:${PROFILE.email}`} className="contact-link mono">
                {PROFILE.email}
              </a>
            </div>
            <div className="panel-pad contact-row">
              <span className="eyebrow">{t.contact.socialLabel}</span>
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                className="contact-link"
              >
                GitHub · nexos20lv
                <ArrowUpRight size={14} aria-hidden="true" />
              </a>
            </div>
            <div className="panel-pad contact-row">
              <span className="eyebrow">{t.contact.statusLabel}</span>
              <span className="contact-link contact-status">
                <span className="dot" aria-hidden="true" />
                {t.contact.statusValue}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
