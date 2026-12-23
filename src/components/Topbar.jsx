import Brand from "./Brand.jsx";
import LangSwitch from "./LangSwitch.jsx";

export default function Topbar({ t, lang, setLang }) {
  const hardwareLabel = t.hardware.kicker
    .split(" / ")[1]
    .toLowerCase()
    .replace(/^./, (c) => c.toUpperCase());

  return (
    <header className="topbar">
      <Brand />
      <nav className="topnav" aria-label="Navigation principale">
        <a href="#projets">{t.nav.projects}</a>
        <a href="#competences">{t.nav.skills}</a>
        <a href="#materiel">{hardwareLabel}</a>
        <a href="#experience">{t.nav.experience}</a>
        <a href="#contact">{t.nav.contact}</a>
      </nav>
      <div className="topbar-right">
        <span className="topbar-note">
          <span className="dot" aria-hidden="true" />
          OPEN SOURCE
        </span>
        <LangSwitch lang={lang} setLang={setLang} />
      </div>
    </header>
  );
}
