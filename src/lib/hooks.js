import { useEffect, useState } from "react";

function detectLang() {
  try {
    const params = new URLSearchParams(window.location.search);
    const query = params.get("lang");
    if (query === "fr" || query === "en") return query;
  } catch {
    /* ignore */
  }
  try {
    const saved = localStorage.getItem("lang");
    if (saved === "fr" || saved === "en") return saved;
  } catch {
    /* ignore */
  }
  try {
    const nav = (navigator.languages && navigator.languages[0]) || navigator.language || "fr";
    return nav.toLowerCase().startsWith("en") ? "en" : "fr";
  } catch {
    return "fr";
  }
}

export function useLang() {
  const [lang, setLangState] = useState(detectLang);

  useEffect(() => {
    document.documentElement.lang = lang;
    try {
      localStorage.setItem("lang", lang);
    } catch {
      /* ignore */
    }
  }, [lang]);

  function setLang(next) {
    setLangState(next);
    if (next !== "fr" && next !== "en") return;
    try {
      const url = new URL(window.location.href);
      url.searchParams.set("lang", next);
      window.history.replaceState(null, "", url.toString());
    } catch {
      /* ignore */
    }
  }

  return [lang, setLang];
}

export function useReveal(deps) {
  useEffect(() => {
    const nodes = Array.from(document.querySelectorAll("[data-reveal]"));
    if (!("IntersectionObserver" in window)) {
      nodes.forEach((n) => n.classList.add("is-visible"));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            io.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 }
    );
    nodes.forEach((n) => {
      if (!n.classList.contains("is-visible")) io.observe(n);
    });
    return () => io.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
}

export function useScrollProgress() {
  const [progress, setProgress] = useState(0);
  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? Math.min(1, window.scrollY / max) : 0);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);
  return progress;
}

// Navigation clavier entre sections avec ↑ et ↓.
export function useSectionKeys() {
  useEffect(() => {
    const getSections = () =>
      Array.from(document.querySelectorAll("main > section, main > div > section"));

    const isTyping = (target) => {
      if (!target) return false;
      const tag = target.tagName;
      return (
        tag === "INPUT" ||
        tag === "TEXTAREA" ||
        tag === "SELECT" ||
        target.isContentEditable
      );
    };

    function onKey(e) {
      if (e.key !== "ArrowDown" && e.key !== "ArrowUp") return;
      if (e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return;
      if (isTyping(document.activeElement)) return;
      if (document.querySelector('[role="dialog"]')) return;

      const sections = getSections();
      if (sections.length < 2) return;

      const offset = 140;
      const tops = sections.map((s) => s.getBoundingClientRect().top + window.scrollY);
      const y = window.scrollY;

      let current = 0;
      for (let i = 0; i < tops.length; i++) {
        if (y + offset >= tops[i]) current = i;
      }

      // Si on est presque en bas de la section courante, on avance.
      const nextEl =
        e.key === "ArrowDown" ? sections[current + 1] : sections[current - 1];
      if (!nextEl) return;

      e.preventDefault();
      const top = Math.max(0, nextEl.getBoundingClientRect().top + window.scrollY - 64);
      const startY = window.scrollY;
      window.scrollTo({ top, behavior: "smooth" });
      // Repli si le défilement fluide est désactivé par le navigateur.
      setTimeout(() => {
        if (Math.abs(window.scrollY - startY) < 2) {
          window.scrollTo({ top, behavior: "instant" });
        }
      }, 150);
    }

    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);
}
