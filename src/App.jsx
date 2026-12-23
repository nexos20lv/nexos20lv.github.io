import { useLang, useReveal, useScrollProgress, useSectionKeys } from "./lib/hooks.js";
import { TEXT } from "./i18n.js";
import Topbar from "./components/Topbar.jsx";
import Footer from "./components/Footer.jsx";
import Hero from "./sections/Hero.jsx";
import Approach from "./sections/Approach.jsx";
import Projects from "./sections/Projects.jsx";
import Skills from "./sections/Skills.jsx";
import Hardware from "./sections/Hardware.jsx";
import Experience from "./sections/Experience.jsx";
import Contact from "./sections/Contact.jsx";

export default function App() {
  const [lang, setLang] = useLang();
  const t = TEXT[lang];
  const progress = useScrollProgress();

  useReveal([lang]);
  useSectionKeys();

  return (
    <div id="top" className="app">
      <div className="scroll-progress" aria-hidden="true">
        <span style={{ transform: `scaleX(${progress})` }} />
      </div>
      <Topbar t={t} lang={lang} setLang={setLang} />
      <main>
        <Hero t={t} lang={lang} />
        <Approach t={t} lang={lang} />
        <Projects t={t} lang={lang} />
        <Skills t={t} lang={lang} />
        <Hardware t={t} lang={lang} />
        <Experience t={t} lang={lang} />
        <Contact t={t} />
      </main>
      <Footer t={t} />
    </div>
  );
}
