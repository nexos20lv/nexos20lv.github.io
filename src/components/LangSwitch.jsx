export default function LangSwitch({ lang, setLang }) {
  return (
    <div className="lang-switch" role="group" aria-label="Langue / Language">
      {["fr", "en"].map((code) => (
        <button
          key={code}
          type="button"
          className={lang === code ? "is-active" : ""}
          aria-pressed={lang === code}
          onClick={() => setLang(code)}
        >
          {code.toUpperCase()}
        </button>
      ))}
    </div>
  );
}
